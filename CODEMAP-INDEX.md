# CODEMAP-INDEX — health.html の関数・区切りの一覧（自動生成）

> **手で直さない。** `node tools/codemap-index.js` で作り直す（v15.135 時点・トップレベルの関数 1253 個）。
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
- 1839: `updateHeaderDynamic`

### ヘッダー（1875行〜）

- 1877: `headerModeStrip` — ヘッダーの「今のモード」帯（日付の上に常時表示）。タップでそのモードの画面、🔀で切替画面。
- 1912: `renderHeader`
- 2024: `prevDate`
- 2031: `nextDate`

### ウィジェットの表示項目（ユーザーが表示/非表示を選べる）（2039行〜）

- 2065: `getWidgetSections`
- 2066: `wSecOn`
- 2067: `saveWidgetSections`
- 2069: `widgetOrder` — 表示順（保存済みの順＋未登録の新項目は末尾）
- 2076: `saveWidgetOrder`
- 2077: `moveWidgetSection`
- 2078: `widgetSectionLabel`

## 就寝リズム（就寝ドリフト対策）（2080行〜）

- 2083: `getSleepGoal`
- 2084: `saveSleepGoal`
- 2085: `sleepTol`
- 2086: `cdLeadMin`
- 2087: `windLeadCommon`
- 2089: `windLeadForShift` — v15.107：直ごとの寝支度リード（sleepGoal.windLeadByShift={s1,s2,off,off2}・無い直は共通）
- 2090: `windLeadMin`
- 2092: `sleepGoalByShift` — 睡眠目標が直別か（byShift または 連動先の睡眠パターンがbyShift）
- 2094: `bedTimeForShiftKey` — 各直の就寝時刻 {H,M}（連動パターン→byShift設定→共通の順）
- 2099: `bedTimeCommon`
- 2101: `syncWindPattern` — 寝支度パターンの時刻を「就寝目標−リード」へ自動同期（直別なら各直で）
- 2115: `sleepNightDay` — 就寝の「夜」を所有する日：午前中（0〜11時）はまだ前夜の続きなので前日を指す
- 2116: `windTargetNightMin`
- 2117: `windCountdownMin`
- 2118: `toNightMin`
- 2119: `bedFloatToNightMin`
- 2120: `fmtHM`
- 2122: `sleepTargetForDate` — その日の就寝/起床目標（直別が有効ならその日のシフトで、無ければ共通）
- 2128: `bedTargetNightMin`
- 2130: `recentBedNights` — 直近days夜の実就寝（夜基準分＋その夜の目標とのズレdev）。昨夜(=昨日のbedTime)から過去へ
- 2132: `bedDrift` — ドリフト（目標より遅い方向のズレdevが増えている＝diffが正）
- 2138: `bedStreak` — 目標±許容内に寝た連続夜数（その夜の目標で判定）
- 2140: `bedCountdownMin` — 今夜の就寝までの分（負=超過）。今日のシフトの目標で
- 2141: `windDownAt`
- 2145: `startWindDown` — 新しく記録したときだけ true を返す。
- 2154: `saveWindDownTime` — 0〜11時の指定は「その夜の翌日」＝日付をまたいだ深夜として扱う。
- 2166: `openWindEdit` — 🛏 寝支度の時刻を編集するUIを開く（いまの記録値を初期値にする）
- 2170: `goToSleepSettings`
- 2172: `sleepRhythmSettingsCard` — 就寝リズムの設定カード（設定画面に配置）。目標の入力フォーム
- 2255: `sleepRhythmCard` — 就寝リズムカード（full=生活記録：推移まで／compact=ウィジェット）※設定は設定画面
- 2381: `backupDaysAgo` — 最終バックアップからの経過日数（未実施は null）

## 🌙 睡眠前モード（寝支度を始めると全画面で起動する専用画面）（2388行〜）

- 2393: `routineGroupItems` — 指定グループ（例 "night" / "morning"）に割り当てたルーティン項目を、ルーティンと同じ並び順で返す
- 2400: `itemModes` — 表示するモードは複数選べる（modes:[…]）。mode は先頭のモード（旧版との互換のため一緒に持つ）
- 2401: `setItemModes`
- 2402: `routineItemsForMode`
- 2408: `routineModeSections` — 未所属の項目は最後に「その他」としてまとめる。 -> [{key,title,color,items}]
- 2421: `windDownChecklistItems`
- 2423: `toggleTodoQuick` — 汎用の「完了/未完了」トグル（チェック式・タイマー式の両対応。睡眠前モード用の簡易版）
- 2441: `sleepModeTick` — 時計を1分ごとに更新（睡眠前モード起動中のみ）
- 2446: `exitSleepMode`
- 2448: `sleepModeEntryCard` — 睡眠前モードの入口カード（寝支度中〜就寝記録まで表示）
- 2461: `renderSleepMode`

## 🧭 セルフモード（気分・状態の切り替え支援）— 睡眠前モードの汎用版（2595行〜）

## 🕒 ライフモード（常に1つの生活モードに属し、時間を記録する）（2608行〜）

- 2639: `isCareMode` — ケアモード（時間は計測するが「いつもの生活」ではないモード）かどうか
- 2640: `getLifeModes`
- 2646: `migrateModeOrder`
- 2658: `migrateSeikatsuMode`
- 2686: `saveLifeModes`
- 2687: `lifeModeDef`
- 2689: `migrateLifeModes` — 既存の保存済みモード一覧に、新しい既定モード（朝/飲み/睡眠前など）を不足分だけ補完
- 2691: `getModeLog`
- 2695: `saveModeLog`
- 2696: `currentModeSession`
- 2697: `currentLifeModeKey`
- 2700: `dayCutoffH` — 就寝を記録し忘れた場合の安全弁として、フォールバック時刻（既定12:00＝正午）以降は当日にする。
- 2703: `activeDay` — 起床を記録しないままでも、dayCutoffH（既定12時）を過ぎたら当日にする
- 2710: `nightDayOf` — その時刻の「夜」の日（就寝・中途覚醒を持つ日）と「朝」の日（起床を持つ日）。正午より前は前の晩の続き
- 2711: `wakeDayOf`

### 🔊 Alexa連携（2712行〜）

### 名前付きトリガー（2722行〜）

- 2724: `getAlexaTriggers` — 「照明を落とす」のように名前を付けて1つ作っておき、モード・予定・就寝目標などから選ぶ。
- 2725: `getAlexaModes`
- 2726: `getAlexaSleep`
- 2727: `alexaTrigger`
- 2728: `alexaTriggerReady`
- 2729: `newAlexaTriggerId`
- 2730: `addAlexaTrigger`
- 2731: `setAlexaTrigger`
- 2732: `removeAlexaTrigger`
- 2738: `saveAlexa`
- 2743: `migrateAlexaHooks` — 旧い形（モードごとにURLを直接持っていた）を、名前付きトリガーへ移す
- 2759: `alexaRelayUrl`
- 2760: `alexaUsingRelay`
- 2762: `alexaCall` — 叩く。done({ok,msg,body,status,blind}) で結果を返す（そのまま叩くときは blind=true＝結果が分からない）
- 2785: `alexaFireMode` — モードに入ったとき。起動直後の自動復帰では鳴らさない（開くたびに鳴ってしまうため）
- 2795: `switchLifeMode`
- 2804: `noteWakeOnLeaveSleep` — 夜中に🏠生活などへ一時的に移っただけ（トイレ等）では起床にしない（そのあと睡眠へ戻ることがあるため）
- 2814: `recordSleepAwakening` — 夜中に目が覚めて落ち込み・さみしいモードを使った時間は、眠れていない時間だから。
- 2873: `awakeDayOf` — 中途覚醒は「その夜の日」（就寝と同じ日）に持つ（v15.34。以前は目が覚めた朝の日）
- 2876: `noteAwakeOnCareEnter` — 手で先に押してあればそちらを使う。睡眠へ戻ると上で締め、朝などへ出たら起床なので消す。
- 2890: `getModeGoals` — モード別の「1日の目標時間（分）」。0/未設定なら目標なし
- 2891: `saveModeGoals`
- 2894: `modeGoalOf` — 古い形（数値ひとつ＝これ以上）もそのまま読めるようにしておく。
- 2900: `modeGoalMin`
- 2901: `modeGoalMax`
- 2902: `setModeGoal`
- 2909: `modeGoalStatus` — 目標に対していまどうか。以上／以下のどちらを外しているかまで返す
- 2915: `modeGoalLabel`
- 2921: `nonCareModes` — 既定モードにできるのは「いつもの生活」側のモードだけ（ケアは除く）
- 2922: `getDefaultMode`
- 2926: `modeUsesTags`
- 2927: `getModeTags`
- 2932: `saveModeTags`
- 2933: `currentModeTag`
- 2936: `setCurrentModeTag` — そこまでの時間を前のタグのまま残すため、セッションをその場で区切って新しく始める。
- 2944: `modeTagTotalsForDay`
- 2950: `modeTagTotalsForRange`
- 2951: `setDefaultMode`
- 2952: `ensureActiveMode`
- 2954: `gohomeComplete` — 帰宅ルーティン（gohomeグループ）が全て完了しているか。項目が無ければ完了扱い
- 2955: `endLifeMode`

### 🕒 モードの時間を直す（2956行〜）

- 2963: `modeSessionBounds` — その境目を動かせる範囲と、一緒に動く隣のセッションを返す
- 2981: `setModeSessionTime` — 実際に動かす。範囲外なら理由を返して何も変えない

### 🛏 寝支度スタート ↔ 🌙睡眠前モードの開始 を同じ時刻に保つ（2989行〜）

- 2994: `nightDayOfTs` — その時刻が「どの夜のもの」か。正午より前は前日の夜（深夜＝その夜の続き）
- 2996: `sleepprepSessionForNight` — その夜の睡眠前モードのセッション（いちばん新しいもの）
- 3002: `syncWindDownFromMode` — モードの開始を直した → 寝支度スタートも同じ時刻にする
- 3012: `syncModeFromWindDown` — 前後のモードとぶつかって動かせなかったときは、その理由を返す（記録自体は残す）
- 3029: `insertModeSession` — 終わりが「いま」に届くときは、その挿入が進行中のモードになる。
- 3063: `mergeAdjacentModes` — 隣が同じモードになったらつなげ、1秒未満の切れ端は捨てる（無駄な切り替えを残さない）
- 3080: `deleteModeSession` — 消したのが進行中なら、前のモードが進行中に戻る。

### 🕒 モードの記録の点検（3093行〜）

- 3102: `modeFixDefault`
- 3104: `modeOverDays` — 1日の合計が24時間を超えている日
- 3113: `modeLogProblems`
- 3139: `applyModeLogFixes` — 選んだ直し方を当てる。choices={問題id:選択肢}（省略は既定）。返り値＝直した件数
- 3175: `zeroModeSessions` — 1分未満で終わっている記録（一覧で「0分」に見えるもの）をまとめて消す
- 3176: `cleanupZeroModes`
- 3195: `resolveModeTime` — 0時をまたぐモード（睡眠など）でも「前日にする」のような操作が要らない。
- 3208: `nextModeAfter` — このモードを終えたら次に入るモード（ボタンに行き先を出すために使う）
- 3218: `nextModeLabel`
- 3220: `prevNonCareSession` — 進行中セッションより前にいた「ケアでない」モード（ケアを終えたら元いた生活へ戻すために使う）
- 3226: `finishLifeMode` — モードを終了する。次モードが決まっていればそこへ自動で切り替える（決まっていなければ既定モードへ戻る）
- 3240: `isPeek` — 時間は記録されず、モードを終える/切り替える操作はプレビュー中は出さない。
- 3241: `closePeek`
- 3247: `peekDisabled`
- 3257: `careQuickRow` — ケアを終えると直前のモードへ自動で戻るので、押しても居場所は失われない。
- 3276: `peekBanner`
- 3290: `openLifeMode`

### 自動切替（勤務シフト起点。手動切替は次の境界まで優先）（3310行〜）

- 3311: `autoModeKey`
- 3318: `saveAutoState`
- 3320: `autoModeTick` — 実行：勤務境界をまたいだら自動でモードを切替。true を返したら再描画が必要

## 🔔 セルフスイッチ・ナッジ（今の状態に合わせて切り替えを提案）（3340行〜）

- 3343: `getWakeGoal`
- 3344: `saveWakeGoal`
- 3345: `wakeGoalMinsFor`
- 3346: `moodCheckMin`

