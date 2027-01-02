#!/usr/bin/env node
// ☁️ ConoHa 同期の結合テスト（v15.69・双方向 v15.70・sync.php v2.1 の読み取り専用トークン・propose.php の提案 v15.78・🏠 控えのサーバ v15.163）：本物の server/sync.php.example を PHP の組み込みサーバで動かし、
// スマホ・PC の2つの端末（別々のブラウザ）で、設定 → 送る → PCで読み込む → 自動で届く → 両方で記録したとき自動で混ぜる（新しいほうが残る）
// → 過去の版に戻す → 合言葉違い・サーバの中身が暗号化されていること を確かめる。
// php が無い環境では SKIP（終了コード0）。実行: node test/sync.js
const fs = require('fs');
const path = require('path');
const os = require('os');
const { spawn, spawnSync } = require('child_process');

function loadPlaywright() {
  const tries = [];
  if (process.env.PLAYWRIGHT_CORE) tries.push(process.env.PLAYWRIGHT_CORE);
  tries.push('playwright-core', 'playwright');
  tries.push('/tmp/node_modules/playwright-core');
  for (const t of tries) { try { return require(t); } catch (_) {} }
  console.error('✗ playwright-core が見つかりません。`npm i -D playwright-core` を実行するか PLAYWRIGHT_CORE でパスを指定してください。');
  process.exit(2);
}

function findChromium() {
  if (process.env.CHROMIUM_PATH && fs.existsSync(process.env.CHROMIUM_PATH)) return process.env.CHROMIUM_PATH;
  const base = process.env.PLAYWRIGHT_BROWSERS_PATH || '/opt/pw-browsers';
  try {
    const dirs = fs.readdirSync(base).filter(d => d.startsWith('chromium'));
    for (const d of dirs) {
      for (const rel of ['chrome-linux64/chrome', 'chrome-linux/chrome', 'chrome-linux/headless_shell', 'chrome-mac/Chromium.app/Contents/MacOS/Chromium']) {
        const p = path.join(base, d, rel);
        if (fs.existsSync(p)) return p;
      }
    }
  } catch (_) {}
  return null; // playwright 既定に任せる
}


