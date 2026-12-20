# CODEMAP-INDEX — health.html の関数・区切りの一覧（自動生成）

> **手で直さない。** `node tools/codemap-index.js` で作り直す（v15.142 時点・トップレベルの関数 1280 個）。
> 仕組みの説明は [CODEMAP.md](./CODEMAP.md)。行番号は作った時点のもの。ずれていたら関数名で検索する。
> 説明は、その関数のすぐ上の1行コメント（無ければ空）。

## エフェクト（58行〜）

- 67: `showToast`
- 78: `showConfetti`

## LocalStorage容量チェック・アーカイブ（111行〜）

- 113: `getStorageUsage`
- 125: `checkStorageAndAlert`

### 年ごとの書き出し（保存容量を空ける）（130行〜）

- 134: `yearOfMs` — 書き出したファイルを「📂 データを読込」で選ぶと、その年の分を今のデータに足して戻す（置き換えない＝mergeArchive）。
- 135: `getArchiveYears`
- 144: `archiveYearData`
- 154: `exportArchiveYear` — ① 書き出す（まだ消さない）

### 🗄 ConoHa に置く年（v15.114）（162行〜）

- 168: `getArchYears` — 対象＝体調記録（logs）・日次記録（dailies）・ルーティンの実施（todos）・モードの記録（modeLog）。天気・ケアモードの記録は小さいので端末に残す
- 171: `addArchYear`
- 172: `isArchDs`
- 173: `archModeYear`
- 175: `localLogsDailies` — 端末（localStorage）に書く分：ConoHa に置く年を除く
- 177: `todosForSave`
- 178: `modeLogForSave`
- 180: `archDb` — 端末の大きい保管庫（IndexedDB）
- 181: `archCacheRead`
- 183: `archCacheWrite` — 今メモリにある分を、保管庫の分に足して書く（足すだけ。読み戻す前でも保管庫の分は消えない）
- 196: `archCacheSoon`
- 198: `archInject` — 保管庫の分を、まだメモリに無いものだけ足す（ConoHa から来た新しい分は上書きしない）
- 206: `archCacheLoad` — 起動したら読み戻す（同期の「変更」にはしない＝ConoHa の新しい分を上書きしない）
- 216: `deleteArchivedYear` — ② 保存できたのを確かめてから消す
- 226: `isArchiveFile` — 書き出したファイル（kind:"archive"）を読み込む：その年の分を今のデータに足す。同じ日・同じ時間がすでにあれば今のデータを残す
- 227: `mergeArchive`
- 244: `renderStorageAlertModal`

### AIプロキシ設定（★キー変更はここ1箇所。公開配信のためキーは露出前提。（314行〜）

- 318: `aiHeaders`

### 取り消し（Undo）機構（320行〜）

- 372: `UNDO_FIELDS` — 戻す（元に戻す／最近の保存）で復元する state フィールド。
- 378: `snapshotData`
- 383: `persistAll`
- 390: `saveGoals`

### 🕘 保存の履歴（直前10件・設定画面から1つずつ戻せる）（391行〜）

- 398: `getSaveHist`
- 400: `recordSave` — key が同じ保存が短時間に続いたときは1件にまとめる（連打・微修正で履歴が埋まらないように）
- 417: `touchSnapBaseline`
- 428: `restoreSave` — 押すたびに1つずつさかのぼれる。
- 445: `dailySaveLabel`
- 450: `todoSaveLabel`
- 455: `pushUndo`
- 459: `doUndo`
- 472: `showUndoBar`
- 484: `hideUndoBar`
- 533: `getTodoItems` — 既定の項目（TODO_ITEMS）は「まだ一度も保存していないとき」だけ使う。自分の一覧が常に優先で、全部消しても初期の項目は戻さない
- 536: `saveTodoItems`
- 550: `cloneRoutines`
- 553: `migrateRoutines` — 既存の割り当ては変更せず、他グループに未割り当ての項目だけを新グループへ入れる。
- 565: `migrateRoutineModes` — 未設定の項目は、その項目が属するまとめの既定モードから引き継ぐ（従来の表示と同じになる）。
- 578: `saveRoutines`
- 580: `migrateToothbrush` — 既存ユーザーに「朝歯磨き（着替えの後）」「夜歯磨き（日記の後）」を一度だけ補完する移行。

### シフトパターン（勤務の週間繰り返し）（603行〜）

- 616: `saveShiftColors`
- 618: `getEjacColor` — 射精記録の表示色（変更可能）
- 619: `setEjacColor`
- 621: `getSleepColor` — 睡眠・飲酒の実績表示色（変更可能）
- 622: `setSleepColor`
- 623: `getAlcColor`
- 624: `setAlcColor`
- 626: `mondayStr` — 直近の月曜日(YYYY-MM-DD)
- 631: `defaultShiftPattern` — 既定パターン：2週交代（1週目=平日1直、2週目=平日2直、土日休み）
- 642: `saveShiftPattern`
- 646: `setShiftPatternConfirm` — （OK＝この日の変更を残す／キャンセル＝新しいパターンに合わせる＝その日の変更（時間を含む）を外す。名前・場所・メモは残す）
- 663: `getRecordStart` — （その日に直接入れた予定・実績・記録はそのまま）。state.recordStart="YYYY-MM-DD"｜null（_recordstart）
- 664: `setRecordStart`
- 665: `beforeRecordStart`
- 666: `getPatternShift`
- 681: `getPlanShiftKey` — planShift は "s1"/"s2"/"off" または カスタム時刻オブジェクト {startH,startM,endH,endM}
- 689: `basePlanShiftKey` — カスタム時刻を無視した「本来のシフト種別」（保存済みkey→plain上書き→パターンの順）
- 696: `getPlanShiftBlock` — 予定(左)に描くシフトブロック（キー or カスタム時刻に対応）。休み/なしは null
- 713: `shiftBlockSpan` — 勤務の絶対時間（その日の0時からの分）。「終了は翌日」か、終了が開始以前なら翌日まで（v15.89）
- 715: `currentShiftKey` — 週カレンダー等の表示用（＝予定シフト）
- 717: `setDayShift` — その日の予定シフトを上書き。key=null でパターンに戻す（※実績のworkStartには触れない）
- 724: `changeDayShift` — （OK＝時間はそのままでシフトの種類だけ変える／キャンセル＝新しいシフトの決まった時間。休みにするときは聞かずに時間を外す）

### パターン予定（睡眠など・毎週の計画ブロック。予定＝左列に表示）（734行〜）

- 735: `defaultPlanPatterns`
- 738: `savePlanPatterns`
- 784: `fe`

## ユーティリティ（788行〜）

- 790: `todayStr`
- 794: `scoreColor`
- 796: `textOn` — 背景色に対して読みやすい文字色（明るい背景→濃色 / 暗い背景→白）を返す
- 798: `mixHex` — 2色を重み t（=aの割合 0〜1）で混ぜて #rrggbb を返す
- 806: `outlineDarkText`
- 839: `tintSurfaces`
- 854: `scoreLabel`
- 856: `pressureLevel`
- 863: `wEmoji`
- 869: `wLabel`
- 903: `fetchWeatherAPI` — Open-Meteo 天気取得
- 925: `genForecast`

## アルコール計算（928行〜）

- 930: `pureAlcohol`
- 931: `resolveDT`
- 933: `calcBAC`
- 961: `bacWeightKg` — ユーザーの体重・性別を用いたBAC（未設定は 60kg・男性）
- 962: `bacSexV`
- 963: `userBAC`
- 964: `saveBacProfile`
- 965: `bacLevel`

## 状態管理（974行〜）

- 1060: `loadStorage`
- 1238: `migrateOldSchedule` — 旧「予定」タブ（v8.3）のデータを新モデルへ移行

### 保存の共通ヘルパー（失敗を検知してユーザーに通知）（1269行〜）

- 1274: `safeSet`
- 1298: `flushStorage`
- 1304: `saveStorage`
- 1312: `getDaily`
- 1315: `setDaily`
- 1322: `getLog`
- 1325: `setLog`

## HTML生成ヘルパー（1337行〜）

- 1339: `h`
- 1360: `div`
- 1361: `btn`
- 1362: `span`
- 1363: `txt`
- 1365: `clockField` — 時刻入力（時計タイプ <input type=time>）。h:m を表示し、変更時 onSet(H,M) を呼ぶ。
- 1374: `workEndAbsH` — 実際の勤務の退勤（その日の0時からの時間・h）。「退勤は翌日」か、退勤が出勤以前なら翌日（＋24h）（v15.91）
- 1375: `workTimeField`

## BACグラフ（Canvas）（1384行〜）

- 1387: `bacGraphCard` — 📊 血中アルコール推移のカード（アルコールタブと🍶飲みモードで共通）。opts.noCfg＝体重・性別の設定を出さない
- 1480: `renderBACChart`

## 画面描画（1644行〜）

- 1650: `innerScrollViewKey` — 箱は「content からの位置（子の番号の並び）」で見分ける。別の画面に移ったときは戻さない（一番上から）
- 1651: `keepInnerScroll`
- 1668: `followActiveDay` — 自分で別の日を開いているときは動かさない
- 1676: `overlayChecks` — #root の外に出す全画面のお知らせの見回り（描画の最後。モードの全画面のときも・v15.122）
- 1681: `render`
- 1840: `updateHeaderDynamic`

### ヘッダー（1876行〜）

- 1878: `headerModeStrip` — ヘッダーの「今のモード」帯（日付の上に常時表示）。タップでそのモードの画面、🔀で切替画面。
- 1913: `renderHeader`
- 2025: `prevDate`
- 2032: `nextDate`

### ウィジェットの表示項目（ユーザーが表示/非表示を選べる）（2040行〜）

- 2066: `getWidgetSections`
- 2067: `wSecOn`
- 2068: `saveWidgetSections`
- 2070: `widgetOrder` — 表示順（保存済みの順＋未登録の新項目は末尾）
- 2077: `saveWidgetOrder`
- 2078: `moveWidgetSection`
- 2079: `widgetSectionLabel`

## 就寝リズム（就寝ドリフト対策）（2081行〜）

- 2084: `getSleepGoal`
- 2085: `saveSleepGoal`
- 2086: `sleepTol`
- 2087: `cdLeadMin`
- 2088: `windLeadCommon`
- 2090: `windLeadForShift` — v15.107：直ごとの寝支度リード（sleepGoal.windLeadByShift={s1,s2,off,off2}・無い直は共通）
- 2091: `windLeadMin`
- 2093: `sleepGoalByShift` — 睡眠目標が直別か（byShift または 連動先の睡眠パターンがbyShift）
- 2095: `bedTimeForShiftKey` — 各直の就寝時刻 {H,M}（連動パターン→byShift設定→共通の順）
- 2100: `bedTimeCommon`
- 2102: `syncWindPattern` — 寝支度パターンの時刻を「就寝目標−リード」へ自動同期（直別なら各直で）
- 2116: `sleepNightDay` — 就寝の「夜」を所有する日：午前中（0〜11時）はまだ前夜の続きなので前日を指す
- 2117: `windTargetNightMin`
- 2118: `windCountdownMin`
- 2119: `toNightMin`
- 2120: `bedFloatToNightMin`
- 2121: `fmtHM`
- 2123: `sleepTargetForDate` — その日の就寝/起床目標（直別が有効ならその日のシフトで、無ければ共通）
- 2129: `bedTargetNightMin`
- 2131: `recentBedNights` — 直近days夜の実就寝（夜基準分＋その夜の目標とのズレdev）。昨夜(=昨日のbedTime)から過去へ
- 2133: `bedDrift` — ドリフト（目標より遅い方向のズレdevが増えている＝diffが正）
- 2139: `bedStreak` — 目標±許容内に寝た連続夜数（その夜の目標で判定）
- 2141: `bedCountdownMin` — 今夜の就寝までの分（負=超過）。今日のシフトの目標で
- 2142: `windDownAt`
- 2146: `startWindDown` — 新しく記録したときだけ true を返す。
- 2155: `saveWindDownTime` — 0〜11時の指定は「その夜の翌日」＝日付をまたいだ深夜として扱う。
- 2167: `openWindEdit` — 🛏 寝支度の時刻を編集するUIを開く（いまの記録値を初期値にする）
- 2171: `goToSleepSettings`
- 2173: `sleepRhythmSettingsCard` — 就寝リズムの設定カード（設定画面に配置）。目標の入力フォーム
- 2256: `sleepRhythmCard` — 就寝リズムカード（full=生活記録：推移まで／compact=ウィジェット）※設定は設定画面
- 2382: `backupDaysAgo` — 最終バックアップからの経過日数（未実施は null）

## 🌙 睡眠前モード（寝支度を始めると全画面で起動する専用画面）（2389行〜）

- 2394: `routineGroupItems` — 指定グループ（例 "night" / "morning"）に割り当てたルーティン項目を、ルーティンと同じ並び順で返す
- 2401: `itemModes` — 表示するモードは複数選べる（modes:[…]）。mode は先頭のモード（旧版との互換のため一緒に持つ）
- 2402: `setItemModes`
- 2403: `routineItemsForMode`
- 2409: `routineModeSections` — 未所属の項目は最後に「その他」としてまとめる。 -> [{key,title,color,items}]
- 2422: `windDownChecklistItems`
- 2424: `toggleTodoQuick` — 汎用の「完了/未完了」トグル（チェック式・タイマー式の両対応。睡眠前モード用の簡易版）
- 2442: `sleepModeTick` — 時計を1分ごとに更新（睡眠前モード起動中のみ）
- 2447: `exitSleepMode`
- 2449: `sleepModeEntryCard` — 睡眠前モードの入口カード（寝支度中〜就寝記録まで表示）
- 2462: `renderSleepMode`

## 🧭 セルフモード（気分・状態の切り替え支援）— 睡眠前モードの汎用版（2596行〜）