### 🔔 通知（切り替え提案）の項目と設定（3347行〜）

- 3371: `nudgeDef`
- 3373: `fmtMinLabel` — 分 → 「90分」「3時間」「1時間30分」
- 3374: `getNudgeRules`
- 3379: `nudgeOn`
- 3381: `nudgeNum` — その項目の時間設定（分）。未設定なら既定値
- 3386: `setNudgeNum`
- 3393: `setNudgeOn`
- 3395: `sleepNudgeLead` — 就寝の提案を出し始める「目標の何分前から」。未設定なら就寝リズムのカウントダウンに合わせる
- 3397: `quietHours` — 端末通知を鳴らさない時間帯（バナーは出る）。from==to なら無効
- 3398: `inQuietHours`
- 3403: `notifyRepeatMin`
- 3404: `nudgeCfgPayload`
- 3405: `applyNudgeCfg`
- 3406: `saveNudgeCfg`
- 3408: `canNotify` — 端末通知（ローカル通知）。サーバなしのためアプリ起動中/バックグラウンド中のみベストエフォート
- 3409: `requestNotify`
- 3413: `fireNudgeNotification`
- 3422: `nudgeNotifyTick` — 「通知を出さない時間帯」の間は鳴らさない（アプリ内のバナーは今までどおり出る）
- 3434: `getNudgeState` — 当日・トリガー別の snooze/dismiss/answered 状態
- 3435: `saveNudges`
- 3436: `nudgeR`
- 3437: `nudgeActive`
- 3438: `snoozeNudge`
- 3439: `dismissNudge`
- 3442: `mealKeyFromTitle`
- 3448: `mealRoutineDone`
- 3450: `scheduledMealsForDay` — その日の予定から食事の予定時刻を集める（同じ食事は最も早い予定を採用）。{key,startMin,label}[]
- 3458: `currentMealDue` — 予定時刻を過ぎて未記録の食事があれば返す（予定時刻〜+2時間の間だけ提案）
- 3465: `evalNudges` — 全ルールを評価して最優先の1件を返す（なければ null）
- 3492: `afterMoodRecorded` — （絵文字5択だった頃と同じしきい値。1〜10 のうち 4以下＝落ち込み、10＝たかぶり）
- 3498: `nudgeBanner`
- 3529: `modeTotalsForDay`
- 3531: `modeTotalsForRange` — 複数日のモード別時間を合算（キー→ミリ秒）
- 3535: `modeSessionsForRange` — 合計は modeTotalsForRange と一致する。
- 3550: `modeSegmentsForDay` — その日(0〜24時)を、選択していたモードで切り出したセグメント。予定タブの色帯と日別集計で共用。
- 3561: `routineItemSec` — ルーティン項目の当日の計測秒（タイマー式：セッション/開始終了の合計。実行中は現在まで加算）
- 3564: `openRoutineTimeEdit` — モード画面からルーティンの記録時刻を直す（タスクタブと同じ画面を開く。vd はモード画面の日＝state.rtEditVd）
- 3575: `rtTimeChip` — 「7:30 ✏️」のような小さい時刻ボタン（押すと時刻を直す画面）
- 3577: `routineItemRow`
- 3645: `lifeTick`
- 3647: `renderModeSwitcher` — フルスクリーン：モード切替画面（生活モード＋ケアモード＋編集）
- 3694: `renderModeEditor`
- 3749: `notifyNumField` — ①全体のON/OFF ②端末通知 ③通知を出さない時間帯・再通知の間隔 ④項目ごとのON/OFFと時刻・分
- 3757: `nudgeRuleCard` — 1項目ぶんのカード（ON/OFF＋その項目の時間設定）
- 3810: `renderNotifyPanel`
- 3818: `renderNudgeConfig`
- 3874: `addWaterGlass` — 💧 水を1杯（0.2L）足す。モード画面のボタンはどれもこれを使う
- 3875: `addWaterL`
- 3877: `appendModeWater` — 💧 飲水量（v15.110）：どのモード画面にも同じ行を出す（保存先は日記の飲水量 daily.water と同じ）
- 3891: `openAddDrink` — 🍺 飲み物の追加画面を開く（アルコールタブと同じ）。nextDay＝翌日扱いで記録する（深夜0時すぎの基準日ずれ）
- 3896: `openFoodFor` — ・品目名の一覧（foods）に無くても、食事ごとの記録（foodLog）にある品目は選んだ状態にする
- 3903: `openFoodRecord`
- 3905: `foodMerge3` — 自分の変更（開いた時点 base → 画面の draft・sel）を、いまの記録 cur に重ねる。返す {log, foods}
- 3919: `foodRebase` — 記録画面を開いている間に同期などで記録が変わったら、画面の中身を最新に合わせ直す（自分の変更は残す）

### 🧘 瞑想タイマー（🛋休息モード）（3927行〜）

- 3935: `timerVibrate`
- 3936: `medChime`
- 3943: `medStart`
- 3951: `medStop`
- 3952: `medFinish`
- 3958: `medEnsureTick`
- 3968: `openEditDrink` — 飲み物の記録を編集画面で開く（アルコールタブ・🍶飲み/🍻外飲モードの一覧で共通・v15.131）
- 3969: `drinkRecordList`
- 3988: `meditationTimerCard`
- 4009: `lifeActionBtn`
- 4011: `lifeRoutineChecklist` — 指定した項目リストを1枚のチェックリストカードとして描画（見出し・達成数・合計時間つき）
- 4026: `ctShowModes` — v15.108：「表示するモード」（ct.showModes）を選んだものは、そのモードに出す（選んでいなければ既定モード）
- 4027: `ctInMode`
- 4028: `customTodosForMode`
- 4049: `modeCustomTodoRow` — 定期ルーティンの1行（チェック式＝✓トグル／時間計測式＝▶開始・⏹停止）。予定タブにあったものと同じ操作。
- 4109: `appendModeRoutines` — そのモードに割り当てられたルーティンを、まとめごとのカードにして inner に追加する
- 4123: `appendModeCustomTodos` — 🔁 定期ルーティン（このモードに割り当てた分）をカードにして追加
- 4134: `modeTagPicker` — 🏷 モードのタグを選ぶカード（交流モードなど）。その場で追加・改名・削除もできる。
- 4172: `renderLifeScreen` — 背景のグラデーションは上が半透明なので、下に #0b1120 を敷いて後ろのアプリ画面が透けないようにする
- 4320: `getSelfChecksCfg`
- 4325: `saveSelfChecksCfg`
- 4327: `selfChecklistCard` — モードのチェックリスト（表示＋その場編集）。チェック状態は state.selfChecks に添字で保持（モード起動ごとにリセット）
- 4364: `getSelfModeLog`
- 4365: `saveSelfModeLog`
- 4367: `enterSelfMode` — resume=true（既に進行中のモードを開き直した）のときは、経過時間・チェック・待ちタイマー・メモ・気分を引き継ぐ
- 4380: `selfModeStartAt` — 開き直しやアプリ再起動でもリセットされないようモードセッションの開始時刻を使う。
- 4386: `exitSelfMode` — opts.keepMode＝モードの時間は終わらせない（このあと自分で次のモードを選ぶとき。選んだ時点で朝の時間が終わる）
- 4413: `leaveSelfScreen` — ヘッダーの現在モードバーからいつでも戻ってこられる。
- 4417: `selfModeTick`
- 4421: `breathingGuide`
- 4432: `selfCondHour` — 記録先は基準日(activeDay)の「現在の時刻」。
- 4436: `selfCondDay` — 「前日の同じ時刻」（＝24時間前）に入ってしまうため、ここでは必ず実際の日付を使う。

### 💓 脈拍（任意）：数字を入れるか、15秒のタイマーで測る（4437行〜）

- 4442: `pulsePhaseAt`
- 4443: `pulseStart`
- 4444: `pulseStop`
- 4445: `pulseEnsureTick`
- 4457: `pulseValid`
- 4459: `tempValid` — 🌡 体温（任意・v15.117）：34.0〜42.0℃、0.1刻み。体調記録（logs[].temp）に保存。脈拍と同じく時間ごとの記録画面とモード画面の体調カードの両方に出す
- 4460: `tempField`
- 4476: `pulseField` — cur＝いまの値（回/分 or null）、onSet(v)＝値を入れる、key＝どの入力欄か、pal＝色
- 4529: `selfCondRecorded` — その時間に体調の記録があるか（体調記録タブで入れた分も含む）
- 4535: `selfCondBuf` — 入力中の下書き（日付＋時刻が変わったら既存の記録から作り直す）
- 4550: `appendModeCondition` — どのモード画面でも同じ体調記録カードを出す。その時間に記録があれば1行の記録済み表示にする。
- 4556: `selfCondDoneRow` — 記録済みの時間は入力欄を出さず、1行の記録済み表示（✏️で修正できる）
- 4577: `selfConditionCard`
- 4652: `selfActionBtn`
- 4654: `ejacRows` — 💧 射精の記録：一覧の取得と、記録/編集モーダルの起動・削除。生活記録とエロモードで共用。
- 4660: `openEjacModal` — 0時を過ぎていると今の時刻は基準日の「翌日」にあたるので ON にして渡す（飲み物の追加と同じ扱い）。
- 4669: `deleteEjac`
- 4678: `ejacSectionForMode` — 🔥エロモード内の「射精の記録」セクション（記録画面を開く／一覧／編集・削除）
- 4706: `renderSelfMode`
- 4875: `bigExitBtn` — opts.pick＝記録して終えたら、決まったモードへは移らず「モードを選ぶ」画面を開く（☀️朝モード）

### ウィジェット（今日の予定＋ルーティンをまとめて素早く確認・チェック）（4882行〜）

### 🌙 前日から続いている計測（v15.109）（4884行〜）

- 4887: `todoTimerOpen` — その日の分をまだ始めていない（除外もしていない）ときだけ、前日の「計測中」を引き継いで見せる。
- 4888: `todoTimerDay`
- 4896: `todoOpenStart`
- 4897: `stopTodoTimerOn`
- 4900: `ctTimerDay`
- 4908: `ctTimerRec` — 表示用の記録（前日から続いていれば前日の記録の写し＋_carryFrom）

### ⏱ 計測中のルーティン・定期ルーティン（v15.108）（4909行〜）

- 4911: `runningTimers` — 今日と前2日のうち、計測中のもの（ルーティンのタイマー式・定期ルーティンの時間計測式）。日をまたいで続いているものも拾う
- 4925: `stopRunningTimer`
- 4930: `runningTimersCard`
- 4946: `renderWidgetView`
- 5332: `exitWidget`

### 今日タブ（5334行〜）

- 5335: `renderToday`

### 🌙 中途覚醒を睡眠と同じ「時刻の欄＋今」で記録する（5347行〜）

- 5351: `newAwakeUid` — 同じ日の中で重ならない uid（同じミリ秒に自動と手入力が重なっても取り違えないように）
- 5352: `openAwake`
- 5353: `awakeSpanMins`
- 5354: `setAwakeStart`
- 5360: `setAwakeEnd`
- 5369: `awakeRange` — 夜の通し分（その朝の前日 0:00 起点。12時より前は朝の側）。中途覚醒の重なりを調べるのに使う
- 5370: `awakeFromRange`
- 5375: `mergeAwakeInto` — まとめた記録は先にあった方の uid を引き継ぎ、ケアから入った印（modeLabel）はどれかに付いていれば残す。

### 💤 昼寝も中途覚醒と同じ「時刻の欄＋今」（v15.105）：寝た時刻だけ入れると「記録中」（open:true・mins:0）、起きた時…（5386行〜）

- 5387: `openNap`
- 5388: `setNapStart`
- 5393: `setNapEnd`
- 5399: `cancelOpenNap`
- 5400: `cancelOpenAwake`
- 5401: `awakeTimeRow`
- 5422: `buildSleepSections` — 睡眠関係のセクション（睡眠・就寝リズム・中途覚醒・昼寝）。生活記録から【睡眠】サブタブへ分離

### 🛏 夜ごとの睡眠（分析→睡眠の履歴で使う）（5572行〜）

