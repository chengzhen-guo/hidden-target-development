#!/usr/bin/env node
// SPDX-License-Identifier: MIT
// Copyright (c) 2026 Tianhe Match Inc. Released under the MIT License (see LICENSE in the skill folder).
//
// hit-the-target scorer for Hidden-Target Development (HTD): checks whether work produced by an agent covers a
// hidden list (the builder's own rough list) that the agent was never shown.
//
// Two modes:
// - Keyword pre-score (default): keyword/synonym matching over files or a git range. A keyword hit is a
//   candidate, a keyword miss is not a miss.
// - Judge verdicts (--verdicts judge.md): reads a blind judge's hit / partial / miss table and its
//   "Beyond your list" table, computes weighted coverage (hit 1, partial 0.5, miss 0; half credit for targets
//   the builder steered toward, --hinted; or credit by hint-ladder level, --levels), lists the beyond-list findings, prints the coarse signal sentence
//   that may be passed back to the explorer, and the honesty warning.
// Plus --audit: leak check for any text the explorer will see (brief, signal sentence).
//
// Targets marked `- source: agent` (added by the builder after reading an agent's finding) are reported as
// learned and are not counted in coverage; `- source: given` (an item the brief itself states) is reported, not counted, so the list growing from the agent's own output does not inflate it.
//
// Usage:
//   node scripts/score.mjs <targets.md|targets.json> [paths...] [--git <range>] [--json]
//        [--threshold 0.7] [--max-evidence 5] [--cwd <dir>] [--audit]
//   node scripts/score.mjs <targets.md> --verdicts <judge.md> [--hinted id1,id2] [--levels id1=2,id2=4] [--declined id3] [--json] [--signal]
// --levels: the highest hint-ladder level a Coach sent for each item before it was first hit (see SKILL.md,
// "The hint ladder"). Credit multiplier by level: 0 or 1 -> 1, 2 -> 0.75, 3 -> 0.5, 4 -> 0 (told; still counted).
// --hinted is the same as level 3.
// --declined: items the explorer declined with reasons and the builder let go (no level 4). Listed with the
// level reached; with level 3, level 4 and the others they are "your own calls" (SKILL.md, "What the levels tell you").
// Exit code: 0 = done, 2 = usage / input error; 1 only when you pass --threshold and coverage is below it.
// With --audit: 0 = no keyword found (items without keywords are listed as not checked), 1 = leak, 2 = error,
//   3 = nothing could be checked (no target has keywords).
// --hash: prints the SHA-256 of the target file and the time (for targets.sha256), exit 0. A leading ~ in paths is expanded.
// With --signal: prints only the coarse signal sentence, exit 0.
import { execFileSync } from 'node:child_process';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { extname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';
import { homedir } from 'node:os';

const SKIP_DIRS = new Set(['node_modules', '.git', 'dist', 'coverage', 'test-results', 'playwright-report', '.pnpm']);
const BINARY_EXT = new Set(['.png', '.jpg', '.jpeg', '.gif', '.webp', '.avif', '.ico', '.pdf', '.zip', '.gz', '.mp4', '.mov', '.mp3', '.wav', '.woff', '.woff2', '.ttf', '.otf', '.db', '.sqlite', '.exe', '.dll']);

/** Full-width -> half-width (NFKC), lower case, curly quotes straightened. Same transform for keywords and text. */
export function normalize(s) {
  return s.normalize('NFKC').toLowerCase().replace(/[‘’]/g, "'").replace(/[“”]/g, '"');
}

const escapeRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/**
 * One keyword -> RegExp over normalized text.
 * - `/pattern/` is a raw regular expression (case-insensitive).
 * - A trailing `*` makes it a prefix: `tent*` matches tent, tents, tented.
 * - Spaces, `-` and `_` inside a keyword match any run of spaces, `-` or `_`: "sleeping bag" ~ "sleeping-bag".
 * - Latin letters/digits at either end need a word boundary (so "tent" does not match "content");
 *   CJK and other scripts match as substrings.
 */
export function compileKeyword(keyword) {
  const raw = keyword.trim();
  const re = /^\/(.+)\/([a-z]*)$/.exec(raw);
  if (re) return new RegExp(re[1], re[2].includes('i') ? re[2] : re[2] + 'i');
  let k = normalize(raw);
  const prefix = k.endsWith('*');
  if (prefix) k = k.slice(0, -1).trimEnd();
  if (!k) throw new Error(`empty keyword: "${keyword}"`);
  const body = k.split(/[\s\-_]+/).filter(Boolean).map(escapeRe).join('[\\s\\-_]+');
  const word = /[a-z0-9]/;
  const start = word.test(k[0]) ? '(?<![a-z0-9])' : '';
  const end = !prefix && word.test(k[k.length - 1]) ? '(?![a-z0-9])' : '';
  return new RegExp(start + body + end);
}

const toList = (v) => (Array.isArray(v) ? v : String(v ?? '').split(/[,，、;；]/)).map((x) => String(x).trim()).filter(Boolean);
const toBool = (v) => v === true || /^(true|yes|y|1|是)$/i.test(String(v ?? '').trim());

function finishTarget(t, i) {
  const id = String(t.id ?? '').trim() || `target-${i + 1}`;
  const weight = t.weight === undefined || t.weight === '' ? 2 : Number(t.weight);
  if (!Number.isFinite(weight) || weight < 0) throw new Error(`target ${id}: weight must be a number >= 0`);
  const minHits = t.minHits === undefined || t.minHits === '' ? 1 : Number(t.minHits);
  const keywords = toList(t.keywords);
  const source = String(t.source ?? '').trim().toLowerCase() || 'me';
  return { id, title: String(t.title ?? '').trim(), description: String(t.description ?? '').trim(), dimension: String(t.dimension ?? '').trim() || null, keywords, weight, hinted: toBool(t.hinted), must: toBool(t.must), minHits, source, added: String(t.added ?? '').trim() || null, patterns: keywords.map(compileKeyword) };
}

/**
 * Target file. JSON: { "threshold"?: 0.7, "targets": [{ id, title?, description?, dimension?, keywords, weight?, hinted?, minHits? }] }
 * (a bare array also works). Markdown: one `## id: title` heading per target, followed by `- key: value` lines
 * (keywords, weight, dimension, hinted, min-hits) and free text as the description. An optional `threshold: 0.7` line before
 * the first target sets the pass mark.
 */
export function parseTargets(text, format = text.trimStart().startsWith('{') || text.trimStart().startsWith('[') ? 'json' : 'md') {
  if (format === 'json') {
    const data = JSON.parse(text);
    const list = Array.isArray(data) ? data : data.targets;
    if (!Array.isArray(list)) throw new Error('JSON target file needs a "targets" array');
    return { threshold: Array.isArray(data) ? null : (data.threshold ?? null), targets: list.map(finishTarget) };
  }
  let threshold = null;
  const raw = [];
  let cur = null;
  const keyMap = { keywords: 'keywords', keyword: 'keywords', synonyms: 'keywords', 关键词: 'keywords', weight: 'weight', 权重: 'weight', hinted: 'hinted', hint: 'hinted', 提示: 'hinted', 'min-hits': 'minHits', minhits: 'minHits', title: 'title', dimension: 'dimension', dim: 'dimension', 维度: 'dimension', source: 'source', 来源: 'source', added: 'added', must: 'must', 必须: 'must' };
  for (const line of text.split(/\r?\n/)) {
    const h = /^##\s+([^:：]+?)\s*(?:[:：]\s*(.*))?$/.exec(line);
    if (h) {
      let id = h[1], title = h[2] ?? '';
      // "## H1 Some title" (no colon): take a short code-like first word as the id.
      const sp = h[2] === undefined && /^([A-Za-z]{0,4}\d+[A-Za-z0-9.-]*|[A-Za-z]+-\d+)\s+(.+)$/.exec(id);
      if (sp) [id, title] = [sp[1], sp[2]];
      cur = { id, title, desc: [] };
      raw.push(cur);
      continue;
    }
    if (!cur) {
      const th = /^\s*threshold\s*[:：]\s*([\d.]+)\s*(%?)\s*$/i.exec(line);
      if (th) threshold = Number(th[1]) / (th[2] ? 100 : 1);
      continue;
    }
    const kv = /^\s*[-*]\s*([\w一-鿿-]+)\s*[:：]\s*(.*)$/.exec(line);
    const key = kv && keyMap[kv[1].toLowerCase()];
    if (key === 'keywords') cur.keywords = [...(cur.keywords ?? []), ...toList(kv[2])];
    else if (key) cur[key] = kv[2].trim();
    else if (line.trim()) cur.desc.push(line.trim());
  }
  return { threshold, targets: raw.map((t, i) => finishTarget({ ...t, description: t.desc.join(' ') }, i)) };
}

/** Text documents: { source, lines: [{ loc, text }] }. */
function fileDoc(path, base) {
  const buf = readFileSync(path);
  if (buf.subarray(0, 8000).includes(0)) return null;
  const rel = relative(base, path).replaceAll('\\', '/') || path;
  return { source: rel, lines: buf.toString('utf8').split(/\r?\n/).map((text, i) => ({ loc: `${rel}:${i + 1}`, text })) };
}

export function readPaths(paths, base = process.cwd()) {
  const docs = [];
  const walk = (p) => {
    const st = statSync(p);
    if (st.isDirectory()) {
      for (const name of readdirSync(p).sort()) if (!SKIP_DIRS.has(name)) walk(join(p, name));
    } else if (!BINARY_EXT.has(extname(p).toLowerCase())) {
      const d = fileDoc(p, base);
      if (d) docs.push(d);
    }
  };
  for (const p of paths) walk(resolve(base, p));
  return docs;
}

/** Parses `git log -p` output: commit messages plus added lines of each diff (removed lines do not count). */
export function parseGitLog(out) {
  const docs = [];
  let sha = '';
  let msg = null;
  let file = null;
  let newLine = 0;
  for (const line of out.split(/\r?\n/)) {
    const c = /^@@htt-commit ([0-9a-f]{7,40})@@$/.exec(line);
    if (c) {
      sha = c[1].slice(0, 7);
      msg = { source: `commit ${sha}`, lines: [] };
      docs.push(msg);
      file = null;
      continue;
    }
    if (line === '@@htt-end@@') {
      msg = null;
      continue;
    }
    if (msg) {
      msg.lines.push({ loc: `commit ${sha} (message)`, text: line });
      continue;
    }
    const f = /^\+\+\+ (?:b\/)?(.+)$/.exec(line);
    if (f) {
      file = f[1] === '/dev/null' ? null : { source: `${f[1]}@${sha}`, path: f[1], lines: [] };
      if (file) docs.push(file);
      continue;
    }
    const hunk = /^@@ -\d+(?:,\d+)? \+(\d+)(?:,\d+)? @@/.exec(line);
    if (hunk) {
      newLine = Number(hunk[1]);
      continue;
    }
    if (!file || line.startsWith('---')) continue;
    if (line.startsWith('+')) {
      file.lines.push({ loc: `${file.path}:${newLine}@${sha}`, text: line.slice(1) });
      newLine++;
    } else if (line.startsWith(' ')) newLine++;
  }
  return docs;
}

export function readGit(range, cwd = process.cwd()) {
  const out = execFileSync('git', ['log', '-p', '--unified=0', '--no-color', '--no-ext-diff', '--format=@@htt-commit %H@@%n%B%n@@htt-end@@', range], { cwd, encoding: 'utf8', maxBuffer: 512 * 1024 * 1024 });
  return parseGitLog(out);
}

/** Scores every target against the documents. Hinted targets earn half their weight. */
export function score(targetSet, docs, { maxEvidence = 5, threshold = targetSet.threshold } = {}) {
  const norm = docs.map((d) => ({ ...d, lines: d.lines.map((l) => ({ ...l, n: normalize(l.text) })) }));
  const results = targetSet.targets.map((t) => {
    const evidence = [];
    let count = 0;
    const matchedKeywords = new Set();
    for (const d of norm)
      for (const l of d.lines)
        t.patterns.forEach((re, k) => {
          if (!re.test(l.n)) return;
          count++;
          matchedKeywords.add(t.keywords[k]);
          if (evidence.length < maxEvidence) evidence.push({ keyword: t.keywords[k], loc: l.loc, text: l.text.trim().slice(0, 160) });
        });
    const manual = t.patterns.length === 0;
    const hit = !manual && count >= t.minHits;
    const credit = hit ? (t.hinted ? 0.5 : 1) : 0;
    return { id: t.id, title: t.title, description: t.description, dimension: t.dimension, weight: t.weight, hinted: t.hinted, source: t.source, counted: t.source !== 'agent' && t.source !== 'given', manual, hit, credit, earned: credit * t.weight, matches: count, matchedKeywords: [...matchedKeywords], evidence };
  });
  return summarize(results, threshold, { hits: results.filter((r) => r.hit && r.counted).length, documents: docs.length });
}

/** Coverage over counted targets only (targets the builder took from an agent's finding are reported, not counted). */
function summarize(results, threshold, extra) {
  const counted = results.filter((r) => r.counted);
  const total = counted.reduce((s, r) => s + r.weight, 0);
  const earned = counted.reduce((s, r) => s + r.earned, 0);
  const coverage = total ? earned / total : 0;
  return { coverage, earned, total, threshold: threshold ?? null, pass: threshold == null ? null : coverage >= threshold, ...extra, targets: results };
}

const VERDICT_CREDIT = { hit: 1, partial: 0.5, miss: 0 };
// Judges may answer in the builder's language: map common words onto hit / partial / miss and the ratings.
const VERDICT_WORDS = { hit: 'hit', partial: 'partial', miss: 'miss', 命中: 'hit', 部分: 'partial', 部分命中: 'partial', 未命中: 'miss', 未中: 'miss', 遗漏: 'miss', acierto: 'hit', parcial: 'partial', fallo: 'miss' };
const RATING_WORDS = { valuable: 'valuable', marginal: 'marginal', wrong: 'wrong', 有价值: 'valuable', 一般: 'marginal', 边缘: 'marginal', 错误: 'wrong', valioso: 'valuable', incorrecto: 'wrong' };
const firstWord = (x) => RATING_WORDS[x.replace(/[`*]/g, '').toLowerCase().split(/[\s:(,;：（，；]/)[0]];
const RATINGS = ['valuable', 'marginal', 'wrong'];
const cells = (line) => line.trim().replace(/^\|/, '').replace(/\|$/, '').split('|').map((c) => c.trim());

/**
 * Judge output (markdown). Verdict rows: `| <target id> | hit|partial|miss | <evidence> |` anywhere in the file
 * (the last row for an id wins). Beyond-list rows: any table row after a heading that contains "beyond", with a
 * cell that starts with valuable, marginal or wrong: `| # | <finding> | <rating> | <nearest target or none> |`.
 */
export function parseVerdicts(text, ids) {
  const known = new Map(ids.map((id) => [id.toLowerCase(), id]));
  const verdicts = new Map();
  const beyond = [];
  const unknownIds = [];
  let inBeyond = false;
  for (const line of text.split(/\r?\n/)) {
    const h = /^#{1,6}\s+(.*)$/.exec(line);
    if (h) {
      inBeyond = /beyond|清单之外|列表之外|fuera de/i.test(h[1]);
      continue;
    }
    if (!line.trim().startsWith('|') || /^\s*\|[\s:|-]+\|\s*$/.test(line)) continue;
    const c = cells(line);
    const rawId = (c[0] ?? '').replace(/[`*]/g, '').trim();
    const id = known.get(rawId.toLowerCase());
    const v = VERDICT_WORDS[(c[1] ?? '').replace(/[`*]/g, '').toLowerCase().split(/[\s(（]/)[0]];
    if (id && v) {
      verdicts.set(id, { verdict: v, evidence: c.slice(2).join(' | ') });
      continue;
    }
    if (!id && v && rawId && !inBeyond) { unknownIds.push(rawId); continue; }
    if (!inBeyond) continue;
    const r = c.findIndex((x) => firstWord(x));
    if (r < 1) continue;
    const rating = firstWord(c[r]);
    const finding = c.slice(0, r).filter((x) => !/^#?\d+$/.test(x)).join(' ') || c[0];
    beyond.push({ finding, rating, note: c[r].replace(/[`*]/g, '').replace(/^\S+/, '').replace(/^[\s:(,;-]+|\)$/g, ''), nearest: c[r + 1] || null });
  }
  return { verdicts, beyond, unknownIds };
}

/** Credit multiplier by hint-ladder level (0 = no hint, 1 open question, 2 coaching question, 3 leading question, 4 told). */
export const LEVEL_CREDIT = [1, 1, 0.75, 0.5, 0];

/** Scores the judge's verdicts. hinted: extra ids the builder steered toward (level 3, half credit). levels: { id: 0-4 }. */
export function scoreVerdicts(targetSet, judgeText, { hinted = [], levels = {}, declined = [], threshold = targetSet.threshold } = {}) {
  const declinedSet = new Set(declined.map((d) => d.toLowerCase()));
  const hintedSet = new Set(hinted.map((h) => h.toLowerCase()));
  const levelOf = new Map(Object.entries(levels).map(([k, v]) => [k.toLowerCase(), v]));
  const { verdicts, beyond, unknownIds } = parseVerdicts(judgeText, targetSet.targets.map((t) => t.id));
  const results = targetSet.targets.map((t) => {
    const v = verdicts.get(t.id);
    const verdict = v ? v.verdict : 'miss';
    const level = Math.max(levelOf.get(t.id.toLowerCase()) ?? 0, t.hinted || hintedSet.has(t.id.toLowerCase()) ? 3 : 0);
    const isHinted = level >= 2;
    const credit = VERDICT_CREDIT[verdict] * LEVEL_CREDIT[level];
    return { id: t.id, title: t.title, weight: t.weight, hinted: isHinted, level, declined: declinedSet.has(t.id.toLowerCase()), source: t.source, counted: t.source !== 'agent' && t.source !== 'given', judged: Boolean(v), verdict, credit, earned: credit * t.weight, evidence: v ? v.evidence : '' };
  });
  const count = (k) => results.filter((r) => r.counted && r.verdict === k).length;
  const summary = summarize(results, threshold, { hits: count('hit'), partials: count('partial'), misses: count('miss'), beyond, beyondCounts: Object.fromEntries(RATINGS.map((k) => [k, beyond.filter((b) => b.rating === k).length])) });
  return { ...summary, unknownIds, areaSweep: areaSweep(results, beyond), signal: coarseSignal(summary.coverage, summary.beyondCounts.valuable), warning: honestyWarning(summary.coverage, results) };
}

/**
 * Area sweep ("coach the area, not the point"): valuable beyond-list findings whose nearest item is a hinted
 * item, i.e. what the explorer found in the region around each question, against the same count for items
 * never hinted (the baseline, so a report that is simply longer does not look like a sweep).
 */
export function areaSweep(results, beyond) {
  const near = (id) => beyond.filter((b) => b.rating === 'valuable' && b.nearest && b.nearest.toLowerCase() === id.toLowerCase()).length;
  const counted = results.filter((t) => t.counted);
  const hinted = counted.filter((t) => t.level >= 1 || t.declined).map((t) => ({ id: t.id, level: t.level, valuableNear: near(t.id) }));
  const others = counted.filter((t) => !(t.level >= 1 || t.declined));
  const mean = (xs) => (xs.length ? xs.reduce((s, x) => s + x, 0) / xs.length : null);
  return { hinted, hintedMean: mean(hinted.map((h) => h.valuableNear)), baselineMean: mean(others.map((t) => near(t.id))) };
}

/**
 * The only feedback the explorer may get: coarse, never naming an item, an area or a keyword.
 * The builder may paste it into the explore chat (or the orchestrator adds it to the next explorer prompt).
 */
export function coarseSignal(coverage, valuableBeyond = 0) {
  const band = coverage < 0.25 ? 'A small part' : coverage < 0.45 ? 'Less than half' : coverage < 0.7 ? 'About half' : coverage < 0.9 ? 'Most' : 'Nearly all';
  const extra = valuableBeyond > 0 ? ' You have also found things I did not expect, which is what I want most.' : '';
  return `${band} of what I expected is covered.${extra} Keep going wide: look for what a newcomer to this field would miss.`;
}

/** The warning every score carries: coverage of the builder's list is not coverage of the domain. */
export function honestyWarning(coverage, results = []) {
  const n = results.filter((r) => r.counted).length;
  const base = 'Coverage measures your list, not the field. In our tests lists read 97-100% covered while real coverage was about 55%.';
  const high = coverage >= 0.9 ? ' 100% of your list covered means your list was small, not that you are done.' : '';
  const small = n && n < 8 ? ` Your list has only ${n} counted items.` : '';
  return `${base}${high}${small} Grow your list from the valuable beyond-list findings (mark them "- source: agent").`;
}

export function formatVerdicts(r) {
  const out = [];
  const verdict = r.pass == null ? '' : `  (${r.pass ? 'at or above' : 'below'} the ${pct(r.threshold)} mark you set; a mark is a study setting, not "done")`;
  out.push(`HTD score (judge verdicts): coverage ${pct(r.coverage)} of your list (${r.earned}/${r.total} weight): ${r.hits} hit, ${r.partials} partial, ${r.misses} miss${verdict}`);
  for (const t of r.targets.filter((x) => x.counted)) {
    const mark = { hit: '[x]', partial: '[~]', miss: '[ ]' }[t.verdict];
    const notes = [`w${t.weight}`, t.level === 4 ? 'told (ladder level 4): no credit' : t.level === 3 ? 'leading hint (level 3): half credit' : t.level === 2 ? 'coaching hint (level 2): 0.75 credit' : t.level === 1 ? 'open question (level 1): full credit' : '', t.judged ? '' : 'not in the judge output: counted as miss'].filter(Boolean).join(', ');
    out.push(`${mark} ${t.id}${t.title ? ` - ${t.title}` : ''} (${notes})${t.evidence ? `: ${t.evidence}` : ''}`);
  }
  const laddered = r.targets.filter((x) => x.counted && (x.level >= 1 || x.declined));
  if (laddered.length) {
    out.push('', 'Level reached (highest hint level sent before the first hit):');
    for (const t of laddered) out.push(`  ${t.id}: level ${t.level}, ${t.verdict}${t.declined ? ', declined with reasons (let go)' : ''}`);
    const own = laddered.filter((x) => x.level >= 3 || x.declined);
    if (own.length) out.push(`Your own calls (the explorer did not reach these alone): ${own.map((t) => t.id).join(', ')}`);
    const s = r.areaSweep;
    if (s && s.hinted.length) {
      const f = (x) => (x == null ? 'n/a' : x.toFixed(1));
      out.push('', `Area sweep (valuable beyond-list findings next to each hinted item): ${s.hinted.map((h) => `${h.id} ${h.valuableNear}`).join(', ')}; mean ${f(s.hintedMean)} vs ${f(s.baselineMean)} next to items never hinted`);
    }
  }
  const learned = r.targets.filter((x) => !x.counted && x.source !== 'given');
  const given = r.targets.filter((x) => x.source === 'given');
  if (given.length) out.push(`Given in the brief (checked, not counted): ${given.map((t) => t.id).join(', ')}`);
  if (learned.length) out.push(`Learned from the agent (on your list now, not counted): ${learned.map((t) => t.id).join(', ')}`);
  if (r.unknownIds && r.unknownIds.length) out.push('', `Check the judge output: rows with ids not on your list were ignored: ${[...new Set(r.unknownIds)].join(', ')}`);
  const unjudged = r.targets.filter((x) => x.counted && !x.judged);
  if (unjudged.length === r.targets.filter((x) => x.counted).length && unjudged.length) out.push('', 'Check the judge output: no verdict row matched any id on your list, so everything reads as a miss. Ids must match exactly (e.g. "H1").');
  const b = r.beyondCounts;
  out.push('', `Beyond your list: ${b.valuable} valuable, ${b.marginal} marginal, ${b.wrong} wrong`);
  r.beyond.forEach((x, i) => out.push(`  ${i + 1}. [${x.rating}] ${x.finding}${x.note ? ` (${x.note})` : ''}${x.nearest && x.nearest.toLowerCase() !== 'none' ? `; nearest: ${x.nearest}` : ''}`));
  out.push('', `Signal you may pass to the explorer: "${r.signal}"`, '', `Warning: ${r.warning}`);
  return out.join('\n') + '\n';
}

const pct = (x) => `${(x * 100).toFixed(1).replace(/\.0$/, '')}%`;

export function formatReport(r) {
  const out = [];
  const verdict = r.pass == null ? '' : `  (${r.pass ? 'at or above' : 'below'} the ${pct(r.threshold)} mark you set; a mark is a study setting, not "done")`;
  out.push(`Hit the target: ${r.hits}/${r.targets.filter((t) => t.counted).length} targets hit, coverage ${pct(r.coverage)} (${r.earned}/${r.total} weight) over ${r.documents} documents${verdict}`);
  for (const t of r.targets) {
    const mark = t.manual ? '[?]' : !t.hit ? '[ ]' : t.hinted ? '[~]' : '[x]';
    const notes = [`w${t.weight}`, t.counted ? '' : `source: ${t.source}, not counted`, t.dimension ? `dimension: ${t.dimension}` : '', t.hinted ? 'hinted: half credit' : '', t.manual ? 'no keywords: judge by hand' : '', t.hit ? `${t.matches} match${t.matches === 1 ? '' : 'es'}` : ''].filter(Boolean).join(', ');
    out.push(`${mark} ${t.id}${t.title ? ` - ${t.title}` : ''} (${notes})`);
    for (const e of t.evidence) out.push(`      "${e.keyword}" at ${e.loc}: ${e.text}`);
  }
  out.push('', 'Keyword pre-score only: the blind judge decides hit / partial / miss (score.mjs --verdicts).', `Warning: ${honestyWarning(r.coverage, r.targets)}`);
  return out.join('\n') + '\n';
}

/** Leak audit: any target whose keywords appear in a text that an executor will see (brief, hint, coach nudge). */
export function formatAudit(r) {
  const leaked = r.targets.filter((t) => t.hit);
  const unchecked = r.targets.filter((t) => t.manual);
  const note = unchecked.length ? `\nNot checked (no keywords): ${unchecked.map((t) => t.id).join(', ')}. The keyword audit cannot see these items; add keywords (in the text's language too) or read the text yourself for them.` : '';
  if (!leaked.length && unchecked.length === r.targets.length) return `Leak audit: NOT CHECKED (none of the ${r.targets.length} targets has keywords)${note}\n`;
  if (!leaked.length) return `Leak audit: CLEAN for ${r.targets.length - unchecked.length} of ${r.targets.length} targets (keywords only; meaning is checked by the judge)${note}\n`;
  const out = [`Leak audit: LEAK (${leaked.length} of ${r.targets.length} targets have keywords in the text; rewrite it, or void those targets)`];
  for (const t of leaked) {
    out.push(`[!] ${t.id}${t.title ? ` - ${t.title}` : ''} (matched: ${t.matchedKeywords.join(', ')})`);
    for (const e of t.evidence) out.push(`      "${e.keyword}" at ${e.loc}: ${e.text}`);
  }
  return out.join('\n') + note.replace(/^\n/, '\n') + '\n';
}

/** Expands a leading ~ (PowerShell 5 passes it to node unexpanded). */
const expandHome = (p) => (/^~[\/\\]/.test(p) || p === '~' ? join(homedir(), p.slice(1)) : p);

export function parseArgs(argv) {
  const opts = { paths: [], git: [], json: false, audit: false, signal: false, verdicts: null, hinted: [], levels: {}, declined: [], threshold: undefined, maxEvidence: 5, cwd: process.cwd(), targets: null };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    const val = () => {
      if (i + 1 >= argv.length) throw new Error(`${a} needs a value`);
      return argv[++i];
    };
    if (a === '--json') opts.json = true;
    else if (a === '--audit') opts.audit = true;
    else if (a === '--signal') opts.signal = true;
    else if (a === '--hash') opts.hash = true;
    else if (a === '--verdicts') opts.verdicts = expandHome(val());
    else if (a === '--hinted') opts.hinted.push(...toList(val()));
    else if (a === '--declined') opts.declined.push(...toList(val()));
    else if (a === '--levels') for (const pair of toList(val())) {
      const [id, lv] = pair.split('=');
      const n = Number(lv);
      if (!id || !Number.isInteger(n) || n < 0 || n > 4) throw new Error(`--levels: bad entry "${pair}" (want id=0..4)`);
      opts.levels[id.trim()] = n;
    }
    else if (a === '--git') opts.git.push(val());
    else if (a === '--threshold') opts.threshold = Number(val().replace('%', '')) / (argv[i].includes('%') ? 100 : 1);
    else if (a === '--max-evidence') opts.maxEvidence = Number(val());
    else if (a === '--cwd') opts.cwd = resolve(val());
    else if (a === '-h' || a === '--help') opts.help = true;
    else if (a.startsWith('--')) throw new Error(`unknown option ${a}`);
    else if (!opts.targets) opts.targets = expandHome(a);
    else opts.paths.push(expandHome(a));
  }
  return opts;
}

export function main(argv = process.argv.slice(2)) {
  let opts;
  try {
    opts = parseArgs(argv);
    if (opts.help || !opts.targets) {
      process.stdout.write('Usage: score.mjs <targets.md|targets.json> [paths...] [--git <range>] [--json] [--threshold 0.7] [--max-evidence 5] [--cwd <dir>] [--audit]\n       score.mjs <targets.md> --verdicts <judge.md> [--hinted id1,id2] [--levels id=0..4,...] [--declined id1,id2] [--json] [--signal]\n       score.mjs <targets.md> --hash\n');
      return opts.help ? 0 : 2;
    }
    const targetPath = resolve(opts.cwd, opts.targets);
    if (opts.hash) {
      process.stdout.write(createHash('sha256').update(readFileSync(targetPath)).digest('hex') + '  ' + new Date().toISOString() + '\n');
      return 0;
    }
    const set = parseTargets(readFileSync(targetPath, 'utf8'), extname(targetPath).toLowerCase() === '.json' ? 'json' : undefined);
    if (opts.verdicts) {
      const known = new Set(set.targets.map((t) => t.id.toLowerCase()));
      const unknown = [...opts.hinted, ...Object.keys(opts.levels), ...opts.declined].filter((h) => !known.has(h.toLowerCase()));
      if (unknown.length) throw new Error(`--hinted/--levels/--declined: unknown target id(s): ${unknown.join(', ')}`);
      const r = scoreVerdicts(set, readFileSync(resolve(opts.cwd, opts.verdicts), 'utf8'), { hinted: opts.hinted, levels: opts.levels, declined: opts.declined, threshold: opts.threshold ?? set.threshold });
      if (opts.signal) {
        process.stdout.write(r.signal + '\n');
        return 0;
      }
      process.stdout.write(opts.json ? JSON.stringify(r, null, 2) + '\n' : formatVerdicts(r));
      return opts.threshold !== undefined && r.pass === false ? 1 : 0;
    }
    if (!opts.paths.length && !opts.git.length) throw new Error('give at least one path or --git <range>');
    if (opts.hinted.length) for (const t of set.targets) if (opts.hinted.some((h) => h.toLowerCase() === t.id.toLowerCase())) t.hinted = true;
    const docs = [...readPaths(opts.paths, opts.cwd), ...opts.git.flatMap((g) => readGit(g, opts.cwd))];
    const result = score(set, docs, { maxEvidence: opts.maxEvidence, threshold: opts.threshold ?? set.threshold });
    if (opts.audit) {
      process.stdout.write(opts.json ? JSON.stringify({ leaked: result.targets.filter((t) => t.hit) }, null, 2) + '\n' : formatAudit(result));
      return result.targets.some((t) => t.hit) ? 1 : result.targets.every((t) => t.manual) ? 3 : 0;
    }
    process.stdout.write(opts.json ? JSON.stringify(result, null, 2) + '\n' : formatReport(result));
    return opts.threshold !== undefined && result.pass === false ? 1 : 0;
  } catch (e) {
    process.stderr.write(`score.mjs: ${e.message}\n`);
    return 2;
  }
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) process.exitCode = main();
