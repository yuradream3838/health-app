# CODEMAP — health.html の中身の地図（AI・開発者向け）

最終更新: v15.101（7章の「🏠 控えのサーバ」は v15.163）

`health.html`（約21,000行・トップレベルの関数 約1,160個）の**仕組み**を説明する。
「どこに何があるか」「データはどんな形か」「どの順で動くか」「触るときの落とし穴」をまとめた。

- **機能・画面の仕様**（ユーザーから見た動き）は [SPEC.md](./SPEC.md)、**サーバとの契約**は [API.md](./API.md)
- **全関数の一覧（行番号つき）** は [CODEMAP-INDEX.md](./CODEMAP-INDEX.md)。`node tools/codemap-index.js` で作り直す自動生成の索引
- この文書では、行番号の代わりに**関数名**で場所を示す。場所は `grep -n "function 関数名" health.html` か CODEMAP-INDEX.md で探す

---

## 1. 全体の形

| 項目 | 内容 |
|---|---|
| ファイル | `health.html` 1つ。`<style>`（14〜49行）と、巨大な `<script>` 1つ（56行〜最後）。ビルドなし・ライブラリなし |
| スコープ | すべて**グローバル**（モジュールなし）。関数はトップレベルの `function` 宣言がほとんど |
| 状態 | グローバルの `state` オブジェクト1つ（画面の状態とデータの両方） |
| 描画 | `render()` が `#main-content` を毎回**全部作り直す**。差分更新なし（例外は下の「描画」） |
| 保存 | localStorage だけ。キーは `health_v2` と `health_v2_○○` |
| 外部 | AI＝`api.php`（Gemini の中継）、同期＝`sync.php`、提案＝`propose.php`、Alexa＝`alexa.php`、天気＝Open-Meteo。どれも任意 |

### ファイルの中の並び（上から順）

CODEMAP-INDEX.md の `##` 見出しと同じ区切り。大まかな行の位置は v15.101 時点。

| だいたいの行 | 区切り | 中身 |
|---|---|---|
| 58〜 | エフェクト | `showToast`・紙吹雪 |
| 111〜 | 容量チェック・アーカイブ | `getStorageUsage`、年ごとの書き出し（`archiveYearData` / `exportArchiveYear` / `mergeArchive`）。**書き出した年は ConoHa に置く（v15.114）**：`state.archYears` の年は state（メモリ）には持つが端末の保存からは外す（`localLogsDailies` / `todosForSave` / `modeLogForSave`）。端末の保管庫は IndexedDB（`archCacheWrite` は足すだけ・`archCacheLoad` で起動後に読み戻し、`_syncPrevUnits` を作り直して同期の変更にしない）。同期の混ぜ方は `syncArchKey` で消さない。ファイルを年ごとの記録として開くと `viewBackupPayload` が今のデータに重ねる |
| 261〜 | 定数・保存の仕組み | `APP_VERSION`・`STORAGE_KEY`・`AI_ENDPOINT`、**`SAVE_TARGETS`**、元に戻す（`pushUndo` / `doUndo`）、🕘 保存の履歴（`recordSave` / `restoreSave`） |
| 450〜 | 初期データの定義 | `TODO_ITEMS`（ルーティン項目）、`SHIFT_TYPES`、シフトパターン、`DRINK_TYPES`、`FOOD_CATS` |
| 731〜 | ユーティリティ | `todayStr`・色の計算・`outlineDarkText` / `tintSurfaces`・天気 |
| 871〜 | アルコール計算 | `pureAlcohol`・`calcBAC` |
| 917〜 | **状態管理** | `const state={…}`、**`loadStorage`**、**`safeSet` / `saveStorage` / `flushStorage`**、**`getDaily` / `setDaily` / `getLog` / `setLog`** |
| 1278〜 | HTML生成ヘルパー | **`h` / `div` / `btn` / `span` / `txt`**、時刻入力の部品 |
| 1325〜 | BACグラフ | Canvas のグラフ |
| 1585〜 | **画面描画** | **`render`**、ヘッダー（`renderHeader` / `updateHeaderDynamic`）、ウィジェットの表示項目 |
| 2010〜 | 就寝リズム | 就寝目標・ドリフト・寝支度（寝支度にかける時間は `windLeadMin(ds)`：直ごとの `sleepGoal.windLeadByShift` → 共通 `windLeadMin`。夜の寝支度時刻は必ず `windTargetNightMin(ds)` から取る） |
| 2307〜 | 🌙 睡眠前モード | `renderSleepMode` |
| 2513〜 | 🧭 セルフモード | 気分の切り替え（落ち込み・たかぶり等の画面） |
| 2526〜 | **🕒 ライフモード** | `DEFAULT_LIFE_MODES`、**`getModeLog` / `switchLifeMode` / `activeDay`**、Alexa 連携、モードの時間の修正・点検、自動切替（`autoModeTick`） |
| 3255〜 | 🔔 ナッジ・通知 | `evalNudges`・`nudgeBanner`。その後ろに、モード画面（`renderLifeScreen` / `renderSelfMode`）、ウィジェット（`renderWidgetView`）、日記の生活記録（`renderToday`）、睡眠、目標ツリー（`gt*`）、体調記録（`renderKondo`）、食べたもの、などが続く（大きな区切りが無く、`###` の小見出しで分かれている） |
| 7182〜 | 🍽 水分・栄養の目安 | `nutri*`・`renderFoodModal` |
| 7695〜 | **予定タブ** | 色、`saveSchedule`、日付の道具（`parseDS` / `fmtDS` / `addDays`）、**`getEventsForDate`**、実績、パターン予定、`renderSubHub` |
| 8942〜 | トレーニング | 体組成・ワークアウト・有酸素 |
| 9074〜 | 🔒 体調ロック | `lockActive` / `lockGate` |
| 9178〜 | 🧘 ヨガ・ストレッチ | YouTube の再生と計測。その後ろに各ハブ（`renderDiaryHub` / `renderTaskHub`）と ⚙設定の各パネル、Alexa、予定タブの日・週・月、TODO・買物、予定追加モーダル、**AI 呼び出し（`callAIText` / `callAIVision`）**、定期ルーティンのタイマー、休肝日・未来投資・飲酒の計画 |
| 13498〜 | 根本解決の習慣 | なりたい自分・飲まない夜のルーティン・つながり |
| 13611〜 | 動機づけ面談（MI） | ものさし・チェンジトーク・心の天秤・価値・変化の計画書。その後ろに AI スケジュール提案、TODO データ、定期ルーティン、アルコールタブ、達成・未来投資、分析（`ana*`） |
| 16371〜 | 📈 履歴 | 睡眠とトレーニングの履歴、`renderAnalysisHub`、**分析の統計（`anaModel` など）**、AI 分析、AI に質問（`qa*`） |
| 18960〜 | エクスポート・インポート | **`buildBackupPayload`** |
| 19062〜 | **☁️ ConoHa 同期** | `sync*`（暗号化・差分マージ・送受信） |
| 19364〜 | **📨 Claude からの提案** | `prop*`、⚙設定の同期カード（`renderSyncPanel`）、**`applyBackupPayload`**、バックアップの閲覧、各種モーダル |
| 20944〜 | **起動** | 保存関数の包み直し・初期表示・タイマー・Service Worker |

