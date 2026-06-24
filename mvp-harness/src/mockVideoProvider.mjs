import { stableId } from './ids.mjs';
import { buildVideoGenerationRequestsFromPromptDrafts, defaultVideoModelProfile } from './videoGenerationRequestAdapter.mjs';

export function buildMockVideoGeneration(promptProtocol, options = {}) {
  const now = options.now;
  const requestBundle = buildVideoGenerationRequestsFromPromptDrafts(promptProtocol.promptDrafts, {
    now,
    providerProfile: {
      ...defaultVideoModelProfile,
      providerId: 'mock-video-provider',
      modelName: 'mock-image-to-video-v1',
      providerParams: { mode: 'snapshot_only' },
    },
    seedBase: 1000,
  });

  const generationJobs = [];
  const clipCandidates = [];

  for (const request of requestBundle.videoGenerationRequests) {
    const job = {
      id: stableId('generation_job', [request.id, 'succeeded']),
      sceneId: request.sceneId,
      trackId: request.trackId,
      promptDraftId: request.promptDraftId,
      promptDraftVersion: request.promptDraftVersion,
      confirmedPromptSnapshotId: request.confirmedPromptSnapshotId,
      providerId: request.providerId,
      modelName: request.modelName,
      status: 'succeeded',
      inputSnapshot: request,
      outputClipAssetId: stableId('clip_asset', [request.sceneId, request.promptDraftId]),
      errorCode: null,
      errorMessage: null,
      startedAt: now,
      finishedAt: now,
    };

    const clip = {
      id: stableId('clip', [job.outputClipAssetId]),
      sceneId: request.sceneId,
      generationJobId: job.id,
      assetId: job.outputClipAssetId,
      status: 'review_pending',
      mockUri: `mock://clips/${job.outputClipAssetId}.mp4`,
      durationSeconds: request.durationSeconds,
      createdAt: now,
    };

    generationJobs.push(job);
    clipCandidates.push(clip);
  }

  return {
    provider: 'mock-video-provider',
    status: requestBundle.counts.failedRequests > 0 ? 'validation_failed' : 'completed',
    confirmedPromptSnapshots: requestBundle.confirmedPromptSnapshots,
    videoGenerationRequests: requestBundle.videoGenerationRequests,
    validationReport: requestBundle.validationReport,
    generationJobs,
    clipCandidates,
  };
}
