#!/usr/bin/env node
// CODEMAP-INDEX.md を作り直す（health.html の関数・区切りの一覧。行番号つき）。
// 使い方：node tools/codemap-index.js        … CODEMAP-INDEX.md を書き直す
//         node tools/codemap-index.js --check … 今の health.html と食い違っていたら終了コード1（書き直さない）
// 依存なし（Node 標準のみ）。手で書く説明は CODEMAP.md、こちらは機械で作る索引。
'use strict';
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const SRC = path.join(ROOT, 'health.html');
const OUT = path.join(ROOT, 'CODEMAP-INDEX.md');

const lines = fs.readFileSync(SRC, 'utf8').split('\n');
const ver = (/const APP_VERSION\s*=\s*"([^"]+)"/.exec(lines.join('\n')) || [])[1] || '?';

// トップレベル（行頭）の定義だけを拾う：function / async function / const|let 名前 = (...) => / 名前 =>
const FN = /^(?:async\s+)?function\s+([A-Za-z_$][\w$]*)\s*\(|^(?:const|let)\s+([A-Za-z_$][\w$]*)\s*=\s*(?:async\s*)?(?:\([^)]*\)|[A-Za-z_$][\w$]*)\s*=>/;
const BIG = /^\/\/ ═{10,}/;          // 大きな区切り（// ═══ の次の行が見出し）
const SUB = /^\/\/ ── (.+?)(?:\s*─+)?\s*$/; // 小さな区切り（// ── 見出し ──）

const clean = s => s.replace(/[─═]+/g, '').replace(/\s+/g, ' ').replace(/\|/g, '｜').trim();
const cut = (s, n) => (s.length > n ? s.slice(0, n - 1) + '…' : s);

const out = [];
let count = 0;
let inScript = false;
for (let i = 0; i < lines.length; i++) {
  const l = lines[i];
  if (/<script>/.test(l)) inScript = true;
  if (/<\/script>/.test(l)) inScript = false;
  if (!inScript) continue;
  if (BIG.test(l)) {
    const t = lines[i + 1] || '';
    if (t.startsWith('//') && !BIG.test(t)) {
      out.push(`\n## ${cut(clean(t.slice(2)), 60)}（${i + 2}行〜）\n`); i++;
      while (i + 1 < lines.length && lines[i + 1].startsWith('//') && !BIG.test(lines[i + 1])) i++; // 見出しの続きの行
      if (BIG.test(lines[i + 1] || '')) i++;                                                       // 閉じの ═══
    }
    continue;
  }
  const s = SUB.exec(l);
  if (s) { out.push(`\n### ${cut(clean(s[1]), 70)}（${i + 1}行〜）\n`); continue; }
  const m = FN.exec(l);
  if (m) {
    const name = m[1] || m[2];
    const prev = lines[i - 1] || '';
    const note = prev.startsWith('//') && !BIG.test(prev) && !SUB.test(prev) ? cut(clean(prev.slice(2)), 90) : '';
    out.push(`- ${i + 1}: \`${name}\`${note ? ' — ' + note : ''}`);
    count++;
  }
}

const head = [
  '# CODEMAP-INDEX — health.html の関数・区切りの一覧（自動生成）',
  '',
  `> **手で直さない。** \`node tools/codemap-index.js\` で作り直す（v${ver} 時点・トップレベルの関数 ${count} 個）。`,
  '> 仕組みの説明は [CODEMAP.md](./CODEMAP.md)。行番号は作った時点のもの。ずれていたら関数名で検索する。',
  '> 説明は、その関数のすぐ上の1行コメント（無ければ空）。',
  '',
].join('\n');
const text = head + out.join('\n').replace(/\n{3,}/g, '\n\n') + '\n';

if (process.argv.includes('--check')) {
  const cur = fs.existsSync(OUT) ? fs.readFileSync(OUT, 'utf8') : '';
  if (cur !== text) {
    console.error('CODEMAP-INDEX.md が health.html と食い違っています。node tools/codemap-index.js で作り直してください。');
    process.exit(1);
  }
  console.log(`CODEMAP-INDEX.md は最新です（関数 ${count} 個）`);
} else {
  fs.writeFileSync(OUT, text);
  console.log(`CODEMAP-INDEX.md を書きました（関数 ${count} 個・v${ver}）`);
}
