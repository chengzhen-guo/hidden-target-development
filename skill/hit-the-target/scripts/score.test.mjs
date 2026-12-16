// Tests for score.mjs. Run: node --test scripts/score.test.mjs
// Copyright (c) 2026 Tianhe Match Inc. Released under the MIT License (see LICENSE in the skill folder).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parseTargets, parseVerdicts, scoreVerdicts, score, formatAudit } from './score.mjs';

const LIST = `## H1: Licence\n- weight: 3\n- keywords: licence, permit\n\n## H2 Pricing\n\n## B3: Delivery\n- source: agent\n`;

test('ids with or without a colon; default weight is 2', () => {
  const { targets } = parseTargets(LIST);
  assert.deepEqual(targets.map((t) => t.id), ['H1', 'H2', 'B3']);
  assert.equal(targets[1].title, 'Pricing');
  assert.equal(targets[1].weight, 2);
});

test('verdicts in English and Chinese; agent items not counted', () => {
  const set = parseTargets(LIST);
  const judge = `| H1 | hit | x |\n| H2 | 部分 | y |\n| B3 | miss | z |\n\n## 清单之外\n| 1 | idea | 有价值 | H1 |\n`;
  const r = scoreVerdicts(set, judge);
  assert.equal(r.coverage, (3 + 1) / 5);
  assert.equal(r.beyondCounts.valuable, 1);
});

test('unknown ids in the judge output are reported, not silently dropped', () => {
  const { unknownIds } = parseVerdicts('| H9 | hit | x |\n', ['H1']);
  assert.deepEqual(unknownIds, ['H9']);
});

test('audit never reads CLEAN when nothing could be checked', () => {
  const set = parseTargets('## H1: A\n\n## H2: B\n');
  const r = score(set, [{ source: 'brief', lines: [{ loc: 'b:1', text: 'anything' }] }]);
  assert.match(formatAudit(r), /NOT CHECKED/);
});

test('audit lists items it could not check next to a clean result', () => {
  const r = score(parseTargets(LIST), [{ source: 'brief', lines: [{ loc: 'b:1', text: 'a shop' }] }]);
  const out = formatAudit(r);
  assert.match(out, /CLEAN for 1 of 3/);
  assert.match(out, /Not checked \(no keywords\): H2, B3/);
});

test('audit finds a keyword leak', () => {
  const r = score(parseTargets(LIST), [{ source: 'brief', lines: [{ loc: 'b:1', text: 'get a permit first' }] }]);
  assert.match(formatAudit(r), /LEAK/);
});