---

## 2. 起動の順番（ファイル末尾の「起動」）

1. スクリプトを上から読む（関数と `state` の定義。`state` は初期値で作られる）
2. **`loadStorage()`**：localStorage から `state` に読み込む。古い形の移行（`migrate*`）もここ。最後に `_storageLoaded=true` にする
3. **`SAVE_TARGETS` の保存関数を包み直す**：`window[名前]` を「元の関数＋`recordSave()`」に置き換える（🕘 保存の履歴のため）。`saveModeLog` だけは別扱い（自動の切替は履歴に載せない）
4. `state.viewDate = activeDay()`、`state.widget = true`（起動時はウィジェット画面）
5. 一度だけの移行：`migrateGoalsToTree()`（旧 `state.goals` → 目標ツリー）、`migrateResistsToInvest()`
6. `pagehide` / `visibilitychange` で `flushStorage()`（書きかけの保存を確実に書き出す）
7. **`render()`**、`_appReady=true`（ここから先のモード切替は本人の操作として Alexa を鳴らす）
8. 文字サイズ・タイトル・容量チェック・Service Worker 登録・天気の取得
9. タイマー：1分ごとに日付の変わり目を確かめる（`followActiveDay`）、30秒ごとに現在時刻の線（`updateNowLine`）

同期の起動時の処理（4秒後に `syncCheckRemote()` → `propRefresh()`）は、同期の区切りの最後にある `if(typeof document!=="undefined"){…}` で登録される。

### 動き続けるタイマー

