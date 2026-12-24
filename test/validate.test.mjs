import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');

test('platforms.json has valid schema, unique IDs, and strictly $0 user fees', () => {
  const platforms = JSON.parse(fs.readFileSync(path.join(root, 'data', 'platforms.json'), 'utf8'));
  assert.ok(Array.isArray(platforms) && platforms.length >= 20, 'Expected at least 20 platforms');
  const ids = new Set();
  for (const p of platforms) {
    assert.ok(p.id && !ids.has(p.id), `Duplicate or missing id: ${p.id}`);
    ids.add(p.id);
    assert.equal(p.userFeeUsd, 0, `Platform ${p.id} must have $0 user fee`);
    assert.match(p.url, /^https:\/\//, `Platform ${p.id} must use https://`);
    assert.ok(Array.isArray(p.regions) && p.regions.length > 0);
    assert.ok(Array.isArray(p.bestRoles) && p.bestRoles.length > 0);
  }
});

test('occupation_moats.json covers all 12 roles with 3 AI failure modes each', () => {
  const moats = JSON.parse(fs.readFileSync(path.join(root, 'data', 'occupation_moats.json'), 'utf8'));
  assert.equal(moats.length, 12);
  for (const m of moats) {
    assert.equal(m.aiFailureModes.length, 3);
    assert.ok(m.adCacUsd[0] < m.adCacUsd[1]);
    assert.ok(m.trialPayUsd[0] < m.trialPayUsd[1]);
  }
});

test('cli.mjs filters cleanly by role and country in JSON mode', () => {
  const out = execFileSync(process.execPath, [path.join(root, 'cli.mjs'), '--role', 'healthcare', '--country', 'US', '--json'], {
    encoding: 'utf8',
  });
  const parsed = JSON.parse(out);
  assert.ok(parsed.length >= 5);
  assert.ok(parsed.every((p) => p.bestRoles.includes('healthcare')));
});