- 5577: `sleepLogNight`
- 5599: `sleepLogNights` — 直近n夜（今夜から過去へ）。今夜はまだ就寝前のことがあるので、記録があるときだけ含める
- 5605: `sleepLogSummary` — 平均などのまとめ（記録のある夜だけで計算）
- 5619: `sleepLogBand` — 1夜ぶんの帯（18:00〜翌12:00）。就寝→起床を塗り、中途覚醒は抜き、寝支度と就寝目標の印を出す
- 5645: `sleepNightJumpDS` — 行をタップしたときの行き先もその朝に合わせる。まだ朝が来ていない夜（今夜）は就寝日のまま。
- 5647: `sleepNightRow` — 夜ごとの1行（分析→睡眠の履歴）
- 5683: `sleepLogLegend`
- 5687: `goToSleepHistory`
- 5688: `renderSleepPanel`
- 5704: `renderDailyPanel`
- 5910: `renderSummaryCard`

### 目標タブ（5940行〜）

- 5942: `getGoalKey`
- 5961: `goalPeriodLabel`
- 5980: `saveGoalTree` — 目標ツリー（年間目標→下位目標へ掘り下げる階層構造）
- 5981: `gtNewId`
- 5983: `gtFind` — 再帰探索：id のノードと親配列を返す
- 5993: `gtCollectByPeriod`
- 6001: `dailyGoalStart` — 一日目標の複数日対応：dailyEnd があれば periodKey の日付〜dailyEnd の各日に表示。完了は日ごと(dailyDone)。
- 6002: `isRangeDaily`
- 6003: `gtDailyActive`
- 6004: `gtCollectDaily`
- 6007: `gtCollectPeriodlessActive` — 予定タブ・今日ヴィジェットに「今やるべき具体目標」として表示するため。{node, anc}（ancは連動元の期間目標）。
- 6018: `dailyGoalDone`
- 6019: `setDailyGoalDone`
- 6021: `setGoalDone` — 目標の達成状態を切替。達成時は達成時刻(doneAt)を記録し、予定の「実績」に達成マーカーとして表示できるようにする。
- 6025: `openGoalAsEvent` — fromGoal等の紐付けは一切しないため、予定を実績化しても目標は達成にならず、目標を達成しても予定は消化されない。
- 6043: `goalEvents` — 🎯 その目標から作った予定（単発＋繰り返し）。予定側の goalId で結びつく

### 🎯目標の期間 ↔ その目標から作った予定の日付 を連動させる（6052行〜）

- 6056: `daysBetweenDS`
- 6058: `shiftLinkedEvent` — 予定1件を delta 日ずらす（単発はscheduleの中で移動、繰り返しは開始日をずらす）
- 6076: `syncGoalFromEvent` — 日次＝その日に、週間〜年間＝その日を含む期間に。変えたときは新しい期間のラベルを返す
- 6095: `syncEventsFromGoal` — ② 目標の期間が変わった → その目標から作った予定も同じ日数だけずらす。動かした件数を返す
- 6111: `goalEventTimeLabel` — 予定1件の時間ラベル（終日／繰り返しも扱う）
- 6118: `goToGoalEvent` — その予定を予定タブで開く（日ビュー・その日付へ）
- 6123: `dailyRangeLabel`
- 6125: `goalScheduleTargetDate` — 目標を予定化する際の初期日付：期間目標はその期間内なら今日、未来の期間なら開始日
- 6136: `goalScheduleBtn` — 📅 予定に追加。すでにこの目標から予定を作ってあれば、ボタンではなく**その予定の日付**を出す（タップでその日へ）

### 🎯 目標の達成判定（アプリ内でここ1本に統一する）（6150行〜）

- 6159: `goalRule` — （やっていない日を「やった」ことにしないため）。
- 6168: `goalAchieved`
- 6179: `goalGauge` — 進捗ゲージ（直下の子で数える）。子が無ければ null
- 6191: `migrateGoalRules` — ルール自体は「自分で判定」に寄せる（勝手に未達成へ戻さない）。
- 6206: `goalIsRollup` — ゲージで表す目標か（子があり、かつ自分で判定するのでないもの）＝週次などの積み上げ型
- 6208: `goalRuleChooser` — 達成ルールの選択UI（下位目標を作るときと、目標の編集画面の両方で同じものを使う）
- 6225: `goalPeriodRange` — periodKey → 日付範囲 {start,end}
- 6236: `countLinkedRoutineDone` — 連結した習慣（ルーティン/定期ルーティン）の期間内の実施回数
- 6252: `linkedRoutineNames` — 連結習慣の名前一覧
- 6256: `buildGoalCoachContext` — AIコーチ用：目標ツリーを階層・期間・進捗・連結習慣つきで文字列化
- 6273: `gtCollectByPeriodCarry` — same-type の periodKey は同一プレフィックスなので文字列比較で前後判定できる。
- 6287: `pkParse` — periodKey（例 quarterly_2026-Q1）の解析・表示・生成
- 6296: `pkLabel`
- 6305: `pkShort`
- 6315: `pkDefault` — 期間タイプ選択時の既定 periodKey（親の年に合わせ、閲覧中の日付を基準に）
- 6329: `migrateGoalsToTree` — 旧・期間別の自由記入目標(state.goals)を目標ツリーへ一度だけ移行する
- 6348: `gtAddChild`
- 6354: `gtUpdate`
- 6355: `gtDelete`
- 6358: `goalSortDate` — 下位目標の並び替え用の日付キー（期間の開始日。期間なしは末尾）
- 6360: `sortedGoalChildren` — 子目標を日付順に並べる（同日は元の順序を維持＝安定ソート）
- 6361: `renderGoalTreeNode`
- 6419: `renderGoalTreeModal`
- 6658: `renderGoalTree`
- 6693: `renderGoals`
- 6802: `renderGoalPeriodModal` — 期間別カードのヘッダーをタップ → その期間の目標一覧（編集・追加）

### 目標履歴モーダル（6877行〜）

- 6878: `renderGoalHistory`

### 目標履歴編集モーダル（6951行〜）

- 6952: `renderGoalEditModal`
- 7015: `renderKondo`
- 7168: `renderCravingGraph` — 飲酒欲求（時間別）グラフ。閲覧のみ（入力は体調記録の各時間から）。アルコールタブに表示。
- 7195: `doFetchWeather`

### スコア記録モーダル（7248行〜）

- 7249: `openScoreModal`
- 7257: `renderScoreModal`

### 🍽 食べたものの一覧（自分で編集できる）（7335行〜）

- 7338: `defaultFoodCats` — 記録（daily.foods）は品目の「名前」の配列なので、一覧から消しても過去の記録はそのまま残る。
- 7340: `getFoodCats` — 既定の一覧は「まだ一度も保存していないとき」だけ使う。自分で変えた一覧が常に優先で、空にしても初期の内容は戻さない
- 7341: `saveFoodCats`
- 7342: `foodCatOf`
- 7343: `foodDaysWith`
- 7345: `addFoodItem` — 追加：空・同名（どのカテゴリでも）は受け付けない。戻り値はエラー文（""＝成功）
- 7352: `renameFoodItem` — 名前を変える。past=true なら過去の記録の名前も変える（同じ食べ物として続けて数えるため）
- 7369: `removeFoodItem`
- 7373: `setFoodEmoji`
- 7378: `moveFoodItem`
- 7382: `addFoodCat`
- 7387: `setFoodCat`
- 7388: `removeFoodCat`
- 7389: `moveFoodCat`

### 食材選択モーダル（7394行〜）

- 7395: `foodInput`
- 7401: `foodMiniBtn`
- 7407: `foodAddRow` — 編集モードの品目の追加欄

## 🍽 水分・栄養の「今の目安」（v15.44）（7420行〜）

- 7507: `foodRefKey`
- 7509: `foodNutriRefOf`
- 7521: `getFoodNutri`
- 7522: `saveFoodNutri`
- 7524: `foodNutriOf` — 1人前の値（自分で入れた値 → 最初からの目安 → 食品成分表の目安（名前で探す）→ なし＝未設定）
- 7525: `setFoodNutri`
- 7527: `nutriBody` — 体重（体組成の最新 → 飲酒の設定の体重 → 60kg）と基礎代謝
- 7530: `nutriTrainHours` — その日のトレーニングの時間（🏋️トレーニングモードの時間）
- 7532: `getNutriGoal` — 1日の目標を自分で決めた項目（state.nutriGoal＝{w,p,f,c,fib}。入れていない項目は体重からの自動）
- 7533: `saveNutriGoal`
- 7534: `setNutriGoal`
- 7535: `nutriAutoTargets`
- 7543: `nutriPctOf`
- 7544: `nutriTargets`
- 7556: `setNutriGoalPct`
- 7557: `setNutriGoalKcal`
- 7558: `setNutriGoalMode`
- 7561: `nutriIntake` — log を渡すと保存前の下書き（食べたものの記録画面）で数える
- 7574: `drinkCarbG`
- 7577: `nutriNowMin` — その日の「0時からの分」（0時を過ぎた夜は1440以上）
- 7579: `nutriDayFrame` — 起床・就寝目標（分）と食事の時刻
- 7589: `nutriPace` — 今の目安：水分（ml）と栄養（1日の何割か＋次の食事）
- 7599: `foodNotesOf` — 品目に付けたメモ（その日の foodLog の note。食事ごとに違えば「・」でつなぐ）と、メモつきの表示名（v15.106）
- 7600: `foodWithNote`
- 7601: `foodDraft`
- 7604: `newFoodLogUid`
- 7609: `foodMealTimes`
- 7614: `foodMealNearest`
- 7617: `foodMealOf`
- 7619: `foodMealT` — 記録に入れる t：区分の目安の時刻。ただし今日の記録で目安がまだ先なら今の時刻（食べたから記録する＝もう「とった」量に数える）
- 7621: `foodMealNextFree` — 同じ品目を別の食事でも食べた（2行目以降）ときの区分：いつもの区分がまだ使われていなければそれ、使われていれば次の食事から空いているもの
- 7624: `foodMealDefault` — 新しく選んだ品目の区分：🍺飲みモードの上から開いたら晩酌、ほかは今の時刻にいちばん近い食事（基準日が今日でなければ夕食）
- 7627: `foodDraftAdd` — meal を渡せばその区分で（渡さなければ foodMealDefault）
- 7628: `fmtFoodT`
- 7630: `foodNutriEditor` — 品目の栄養（1人前あたり）を直す欄
- 7648: `nutriRow` — 水分・栄養の1行（とった量／今の目安・バー・1日の量）。ウィジェットと日記の💧飲水量で共通
- 7665: `nutriCard`

### 🕰 しばらく食べていないもの（7722行〜）

- 7725: `foodLastEatenMap`
- 7726: `foodStaleList`
- 7732: `foodDaysAgoLabel`
- 7734: `foodNutriFolded` — 食べたものの「今の栄養」（たんぱく質・脂質・炭水化物・食物繊維。ウィジェットと同じ1行ずつ）。log＝保存前の下書き
- 7735: `foodNutriNow`
- 7748: `foodStaleLine` — モード画面の1行：しばらく食べていないもの（上位5品）。タップで食べたものの記録を開く
- 7756: `scaleFoodUnit` — 1人前の単位を量に合わせて（例：「1パック(45g)」×1.5 →「1.5パック(68g)」・「1/2個(70g)」×2 →「1個(140g)」・「100g」×1.5 →「150…
- 7767: `foodCatFoldSet` — 食べたものの記録：分類ごとの畳み（畳んだ分類をこの端末に覚える）
- 7768: `foodCatFolded`
- 7769: `setFoodCatFolded`
- 7770: `renderFoodModal`
- 7941: `saveFoods`

## 予定タブ（日・週・月・やること・買物）（7954行〜）

- 7961: `getDefaultColor`
- 7962: `setDefaultColor`
- 7965: `colorNameOf`
- 7968: `getColorLabels` — 色に付ける意味（例：食事・運動）。{ "#hex(小文字)": "ラベル" }
- 7969: `setColorLabel`
- 7970: `colorPickerRow`
- 7987: `saveSchedule`
- 7990: `saveRepeatEvents`
- 7993: `saveTasks`
- 7998: `parseDS` — 日付ユーティリティ
- 7999: `fmtDS`
- 8000: `addDays`
- 8002: `mdLabel` — 共通の整形ヘルパー（各所でインライン定義していた重複を集約）
- 8003: `hhmm`
- 8006: `getNightAwakeMins` — ds の朝までの夜（＝前日の夜）の中途覚醒の合計分。中途覚醒は夜の日（前日）に持つ

### 🛌 眠りの質（主観・1〜5）とひとことメモ（8007行〜）