| タイマー | 間隔 | 何をするか |
|---|---|---|
| `window._autoTick`（`render` の中で1回だけ作る） | 60秒 | `autoModeTick`（勤務の境目でモード自動切替）・`nudgeNotifyTick`（通知）・`alexaMaybeSyncPlan`・`syncAutoTick`（変更から2分で送る）・`syncPeriodicCheck`（3分ごとにサーバを見る） |
| `_lifeTick` / `_selfTick` / `_sleepTick` | 1〜15秒 | モード画面の時計・経過時間の表示 |
| `_medTick` / `_pulseTick` / `_cardioTick` | 1秒 | 瞑想・脈拍・有酸素のタイマー |
| 起動時の setInterval | 60秒 / 30秒 | 日付の変わり目 / 現在時刻の線 |
| 起動時の setInterval（v15.104） | 30秒 | `overlayChecks`＝`nightGateCheck`（🌙 寝支度）・`ctGateCheck`（🔁 定期ルーティン・v15.120）・`drinkWhyReflectCheck`（🍶 飲みのあとの振り返り・v15.122）。`render()` の最後と、画面に戻ったときにも呼ぶ |
| `_ytTick`（v15.98） | 1秒 | 🧘 動画で運動のプレイヤーの経過時間 |

### `#root` の外に出す画面
`render()` は `#root` を作り直すので、描き直しで消えては困るものは body 直下に置く（どの画面・モードの全画面より上）：🧘 動画のプレイヤー `#yt-dock`（9999）／🔒 体調ロックの止める画面 `#lock-gate`（10001）／🌙 寝支度の時間のポップアップ `#night-gate`（10002・外側を押しても閉じない）／🔁 定期ルーティンのお知らせ `#ct-gate`（10003・v15.120・ほかのお知らせが出ている間は出さない）／🍶 飲む理由 `#drinkwhy-gate`・振り返り `#drinkwhy-reflect`（10001・v15.122）。お知らせの見回りは `overlayChecks()` にまとめ、描画の最後と、モードの全画面（睡眠前・セルフ・切り替え・生活モード）で早く抜けるところでも呼ぶ（v15.122。前はモードの全画面では30秒ごとの見回りまで出なかった）。重ねて出すモーダル（`modal-center` など）は 400〜10000

---

## 3. 状態（`state`）と保存

### `state` の中身は2種類

- **データ**（保存するもの）：`logs`・`dailies`・`todos`・`schedule`・`repeatEvents`・`tasks`・`goalTree`・`customTodos`・`modeLog`・各種設定など
- **画面の状態**（保存しないもの）：`tab`・`viewDate`・`modal`・`*SubTab`・入力中の下書き（`newEv*`・`act*`・`edit*` など）・読み込み中フラグ

どれがデータかは、**`UNDO_FIELDS`**（= `logs, dailies, todos, modeLog` ＋ `SAVE_TARGETS` に書いたフィールド）と **`buildBackupPayload()`** を見ると分かる。

### 保存の2つの経路

| 経路 | 対象 | 書き込み |
|---|---|---|
| **`saveStorage()`** | `logs` と `dailies`（キー `health_v2`） | 500ms まとめてから書く（`flushStorage`）。画面を閉じるときは必ず書き出す |
| **`saveXxx()`**（例 `saveSchedule` / `saveGoalTree` / `saveTasks`） | それ以外（キー `health_v2_○○`） | すぐ書く。中身は `safeSet(STORAGE_KEY+"_○○", JSON.stringify(state.○○))` |

- **`safeSet(key,value)`** がすべての書き込みの入口。容量不足を検知して知らせる・バックアップ閲覧中は書かない・**同期の「変更あり」（`syncMarkDirty`）を立てる**、の3つをする
- `health_v2_sync` / `_nudges` / `_lastbackup` は同期の変更扱いにしない。提案の控え（`_propcache` / `_propdone`）は `safeSet` を通さず書く（`propSave`）
- 日ごとの記録は **`setDaily(ds, {項目:値})`**、体調記録は **`setLog(ds, hour, {...})`** で書く（中で `recordSave` と `saveStorage` を呼ぶ）。`state.dailies` を直接いじらない

### 新しい保存項目を足すときの手順

1. `state` に初期値を足す
2. `saveXxx()` を**トップレベルの `function`** で作り、`safeSet` で書く（`window[名前]` で包み直すため、`const` の関数や入れ子の関数では包めない）
3. `loadStorage()` で読み込む
4. `SAVE_TARGETS` に `["saveXxx","xxx","ラベル"]` を足す（🕘 保存の履歴と、元に戻すの対象になる）
5. `buildBackupPayload()` と `applyBackupPayload()` に足す（バックアップと ☁️同期の対象になる。足さないと**他の端末に届かない**）
6. 同期では、`syncUnits()` で分けていない項目は**丸ごと1ユニット**として混ぜられる（4章）
7. SPEC.md 5章（データ保存）にキーを書く

### 主なデータの形

正確な形は、書いている関数を見て確かめること（下は v15.101 時点の主なもの）。

