import { readFile, access } from 'node:fs/promises';
import path from 'node:path';
import { stableId } from './ids.mjs';
import { fileMetadata } from './fileMetadata.mjs';

const trackLabels = {
  science: '科普视频',
  story: '故事视频',
};

export async function importPictureBookPackage(subjectPath, options = {}) {
  const packageRoot = path.resolve(subjectPath);
  const warnings = [];
  const blockers = [];
  const assets = [];
  const tracks = [];
  const scenes = [];
  const promptSeeds = [];

  const manifestPath = path.join(packageRoot, 'manifest.json');
  const manifest = await readJson(manifestPath, blockers, 'manifest.json');
  if (!manifest) return buildFailedResult({ packageRoot, blockers, warnings });

  if (!manifest.contents || typeof manifest.contents !== 'object') {
    blockers.push({ code: 'manifest.contents_missing', message: 'manifest.json 缺少 contents。' });
  }

  const projectId = stableId('project', [manifest.sourceKey || manifest.chineseName, manifest.englishName || '']);
  const project = {
    id: projectId,
    title: manifest.chineseName,
    englishName: manifest.englishName ?? null,
    templateType: 'picturebook_video',
    aspectRatio: options.aspectRatio ?? '9:16',
    metadata: {
      categories: manifest.categories ?? [],
      sourceType: manifest.sourceType ?? null,
      sourceKey: manifest.sourceKey ?? null,
      targetAge: manifest.targetAge ?? null,
      exportDate: manifest.exportDate ?? null,
      packageRoot,
    },
  };

  const contentEntries = Object.entries(manifest.contents ?? {}).filter(([, ref]) => ref?.available === true);
  if (contentEntries.length === 0) {
    blockers.push({ code: 'manifest.contents_no_available_track', message: '没有 available=true 的 Track。' });
  }

  if (contentEntries.length === 1) {
    warnings.push({ code: 'manifest.single_track', message: '素材包只有一个可用 Track，仍可导入。' });
  }

  for (const [trackType, ref] of contentEntries) {
    await importTrack({
      packageRoot,
      manifest,
      projectId,
      trackType,
      ref,
      tracks,
      scenes,
      assets,
      promptSeeds,
      blockers,
      warnings,
    });
  }

  return {
    importReport: {
      status: blockers.length > 0 ? 'blocked' : 'ready',
      packageRoot,
      subject: manifest.chineseName,
      trackCount: tracks.length,
      sceneCount: scenes.length,
      assetCount: assets.length,
      promptSeedCount: promptSeeds.length,
      blockers,
      warnings,
    },
    project,
    tracks,
    scenes,
    assets,
    promptSeeds,
  };
}

async function importTrack(ctx) {
  const { packageRoot, manifest, projectId, trackType, ref, tracks, scenes, assets, promptSeeds, blockers, warnings } = ctx;

  if (!ref.folder || typeof ref.folder !== 'string') {
    blockers.push({ code: 'track.folder_missing', trackType, message: `${trackType} 缺少 folder。` });
    return;
  }

  if (isUnsafeRelativePath(ref.folder)) {
    blockers.push({ code: 'track.folder_unsafe', trackType, message: `${trackType} folder 不允许使用绝对路径或 ../。` });
    return;
  }

  const folder = path.join(packageRoot, ref.folder);
  const contentPath = path.join(folder, 'content.json');
  const content = await readJson(contentPath, blockers, `${trackType}/content.json`, trackType);
  if (!content) return;

  if (content.type !== trackType) {
    blockers.push({ code: 'track.type_mismatch', trackType, message: `content.type=${content.type} 与 manifest track key=${trackType} 不一致。` });
  }

  if (!Array.isArray(content.pages)) {
    blockers.push({ code: 'track.pages_missing', trackType, message: `${trackType} content.json 缺少 pages 数组。` });
    return;
  }

  if (content.pageCount !== content.pages.length || ref.pageCount !== content.pages.length) {
    blockers.push({
      code: 'track.page_count_mismatch',
      trackType,
      message: `${trackType} pageCount 不一致：manifest=${ref.pageCount}, content=${content.pageCount}, pages=${content.pages.length}。`,
    });
  }

  const indexes = content.pages.map((page) => page.index);
  const expectedIndexes = Array.from({ length: content.pages.length }, (_, index) => index + 1);
  if (indexes.join(',') !== expectedIndexes.join(',')) {
    blockers.push({ code: 'track.index_not_contiguous', trackType, message: `${trackType} pages.index 必须从 1 连续递增。` });
  }

  const trackId = stableId('track', [projectId, trackType]);
  tracks.push({
    id: trackId,
    projectId,
    trackType,
    name: trackLabels[trackType] ?? trackType,
    order: trackType === 'science' ? 1 : trackType === 'story' ? 2 : tracks.length + 1,
    expectedSceneCount: ref.pageCount,
    sourceFolder: ref.folder,
  });

  for (const page of content.pages) {
    await importPage({
      manifest,
      projectId,
      trackId,
      trackType,
      folder,
      page,
      scenes,
      assets,
      promptSeeds,
      blockers,
      warnings,
    });
  }
}