## 🕒 ライフモード（常に1つの生活モードに属し、時間を記録する）（2609行〜）

- 2640: `isCareMode` — ケアモード（時間は計測するが「いつもの生活」ではないモード）かどうか
- 2641: `getLifeModes`
- 2647: `migrateModeOrder`
- 2659: `migrateSeikatsuMode`
- 2687: `saveLifeModes`
- 2688: `lifeModeDef`
- 2690: `migrateLifeModes` — 既存の保存済みモード一覧に、新しい既定モード（朝/飲み/睡眠前など）を不足分だけ補完
- 2692: `getModeLog`
- 2696: `saveModeLog`
- 2697: `currentModeSession`
- 2698: `currentLifeModeKey`
- 2701: `dayCutoffH` — 就寝を記録し忘れた場合の安全弁として、フォールバック時刻（既定12:00＝正午）以降は当日にする。
- 2704: `activeDay` — 起床を記録しないままでも、dayCutoffH（既定12時）を過ぎたら当日にする
- 2711: `nightDayOf` — その時刻の「夜」の日（就寝・中途覚醒を持つ日）と「朝」の日（起床を持つ日）。正午より前は前の晩の続き
- 2712: `wakeDayOf`

### 🔊 Alexa連携（2713行〜）

### 名前付きトリガー（2723行〜）

- 2725: `getAlexaTriggers` — 「照明を落とす」のように名前を付けて1つ作っておき、モード・予定・就寝目標などから選ぶ。
- 2726: `getAlexaModes`
- 2727: `getAlexaSleep`
- 2728: `alexaTrigger`
- 2729: `alexaTriggerReady`
- 2730: `newAlexaTriggerId`
- 2731: `addAlexaTrigger`
- 2732: `setAlexaTrigger`
- 2733: `removeAlexaTrigger`
- 2739: `saveAlexa`
- 2744: `migrateAlexaHooks` — 旧い形（モードごとにURLを直接持っていた）を、名前付きトリガーへ移す
- 2760: `alexaRelayUrl`
- 2761: `alexaUsingRelay`
- 2763: `alexaCall` — 叩く。done({ok,msg,body,status,blind}) で結果を返す（そのまま叩くときは blind=true＝結果が分からない）
- 2786: `alexaFireMode` — モードに入ったとき。起動直後の自動復帰では鳴らさない（開くたびに鳴ってしまうため）
- 2796: `switchLifeMode`
- 2805: `noteWakeOnLeaveSleep` — 夜中に🏠生活などへ一時的に移っただけ（トイレ等）では起床にしない（そのあと睡眠へ戻ることがあるため）
- 2815: `recordSleepAwakening` — 夜中に目が覚めて落ち込み・さみしいモードを使った時間は、眠れていない時間だから。
- 2874: `awakeDayOf` — 中途覚醒は「その夜の日」（就寝と同じ日）に持つ（v15.34。以前は目が覚めた朝の日）
- 2877: `noteAwakeOnCareEnter` — 手で先に押してあればそちらを使う。睡眠へ戻ると上で締め、朝などへ出たら起床なので消す。
- 2891: `getModeGoals` — モード別の「1日の目標時間（分）」。0/未設定なら目標なし
- 2892: `saveModeGoals`
- 2895: `modeGoalOf` — 古い形（数値ひとつ＝これ以上）もそのまま読めるようにしておく。
- 2901: `modeGoalMin`
- 2902: `modeGoalMax`
- 2903: `setModeGoal`
- 2910: `modeGoalStatus` — 目標に対していまどうか。以上／以下のどちらを外しているかまで返す
- 2916: `modeGoalLabel`
- 2922: `nonCareModes` — 既定モードにできるのは「いつもの生活」側のモードだけ（ケアは除く）
- 2923: `getDefaultMode`
- 2927: `modeUsesTags`
- 2928: `getModeTags`
- 2933: `saveModeTags`
- 2934: `currentModeTag`
- 2937: `setCurrentModeTag` — そこまでの時間を前のタグのまま残すため、セッションをその場で区切って新しく始める。
- 2945: `modeTagTotalsForDay`
- 2951: `modeTagTotalsForRange`
- 2952: `setDefaultMode`
- 2953: `ensureActiveMode`
- 2955: `gohomeComplete` — 帰宅ルーティン（gohomeグループ）が全て完了しているか。項目が無ければ完了扱い
- 2956: `endLifeMode`

### 🕒 モードの時間を直す（2957行〜）

- 2964: `modeSessionBounds` — その境目を動かせる範囲と、一緒に動く隣のセッションを返す
- 2982: `setModeSessionTime` — 実際に動かす。範囲外なら理由を返して何も変えない

### 🛏 寝支度スタート ↔ 🌙睡眠前モードの開始 を同じ時刻に保つ（2990行〜）

- 2995: `nightDayOfTs` — その時刻が「どの夜のもの」か。正午より前は前日の夜（深夜＝その夜の続き）
- 2997: `sleepprepSessionForNight` — その夜の睡眠前モードのセッション（いちばん新しいもの）
- 3003: `syncWindDownFromMode` — モードの開始を直した → 寝支度スタートも同じ時刻にする
- 3013: `syncModeFromWindDown` — 前後のモードとぶつかって動かせなかったときは、その理由を返す（記録自体は残す）
- 3030: `insertModeSession` — 終わりが「いま」に届くときは、その挿入が進行中のモードになる。
- 3064: `mergeAdjacentModes` — 隣が同じモードになったらつなげ、1秒未満の切れ端は捨てる（無駄な切り替えを残さない）
- 3081: `deleteModeSession` — 消したのが進行中なら、前のモードが進行中に戻る。

### 🕒 モードの記録の点検（3094行〜）

- 3103: `modeFixDefault`
- 3105: `modeOverDays` — 1日の合計が24時間を超えている日
- 3114: `modeLogProblems`
- 3140: `applyModeLogFixes` — 選んだ直し方を当てる。choices={問題id:選択肢}（省略は既定）。返り値＝直した件数
- 3176: `zeroModeSessions` — 1分未満で終わっている記録（一覧で「0分」に見えるもの）をまとめて消す
- 3177: `cleanupZeroModes`
- 3196: `resolveModeTime` — 0時をまたぐモード（睡眠など）でも「前日にする」のような操作が要らない。
- 3209: `nextModeAfter` — このモードを終えたら次に入るモード（ボタンに行き先を出すために使う）
- 3219: `nextModeLabel`
- 3221: `prevNonCareSession` — 進行中セッションより前にいた「ケアでない」モード（ケアを終えたら元いた生活へ戻すために使う）
- 3227: `finishLifeMode` — モードを終了する。次モードが決まっていればそこへ自動で切り替える（決まっていなければ既定モードへ戻る）
- 3241: `isPeek` — 時間は記録されず、モードを終える/切り替える操作はプレビュー中は出さない。
- 3242: `closePeek`
- 3248: `peekDisabled`
- 3258: `careQuickRow` — ケアを終えると直前のモードへ自動で戻るので、押しても居場所は失われない。
- 3277: `peekBanner`
- 3291: `openLifeMode`

### 自動切替（勤務シフト起点。手動切替は次の境界まで優先）（3311行〜）

- 3312: `autoModeKey`
- 3319: `saveAutoState`
- 3321: `autoModeTick` — 実行：勤務境界をまたいだら自動でモードを切替。true を返したら再描画が必要

## 🔔 セルフスイッチ・ナッジ（今の状態に合わせて切り替えを提案）（3341行〜）

- 3344: `getWakeGoal`
- 3345: `saveWakeGoal`
- 3346: `wakeGoalMinsFor`
- 3347: `moodCheckMin`

### 🔔 通知（切り替え提案）の項目と設定（3348行〜）

- 3372: `nudgeDef`
- 3374: `fmtMinLabel` — 分 → 「90分」「3時間」「1時間30分」
- 3375: `getNudgeRules`
- 3380: `nudgeOn`
- 3382: `nudgeNum` — その項目の時間設定（分）。未設定なら既定値
- 3387: `setNudgeNum`
- 3394: `setNudgeOn`
- 3396: `sleepNudgeLead` — 就寝の提案を出し始める「目標の何分前から」。未設定なら就寝リズムのカウントダウンに合わせる
- 3398: `quietHours` — 端末通知を鳴らさない時間帯（バナーは出る）。from==to なら無効
- 3399: `inQuietHours`
- 3404: `notifyRepeatMin`
- 3405: `nudgeCfgPayload`
- 3406: `applyNudgeCfg`
- 3407: `saveNudgeCfg`
- 3409: `canNotify` — 端末通知（ローカル通知）。サーバなしのためアプリ起動中/バックグラウンド中のみベストエフォート
- 3410: `requestNotify`
- 3414: `fireNudgeNotification`
- 3423: `nudgeNotifyTick` — 「通知を出さない時間帯」の間は鳴らさない（アプリ内のバナーは今までどおり出る）
- 3435: `getNudgeState` — 当日・トリガー別の snooze/dismiss/answered 状態
- 3436: `saveNudges`
- 3437: `nudgeR`
- 3438: `nudgeActive`
- 3439: `snoozeNudge`
- 3440: `dismissNudge`
- 3443: `mealKeyFromTitle`
- 3449: `mealRoutineDone`
- 3451: `scheduledMealsForDay` — その日の予定から食事の予定時刻を集める（同じ食事は最も早い予定を採用）。{key,startMin,label}[]
- 3459: `currentMealDue` — 予定時刻を過ぎて未記録の食事があれば返す（予定時刻〜+2時間の間だけ提案）
- 3466: `evalNudges` — 全ルールを評価して最優先の1件を返す（なければ null）
- 3493: `afterMoodRecorded` — （絵文字5択だった頃と同じしきい値。1〜10 のうち 4以下＝落ち込み、10＝たかぶり）
- 3499: `nudgeBanner`
- 3530: `modeTotalsForDay`
- 3532: `modeTotalsForRange` — 複数日のモード別時間を合算（キー→ミリ秒）
- 3536: `modeSessionsForRange` — 合計は modeTotalsForRange と一致する。
- 3551: `modeSegmentsForDay` — その日(0〜24時)を、選択していたモードで切り出したセグメント。予定タブの色帯と日別集計で共用。
- 3562: `routineItemSec` — ルーティン項目の当日の計測秒（タイマー式：セッション/開始終了の合計。実行中は現在まで加算）
- 3565: `openRoutineTimeEdit` — モード画面からルーティンの記録時刻を直す（タスクタブと同じ画面を開く。vd はモード画面の日＝state.rtEditVd）
- 3576: `rtTimeChip` — 「7:30 ✏️」のような小さい時刻ボタン（押すと時刻を直す画面）
- 3578: `routineItemRow`
- 3646: `lifeTick`
- 3648: `renderModeSwitcher` — フルスクリーン：モード切替画面（生活モード＋ケアモード＋編集）
- 3695: `renderModeEditor`
- 3750: `notifyNumField` — ①全体のON/OFF ②端末通知 ③通知を出さない時間帯・再通知の間隔 ④項目ごとのON/OFFと時刻・分
- 3758: `nudgeRuleCard` — 1項目ぶんのカード（ON/OFF＋その項目の時間設定）
- 3811: `renderNotifyPanel`
- 3819: `renderNudgeConfig`
- 3875: `addWaterGlass` — 💧 水を1杯（0.2L）足す。モード画面のボタンはどれもこれを使う
- 3879: `waterLogOf` — 合計（daily.water・L）は今まで通り持つ（日記・栄養・分析はそのまま）。明細の無い今までの分は「合計−明細の合計」として扱う
- 3880: `waterNowMin`
- 3881: `waterEffT`
- 3882: `waterTotMl`
- 3883: `waterSetTot`
- 3884: `waterAdd`
- 3888: `waterRemove`
- 3890: `waterMinus` — −：いちばん新しい「その場で押した」記録から減らす（明細が無ければ合計だけ減らす）
- 3896: `waterSetTime` — 飲んだ時刻を直す（v15.140）：その時刻の1件にする（あとで入れた分の時間帯も、直した時刻にそろえる）
- 3897: `waterFmtT`
- 3898: `waterL`
- 3900: `waterSummaryText` — 見出しに出す一言：最後に押した時刻・今日の回数・あとで入れた分
- 3904: `addWaterL`
- 3907: `waterWorkSpan` — 仕事の時間帯（その日の0時からの分）：勤務の実績があればそれ、無ければ予定の勤務
- 3911: `waterPrepOf` — 残りを入れると「飲んだ量＝準備した量−残り」を、あとで入れた分（back・prepUid つき）として明細に残す（入れ直すと、その1件を直す）
- 3912: `waterPrepAdd`
- 3913: `waterPrepRemove`
- 3915: `waterPrepDrank` — v15.141：残りは保存せず「準備した量 − つながる明細（prepUid）の合計」で出す。飲むたび・残りを入れるたびに1件ずつ明細に残す（上書きしない）
- 3916: `waterPrepRest`
- 3917: `waterTagPrep`
- 3919: `waterPrepDrink` — その場で準備した水から飲んだ（100ml）
- 3922: `waterPrepSetRest` — 残りを入れる：前の残りとの差を、今回飲んだ分として1件足す（減っていなければ、新しい分から減らす）
- 3931: `waterPrepText`
- 3933: `waterPrepRows` — 普通の飲水画面（モード画面・日記）に出す：準備した水ごとに残りと「🧴 100ml 飲んだ」
- 3945: `waterNavRow` — 3つのボタン：🕘 あとで ／ 🧴 準備した水 ／ 📋 明細
- 3949: `openWaterModal`
- 3950: `renderWaterModal`
- 4045: `waterWorkAskCard` — 仕事のあとの声かけ：仕事が終わってから6時間以内で、仕事中の水をまだ入れていなければ、ウィジェットに出す
- 4062: `appendModeWater` — 💧 飲水量（v15.110）：どのモード画面にも同じ行を出す（保存先は日記の飲水量 daily.water と同じ）
- 4077: `openAddDrink` — 🍺 飲み物の追加画面を開く（アルコールタブと同じ）。nextDay＝翌日扱いで記録する（深夜0時すぎの基準日ずれ）
- 4082: `openFoodFor` — ・品目名の一覧（foods）に無くても、食事ごとの記録（foodLog）にある品目は選んだ状態にする
- 4089: `openFoodRecord`
- 4091: `foodMerge3` — 自分の変更（開いた時点 base → 画面の draft・sel）を、いまの記録 cur に重ねる。返す {log, foods}
- 4105: `foodRebase` — 記録画面を開いている間に同期などで記録が変わったら、画面の中身を最新に合わせ直す（自分の変更は残す）

