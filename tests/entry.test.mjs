import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));

test('encodes the sample input exactly', () => {
  const dir = mkdtempSync(join(tmpdir(), 'tiny-rle-'));
  const input = join(dir, 'input');
  const output = join(dir, 'output');
  mkdirSync(input);
  mkdirSync(output);
  writeFileSync(join(input, 'sample.in'), '3\r\nAAABBC\r\nZZZZZ\r\nABBBAA\r\n');

  const run = spawnSync(process.execPath, [join(root, 'main.mjs')], {
    env: { ...process.env, I: input, O: output },
    encoding: 'utf8',
  });

  assert.equal(run.status, 0, run.stderr);
  assert.equal(readFileSync(join(output, 'sample.out'), 'utf8'), '3A2B1C\n5Z\n1A3B2A\n');
});

test('handles long runs and single characters', () => {
  const dir = mkdtempSync(join(tmpdir(), 'tiny-rle-'));
  const input = join(dir, 'input');
  const output = join(dir, 'output');
  mkdirSync(input);
  mkdirSync(output);
  writeFileSync(join(input, 'case.in'), '2\nAAAAAAAAAAAA\nQ\n');

  const run = spawnSync(process.execPath, [join(root, 'main.mjs')], {
    env: { ...process.env, I: input, O: output },
    encoding: 'utf8',
  });

  assert.equal(run.status, 0, run.stderr);
  assert.equal(readFileSync(join(output, 'case.out'), 'utf8'), '12A\n1Q\n');
});