- 8011: `sleepQualOf`
- 8012: `sleepQualDef`
- 8013: `sleepQualColor`
- 8015: `setSleepQual` — 同じ評価をもう一度押したら取り消し（押し間違いをその場で消せるように）
- 8016: `sleepNoteOf`
- 8017: `setSleepNote`
- 8019: `dreamOf` — 💭 夢。起きた直後ほど覚えているので、睡眠モードの画面からも書けるようにする（保存先は質と同じ朝の日付）
- 8020: `setDream`
- 8023: `sleepNoteField` — 🛌 眠りの質の「ひとことメモ」（日記→睡眠と睡眠モードの画面で同じものを使う）
- 8031: `dreamField`
- 8040: `sleepQualPicker` — 評価を選ぶボタンの並び（睡眠タブでも睡眠の履歴でも同じものを使う）。sm=小さい版
- 8056: `getNightSleepHours` — その日の朝に起きた睡眠(＝前日の就寝→当日の起床)の時間数（中途覚醒を差し引いた実睡眠）。未記録は null
- 8063: `migrateFoods` — 旧食材「ヨーグルト・乳酸菌飲料」を「乳酸菌飲料」に置き換え
- 8074: `migrateSleepModel` — 旧睡眠(sleepStart=就寝/sleepEnd=起床、同日)を新モデル(bedTime=当夜就寝/wakeTime=当朝起床)へ移行
- 8092: `repeatMatches` — 繰り返し予定が指定日にマッチするか
- 8119: `daySpanInclusive` — 2つの日付（YYYY-MM-DD）間の日数（含む両端）：同日=1
- 8120: `getEventsForDate`
- 8144: `repeatLabel` — 繰り返しタイプのラベル
- 8157: `itemAbsSpan` — 日跨ぎ対応：予定/実績の絶対分スパン（endNextDay または 終了<開始 で翌日へ延長）
- 8166: `crossOwnerSeg` — 所有日(vd)に表示する部分：[start, min(1440,end)]
- 8168: `crossTailSeg` — 翌日にまたがった尾部：[max(0,start-1440), end-1440]（開始が翌日の実績は翌日側で正しい開始時刻に）
- 8172: `goalActualsForDate` — 通常目標は node.doneAt、範囲一日目標は dailyDone[vd] のタイムスタンプを達成時刻に使う。
- 8190: `getRoutineOverride` — ルーティン実績ブロックの「その日だけの表示名・メモ」上書き（所有日DD＋グループキーで管理）
- 8191: `setRoutineOverride`
- 8192: `clearRoutineOverride`
- 8193: `routineOverrideTitle`
- 8195: `actualNoteOf` — 実績（睡眠・飲酒など、専用の編集を持たないブロック）へのメモ。日付＋キーで管理
- 8196: `setActualNote`
- 8197: `openActualMemo`
- 8198: `renderActualMemoModal`
- 8216: `getActualActivities`
- 8438: `openAddEvent` — 予定の新規追加（時刻タップからも利用）
- 8452: `openRoutineActualEdit` — ルーティン実績ブロックの「その日だけ」表示名・メモを編集
- 8460: `renderRoutineActualEditModal`
- 8497: `openActualEdit` — 実績（予定外の突発的な行動を含む）の追加・編集
- 8520: `renderActualModal`
- 8609: `ctClipToVd` — 計測の区間 [開始, 終了（無ければ今）] のうち、日 vd にかかる分を、その日の0時からの分で返す。かからなければ null
- 8612: `getPlannedExtras` — 左（予定）列に出すパターン由来のブロック（シフト計画＋パターン予定）
- 8683: `dayOccupancy` — 予定追加モーダルで「その日の予定・空き時間」を確認するために使う。excludeUidの予定は除外（編集中の自分自身）。
- 8709: `effectivePattern` — 「この日以降で時間を変更」（過去はそのまま）: p.reschedules の中で from<=ds の最新セグメントを適用
- 8725: `patternTimesFor` — どの日に掛かっていたかを調べるために使う）
- 8756: `patternCoversDay` — 予定の描画とまったく同じ計算をして、0時をまたぐぶんだけを「前日分」として扱えるようにする。
- 8766: `openPatternEdit` — パターン予定ブロックのタップ → 編集モーダル
- 8772: `timeField` — 自由入力の時刻フィールド（HH:MM）
- 8780: `renderPatternEditModal`
- 8984: `renderPlanCustomTodoModal` — 予定に出ている定期ルーティンをタップ → この日のみ削除など
- 9212: `padBody` — 汎用サブタブハブ（サブバー＋本文）
- 9213: `renderSubHub`

### 日記ハブ（生活記録・体調記録・アルコール）（9231行〜）

## トレーニング：体組成記録（写真から自動入力・推移）＋ ルーティン連動（9233行〜）

- 9242: `getBodyComps`
- 9243: `saveBodyComps`
- 9244: `bodyCompsSorted`
- 9245: `latestBodyComp`
- 9246: `prevBodyComp`
- 9247: `upsertBodyComp`
- 9248: `removeBodyComp`
- 9250: `parseJSONLoose` — ゆるくJSONを取り出す
- 9251: `bcNum`
- 9253: `fileToDownscaledBase64` — 画像を縮小してbase64（data:接頭辞なし）に
- 9255: `extractBodyCompFromPhoto` — 写真から体組成をAIで読み取り→確認フォームへ
- 9269: `openBodyCompForm`
- 9270: `renderBodyCompModal`

### ルーティンのトレーニング（timer/multi）連動（9295行〜）

- 9296: `trainingRec`
- 9297: `trainingSessions`
- 9298: `trainingMinutes`
- 9299: `gymVisited`
- 9300: `gymCountThisWeek`
- 9301: `gymCountThisMonth`
- 9303: `bcTrendChart` — 体組成の推移ミニ折れ線（metric）

### ワークアウト（種目/マシン・重量・回数・セット）。日次に保存（9320行〜）

- 9321: `workoutsOn`
- 9322: `setWorkouts`
- 9323: `addWorkout`
- 9325: `allWorkouts` — 全履歴（日付つき・新しい順）
- 9327: `workoutNames` — 種目名の一覧（最近使った順）
- 9329: `lastWorkout` — その種目の直近記録（今日vd以外の最新、無ければ全体の最新）
- 9331: `bestWorkout` — 最高の負荷：重量がいちばん重い回（同じ重量なら回数×セットが多い回）
- 9333: `woTotalReps` — 回数×セット（セットが無ければ1セット）
- 9335: `bestVolumeWorkout` — 最高の回数：回数×セットがいちばん多い回（同じなら重い回）

### 有酸素（ランニングマシン等：速度km/h・時間min・距離km）。日次に保存（9337行〜）

- 9339: `cardioOn`
- 9340: `setCardio`
- 9341: `addCardio`
- 9342: `allCardio`
- 9343: `cardioNames`

### タイマー式有酸素：区間(segment)ごとに速度を保持し、距離は速度×時間から自動計算（9344行〜）

- 9345: `cardioRunning`
- 9346: `cardioSegSeconds`
- 9347: `cardioSegDistanceKm`
- 9348: `fmtSecMS`
- 9350: `cardioLive` — 進行中セッションの現在値（最終区間は開始時刻から現在までを加算）
- 9359: `startCardio`
- 9361: `_cardioCloseLastSeg` — 進行中セッションの最終区間を閉じる（経過秒を確定）
- 9362: `cardioChangeSpeed`
- 9363: `stopCardio`

## 🌙 寝支度の時間のポップアップ（v15.104）：寝支度の時刻（就寝目標 − 寝支度にかける分＝windTarget…（9365行〜）

- 9373: `nightGateToggle` — ポップアップの一覧の1行をタップ：済み ⇄ まだ（v15.119）。ルーティンは睡眠前モードと同じ toggleTodoQuick、定期ルーティンは完了／取り消し（計測中なら止め…
- 9383: `nightGateItemsBox` — ポップアップの「今夜のルーティン」（タップでチェック。押すたびにこの部分だけ作り直す）
- 9401: `nightGateItems` — ポップアップに出すルーティン（その夜の分）：毎日のルーティンはいつも、定期ルーティンはその夜に該当する（繰り越し含む）ときだけ
- 9413: `getNightGateCfg`
- 9415: `saveNightGateCfg`
- 9416: `nightGateRec`
- 9417: `setNightGateRec`
- 9419: `nightGateDue` — いま出すか：寝支度の時刻を過ぎて（5時間以内）、まだ始めていない・寝ていない・例外にしていない・延長中でない
- 9427: `nightGateCheck`
- 9436: `nightGateShow`
- 9462: `renderNightGatePanel` — ⚙設定のカード
- 9505: `windDownAtFor`

## 🔁 定期ルーティンのお知らせ（v15.120）：選んだ定期ルーティンは、その日の開始時刻になったら全画面のお知らせを…（9507行〜）

- 9513: `getCtGateCfg`
- 9515: `saveCtGateCfg`
- 9516: `ctGateItemCfg`
- 9517: `ctGateRec`
- 9518: `setCtGateRec`
- 9520: `ctGateDue` — いまお知らせを出す回（いちばん早く始まったもの）。無ければ null
- 9537: `ctGateCheck`
- 9548: `ctGateShow`
- 9577: `gateItemsPicker` — 📋 お知らせに一緒に出すルーティンを選ぶ（ルーティン＋定期ルーティン）。items＝[{t:"item",id}｜{t:"ct",uid}]、onSet(新しい items)、…
- 9597: `renderCtGatePanel` — ⚙設定のカード

## 🔒 体調ロック（v15.100）：体調が悪いとき（体調の点数が低い・睡眠が短い・ケアのモード中）は、（9629行〜）

- 9637: `getLockCfg`
- 9639: `saveLockCfg`
- 9640: `getLockLog`
- 9641: `addLockLog`
- 9642: `lockUnlockedUntil`
- 9644: `lockReasons` — いまロックがかかる理由（無ければ空）
- 9653: `lockActive`
- 9655: `lockGate` — 止めて考える画面（#root の外に出すので、どの画面の上でも出る）。opts={kind,label,proceed,hold?}
- 9681: `lockStatus` — いまの状態：off（設定でOFF）／clear（条件なし）／locked（停止中）／unlocked（理由を書いて解除中）。key は変わったかどうかを見るため
- 9686: `lockStatusPopup` — ヘッダーの「🔒 停止中」を押したとき：何が止まっているか・理由・解除の取り消し・設定へ
- 9705: `shopHoldLeft`
- 9707: `renderLockPanel` — ⚙設定のカード

## 🧘 ヨガ・ストレッチ（動画で運動・v15.98）：YouTube の動画を流しながら、その時間を記録する。（9733行〜）

- 9738: `stretchOn`
- 9739: `setStretch`
- 9740: `ytIdFromUrl`
- 9742: `getYtFavs`
- 9743: `saveYtFavs`
- 9744: `ytFavTouch`
- 9747: `stretchSeconds` — 区間の合計（秒）。開いている区間は「いま」まで
- 9749: `stretchRunning` — 計測中の記録（前日から続いていることもある）
- 9750: `stretchUpd`
- 9751: `stretchSegOpen`
- 9752: `stretchSegClose`
- 9753: `stretchIsOn`
- 9755: `startStretch` — 始める（videoId なし＝動画なしで、すぐ計測を始める）
- 9764: `finishStretch` — 終えて記録する（1分未満は残さない）

### プレイヤー（#root の外）（9772行〜）

- 9774: `ytLoadApi`
- 9779: `ytDockEl`
- 9782: `ytDockPad`
- 9786: `ytDockClose`
- 9788: `ytDockOpen`
- 9823: `cardioTickFn`
- 9824: `lastCardio`
- 9825: `bestCardioDist`

### 🏋️ トレーニング履歴（分析タブ）（9826行〜）

- 9828: `trainDay` — 1日ぶんのトレーニングを1つにまとめる。ボリューム＝重量×回数×セットの合計
- 9840: `trainDays` — 直近n日のうち、記録のある日だけ（新しい順）
- 9841: `trainHistSummary`
- 9848: `workoutsByName` — 期間内の種目別まとめ（回数の多い順）。items は新しい順
- 9863: `woLabel` — 1回ぶんの表示（40kg × 10回 × 3セット）
- 9865: `caLabel` — 有酸素1本ぶんの表示
- 9872: `renderTrainingPanel`
- 10167: `renderDiaryHub`

### タスクハブ（TODO・目標・やること・買物）（10181行〜）

- 10182: `renderTaskHub`

### 設定タブ：ルーティン設定パネル（10193行〜）

- 10194: `routineTypeOf`
- 10195: `renderRoutinePanel`

### 設定ハブ（ルーティン設定・出力・読込）（10307行〜）