| データ | 形 | 主に触る関数 |
|---|---|---|
| `state.dailies` | `[{dateStr:"YYYY-MM-DD", …項目}]`。日ごとに1つ。項目は `drinks[]`・`foods`/`foodLog`・`water`・`bedTime`・`wakeTime`・`naps[]`・`awakenings[]`・`actuals[]`（実績）・`actualNotes`・`planDone`・`meds[]`・`routineOverrides`・`windDownAt`・`sleepQuality`・`sleepNote`・`dream`・`planShift`・`workStart`/`workEnd`・`cravings`・`investments`・`workouts`・`cardio`・`stretch`・`patternOv` など | `getDaily` / `setDaily` |
| （日記の飲水・v15.137） | `daily.water`（合計L）＋`daily.waterLog`（1件ずつ：`{uid,ml,t,at,back?,from?,to?,label?}`）。足す・消すは `waterAdd` / `waterRemove` / `waterMinus` を通す（合計と明細を一緒に直す）。準備した水は `daily.waterPrep`（v15.139）。残りは保存せず `準備した量−prepUid つき明細の合計`（`waterPrepRest`・v15.141）。飲むたび・残りを入れるたびに `prepUid` つきの明細を1件ずつ足す（`waterPrepDrink` / `waterPrepSetRest`）。予定（`schedule[ds][]`・`repeatEvents[]`）の `mode` は紐づくモードのキー（v15.170。編集中は `state.newEvMode`、開く所すべてで e.mode から入れる）。予定の「開始だけ先に記録」は `daily.actStarts`（v15.167・`actStartBegin`/`actStartFinish`。実績を保存すると `state.actFromStart` で片付ける）。準備した水の中身は `drink`（食べたものの品目名・v15.162。栄養は `nutriIntake` が明細から足す）。終わった準備した水は `ended`（`stop`＝途中で終了／`carry`＝翌日へ持ち越し・v15.144／`done`＝飲みきり・v15.145）。持ち越しは `overlayChecks` の `waterPrepCarryCheck`（起床を記録した今日に、前の日の飲みきっていない分を `carriedFrom` つきで作る）。`t` はその日の0時からの分（夜中は1440より後） | `waterAdd` |
| `state.logs` | `[{dateStr, hour, score, mental, symptoms, note, pressure, pressureDiff, pulse?, temp?}]`。日・時ごとの体調（temp＝体温℃・v15.117） | `getLog` / `setLog`、`renderScoreModal` |
| `state.todos` | `{ "YYYY-MM-DD": { 項目id: {checked, time, startTime?, endTime?, sessions?[]} } }`。ルーティンの実施記録（キー `_todo`） | `setTodo`・`toggleTodoQuick`・`isTodoDone` |
| ルーティンの項目 | `getTodoItems()`（既定は `TODO_ITEMS`・`type:"check"/"timer"`・`mode`）、まとめは `state.routines` | `saveTodoItems` / `saveRoutines` |
| `state.customTodos` | 定期ルーティン（N日・N週ごと等）。**その日の回を扱う所は `ctAll()`（2回目からの時刻 `extraTimes` を「uid~2」の回に広げたもの・v15.177）を使い、定義の一覧・編集・同期は `state.customTodos`（元だけ）**。回の時刻は `customTodoTimeForBase` が `_slotTime` から返す。チェックの回数は `perDay`／`rec.checks`。計測は `ct*` 関数。`showModes`（表示するモード・v15.108）で出すモード画面を選ぶ（`ctInMode`） | `saveCustomTodos` |
| （定期ルーティンの回を動かす・v15.134） | 回を別の日へ動かすと、その回の計測・完了の記録（`CT_REC_RUN_KEYS`）も動かした先の日のキー `todos[先の日][uid]` に移る。なので**記録のキーの日と計測した日が違うことがある**：実績（`getActualActivities`）は前後7日のキーを見て計測した時刻の日に出し、計測中カード（`runningTimers`）も先の日のキーを見る | `moveCustomTodoDay` |
| `state.recordStart` | 📅 記録の開始日（v15.112）。これより前の日は `beforeRecordStart(ds)` でパターン予定・シフトのパターン・繰り返し予定・定期ルーティンを作らない（`patternTimesFor` / `getPatternShift` / `getEventsForDate` / `customTodoDue` の入口で判定） | `setRecordStart` |
| （計測の日またぎ・v15.109） | 夜中に始めた計測は始めた日の `todos` に残る。次の日の画面は `todoTimerDay(vd,item)` / `ctTimerDay(vd,ct)` で「前日の計測中」を引き継いで見せ、操作は前日の記録へ（`stopTodoTimerOn`・`ctTimerControls` が日を差し替える）。表示用は `ctTimerRec`（`_carryFrom` 付きの写し・保存しない） | — |
| `state.schedule` | `{ "YYYY-MM-DD": [{uid, title, startH, startM, endH, endM, endNextDay?, allDay?, endDate?, color, note?, place?, goalId?, …}] }` | `getEventsForDate`（単発＋複数日＋繰り返しを合わせて返す） |
| `state.repeatEvents` | 繰り返し予定の配列（`repeatMatches(ev, ds)` で日付に当てはまるか判定） | `saveRepeatEvents` |
| `state.planPatterns` | 毎週のパターン予定（睡眠など） | `effectivePattern`・`patternTimesFor` |
| `state.tasks` | `{todo:[{uid,text,done,…}], shopping:[{uid,text,done,cat}]}` | `saveTasks` |
| `state.goalTree` | 目標のツリー。ノードは `{id, text, done, doneAt?, collapsed, children:[], periodType?, periodKey?, note?, dailyEnd?, …}`。期間キーの形は `pkParse` / `pkDefault` | `gtFind` / `gtAddChild` / `gtUpdate`・`saveGoalTree` |
| `state.goals` | **旧方式**（`weekly_YYYY-MM-DD` などのキー）。目標ツリーへ移行済みで、履歴画面だけが読む | `migrateGoalsToTree` |
| `state.modeLog` | `[{key, start(ms), end?(ms), auto?, tag?}]`。**`end` が無いものが常に1つ**＝今のモード | `getModeLog`・`switchLifeMode`・`currentModeSession` |
| モードの定義 | `getLifeModes()`（既定は `DEFAULT_LIFE_MODES`。`care:true` はケアのモード） | `lifeModeDef` / `isCareMode` |