### 🧘 瞑想タイマー（🛋休息モード）（4113行〜）

- 4121: `timerVibrate`
- 4122: `medChime`
- 4129: `medStart`
- 4137: `medStop`
- 4138: `medFinish`
- 4144: `medEnsureTick`
- 4154: `openEditDrink` — 飲み物の記録を編集画面で開く（アルコールタブ・🍶飲み/🍻外飲モードの一覧で共通・v15.131）
- 4155: `drinkRecordList`
- 4174: `meditationTimerCard`
- 4195: `lifeActionBtn`
- 4197: `lifeRoutineChecklist` — 指定した項目リストを1枚のチェックリストカードとして描画（見出し・達成数・合計時間つき）
- 4212: `ctShowModes` — v15.108：「表示するモード」（ct.showModes）を選んだものは、そのモードに出す（選んでいなければ既定モード）
- 4213: `ctInMode`
- 4214: `customTodosForMode`
- 4235: `modeCustomTodoRow` — 定期ルーティンの1行（チェック式＝✓トグル／時間計測式＝▶開始・⏹停止）。予定タブにあったものと同じ操作。
- 4295: `appendModeRoutines` — そのモードに割り当てられたルーティンを、まとめごとのカードにして inner に追加する
- 4309: `appendModeCustomTodos` — 🔁 定期ルーティン（このモードに割り当てた分）をカードにして追加
- 4320: `modeTagPicker` — 🏷 モードのタグを選ぶカード（交流モードなど）。その場で追加・改名・削除もできる。
- 4358: `renderLifeScreen` — 背景のグラデーションは上が半透明なので、下に #0b1120 を敷いて後ろのアプリ画面が透けないようにする
- 4504: `getSelfChecksCfg`
- 4509: `saveSelfChecksCfg`
- 4511: `selfChecklistCard` — モードのチェックリスト（表示＋その場編集）。チェック状態は state.selfChecks に添字で保持（モード起動ごとにリセット）
- 4548: `getSelfModeLog`
- 4549: `saveSelfModeLog`
- 4551: `enterSelfMode` — resume=true（既に進行中のモードを開き直した）のときは、経過時間・チェック・待ちタイマー・メモ・気分を引き継ぐ
- 4564: `selfModeStartAt` — 開き直しやアプリ再起動でもリセットされないようモードセッションの開始時刻を使う。
- 4570: `exitSelfMode` — opts.keepMode＝モードの時間は終わらせない（このあと自分で次のモードを選ぶとき。選んだ時点で朝の時間が終わる）
- 4597: `leaveSelfScreen` — ヘッダーの現在モードバーからいつでも戻ってこられる。
- 4601: `selfModeTick`
- 4605: `breathingGuide`
- 4616: `selfCondHour` — 記録先は基準日(activeDay)の「現在の時刻」。
- 4620: `selfCondDay` — 「前日の同じ時刻」（＝24時間前）に入ってしまうため、ここでは必ず実際の日付を使う。

### 💓 脈拍（任意）：数字を入れるか、15秒のタイマーで測る（4621行〜）

- 4626: `pulsePhaseAt`
- 4627: `pulseStart`
- 4628: `pulseStop`
- 4629: `pulseEnsureTick`
- 4641: `pulseValid`
- 4643: `tempValid` — 🌡 体温（任意・v15.117）：34.0〜42.0℃、0.1刻み。体調記録（logs[].temp）に保存。脈拍と同じく時間ごとの記録画面とモード画面の体調カードの両方に出す
- 4644: `tempField`
- 4660: `pulseField` — cur＝いまの値（回/分 or null）、onSet(v)＝値を入れる、key＝どの入力欄か、pal＝色
- 4713: `selfCondRecorded` — その時間に体調の記録があるか（体調記録タブで入れた分も含む）
- 4719: `selfCondBuf` — 入力中の下書き（日付＋時刻が変わったら既存の記録から作り直す）
- 4734: `appendModeCondition` — どのモード画面でも同じ体調記録カードを出す。その時間に記録があれば1行の記録済み表示にする。
- 4740: `selfCondDoneRow` — 記録済みの時間は入力欄を出さず、1行の記録済み表示（✏️で修正できる）
- 4761: `selfConditionCard`
- 4836: `selfActionBtn`
- 4838: `ejacRows` — 💧 射精の記録：一覧の取得と、記録/編集モーダルの起動・削除。生活記録とエロモードで共用。
- 4844: `openEjacModal` — 0時を過ぎていると今の時刻は基準日の「翌日」にあたるので ON にして渡す（飲み物の追加と同じ扱い）。
- 4853: `deleteEjac`
- 4862: `ejacSectionForMode` — 🔥エロモード内の「射精の記録」セクション（記録画面を開く／一覧／編集・削除）
- 4890: `renderSelfMode`
- 5059: `bigExitBtn` — opts.pick＝記録して終えたら、決まったモードへは移らず「モードを選ぶ」画面を開く（☀️朝モード）

### ウィジェット（今日の予定＋ルーティンをまとめて素早く確認・チェック）（5066行〜）

### 🌙 前日から続いている計測（v15.109）（5068行〜）

- 5071: `todoTimerOpen` — その日の分をまだ始めていない（除外もしていない）ときだけ、前日の「計測中」を引き継いで見せる。
- 5072: `todoTimerDay`
- 5080: `todoOpenStart`
- 5081: `stopTodoTimerOn`
- 5084: `ctTimerDay`
- 5092: `ctTimerRec` — 表示用の記録（前日から続いていれば前日の記録の写し＋_carryFrom）

### ⏱ 計測中のルーティン・定期ルーティン（v15.108）（5093行〜）

- 5095: `runningTimers` — 今日と前2日のうち、計測中のもの（ルーティンのタイマー式・定期ルーティンの時間計測式）。日をまたいで続いているものも拾う
- 5109: `stopRunningTimer`
- 5114: `runningTimersCard`
- 5130: `renderWidgetView`
- 5517: `exitWidget`

### 今日タブ（5519行〜）

- 5520: `renderToday`

### 🌙 中途覚醒を睡眠と同じ「時刻の欄＋今」で記録する（5532行〜）

- 5536: `newAwakeUid` — 同じ日の中で重ならない uid（同じミリ秒に自動と手入力が重なっても取り違えないように）
- 5537: `openAwake`
- 5538: `awakeSpanMins`
- 5539: `setAwakeStart`
- 5545: `setAwakeEnd`
- 5554: `awakeRange` — 夜の通し分（その朝の前日 0:00 起点。12時より前は朝の側）。中途覚醒の重なりを調べるのに使う
- 5555: `awakeFromRange`
- 5560: `mergeAwakeInto` — まとめた記録は先にあった方の uid を引き継ぎ、ケアから入った印（modeLabel）はどれかに付いていれば残す。

### 💤 昼寝も中途覚醒と同じ「時刻の欄＋今」（v15.105）：寝た時刻だけ入れると「記録中」（open:true・mins:0）、起きた時…（5571行〜）

- 5572: `openNap`
- 5573: `setNapStart`
- 5578: `setNapEnd`
- 5584: `cancelOpenNap`
- 5585: `cancelOpenAwake`
- 5586: `awakeTimeRow`
- 5607: `buildSleepSections` — 睡眠関係のセクション（睡眠・就寝リズム・中途覚醒・昼寝）。生活記録から【睡眠】サブタブへ分離

### 🛏 夜ごとの睡眠（分析→睡眠の履歴で使う）（5757行〜）

- 5762: `sleepLogNight`
- 5784: `sleepLogNights` — 直近n夜（今夜から過去へ）。今夜はまだ就寝前のことがあるので、記録があるときだけ含める
- 5790: `sleepLogSummary` — 平均などのまとめ（記録のある夜だけで計算）
- 5804: `sleepLogBand` — 1夜ぶんの帯（18:00〜翌12:00）。就寝→起床を塗り、中途覚醒は抜き、寝支度と就寝目標の印を出す
- 5830: `sleepNightJumpDS` — 行をタップしたときの行き先もその朝に合わせる。まだ朝が来ていない夜（今夜）は就寝日のまま。
- 5832: `sleepNightRow` — 夜ごとの1行（分析→睡眠の履歴）
- 5868: `sleepLogLegend`
- 5872: `goToSleepHistory`
- 5873: `renderSleepPanel`
- 5889: `renderDailyPanel`
- 6097: `renderSummaryCard`

### 目標タブ（6127行〜）

- 6129: `getGoalKey`
- 6148: `goalPeriodLabel`
- 6167: `saveGoalTree` — 目標ツリー（年間目標→下位目標へ掘り下げる階層構造）
- 6168: `gtNewId`
- 6170: `gtFind` — 再帰探索：id のノードと親配列を返す
- 6180: `gtCollectByPeriod`
- 6188: `dailyGoalStart` — 一日目標の複数日対応：dailyEnd があれば periodKey の日付〜dailyEnd の各日に表示。完了は日ごと(dailyDone)。
- 6189: `isRangeDaily`
- 6190: `gtDailyActive`
- 6191: `gtCollectDaily`
- 6194: `gtCollectPeriodlessActive` — 予定タブ・今日ヴィジェットに「今やるべき具体目標」として表示するため。{node, anc}（ancは連動元の期間目標）。
- 6205: `dailyGoalDone`
- 6206: `setDailyGoalDone`
- 6208: `setGoalDone` — 目標の達成状態を切替。達成時は達成時刻(doneAt)を記録し、予定の「実績」に達成マーカーとして表示できるようにする。
- 6212: `openGoalAsEvent` — fromGoal等の紐付けは一切しないため、予定を実績化しても目標は達成にならず、目標を達成しても予定は消化されない。
- 6230: `goalEvents` — 🎯 その目標から作った予定（単発＋繰り返し）。予定側の goalId で結びつく

### 🎯目標の期間 ↔ その目標から作った予定の日付 を連動させる（6239行〜）

- 6243: `daysBetweenDS`
- 6245: `shiftLinkedEvent` — 予定1件を delta 日ずらす（単発はscheduleの中で移動、繰り返しは開始日をずらす）
- 6263: `syncGoalFromEvent` — 日次＝その日に、週間〜年間＝その日を含む期間に。変えたときは新しい期間のラベルを返す
- 6282: `syncEventsFromGoal` — ② 目標の期間が変わった → その目標から作った予定も同じ日数だけずらす。動かした件数を返す
- 6298: `goalEventTimeLabel` — 予定1件の時間ラベル（終日／繰り返しも扱う）
- 6305: `goToGoalEvent` — その予定を予定タブで開く（日ビュー・その日付へ）
- 6310: `dailyRangeLabel`
- 6312: `goalScheduleTargetDate` — 目標を予定化する際の初期日付：期間目標はその期間内なら今日、未来の期間なら開始日
- 6323: `goalScheduleBtn` — 📅 予定に追加。すでにこの目標から予定を作ってあれば、ボタンではなく**その予定の日付**を出す（タップでその日へ）

### 🎯 目標の達成判定（アプリ内でここ1本に統一する）（6337行〜）

- 6346: `goalRule` — （やっていない日を「やった」ことにしないため）。
- 6355: `goalAchieved`
- 6366: `goalGauge` — 進捗ゲージ（直下の子で数える）。子が無ければ null
- 6378: `migrateGoalRules` — ルール自体は「自分で判定」に寄せる（勝手に未達成へ戻さない）。
- 6393: `goalIsRollup` — ゲージで表す目標か（子があり、かつ自分で判定するのでないもの）＝週次などの積み上げ型
- 6395: `goalRuleChooser` — 達成ルールの選択UI（下位目標を作るときと、目標の編集画面の両方で同じものを使う）
- 6412: `goalPeriodRange` — periodKey → 日付範囲 {start,end}
- 6423: `countLinkedRoutineDone` — 連結した習慣（ルーティン/定期ルーティン）の期間内の実施回数
- 6439: `linkedRoutineNames` — 連結習慣の名前一覧
- 6443: `buildGoalCoachContext` — AIコーチ用：目標ツリーを階層・期間・進捗・連結習慣つきで文字列化
- 6460: `gtCollectByPeriodCarry` — same-type の periodKey は同一プレフィックスなので文字列比較で前後判定できる。
- 6474: `pkParse` — periodKey（例 quarterly_2026-Q1）の解析・表示・生成
- 6483: `pkLabel`
- 6492: `pkShort`
- 6502: `pkDefault` — 期間タイプ選択時の既定 periodKey（親の年に合わせ、閲覧中の日付を基準に）
- 6516: `migrateGoalsToTree` — 旧・期間別の自由記入目標(state.goals)を目標ツリーへ一度だけ移行する
- 6535: `gtAddChild`
- 6541: `gtUpdate`
- 6542: `gtDelete`
- 6545: `goalSortDate` — 下位目標の並び替え用の日付キー（期間の開始日。期間なしは末尾）
- 6547: `sortedGoalChildren` — 子目標を日付順に並べる（同日は元の順序を維持＝安定ソート）
- 6548: `renderGoalTreeNode`
- 6606: `renderGoalTreeModal`
- 6845: `renderGoalTree`
- 6880: `renderGoals`
- 6989: `renderGoalPeriodModal` — 期間別カードのヘッダーをタップ → その期間の目標一覧（編集・追加）

