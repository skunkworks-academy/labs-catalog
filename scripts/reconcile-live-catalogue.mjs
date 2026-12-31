#!/usr/bin/env node
// Exact IDs only. No title matching, promotion, API writes or fixture data.
import { readFileSync } from 'node:fs';
function index(data, label) {
  if (!Array.isArray(data)) throw new Error(label + ' must be an array');
  const result = new Map();
  for (const row of data) {
    if (typeof row?.id !== 'string' || !row.id.trim() || result.has(row.id))
      throw new Error(label + ': missing or duplicate lab ID');
    result.set(row.id, row);
  }
  return result;
}
const paths = process.argv.slice(2);
if (paths.length !== 2) {
  console.error('Usage: node scripts/reconcile-live-catalogue.mjs data/catalog.json <captured live catalogue JSON>');
  process.exitCode = 2;
} else {
  const [registry, live] = paths.map((path,i) => index(JSON.parse(readFileSync(path, 'utf8').replace(/^\uFEFF/, '')), i ? 'live' : 'registry'));
  const rows = [...new Set([...registry.keys(), ...live.keys()])].sort().map(id => {
    const r = registry.get(id);
    const l = live.get(id);
    return {id, registryStatus:r?.status ?? null, liveStatus:l?.status ?? null,
      guideUrl:l?.guideUrl ?? null,
      requiresReview: !r || !l || (r.status === 'published' ? l.status !== 'available' : l.status === 'available')};
  });
  console.log(JSON.stringify(rows, null, 2));
}