---

## 4. 一日の区切り（日付の考え方）

この アプリでいちばん間違えやすいところ。**カレンダーの日付と「いまの日」は違う**。

- **`activeDay()`**＝いまの日（基準日）。正午（`dayCutoffH()`、既定12時）より前は、**今朝の起床（`wakeTime`）を記録するまで前日のまま**。夜ふかし中や寝ている間は前日の続き
- **`nightDayOf(d)`**：その時刻の「夜」を持つ日（正午より前なら前日）。就寝（`bedTime`）・中途覚醒はこの日に入る
- **`wakeDayOf(d)`**：その時刻の「朝」を持つ日。起床（`wakeTime`）はこの日に入る
- つまり**ある夜の睡眠は2日にまたがる**：就寝＝前日の `dailies`、起床＝当日の `dailies`（`migrateSleepModel` のコメント参照）
- 時刻はふつう「その日の0時からの時・分」。0時を過ぎたものは `startNextDay` / `endNextDay`（または分に+1440）で表す（`itemAbsSpan`・`shiftBlockSpan`）
- `todayStr()` はカレンダーの今日。記録先には `activeDay()` を使う場面が多いので、どちらを使うべきか周りのコードに合わせる
- 表示中の日 `state.viewDate` は、「いまの日」を見ている間は `followActiveDay()` が自動で進める

---

## 5. 描画

### `render()` の流れ

1. `_storageLoaded` が false なら何もしない（読み込み前の描画でモードの記録を上書きした事故があった。SPEC.md 6章）
2. スクロール位置を覚える（同じ画面なら描き直した後に戻す。`keepInnerScroll`）
3. ヘッダーは**最初の1回だけ**作る（`renderHeader`）。2回目からは `updateHeaderDynamic()` で一部だけ更新
4. `#main-content` を空にする
5. `autoModeTick()`・`ensureActiveMode()`（いつもどれかのモードにいる）。今のモードの色を CSS 変数（`--mode`・`--surface`・`--text-1` など）に入れる
6. **全画面の画面があれば、それだけ描いて終わる**（優先順）：
   `state.sleepMode`（睡眠前）→ `state.selfMode`（セルフモード）→ `state.modeSwitcher`（モード切替）→ `state.lifeScreen`（各モードの画面）
7. ふつうの画面：`state.widget` ならウィジェット（`renderWidgetView`）、でなければ `state.tab` のハブ
8. **モーダル**：`state.modal` の文字列（`"food"`・`"addDrink"`・`"addEvent"`・`"bodyComp"` など）や `state.customTodoModal`・`state.goalTreeModal` などを見て、上に重ねる
9. バックアップ閲覧中の帯、`tintSurfaces()`（色のトーン合わせ）

### タブとハブ

| `state.tab` | ハブ関数 | サブタブ（`state.*SubTab`） |
|---|---|---|
| 予定 | `renderScheduleHub` | 日・週・月・🔍検索（`scheduleSubTab`） |
| 日記 | `renderDiaryHub` | 生活記録・睡眠・トレーニング・体調記録・アルコール（`diarySubTab`） |
| タスク | `renderTaskHub` | ルーティン・定期ルーティン・目標・TODO・買物（`taskSubTab`） |
| 達成 | `renderAchieveHub` | 達成・未来投資・つながり・動機づけ面談・if-then |
| 分析 | `renderAnalysisHub` | 日次・週次・睡眠・トレーニング・総合分析・AI分析（`analysisSubTab`） |
| 設定 | `renderSettingsHub` | サブタブではなく、たためる項目の並び（`collapsibleSetting`） |