async function importPage(ctx) {
  const { manifest, projectId, trackId, trackType, folder, page, scenes, assets, promptSeeds, blockers, warnings } = ctx;
  const requiredTextFields = ['text', 'imagePrompt', 'image', 'audio'];
  for (const field of requiredTextFields) {
    if (!page[field] || typeof page[field] !== 'string') {
      blockers.push({ code: `page.${field}_missing`, trackType, pageIndex: page.index, message: `${trackType} 第 ${page.index} 页缺少 ${field}。` });
    }
  }

  const sceneId = stableId('scene', [projectId, trackType, page.index]);
  const imageAsset = await buildAsset({ projectId, trackId, sceneId, trackType, page, folder, field: 'image', assetType: 'image', blockers, warnings });
  const audioAsset = await buildAsset({ projectId, trackId, sceneId, trackType, page, folder, field: 'audio', assetType: 'audio', blockers, warnings });

  if (imageAsset) assets.push(imageAsset);
  if (audioAsset) assets.push(audioAsset);

  scenes.push({
    id: sceneId,
    projectId,
    trackId,
    trackType,
    order: page.index,
    title: `${trackLabels[trackType] ?? trackType} ${String(page.index).padStart(2, '0')}`,
    scriptText: page.text ?? '',
    visualIntent: page.imagePrompt ?? '',
    referenceImageAssetId: imageAsset?.id ?? null,
    narrationAudioAssetId: audioAsset?.id ?? null,
    status: 'imported',
    sourcePage: {
      index: page.index,
      image: page.image ?? null,
      audio: page.audio ?? null,
      topic: manifest.chineseName,
      englishName: manifest.englishName ?? null,
    },
  });

  promptSeeds.push({
    id: stableId('prompt_seed', [sceneId, page.index]),
    sceneId,
    status: 'seed',
    createdBy: 'import',
    blocks: {
      sourceText: page.text ?? '',
      imagePrompt: page.imagePrompt ?? '',
    },
  });
}

async function buildAsset(ctx) {
  const { projectId, trackId, sceneId, trackType, page, folder, field, assetType, blockers, warnings } = ctx;
  const relPath = page[field];
  if (!relPath || typeof relPath !== 'string') return null;

  if (isUnsafeRelativePath(relPath)) {
    blockers.push({ code: `asset.${assetType}_unsafe_path`, trackType, pageIndex: page.index, message: `${field} 不允许使用绝对路径或 ../。` });
    return null;
  }

  const filePath = path.join(folder, relPath);
  const exists = await fileExists(filePath);
  if (!exists) {
    blockers.push({ code: `asset.${assetType}_missing`, trackType, pageIndex: page.index, message: `${trackType} 第 ${page.index} 页引用的 ${assetType} 不存在：${relPath}` });
    return null;
  }

  const metadata = await fileMetadata(filePath);
  const expectedNamePrefix = `${assetType === 'image' ? 'image' : 'audio'}_${page.index}`;
  if (!metadata.fileName.startsWith(expectedNamePrefix)) {
    warnings.push({ code: `asset.${assetType}_name_index_mismatch`, trackType, pageIndex: page.index, message: `${metadata.fileName} 与 index=${page.index} 命名不一致。` });
  }

  return {
    id: stableId('asset', [sceneId, assetType, relPath]),
    projectId,
    trackId,
    sceneId,
    assetType,
    role: assetType === 'image' ? 'scene_reference_image' : 'scene_narration_audio',
    relativePath: relPath,
    absolutePath: filePath,
    metadata,
  };
}

async function readJson(filePath, blockers, label, trackType = null) {
  try {
    return JSON.parse(await readFile(filePath, 'utf8'));
  } catch (error) {
    blockers.push({ code: 'json.read_failed', trackType, message: `${label} 读取或解析失败：${error.message}` });
    return null;
  }
}

async function fileExists(filePath) {
  try {
    await access(filePath);
    return true;
  } catch {
    return false;
  }
}

function isUnsafeRelativePath(value) {
  return path.isAbsolute(value) || value.split(/[\\/]+/).includes('..');
}

function buildFailedResult({ packageRoot, blockers, warnings }) {
  return {
    importReport: {
      status: 'blocked',
      packageRoot,
      subject: null,
      trackCount: 0,
      sceneCount: 0,
      assetCount: 0,
      promptSeedCount: 0,
      blockers,
      warnings,
    },
    project: null,
    tracks: [],
    scenes: [],
    assets: [],
    promptSeeds: [],
  };
}