const ROOT = path.join(__dirname, '..');
if (spawnSync('php', ['-v']).status !== 0) { console.log('SKIP（php が無いため）'); process.exit(0); }
const { chromium } = loadPlaywright();
const EXE = findChromium();
(async () => {
  const SRV = fs.mkdtempSync(path.join(os.tmpdir(), 'health-sync-'));
  const tpl = fs.readFileSync(path.join(ROOT, 'server/sync.php.example'), 'utf8').replace("['https://yuradream3838.github.io']", "['https://yuradream3838.github.io','null']");
  // 読み取り専用トークン（v2.1）：テスト用の値とその SHA-256
  const RO_TOKEN = 'b'.repeat(64), RO_HASH = require('crypto').createHash('sha256').update(RO_TOKEN).digest('hex');
  // 提案トークン（propose.php）：テスト用の値とその SHA-256
  const PROP_TOKEN = 'd'.repeat(64), PROP_HASH = require('crypto').createHash('sha256').update(PROP_TOKEN).digest('hex');
  const ptpl = fs.readFileSync(path.join(ROOT, 'server/propose.php.example'), 'utf8').replace("['https://yuradream3838.github.io']", "['https://yuradream3838.github.io','null']");
  const writePhp = hash => { fs.writeFileSync(path.join(SRV, 'sync.php'), tpl.replace("'ここにアプリの「サーバに貼る値」を貼る'", `'${hash}'`).replace("const SYNC_READ_HASH  = '';", `const SYNC_READ_HASH  = '${RO_HASH}';`));
    fs.writeFileSync(path.join(SRV, 'propose.php'), ptpl.replace("const SYNC_AUTH_HASH   = '';", `const SYNC_AUTH_HASH   = '${hash}';`).replace("const PROP_CREATE_HASH = '';", `const PROP_CREATE_HASH = '${PROP_HASH}';`)); };
  writePhp('ここにアプリの「サーバに貼る値」を貼る');
  // 空いているポートを使う（前のテストの PHP が残っていても混ざらないように）
  const PORT = await new Promise(res => { const srv = require('net').createServer(); srv.listen(0, '127.0.0.1', () => { const p = srv.address().port; srv.close(() => res(p)); }); });
  const php = spawn('php', ['-S', `127.0.0.1:${PORT}`, '-t', SRV], { stdio: 'ignore' }); await new Promise(r => setTimeout(r, 700));
  process.on('exit', () => { try { php.kill(); } catch (_) {} });
  const URL = `http://127.0.0.1:${PORT}/sync.php`;
  const b = await chromium.launch({ ...(EXE ? { executablePath: EXE } : {}), args: ['--no-sandbox'] });
  const mk = async () => { const ctx = await b.newContext({ timezoneId: 'Asia/Tokyo', acceptDownloads: true });
    await ctx.route('**/*', r => { const u = r.request().url(); return (u.startsWith('file:') || u.startsWith(`http://127.0.0.1:${PORT}/`)) ? r.continue() : r.abort(); });
    const p = await ctx.newPage(); p.errs = []; p.on('pageerror', e => p.errs.push(String(e))); p.on('dialog', d => d.accept());
    p.downloads = 0; p.on('download', () => p.downloads++);
    await p.goto('file://' + path.join(ROOT, 'health.html')); await p.waitForTimeout(900); return p; };
  const A = await mk(), B = await mk(), r = {};
  const setup = (p, pass, dev) => p.evaluate(async ({ pass, dev, URL }) => {
    state.widget = false; state.tab = '設定'; openSetting('sync', true); render();
    const q = s => document.querySelector(s);
    q('[data-syncin="pass1"]').value = pass; q('[data-syncin="pass2"]').value = pass; q('[data-syncin="device"]').value = dev; q('[data-syncin="url"]').value = URL;
    q('[data-syncbtn="setup"]').click();
    for (let i = 0; i < 100 && !getSyncCfg().auth; i++) await new Promise(r => setTimeout(r, 100));
    return getSyncCfg().authHash; }, { pass, dev, URL });
  const click = (p, k) => p.evaluate(async k => { const t0 = state.syncMsg; document.querySelector(`[data-syncbtn="${k}"]`).click();
    for (let i = 0; i < 100; i++) { await new Promise(r => setTimeout(r, 100)); if (state.syncMsg && !/^⏳/.test(state.syncMsg) && state.syncMsg !== t0) break; } return state.syncMsg; }, k);
  // スマホ：記録がある
  await A.evaluate(() => { for (let i = 0; i < 5; i++) setDaily(addDays(todayStr(), -i), { water: 1 + i / 10, foods: ['納豆'] }); state.logs.push({ dateStr: todayStr(), hour: 9, score: 7, mental: 6, symptoms: [], note: 'ひみつのメモABC' }); saveStorage(); flushStorage(); });
  const hash = await setup(A, 'correct horse battery staple', 'スマホ');
  r.hashOk = /^[0-9a-f]{64}$/.test(hash) && await A.evaluate(() => !!document.querySelector('[data-synchash]'));
  r.check401 = await click(A, 'check');
  writePhp(hash); await new Promise(r => setTimeout(r, 2500));   // PHP の組み込みサーバがファイルの書き換えに気づくまで
  r.checkEmpty = await click(A, 'check');
  r.up1 = await click(A, 'up');
  await A.evaluate(() => { document.querySelector('[data-syncbtn="auto"]').click(); });
  // 暗号化されている
  const bin = fs.readFileSync(path.join(SRV, 'sync_data/hist/1.bin')); r.encrypted = bin.slice(0, 3).toString() === 'HS1' && !bin.includes(Buffer.from('ひみつのメモABC')) && !bin.includes(Buffer.from('納豆'));
  r.htaccess = fs.existsSync(path.join(SRV, 'sync_data/.htaccess'));
  // PC：同じ合言葉で設定 → 読み込む
  await setup(B, 'correct horse battery staple', 'PC');
  r.pcCheck = await click(B, 'check');
  r.pcDown = await click(B, 'down');
  r.pcData = await B.evaluate(() => `${state.dailies.length}:${state.logs.some(l => l.note === 'ひみつのメモABC')}:${getSyncCfg().rev}:${!!getSyncCfg().dirtyAt}`);
  r.pcDownloads = B.downloads;
  // PC で記録 → 送る → スマホは開いたとき（画面に戻ったとき）に自動で読み込む
  await B.evaluate(() => { document.querySelector('[data-syncbtn="auto"]').click(); setDaily(todayStr(), { meds: [{ uid: 1, name: 'PCで記録', hour: 10, min: 0 }] }); flushStorage(); });
  r.pcUp = await click(B, 'up');
  r.phoneAuto = await A.evaluate(async () => { await syncCheckRemote(); return `${(getDaily(todayStr()).meds || []).map(m => m.name).join()}:${getSyncCfg().rev}`; });
  // 開いたままでも3分ごとに確かめる（v15.73）：入力中（記録の画面を開いている）は待ち、閉じたら取り込む
  await B.evaluate(async () => { setDaily(todayStr(), { meds: [...(getDaily(todayStr()).meds || []), { uid: 2, name: 'PC2', hour: 11, min: 0 }] }); flushStorage(); await syncUpload(false); });
  r.periodic = await A.evaluate(async () => {
    const names = () => (getDaily(todayStr()).meds || []).map(m => m.name).join();
    state.modal = 'addMed'; syncPeriodicCheck(Date.now() + 4 * 60000); await new Promise(r => setTimeout(r, 800)); const during = names();
    state.modal = null; syncPeriodicCheck(Date.now() + 8 * 60000); for (let i = 0; i < 50 && !/PC2/.test(names()); i++) await new Promise(r => setTimeout(r, 100));
    const after = names(); const t = Date.now() + 9 * 60000; syncPeriodicCheck(t); const soon = _syncLastCheck === t;   // 3分たっていなければ確かめない
    return `${during}|${after}|${!soon}`; });
  // ── 両方の端末で記録したとき（双方向・v15.70）：日ごと・項目ごとに、新しく変えたほうを残して自動で混ぜる ──
  const T = () => 'todayStr()';
  const wait = ms => new Promise(r => setTimeout(r, ms));
  const chg = (p, code) => p.evaluate(new Function(`return (async () => { ${code}; flushStorage(); syncStampNow(); })()`));
  const up = p => p.evaluate(async () => { const x = await syncUpload(false); return `${x.ok}:${x.rev}:${!!x.merged}`; });
  const day = (p, off) => p.evaluate(off => { const d = getDaily(addDays(todayStr(), off)); return `${d.water}|${(d.foods || []).join('/')}`; }, off);
  // ① 同じ日の違う項目：PC は水分、スマホは食べたもの → 両方残る
  await chg(B, "setDaily(todayStr(), { water: 2.5 })"); await wait(20);
  await chg(A, "setDaily(todayStr(), { foods: ['卵'] }); setDaily(addDays(todayStr(), -1), { water: 9 })");
  r.m1up = [await up(B), await up(A)].join(' ');
  r.m1A = await day(A, 0); r.m1Ay = await day(A, -1);
  await B.evaluate(() => syncCheckRemote()); r.m1B = await day(B, 0) + ' ' + await day(B, -1);
  // ② 同じ項目：スマホが先に変え（3.0）、PC が後で変えた（3.5）。スマホが先に送っても、後で変えた PC の 3.5 が残る
  await chg(A, "setDaily(todayStr(), { water: 3.0 })"); await wait(20); await chg(B, "setDaily(todayStr(), { water: 3.5 })");
  r.m2up = [await up(A), await up(B)].join(' ');
  await A.evaluate(() => syncCheckRemote()); r.m2 = await day(A, 0) + ' ' + await day(B, 0);
  // ③ 逆：PC が先に変え（4.0）、スマホが後で変えた（4.5）。PC が先に送っても、スマホの 4.5 が残る
  await chg(B, "setDaily(todayStr(), { water: 4.0 })"); await wait(20); await chg(A, "setDaily(todayStr(), { water: 4.5 })");
  r.m3up = [await up(B), await up(A)].join(' ');
  await B.evaluate(() => syncCheckRemote()); r.m3 = await day(A, 0) + ' ' + await day(B, 0);
  // ④ 消したことも新しければ残る：PC は昨日の食べたものを足し、スマホは今日の体調記録（ひみつのメモ）を消す
  await chg(B, "setDaily(addDays(todayStr(), -1), { foods: ['鮭'] })"); await wait(20);
  await chg(A, "state.logs = state.logs.filter(l => l.note !== 'ひみつのメモABC'); saveStorage()");
  r.m4up = [await up(B), await up(A)].join(' ');
  await B.evaluate(() => syncCheckRemote());
  r.m4 = await A.evaluate(() => `${state.logs.some(l => l.note === 'ひみつのメモABC')}|${(getDaily(addDays(todayStr(), -1)).foods || []).join()}`) + ' ' + await B.evaluate(() => `${state.logs.some(l => l.note === 'ひみつのメモABC')}|${(getDaily(addDays(todayStr(), -1)).foods || []).join()}`);
  // ⑤ 一覧は1件ずつ（v15.71）：同じ夜にスマホでビール、PCでハイボール → 両方残る。食べたものも両方の分が残る
  const dk = id => `DRINK_TYPES.find(x => x.id === '${id}')`;
  await chg(A, `setDaily(todayStr(), { drinks: [{ uid: 501, id: 'beer', drinkType: ${dk('beer')}, ml: 350, hour: 19, min: 0 }], foods: [...(getDaily(todayStr()).foods || []), '玄米'] })`); await wait(20);
  await chg(B, `setDaily(todayStr(), { drinks: [{ uid: 601, id: 'highball', drinkType: ${dk('highball')}, ml: 350, hour: 20, min: 0 }], foods: [...(getDaily(todayStr()).foods || []), '鮭'] })`);
  r.m5up = [await up(A), await up(B)].join(' ');
  await A.evaluate(() => syncCheckRemote());
  const drinksOf = p => p.evaluate(() => { const d = getDaily(todayStr()); return `${(d.drinks || []).map(x => `${x.id}@${x.hour}:${x.uid}`).join(',')}|${[...(d.foods || [])].sort().join('/')}`; });
  r.m5 = await drinksOf(A) + ' ' + await drinksOf(B);
  // ⑥ 重複：同じ21:00のビールを両方で記録 → 後で記録した PC の1件だけ
  await chg(A, `setDaily(todayStr(), { drinks: [...getDaily(todayStr()).drinks, { uid: 502, id: 'beer', drinkType: ${dk('beer')}, ml: 350, hour: 21, min: 0 }] })`); await wait(20);
  await chg(B, `setDaily(todayStr(), { drinks: [...getDaily(todayStr()).drinks, { uid: 602, id: 'beer', drinkType: ${dk('beer')}, ml: 350, hour: 21, min: 0 }] })`);
  r.m6up = [await up(A), await up(B)].join(' ');
  await A.evaluate(() => syncCheckRemote());
  r.m6 = await drinksOf(A) + ' ' + await drinksOf(B);
  // ⑦ スマホで19:00のビールを消し、PCで22:00の日本酒を足す → 消したこと・足したこと両方
  await chg(A, "setDaily(todayStr(), { drinks: getDaily(todayStr()).drinks.filter(x => x.uid !== 501) })"); await wait(20);
  await chg(B, `setDaily(todayStr(), { drinks: [...getDaily(todayStr()).drinks, { uid: 603, id: 'sake', drinkType: ${dk('sake')}, ml: 180, hour: 22, min: 0 }] })`);
  r.m7up = [await up(B), await up(A)].join(' ');
  await B.evaluate(() => syncCheckRemote());
  r.m7 = await drinksOf(A) + ' ' + await drinksOf(B);
  // ⑧ 体調記録は時ごと：スマホは9時、PCは20時 → 両方
  await chg(A, "state.logs.push({ dateStr: todayStr(), hour: 9, score: 6, mental: 5, symptoms: [], note: 'スマホ9時' }); saveStorage()"); await wait(20);
  await chg(B, "state.logs.push({ dateStr: todayStr(), hour: 20, score: 8, mental: 7, symptoms: [], note: 'PC20時' }); saveStorage()");
  r.m8up = [await up(A), await up(B)].join(' ');
  await A.evaluate(() => syncCheckRemote());
  r.m8 = await A.evaluate(() => state.logs.filter(l => l.dateStr === todayStr()).map(l => l.note).join(',')) + ' ' + await B.evaluate(() => state.logs.filter(l => l.dateStr === todayStr()).map(l => l.note).join(','));
  // ⑨ 食べたもの（v15.102）：記録画面を開いたまま別の端末の分が届いても消えない・量や食事の変更・消したことが両方の端末でそろう
  {
    const FD = "addDays(todayStr(), -3)";
    const fdOf = p => p.evaluate(() => { const fd = addDays(todayStr(), -3), d = getDaily(fd); return (d.foodLog || []).map(e => `${e.name}:${e.qty}:${e.meal}`).sort().join(',') + '|' + [...(d.foods || [])].sort().join('/'); });
    const saveBtn = "[...document.querySelectorAll('button')].find(b => b.innerText.trim() === '保存').click()";
    // スマホで朝食に卵を記録して送る。PC はその前から記録画面を開いて、昼食に納豆を足している
    await B.evaluate(() => { const fd = addDays(todayStr(), -3); state.viewDate = fd; openFoodFor(fd); state.foodSelected = [...state.foodSelected, '納豆']; foodDraftAdd(fd, '納豆', 'lunch'); render(); });
    await chg(A, `const fd = addDays(todayStr(), -3); openFoodFor(fd); state.foodSelected = [...state.foodSelected, '卵']; foodDraftAdd(fd, '卵', 'breakfast'); ${saveBtn}`);
    r.f1up = await up(A);
    // PC：開いたまま届く → 画面にも卵が出る → 保存して送る
    r.f1open = await B.evaluate(async () => { await syncCheckRemote(); return state.modal + '|' + [...state.foodSelected].sort().join('/') + '|' + state.foodLogDraft.list.map(e => e.name).sort().join('/'); });
    await chg(B, saveBtn); r.f1up2 = await up(B); await A.evaluate(() => syncCheckRemote());
    r.f1 = await fdOf(A) + ' ' + await fdOf(B);
    // スマホは卵を2個に、PC は納豆を夕食に（同時に）→ 両方の変更が残る
    await chg(A, `const fd = addDays(todayStr(), -3); openFoodFor(fd); state.foodLogDraft.list.find(e => e.name === '卵').qty = 2; ${saveBtn}`); await wait(20);
    await chg(B, `const fd = addDays(todayStr(), -3); openFoodFor(fd); const e = state.foodLogDraft.list.find(e => e.name === '納豆'); e.meal = 'dinner'; e.t = foodMealT(fd, 'dinner'); ${saveBtn}`);
    r.f2up = [await up(A), await up(B)].join(' '); await A.evaluate(() => syncCheckRemote());
    r.f2 = await fdOf(A) + ' ' + await fdOf(B);
    // スマホは卵を消し、PC は納豆を1.5に → 卵は消え、納豆は1.5
    await chg(A, `const fd = addDays(todayStr(), -3); openFoodFor(fd); state.foodSelected = state.foodSelected.filter(x => x !== '卵'); state.foodLogDraft.list = state.foodLogDraft.list.filter(e => e.name !== '卵'); ${saveBtn}`); await wait(20);
    await chg(B, `const fd = addDays(todayStr(), -3); openFoodFor(fd); state.foodLogDraft.list.find(e => e.name === '納豆').qty = 1.5; ${saveBtn}`);
    r.f3up = [await up(B), await up(A)].join(' '); await B.evaluate(() => syncCheckRemote());
    r.f3 = await fdOf(A) + ' ' + await fdOf(B);
    // 同じ物を同じ食事に、両方の端末で記録した（記録した時刻はずれる）→ 1件だけ
    await chg(A, `const fd = addDays(todayStr(), -3); openFoodFor(fd); state.foodSelected = [...state.foodSelected, 'りんご']; foodDraftAdd(fd, 'りんご', 'snack'); state.foodLogDraft.list.find(e => e.name === 'りんご').t = 900; ${saveBtn}`); await wait(20);
    await chg(B, `const fd = addDays(todayStr(), -3); openFoodFor(fd); state.foodSelected = [...state.foodSelected, 'りんご']; foodDraftAdd(fd, 'りんご', 'snack'); state.foodLogDraft.list.find(e => e.name === 'りんご').t = 935; ${saveBtn}`);
    r.f5up = [await up(A), await up(B)].join(' '); await A.evaluate(() => syncCheckRemote());
    r.f5 = await fdOf(A) + ' ' + await fdOf(B);
    // 昨日以前の記録中に同期が入っても、今日の記録には入らない（表示中の日も動かない）
    r.f4 = await B.evaluate(async () => { const fd = addDays(todayStr(), -3); state.viewDate = fd; state._autoDay = todayStr(); openFoodFor(fd); state.foodSelected = [...state.foodSelected, 'バナナ']; foodDraftAdd(fd, 'バナナ', 'snack');
      await syncCheckRemote(); await syncMergeFromServer(); const vdKeep = state.viewDate === fd; [...document.querySelectorAll('button')].find(b => b.innerText.trim() === '保存').click();
      return vdKeep + '|' + getDaily(fd).foodLog.some(e => e.name === 'バナナ') + '|' + !(getDaily(todayStr()).foodLog || []).some(e => e.name === 'バナナ'); });
  }
  r.noConflict = await A.evaluate(() => !getSyncCfg().conflict && !document.querySelector('[data-syncconflict]')) && await B.evaluate(() => !getSyncCfg().conflict);
  // 上書き（混ぜられないときの手段）も動く
  r.force = await A.evaluate(async () => { const x = await syncUpload(true); return `${x.ok}:${x.rev}`; });
  // 自動送信：変更から2分たったら
  r.auto = await A.evaluate(async () => { setDaily(todayStr(), { water: 5.2 }); flushStorage(); const before = getSyncCfg().rev; syncAutoTick(Date.now() + 3 * 60000);
    for (let i = 0; i < 50 && getSyncCfg().rev === before; i++) await new Promise(r => setTimeout(r, 100)); return `${before}->${getSyncCfg().rev}:${!!getSyncCfg().dirtyAt}`; });
  // 過去の版に戻す（版2＝PCの記録だけの頃）→ 次に送ると PC でもその内容になる（戻したことが一番新しい変更）
  r.hist = await A.evaluate(async () => { document.querySelector('[data-syncbtn="hist"]').click(); for (let i = 0; i < 50 && !(state.syncHist && state.syncHist.items); i++) await new Promise(r => setTimeout(r, 100));
    const n = state.syncHist.items.length; document.querySelector('[data-synchist="2"]').click(); for (let i = 0; i < 50 && !/^✅/.test(state.syncMsg || ''); i++) await new Promise(r => setTimeout(r, 100));
    const x = await syncUpload(false); return `${n}:${getDaily(todayStr()).water}:${x.ok}`; });
  await B.evaluate(() => syncCheckRemote()); r.histB = await day(B, 0);
  // ── 年ごとの記録（v15.72）：書き出すと ConoHa にも預ける → アプリから消しても、見る・戻すができる ──
  const LY = new Date().getFullYear() - 1;
  r.arch = await A.evaluate(async LY => {
    setDaily(`${LY}-06-15`, { water: 1.7, foods: ['去年のごはん'] }); state.logs.push({ dateStr: `${LY}-06-15`, hour: 8, score: 5, mental: 5, symptoms: [], note: '去年のメモ' }); saveStorage(); flushStorage();
    exportArchiveYear(LY);
    for (let i = 0; i < 80 && state.archiveSaved && state.archiveSaved.cloud === 'sending'; i++) await new Promise(r => setTimeout(r, 100));
    const cloud = state.archiveSaved.cloud;
    deleteArchivedYear(LY);
    return `${cloud}:${state.dailies.some(d => d.dateStr === `${LY}-06-15`)}`; }, LY);
  r.archFile = fs.existsSync(path.join(SRV, `sync_data/archive/y${LY}.bin`)) && !fs.readFileSync(path.join(SRV, `sync_data/archive/y${LY}.bin`)).includes(Buffer.from('去年のメモ'));
  // 一覧 → 👁 見る（今のデータはそのまま）→ 閲覧中は送らない → 閲覧を終える → 📥 戻す
  r.archView = await A.evaluate(async LY => {
    state.tab = '設定'; render(); document.querySelector('[data-syncbtn="arch"]').click();
    for (let i = 0; i < 50 && !(state.syncArch && state.syncArch.items); i++) await new Promise(r => setTimeout(r, 100));
    const n = state.syncArch.items.length;
    document.querySelector(`[data-archview="y${LY}"]`).click();
    for (let i = 0; i < 50 && !state.viewingBackup; i++) await new Promise(r => setTimeout(r, 100));
    const seen = `${state.viewingBackup}|${state.viewDate}|${getDaily(`${LY}-06-15`).water}|${state.logs.some(l => l.note === '去年のメモ')}`;
    const up = await syncUpload(false); const revBefore = getSyncCfg().rev; syncAutoTick(Date.now() + 9e6);
    exitBackupView();
    const back = `${state.dailies.some(d => d.dateStr === `${LY}-06-15`)}`;
    state.tab = '設定'; render();
    document.querySelector(`[data-archmerge="y${LY}"]`).click();
    for (let i = 0; i < 50 && !/^✅/.test(state.syncMsg || ''); i++) await new Promise(r => setTimeout(r, 100));
    return `${n}|${seen}|${up.ok}|${getSyncCfg().rev === revBefore}|${back}|${getDaily(`${LY}-06-15`).water}|${state.logs.some(l => l.note === '去年のメモ')}`; }, LY);
  // 預け直すと前の分も残る・まだ消していない年も預けられる
  r.archAgain = await A.evaluate(async LY => { const x = await syncPutArchive(LY); const items = await syncListArchives(); return `${x.ok}|${items.length}|${items.filter(i => new RegExp('^y' + LY + '_\\d{14}$').test(i.name)).length}`; }, LY);
  // ── v15.114：書き出した年をスマホの保存から外しても ConoHa には残る・開き直しても見える・ファイルから戻すと ConoHa に戻る ──
  const Y2 = LY - 1, Y3 = LY - 2;
  r.keep114 = await A.evaluate(async Y2 => {
    setDaily(`${Y2}-03-03`, { water: 2.3 }); state.logs.push({ dateStr: `${Y2}-03-03`, hour: 10, score: 6, mental: 6, symptoms: [], note: '一昨年のメモ' }); saveStorage(); flushStorage();
    const u1 = await syncUpload(false);
    deleteArchivedYear(Y2); await new Promise(r => setTimeout(r, 2500));
    const ls = localStorage.getItem(STORAGE_KEY).includes('一昨年のメモ'), mem = getDaily(`${Y2}-03-03`).water;
    await syncMergeFromServer(); const up = await syncUpload(false);
    return `${u1.ok}|${ls}|${mem}|${up.ok}|${getDaily(`${Y2}-03-03`).water}`; }, Y2);
  r.keep114B = await B.evaluate(async Y2 => { await syncMergeFromServer(); return `${getDaily(`${Y2}-03-03`).water}|${state.logs.some(l => l.note === '一昨年のメモ')}`; }, Y2);
  // 開き直しても（同期の前でも）端末の保管庫から見える。端末の保存には入っていない
  // 同じ端末の別のページで開いて確かめ、すぐ閉じる（A を開き直すと起動時の同期が後のテストと重なるため）
  await A.waitForTimeout(800);
  const A2 = await A.context().newPage(); await A2.goto('file://' + path.join(ROOT, 'health.html')); await A2.waitForTimeout(1200);
  r.keep114R = await A2.evaluate(Y2 => `${getDaily(`${Y2}-03-03`).water}|${state.logs.some(l => l.note === '一昨年のメモ')}|${(localStorage.getItem(STORAGE_KEY) || '').includes('一昨年のメモ')}`, Y2);
  await A2.close();
  // ConoHa から消えてしまった年：書き出したファイルを読み込むと、端末の保存には入れずに ConoHa に戻る
  r.keep114F = await B.evaluate(async Y3 => {
    mergeArchive({ kind: 'archive', year: Y3, logs: [{ dateStr: `${Y3}-08-08`, hour: 9, score: 5, mental: 5, symptoms: [], note: '三年前のメモ' }], dailies: [{ dateStr: `${Y3}-08-08`, water: 0.9 }], todos: {}, weather: {}, modeLog: [], selfModeLog: [] });
    await new Promise(r => setTimeout(r, 300));
    const ls = (localStorage.getItem(STORAGE_KEY) || '').includes('三年前のメモ'); await syncMergeFromServer(); const up = await syncUpload(false);
    return `${getArchYears().includes(String(Y3))}|${ls}|${up.ok}`; }, Y3);
  r.keep114FA = await A.evaluate(async Y3 => { await syncMergeFromServer(); return `${getDaily(`${Y3}-08-08`).water}|${(localStorage.getItem(STORAGE_KEY) || '').includes('三年前のメモ')}`; }, Y3);
  // 過去の版を 👁 見る
  r.revView = await A.evaluate(async () => { state.tab = '設定'; state.syncHistOpen = false; render(); document.querySelector('[data-syncbtn="hist"]').click();
    for (let i = 0; i < 50 && !(state.syncHist && state.syncHist.items); i++) await new Promise(r => setTimeout(r, 100));
    document.querySelector('[data-syncview="1"]').click(); for (let i = 0; i < 50 && !state.viewingBackup; i++) await new Promise(r => setTimeout(r, 100));
    const v = state.viewingBackup; const pcMed = (getDaily(todayStr()).meds || []).length; exitBackupView(); return `${/^ConoHa 版1/.test(v)}|${pcMed}`; });
  // 合言葉が違う端末
  const C = await mk(); await setup(C, 'wrong passphrase 12345', 'X'); r.wrong = await click(C, 'check');
  await A.evaluate(() => { state.tab = '設定'; state.syncHistOpen = false; state.syncArchOpen = true; render(); document.querySelector('[data-syncpanel]').scrollIntoView(); });
  // ── 読み取り専用トークン（sync.php v2.1）：読む（meta/list/get/alist/aget）は通り、書く（put/aput）は 403 ──
  {
    const H = { 'X-Sync-Auth': RO_TOKEN }, st = async (q, o) => (await fetch(URL + q, { headers: H, ...(o || {}) })).status;
    const body = Buffer.concat([Buffer.from('HS1'), Buffer.alloc(40, 2)]);
    const metaBefore = JSON.parse(fs.readFileSync(path.join(SRV, 'sync_data/meta.json'), 'utf8')).rev;
    r.ro = [await st('?a=meta'), await st('?a=list'), await st('?a=get'), await st('?a=alist'), await st(`?a=aget&name=y${LY}`),
      await st('?a=put', { method: 'POST', headers: { ...H, 'X-Base-Rev': 'force' }, body }), await st('?a=aput', { method: 'POST', headers: { ...H, 'X-Archive': 'y1999' }, body })].join(',');
    r.roNoWrite = JSON.parse(fs.readFileSync(path.join(SRV, 'sync_data/meta.json'), 'utf8')).rev === metaBefore && !fs.existsSync(path.join(SRV, 'sync_data/archive/y1999.bin'));
    // 読み取り専用で取ったデータは暗号化されたまま（中身の文字は見えない）
    const blob = Buffer.from(await (await fetch(URL + '?a=get', { headers: H })).arrayBuffer());
    r.roEncrypted = blob.slice(0, 3).toString() === 'HS1' && !blob.includes(Buffer.from('PCで記録'));
  }
  // ── 🏠 控えのサーバ（v15.163）：ConoHa に送れたら控えにも同じ中身が届く・控えが止まっていても ConoHa は通る・あとで送り直す ──
  //    控えの sync.php は保存先（DATA_DIR）を公開フォルダの外に向けた形（自宅サーバーの置き方と同じ）
  {
    const HOME = path.join(SRV, 'home'), HDATA = path.join(SRV, 'home_data'); fs.mkdirSync(HOME);
    const homePhp = tpl.replace("'ここにアプリの「サーバに貼る値」を貼る'", `'${hash}'`).replace("const DATA_DIR        = __DIR__ . '/sync_data';", `const DATA_DIR        = ${JSON.stringify(HDATA)};`);
    fs.writeFileSync(path.join(HOME, 'sync.php'), homePhp);
    const MURL = `http://127.0.0.1:${PORT}/home/sync.php`;
    const setUrl = (u) => A.evaluate(u => { state.tab = '設定'; render(); document.querySelector('[data-syncin="mirror-url"]').value = u; }, u);
    const hmeta = () => { try { return JSON.parse(fs.readFileSync(path.join(HDATA, 'meta.json'), 'utf8')); } catch (_) { return { rev: 0 }; } };
    const wait = ms => new Promise(r => setTimeout(r, ms));
    await A.evaluate(() => { state.tab = '設定'; state.syncArchOpen = false; render(); });
    r.mirBox = await A.evaluate(() => !!document.querySelector('[data-mirror]'));
    await setUrl('http://192.168.0.98/health/sync.php'); r.mirHttp = await click(A, 'mirror-save');
    await setUrl(MURL); r.mirSave = await click(A, 'mirror-save');
    r.mirFirst = hmeta().rev === 1 && fs.readFileSync(path.join(HDATA, 'hist/1.bin')).slice(0, 3).toString() === 'HS1' && !fs.existsSync(path.join(HOME, 'sync_data'));
    // ConoHa に送る → 控えにも同じバイト列が届く
    await A.evaluate(() => { setDaily(todayStr(), { water: 2.7 }); }); await wait(900); r.mirUp = await click(A, 'up'); await wait(1200);
    const cm = JSON.parse(fs.readFileSync(path.join(SRV, 'sync_data/meta.json'), 'utf8'));
    r.mirSame = hmeta().rev === 2 && Buffer.compare(fs.readFileSync(path.join(HDATA, 'hist/2.bin')), fs.readFileSync(path.join(SRV, `sync_data/hist/${cm.rev}.bin`))) === 0;
    // 控えが止まっている → ConoHa にはふつうに送れる・控えは「送り直し待ち」
    fs.renameSync(path.join(HOME, 'sync.php'), path.join(HOME, 'sync.off'));
    await A.evaluate(() => { setDaily(todayStr(), { water: 2.8 }); }); await wait(900); r.mirDownUp = await click(A, 'up'); await wait(1200);
    r.mirPending = await A.evaluate(() => { const m = mirrorCfg(); return `${!!m.pending}|${/控えに送れませんでした|見つかりません/.test(m.err || '')}|${!!document.querySelector('[data-mirror]').textContent.match(/送り直し待ち/)}`; });
    // 5分たつ前は送り直さない → たったら送り直す（そのときの中身＝ConoHa と同じ）
    fs.renameSync(path.join(HOME, 'sync.off'), path.join(HOME, 'sync.php')); await wait(600);
    await A.evaluate(() => mirrorTick(Date.now())); await wait(1200); const early = hmeta().rev;
    await A.evaluate(() => { setMirrorCfg({ errAt: Date.now() - 6 * 60000 }); mirrorTick(Date.now()); }); await wait(1500);
    r.mirRetry = `${early}|${hmeta().rev}|${await A.evaluate(() => `${!!mirrorCfg().pending}|${!!mirrorCfg().err}`)}`;
    // 年ごとの記録も控えに預ける
    await A.evaluate(async () => { await syncPutArchive(1998, { kind: 'archive', year: 1998, logs: [], dailies: [] }); }); await wait(1000);
    r.mirArch = fs.existsSync(path.join(HDATA, 'archive/y1998.bin')) && fs.existsSync(path.join(SRV, 'sync_data/archive/y1998.bin'));
    // 止める → ConoHa に送っても控えには送らない
    r.mirOff = await A.evaluate(() => { document.querySelector('[data-syncbtn="mirror-on"]').click(); return mirrorReady(); });
    const before = hmeta().rev; await A.evaluate(() => { setDaily(todayStr(), { water: 2.9 }); }); await wait(900); await click(A, 'up'); await wait(1000);
    r.mirOffNoSend = hmeta().rev === before;
  }
  // ── 📨 提案（propose.php・v15.78）：Muse の代わりに Node で暗号化した提案を置き、アプリで 反映／却下／読めないものを消す ──
  {
    const PURL = URL.replace('sync.php', 'propose.php');
    const keyB64 = await A.evaluate(() => getSyncCfg().key), KEY = Buffer.from(keyB64, 'base64');
    const enc = (obj, key) => { const iv = require('crypto').randomBytes(12), c = require('crypto').createCipheriv('aes-256-gcm', key || KEY, iv);
      const ct = Buffer.concat([c.update(require('zlib').gzipSync(Buffer.from(JSON.stringify(obj)))), c.final(), c.getAuthTag()]);
      return Buffer.concat([Buffer.from('HS1'), Buffer.from([1]), iv, ct]); };
    const put = async b => { const x = await fetch(PURL + '?a=pcreate', { method: 'POST', headers: { 'X-Sync-Auth': PROP_TOKEN, 'Content-Type': 'application/octet-stream' }, body: b }); return (await x.json()).id; };
    const nextMon = (() => { const d = new Date(); d.setDate(d.getDate() + ((8 - d.getDay()) % 7 || 7)); return d.toISOString().slice(0, 10); })();
    const mkSched = (title, h) => ({ type: 'schedule.add', date: '2026-12-20', entry: { title, startH: h, startM: 0, endH: h + 1, endM: 0, allDay: false, note: '提案のメモ', color: '#ff0000', refOnly: true, uid: 1 } });
    const P1 = await put(enc({ v: 1, createdAt: new Date().toISOString(), reason: '週末に歯医者を入れて、来週の目標も足しませんか', ops: [mkSched('歯医者（提案）', 10), { type: 'goal.add', parentId: null, node: { text: '週3回は休肝日', periodType: 'weekly', periodKey: `weekly_${nextMon}`, note: '' } }] }));
    const P2 = await put(enc({ v: 1, reason: '古い形', ops: [{ type: 'goal.set', key: 'weekly_2026-11-16', value: { text: 'x' } }] }));
    const P3 = await put(enc({ v: 1, ops: [mkSched('読めない', 9)] }, Buffer.alloc(32, 7)));
    const P4 = await put(enc({ v: 1, reason: '却下するもの', ops: [mkSched('ジム（提案）', 18)] }));
    const P5 = await put(enc({ v: 1, ops: [{ type: 'goal.add', parentId: 'no-such-id', node: { text: '親なし', periodType: 'weekly', periodKey: `weekly_${nextMon}` } }] }));
    // 提案トークンでは中身を取れない・片付けられない／読み取り専用トークンは通らない
    r.propAuth = [(await fetch(PURL + `?a=pget&id=${P1}`, { headers: { 'X-Sync-Auth': PROP_TOKEN } })).status, (await fetch(PURL + `?a=pdel&id=${P1}`, { method: 'POST', headers: { 'X-Sync-Auth': PROP_TOKEN } })).status, (await fetch(PURL + '?a=plist', { headers: { 'X-Sync-Auth': RO_TOKEN } })).status].join(',');
    r.propHt = fs.existsSync(path.join(SRV, 'sync_data/proposals/.htaccess'));
    // アプリ：取ってくる → ホームのカード（形の正しい2件）／設定に「読めない提案 3件」
    r.propShow = await A.evaluate(async () => { await propRefresh(true); state.widget = true; state.tab = '予定'; render();
      const card = document.querySelector('[data-propcard]'); const items = card ? card.querySelectorAll('[data-propitem]').length : 0;
      state.widget = false; state.tab = '設定'; render(); const sp = (document.querySelector('[data-syncprop]') || {}).innerText || '';
      return `${items}|${/読めない提案が 3件/.test(sp)}|${card ? /週3回は休肝日/.test(card.innerText) && /歯医者（提案）/.test(card.innerText) && /歯医者を入れて/.test(card.innerText) : false}`; });
    // 反映する（提案ごと）→ 予定と目標が増え、提案は片付き、サーバにも送られる
    r.propOk = await A.evaluate(async P1 => { const before = getSyncCfg().rev; await propDecide(P1, true);
      const ev = (state.schedule['2026-12-20'] || []).find(e => e.title === '歯医者（提案）'); const gl = (state.goalTree || []).find(n => n.text === '週3回は休肝日');
      return `${!!ev}|${ev && ev.color === EV_DEFAULT && ev.refOnly === false && ev.note === '提案のメモ' && typeof ev.uid === 'number' && ev.uid !== 1}|${!!gl && gl.done === false && gl.periodType === 'weekly' && Array.isArray(gl.children)}|${getSyncCfg().rev > before}|${getPropDone().includes(P1)}`; }, P1);
    // 別の端末（PC）にも届く
    r.propB = await B.evaluate(async () => { await syncCheckRemote(); return `${(state.schedule['2026-12-20'] || []).some(e => e.title === '歯医者（提案）')}|${(state.goalTree || []).some(n => n.text === '週3回は休肝日')}`; });
    // 却下する → データは変わらない
    r.propNg = await A.evaluate(async P4 => { await propDecide(P4, false); return `${(state.schedule['2026-12-20'] || []).some(e => e.title === 'ジム（提案）')}|${getPropDone().includes(P4)}`; }, P4);
    // 同じ予定をもう一度提案 → 「すでにある」として足さない
    const P6 = await put(enc({ v: 1, ops: [mkSched('歯医者（提案）', 10)] }));
    r.propDup = await A.evaluate(async P6 => { await propRefresh(true); const it = propItems().good.find(x => x.id === P6); const dup = it && it.v.ops[0].dup;
      await propDecide(P6, true); return `${dup}|${(state.schedule['2026-12-20'] || []).filter(e => e.title === '歯医者（提案）').length}`; }, P6);
    // 読めない提案を消す → サーバの保留は空に
    r.propBad = await A.evaluate(async () => { window.confirm = () => true; await propDeleteBad(); return propItems().bad.length; });
    r.propLeft = (await (await fetch(PURL + '?a=plist', { headers: { 'X-Sync-Auth': PROP_TOKEN } })).json()).items.length;
    // 💰 未来投資の記録（invest.add・v15.176）：同じ名前の項目があれば分類・金額はそれ。時刻なしは12:00。同じ時刻・同じ名前は足さない。先の日・金額の形違いは読めない側
    {
      const today = await A.evaluate(() => todayStr());
      const I1 = await put(enc({ v: 1, reason: '昨夜は飲まなかった', ops: [{ type: 'invest.add', date: today, entry: { label: '飲酒を我慢', hour: 21, minute: 30, note: 'Muse から' } }, { type: 'invest.add', date: today, entry: { label: '水筒を持参', cat: '🛒 買い物', amount: 150 } }, { type: 'invest.add', date: today, entry: { label: '飲酒を我慢', hour: 21, minute: 30 } }] }));
      const I2 = await put(enc({ v: 1, ops: [{ type: 'invest.add', date: '2099-01-01', entry: { label: 'x' } }] }));
      const I3 = await put(enc({ v: 1, ops: [{ type: 'invest.add', date: today, entry: { label: 'x', amount: -5 } }] }));
      r.inv = await A.evaluate(async ([I1, I2, I3, today]) => { await propRefresh(true); const it = propItems().good.find(x => x.id === I1); const txt = it ? it.v.ops.map(o => propOpText(o.op, o.dup)).join('\n') : '';
        const bad = propItems().bad.filter(x => x.id === I2 || x.id === I3).length;
        await propDecide(I1, true); const L = (getDaily(today).investments || []).filter(x => /Muse|水筒/.test((x.note || '') + x.label));
        const a = L.find(x => x.label === '飲酒を我慢'), b = L.find(x => x.label === '水筒を持参');
        return { txt, bad, n: L.length, a: a && `${a.cat}|${a.amount}|${new Date(a.t).getHours()}:${new Date(a.t).getMinutes()}|${a.note}`, b: b && `${b.cat}|${b.amount}|${new Date(b.t).getHours()}` }; }, [I1, I2, I3, today]);
      await A.evaluate(async () => { window.confirm = () => true; await propDeleteBad(); });
    }
    // ↩️ 取り下げ（propose.php v1.2・v15.165）：提案トークンで取り下げ → アプリは表示から外し、反映もしない。もう無いものは 404・GET は 405
    {
      const W1 = await put(enc({ v: 1, ops: [mkSched('取り下げる予定', 15)] })), W2 = await put(enc({ v: 1, ops: [mkSched('反映前に取り下げ', 16)] }));
      await A.evaluate(async () => { await propRefresh(true); });
      const wd = async (id, m) => (await fetch(PURL + `?a=pwithdraw&id=${id}`, { method: m || 'POST', headers: { 'X-Sync-Auth': PROP_TOKEN } })).status;
      const st = [await wd(W1, 'GET'), await wd(W1), await wd(W1), await wd('bad id!')].join(',');
      const lj = await (await fetch(PURL + '?a=plist', { headers: { 'X-Sync-Auth': PROP_TOKEN } })).json();
      r.propWd = `${st}|${!lj.items.some(x => x.id === W1)}|${(lj.withdrawn || []).includes(W1)}`;
      r.propWdApp = await A.evaluate(async ([W1, W2]) => { let t = ''; const ost = window.showToast; window.showToast = m => { t += m + ';'; };
        await propRefresh(true); const gone1 = !propItems().good.some(x => x.id === W1), still2 = propItems().good.some(x => x.id === W2);
        return { gone1, still2, t, t0: t }; }, [W1, W2]);
      await wd(W2);   // アプリはまだ持っている（見回りの前）→ 反映を押しても反映しない
      r.propWdDecide = await A.evaluate(async W2 => { let t = ''; window.showToast = m => { t += m + ';'; }; await propDecide(W2, true);
        return `${(state.schedule['2026-12-20'] || []).some(e => e.title === '反映前に取り下げ')}|${/取り下げられました/.test(t)}|${getPropCache().items.some(x => x.id === W2)}`; }, W2);
    }
    // 二重に反映しない：処理済みの ID は、サーバに残っていても表示しない
    r.propOnce = await A.evaluate(async P1 => { const c = getPropCache(); c.items.push({ id: P1, at: '', p: { v: 1, ops: [] } }); propSave('_propcache', c); return propItems().good.some(x => x.id === P1); }, P1);
    // 🛒 買物リストへの追加（shopping.add・v15.79）：未購入の同じ物は足さない・買った物は足す・分類なしは食品・同じ提案の中の重複は1つ・分類違いは読めない側
    await A.evaluate(() => { state.tasks.shopping = [...(state.tasks.shopping || []), { uid: 11, text: '牛乳', done: false, cat: 'food' }, { uid: 12, text: '生姜', done: true, cat: 'food' }]; saveTasks(); });
    const P7 = await put(enc({ v: 1, reason: '鍋の材料', ops: [{ type: 'shopping.add', text: '生姜', cat: 'food' }, { type: 'shopping.add', text: '牛乳' }, { type: 'shopping.add', text: ' 白菜 ' }, { type: 'shopping.add', text: '白菜' }, { type: 'shopping.add', text: '電球', cat: 'daily', done: true, uid: 1 }] }));
    const P8 = await put(enc({ v: 1, ops: [{ type: 'shopping.add', text: 'x', cat: 'other' }] }));
    const P9 = await put(enc({ v: 1, ops: [{ type: 'shopping.add', text: '   ' }] }));
    // v15.142：買物リストは別のアプリに移したので、shopping.add の提案は受け付けない（読めない提案として片付ける。リストは増えない）
    r.shopShow = await A.evaluate(async P7 => { await propRefresh(true); state.widget = true; state.tab = '予定'; render();
      const bad = propItems().bad; return `${!document.querySelector(`[data-propitem="${P7}"]`)}|${bad.length}|${bad.every(x => /買物リストは別のアプリ|操作|買物/.test(x.err || ''))}`; }, P7);
    r.shopOk = await A.evaluate(() => (state.tasks.shopping || []).filter(x => !x.done).map(x => x.text).join(','));
    r.shopB = 'skip';
    r.shopBadClean = await A.evaluate(async () => { window.confirm = () => true; await propDeleteBad(); return propItems().bad.length; });
  }
  // ── 版の残し方（sync.php v2）：直近50＋1日1つを30日分＋1か月に1つを12か月分。古い日付の版を作ってから1回送る ──
  {
    const auth = await A.evaluate(() => getSyncCfg().auth), meta = JSON.parse(fs.readFileSync(path.join(SRV, 'sync_data/meta.json'), 'utf8'));
    const day = 86400000, now = Date.now(), iso = t => new Date(t).toISOString().replace(/\.\d{3}Z$/, 'Z');
    const fake = []; let rev = 1000;
    for (let i = 0; i < 60; i++) fake.push({ rev: rev++, savedAt: iso(now - 40 * day - i * 3600000) });          // 40日前ごろの同じ日に 60 版（日ごとは対象外・月ごとは1つ）
    for (let d = 1; d <= 20; d++) for (let k = 0; k < 3; k++) fake.push({ rev: rev++, savedAt: iso(now - d * day - k * 3600000) });   // 1〜20日前に1日3版
    for (let mo = 2; mo <= 14; mo++) fake.push({ rev: rev++, savedAt: iso(now - mo * 31 * day) });                // 2〜14か月前に1つずつ
    fake.sort((x, y) => y.savedAt.localeCompare(x.savedAt));
    fake.forEach(h => { h.size = 40; h.device = 'x'; fs.writeFileSync(path.join(SRV, `sync_data/hist/${h.rev}.bin`), 'HS1x'); });
    meta.hist = fake; meta.rev = 9999; fs.writeFileSync(path.join(SRV, 'sync_data/meta.json'), JSON.stringify(meta));
    const body = Buffer.concat([Buffer.from('HS1'), Buffer.alloc(40, 1)]);
    const res = await fetch(URL + '?a=put', { method: 'POST', headers: { 'X-Sync-Auth': auth, 'X-Base-Rev': 'force', 'Content-Type': 'application/octet-stream' }, body });
    const m2 = JSON.parse(fs.readFileSync(path.join(SRV, 'sync_data/meta.json'), 'utf8'));
    // 試しに作った版（1000番以降）のうち、残す一覧に無いものはファイルも消えている
    const files = fs.readdirSync(path.join(SRV, 'sync_data/hist')).filter(f => f.endsWith('.bin') && +f.split('.')[0] >= 1000).length;
    const daysKept = new Set(m2.hist.map(h => h.savedAt.slice(0, 10))).size;
    r.keep = `${res.status}|${m2.hist.length}|${files === m2.hist.filter(h => h.rev >= 1000).length}|${m2.hist.some(h => h.rev === 9999 + 1)}|${daysKept >= 20}|${!m2.hist.some(h => Date.parse(h.savedAt) < now - 12 * 31 * day - day)}`;
  }
  if (process.argv[2]) await A.screenshot({ path: path.join(process.argv[2], 'sync.png') });
  console.log(JSON.stringify(r, null, 1));
  const errs = [...A.errs, ...B.errs, ...C.errs];
  const ok = r.hashOk && /合言葉がサーバと合いません/.test(r.check401) && /サーバはまだ空です/.test(r.checkEmpty) && /送りました（版1）/.test(r.up1) && r.encrypted && r.htaccess
    && /版1/.test(r.pcCheck) && /読み込みました/.test(r.pcDown) && r.pcData === '5:true:1:false' && r.pcDownloads === 0 && /版2/.test(r.pcUp) && r.phoneAuto === 'PCで記録:2' && r.periodic === 'PCで記録|PCで記録,PC2|true'
    && r.m1A === '2.5|卵' && r.m1Ay === '9|納豆' && r.m1B === '2.5|卵 9|納豆' && r.m2 === '3.5|卵 3.5|卵' && r.m3 === '4.5|卵 4.5|卵'
    && r.m4 === 'false|鮭 false|鮭'
    && r.m5 === 'beer@19:501,highball@20:601|卵/玄米/鮭 beer@19:501,highball@20:601|卵/玄米/鮭'
    && r.m6 === 'beer@19:501,highball@20:601,beer@21:602|卵/玄米/鮭 beer@19:501,highball@20:601,beer@21:602|卵/玄米/鮭'
    && r.m7 === 'highball@20:601,beer@21:602,sake@22:603|卵/玄米/鮭 highball@20:601,beer@21:602,sake@22:603|卵/玄米/鮭'
    && r.m8 === 'スマホ9時,PC20時 スマホ9時,PC20時'
    && r.f1open === 'food|卵/納豆|卵/納豆' && r.f1 === '卵:1:breakfast,納豆:1:lunch|卵/納豆 卵:1:breakfast,納豆:1:lunch|卵/納豆'
    && r.f2 === '卵:2:breakfast,納豆:1:dinner|卵/納豆 卵:2:breakfast,納豆:1:dinner|卵/納豆' && r.f3 === '納豆:1.5:dinner|納豆 納豆:1.5:dinner|納豆' && r.f4 === 'true|true|true' && r.f5 === 'りんご:1:snack,納豆:1.5:dinner|りんご/納豆 りんご:1:snack,納豆:1.5:dinner|りんご/納豆' && r.noConflict && /^true:\d+$/.test(r.force) && /^\d+->\d+:false$/.test(r.auto) && /:1:true$/.test(r.hist) && r.histB === '1|納豆'
    && r.arch === 'ok:true' && r.archFile && /^1\|ConoHa \d{4}年の記録\|\d{4}-\d{2}-\d{2}\|1\.7\|true\|false\|true\|true\|1\.7\|true$/.test(r.archView)
    && /^true\|2\|1$/.test(r.archAgain) && r.keep114 === 'true|false|2.3|true|2.3' && r.keep114B === '2.3|true' && r.keep114R === '2.3|true|false' && r.keep114F === 'true|false|true' && r.keep114FA === '0.9|false' && r.revView === 'true|0'
    && /^200\|\d+\|true\|true\|true\|true$/.test(r.keep)
    && r.ro === '200,200,200,200,200,403,403' && r.roNoWrite && r.roEncrypted
    && r.mirBox && /https:\/\/ で始めて/.test(r.mirHttp) && /控えに送りました（控えの版1）/.test(r.mirSave) && r.mirFirst && /送りました/.test(r.mirUp) && r.mirSame
    && /送りました/.test(r.mirDownUp) && r.mirPending === 'true|true|true' && r.mirRetry === '2|3|false|false' && r.mirArch && r.mirOff === false && r.mirOffNoSend
    && r.propAuth === '403,403,401' && r.propHt && r.propShow === '2|true|true' && r.propOk === 'true|true|true|true|true' && r.propB === 'true|true'
    && r.propNg === 'false|true' && r.propDup === 'true|1' && r.propBad === 0 && r.propLeft === 0 && r.propOnce === false && /💰 未来投資を記録：.*21:30「飲酒を我慢」（🍺 飲酒・¥500）/.test(r.inv.txt) && /12:00「水筒を持参」（🛒 買い物・¥150）/.test(r.inv.txt) && r.inv.bad === 2 && r.inv.n === 2 && r.inv.a === '🍺 飲酒|500|21:30|Muse から' && r.inv.b === '🛒 買い物|150|12' && r.propWd === '405,200,404,400|true|true' && r.propWdApp.gone1 && r.propWdApp.still2 && /1件 取り下げられました/.test(r.propWdApp.t) && r.propWdDecide === 'false|true|false'
    && /^true\|3\|true$/.test(r.shopShow) && r.shopOk === '牛乳' && r.shopBadClean === 0
    && /合言葉がサーバと合いません/.test(r.wrong) && errs.length === 0;
  console.log(ok ? '✓ 同期テスト PASS' : '✗ 同期テスト FAIL', errs); await b.close(); php.kill(); fs.rmSync(SRV, { recursive: true, force: true }); process.exit(ok ? 0 : 1);
})();