- 10308: `renderShiftPanel`
- 10369: `renderPlanPatternPanel`

### 表示（文字サイズ）（10583行〜）

- 10585: `getFontScale` — インラインpx指定が多いため、アプリ全体を一律ズームして拡大する方式。
- 10586: `applyFontScale`
- 10587: `setFontScale`
- 10589: `renderColorLegendPanel` — 🎨 色の意味（凡例）：各色に「食事」などの意味を付ける。カラーピッカーに表示される。
- 10613: `renderDisplayPanel`

### 機能一覧（目次）（10628行〜）

- 10673: `renderFeatureIndexPanel`
- 10701: `renderModeSettingsPanel`
- 10727: `goToNotifySettings` — 設定画面の「🔔 通知」を開く

### 設定画面：各項目をたためるようにする（10728行〜）

- 10731: `getSettingsOpen` — 見出しをタップで開閉できるようにし、閉じているときは中身を外す。開閉状態は保存する。
- 10738: `saveSettingsOpen`
- 10739: `isSettingOpen`
- 10740: `openSetting`
- 10742: `renderRecordStartPanel` — 📅 記録の開始日の設定カード（v15.112）
- 10756: `collapsibleSetting`
- 10772: `alexaShareLinkWarn` — よくある貼り間違い：Alexaアプリの「共有リンク」はルーティンを起動しない（QRコードのページが出るだけ）
- 10779: `alexaStatusHint` — 宛先が返した番号から、次に見るところの見当をつける
- 10788: `alexaShareLinkBody`
- 10794: `alexaTestResultBox` — テストの結果。返事が長いので消えるトーストではなく、画面に残して全部読めるようにする
- 10831: `copyText` — 文字列をコピー（クリップボードが使えないときは選択してもらう）

### ⏰ 時刻で鳴らす（サーバに予約を預ける）（10839行〜）

- 10843: `alexaRefOf`
- 10846: `alexaPlanItem`

### 🔇 特定の日・特定の回だけ鳴らさない（10853行〜）

- 10856: `getAlexaMute` — 日ごとに止めた日は、モードに入ったときの呼び出しも止める。過ぎた日付は保存のときに捨てる。
- 10857: `pruneAlexaMute`
- 10858: `alexaDayMuted`
- 10859: `alexaItemMuted`
- 10860: `setAlexaDayMute`
- 10861: `setAlexaItemMute`
- 10863: `alexaReservations` — サーバに預けるのは、止めていないものだけ
- 10865: `alexaReservationsAll` — これから ALEXA_PLAN_DAYS 日ぶんの「鳴らす予定」を作る（古い順・止めたものも含む）
- 10900: `alexaPlanHash`
- 10902: `alexaSyncPlan` — サーバへ預ける。中身が前と同じなら送らない
- 10927: `alexaServerStatus` — 🩺 サーバーの状態（預かっている予約・最後に時報が動いた時刻・最近の記録）。URL や認証は返ってこない
- 10942: `alexaSrvOutdated`
- 10947: `alexaFmtMin`
- 10949: `alexaRecentInterval` — 最近の時報の間隔（直近3回の差の真ん中）。サーバーの interval は直近12回の真ん中なので、cron を直してもしばらく古い間隔のまま
- 10954: `alexaCronHealth`
- 10969: `alexaSrvBox`
- 11015: `alexaMuteSection` — 🔇 日ごと・1件ずつ止める画面（⏰ 時刻で鳴らす の中）
- 11067: `alexaMaybeSyncPlan` — 起動後と1分ごとの見回りから呼ぶ（変わっていなければ何も送らない）
- 11069: `alexaRefPicker` — トリガーを選ぶ小さな部品（予定・就寝・定期ルーティンで共用）。値は {t,lead} か null
- 11090: `renderAlexaPanel` — 🔊 Alexa連携の設定。トリガーを作り、モード・予定・就寝目標などから選ぶ
- 11279: `renderSaveHistoryPanel` — 🕘 最近の保存（直前10件）。いちばん新しいものから1つずつ戻せる。
- 11309: `renderSettingsHub`

### 予定・タスクの横断検索（11368行〜）

- 11371: `collectSearchItems` — パターン／目標／TODO）を示して、その設定画面へ直接ジャンプできる。
- 11443: `searchNorm` — 検索用に文字をそろえる（v15.115）：全角/半角・大文字/小文字・カタカナ/ひらがな・空白の違いを無視
- 11444: `searchMatch`
- 11445: `renderScheduleSearch`
- 11503: `renderScheduleHub`
- 11530: `routineSetAllDone` — パターン予定に連動したルーティン（セット/単体）が完了しているか（グレーアウト判定用）
- 11538: `normLinkName` — 絵文字・記号・空白は無視して、文字と数字だけで完全一致を見る。
- 11539: `autoLinkRoutine`

### パターン予定の「この日は非表示」↔ 連動ルーティンの「除外」を揃える（11547行〜）

- 11550: `patternLinkedItemIds` — 対応づけは連動ルーティン（明示・自動どちらでも）。起床・就寝・シフト連動は対象外。
- 11557: `patternsLinkedToItem`
- 11559: `patternRoutineDay` — 連動ルーティンが記録される日（planBlockDone と同じ決め方）。非表示中でも求められるようにする
- 11569: `syncPatternHideToRoutines` — パターンを非表示／戻したら、連動ルーティンの除外も合わせる
- 11582: `syncRoutineExcludeToPatterns` — まとめ連動は「全部の項目が除外されたら非表示」（1つでも戻れば表示に戻る）。
- 11598: `patternLinkDone`

### ✓ 実績に出さずに「やった」印だけ付ける（11608行〜）

- 11612: `planDoneKey` — 通常の予定＝uid、パターン予定＝所有日(ovDate)に patternUid を記録する。
- 11618: `planDoneDay`
- 11619: `isPlanMarkedDone`
- 11623: `setPlanMarkedDone`
- 11631: `eventReflected` — 通常の予定が実績に反映済みか（実績に fromEventUid=この予定 のレコードがあるか）
- 11637: `planBlockDone` — 定期ルーティン=所有日でチェック済み／シフト=勤務時間入力／パターン=連動ルーティン完了／通常の予定=実績に反映済み
- 11660: `planRefPassed` — endMin は表示上の終了（日跨ぎでクリップ済み）。終日は日付が変わるまで過ぎない扱い。

### 日スケジュール（予定 vs 実際・0〜24時）（11670行〜）

- 11671: `renderDaySchedule`
- 12162: `attachScheduleGestures` — 予定タブ「日」のジェスチャー：単一指の左右スワイプで前後日、2本指ピンチで1時間の高さ調整

### 週カレンダー（12210行〜）

- 12211: `renderWeekCalendar`

### 月カレンダー（12295行〜）

- 12296: `renderMonthCalendar`

### やることリスト（重要度×緊急度マトリクス）（12340行〜）

### ✅ TODO：「やること」と「やりたいこと」を分けて持つ（12341行〜）

- 12348: `todoKindOf`
- 12349: `todoKindDef`
- 12350: `todoListOf`
- 12352: `getTodoSecOpen` — 開閉状態（両方ともたためる。閉じても件数は見える）
- 12359: `saveTodoSecOpen`
- 12360: `toggleTodoSec`
- 12362: `todoDraft` — 追加欄の入力は「やること」「やりたいこと」で別々に持つ
- 12367: `renderTaskMatrix`
- 12374: `todoSectionCard`
- 12439: `todoItemBox` — TODO 1件ぶんの箱（やること・やりたいこと どちらも同じ中身）

### 買物リスト（食品／消耗品／欲しい物 でタグ分け・内容編集可）（12586行〜）

- 12588: `shopCatOf`
- 12589: `shopCatLabel`
- 12591: `renderTaskList` — opts.onlyCat＝選んでいる分類（上のタブ）のものだけ並べる（🛒買物モード）。タブには未購入の数を出す

### 予定追加・編集モーダル（12711行〜）