サブタブの共通部品は **`renderSubHub(タブ名の配列, 今のタブ, 選んだとき, 本文を作る関数)`**。

### 部品の作り方

- **`h(tag, attrs, children)`**：DOM 要素を作る。`style` はオブジェクト、`onClick` などはイベント、`className` はクラス。`div` / `btn` / `span` は省略形
- 見た目は**インラインの style が中心**（CSS クラスは `card`・`modal-bg`・`btn-ghost` などの少数）
- 色は `#1e293b` などを直書きしても、描画後に `tintSurfaces()` がモードの色に寄せる
- 操作したら `state` を変えて **`render()`** を呼ぶ、が基本。保存関数（`setDaily` など）の中でも `render()` が呼ばれる
- テスト（主に `test/sync.js`）は `data-*` 属性（`data-syncbtn`・`data-syncpanel`・`data-propcard` など）でボタンを探す。**付いている `data-*` は消さない**

---

## 6. 🕒 ライフモード（時間の記録）

- アプリは**いつも1つのモード**にいる（🏠生活・🍚食事・🏋️トレーニング・😴睡眠など。`DEFAULT_LIFE_MODES`）
- 切り替えは **`switchLifeMode(key, auto)`**：今のセッションに `end` を付け、新しいセッション `{key, start}` を積む。睡眠から出たときの起床の記録（`noteWakeOnLeaveSleep`）・中途覚醒（`recordSleepAwakening`）・Alexa（`alexaFireMode`）もここから
- **ケアのモード**（`care:true`：落ち込み・たかぶり・さみしい など）は「いつもの生活」ではない。終えると前のモードへ戻る（`finishLifeMode` / `prevNonCareSession`）
- 勤務シフトの境目で自動で切り替える（`autoModeTick`）。手で切り替えたら次の境目までそちらを優先
- 時間の修正・挿入・点検は `modeSessionBounds` / `insertModeSession` / `modeLogProblems` / `applyModeLogFixes`
- 集計は `modeTotalsForDay` / `modeTotalsForRange` / `modeSegmentsForDay`
- **注意**：`modeLog` は読み込む前に保存できない（`_modeLogLoaded`）。自動の切替は 🕘 保存の履歴に載らない（`touchSnapBaseline`）

---

## 7. ☁️ 同期（`sync*`）

契約は API.md 11章。ここでは中の仕組みだけ。

- **鍵**：合言葉から PBKDF2 で 512 ビットを作り、前半＝AES-GCM の鍵、後半＝サーバに見せる値 `auth`（`syncDeriveKeys`）。端末には鍵と `auth` を `_sync` に置く（合言葉そのものは置かない）
- **形式**：`"HS1"`＋圧縮の有無（1バイト）＋IV（12バイト）＋暗号文（`syncEncode` / `syncDecode`）。中身は `buildBackupPayload()` ＋ `_syncStamps`
- **差分マージ**：データを「ユニット」に分け（`syncUnits`）、ユニットごとに「最後に変えた時刻」（`_syncstamps`）が新しい方を残す（`syncMerge`）。組み立て直しは `syncBuild`
  - 細かく分けるのは `dailies`（日・項目ごと、一覧は1件ずつ）・`logs`（日・時ごと）・`modeLog`（始まった日ごと）・`todos`（日・項目ごと）・`schedule` / `weather`（日ごと）
  - **それ以外（`goalTree`・`tasks`・設定など）は丸ごと1ユニット**。2台で同時に別の目標を触ると、片方の変更が消える
