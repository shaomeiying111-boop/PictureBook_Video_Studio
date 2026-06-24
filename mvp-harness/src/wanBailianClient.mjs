import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { createHash } from 'node:crypto';

const REDACTED = '[REDACTED]';
const REDACTED_DATA_URL = 'data:image/[REDACTED];base64,[REDACTED]';
const REDACTED_VIDEO_URL = 'https://dashscope-result/[REDACTED].mp4';
const REDACTED_IMAGE_URL = 'https://dashscope-result/[REDACTED].png';

export async function readWanCredentials(options = {}) {
  const keyFile = options.keyFile ?? path.resolve('..', 'key文件', 'wan-key');
  const text = await readFile(keyFile, 'utf8');
  const apiKey = process.env.DASHSCOPE_API_KEY || process.env.BAILIAN_API_KEY || extractApiKey(text);
  const endpoint = normalizeWanEndpoint(options.endpoint || process.env.BAILIAN_WAN_ENDPOINT || extractEndpoint(text), {
    service: options.service ?? 'video',
  });

  if (!apiKey) throw new Error('Wan API key not found in env or key file');
  if (!endpoint) throw new Error('Wan endpoint URL not found in env or key file');

  return {
    apiKey,
    endpoint,
    taskEndpointBase: deriveTaskEndpointBase(endpoint),
    keyFile,
    redacted: {
      apiKey: redactApiKey(apiKey),
      endpoint,
      keyFile: path.basename(keyFile),
    },
  };
}

export async function submitWanTask({ credentials, payload }) {
  const response = await fetch(credentials.endpoint, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${credentials.apiKey}`,
      'Content-Type': 'application/json',
      'X-DashScope-Async': 'enable',
    },
    body: JSON.stringify(payload),
  });
  const body = await readJsonResponse(response);
  if (!response.ok) {
    const err = new Error(`Wan task create failed: HTTP ${response.status}`);
    err.response = body;
    err.status = response.status;
    throw err;
  }
  return body;
}

export async function pollWanTask({ credentials, taskId, pollIntervalMs = 15000, maxPolls = 40, onPoll }) {
  const history = [];
  for (let attempt = 1; attempt <= maxPolls; attempt += 1) {
    if (attempt > 1) await sleep(pollIntervalMs);
    const response = await fetch(`${credentials.taskEndpointBase}/${taskId}`, {
      method: 'GET',
      headers: { Authorization: `Bearer ${credentials.apiKey}` },
    });
    const body = await readJsonResponse(response);
    const status = body?.output?.task_status ?? 'UNKNOWN';
    const item = {
      attempt,
      status,
      requestId: body?.request_id ?? null,
      code: body?.output?.code ?? body?.code ?? null,
      message: body?.output?.message ?? body?.message ?? null,
      polledAt: new Date().toISOString(),
    };
    history.push(item);
    if (onPoll) onPoll(item);
    if (!response.ok) {
      const err = new Error(`Wan task poll failed: HTTP ${response.status}`);
      err.response = body;
      err.status = response.status;
      err.history = history;
      throw err;
    }
    if (status === 'SUCCEEDED') return { status, response: body, history };
    if (['FAILED', 'CANCELED', 'UNKNOWN'].includes(status)) return { status, response: body, history };
  }
  return { status: 'TIMEOUT', response: null, history };
}

export async function downloadWanVideo({ videoUrl, outputFile }) {
  const response = await fetch(videoUrl);
  if (!response.ok) throw new Error(`Video download failed: HTTP ${response.status}`);
  const arrayBuffer = await response.arrayBuffer();
  const buffer = Buffer.from(arrayBuffer);
  await mkdir(path.dirname(outputFile), { recursive: true });
  await writeFile(outputFile, buffer);
  return {
    outputFile,
    sizeBytes: buffer.byteLength,
    sha256: createHash('sha256').update(buffer).digest('hex'),
  };
}

export async function downloadWanImage({ imageUrl, outputFile }) {
  const response = await fetch(imageUrl);
  if (!response.ok) throw new Error(`Image download failed: HTTP ${response.status}`);
  const arrayBuffer = await response.arrayBuffer();
  const buffer = Buffer.from(arrayBuffer);
  await mkdir(path.dirname(outputFile), { recursive: true });
  await writeFile(outputFile, buffer);
  return {
    outputFile,
    sizeBytes: buffer.byteLength,
    sha256: createHash('sha256').update(buffer).digest('hex'),
  };
}

export function redactWanRequestPreview(requestPreview) {
  return redactSecrets(requestPreview);
}

export function redactWanResponse(value) {
  return redactSecrets(value);
}

export function redactApiKey(value) {
  if (!value) return REDACTED;
  return `${value.slice(0, 3)}...${value.slice(-4)}`;
}


function normalizeWanEndpoint(value, options = {}) {
  if (!value) return null;
  const url = new URL(value);
  const servicePath = options.service === 'image'
    ? '/api/v1/services/aigc/image-generation/generation'
    : '/api/v1/services/aigc/video-generation/video-synthesis';
  if (url.pathname.includes(servicePath)) return url.toString();
  if (url.hostname === 'dashscope.aliyuncs.com') {
    return `${url.origin}${servicePath}`;
  }
  if (url.pathname.includes('/compatible-mode/')) {
    return `${url.origin}${servicePath}`;
  }
  return url.toString();
}

function extractApiKey(text) {
  return text.match(/sk-[A-Za-z0-9_-]+/)?.[0] ?? null;
}

function extractEndpoint(text) {
  return text.match(/https?:\/\/[^\s，,]+/)?.[0] ?? null;
}

function deriveTaskEndpointBase(endpoint) {
  const url = new URL(endpoint);
  return `${url.origin}/api/v1/tasks`;
}

async function readJsonResponse(response) {
  const text = await response.text();
  if (!text) return {};
  try {
    return JSON.parse(text);
  } catch (error) {
    return { rawText: text, parseError: error.message };
  }
}

function redactSecrets(value) {
  if (Array.isArray(value)) return value.map(redactSecrets);
  if (!value || typeof value !== 'object') {
    if (typeof value === 'string') return redactString(value);
    return value;
  }
  return Object.fromEntries(Object.entries(value).map(([key, item]) => {
    if (/authorization|api[_-]?key|token|secret/i.test(key)) return [key, REDACTED];
    return [key, redactSecrets(item)];
  }));
}

function redactString(value) {
  if (value.startsWith('data:image/') && value.includes(';base64,')) return REDACTED_DATA_URL;
  if (/^https?:\/\/.*\.mp4\?/i.test(value) || /dashscope.*oss.*\.mp4/i.test(value)) return REDACTED_VIDEO_URL;
  if (/^https?:\/\/.*\.(png|jpe?g|webp|bmp)\?/i.test(value) || /dashscope.*oss.*\.(png|jpe?g|webp|bmp)/i.test(value)) return REDACTED_IMAGE_URL;
  return value.replace(/Bearer\s+sk-[A-Za-z0-9_-]+/g, `Bearer ${REDACTED}`).replace(/sk-[A-Za-z0-9_-]+/g, REDACTED);
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