### 目標履歴モーダル（7064行〜）

- 7065: `renderGoalHistory`

### 目標履歴編集モーダル（7138行〜）

- 7139: `renderGoalEditModal`
- 7202: `renderKondo`
- 7355: `renderCravingGraph` — 飲酒欲求（時間別）グラフ。閲覧のみ（入力は体調記録の各時間から）。アルコールタブに表示。
- 7382: `doFetchWeather`

### スコア記録モーダル（7435行〜）

- 7436: `openScoreModal`
- 7444: `renderScoreModal`

### 🍽 食べたものの一覧（自分で編集できる）（7522行〜）

- 7525: `defaultFoodCats` — 記録（daily.foods）は品目の「名前」の配列なので、一覧から消しても過去の記録はそのまま残る。
- 7527: `getFoodCats` — 既定の一覧は「まだ一度も保存していないとき」だけ使う。自分で変えた一覧が常に優先で、空にしても初期の内容は戻さない
- 7528: `saveFoodCats`
- 7529: `foodCatOf`
- 7530: `foodDaysWith`
- 7532: `addFoodItem` — 追加：空・同名（どのカテゴリでも）は受け付けない。戻り値はエラー文（""＝成功）
- 7539: `renameFoodItem` — 名前を変える。past=true なら過去の記録の名前も変える（同じ食べ物として続けて数えるため）
- 7556: `removeFoodItem`
- 7560: `setFoodEmoji`
- 7565: `moveFoodItem`
- 7569: `addFoodCat`
- 7574: `setFoodCat`
- 7575: `removeFoodCat`
- 7576: `moveFoodCat`

### 食材選択モーダル（7581行〜）

- 7582: `foodInput`
- 7588: `foodMiniBtn`
- 7594: `foodAddRow` — 編集モードの品目の追加欄

## 🍽 水分・栄養の「今の目安」（v15.44）（7607行〜）

- 7694: `foodRefKey`
- 7696: `foodNutriRefOf`
- 7708: `getFoodNutri`
- 7709: `saveFoodNutri`
- 7711: `foodNutriOf` — 1人前の値（自分で入れた値 → 最初からの目安 → 食品成分表の目安（名前で探す）→ なし＝未設定）
- 7712: `setFoodNutri`
- 7714: `nutriBody` — 体重（体組成の最新 → 飲酒の設定の体重 → 60kg）と基礎代謝
- 7717: `nutriTrainHours` — その日のトレーニングの時間（🏋️トレーニングモードの時間）
- 7719: `getNutriGoal` — 1日の目標を自分で決めた項目（state.nutriGoal＝{w,p,f,c,fib}。入れていない項目は体重からの自動）
- 7720: `saveNutriGoal`
- 7721: `setNutriGoal`
- 7722: `nutriAutoTargets`
- 7730: `nutriPctOf`
- 7731: `nutriTargets`
- 7743: `setNutriGoalPct`
- 7744: `setNutriGoalKcal`
- 7745: `setNutriGoalMode`
- 7748: `nutriIntake` — log を渡すと保存前の下書き（食べたものの記録画面）で数える
- 7763: `drinkCarbG`
- 7766: `nutriNowMin` — その日の「0時からの分」（0時を過ぎた夜は1440以上）
- 7768: `nutriDayFrame` — 起床・就寝目標（分）と食事の時刻
- 7778: `nutriPace` — 今の目安：水分（ml）と栄養（1日の何割か＋次の食事）
- 7788: `foodNotesOf` — 品目に付けたメモ（その日の foodLog の note。食事ごとに違えば「・」でつなぐ）と、メモつきの表示名（v15.106）
- 7789: `foodWithNote`
- 7790: `foodDraft`
- 7793: `newFoodLogUid`
- 7798: `foodMealTimes`
- 7803: `foodMealNearest`
- 7806: `foodMealOf`
- 7808: `foodMealT` — 記録に入れる t：区分の目安の時刻。ただし今日の記録で目安がまだ先なら今の時刻（食べたから記録する＝もう「とった」量に数える）
- 7810: `foodMealNextFree` — 同じ品目を別の食事でも食べた（2行目以降）ときの区分：いつもの区分がまだ使われていなければそれ、使われていれば次の食事から空いているもの
- 7813: `foodMealDefault` — 新しく選んだ品目の区分：🍺飲みモードの上から開いたら晩酌、ほかは今の時刻にいちばん近い食事（基準日が今日でなければ夕食）
- 7816: `foodDraftAdd` — meal を渡せばその区分で（渡さなければ foodMealDefault）
- 7817: `fmtFoodT`
- 7819: `foodNutriEditor` — 品目の栄養（1人前あたり）を直す欄
- 7837: `nutriRow` — 水分・栄養の1行（とった量／今の目安・バー・1日の量）。ウィジェットと日記の💧飲水量で共通
- 7854: `nutriCard`

### 🕰 しばらく食べていないもの（7911行〜）

- 7914: `foodLastEatenMap`
- 7915: `foodStaleList`
- 7921: `foodDaysAgoLabel`
- 7923: `foodNutriFolded` — 食べたものの「今の栄養」（たんぱく質・脂質・炭水化物・食物繊維。ウィジェットと同じ1行ずつ）。log＝保存前の下書き
- 7924: `foodNutriNow`
- 7937: `foodStaleLine` — モード画面の1行：しばらく食べていないもの（上位5品）。タップで食べたものの記録を開く
- 7945: `scaleFoodUnit` — 1人前の単位を量に合わせて（例：「1パック(45g)」×1.5 →「1.5パック(68g)」・「1/2個(70g)」×2 →「1個(140g)」・「100g」×1.5 →「150…
- 7956: `foodCatFoldSet` — 食べたものの記録：分類ごとの畳み（畳んだ分類をこの端末に覚える）
- 7957: `foodCatFolded`
- 7958: `setFoodCatFolded`
- 7959: `renderFoodModal`
- 8130: `saveFoods`

## 予定タブ（日・週・月・やること・買物）（8143行〜）

- 8150: `getDefaultColor`
- 8151: `setDefaultColor`
- 8154: `colorNameOf`
- 8157: `getColorLabels` — 色に付ける意味（例：食事・運動）。{ "#hex(小文字)": "ラベル" }
- 8158: `setColorLabel`
- 8159: `colorPickerRow`
- 8176: `saveSchedule`
- 8179: `saveRepeatEvents`
- 8182: `saveTasks`
- 8187: `parseDS` — 日付ユーティリティ
- 8188: `fmtDS`
- 8189: `addDays`
- 8191: `mdLabel` — 共通の整形ヘルパー（各所でインライン定義していた重複を集約）
- 8192: `hhmm`
- 8195: `getNightAwakeMins` — ds の朝までの夜（＝前日の夜）の中途覚醒の合計分。中途覚醒は夜の日（前日）に持つ

### 🛌 眠りの質（主観・1〜5）とひとことメモ（8196行〜）

- 8200: `sleepQualOf`
- 8201: `sleepQualDef`
- 8202: `sleepQualColor`
- 8204: `setSleepQual` — 同じ評価をもう一度押したら取り消し（押し間違いをその場で消せるように）
- 8205: `sleepNoteOf`
- 8206: `setSleepNote`
- 8208: `dreamOf` — 💭 夢。起きた直後ほど覚えているので、睡眠モードの画面からも書けるようにする（保存先は質と同じ朝の日付）
- 8209: `setDream`
- 8212: `sleepNoteField` — 🛌 眠りの質の「ひとことメモ」（日記→睡眠と睡眠モードの画面で同じものを使う）
- 8220: `dreamField`
- 8229: `sleepQualPicker` — 評価を選ぶボタンの並び（睡眠タブでも睡眠の履歴でも同じものを使う）。sm=小さい版
- 8245: `getNightSleepHours` — その日の朝に起きた睡眠(＝前日の就寝→当日の起床)の時間数（中途覚醒を差し引いた実睡眠）。未記録は null
- 8252: `migrateFoods` — 旧食材「ヨーグルト・乳酸菌飲料」を「乳酸菌飲料」に置き換え
- 8263: `migrateSleepModel` — 旧睡眠(sleepStart=就寝/sleepEnd=起床、同日)を新モデル(bedTime=当夜就寝/wakeTime=当朝起床)へ移行
- 8281: `repeatMatches` — 繰り返し予定が指定日にマッチするか
- 8308: `daySpanInclusive` — 2つの日付（YYYY-MM-DD）間の日数（含む両端）：同日=1
- 8309: `getEventsForDate`
- 8333: `repeatLabel` — 繰り返しタイプのラベル
- 8346: `itemAbsSpan` — 日跨ぎ対応：予定/実績の絶対分スパン（endNextDay または 終了<開始 で翌日へ延長）
- 8355: `crossOwnerSeg` — 所有日(vd)に表示する部分：[start, min(1440,end)]
- 8357: `crossTailSeg` — 翌日にまたがった尾部：[max(0,start-1440), end-1440]（開始が翌日の実績は翌日側で正しい開始時刻に）
- 8361: `goalActualsForDate` — 通常目標は node.doneAt、範囲一日目標は dailyDone[vd] のタイムスタンプを達成時刻に使う。
- 8379: `getRoutineOverride` — ルーティン実績ブロックの「その日だけの表示名・メモ」上書き（所有日DD＋グループキーで管理）
- 8380: `setRoutineOverride`
- 8381: `clearRoutineOverride`
- 8382: `routineOverrideTitle`
- 8384: `actualNoteOf` — 実績（睡眠・飲酒など、専用の編集を持たないブロック）へのメモ。日付＋キーで管理
- 8385: `setActualNote`
- 8386: `openActualMemo`
- 8387: `renderActualMemoModal`
- 8405: `getActualActivities`
- 8630: `openAddEvent` — 予定の新規追加（時刻タップからも利用）
- 8644: `openRoutineActualEdit` — ルーティン実績ブロックの「その日だけ」表示名・メモを編集
- 8652: `renderRoutineActualEditModal`
- 8689: `openActualEdit` — 実績（予定外の突発的な行動を含む）の追加・編集
- 8712: `renderActualModal`
- 8801: `ctClipToVd` — 計測の区間 [開始, 終了（無ければ今）] のうち、日 vd にかかる分を、その日の0時からの分で返す。かからなければ null
- 8804: `getPlannedExtras` — 左（予定）列に出すパターン由来のブロック（シフト計画＋パターン予定）
- 8875: `dayOccupancy` — 予定追加モーダルで「その日の予定・空き時間」を確認するために使う。excludeUidの予定は除外（編集中の自分自身）。
- 8901: `effectivePattern` — 「この日以降で時間を変更」（過去はそのまま）: p.reschedules の中で from<=ds の最新セグメントを適用
- 8917: `patternTimesFor` — どの日に掛かっていたかを調べるために使う）
- 8948: `patternCoversDay` — 予定の描画とまったく同じ計算をして、0時をまたぐぶんだけを「前日分」として扱えるようにする。
- 8958: `openPatternEdit` — パターン予定ブロックのタップ → 編集モーダル
- 8964: `timeField` — 自由入力の時刻フィールド（HH:MM）
- 8972: `renderPatternEditModal`
- 9176: `renderPlanCustomTodoModal` — 予定に出ている定期ルーティンをタップ → この日のみ削除など
- 9408: `padBody` — 汎用サブタブハブ（サブバー＋本文）
- 9409: `renderSubHub`

### 日記ハブ（生活記録・体調記録・アルコール）（9427行〜）

## トレーニング：体組成記録（写真から自動入力・推移）＋ ルーティン連動（9429行〜）

- 9438: `getBodyComps`
- 9439: `saveBodyComps`
- 9440: `bodyCompsSorted`
- 9441: `latestBodyComp`
- 9442: `prevBodyComp`
- 9443: `upsertBodyComp`
- 9444: `removeBodyComp`
- 9446: `parseJSONLoose` — ゆるくJSONを取り出す
- 9447: `bcNum`
- 9449: `fileToDownscaledBase64` — 画像を縮小してbase64（data:接頭辞なし）に
- 9451: `extractBodyCompFromPhoto` — 写真から体組成をAIで読み取り→確認フォームへ
- 9465: `openBodyCompForm`
- 9466: `renderBodyCompModal`

### ルーティンのトレーニング（timer/multi）連動（9491行〜）

- 9492: `trainingRec`
- 9493: `trainingSessions`
- 9494: `trainingMinutes`
- 9495: `gymVisited`
- 9496: `gymCountThisWeek`
- 9497: `gymCountThisMonth`
- 9499: `bcTrendChart` — 体組成の推移ミニ折れ線（metric）

### ワークアウト（種目/マシン・重量・回数・セット）。日次に保存（9516行〜）

- 9517: `workoutsOn`
- 9518: `setWorkouts`
- 9519: `addWorkout`
- 9521: `allWorkouts` — 全履歴（日付つき・新しい順）
- 9523: `workoutNames` — 種目名の一覧（最近使った順）
- 9525: `lastWorkout` — その種目の直近記録（今日vd以外の最新、無ければ全体の最新）
- 9527: `bestWorkout` — 最高の負荷：重量がいちばん重い回（同じ重量なら回数×セットが多い回）
- 9529: `woTotalReps` — 回数×セット（セットが無ければ1セット）
- 9531: `bestVolumeWorkout` — 最高の回数：回数×セットがいちばん多い回（同じなら重い回）

### 有酸素（ランニングマシン等：速度km/h・時間min・距離km）。日次に保存（9533行〜）

- 9535: `cardioOn`
- 9536: `setCardio`
- 9537: `addCardio`
- 9538: `allCardio`
- 9539: `cardioNames`

### タイマー式有酸素：区間(segment)ごとに速度を保持し、距離は速度×時間から自動計算（9540行〜）