- **時刻の付け方**：`syncStampNow()` が前回のユニットと比べて、変わった所に今の時刻を付ける。保存のたびに `syncStampSoon()`（1.5秒後）
- **送る**：`syncUpload()`。サーバの版が違えば 409 → `syncMergeFromServer()` で混ぜてから送り直す
- **受け取る**：`syncCheckRemote()`（起動の4秒後・画面に戻ったとき・3分ごと）。この端末に未送信の変更があれば混ぜて送る、無ければ `syncApply()` で置き換える
- **お知らせの記録の混ぜ方（v15.149）**：`daily.nightGate`／`daily.ctGate` は1ユニットのままだが、`syncMerge` では両方にあって違えば `syncGateUnion` で項目ごとに足し合わせる（足していくだけの記録なので）。全画面のお知らせは、同期ONなら `gateFreshOk()` でサーバを確かめてから出す（画面に戻った・開いた直後は `_gateHoldUntil` まで待ち、`syncCheckRemote` が終われば `gateReleaseHold()` → `overlayChecks()`）
- 入力中やモーダル表示中は3分ごとの確認を次に回す（書きかけを消さないため）
- 受け取ったあと（`syncMergeFromServer` / `syncApply`）は、**今日を見ていたときだけ**表示中の日を今日（`activeDay()`）に戻す。別の日を見ている・記録しているときは動かさない（v15.102。以前は動かしていて、昨日の食べたものの保存が今日に入る事故があった）
- 食べたものの記録画面は受け取ったあと `foodRebase()` で中身を最新に合わせ直す（下の「書きかけを持つ画面」）
- **🏠 控えのサーバ（v15.163・`mirror*`）**：`syncUpload()` で ConoHa の `put` が通ったら、同じ `body` を `mirrorPut()` で控えにも送る（`X-Base-Rev: force`・待たない）。`syncPutArchive()` のあとは `mirrorPutArchive()`。
  呼び出しは `syncFetch(a, {url})`（`o.url` があればそれを使う）。設定は `_sync.mirror`（`mirrorCfg` / `setMirrorCfg`。`setSyncCfg` 経由なので「送っていない変更」にはならない）。
  送る前に `pending:true` にしておき、通ったら消す → 毎分の `syncAutoTick()` の先頭で `mirrorTick()` が送り直す（5分あける・ConoHa に未送信の変更がある間は待つ）。画面は `renderMirrorBox()`（`data-mirror`、ボタンは `data-syncbtn="mirror-save|mirror-on|mirror-up|mirror-check"`、URL 欄は `data-syncin="mirror-url"`）

## 8. 📨 Claude からの提案（`prop*`）

契約は API.md 12章。Muse が `propose.php` に置いた暗号化された提案を、アプリが取り込んで、本人が承認したものだけ反映する。

- 取り込み：`syncCheckRemote()` の後に **`propRefresh()`**（`plist` → 新しいものだけ `pget` → `syncDecode`）。控えは `_propcache`
- 提案だけの見回り（v15.166）：毎分の `_autoTick` から `propPeriodicCheck` → `PROP_CHECK_MS`（1分）ごとに `propRefresh()`。同期の見回りと違い、入力中・記録の画面でも取りに行く（データは変えない）。中身が変わったときだけ `updateHdrProp()`（ヘッダーの 📨N）と `bgRender()`。
- 検証：**`propValidate` / `propCheckOp`**。受け付ける操作は `goal.add`・`schedule.add`・`shopping.add`・`actual.add` だけ。期間キーは `propPeriodKeyOk`（週は月曜日の日付だけ）
- 表示：ホームの **`proposalsCard`**。読めない提案は ⚙設定の同期カードから消す（`propDeleteBad`）
- 反映：**`propDecide(id, approve)`**。直前に `syncMergeFromServer()`、反映後に `markPropDone`（`_propdone`・直近100件）→ `pdel` → すぐ `syncUpload()`
- 承認は提案ごと。同じ予定・同じ目標・まだ買っていない同じ買物は足さない

## 9. 🤖 AI 呼び出し

