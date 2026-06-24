import { createHash } from 'node:crypto';

export function stableHash(value, length = 16) {
  return createHash('sha1').update(String(value)).digest('hex').slice(0, length);
}

export function stableId(prefix, parts) {
  const raw = Array.isArray(parts) ? parts.join('|') : String(parts);
  return `${prefix}_${stableHash(raw, 12)}`;
}

export function compactSlug(value) {
  return String(value)
    .trim()
    .toLowerCase()
    .replace(/\s+/g, '-')
    .replace(/[\\/:*?"<>|]+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '') || 'untitled';
}

export function hashJson(value) {
  return stableHash(JSON.stringify(value), 20);
}