- 9541: `cardioRunning`
- 9542: `cardioSegSeconds`
- 9543: `cardioSegDistanceKm`
- 9544: `fmtSecMS`
- 9546: `cardioLive` — 進行中セッションの現在値（最終区間は開始時刻から現在までを加算）
- 9555: `startCardio`
- 9557: `_cardioCloseLastSeg` — 進行中セッションの最終区間を閉じる（経過秒を確定）
- 9558: `cardioChangeSpeed`
- 9559: `stopCardio`

## 🌙 寝支度の時間のポップアップ（v15.104）：寝支度の時刻（就寝目標 − 寝支度にかける分＝windTarget…（9561行〜）

- 9569: `nightGateToggle` — ポップアップの一覧の1行をタップ：済み ⇄ まだ（v15.119）。ルーティンは睡眠前モードと同じ toggleTodoQuick、定期ルーティンは完了／取り消し（計測中なら止め…
- 9579: `nightGateItemsBox` — ポップアップの「今夜のルーティン」（タップでチェック。押すたびにこの部分だけ作り直す）
- 9597: `nightGateItems` — ポップアップに出すルーティン（その夜の分）：毎日のルーティンはいつも、定期ルーティンはその夜に該当する（繰り越し含む）ときだけ
- 9609: `getNightGateCfg`
- 9611: `saveNightGateCfg`
- 9612: `nightGateRec`
- 9613: `setNightGateRec`
- 9615: `nightGateDue` — いま出すか：寝支度の時刻を過ぎて（5時間以内）、まだ始めていない・寝ていない・例外にしていない・延長中でない
- 9623: `nightGateCheck`
- 9632: `nightGateShow`
- 9658: `renderNightGatePanel` — ⚙設定のカード
- 9701: `windDownAtFor`

## 🔁 定期ルーティンのお知らせ（v15.120）：選んだ定期ルーティンは、その日の開始時刻になったら全画面のお知らせを…（9703行〜）

- 9709: `getCtGateCfg`
- 9711: `saveCtGateCfg`
- 9712: `ctGateItemCfg`
- 9713: `ctGateRec`
- 9714: `setCtGateRec`
- 9716: `ctGateDue` — いまお知らせを出す回（いちばん早く始まったもの）。無ければ null
- 9733: `ctGateCheck`
- 9744: `ctGateShow`
- 9773: `gateItemsPicker` — 📋 お知らせに一緒に出すルーティンを選ぶ（ルーティン＋定期ルーティン）。items＝[{t:"item",id}｜{t:"ct",uid}]、onSet(新しい items)、…
- 9793: `renderCtGatePanel` — ⚙設定のカード

## 🔒 体調ロック（v15.100）：体調が悪いとき（体調の点数が低い・睡眠が短い・ケアのモード中）は、（9825行〜）

- 9833: `getLockCfg`
- 9835: `saveLockCfg`
- 9836: `getLockLog`
- 9837: `addLockLog`
- 9838: `lockUnlockedUntil`
- 9840: `lockReasons` — いまロックがかかる理由（無ければ空）
- 9849: `lockActive`
- 9851: `lockGate` — 止めて考える画面（#root の外に出すので、どの画面の上でも出る）。opts={kind,label,proceed,hold?}
- 9877: `lockStatus` — いまの状態：off（設定でOFF）／clear（条件なし）／locked（停止中）／unlocked（理由を書いて解除中）。key は変わったかどうかを見るため
- 9882: `lockStatusPopup` — ヘッダーの「🔒 停止中」を押したとき：何が止まっているか・理由・解除の取り消し・設定へ
- 9901: `shopHoldLeft`
- 9903: `renderLockPanel` — ⚙設定のカード

## 🧘 ヨガ・ストレッチ（動画で運動・v15.98）：YouTube の動画を流しながら、その時間を記録する。（9929行〜）

- 9934: `stretchOn`
- 9935: `setStretch`
- 9936: `ytIdFromUrl`
- 9938: `getYtFavs`
- 9939: `saveYtFavs`
- 9940: `ytFavTouch`
- 9943: `stretchSeconds` — 区間の合計（秒）。開いている区間は「いま」まで
- 9945: `stretchRunning` — 計測中の記録（前日から続いていることもある）
- 9946: `stretchUpd`
- 9947: `stretchSegOpen`
- 9948: `stretchSegClose`
- 9949: `stretchIsOn`
- 9951: `startStretch` — 始める（videoId なし＝動画なしで、すぐ計測を始める）
- 9960: `finishStretch` — 終えて記録する（1分未満は残さない）

### プレイヤー（#root の外）（9968行〜）

- 9970: `ytLoadApi`
- 9975: `ytDockEl`
- 9978: `ytDockPad`
- 9982: `ytDockClose`
- 9984: `ytDockOpen`
- 10019: `cardioTickFn`
- 10020: `lastCardio`
- 10021: `bestCardioDist`

### 🏋️ トレーニング履歴（分析タブ）（10022行〜）

- 10024: `trainDay` — 1日ぶんのトレーニングを1つにまとめる。ボリューム＝重量×回数×セットの合計
- 10036: `trainDays` — 直近n日のうち、記録のある日だけ（新しい順）
- 10037: `trainHistSummary`
- 10044: `workoutsByName` — 期間内の種目別まとめ（回数の多い順）。items は新しい順
- 10059: `woLabel` — 1回ぶんの表示（40kg × 10回 × 3セット）
- 10061: `caLabel` — 有酸素1本ぶんの表示
- 10068: `renderTrainingPanel`
- 10363: `renderDiaryHub`

### タスクハブ（TODO・目標・やること・買物）（10377行〜）

- 10378: `renderTaskHub`

### 設定タブ：ルーティン設定パネル（10389行〜）

- 10390: `routineTypeOf`
- 10391: `renderRoutinePanel`

### 設定ハブ（ルーティン設定・出力・読込）（10503行〜）

- 10504: `renderShiftPanel`
- 10565: `renderPlanPatternPanel`

### 表示（文字サイズ）（10779行〜）

- 10781: `getFontScale` — インラインpx指定が多いため、アプリ全体を一律ズームして拡大する方式。
- 10782: `applyFontScale`
- 10783: `setFontScale`
- 10785: `renderColorLegendPanel` — 🎨 色の意味（凡例）：各色に「食事」などの意味を付ける。カラーピッカーに表示される。
- 10809: `renderDisplayPanel`

### 機能一覧（目次）（10824行〜）

- 10868: `renderFeatureIndexPanel`
- 10896: `renderModeSettingsPanel`
- 10922: `goToNotifySettings` — 設定画面の「🔔 通知」を開く

### 設定画面：各項目をたためるようにする（10923行〜）

- 10926: `getSettingsOpen` — 見出しをタップで開閉できるようにし、閉じているときは中身を外す。開閉状態は保存する。
- 10933: `saveSettingsOpen`
- 10934: `isSettingOpen`
- 10935: `openSetting`
- 10937: `renderRecordStartPanel` — 📅 記録の開始日の設定カード（v15.112）
- 10951: `collapsibleSetting`
- 10967: `alexaShareLinkWarn` — よくある貼り間違い：Alexaアプリの「共有リンク」はルーティンを起動しない（QRコードのページが出るだけ）
- 10974: `alexaStatusHint` — 宛先が返した番号から、次に見るところの見当をつける
- 10983: `alexaShareLinkBody`
- 10989: `alexaTestResultBox` — テストの結果。返事が長いので消えるトーストではなく、画面に残して全部読めるようにする
- 11026: `copyText` — 文字列をコピー（クリップボードが使えないときは選択してもらう）

### ⏰ 時刻で鳴らす（サーバに予約を預ける）（11034行〜）

- 11038: `alexaRefOf`
- 11041: `alexaPlanItem`

### 🔇 特定の日・特定の回だけ鳴らさない（11048行〜）

- 11051: `getAlexaMute` — 日ごとに止めた日は、モードに入ったときの呼び出しも止める。過ぎた日付は保存のときに捨てる。
- 11052: `pruneAlexaMute`
- 11053: `alexaDayMuted`
- 11054: `alexaItemMuted`
- 11055: `setAlexaDayMute`
- 11056: `setAlexaItemMute`
- 11058: `alexaReservations` — サーバに預けるのは、止めていないものだけ
- 11060: `alexaReservationsAll` — これから ALEXA_PLAN_DAYS 日ぶんの「鳴らす予定」を作る（古い順・止めたものも含む）
- 11095: `alexaPlanHash`
- 11097: `alexaSyncPlan` — サーバへ預ける。中身が前と同じなら送らない
- 11122: `alexaServerStatus` — 🩺 サーバーの状態（預かっている予約・最後に時報が動いた時刻・最近の記録）。URL や認証は返ってこない
- 11137: `alexaSrvOutdated`
- 11142: `alexaFmtMin`
- 11144: `alexaRecentInterval` — 最近の時報の間隔（直近3回の差の真ん中）。サーバーの interval は直近12回の真ん中なので、cron を直してもしばらく古い間隔のまま
- 11149: `alexaCronHealth`
- 11164: `alexaSrvBox`
- 11210: `alexaMuteSection` — 🔇 日ごと・1件ずつ止める画面（⏰ 時刻で鳴らす の中）
- 11262: `alexaMaybeSyncPlan` — 起動後と1分ごとの見回りから呼ぶ（変わっていなければ何も送らない）
- 11264: `alexaRefPicker` — トリガーを選ぶ小さな部品（予定・就寝・定期ルーティンで共用）。値は {t,lead} か null
- 11285: `renderAlexaPanel` — 🔊 Alexa連携の設定。トリガーを作り、モード・予定・就寝目標などから選ぶ
- 11474: `renderSaveHistoryPanel` — 🕘 最近の保存（直前10件）。いちばん新しいものから1つずつ戻せる。
- 11504: `renderSettingsHub`

### 予定・タスクの横断検索（11563行〜）

- 11566: `collectSearchItems` — パターン／目標／TODO）を示して、その設定画面へ直接ジャンプできる。
- 11638: `searchNorm` — 検索用に文字をそろえる（v15.115）：全角/半角・大文字/小文字・カタカナ/ひらがな・空白の違いを無視
- 11639: `searchMatch`
- 11640: `renderScheduleSearch`
- 11698: `renderScheduleHub`
- 11725: `routineSetAllDone` — パターン予定に連動したルーティン（セット/単体）が完了しているか（グレーアウト判定用）
- 11733: `normLinkName` — 絵文字・記号・空白は無視して、文字と数字だけで完全一致を見る。
- 11734: `autoLinkRoutine`

### パターン予定の「この日は非表示」↔ 連動ルーティンの「除外」を揃える（11742行〜）

- 11745: `patternLinkedItemIds` — 対応づけは連動ルーティン（明示・自動どちらでも）。起床・就寝・シフト連動は対象外。
- 11752: `patternsLinkedToItem`
- 11754: `patternRoutineDay` — 連動ルーティンが記録される日（planBlockDone と同じ決め方）。非表示中でも求められるようにする
- 11764: `syncPatternHideToRoutines` — パターンを非表示／戻したら、連動ルーティンの除外も合わせる
- 11777: `syncRoutineExcludeToPatterns` — まとめ連動は「全部の項目が除外されたら非表示」（1つでも戻れば表示に戻る）。
- 11793: `patternLinkDone`

### ✓ 実績に出さずに「やった」印だけ付ける（11803行〜）

- 11807: `planDoneKey` — 通常の予定＝uid、パターン予定＝所有日(ovDate)に patternUid を記録する。
- 11813: `planDoneDay`
- 11814: `isPlanMarkedDone`
- 11818: `setPlanMarkedDone`
- 11826: `eventReflected` — 通常の予定が実績に反映済みか（実績に fromEventUid=この予定 のレコードがあるか）
- 11832: `planBlockDone` — 定期ルーティン=所有日でチェック済み／シフト=勤務時間入力／パターン=連動ルーティン完了／通常の予定=実績に反映済み
- 11855: `planRefPassed` — endMin は表示上の終了（日跨ぎでクリップ済み）。終日は日付が変わるまで過ぎない扱い。

### 日スケジュール（予定 vs 実際・0〜24時）（11865行〜）

- 11866: `renderDaySchedule`
- 12364: `attachScheduleGestures` — 予定タブ「日」のジェスチャー：単一指の左右スワイプで前後日、2本指ピンチで1時間の高さ調整

### 週カレンダー（12412行〜）

- 12413: `renderWeekCalendar`

### 月カレンダー（12497行〜）

- 12498: `renderMonthCalendar`

### やることリスト（重要度×緊急度マトリクス）（12542行〜）

### ✅ TODO：「やること」と「やりたいこと」を分けて持つ（12543行〜）

- 12550: `todoKindOf`
- 12551: `todoKindDef`
- 12552: `todoListOf`
- 12554: `getTodoSecOpen` — 開閉状態（両方ともたためる。閉じても件数は見える）
- 12561: `saveTodoSecOpen`
- 12562: `toggleTodoSec`
- 12564: `todoDraft` — 追加欄の入力は「やること」「やりたいこと」で別々に持つ
- 12569: `renderTaskMatrix`
- 12576: `todoSectionCard`
- 12641: `todoItemBox` — TODO 1件ぶんの箱（やること・やりたいこと どちらも同じ中身）

### 買物リスト（食品／消耗品／欲しい物 でタグ分け・内容編集可）（12788行〜）

- 12790: `shopCatOf`
- 12791: `shopCatLabel`
- 12793: `renderTaskList` — opts.onlyCat＝選んでいる分類（上のタブ）のものだけ並べる（🛒買物モード）。タブには未購入の数を出す

### 予定追加・編集モーダル（12913行〜）