- 入口は **`callAIText(system, prompt)`** と **`callAIVision(system, prompt, base64, mimeType)`** の2つだけ（`AI_ENDPOINT` / `aiHeaders()`）。直接 `fetch` しない
- 返事から JSON を取り出すのは `parseAIJson`（` ``` ` の囲みを外して最初の `{…}` を取る）
- 使っている所：AI コーチ（`runAICoach`）、スケジュール提案（`runAISchedule` / `buildScheduleContext`）、総合分析（`runAI` / `buildAnalysisContext` / `buildModeContext`）、AI に質問（`aiQAChatSend` / `buildQAContext` / `qa*`）、体組成の写真読み取り（`extractBodyCompFromPhoto`）
- **分析の数字はアプリが計算し、AI には解釈だけを頼む**（`anaModel`＝リッジ回帰、`anaSummaryText` で結果を渡す）
- エラーコード `__DAILY_LIMIT__` / `__GEMINI_RATE__` は名前を変えない（CLAUDE.md）

## 10. バックアップ・閲覧・元に戻す

- 書き出し：`exportData()` → `buildBackupPayload()` → `downloadJSON()`
- 読み込み：`importData()` → `applyBackupPayload()`（年ごとのファイルなら `mergeArchive()` で足す）
- 見るだけ：`viewBackupPayload()`。**閲覧中は `state.viewingBackup` が入り、`safeSet` も同期も止まる**
- 元に戻す：削除の前に `pushUndo()` → 数秒間「元に戻す」。🕘 保存の履歴は直前10件（メモリの中だけ）

---

## 11. 触るときの決まりと落とし穴

- **裏から描き直すときは `render()` ではなく `bgRender()`**（v15.129）：同期・提案の取り込み・自動のモード切替など、ユーザーの操作でない描き直しは、入力欄にいる間は待つ（描き直すと入力欄が作り直されてキーボードが閉じる）。入力画面の外側の押し方は `document` の capture の `pointerdown`/`click` でまとめて見ている（押し始めが外側のときだけ閉じる・入力中はキーボードを閉じるだけ）。
- **変更は `health.html` だけ**。リリースでは `APP_VERSION` を1つ上げる。仕様を変えたら SPEC.md / API.md も同じコミットで直す（CLAUDE.md）
- **関数を消したり名前を変えたら、呼び残しを探す**：`node test/undefined-call-check.js`。同じ名前の関数を2回書くと、後のものが黙って前を上書きする（v15.28 で実際にあった）
- 保存関数は**トップレベルの `function` 宣言**にする（起動時に `window[名前]` で包み直すため）
- 日付は `todayStr()` と `activeDay()` を取り違えない（4章）。0時をまたぐ時刻は `*NextDay` で表す
- 起動時にデータを書き換える処理は `loadStorage()` の最後に置く（読み込み前に書くと消える）
- バックアップ閲覧中（`state.viewingBackup`）は保存・同期・提案の反映をしない。新しい書き込みの処理を足すときも、この確認を入れる
- 新しい保存項目は `buildBackupPayload` / `applyBackupPayload` にも足す（3章の手順）。足さないと同期で他の端末に届かない
- テストは `npm test`（構文・呼び残し・スモーク・同期）。スモークと同期は Chromium と playwright-core、同期は php も要る
- 関数や区切りを増やしたら `node tools/codemap-index.js` で CODEMAP-INDEX.md を作り直す。仕組みが変わったら、この CODEMAP.md も直す

---

### 書きかけを持つ画面（食べたもの の作り方）
画面を開いた時点のデータを写して編集し、保存で丸ごと書き戻す作りだと、開いている間に同期で届いた分・別の画面で足した分を**消してしまい、その「消した」が同期で他の端末にも伝わる**。食べたものの記録画面（v15.102）はこう作っている。似た画面を作るときも同じにする：
- 開くときに「どの日か」（`state.foodVd`）と「開いた時点の中身」（`state.foodBase`）を覚える（入口は `openFoodFor(vd)` の1つ）
- 保存では「開いた時点 → 画面の中身」の差（足した・変えた・消した）だけを、**保存するときの最新の記録**に重ねる（`foodMerge3`）
- 開いている間に同期で記録が変わったら、同じ重ね方で画面の中身も合わせ直す（`foodRebase`）
- 表示中の日（`state.viewDate`）は同期や日付の切り替わりで動くことがあるので、保存先には使わない（v15.103 からは入力画面＝`state.modal` などを開いている間は動かさないが、開くときに日を覚えるのが確実）
- 一覧の何番目かで記録を覚えない（同期で並びが変わる）。uid や「始まった時刻」などで覚え、使うときに探し直す（例：`state.modeEditRef`）
- 一覧の1件を直すときは、開いたときの一覧ではなく**保存のときの最新の一覧**の、その1件だけを書き換える（例：計測の1回を直す画面・`reschedules` の auto）

## 12. よくある作業の入口

| やりたいこと | 見る場所 |
|---|---|
| 日記に記録項目を足す | `renderToday`（生活記録）、`setDaily`、`DAILY_SAVE_LABELS`（🕘 履歴のラベル） |
| 体調記録の入力を変える | `renderKondo`・`renderScoreModal`・`setLog` |
| 予定の表示を変える | `renderDaySchedule`（日）・`renderWeekCalendar`・`renderMonthCalendar`・`getEventsForDate` |
| 予定の追加・編集画面 | `renderAddEventModal`・`openAddEvent` |
| モード画面にボタンを足す | `renderLifeScreen`（ライフモード）・`renderSelfMode`（ケアのモード）・`renderSleepMode` |
| ウィジェット（ホーム） | `renderWidgetView`・`getWidgetSections` / `widgetOrder` |
| 目標 | `renderGoals` / `renderGoalTree` / `renderGoalTreeModal`・`gt*`・`goalAchieved` |
| ルーティン | `getTodoItems`・`routineItemRow`・`toggleTodoQuick`・`renderRoutinePanel`（設定） |
| 通知・ナッジ | `evalNudges`・`nudgeBanner`・`renderNudgeConfig` |
| 分析の数字 | `ana*`（`anaModel`・`anaRankingCard`・`renderAnalysis`） |
| ⚙設定に項目を足す | `renderSettingsHub`・`collapsibleSetting` |
| 同期・提案 | `sync*`・`prop*`・`renderSyncPanel` |
