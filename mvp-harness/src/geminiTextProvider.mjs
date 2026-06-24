import { readFile } from 'node:fs/promises';
import { createSign } from 'node:crypto';

const defaultCredentialPath = '../key文件/gemini-for-content-06b2e1b3159e.json';
const defaultModelName = 'gemini-3.1-pro-preview';
const cloudPlatformScope = 'https://www.googleapis.com/auth/cloud-platform';

export class GeminiTextProvider {
  constructor({
    credentialPath = process.env.GEMINI_CREDENTIALS_FILE || process.env.GOOGLE_APPLICATION_CREDENTIALS || defaultCredentialPath,
    modelName = process.env.TEXT_MODEL_PLAN_MODEL || process.env.TEXT_MODEL_DRAFT_MODEL || defaultModelName,
    location = process.env.GOOGLE_CLOUD_LOCATION || process.env.VERTEX_LOCATION || process.env.GEMINI_VERTEX_LOCATION || 'global',
    timeoutMs = Number(process.env.GEMINI_TIMEOUT_MS || 180000),
    fetchImpl = globalThis.fetch,
  } = {}) {
    if (!fetchImpl) throw new Error('global fetch is not available in this Node.js runtime');
    this.credentialPath = credentialPath;
    this.modelName = modelName;
    this.location = location;
    this.timeoutMs = timeoutMs;
    this.fetch = fetchImpl;
    this.credentialPromise = null;
    this.accessToken = null;
    this.accessTokenExpiresAt = 0;
  }

  async describe() {
    const credential = await this.loadCredential();
    return {
      providerId: 'gemini',
      modelName: this.modelName,
      authType: credential.authType,
      backend: credential.authType === 'service_account' ? 'vertex_ai' : 'gemini_api',
      location: credential.authType === 'service_account' ? this.location : null,
    };
  }

  async generateJson({ messages, modelName = this.modelName, temperature = 0.35, requestLabel = 'gemini-request' }) {
    const credential = await this.loadCredential();
    const body = buildGenerateContentBody(messages, { temperature });
    const startedAt = new Date().toISOString();
    const response = await this.callGenerateContent({ credential, modelName, body, requestLabel });
    const completedAt = new Date().toISOString();
    const text = extractCandidateText(response.raw);
    let parsed = null;
    let parseError = null;
    try {
      parsed = parseJsonText(text);
    } catch (error) {
      parseError = error.message;
    }

    return {
      providerId: 'gemini',
      modelName,
      authType: credential.authType,
      backend: credential.authType === 'service_account' ? 'vertex_ai' : 'gemini_api',
      requestLabel,
      startedAt,
      completedAt,
      text,
      parsed,
      parseError,
      raw: response.raw,
      responseMeta: {
        status: response.status,
        usageMetadata: response.raw?.usageMetadata ?? null,
        finishReason: response.raw?.candidates?.[0]?.finishReason ?? null,
      },
    };
  }

  async callGenerateContent({ credential, modelName, body, requestLabel }) {
    const { url, headers } = await this.buildEndpointAndHeaders(credential, modelName);
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), this.timeoutMs);
    try {
      const res = await this.fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...headers,
        },
        body: JSON.stringify(body),
        signal: controller.signal,
      });
      const rawText = await res.text();
      let raw;
      try {
        raw = rawText ? JSON.parse(rawText) : {};
      } catch {
        raw = { nonJsonResponse: rawText };
      }
      if (!res.ok) {
        throw new Error(`${requestLabel} failed with HTTP ${res.status}: ${redactSensitiveText(summarizeErrorBody(raw))}`);
      }
      return { status: res.status, raw };
    } finally {
      clearTimeout(timeout);
    }
  }

  async buildEndpointAndHeaders(credential, modelName) {
    if (credential.authType === 'api_key') {
      return {
        url: `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(modelName)}:generateContent`,
        headers: { 'x-goog-api-key': credential.apiKey },
      };
    }

    const token = await this.getServiceAccountAccessToken(credential);
    const host = this.location === 'global' ? 'aiplatform.googleapis.com' : `${this.location}-aiplatform.googleapis.com`;
    return {
      url: `https://${host}/v1/projects/${encodeURIComponent(credential.projectId)}/locations/${encodeURIComponent(this.location)}/publishers/google/models/${encodeURIComponent(modelName)}:generateContent`,
      headers: { Authorization: `Bearer ${token}` },
    };
  }

  async loadCredential() {
    if (this.credentialPromise) return this.credentialPromise;
    this.credentialPromise = this.readCredential();
    return this.credentialPromise;
  }

  async readCredential() {
    const envApiKey = process.env.GOOGLE_API_KEY || process.env.GEMINI_API_KEY;
    if (envApiKey) return { authType: 'api_key', apiKey: envApiKey };

    const text = await readFile(this.credentialPath, 'utf8');
    const json = JSON.parse(text);
    const jsonApiKey = json.apiKey || json.api_key || json.GEMINI_API_KEY || json.GOOGLE_API_KEY || json.key;
    if (jsonApiKey) return { authType: 'api_key', apiKey: jsonApiKey };
    if (json.type === 'service_account') {
      for (const field of ['client_email', 'private_key', 'token_uri', 'project_id']) {
        if (!json[field]) throw new Error(`service account credential missing ${field}`);
      }
      return {
        authType: 'service_account',
        clientEmail: json.client_email,
        privateKey: json.private_key,
        tokenUri: json.token_uri,
        projectId: json.project_id,
      };
    }
    throw new Error('Unsupported Gemini credential JSON. Expected API key JSON or service_account JSON.');
  }

  async getServiceAccountAccessToken(credential) {
    const now = Math.floor(Date.now() / 1000);
    if (this.accessToken && this.accessTokenExpiresAt - 60 > now) return this.accessToken;

    const assertion = signServiceAccountJwt(credential, now);
    const res = await this.fetch(credential.tokenUri, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer',
        assertion,
      }),
    });
    const rawText = await res.text();
    let raw;
    try {
      raw = rawText ? JSON.parse(rawText) : {};
    } catch {
      raw = { nonJsonResponse: rawText };
    }
    if (!res.ok) {
      throw new Error(`service account token exchange failed with HTTP ${res.status}: ${redactSensitiveText(summarizeErrorBody(raw))}`);
    }
    if (!raw.access_token) throw new Error('service account token exchange did not return access_token');
    this.accessToken = raw.access_token;
    this.accessTokenExpiresAt = now + Number(raw.expires_in || 3600);
    return this.accessToken;
  }
}