- 12914: `renderAddEventModal`
- 13327: `parseAIJson` — AI応答からJSONを頑健に取り出す（```フェンス除去＋最初の{…}を抽出）

### AIスケジュール提案（13334行〜）

### AI呼び出し共通（api.php・テキスト応答）（13335行〜）

- 13336: `callAIText`

### AI呼び出し（画像つき・api.phpへimage/base64を送る）（13350行〜）

- 13351: `callAIVision`
- 13366: `chatHistoryText` — 会話履歴を1つのテキストにまとめる
- 13370: `runAICoach` — AIコーチ：朝の一手 / 夜の振り返り（タップ時のみ生成・その日分をキャッシュ）
- 13404: `saveRewards`
- 13406: `customTodoDoneCount` — 定期ルーティンの累計達成回数（全日でチェックされた回数）
- 13408: `fmtDur` — 所要時間の表示（ミリ秒 → 「1時間5分」等）
- 13412: `ctTimerState` — 計測中＝startTime あり・endTime なし／一時停止中＝paused:true（startTime なし・segs あり）／完了＝checked（segs があれば …
- 13413: `ctSegsMs`
- 13414: `ctElapsedMs`
- 13421: `startCustomTodoTimer`
- 13425: `pauseCustomTodoTimer`
- 13428: `stopCustomTodoTimer`
- 13434: `cancelCustomTodoTimer` — 計測をなかったことにする（一時停止中・計測中から）
- 13436: `ctTimerStatus` — 計測中・一時停止中の1行（経過・ここまで）。それ以外は null
- 13440: `ctTimerColor`

### ⏸ 中断の記録と編集（13441行〜）

- 13443: `ctRecSegs` — 中断＝区間と区間のあいだ（前の区間の終わり〜次の区間の始まり）。別に保存はせず、区間から出す。
- 13447: `ctPauses`
- 13451: `ctSegDraftOf` — 編集用の下書き。最初の開始が vd の翌日なら nd（翌日）を付ける
- 13453: `ctHm`
- 13454: `ctHmDiff`
- 13455: `ctSegSplit`
- 13458: `ctDraftTotals`
- 13462: `ctSaveSegDraft` — 下書きを保存する：時刻を順に並べ（前より早ければ翌日）、区間・中断・完了の状態を組み直す。エラーなら文を返す
- 13490: `ctSegListBox` — 計測と中断の並び（詳細画面の表示用）。中断が無ければ何も出さない

### ✏️ 計測中のまま開始時刻を直す（始め忘れ・押し遅れ）（13503行〜）

- 13506: `ctAdjustStart` — hm＝"HH:MM"。いまより後になる時刻は前日とみなす。エラーなら文を返す
- 13518: `openCtStartEdit`
- 13521: `ctStartChip` — 計測中の行に出す「HH:MM 開始 ✏️」。計測中でなければ null
- 13531: `appendModeOverlayModals` — モード画面（生活モード・セルフモード・睡眠前）の上に重ねるモーダル。定期ルーティンの行をタップしたときの詳細・編集と、開始時刻の修正
- 13543: `renderCtStartModal`
- 13573: `ctTimerControls` — ▶ 開始／⏸ 中断＋⏹ 終了／▶ 再開＋⏹ 終了 のボタン（定期ルーティンタブ・モード画面・ウィジェット・詳細で共用）
- 13592: `dayHasAlcohol` — その日にアルコールを摂取したか（翌日開始の飲酒は翌日側にカウント）
- 13598: `alcoholFreeStreak` — 休肝日の連続日数（今日から遡って、飲酒のない日が連続する数）。記録開始日より前は数えない。
- 13606: `anyAlcoholHistory` — 「昨日は飲まなかった」朝の振り返りカード（飲む人向け・午前〜昼に表示）
- 13607: `soberMorningCard`

### 🚱 休肝日の計画（家飲み・会社帰りの買物対策）（13633行〜）

- 13637: `getSoberCfg`
- 13638: `setSoberCfg`
- 13639: `saveSoberCfg`
- 13640: `soberPlanned`
- 13641: `setSoberPlanned`
- 13643: `soberRemindMin` — 声をかける時刻（その日の0時からの分）：勤務がある日は勤務の終わり（＝会社を出る時刻）、休みの日は設定の時刻
- 13648: `soberMsg`
- 13650: `soberWeekStats` — 今週（月〜日）の状況
- 13657: `soberMonthSaved` — 浮いたお金（今月：飲まなかった日×1日あたりの金額）
- 13661: `soberWeekCard`
- 13715: `soberBadge` — 休肝日◯日達成のバッジ（ヴィジェット・予定用）

### 未来投資（短期の衝動を我慢＝未来の自分への投資として記録。回数＋節約額を蓄積）（13720行〜）

- 13733: `getInvestActions`
- 13734: `saveInvestActions`

### 💰 モード画面の未来投資（13735行〜）

- 13737: `getModeInvestCats` — モードごとに「どの分類の行動を出すか」を選び、その画面から1タップで記録する（記録先は達成→未来投資と同じ）
- 13738: `saveModeInvestCats`
- 13739: `investCatList`
- 13740: `modeInvestCatsOf`
- 13741: `toggleModeInvestCat`
- 13743: `renameModeInvestCat` — 分類の名前を変えたら、モードの選択も新しい名前に付け替える（その名前の行動がもう残っていなければ）
- 13745: `appendModeInvest`
- 13777: `logInvest`
- 13780: `moveInvestLog` — 記録の日付/時刻を修正（別の日への移動にも対応）。oldT で対象を特定し、newDsへ移す。
- 13790: `investListOn`
- 13791: `investCountOn`
- 13792: `investCountRange`
- 13793: `investTotal`
- 13794: `investAmountOn`
- 13795: `investAmountRange`
- 13796: `investAmountTotal`
- 13798: `allInvestLogs` — これまでの未来投資すべて（新しい順）。各要素 {ds, t, label, cat, amount}
- 13805: `removeInvestLog` — 未来投資エントリを削除（日付＋タイムスタンプで特定・最初の一致を1件）

### 未来投資の「貯金」：累計投資額 − ご褒美で使った額（13810行〜）

- 13811: `getInvestSpends`
- 13812: `saveInvestSpends`
- 13813: `investSpentTotal`
- 13814: `investBalance`
- 13815: `addInvestSpend`
- 13817: `migrateResistsToInvest` — 旧「我慢(resists)」データを investments（🍺飲酒・¥0）へ一度だけ移行

### if-thenプラン（実行意図：「〜のとき→〜する」）（13830行〜）

- 13831: `getIfThenPlans`
- 13832: `saveIfThenPlans`
- 13833: `ifThenActiveNow`
- 13840: `ifThenCondLabel`
- 13847: `ifThenPlanCard` — if-thenプランの管理カード（動機づけ面談タブに設置）

### 飲みすぎ防止：飲酒の影響の可視化（13916行〜）

- 13918: `alcoholImpactStats` — 飲酒日の翌日 vs 休肝日の翌日の平均スコア・睡眠を集計
- 13933: `alcoholKcalRange` — 直近days日の「アルコール由来カロリー」（純アルコール7.1kcal/g）

### 純アルコール量(g)の集計＋上限設定（13934行〜）

- 13935: `pureAlcoholG`
- 13936: `pureAlcoholRangeG`
- 13938: `alcGaugeMiniCard` — 純アルコール量の簡易ゲージ（ウィジェット用・閲覧のみ）

### 次に飲みに行く予定（計画飲酒：次の飲酒日を先に決めて、それまでの目標にする）（13958行〜）

### 🩹 次にケアをする日（v15.83）：同じ仕組みを「種類」で分けて使う（drink＝飲みに行く／care＝ケア）（13959行〜）

- 13991: `npDayLabel` — 日付＋曜日（例：11/28(土)）。外飲み・ケア・温泉のカードで使う（v15.95）
- 13996: `npCycleDate` — 起点の種類 k の日付 ds から見た、種類 o のサイクル上の日（k→o が順に何個先か × 2週間）
- 13998: `npNextCycle` — 過ぎた日から6週間ずつ進めて、今日以降で最初の日
- 14000: `npSetDate` — 日付だけ入れ替える（別の機会なので予定との結びつきは切る。前の予定は残る）
- 14003: `npCycleAligned` — （6週間ずれた分は同じ並びとみなす。例：ケア11/20・温泉12/4・外飲み12/18 は、どのカードから見てもそろっている）
- 14005: `npAlignCycle`
- 14014: `npCycleRow` — カードの下に出すサイクルの行：3つの日付を日付順に並べ、そろっていなければ「そろえる」ボタン
- 14026: `npGet`
- 14027: `npSave`
- 14028: `getNextDrinkPlan`
- 14029: `saveNextDrinkPlan`
- 14030: `getNextCarePlan`
- 14031: `saveNextCarePlan`
- 14032: `getNextOnsenPlan`
- 14033: `saveNextOnsenPlan`

### 🍺🩹 予定 ↔ 予定タブ（14034行〜）

- 14037: `npEnsureId` — 時刻だけだと同じミリ秒に作り直した予定が前の予定と同じidになってしまうので、乱数を足す
- 14039: `npEvents` — この予定から作った予定（単発＋繰り返し）。予定側の ndId で結びつく
- 14048: `nextDrinkEvents`
- 14050: `npOpenAsEvent` — 「📅 予定に追加」：予定タブの追加画面を、その日・夜の時間で開く
- 14067: `openNextDrinkAsEvent`

### 🔗 すでに入れてある予定を、この予定に結びつける（14068行〜）

- 14070: `ndCandidateEvents` — 候補＝今日以降の単発の予定（繰り返しは1回ぶんを指せないので出さない）
- 14082: `npLinkEvent` — 結びつける：予定に ndId を付け、こちらの日付もその予定の日に合わせる
- 14090: `linkNextDrinkEvent`
- 14092: `unlinkNextDrinkEvent` — 結びつきだけ外す（予定そのものは消さない）
- 14097: `renderNdPickModal`
- 14123: `goToNextDrinkEvent` — その予定を予定タブで開く
- 14127: `syncNextDrinkFromEvent` — ① 予定を動かした → 結びついている飲み予定／ケアの日の日付も合わせる。変えたときは「どれを・何日に」を返す
- 14138: `nextDrinkCard` — ウィジェットでもアルコールタブでも同じものを出す（作った予定もそのまま見える）
- 14139: `nextCareCard`
- 14140: `nextOnsenCard`
- 14141: `nextPlanCard`
- 14246: `drinkNeedLabel`
- 14247: `drinkWhyList`
- 14248: `addDrinkWhy`
- 14249: `setDrinkWhy`
- 14251: `drinkWhyGate` — 入る前の画面（#drinkwhy-gate）
- 14290: `drinkWhyReflectDue` — モードを終えたあとの振り返り（#drinkwhy-reflect）：飲みに入った記録で答えがまだのもの（24時間以内）を、いまが🍶/🍻モードでないときに1つ聞く
- 14296: `drinkWhyReflectCheck`
- 14321: `drinkWhyCard` — 📊 アルコールタブ：飲む理由と、得られた割合（理由ごと）

### 気持ち（外飲みの引き金）の記録と集計（14340行〜）

- 14342: `moodLabel`
- 14343: `logUrge`
- 14344: `urgeMoodCounts`
- 14346: `urgeTriggerCard` — 🔎 飲みに行きたくなる引き金カード（気持ちの集計）。データが無ければnull。アルコールタブに設置
- 14366: `alcLimitDay`
- 14367: `alcLimitWeek`
- 14368: `saveAlcLimit`

### クーリングオフ・タイマー（外飲みの衝動を◯分待つ）（14369行〜）

- 14370: `coolOffRemainMin`
- 14371: `startCoolOff`
- 14372: `clearCoolOff`
- 14374: `coolOffCard` — クーリングオフ状態カード（進行中／経過後）。飲酒タブ・ヴィジェットで使用

## 根本解決の習慣機能（誤魔化さず・我慢に頼らず、普段から習慣づける）（14397行〜）

- 14400: `getLifeVision` — ① なりたい自分／減酒する理由（常に見える動機づけ）
- 14406: `saveLifeVision`
- 14407: `hasLifeVision`
- 14423: `getNightRitual`
- 14427: `saveNightRitual`
- 14428: `ritualDoneOn`
- 14429: `toggleRitualStep`
- 14430: `ritualCompleteOn`
- 14431: `ritualDoneCountOn`
- 14432: `ritualStreak`
- 14435: `getConnectGoal`
- 14442: `getConnectTags`
- 14443: `saveConnectGoal`
- 14444: `isConnectInvest`
- 14447: `upcomingEvents` — 日をまたぐ予定は最初の1回だけ（継続表示ぶんは重複させない）
- 14459: `moveConnectPlanRef` — （予定側は編集してもuidを変えないので、日付だけ追いかければ結びつきは切れない）
- 14468: `dropConnectPlanRef` — 予定を消したとき、その予定を指している🫂つながる予定の参照も片付ける
- 14477: `resolveConnectPlan` — 保存済みつながり予定の参照 {ds,uid} から実際の予定を解決（削除済みならnull）。旧形式(text)はそのまま
- 14478: `connectPlanLabel`
- 14479: `connectCountOn`
- 14480: `connectCountRange`
- 14482: `allConnectLogs` — これまで記録した全つながり（新しい順）。各要素 {ds, t, label}
- 14488: `mondayOfDS`
- 14490: `connectCountThisWeek` — 今週（月曜起点）のつながり回数
- 14492: `connectWeeklyStreak` — つながり目標を「週◯回」達成した連続週数
- 14501: `weeklyReviewStats` — 週次ふりかえり用：直近7日の心の調子（メンタル）平均・引き金トップ・つながり回数

## 動機づけ面談（MI）ベースの機能（14510行〜）

- 14514: `getMotivation` — ① 動機のものさし（重要度・自信度ルーラー）— 日ごとに記録
- 14515: `setMotivation`
- 14517: `motivationTrend` — 直近days日で記録のある重要度・自信度の推移
- 14539: `getCTJournal`
- 14540: `saveCTJournal`
- 14541: `addCTEntry`

### カード：動機のものさし（重要度・自信度ルーラー）（14542行〜）

- 14543: `motivationRulerCard`

### カード：チェンジトーク・ジャーナル（14601行〜）

- 14602: `changeTalkJournalCard`
- 14649: `recentChangeTalk` — 飲みたくなった時に出す“自分の言葉”を数件返す（最近＋ランダム）

### ④ 心の天秤（両価性の整理：飲み続ける/減らす の 良い点・コスト）（14650行〜）

- 14651: `getDecisBalance`
- 14652: `saveDecisBalance`
- 14653: `decisBalanceCard`

### ⑤ 大切にしたい価値（価値と現状のズレ＝MIの中核）（14687行〜）

- 14689: `getMIValues`
- 14690: `saveMIValues`
- 14691: `valuesCard`

### ⑥ 変化の計画書（Change Plan：準備が整ったら1枚に）（14723行〜）

- 14724: `getChangePlan`
- 14725: `saveChangePlan`
- 14727: `changePlanDeclaration` — 変化の計画書から「わたしの宣言」文を生成（未記入ならnull）
- 14729: `declarationCard` — 「わたしの宣言」カード（今日ヴィジェット用）。宣言があれば表示、なければ書くよう促す
- 14757: `applySoberChangePlan`
- 14769: `restorePrevChangePlan`
- 14774: `changePlanCard`

### カード②：飲まない夜のルーティン（毎晩チェック。飲酒という夜の習慣を別の流れに置き換える）（14821行〜）

- 14822: `nightRitualCard`

### カード③：つながり習慣＋週次ふりかえり（孤独＝外飲みの根っこ、を人とのつながりで満たす）（14875行〜）

- 14877: `connectHabitCard` — opts.onOpen：「週次ふりかえりを開く」を押したときの移り方（モード画面から開くときは画面を閉じてから）／opts.peek：プレビュー中は記録のボタンを押せない
- 15112: `goalNodeDone` — 目標ノードが達成済みか（範囲一日目標は当日のdailyDoneで判定）
- 15118: `goalPeriodAchievedCount` — 例：daily → 今日の目標を全部達成した日数、weekly → 週間目標を全部達成した週数。
- 15127: `goalRewardOf` — 🎁 目標に付けたご褒美（trigger {type:'goal', id}）。目標の設定画面から付け外しする
- 15128: `setGoalReward`
- 15134: `removeGoalRewards`
- 15136: `gtSubtreeIds`
- 15139: `rewardStatus` — 旧データ（trigger無し・daysのみ）は連続日数として扱う。
- 15184: `buildScheduleContext` — スケジュール提案の入力コンテキスト（データ部分）を組み立てる
- 15217: `schedColorCtx` — 🎨 予定の色の意味（設定で名前を付けた色だけ）。AI が提案に色を付けるときに使う（v15.93）
- 15219: `schedNormColors` — 提案の色をそろえる：一覧にない色は外す。前の提案で自分で選んだ色は、同じ名前の予定に引き継ぐ
- 15225: `runAISchedule`
- 15240: `aiScheduleChatSend` — スケジュール提案の対話（要望を反映して提案を更新）

### TODOデータ管理（15257行〜）

- 15258: `getTodo`
- 15261: `setTodo`
- 15268: `toggleExclude`

### TODO並び順管理（15277行〜）

- 15278: `getOrderedTodoItems`
- 15288: `moveTodoItem`

### たまにやること（N日/N週/Nヶ月ごとのカスタムTODO）（15298行〜）

- 15299: `saveCustomTodos`
- 15304: `pastVerFor` — 各要素 {until:'YYYY-MM-DD', snap:{...変更前の全フィールド}}。ds<=until の最も内側(=until最小)を採用。
- 15313: `freezePastVersion` — 本日すでに凍結済みなら何もしない（過去は最初の変更前を保つ）。
- 15321: `customTodoCfgFor`

### ⏸ 定期ルーティンの休止（15344行〜）

- 15347: `ctPauseOn` — 期間で持つので、再開しても休止前の記録や間隔の数え方（開始日からの周期）は変わらない。
- 15348: `ctPausedNow`
- 15350: `applyCustomTodoPauses` — まとめて休止・再開（休止の選択→確定から）。保存とAlexaの予約の送り直しは1回だけ
- 15360: `customTodoDue`
- 15402: `bulkShiftItems` — 定期ルーティン＝その日だけの時刻（todos[ds][uid].timeOverride）／パターン予定＝その日だけの時刻（daily.patternOv）。勤務・終日の予定は対…
- 15415: `openBulkShift`
- 15418: `bulkShiftOne` — 1件ずらす。ずらせなければ理由の文字列を返す
- 15442: `renderBulkShiftModal`
- 15483: `ctExplainDay` — 返り値 {shown:予定表のその日の列に出るか, lines:[{ok,t}]}（ok=true は出る理由・情報、false は出ない理由）
- 15527: `renderCtWhyModal`
- 15547: `dueCustomTodos`
- 15554: `ctRecountOk` — 数え直しができる間隔（N日ごと・N週ごと〔曜日つきも〕）。毎月・直ごとはできない
- 15555: `recountCustomTodoFrom`
- 15579: `ctTakeRunFields`
- 15580: `moveCustomTodoDay`
- 15603: `customTodoOccurrence` — 完了/除外済みの過去回は繰り越さない（最新回のみ対象）。
- 15638: `dismissPastUnchecked` — **この完了で除外した日の一覧を返す**（完了を取り消したときに元へ戻すため）。
- 15654: `restorePastSkipped` — 完了を取り消したとき：その完了でまとめて除外した過去回を元に戻す（自分で「除外」した回は触らない）
- 15666: `ctFromDoneOk` — 曜日指定（毎週◯曜）と毎月◯日は日付そのものに意味があるので、カレンダー固定のまま。
- 15674: `reanchorCustomTodo` — 実施した日を新しい起点にする（reschedules に auto セグメントを積む）。直近12件だけ残す
- 15688: `unanchorCustomTodo` — 実施を取り消したら、その日を起点にしたぶんも取り消す（ひとつ前の起点に戻る）
- 15697: `completeCustomTodo` — 実施を記録する（すべての完了はここを通す）。fromDone の項目はこの日を新しい起点にする
- 15704: `completeCustomTodoCarry` — 繰り越しを実施した記録（今日ぶん）を作る。除外した過去回を skipped に残す
- 15709: `uncheckCustomTodo` — 完了の取り消し（チェック式・時間計測式の共通処理）。まとめて除外した過去回も戻す
- 15720: `customTodoTimeFor` — 曜日別の時間（さらに直で分けられる）があれば優先、なければ基本の timeH/timeM。
- 15752: `customTodoSpan` — tt(customTodoTimeForの戻り値)から [startMin, endMin] を得る。終了未設定は既定12分。
- 15761: `customTodoIntervalLabel`
- 15783: `nextCustomTodoDate`

### TODOタブ（15794行〜）

- 15797: `prevDay` — 日付を1日前に戻す
- 15805: `isTodoDone` — 指定アイテムが指定日に完了しているか
- 15821: `calcStreak` — 指定アイテムの連続達成日数（vdの日まで何日連続か）
- 15834: `renderTodo`

### たまにやること（N日/N週/Nヶ月ごと・曜日/シフト連動）タブ（16160行〜）

- 16161: `renderOccasional`

### アルコールタブ（16310行〜）

- 16312: `tastingDetailBox` — お酒の記録の中身（1日の一覧でも、まとめの一覧でも同じ見た目で出す）

### 🍶 お酒の記録の一覧（日をまたいで全部見返す）（16329行〜）

- 16331: `allTastingNotes` — 記録のある1杯だけを集める。{ds, drink, t}
- 16336: `tastingSearchText`
- 16340: `sortTastingNotes`
- 16348: `renderTastingLogCard`
- 16390: `tastingLogBody` — 一覧の中身だけを描き直す（検索を打つたびに画面全体を作り直さないため）
- 16432: `renderAlcohol`
- 16634: `getSoberTime`
- 16648: `removeDrink`
- 16658: `adjustDrinkWater` — 飲酒項目ごとの水分（1単位=100ml=0.1L）を増減し、飲水量(d.water)にも反映
- 16671: `recordEnd`
- 16672: `clearEnd`

### 追加・編集モーダル（16674行〜）

### 🍶 お酒の記録（テイスティングノート）（16675行〜）

- 16688: `tastingOf`
- 16689: `hasTasting`
- 16691: `roundHalf` — 星の値は0.5刻み（0.5〜5.0の10段階）。範囲外・半端な数はここでそろえる
- 16694: `cleanTasting` — 「お酒との近さ」はノンアル（度数0%）のときだけの項目なので、度数が入っていれば落とす。
- 16703: `starsLabel` — 文字で書くときは「★4.5」。0.5刻みなので星の数だけでは半分を表せないため数で添える
- 16704: `nearLabel`
- 16707: `starPicker` — 同じ値をもう一度押すと消す。onPick を渡さなければ表示だけ（読むだけの場所で使う）
- 16726: `renderAddDrinkModal`
- 16882: `renderEditEndModal`

### ログタブ（16901行〜）

### 分析ハブ（サブタブ：日次・週次／睡眠／トレーニング／総合分析／AI分析）（16902行〜）

- 16904: `dayRoutineStats` — その日のルーティン達成状況（除外を除いた実達成率）
- 16915: `heatColor`
- 16924: `overallDoneOnDay` — その日、除外を除く全ルーティンを達成したか
- 16931: `overallSkipDay` — その日のルーティンが全部「除外」だった日（連続には数えない・途切れさせもしない）（v15.108）

### ストリーク（連続達成）＋保護（月1回まで未達成を許容）（16932行〜）

- 16936: `computeStreakProtected` — あれば1回だけ許容して継続（保護日は日数に加算しない）。
- 16953: `currentOverallStreak` — 現在の連続達成（今日が未完了でも「まだ失敗ではない」ので昨日から数える）
- 16959: `bestOverallStreak` — 直近days日での最長連続（保護ルール込み・振り返り用）
- 16971: `maybeCelebrateStreak` — マイルストーン到達をお祝い（達成時に一度だけ）

### 達成ハブ（達成・未来投資）（16980行〜）

- 16981: `renderAchieveHub`

### if-thenプランニングハブ（実行意図：つまずく場面の先手を決めておく）（16991行〜）

- 16992: `renderIfThenHub`

### つながりハブ：つながり習慣＋週次ふりかえり（17001行〜）

- 17002: `renderConnectHub`

### 動機づけ面談（MI）ハブ：動機のものさし＋チェンジトーク・ジャーナル（17012行〜）

- 17013: `renderMotivationHub`

### 未来投資パネル（我慢／未来につながる行動を回数・金額で集計）（17029行〜）

- 17030: `renderInvestPanel`
- 17231: `investSpendCard` — 🎁 貯金を使う（ご褒美で使った額を残高から引く）カード。達成サブタブに設置
- 17272: `renderAchievement`

## 📈 履歴（分析タブ）：睡眠とトレーニングを過去にさかのぼって見る（17473行〜）

- 17476: `miniBars` — 小さな棒グラフ。arr=[{ds,v,t}] を古い順に。zero:true で0起点、false なら最小値の少し下を底にする
- 17499: `histPeriodRow` — 期間の切り替え（7日/30日…）
- 17511: `histStatCells` — まとめの数字を横並びに。cells=[[値,ラベル,色],…]
- 17519: `histChips` — 指標の切り替えチップ

### 🛏 睡眠履歴（17530行〜）

- 17532: `sleepHistBars`
- 17540: `renderSleepHistory`

### 🏋️ トレーニング履歴（17582行〜）

- 17584: `trainHistBars`
- 17591: `goToTrainingDay`
- 17592: `renderTrainHistory`
- 17689: `renderAnalysisHub`
- 17722: `modeStatPeriod` — 未来の日は含めない（1日あたり平均が薄まらないようにするため）。
- 17753: `periodRangeTabs` — 期間の切替タブ（1日／1週間／1ヶ月）と ‹ › のナビ。分析カードで共用する。
- 17760: `periodNavRow`
- 17775: `modeSessionListBox` — 期間の端で切れたセッションは（前から）／（先へ）を添えて、途中で切れていることが分かるようにする。
- 17804: `modeCheckBox` — 🩺 記録の点検：重なりが見つかったら知らせる（直し方は点検画面でひとつずつ選ぶ）。無ければ null
- 17821: `renderModeStatCard`
- 17943: `modeDayMetrics`
- 17954: `modeConditionInsights`
- 17978: `renderModeInsightCard`
- 18007: `renderModeDaySection` — 日別セクション：1日1行の24時間帯（いつどのモードだったか）。タップでその日の内訳を展開。
- 18058: `renderSelfLogCard` — 回数・合計/平均の所要時間・心の調子の before→after・直近のメモを表示する。
- 18114: `renderLog`

### 分析タブ（18217行〜）

### 週次レポート（18218行〜）

- 18220: `renderWeekly` — 週の推移（元・週次分析）。日次ログに統合したので、外枠の余白は持たせない。
- 18393: `renderScoreTrend` — 体調スコアの推移（時系列）カード。30日/12週/12ヶ月で平均スコアの変化を表示
- 18490: `anaBlockOf`
- 18492: `anaScoreModel`
- 18506: `anaDayScore`
- 18507: `anaLogAdj`
- 18509: `anaTCrit` — t分布の両側95%点（表を直線で補間）
- 18515: `anaDesc`
- 18523: `anaLevel`
- 18525: `anaCompare` — 2グループの平均の差（a−b）。ばらつきが0でも割れるよう、分散の下限を 0.25（標準偏差0.5点）に置く
- 18532: `anaLevelChip`
- 18536: `anaSigned`
- 18538: `anaVerdictRow` — 比べた結果の1行（「AはBより +0.8点」＋信頼度）
- 18548: `anaGroupRows` — グループごとの平均（棒）と95%の範囲（細い線）。3件未満の行は薄くして「少ない」と出す。
- 18565: `anaGroupCard`
- 18580: `anaPrevDs`
- 18581: `anaHasDay`
- 18582: `anaShiftOf`
- 18583: `anaModeHoursFirst`
- 18610: `anaFactorDef`
- 18612: `anaInv` — 小さな行列の逆行列（ガウス・ジョルダン）。p は十数個まで
- 18624: `anaDayTable` — 日ごとの表（y＝その日の体調、x＝各要因）。days を指定すると直近その日数だけ
- 18637: `anaModel` — リッジ回帰。戻り値 {n, effects:[{k,label,icon,how,unit,beta,se,t,level,eff,effSe,nObs,impact}], re…
- 18691: `anaBestModel`
- 18717: `anaThreshold` — 差がいちばんはっきりする値を探す。たくさんの値を試すぶん偶然の差が出やすいので、t を 1.25 で割って厳しめに判定する。
- 18733: `anaThresholdText`
- 18739: `anaEffectText` — 1行の説明（「1時間多く眠ると +0.8点」）
- 18744: `anaFoods` — 品目が多いほど偶然大きな差が出るので、両側4日以上ある品目だけ・差は日数に応じて小さめに見積もる（×n/(n+6)）。
- 18762: `anaFoodCard`
- 18792: `saveAnaChanges`
- 18793: `addAnaChange`
- 18798: `removeAnaChange`
- 18799: `anaChangeResult`
- 18817: `anaSummaryText` — AI に渡す「アプリで計算した分析結果」（AI には解釈と提案だけを頼み、傾向の読み取りはこちらの計算に揃える）
- 18852: `anaChangesCard`
- 18898: `anaNightModeMins` — 夜の時間帯（ds-1 の 18:00〜ds の 6:00）に重なったモードの分数
- 18903: `anaDayModeMins`
- 18905: `anaModesFrom`
- 18906: `anaWdAt`
- 18907: `anaCraveMax`
- 18938: `anaRecentDays`
- 18940: `anaDrivers` — 手前の原因：結果を「〇〇」にして同じ仕組み（リッジ回帰・信頼度）で調べる
- 18947: `anaChangePoint` — 変わり目：直近180日の〇〇の推移で、前後の平均の差がいちばんはっきりする日を探す（前後14日以上・t を2で割って厳しめに）
- 18978: `anaDriverValText`
- 18986: `anaFit` — 汎用の当てはめ（結果 y を列 X で説明）。列は標準化してリッジ（λ=1）。戻り値は列ごとの係数（元の単位あたり）と標準誤差
- 19003: `anaMediators` — 途中の変化（経路）の候補：その日の気分・飲酒欲求・体調状態（その日の記録のうち、その状態が付いた割合）
- 19019: `anaMediation` — a＝〇〇が途中の変化に与える影響、b＝途中の変化が体調に与える影響（〇〇もそろえる）、間接効果＝a×b（Sobel の標準誤差で信頼度）
- 19043: `anaByBlock` — 効く時間帯：時間帯ごとの体調（補正済み）を結果にして同じ要因で当てはめ、〇〇の効果を比べる
- 19055: `anaWhy` — なぜ？の中身を1回分まとめて計算（行を開いたときだけ・キャッシュ）
- 19064: `anaAskWhyAI` — 🤖 一般的な仕組み（AI）：記録で確かめたことはアプリが出し、AI には「一般に知られている仕組み」だけを書いてもらう
- 19079: `anaWhyBox` — 行を開いたときの「なぜ？」の表示
- 19146: `anaFactorDetail` — 行をタップすると、その要因のグループ別の平均（詳しい内容）が開く。
- 19160: `anaRankingCard`
- 19228: `renderAnalysis`
- 19566: `aiTagChip`
- 19567: `renderAIAnalysisCard`
- 19619: `buildAnalysisContext` — 総合分析の入力コンテキスト（データ部分）を組み立てる（初回分析・対話で共有）
- 19644: `buildModeContext` — AIに渡す「生活モード（時間の使い方）」の要約。1日平均・構成比・目標達成・日別内訳。
- 19668: `runAI`
- 19704: `aiAnalysisChatSend` — 総合分析の対話（データを踏まえた自由な質問応答）

### AIに質問（単体チャット）：アプリ内データを幅広く参照して事実ベースで答える（19718行〜）

- 19728: `qaNorm` — ④ 質問に期間（先月・9月・先週の土曜…）があれば、その期間の1日ごとの記録を詳しく渡す（qaRange）。
- 19731: `qaDsOf`
- 19735: `evRemindOf` — 時刻の無いもの（終日の予定・TODO・目標・時刻なしの定期ルーティン）は今までどおり時刻：remind={t:"HH:MM", note?}
- 19739: `fmtRemindBefore`
- 19741: `remindNorm` — 形をそろえる：relative＝「◯分前」の形（時刻だけの古い印は、予定の開始時刻 startMin との差にする）／そうでなければ時刻の形
- 19750: `remindBox` — o.defT()＝時刻の形で印を付けたときに入れる時刻・o.key＝どの欄か（data-remindkey）
- 19794: `ctRemindStarts` — 1つでもあれば「予定の時間／◯分前」で選べる。全部同じ時刻ならその時刻を返す（違えば null＝日によって変わる）
- 19801: `ctRemindRelative`
- 19802: `ctRemindStart`
- 19804: `remindStored` — 保存する形（メモが空なら note を持たない）。印なしは undefined（項目ごと消える）。relative＝◯分前の形で持つ
- 19806: `evRemindLabel`
- 19808: `qaEvText`
- 19812: `qaRecordDays`
- 19820: `qaRecords`
- 19859: `qaKeywords` — それが無いときだけ、ひらがなのかたまりを助詞で区切って使う
- 19872: `qaSearch`
- 19891: `qaRange` — 質問の期間：今日・昨日・今週・先週・今月・先月・今年・去年・M月・M月D日・M/D・N日前・N週間前・Nヶ月前
- 19915: `qaHitLine`
- 19917: `qaHitsBox` — 根拠の一覧（回答の下）：タップでその日へ。予定はその日の予定、ほかは日記
- 19937: `qaDateLine`
- 19967: `buildQAContext`
- 19993: `aiQAChatSend`
- 20015: `renderAIHub` — ✨は蓄積データからの総括、💬は個別の疑問。順に並べると「まず全体、次に深掘り」で読める。
- 20021: `renderAIQACard`
- 20034: `renderAIChat` — AIチャットUI（分析・スケジュール共用）

## エクスポート・インポート（全データ対応）（20062行〜）

- 20067: `downloadJSON` — iPhone の Safari は、押した直後に URL を消すと保存されないことがあるので、少し待ってから消す
- 20073: `exportData`
- 20077: `exportDataInner`
- 20085: `buildBackupPayload` — バックアップの中身（手動の書き出しと ☁️ConoHa 同期で共通）

## ☁️ ConoHa 同期（v15.69）：第1段階＝自動でサーバに預ける／第2段階＝別の端末（PCなど）で読み込む（20168行〜）

- 20175: `getSyncCfg`
- 20176: `setSyncCfg`
- 20177: `syncReady`
- 20178: `syncDefaultDevice`
- 20180: `syncMarkDirty`

### 双方向の同期（v15.70）：項目ごとの「最後に変えた時刻」を持ち、両方の端末で変えたときは新しいほうを残して混ぜる（20187行〜）

- 20192: `syncUnits` — 時刻は端末ごとに _syncstamps（{ユニット:変えた時刻}）。消したユニットも消した時刻を残す（消したことも新しいほうが勝つ）。
- 20211: `syncElKey` — 一覧の1件を見分ける鍵：uid → t（記録した時刻）→ 中身そのもの（食べたものの名前など）
- 20213: `syncElTime` — 一覧の並び：時刻のあるものは時刻順（翌日のものは後ろ）、ないものは入れた順
- 20218: `syncBuild` — ユニットから中身を組み立て直す（syncUnits の逆）
- 20237: `getSyncStamps`
- 20241: `saveSyncStamps`
- 20249: `syncStampNow` — 前に見たときと比べて、変わった・消えたユニットに今の時刻を付ける（はじめては基準を覚えるだけ）
- 20259: `syncStampSoon`
- 20261: `syncDupSig` — 重複を見分けるしるし：種類・名前と時刻（時刻のない記録は重複を見ない）
- 20269: `syncArchKey` — 年ごとに ConoHa に置いている年の記録のユニットか（logs / dailies / todos / modeLog の日付から）
- 20270: `syncMerge`
- 20293: `_hex`
- 20295: `syncDeriveKeys` — 合言葉 → 暗号の鍵（端末の中だけ）とサーバに見せる値。どの端末でも同じ合言葉なら同じ値になる
- 20301: `syncAesKey`
- 20303: `syncStreamBytes`
- 20305: `syncEncode` — 形式："HS1"＋圧縮(1)/なし(0)＋IV(12)＋暗号文
- 20312: `syncDecode`
- 20319: `syncFetch`
- 20324: `syncErrMsg`
- 20326: `syncUpload` — 今のデータを送る。force＝別の端末の新しいデータがあっても、この端末の内容で上書きする（前の版はサーバに残る）
- 20353: `syncMeta`
- 20355: `syncDownload` — サーバのデータ（id があればその版）を取ってきて、中身を返す
- 20363: `syncMergeFromServer`
- 20380: `syncApply` — asChange＝この端末の変更として扱う（過去の版に戻したとき：戻した所に今の時刻を付けて、次に送ると他の端末でも勝つ）
- 20398: `syncPullInteractive`
- 20412: `syncPutArchive` — 年ごとに書き出した記録（アーカイブ）を ConoHa にも預ける（版とは別の、消えない場所。暗号化は同じ）
- 20422: `syncListArchives`
- 20423: `syncGetArchive`
- 20429: `syncViewRemote` — ConoHa の過去の版・年ごとの記録を「見るだけ」で開く
- 20435: `syncMergeArchiveInteractive`
- 20443: `fmtSyncTime`
- 20445: `syncAutoTick` — 毎分：変更があってから2分たったら送る（失敗が続くときは5分あける）
- 20454: `syncCheckRemote` — 開いたとき・画面に戻ったとき：サーバの方が新しければ読み込む（この端末に送っていない変更があれば聞く）
- 20470: `syncPeriodicCheck`

## 📨 Claude からの提案（限定書き込み・v15.78）：Muse が propose.php に置いた暗号化され…（20487行〜）

- 20495: `propUrl`
- 20496: `propFetch`
- 20500: `propLoad`
- 20501: `propSave`
- 20502: `getPropCache`
- 20503: `getPropDone`
- 20504: `markPropDone`
- 20506: `propPeriodKeyOk` — 期間キーがアプリの形か（pkParse で読めて、中身も正しい）
- 20517: `_propStr`
- 20518: `_propInt`
- 20520: `propCheckOp` — 1つの op を確かめて、受け付ける項目だけにした形を返す（だめなら {err}）。dup＝もうあるので反映しない
- 20566: `propShopDup` — 買物リストに同じ文面の、まだ買っていない項目があるか
- 20568: `propValidate` — 提案全体を確かめる → {ok, ops:[{op,dup}], reason, err}
- 20581: `propRefresh` — サーバの保留中の一覧を見て、新しい提案を取ってくる（同期のついで）
- 20605: `propItems` — 表示用：今のデータで確かめ直した提案の一覧（反映待ち）と、読めない・形が違うもの
- 20611: `propPickedColor` — 🎨 提案の予定に自分で選んだ色（提案ID→操作の番号→色。端末の中だけ・決めたら消す）（v15.94）
- 20612: `propDecide`
- 20654: `propDeleteBad`
- 20661: `propOpText` — 提案の1つの操作を読みやすく
- 20671: `proposalsCard` — ホームの「📨 Claude からの提案」カード（反映待ちがあるときだけ）
- 20712: `renderSyncPanel` — ⚙設定のカード
- 20831: `importData`
- 20854: `backupSummary`
- 20867: `applyBackupPayload` — バックアップの中身を今のデータに反映する（手動の読込と ☁️ConoHa から読み込むで共通。今のデータは上書き）

### バックアップの閲覧（読み取り専用・現在のデータは上書きしない）（20950行〜）

- 20952: `viewBackupFile`
- 20962: `viewBackupPayload` — バックアップの中身を「見るだけ」で開く（今のデータは保存も上書きもしない）。ファイルからと ☁️ConoHa から（過去の版・年ごとの記録）で共通
- 21017: `exitBackupView`
- 21026: `renderAddNapModal`
- 21075: `renderAddAwakeModal`
- 21117: `recentMedNames` — 過去に記録した薬名（よく使う候補）
- 21124: `renderAddMedModal`
- 21174: `renderTemptationModal` — 🚪 外に飲みに行きたくなったら押す「踏みとどまりボタン」
- 21308: `renderAddEjacModal`
- 21370: `renderEditSessionModal`
- 21421: `renderCustomTodoModal`
- 21729: `renderEditCheckTimeModal`

### 🕒 モードの時間を直すモーダル（21762行〜）

### 🕒 モードの時間を挿入するモーダル（21765行〜）

- 21767: `openModeInsert` — 記録し忘れた時間を後から埋めたり、長いモードの途中に別のモードを差し込む。
- 21780: `renderModeCheckModal` — 🩺 モードの記録の点検：見つかった問題をひとつずつ、どう直すか選ぶ
- 21851: `renderModeInsertModal`
- 21939: `openModeTimeEdit`
- 21948: `renderModeTimeModal`
- 22078: `renderEditTimerModal`

## 起動（22129行〜）

### 入力画面（モーダル）の外側を押したとき（v15.129）（22162行〜）

- 22167: `isTypingEl`

### 入力中は、同期などの裏の描き直しを待つ（v15.129）（22174行〜）

- 22177: `isEditingNow`
- 22178: `bgRender`
- 22236: `updateNowLine` — 現在時刻ラインだけを再描画なしで自動更新（30秒ごと）