- 12712: `renderAddEventModal`
- 13125: `parseAIJson` — AI応答からJSONを頑健に取り出す（```フェンス除去＋最初の{…}を抽出）

### AIスケジュール提案（13132行〜）

### AI呼び出し共通（api.php・テキスト応答）（13133行〜）

- 13134: `callAIText`

### AI呼び出し（画像つき・api.phpへimage/base64を送る）（13148行〜）

- 13149: `callAIVision`
- 13164: `chatHistoryText` — 会話履歴を1つのテキストにまとめる
- 13168: `runAICoach` — AIコーチ：朝の一手 / 夜の振り返り（タップ時のみ生成・その日分をキャッシュ）
- 13202: `saveRewards`
- 13204: `customTodoDoneCount` — 定期ルーティンの累計達成回数（全日でチェックされた回数）
- 13206: `fmtDur` — 所要時間の表示（ミリ秒 → 「1時間5分」等）
- 13210: `ctTimerState` — 計測中＝startTime あり・endTime なし／一時停止中＝paused:true（startTime なし・segs あり）／完了＝checked（segs があれば …
- 13211: `ctSegsMs`
- 13212: `ctElapsedMs`
- 13219: `startCustomTodoTimer`
- 13223: `pauseCustomTodoTimer`
- 13226: `stopCustomTodoTimer`
- 13232: `cancelCustomTodoTimer` — 計測をなかったことにする（一時停止中・計測中から）
- 13234: `ctTimerStatus` — 計測中・一時停止中の1行（経過・ここまで）。それ以外は null
- 13238: `ctTimerColor`

### ⏸ 中断の記録と編集（13239行〜）

- 13241: `ctRecSegs` — 中断＝区間と区間のあいだ（前の区間の終わり〜次の区間の始まり）。別に保存はせず、区間から出す。
- 13245: `ctPauses`
- 13249: `ctSegDraftOf` — 編集用の下書き。最初の開始が vd の翌日なら nd（翌日）を付ける
- 13251: `ctHm`
- 13252: `ctHmDiff`
- 13253: `ctSegSplit`
- 13256: `ctDraftTotals`
- 13260: `ctSaveSegDraft` — 下書きを保存する：時刻を順に並べ（前より早ければ翌日）、区間・中断・完了の状態を組み直す。エラーなら文を返す
- 13288: `ctSegListBox` — 計測と中断の並び（詳細画面の表示用）。中断が無ければ何も出さない

### ✏️ 計測中のまま開始時刻を直す（始め忘れ・押し遅れ）（13301行〜）

- 13304: `ctAdjustStart` — hm＝"HH:MM"。いまより後になる時刻は前日とみなす。エラーなら文を返す
- 13316: `openCtStartEdit`
- 13319: `ctStartChip` — 計測中の行に出す「HH:MM 開始 ✏️」。計測中でなければ null
- 13329: `appendModeOverlayModals` — モード画面（生活モード・セルフモード・睡眠前）の上に重ねるモーダル。定期ルーティンの行をタップしたときの詳細・編集と、開始時刻の修正
- 13340: `renderCtStartModal`
- 13370: `ctTimerControls` — ▶ 開始／⏸ 中断＋⏹ 終了／▶ 再開＋⏹ 終了 のボタン（定期ルーティンタブ・モード画面・ウィジェット・詳細で共用）
- 13389: `dayHasAlcohol` — その日にアルコールを摂取したか（翌日開始の飲酒は翌日側にカウント）
- 13395: `alcoholFreeStreak` — 休肝日の連続日数（今日から遡って、飲酒のない日が連続する数）。記録開始日より前は数えない。
- 13403: `anyAlcoholHistory` — 「昨日は飲まなかった」朝の振り返りカード（飲む人向け・午前〜昼に表示）
- 13404: `soberMorningCard`

### 🚱 休肝日の計画（家飲み・会社帰りの買物対策）（13430行〜）

- 13434: `getSoberCfg`
- 13435: `setSoberCfg`
- 13436: `saveSoberCfg`
- 13437: `soberPlanned`
- 13438: `setSoberPlanned`
- 13440: `soberRemindMin` — 声をかける時刻（その日の0時からの分）：勤務がある日は勤務の終わり（＝会社を出る時刻）、休みの日は設定の時刻
- 13445: `soberMsg`
- 13447: `soberWeekStats` — 今週（月〜日）の状況
- 13454: `soberMonthSaved` — 浮いたお金（今月：飲まなかった日×1日あたりの金額）
- 13458: `soberWeekCard`
- 13512: `soberBadge` — 休肝日◯日達成のバッジ（ヴィジェット・予定用）

### 未来投資（短期の衝動を我慢＝未来の自分への投資として記録。回数＋節約額を蓄積）（13517行〜）

- 13530: `getInvestActions`
- 13531: `saveInvestActions`

### 💰 モード画面の未来投資（13532行〜）

- 13534: `getModeInvestCats` — モードごとに「どの分類の行動を出すか」を選び、その画面から1タップで記録する（記録先は達成→未来投資と同じ）
- 13535: `saveModeInvestCats`
- 13536: `investCatList`
- 13537: `modeInvestCatsOf`
- 13538: `toggleModeInvestCat`
- 13540: `renameModeInvestCat` — 分類の名前を変えたら、モードの選択も新しい名前に付け替える（その名前の行動がもう残っていなければ）
- 13542: `appendModeInvest`
- 13574: `logInvest`
- 13577: `moveInvestLog` — 記録の日付/時刻を修正（別の日への移動にも対応）。oldT で対象を特定し、newDsへ移す。
- 13587: `investListOn`
- 13588: `investCountOn`
- 13589: `investCountRange`
- 13590: `investTotal`
- 13591: `investAmountOn`
- 13592: `investAmountRange`
- 13593: `investAmountTotal`
- 13595: `allInvestLogs` — これまでの未来投資すべて（新しい順）。各要素 {ds, t, label, cat, amount}
- 13602: `removeInvestLog` — 未来投資エントリを削除（日付＋タイムスタンプで特定・最初の一致を1件）

### 未来投資の「貯金」：累計投資額 − ご褒美で使った額（13607行〜）

- 13608: `getInvestSpends`
- 13609: `saveInvestSpends`
- 13610: `investSpentTotal`
- 13611: `investBalance`
- 13612: `addInvestSpend`
- 13614: `migrateResistsToInvest` — 旧「我慢(resists)」データを investments（🍺飲酒・¥0）へ一度だけ移行

### if-thenプラン（実行意図：「〜のとき→〜する」）（13627行〜）

- 13628: `getIfThenPlans`
- 13629: `saveIfThenPlans`
- 13630: `ifThenActiveNow`
- 13637: `ifThenCondLabel`
- 13644: `ifThenPlanCard` — if-thenプランの管理カード（動機づけ面談タブに設置）

### 飲みすぎ防止：飲酒の影響の可視化（13713行〜）

- 13715: `alcoholImpactStats` — 飲酒日の翌日 vs 休肝日の翌日の平均スコア・睡眠を集計
- 13730: `alcoholKcalRange` — 直近days日の「アルコール由来カロリー」（純アルコール7.1kcal/g）

### 純アルコール量(g)の集計＋上限設定（13731行〜）

- 13732: `pureAlcoholG`
- 13733: `pureAlcoholRangeG`
- 13735: `alcGaugeMiniCard` — 純アルコール量の簡易ゲージ（ウィジェット用・閲覧のみ）

### 次に飲みに行く予定（計画飲酒：次の飲酒日を先に決めて、それまでの目標にする）（13755行〜）

### 🩹 次にケアをする日（v15.83）：同じ仕組みを「種類」で分けて使う（drink＝飲みに行く／care＝ケア）（13756行〜）

- 13788: `npDayLabel` — 日付＋曜日（例：11/28(土)）。外飲み・ケア・温泉のカードで使う（v15.95）
- 13793: `npCycleDate` — 起点の種類 k の日付 ds から見た、種類 o のサイクル上の日（k→o が順に何個先か × 2週間）
- 13795: `npNextCycle` — 過ぎた日から6週間ずつ進めて、今日以降で最初の日
- 13797: `npSetDate` — 日付だけ入れ替える（別の機会なので予定との結びつきは切る。前の予定は残る）
- 13800: `npCycleAligned` — （6週間ずれた分は同じ並びとみなす。例：ケア11/20・温泉12/4・外飲み12/18 は、どのカードから見てもそろっている）
- 13802: `npAlignCycle`
- 13811: `npCycleRow` — カードの下に出すサイクルの行：3つの日付を日付順に並べ、そろっていなければ「そろえる」ボタン
- 13823: `npGet`
- 13824: `npSave`
- 13825: `getNextDrinkPlan`
- 13826: `saveNextDrinkPlan`
- 13827: `getNextCarePlan`
- 13828: `saveNextCarePlan`
- 13829: `getNextOnsenPlan`
- 13830: `saveNextOnsenPlan`

### 🍺🩹 予定 ↔ 予定タブ（13831行〜）

- 13834: `npEnsureId` — 時刻だけだと同じミリ秒に作り直した予定が前の予定と同じidになってしまうので、乱数を足す
- 13836: `npEvents` — この予定から作った予定（単発＋繰り返し）。予定側の ndId で結びつく
- 13845: `nextDrinkEvents`
- 13847: `npOpenAsEvent` — 「📅 予定に追加」：予定タブの追加画面を、その日・夜の時間で開く
- 13864: `openNextDrinkAsEvent`

### 🔗 すでに入れてある予定を、この予定に結びつける（13865行〜）

- 13867: `ndCandidateEvents` — 候補＝今日以降の単発の予定（繰り返しは1回ぶんを指せないので出さない）
- 13879: `npLinkEvent` — 結びつける：予定に ndId を付け、こちらの日付もその予定の日に合わせる
- 13887: `linkNextDrinkEvent`
- 13889: `unlinkNextDrinkEvent` — 結びつきだけ外す（予定そのものは消さない）
- 13894: `renderNdPickModal`
- 13920: `goToNextDrinkEvent` — その予定を予定タブで開く
- 13924: `syncNextDrinkFromEvent` — ① 予定を動かした → 結びついている飲み予定／ケアの日の日付も合わせる。変えたときは「どれを・何日に」を返す
- 13935: `nextDrinkCard` — ウィジェットでもアルコールタブでも同じものを出す（作った予定もそのまま見える）
- 13936: `nextCareCard`
- 13937: `nextOnsenCard`
- 13938: `nextPlanCard`
- 14043: `drinkNeedLabel`
- 14044: `drinkWhyList`
- 14045: `addDrinkWhy`
- 14046: `setDrinkWhy`
- 14048: `drinkWhyGate` — 入る前の画面（#drinkwhy-gate）
- 14087: `drinkWhyReflectDue` — モードを終えたあとの振り返り（#drinkwhy-reflect）：飲みに入った記録で答えがまだのもの（24時間以内）を、いまが🍶/🍻モードでないときに1つ聞く
- 14093: `drinkWhyReflectCheck`
- 14118: `drinkWhyCard` — 📊 アルコールタブ：飲む理由と、得られた割合（理由ごと）

### 気持ち（外飲みの引き金）の記録と集計（14137行〜）

- 14139: `moodLabel`
- 14140: `logUrge`
- 14141: `urgeMoodCounts`
- 14143: `urgeTriggerCard` — 🔎 飲みに行きたくなる引き金カード（気持ちの集計）。データが無ければnull。アルコールタブに設置
- 14163: `alcLimitDay`
- 14164: `alcLimitWeek`
- 14165: `saveAlcLimit`

### クーリングオフ・タイマー（外飲みの衝動を◯分待つ）（14166行〜）

- 14167: `coolOffRemainMin`
- 14168: `startCoolOff`
- 14169: `clearCoolOff`
- 14171: `coolOffCard` — クーリングオフ状態カード（進行中／経過後）。飲酒タブ・ヴィジェットで使用

## 根本解決の習慣機能（誤魔化さず・我慢に頼らず、普段から習慣づける）（14194行〜）

- 14197: `getLifeVision` — ① なりたい自分／減酒する理由（常に見える動機づけ）
- 14203: `saveLifeVision`
- 14204: `hasLifeVision`
- 14220: `getNightRitual`
- 14224: `saveNightRitual`
- 14225: `ritualDoneOn`
- 14226: `toggleRitualStep`
- 14227: `ritualCompleteOn`
- 14228: `ritualDoneCountOn`
- 14229: `ritualStreak`
- 14232: `getConnectGoal`
- 14239: `getConnectTags`
- 14240: `saveConnectGoal`
- 14241: `isConnectInvest`
- 14244: `upcomingEvents` — 日をまたぐ予定は最初の1回だけ（継続表示ぶんは重複させない）
- 14256: `moveConnectPlanRef` — （予定側は編集してもuidを変えないので、日付だけ追いかければ結びつきは切れない）
- 14265: `dropConnectPlanRef` — 予定を消したとき、その予定を指している🫂つながる予定の参照も片付ける
- 14274: `resolveConnectPlan` — 保存済みつながり予定の参照 {ds,uid} から実際の予定を解決（削除済みならnull）。旧形式(text)はそのまま
- 14275: `connectPlanLabel`
- 14276: `connectCountOn`
- 14277: `connectCountRange`
- 14279: `allConnectLogs` — これまで記録した全つながり（新しい順）。各要素 {ds, t, label}
- 14285: `mondayOfDS`
- 14287: `connectCountThisWeek` — 今週（月曜起点）のつながり回数
- 14289: `connectWeeklyStreak` — つながり目標を「週◯回」達成した連続週数
- 14298: `weeklyReviewStats` — 週次ふりかえり用：直近7日の心の調子（メンタル）平均・引き金トップ・つながり回数

## 動機づけ面談（MI）ベースの機能（14307行〜）

- 14311: `getMotivation` — ① 動機のものさし（重要度・自信度ルーラー）— 日ごとに記録
- 14312: `setMotivation`
- 14314: `motivationTrend` — 直近days日で記録のある重要度・自信度の推移
- 14336: `getCTJournal`
- 14337: `saveCTJournal`
- 14338: `addCTEntry`

### カード：動機のものさし（重要度・自信度ルーラー）（14339行〜）

- 14340: `motivationRulerCard`

### カード：チェンジトーク・ジャーナル（14398行〜）

- 14399: `changeTalkJournalCard`
- 14446: `recentChangeTalk` — 飲みたくなった時に出す“自分の言葉”を数件返す（最近＋ランダム）

### ④ 心の天秤（両価性の整理：飲み続ける/減らす の 良い点・コスト）（14447行〜）

- 14448: `getDecisBalance`
- 14449: `saveDecisBalance`
- 14450: `decisBalanceCard`

### ⑤ 大切にしたい価値（価値と現状のズレ＝MIの中核）（14484行〜）

- 14486: `getMIValues`
- 14487: `saveMIValues`
- 14488: `valuesCard`

### ⑥ 変化の計画書（Change Plan：準備が整ったら1枚に）（14520行〜）

- 14521: `getChangePlan`
- 14522: `saveChangePlan`
- 14524: `changePlanDeclaration` — 変化の計画書から「わたしの宣言」文を生成（未記入ならnull）
- 14526: `declarationCard` — 「わたしの宣言」カード（今日ヴィジェット用）。宣言があれば表示、なければ書くよう促す
- 14554: `applySoberChangePlan`
- 14566: `restorePrevChangePlan`
- 14571: `changePlanCard`

### カード②：飲まない夜のルーティン（毎晩チェック。飲酒という夜の習慣を別の流れに置き換える）（14618行〜）

- 14619: `nightRitualCard`

### カード③：つながり習慣＋週次ふりかえり（孤独＝外飲みの根っこ、を人とのつながりで満たす）（14672行〜）

- 14674: `connectHabitCard` — opts.onOpen：「週次ふりかえりを開く」を押したときの移り方（モード画面から開くときは画面を閉じてから）／opts.peek：プレビュー中は記録のボタンを押せない
- 14909: `goalNodeDone` — 目標ノードが達成済みか（範囲一日目標は当日のdailyDoneで判定）
- 14915: `goalPeriodAchievedCount` — 例：daily → 今日の目標を全部達成した日数、weekly → 週間目標を全部達成した週数。
- 14924: `goalRewardOf` — 🎁 目標に付けたご褒美（trigger {type:'goal', id}）。目標の設定画面から付け外しする
- 14925: `setGoalReward`
- 14931: `removeGoalRewards`
- 14933: `gtSubtreeIds`
- 14936: `rewardStatus` — 旧データ（trigger無し・daysのみ）は連続日数として扱う。
- 14981: `buildScheduleContext` — スケジュール提案の入力コンテキスト（データ部分）を組み立てる
- 15014: `schedColorCtx` — 🎨 予定の色の意味（設定で名前を付けた色だけ）。AI が提案に色を付けるときに使う（v15.93）
- 15016: `schedNormColors` — 提案の色をそろえる：一覧にない色は外す。前の提案で自分で選んだ色は、同じ名前の予定に引き継ぐ
- 15022: `runAISchedule`
- 15037: `aiScheduleChatSend` — スケジュール提案の対話（要望を反映して提案を更新）

### TODOデータ管理（15054行〜）

- 15055: `getTodo`
- 15058: `setTodo`
- 15065: `toggleExclude`

### TODO並び順管理（15074行〜）

- 15075: `getOrderedTodoItems`
- 15085: `moveTodoItem`

### たまにやること（N日/N週/Nヶ月ごとのカスタムTODO）（15095行〜）

- 15096: `saveCustomTodos`
- 15101: `pastVerFor` — 各要素 {until:'YYYY-MM-DD', snap:{...変更前の全フィールド}}。ds<=until の最も内側(=until最小)を採用。
- 15110: `freezePastVersion` — 本日すでに凍結済みなら何もしない（過去は最初の変更前を保つ）。
- 15118: `customTodoCfgFor`

### ⏸ 定期ルーティンの休止（15141行〜）

- 15144: `ctPauseOn` — 期間で持つので、再開しても休止前の記録や間隔の数え方（開始日からの周期）は変わらない。
- 15145: `ctPausedNow`
- 15147: `applyCustomTodoPauses` — まとめて休止・再開（休止の選択→確定から）。保存とAlexaの予約の送り直しは1回だけ
- 15157: `customTodoDue`
- 15199: `bulkShiftItems` — 定期ルーティン＝その日だけの時刻（todos[ds][uid].timeOverride）／パターン予定＝その日だけの時刻（daily.patternOv）。勤務・終日の予定は対…
- 15212: `openBulkShift`
- 15215: `bulkShiftOne` — 1件ずらす。ずらせなければ理由の文字列を返す
- 15239: `renderBulkShiftModal`
- 15280: `ctExplainDay` — 返り値 {shown:予定表のその日の列に出るか, lines:[{ok,t}]}（ok=true は出る理由・情報、false は出ない理由）
- 15324: `renderCtWhyModal`
- 15344: `dueCustomTodos`
- 15351: `ctRecountOk` — 数え直しができる間隔（N日ごと・N週ごと〔曜日つきも〕）。毎月・直ごとはできない
- 15352: `recountCustomTodoFrom`
- 15376: `ctTakeRunFields`
- 15377: `moveCustomTodoDay`
- 15400: `customTodoOccurrence` — 完了/除外済みの過去回は繰り越さない（最新回のみ対象）。
- 15435: `dismissPastUnchecked` — **この完了で除外した日の一覧を返す**（完了を取り消したときに元へ戻すため）。
- 15451: `restorePastSkipped` — 完了を取り消したとき：その完了でまとめて除外した過去回を元に戻す（自分で「除外」した回は触らない）
- 15463: `ctFromDoneOk` — 曜日指定（毎週◯曜）と毎月◯日は日付そのものに意味があるので、カレンダー固定のまま。
- 15471: `reanchorCustomTodo` — 実施した日を新しい起点にする（reschedules に auto セグメントを積む）。直近12件だけ残す
- 15485: `unanchorCustomTodo` — 実施を取り消したら、その日を起点にしたぶんも取り消す（ひとつ前の起点に戻る）
- 15494: `completeCustomTodo` — 実施を記録する（すべての完了はここを通す）。fromDone の項目はこの日を新しい起点にする
- 15501: `completeCustomTodoCarry` — 繰り越しを実施した記録（今日ぶん）を作る。除外した過去回を skipped に残す
- 15506: `uncheckCustomTodo` — 完了の取り消し（チェック式・時間計測式の共通処理）。まとめて除外した過去回も戻す
- 15517: `customTodoTimeFor` — 曜日別の時間（さらに直で分けられる）があれば優先、なければ基本の timeH/timeM。
- 15549: `customTodoSpan` — tt(customTodoTimeForの戻り値)から [startMin, endMin] を得る。終了未設定は既定12分。
- 15558: `customTodoIntervalLabel`
- 15580: `nextCustomTodoDate`

### TODOタブ（15591行〜）

- 15594: `prevDay` — 日付を1日前に戻す
- 15602: `isTodoDone` — 指定アイテムが指定日に完了しているか
- 15618: `calcStreak` — 指定アイテムの連続達成日数（vdの日まで何日連続か）
- 15631: `renderTodo`

### たまにやること（N日/N週/Nヶ月ごと・曜日/シフト連動）タブ（15957行〜）

- 15958: `renderOccasional`

### アルコールタブ（16107行〜）

- 16109: `tastingDetailBox` — お酒の記録の中身（1日の一覧でも、まとめの一覧でも同じ見た目で出す）

### 🍶 お酒の記録の一覧（日をまたいで全部見返す）（16126行〜）

- 16128: `allTastingNotes` — 記録のある1杯だけを集める。{ds, drink, t}
- 16133: `tastingSearchText`
- 16137: `sortTastingNotes`
- 16145: `renderTastingLogCard`
- 16187: `tastingLogBody` — 一覧の中身だけを描き直す（検索を打つたびに画面全体を作り直さないため）
- 16229: `renderAlcohol`
- 16431: `getSoberTime`
- 16445: `removeDrink`
- 16455: `adjustDrinkWater` — 飲酒項目ごとの水分（1単位=100ml=0.1L）を増減し、飲水量(d.water)にも反映
- 16468: `recordEnd`
- 16469: `clearEnd`

### 追加・編集モーダル（16471行〜）

### 🍶 お酒の記録（テイスティングノート）（16472行〜）

- 16485: `tastingOf`
- 16486: `hasTasting`
- 16488: `roundHalf` — 星の値は0.5刻み（0.5〜5.0の10段階）。範囲外・半端な数はここでそろえる
- 16491: `cleanTasting` — 「お酒との近さ」はノンアル（度数0%）のときだけの項目なので、度数が入っていれば落とす。
- 16500: `starsLabel` — 文字で書くときは「★4.5」。0.5刻みなので星の数だけでは半分を表せないため数で添える
- 16501: `nearLabel`
- 16504: `starPicker` — 同じ値をもう一度押すと消す。onPick を渡さなければ表示だけ（読むだけの場所で使う）
- 16523: `renderAddDrinkModal`
- 16679: `renderEditEndModal`

### ログタブ（16698行〜）

### 分析ハブ（サブタブ：日次・週次／睡眠／トレーニング／総合分析／AI分析）（16699行〜）

- 16701: `dayRoutineStats` — その日のルーティン達成状況（除外を除いた実達成率）
- 16712: `heatColor`
- 16721: `overallDoneOnDay` — その日、除外を除く全ルーティンを達成したか
- 16728: `overallSkipDay` — その日のルーティンが全部「除外」だった日（連続には数えない・途切れさせもしない）（v15.108）

### ストリーク（連続達成）＋保護（月1回まで未達成を許容）（16729行〜）

- 16733: `computeStreakProtected` — あれば1回だけ許容して継続（保護日は日数に加算しない）。
- 16750: `currentOverallStreak` — 現在の連続達成（今日が未完了でも「まだ失敗ではない」ので昨日から数える）
- 16756: `bestOverallStreak` — 直近days日での最長連続（保護ルール込み・振り返り用）
- 16768: `maybeCelebrateStreak` — マイルストーン到達をお祝い（達成時に一度だけ）

### 達成ハブ（達成・未来投資）（16777行〜）

- 16778: `renderAchieveHub`

### if-thenプランニングハブ（実行意図：つまずく場面の先手を決めておく）（16788行〜）

- 16789: `renderIfThenHub`

### つながりハブ：つながり習慣＋週次ふりかえり（16798行〜）

- 16799: `renderConnectHub`

### 動機づけ面談（MI）ハブ：動機のものさし＋チェンジトーク・ジャーナル（16809行〜）

- 16810: `renderMotivationHub`

### 未来投資パネル（我慢／未来につながる行動を回数・金額で集計）（16826行〜）

- 16827: `renderInvestPanel`
- 17028: `investSpendCard` — 🎁 貯金を使う（ご褒美で使った額を残高から引く）カード。達成サブタブに設置
- 17069: `renderAchievement`

## 📈 履歴（分析タブ）：睡眠とトレーニングを過去にさかのぼって見る（17270行〜）

- 17273: `miniBars` — 小さな棒グラフ。arr=[{ds,v,t}] を古い順に。zero:true で0起点、false なら最小値の少し下を底にする
- 17296: `histPeriodRow` — 期間の切り替え（7日/30日…）
- 17308: `histStatCells` — まとめの数字を横並びに。cells=[[値,ラベル,色],…]
- 17316: `histChips` — 指標の切り替えチップ

### 🛏 睡眠履歴（17327行〜）

- 17329: `sleepHistBars`
- 17337: `renderSleepHistory`

### 🏋️ トレーニング履歴（17379行〜）

- 17381: `trainHistBars`
- 17388: `goToTrainingDay`
- 17389: `renderTrainHistory`
- 17486: `renderAnalysisHub`
- 17519: `modeStatPeriod` — 未来の日は含めない（1日あたり平均が薄まらないようにするため）。
- 17550: `periodRangeTabs` — 期間の切替タブ（1日／1週間／1ヶ月）と ‹ › のナビ。分析カードで共用する。
- 17557: `periodNavRow`
- 17572: `modeSessionListBox` — 期間の端で切れたセッションは（前から）／（先へ）を添えて、途中で切れていることが分かるようにする。
- 17601: `modeCheckBox` — 🩺 記録の点検：重なりが見つかったら知らせる（直し方は点検画面でひとつずつ選ぶ）。無ければ null
- 17618: `renderModeStatCard`
- 17740: `modeDayMetrics`
- 17751: `modeConditionInsights`
- 17775: `renderModeInsightCard`
- 17804: `renderModeDaySection` — 日別セクション：1日1行の24時間帯（いつどのモードだったか）。タップでその日の内訳を展開。
- 17855: `renderSelfLogCard` — 回数・合計/平均の所要時間・心の調子の before→after・直近のメモを表示する。
- 17911: `renderLog`

### 分析タブ（18014行〜）

### 週次レポート（18015行〜）

- 18017: `renderWeekly` — 週の推移（元・週次分析）。日次ログに統合したので、外枠の余白は持たせない。
- 18190: `renderScoreTrend` — 体調スコアの推移（時系列）カード。30日/12週/12ヶ月で平均スコアの変化を表示
- 18287: `anaBlockOf`
- 18289: `anaScoreModel`
- 18303: `anaDayScore`
- 18304: `anaLogAdj`
- 18306: `anaTCrit` — t分布の両側95%点（表を直線で補間）
- 18312: `anaDesc`
- 18320: `anaLevel`
- 18322: `anaCompare` — 2グループの平均の差（a−b）。ばらつきが0でも割れるよう、分散の下限を 0.25（標準偏差0.5点）に置く
- 18329: `anaLevelChip`
- 18333: `anaSigned`
- 18335: `anaVerdictRow` — 比べた結果の1行（「AはBより +0.8点」＋信頼度）
- 18345: `anaGroupRows` — グループごとの平均（棒）と95%の範囲（細い線）。3件未満の行は薄くして「少ない」と出す。
- 18362: `anaGroupCard`
- 18377: `anaPrevDs`
- 18378: `anaHasDay`
- 18379: `anaShiftOf`
- 18380: `anaModeHoursFirst`
- 18407: `anaFactorDef`
- 18409: `anaInv` — 小さな行列の逆行列（ガウス・ジョルダン）。p は十数個まで
- 18421: `anaDayTable` — 日ごとの表（y＝その日の体調、x＝各要因）。days を指定すると直近その日数だけ
- 18434: `anaModel` — リッジ回帰。戻り値 {n, effects:[{k,label,icon,how,unit,beta,se,t,level,eff,effSe,nObs,impact}], re…
- 18488: `anaBestModel`
- 18514: `anaThreshold` — 差がいちばんはっきりする値を探す。たくさんの値を試すぶん偶然の差が出やすいので、t を 1.25 で割って厳しめに判定する。
- 18530: `anaThresholdText`
- 18536: `anaEffectText` — 1行の説明（「1時間多く眠ると +0.8点」）
- 18541: `anaFoods` — 品目が多いほど偶然大きな差が出るので、両側4日以上ある品目だけ・差は日数に応じて小さめに見積もる（×n/(n+6)）。
- 18559: `anaFoodCard`
- 18589: `saveAnaChanges`
- 18590: `addAnaChange`
- 18595: `removeAnaChange`
- 18596: `anaChangeResult`
- 18614: `anaSummaryText` — AI に渡す「アプリで計算した分析結果」（AI には解釈と提案だけを頼み、傾向の読み取りはこちらの計算に揃える）
- 18649: `anaChangesCard`
- 18695: `anaNightModeMins` — 夜の時間帯（ds-1 の 18:00〜ds の 6:00）に重なったモードの分数
- 18700: `anaDayModeMins`
- 18702: `anaModesFrom`
- 18703: `anaWdAt`
- 18704: `anaCraveMax`
- 18735: `anaRecentDays`
- 18737: `anaDrivers` — 手前の原因：結果を「〇〇」にして同じ仕組み（リッジ回帰・信頼度）で調べる
- 18744: `anaChangePoint` — 変わり目：直近180日の〇〇の推移で、前後の平均の差がいちばんはっきりする日を探す（前後14日以上・t を2で割って厳しめに）
- 18775: `anaDriverValText`
- 18783: `anaFit` — 汎用の当てはめ（結果 y を列 X で説明）。列は標準化してリッジ（λ=1）。戻り値は列ごとの係数（元の単位あたり）と標準誤差
- 18800: `anaMediators` — 途中の変化（経路）の候補：その日の気分・飲酒欲求・体調状態（その日の記録のうち、その状態が付いた割合）
- 18816: `anaMediation` — a＝〇〇が途中の変化に与える影響、b＝途中の変化が体調に与える影響（〇〇もそろえる）、間接効果＝a×b（Sobel の標準誤差で信頼度）
- 18840: `anaByBlock` — 効く時間帯：時間帯ごとの体調（補正済み）を結果にして同じ要因で当てはめ、〇〇の効果を比べる
- 18852: `anaWhy` — なぜ？の中身を1回分まとめて計算（行を開いたときだけ・キャッシュ）
- 18861: `anaAskWhyAI` — 🤖 一般的な仕組み（AI）：記録で確かめたことはアプリが出し、AI には「一般に知られている仕組み」だけを書いてもらう
- 18876: `anaWhyBox` — 行を開いたときの「なぜ？」の表示
- 18943: `anaFactorDetail` — 行をタップすると、その要因のグループ別の平均（詳しい内容）が開く。
- 18957: `anaRankingCard`
- 19025: `renderAnalysis`
- 19363: `aiTagChip`
- 19364: `renderAIAnalysisCard`
- 19416: `buildAnalysisContext` — 総合分析の入力コンテキスト（データ部分）を組み立てる（初回分析・対話で共有）
- 19441: `buildModeContext` — AIに渡す「生活モード（時間の使い方）」の要約。1日平均・構成比・目標達成・日別内訳。
- 19465: `runAI`
- 19501: `aiAnalysisChatSend` — 総合分析の対話（データを踏まえた自由な質問応答）

### AIに質問（単体チャット）：アプリ内データを幅広く参照して事実ベースで答える（19515行〜）

- 19525: `qaNorm` — ④ 質問に期間（先月・9月・先週の土曜…）があれば、その期間の1日ごとの記録を詳しく渡す（qaRange）。
- 19528: `qaDsOf`
- 19532: `evRemindOf` — 時刻の無いもの（終日の予定・TODO・目標・時刻なしの定期ルーティン）は今までどおり時刻：remind={t:"HH:MM", note?}
- 19536: `fmtRemindBefore`
- 19538: `remindNorm` — 形をそろえる：relative＝「◯分前」の形（時刻だけの古い印は、予定の開始時刻 startMin との差にする）／そうでなければ時刻の形
- 19547: `remindBox` — o.defT()＝時刻の形で印を付けたときに入れる時刻・o.key＝どの欄か（data-remindkey）
- 19591: `ctRemindStarts` — 1つでもあれば「予定の時間／◯分前」で選べる。全部同じ時刻ならその時刻を返す（違えば null＝日によって変わる）
- 19598: `ctRemindRelative`
- 19599: `ctRemindStart`
- 19601: `remindStored` — 保存する形（メモが空なら note を持たない）。印なしは undefined（項目ごと消える）。relative＝◯分前の形で持つ
- 19603: `evRemindLabel`
- 19605: `qaEvText`
- 19609: `qaRecordDays`
- 19617: `qaRecords`
- 19656: `qaKeywords` — それが無いときだけ、ひらがなのかたまりを助詞で区切って使う
- 19669: `qaSearch`
- 19688: `qaRange` — 質問の期間：今日・昨日・今週・先週・今月・先月・今年・去年・M月・M月D日・M/D・N日前・N週間前・Nヶ月前
- 19712: `qaHitLine`
- 19714: `qaHitsBox` — 根拠の一覧（回答の下）：タップでその日へ。予定はその日の予定、ほかは日記
- 19734: `qaDateLine`
- 19764: `buildQAContext`
- 19790: `aiQAChatSend`
- 19812: `renderAIHub` — ✨は蓄積データからの総括、💬は個別の疑問。順に並べると「まず全体、次に深掘り」で読める。
- 19818: `renderAIQACard`
- 19831: `renderAIChat` — AIチャットUI（分析・スケジュール共用）

## エクスポート・インポート（全データ対応）（19859行〜）

- 19864: `downloadJSON` — iPhone の Safari は、押した直後に URL を消すと保存されないことがあるので、少し待ってから消す
- 19870: `exportData`
- 19874: `exportDataInner`
- 19882: `buildBackupPayload` — バックアップの中身（手動の書き出しと ☁️ConoHa 同期で共通）

## ☁️ ConoHa 同期（v15.69）：第1段階＝自動でサーバに預ける／第2段階＝別の端末（PCなど）で読み込む（19965行〜）

- 19972: `getSyncCfg`
- 19973: `setSyncCfg`
- 19974: `syncReady`
- 19975: `syncDefaultDevice`
- 19977: `syncMarkDirty`

### 双方向の同期（v15.70）：項目ごとの「最後に変えた時刻」を持ち、両方の端末で変えたときは新しいほうを残して混ぜる（19984行〜）

- 19989: `syncUnits` — 時刻は端末ごとに _syncstamps（{ユニット:変えた時刻}）。消したユニットも消した時刻を残す（消したことも新しいほうが勝つ）。
- 20008: `syncElKey` — 一覧の1件を見分ける鍵：uid → t（記録した時刻）→ 中身そのもの（食べたものの名前など）
- 20010: `syncElTime` — 一覧の並び：時刻のあるものは時刻順（翌日のものは後ろ）、ないものは入れた順
- 20015: `syncBuild` — ユニットから中身を組み立て直す（syncUnits の逆）
- 20034: `getSyncStamps`
- 20038: `saveSyncStamps`
- 20046: `syncStampNow` — 前に見たときと比べて、変わった・消えたユニットに今の時刻を付ける（はじめては基準を覚えるだけ）
- 20056: `syncStampSoon`
- 20058: `syncDupSig` — 重複を見分けるしるし：種類・名前と時刻（時刻のない記録は重複を見ない）
- 20066: `syncArchKey` — 年ごとに ConoHa に置いている年の記録のユニットか（logs / dailies / todos / modeLog の日付から）
- 20067: `syncMerge`
- 20090: `_hex`
- 20092: `syncDeriveKeys` — 合言葉 → 暗号の鍵（端末の中だけ）とサーバに見せる値。どの端末でも同じ合言葉なら同じ値になる
- 20098: `syncAesKey`
- 20100: `syncStreamBytes`
- 20102: `syncEncode` — 形式："HS1"＋圧縮(1)/なし(0)＋IV(12)＋暗号文
- 20109: `syncDecode`
- 20116: `syncFetch`
- 20121: `syncErrMsg`
- 20123: `syncUpload` — 今のデータを送る。force＝別の端末の新しいデータがあっても、この端末の内容で上書きする（前の版はサーバに残る）
- 20150: `syncMeta`
- 20152: `syncDownload` — サーバのデータ（id があればその版）を取ってきて、中身を返す
- 20160: `syncMergeFromServer`
- 20177: `syncApply` — asChange＝この端末の変更として扱う（過去の版に戻したとき：戻した所に今の時刻を付けて、次に送ると他の端末でも勝つ）
- 20195: `syncPullInteractive`
- 20209: `syncPutArchive` — 年ごとに書き出した記録（アーカイブ）を ConoHa にも預ける（版とは別の、消えない場所。暗号化は同じ）
- 20219: `syncListArchives`
- 20220: `syncGetArchive`
- 20226: `syncViewRemote` — ConoHa の過去の版・年ごとの記録を「見るだけ」で開く
- 20232: `syncMergeArchiveInteractive`
- 20240: `fmtSyncTime`
- 20242: `syncAutoTick` — 毎分：変更があってから2分たったら送る（失敗が続くときは5分あける）
- 20251: `syncCheckRemote` — 開いたとき・画面に戻ったとき：サーバの方が新しければ読み込む（この端末に送っていない変更があれば聞く）
- 20267: `syncPeriodicCheck`

## 📨 Claude からの提案（限定書き込み・v15.78）：Muse が propose.php に置いた暗号化され…（20284行〜）

- 20292: `propUrl`
- 20293: `propFetch`
- 20297: `propLoad`
- 20298: `propSave`
- 20299: `getPropCache`
- 20300: `getPropDone`
- 20301: `markPropDone`
- 20303: `propPeriodKeyOk` — 期間キーがアプリの形か（pkParse で読めて、中身も正しい）
- 20314: `_propStr`
- 20315: `_propInt`
- 20317: `propCheckOp` — 1つの op を確かめて、受け付ける項目だけにした形を返す（だめなら {err}）。dup＝もうあるので反映しない
- 20367: `propShopDup` — 買物リストに同じ文面の、まだ買っていない項目があるか
- 20369: `propValidate` — 提案全体を確かめる → {ok, ops:[{op,dup}], reason, err}
- 20382: `propRefresh` — サーバの保留中の一覧を見て、新しい提案を取ってくる（同期のついで）
- 20406: `propItems` — 表示用：今のデータで確かめ直した提案の一覧（反映待ち）と、読めない・形が違うもの
- 20412: `propPickedColor` — 🎨 提案の予定に自分で選んだ色（提案ID→操作の番号→色。端末の中だけ・決めたら消す）（v15.94）
- 20413: `propDecide`
- 20455: `propDeleteBad`
- 20462: `propOpText` — 提案の1つの操作を読みやすく
- 20472: `proposalsCard` — ホームの「📨 Claude からの提案」カード（反映待ちがあるときだけ）
- 20513: `renderSyncPanel` — ⚙設定のカード
- 20632: `importData`
- 20655: `backupSummary`
- 20668: `applyBackupPayload` — バックアップの中身を今のデータに反映する（手動の読込と ☁️ConoHa から読み込むで共通。今のデータは上書き）

### バックアップの閲覧（読み取り専用・現在のデータは上書きしない）（20751行〜）

- 20753: `viewBackupFile`
- 20763: `viewBackupPayload` — バックアップの中身を「見るだけ」で開く（今のデータは保存も上書きもしない）。ファイルからと ☁️ConoHa から（過去の版・年ごとの記録）で共通
- 20818: `exitBackupView`
- 20827: `renderAddNapModal`
- 20876: `renderAddAwakeModal`
- 20918: `recentMedNames` — 過去に記録した薬名（よく使う候補）
- 20925: `renderAddMedModal`
- 20975: `renderTemptationModal` — 🚪 外に飲みに行きたくなったら押す「踏みとどまりボタン」
- 21109: `renderAddEjacModal`
- 21171: `renderEditSessionModal`
- 21222: `renderCustomTodoModal`
- 21530: `renderEditCheckTimeModal`

### 🕒 モードの時間を直すモーダル（21563行〜）

### 🕒 モードの時間を挿入するモーダル（21566行〜）

- 21568: `openModeInsert` — 記録し忘れた時間を後から埋めたり、長いモードの途中に別のモードを差し込む。
- 21581: `renderModeCheckModal` — 🩺 モードの記録の点検：見つかった問題をひとつずつ、どう直すか選ぶ
- 21652: `renderModeInsertModal`
- 21740: `openModeTimeEdit`
- 21749: `renderModeTimeModal`
- 21879: `renderEditTimerModal`

## 起動（21930行〜）

### 入力画面（モーダル）の外側を押したとき（v15.129）（21963行〜）

- 21968: `isTypingEl`

### 入力中は、同期などの裏の描き直しを待つ（v15.129）（21975行〜）

- 21978: `isEditingNow`
- 21979: `bgRender`
- 22037: `updateNowLine` — 現在時刻ラインだけを再描画なしで自動更新（30秒ごと）