function buildGenerateContentBody(messages, { temperature }) {
  const systemText = messages.filter((item) => item.role === 'system').map((item) => item.content).join('\n\n');
  const userText = messages.filter((item) => item.role !== 'system').map((item) => item.content).join('\n\n');
  return {
    ...(systemText ? { systemInstruction: { parts: [{ text: systemText }] } } : {}),
    contents: [
      {
        role: 'user',
        parts: [{ text: userText }],
      },
    ],
    generationConfig: {
      temperature,
      responseMimeType: 'application/json',
    },
  };
}

function signServiceAccountJwt(credential, now) {
  const header = { alg: 'RS256', typ: 'JWT' };
  const claims = {
    iss: credential.clientEmail,
    scope: cloudPlatformScope,
    aud: credential.tokenUri,
    iat: now,
    exp: now + 3600,
  };
  const unsigned = `${base64urlJson(header)}.${base64urlJson(claims)}`;
  const signer = createSign('RSA-SHA256');
  signer.update(unsigned);
  signer.end();
  const signature = signer.sign(credential.privateKey);
  return `${unsigned}.${base64url(signature)}`;
}

function base64urlJson(value) {
  return base64url(Buffer.from(JSON.stringify(value), 'utf8'));
}

function base64url(buffer) {
  return Buffer.from(buffer)
    .toString('base64')
    .replace(/=/g, '')
    .replace(/\+/g, '-')
    .replace(/\//g, '_');
}

export function extractCandidateText(raw) {
  const parts = raw?.candidates?.[0]?.content?.parts ?? [];
  return parts.map((part) => part.text ?? '').join('').trim();
}

export function parseJsonText(text) {
  const cleaned = stripJsonFences(text);
  try {
    return JSON.parse(cleaned);
  } catch (error) {
    const extracted = extractFirstJsonObject(cleaned);
    if (!extracted) throw new Error(`Gemini response was not valid JSON: ${error.message}`);
    return JSON.parse(extracted);
  }
}

function stripJsonFences(text) {
  return String(text || '')
    .trim()
    .replace(/^```(?:json)?\s*/i, '')
    .replace(/\s*```$/i, '')
    .trim();
}

function extractFirstJsonObject(text) {
  const start = text.indexOf('{');
  if (start < 0) return null;

  let depth = 0;
  let inString = false;
  let escaped = false;
  for (let index = start; index < text.length; index += 1) {
    const char = text[index];
    if (inString) {
      if (escaped) {
        escaped = false;
      } else if (char === '\\') {
        escaped = true;
      } else if (char === '"') {
        inString = false;
      }
      continue;
    }

    if (char === '"') {
      inString = true;
    } else if (char === '{') {
      depth += 1;
    } else if (char === '}') {
      depth -= 1;
      if (depth === 0) return text.slice(start, index + 1);
    }
  }

  return null;
}

function summarizeErrorBody(raw) {
  if (raw?.error?.message) return raw.error.message;
  if (raw?.nonJsonResponse) return String(raw.nonJsonResponse).slice(0, 800);
  return JSON.stringify(raw).slice(0, 800);
}

function redactSensitiveText(text) {
  return String(text || '')
    .replace(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+/g, '[redacted-email]')
    .replace(/ya29\.[A-Za-z0-9._-]+/g, '[redacted-token]')
    .replace(/AIza[0-9A-Za-z_-]{20,}/g, '[redacted-api-key]')
    .replace(/-----BEGIN PRIVATE KEY-----[\s\S]*?-----END PRIVATE KEY-----/g, '[redacted-private-key]');
}
