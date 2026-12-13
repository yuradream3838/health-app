# CODEMAP-INDEX — health.html の関数・区切りの一覧（自動生成）

> **手で直さない。** `node tools/codemap-index.js` で作り直す（v15.131 時点・トップレベルの関数 1248 個）。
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
- 1838: `updateHeaderDynamic`

### ヘッダー（1874行〜）

- 1876: `headerModeStrip` — ヘッダーの「今のモード」帯（日付の上に常時表示）。タップでそのモードの画面、🔀で切替画面。
- 1911: `renderHeader`
- 2023: `prevDate`
- 2030: `nextDate`

### ウィジェットの表示項目（ユーザーが表示/非表示を選べる）（2038行〜）

- 2064: `getWidgetSections`
- 2065: `wSecOn`
- 2066: `saveWidgetSections`
- 2068: `widgetOrder` — 表示順（保存済みの順＋未登録の新項目は末尾）
- 2075: `saveWidgetOrder`
- 2076: `moveWidgetSection`
- 2077: `widgetSectionLabel`

## 就寝リズム（就寝ドリフト対策）（2079行〜）

- 2082: `getSleepGoal`
- 2083: `saveSleepGoal`
- 2084: `sleepTol`
- 2085: `cdLeadMin`
- 2086: `windLeadCommon`
- 2088: `windLeadForShift` — v15.107：直ごとの寝支度リード（sleepGoal.windLeadByShift={s1,s2,off,off2}・無い直は共通）
- 2089: `windLeadMin`
- 2091: `sleepGoalByShift` — 睡眠目標が直別か（byShift または 連動先の睡眠パターンがbyShift）
- 2093: `bedTimeForShiftKey` — 各直の就寝時刻 {H,M}（連動パターン→byShift設定→共通の順）
- 2098: `bedTimeCommon`
- 2100: `syncWindPattern` — 寝支度パターンの時刻を「就寝目標−リード」へ自動同期（直別なら各直で）
- 2114: `sleepNightDay` — 就寝の「夜」を所有する日：午前中（0〜11時）はまだ前夜の続きなので前日を指す
- 2115: `windTargetNightMin`
- 2116: `windCountdownMin`
- 2117: `toNightMin`
- 2118: `bedFloatToNightMin`
- 2119: `fmtHM`
- 2121: `sleepTargetForDate` — その日の就寝/起床目標（直別が有効ならその日のシフトで、無ければ共通）
- 2127: `bedTargetNightMin`
- 2129: `recentBedNights` — 直近days夜の実就寝（夜基準分＋その夜の目標とのズレdev）。昨夜(=昨日のbedTime)から過去へ
- 2131: `bedDrift` — ドリフト（目標より遅い方向のズレdevが増えている＝diffが正）
- 2137: `bedStreak` — 目標±許容内に寝た連続夜数（その夜の目標で判定）
- 2139: `bedCountdownMin` — 今夜の就寝までの分（負=超過）。今日のシフトの目標で
- 2140: `windDownAt`
- 2144: `startWindDown` — 新しく記録したときだけ true を返す。
- 2153: `saveWindDownTime` — 0〜11時の指定は「その夜の翌日」＝日付をまたいだ深夜として扱う。
- 2165: `openWindEdit` — 🛏 寝支度の時刻を編集するUIを開く（いまの記録値を初期値にする）
- 2169: `goToSleepSettings`
- 2171: `sleepRhythmSettingsCard` — 就寝リズムの設定カード（設定画面に配置）。目標の入力フォーム
- 2254: `sleepRhythmCard` — 就寝リズムカード（full=生活記録：推移まで／compact=ウィジェット）※設定は設定画面
- 2380: `backupDaysAgo` — 最終バックアップからの経過日数（未実施は null）

## 🌙 睡眠前モード（寝支度を始めると全画面で起動する専用画面）（2387行〜）

- 2392: `routineGroupItems` — 指定グループ（例 "night" / "morning"）に割り当てたルーティン項目を、ルーティンと同じ並び順で返す
- 2399: `itemModes` — 表示するモードは複数選べる（modes:[…]）。mode は先頭のモード（旧版との互換のため一緒に持つ）
- 2400: `setItemModes`
- 2401: `routineItemsForMode`
- 2407: `routineModeSections` — 未所属の項目は最後に「その他」としてまとめる。 -> [{key,title,color,items}]
- 2420: `windDownChecklistItems`
- 2422: `toggleTodoQuick` — 汎用の「完了/未完了」トグル（チェック式・タイマー式の両対応。睡眠前モード用の簡易版）
- 2440: `sleepModeTick` — 時計を1分ごとに更新（睡眠前モード起動中のみ）
- 2445: `exitSleepMode`
- 2447: `sleepModeEntryCard` — 睡眠前モードの入口カード（寝支度中〜就寝記録まで表示）
- 2460: `renderSleepMode`

## 🧭 セルフモード（気分・状態の切り替え支援）— 睡眠前モードの汎用版（2594行〜）

## 🕒 ライフモード（常に1つの生活モードに属し、時間を記録する）（2607行〜）

- 2638: `isCareMode` — ケアモード（時間は計測するが「いつもの生活」ではないモード）かどうか
- 2639: `getLifeModes`
- 2645: `migrateModeOrder`
- 2657: `migrateSeikatsuMode`
- 2685: `saveLifeModes`
- 2686: `lifeModeDef`
- 2688: `migrateLifeModes` — 既存の保存済みモード一覧に、新しい既定モード（朝/飲み/睡眠前など）を不足分だけ補完
- 2690: `getModeLog`
- 2694: `saveModeLog`
- 2695: `currentModeSession`
- 2696: `currentLifeModeKey`
- 2699: `dayCutoffH` — 就寝を記録し忘れた場合の安全弁として、フォールバック時刻（既定12:00＝正午）以降は当日にする。
- 2702: `activeDay` — 起床を記録しないままでも、dayCutoffH（既定12時）を過ぎたら当日にする
- 2709: `nightDayOf` — その時刻の「夜」の日（就寝・中途覚醒を持つ日）と「朝」の日（起床を持つ日）。正午より前は前の晩の続き
- 2710: `wakeDayOf`

### 🔊 Alexa連携（2711行〜）

### 名前付きトリガー（2721行〜）

- 2723: `getAlexaTriggers` — 「照明を落とす」のように名前を付けて1つ作っておき、モード・予定・就寝目標などから選ぶ。
- 2724: `getAlexaModes`
- 2725: `getAlexaSleep`
- 2726: `alexaTrigger`
- 2727: `alexaTriggerReady`
- 2728: `newAlexaTriggerId`
- 2729: `addAlexaTrigger`
- 2730: `setAlexaTrigger`
- 2731: `removeAlexaTrigger`
- 2737: `saveAlexa`
- 2742: `migrateAlexaHooks` — 旧い形（モードごとにURLを直接持っていた）を、名前付きトリガーへ移す
- 2758: `alexaRelayUrl`
- 2759: `alexaUsingRelay`
- 2761: `alexaCall` — 叩く。done({ok,msg,body,status,blind}) で結果を返す（そのまま叩くときは blind=true＝結果が分からない）
- 2784: `alexaFireMode` — モードに入ったとき。起動直後の自動復帰では鳴らさない（開くたびに鳴ってしまうため）
- 2794: `switchLifeMode`
- 2803: `noteWakeOnLeaveSleep` — 夜中に🏠生活などへ一時的に移っただけ（トイレ等）では起床にしない（そのあと睡眠へ戻ることがあるため）
- 2813: `recordSleepAwakening` — 夜中に目が覚めて落ち込み・さみしいモードを使った時間は、眠れていない時間だから。
- 2872: `awakeDayOf` — 中途覚醒は「その夜の日」（就寝と同じ日）に持つ（v15.34。以前は目が覚めた朝の日）
- 2875: `noteAwakeOnCareEnter` — 手で先に押してあればそちらを使う。睡眠へ戻ると上で締め、朝などへ出たら起床なので消す。
- 2889: `getModeGoals` — モード別の「1日の目標時間（分）」。0/未設定なら目標なし
- 2890: `saveModeGoals`
- 2893: `modeGoalOf` — 古い形（数値ひとつ＝これ以上）もそのまま読めるようにしておく。
- 2899: `modeGoalMin`
- 2900: `modeGoalMax`
- 2901: `setModeGoal`
- 2908: `modeGoalStatus` — 目標に対していまどうか。以上／以下のどちらを外しているかまで返す
- 2914: `modeGoalLabel`
- 2920: `nonCareModes` — 既定モードにできるのは「いつもの生活」側のモードだけ（ケアは除く）
- 2921: `getDefaultMode`
- 2925: `modeUsesTags`
- 2926: `getModeTags`
- 2931: `saveModeTags`
- 2932: `currentModeTag`
- 2935: `setCurrentModeTag` — そこまでの時間を前のタグのまま残すため、セッションをその場で区切って新しく始める。
- 2943: `modeTagTotalsForDay`
- 2949: `modeTagTotalsForRange`
- 2950: `setDefaultMode`
- 2951: `ensureActiveMode`
- 2953: `gohomeComplete` — 帰宅ルーティン（gohomeグループ）が全て完了しているか。項目が無ければ完了扱い
- 2954: `endLifeMode`

### 🕒 モードの時間を直す（2955行〜）

- 2962: `modeSessionBounds` — その境目を動かせる範囲と、一緒に動く隣のセッションを返す
- 2980: `setModeSessionTime` — 実際に動かす。範囲外なら理由を返して何も変えない

### 🛏 寝支度スタート ↔ 🌙睡眠前モードの開始 を同じ時刻に保つ（2988行〜）

- 2993: `nightDayOfTs` — その時刻が「どの夜のもの」か。正午より前は前日の夜（深夜＝その夜の続き）
- 2995: `sleepprepSessionForNight` — その夜の睡眠前モードのセッション（いちばん新しいもの）
- 3001: `syncWindDownFromMode` — モードの開始を直した → 寝支度スタートも同じ時刻にする
- 3011: `syncModeFromWindDown` — 前後のモードとぶつかって動かせなかったときは、その理由を返す（記録自体は残す）
- 3028: `insertModeSession` — 終わりが「いま」に届くときは、その挿入が進行中のモードになる。
- 3062: `mergeAdjacentModes` — 隣が同じモードになったらつなげ、1秒未満の切れ端は捨てる（無駄な切り替えを残さない）
- 3079: `deleteModeSession` — 消したのが進行中なら、前のモードが進行中に戻る。

### 🕒 モードの記録の点検（3092行〜）

- 3101: `modeFixDefault`
- 3103: `modeOverDays` — 1日の合計が24時間を超えている日
- 3112: `modeLogProblems`
- 3138: `applyModeLogFixes` — 選んだ直し方を当てる。choices={問題id:選択肢}（省略は既定）。返り値＝直した件数
- 3174: `zeroModeSessions` — 1分未満で終わっている記録（一覧で「0分」に見えるもの）をまとめて消す
- 3175: `cleanupZeroModes`
- 3194: `resolveModeTime` — 0時をまたぐモード（睡眠など）でも「前日にする」のような操作が要らない。
- 3207: `nextModeAfter` — このモードを終えたら次に入るモード（ボタンに行き先を出すために使う）
- 3217: `nextModeLabel`
- 3219: `prevNonCareSession` — 進行中セッションより前にいた「ケアでない」モード（ケアを終えたら元いた生活へ戻すために使う）
- 3225: `finishLifeMode` — モードを終了する。次モードが決まっていればそこへ自動で切り替える（決まっていなければ既定モードへ戻る）
- 3239: `isPeek` — 時間は記録されず、モードを終える/切り替える操作はプレビュー中は出さない。
- 3240: `closePeek`
- 3246: `peekDisabled`
- 3256: `careQuickRow` — ケアを終えると直前のモードへ自動で戻るので、押しても居場所は失われない。
- 3275: `peekBanner`
- 3289: `openLifeMode`

### 自動切替（勤務シフト起点。手動切替は次の境界まで優先）（3309行〜）

- 3310: `autoModeKey`
- 3317: `saveAutoState`
- 3319: `autoModeTick` — 実行：勤務境界をまたいだら自動でモードを切替。true を返したら再描画が必要

## 🔔 セルフスイッチ・ナッジ（今の状態に合わせて切り替えを提案）（3339行〜）

- 3342: `getWakeGoal`
- 3343: `saveWakeGoal`
- 3344: `wakeGoalMinsFor`
- 3345: `moodCheckMin`

### 🔔 通知（切り替え提案）の項目と設定（3346行〜）

- 3370: `nudgeDef`
- 3372: `fmtMinLabel` — 分 → 「90分」「3時間」「1時間30分」
- 3373: `getNudgeRules`
- 3378: `nudgeOn`
- 3380: `nudgeNum` — その項目の時間設定（分）。未設定なら既定値
- 3385: `setNudgeNum`
- 3392: `setNudgeOn`
- 3394: `sleepNudgeLead` — 就寝の提案を出し始める「目標の何分前から」。未設定なら就寝リズムのカウントダウンに合わせる
- 3396: `quietHours` — 端末通知を鳴らさない時間帯（バナーは出る）。from==to なら無効
- 3397: `inQuietHours`
- 3402: `notifyRepeatMin`
- 3403: `nudgeCfgPayload`
- 3404: `applyNudgeCfg`
- 3405: `saveNudgeCfg`
- 3407: `canNotify` — 端末通知（ローカル通知）。サーバなしのためアプリ起動中/バックグラウンド中のみベストエフォート
- 3408: `requestNotify`
- 3412: `fireNudgeNotification`
- 3421: `nudgeNotifyTick` — 「通知を出さない時間帯」の間は鳴らさない（アプリ内のバナーは今までどおり出る）
- 3433: `getNudgeState` — 当日・トリガー別の snooze/dismiss/answered 状態
- 3434: `saveNudges`
- 3435: `nudgeR`
- 3436: `nudgeActive`
- 3437: `snoozeNudge`
- 3438: `dismissNudge`
- 3441: `mealKeyFromTitle`
- 3447: `mealRoutineDone`
- 3449: `scheduledMealsForDay` — その日の予定から食事の予定時刻を集める（同じ食事は最も早い予定を採用）。{key,startMin,label}[]
- 3457: `currentMealDue` — 予定時刻を過ぎて未記録の食事があれば返す（予定時刻〜+2時間の間だけ提案）
- 3464: `evalNudges` — 全ルールを評価して最優先の1件を返す（なければ null）
- 3491: `afterMoodRecorded` — （絵文字5択だった頃と同じしきい値。1〜10 のうち 4以下＝落ち込み、10＝たかぶり）
- 3497: `nudgeBanner`
- 3528: `modeTotalsForDay`
- 3530: `modeTotalsForRange` — 複数日のモード別時間を合算（キー→ミリ秒）
- 3534: `modeSessionsForRange` — 合計は modeTotalsForRange と一致する。
- 3549: `modeSegmentsForDay` — その日(0〜24時)を、選択していたモードで切り出したセグメント。予定タブの色帯と日別集計で共用。
- 3560: `routineItemSec` — ルーティン項目の当日の計測秒（タイマー式：セッション/開始終了の合計。実行中は現在まで加算）
- 3563: `openRoutineTimeEdit` — モード画面からルーティンの記録時刻を直す（タスクタブと同じ画面を開く。vd はモード画面の日＝state.rtEditVd）
- 3574: `rtTimeChip` — 「7:30 ✏️」のような小さい時刻ボタン（押すと時刻を直す画面）
- 3576: `routineItemRow`
- 3644: `lifeTick`
- 3646: `renderModeSwitcher` — フルスクリーン：モード切替画面（生活モード＋ケアモード＋編集）
- 3693: `renderModeEditor`
- 3748: `notifyNumField` — ①全体のON/OFF ②端末通知 ③通知を出さない時間帯・再通知の間隔 ④項目ごとのON/OFFと時刻・分
- 3756: `nudgeRuleCard` — 1項目ぶんのカード（ON/OFF＋その項目の時間設定）
- 3809: `renderNotifyPanel`
- 3817: `renderNudgeConfig`
- 3873: `addWaterGlass` — 💧 水を1杯（0.2L）足す。モード画面のボタンはどれもこれを使う
- 3874: `addWaterL`
- 3876: `appendModeWater` — 💧 飲水量（v15.110）：どのモード画面にも同じ行を出す（保存先は日記の飲水量 daily.water と同じ）
- 3890: `openAddDrink` — 🍺 飲み物の追加画面を開く（アルコールタブと同じ）。nextDay＝翌日扱いで記録する（深夜0時すぎの基準日ずれ）
- 3895: `openFoodFor` — ・品目名の一覧（foods）に無くても、食事ごとの記録（foodLog）にある品目は選んだ状態にする
- 3902: `openFoodRecord`
- 3904: `foodMerge3` — 自分の変更（開いた時点 base → 画面の draft・sel）を、いまの記録 cur に重ねる。返す {log, foods}
- 3918: `foodRebase` — 記録画面を開いている間に同期などで記録が変わったら、画面の中身を最新に合わせ直す（自分の変更は残す）

### 🧘 瞑想タイマー（🛋休息モード）（3926行〜）

- 3934: `timerVibrate`
- 3935: `medChime`
- 3942: `medStart`
- 3950: `medStop`
- 3951: `medFinish`
- 3957: `medEnsureTick`
- 3967: `openEditDrink` — 飲み物の記録を編集画面で開く（アルコールタブ・🍶飲み/🍻外飲モードの一覧で共通・v15.131）
- 3968: `drinkRecordList`
- 3987: `meditationTimerCard`
- 4008: `lifeActionBtn`
- 4010: `lifeRoutineChecklist` — 指定した項目リストを1枚のチェックリストカードとして描画（見出し・達成数・合計時間つき）
- 4025: `ctShowModes` — v15.108：「表示するモード」（ct.showModes）を選んだものは、そのモードに出す（選んでいなければ既定モード）
- 4026: `ctInMode`
- 4027: `customTodosForMode`
- 4048: `modeCustomTodoRow` — 定期ルーティンの1行（チェック式＝✓トグル／時間計測式＝▶開始・⏹停止）。予定タブにあったものと同じ操作。
- 4108: `appendModeRoutines` — そのモードに割り当てられたルーティンを、まとめごとのカードにして inner に追加する
- 4122: `appendModeCustomTodos` — 🔁 定期ルーティン（このモードに割り当てた分）をカードにして追加
- 4133: `modeTagPicker` — 🏷 モードのタグを選ぶカード（交流モードなど）。その場で追加・改名・削除もできる。
- 4171: `renderLifeScreen` — 背景のグラデーションは上が半透明なので、下に #0b1120 を敷いて後ろのアプリ画面が透けないようにする
- 4319: `getSelfChecksCfg`
- 4324: `saveSelfChecksCfg`
- 4326: `selfChecklistCard` — モードのチェックリスト（表示＋その場編集）。チェック状態は state.selfChecks に添字で保持（モード起動ごとにリセット）
- 4363: `getSelfModeLog`
- 4364: `saveSelfModeLog`
- 4366: `enterSelfMode` — resume=true（既に進行中のモードを開き直した）のときは、経過時間・チェック・待ちタイマー・メモ・気分を引き継ぐ
- 4379: `selfModeStartAt` — 開き直しやアプリ再起動でもリセットされないようモードセッションの開始時刻を使う。
- 4385: `exitSelfMode` — opts.keepMode＝モードの時間は終わらせない（このあと自分で次のモードを選ぶとき。選んだ時点で朝の時間が終わる）
- 4412: `leaveSelfScreen` — ヘッダーの現在モードバーからいつでも戻ってこられる。
- 4416: `selfModeTick`
- 4420: `breathingGuide`
- 4431: `selfCondHour` — 記録先は基準日(activeDay)の「現在の時刻」。
- 4435: `selfCondDay` — 「前日の同じ時刻」（＝24時間前）に入ってしまうため、ここでは必ず実際の日付を使う。

### 💓 脈拍（任意）：数字を入れるか、15秒のタイマーで測る（4436行〜）

- 4441: `pulsePhaseAt`
- 4442: `pulseStart`
- 4443: `pulseStop`
- 4444: `pulseEnsureTick`
- 4456: `pulseValid`
- 4458: `tempValid` — 🌡 体温（任意・v15.117）：34.0〜42.0℃、0.1刻み。体調記録（logs[].temp）に保存。脈拍と同じく時間ごとの記録画面とモード画面の体調カードの両方に出す
- 4459: `tempField`
- 4475: `pulseField` — cur＝いまの値（回/分 or null）、onSet(v)＝値を入れる、key＝どの入力欄か、pal＝色
- 4528: `selfCondRecorded` — その時間に体調の記録があるか（体調記録タブで入れた分も含む）
- 4534: `selfCondBuf` — 入力中の下書き（日付＋時刻が変わったら既存の記録から作り直す）
- 4549: `appendModeCondition` — どのモード画面でも同じ体調記録カードを出す。その時間に記録があれば1行の記録済み表示にする。
- 4555: `selfCondDoneRow` — 記録済みの時間は入力欄を出さず、1行の記録済み表示（✏️で修正できる）
- 4576: `selfConditionCard`
- 4651: `selfActionBtn`
- 4653: `ejacRows` — 💧 射精の記録：一覧の取得と、記録/編集モーダルの起動・削除。生活記録とエロモードで共用。
- 4659: `openEjacModal` — 0時を過ぎていると今の時刻は基準日の「翌日」にあたるので ON にして渡す（飲み物の追加と同じ扱い）。
- 4668: `deleteEjac`
- 4677: `ejacSectionForMode` — 🔥エロモード内の「射精の記録」セクション（記録画面を開く／一覧／編集・削除）
- 4705: `renderSelfMode`
- 4874: `bigExitBtn` — opts.pick＝記録して終えたら、決まったモードへは移らず「モードを選ぶ」画面を開く（☀️朝モード）

### ウィジェット（今日の予定＋ルーティンをまとめて素早く確認・チェック）（4881行〜）

### 🌙 前日から続いている計測（v15.109）（4883行〜）

- 4886: `todoTimerOpen` — その日の分をまだ始めていない（除外もしていない）ときだけ、前日の「計測中」を引き継いで見せる。
- 4887: `todoTimerDay`
- 4895: `todoOpenStart`
- 4896: `stopTodoTimerOn`
- 4899: `ctTimerDay`
- 4907: `ctTimerRec` — 表示用の記録（前日から続いていれば前日の記録の写し＋_carryFrom）

### ⏱ 計測中のルーティン・定期ルーティン（v15.108）（4908行〜）

- 4910: `runningTimers` — 今日と前2日のうち、計測中のもの（ルーティンのタイマー式・定期ルーティンの時間計測式）。日をまたいで続いているものも拾う
- 4920: `stopRunningTimer`
- 4924: `runningTimersCard`
- 4940: `renderWidgetView`
- 5326: `exitWidget`

### 今日タブ（5328行〜）

- 5329: `renderToday`

### 🌙 中途覚醒を睡眠と同じ「時刻の欄＋今」で記録する（5341行〜）

- 5345: `newAwakeUid` — 同じ日の中で重ならない uid（同じミリ秒に自動と手入力が重なっても取り違えないように）
- 5346: `openAwake`
- 5347: `awakeSpanMins`
- 5348: `setAwakeStart`
- 5354: `setAwakeEnd`
- 5363: `awakeRange` — 夜の通し分（その朝の前日 0:00 起点。12時より前は朝の側）。中途覚醒の重なりを調べるのに使う
- 5364: `awakeFromRange`
- 5369: `mergeAwakeInto` — まとめた記録は先にあった方の uid を引き継ぎ、ケアから入った印（modeLabel）はどれかに付いていれば残す。

### 💤 昼寝も中途覚醒と同じ「時刻の欄＋今」（v15.105）：寝た時刻だけ入れると「記録中」（open:true・mins:0）、起きた時…（5380行〜）

- 5381: `openNap`
- 5382: `setNapStart`
- 5387: `setNapEnd`
- 5393: `cancelOpenNap`
- 5394: `cancelOpenAwake`
- 5395: `awakeTimeRow`
- 5416: `buildSleepSections` — 睡眠関係のセクション（睡眠・就寝リズム・中途覚醒・昼寝）。生活記録から【睡眠】サブタブへ分離

### 🛏 夜ごとの睡眠（分析→睡眠の履歴で使う）（5566行〜）

- 5571: `sleepLogNight`
- 5593: `sleepLogNights` — 直近n夜（今夜から過去へ）。今夜はまだ就寝前のことがあるので、記録があるときだけ含める
- 5599: `sleepLogSummary` — 平均などのまとめ（記録のある夜だけで計算）
- 5613: `sleepLogBand` — 1夜ぶんの帯（18:00〜翌12:00）。就寝→起床を塗り、中途覚醒は抜き、寝支度と就寝目標の印を出す
- 5639: `sleepNightJumpDS` — 行をタップしたときの行き先もその朝に合わせる。まだ朝が来ていない夜（今夜）は就寝日のまま。
- 5641: `sleepNightRow` — 夜ごとの1行（分析→睡眠の履歴）
- 5677: `sleepLogLegend`
- 5681: `goToSleepHistory`
- 5682: `renderSleepPanel`
- 5698: `renderDailyPanel`
- 5904: `renderSummaryCard`

### 目標タブ（5934行〜）

- 5936: `getGoalKey`
- 5955: `goalPeriodLabel`
- 5974: `saveGoalTree` — 目標ツリー（年間目標→下位目標へ掘り下げる階層構造）
- 5975: `gtNewId`
- 5977: `gtFind` — 再帰探索：id のノードと親配列を返す
- 5987: `gtCollectByPeriod`
- 5995: `dailyGoalStart` — 一日目標の複数日対応：dailyEnd があれば periodKey の日付〜dailyEnd の各日に表示。完了は日ごと(dailyDone)。
- 5996: `isRangeDaily`
- 5997: `gtDailyActive`
- 5998: `gtCollectDaily`
- 6001: `gtCollectPeriodlessActive` — 予定タブ・今日ヴィジェットに「今やるべき具体目標」として表示するため。{node, anc}（ancは連動元の期間目標）。
- 6012: `dailyGoalDone`
- 6013: `setDailyGoalDone`
- 6015: `setGoalDone` — 目標の達成状態を切替。達成時は達成時刻(doneAt)を記録し、予定の「実績」に達成マーカーとして表示できるようにする。
- 6019: `openGoalAsEvent` — fromGoal等の紐付けは一切しないため、予定を実績化しても目標は達成にならず、目標を達成しても予定は消化されない。
- 6037: `goalEvents` — 🎯 その目標から作った予定（単発＋繰り返し）。予定側の goalId で結びつく

### 🎯目標の期間 ↔ その目標から作った予定の日付 を連動させる（6046行〜）

- 6050: `daysBetweenDS`
- 6052: `shiftLinkedEvent` — 予定1件を delta 日ずらす（単発はscheduleの中で移動、繰り返しは開始日をずらす）
- 6070: `syncGoalFromEvent` — 日次＝その日に、週間〜年間＝その日を含む期間に。変えたときは新しい期間のラベルを返す
- 6089: `syncEventsFromGoal` — ② 目標の期間が変わった → その目標から作った予定も同じ日数だけずらす。動かした件数を返す
- 6105: `goalEventTimeLabel` — 予定1件の時間ラベル（終日／繰り返しも扱う）
- 6112: `goToGoalEvent` — その予定を予定タブで開く（日ビュー・その日付へ）
- 6117: `dailyRangeLabel`
- 6119: `goalScheduleTargetDate` — 目標を予定化する際の初期日付：期間目標はその期間内なら今日、未来の期間なら開始日
- 6130: `goalScheduleBtn` — 📅 予定に追加。すでにこの目標から予定を作ってあれば、ボタンではなく**その予定の日付**を出す（タップでその日へ）

### 🎯 目標の達成判定（アプリ内でここ1本に統一する）（6144行〜）

- 6153: `goalRule` — （やっていない日を「やった」ことにしないため）。
- 6162: `goalAchieved`
- 6173: `goalGauge` — 進捗ゲージ（直下の子で数える）。子が無ければ null
- 6185: `migrateGoalRules` — ルール自体は「自分で判定」に寄せる（勝手に未達成へ戻さない）。
- 6200: `goalIsRollup` — ゲージで表す目標か（子があり、かつ自分で判定するのでないもの）＝週次などの積み上げ型
- 6202: `goalRuleChooser` — 達成ルールの選択UI（下位目標を作るときと、目標の編集画面の両方で同じものを使う）
- 6219: `goalPeriodRange` — periodKey → 日付範囲 {start,end}
- 6230: `countLinkedRoutineDone` — 連結した習慣（ルーティン/定期ルーティン）の期間内の実施回数
- 6246: `linkedRoutineNames` — 連結習慣の名前一覧
- 6250: `buildGoalCoachContext` — AIコーチ用：目標ツリーを階層・期間・進捗・連結習慣つきで文字列化
- 6267: `gtCollectByPeriodCarry` — same-type の periodKey は同一プレフィックスなので文字列比較で前後判定できる。
- 6281: `pkParse` — periodKey（例 quarterly_2026-Q1）の解析・表示・生成
- 6290: `pkLabel`
- 6299: `pkShort`
- 6309: `pkDefault` — 期間タイプ選択時の既定 periodKey（親の年に合わせ、閲覧中の日付を基準に）
- 6323: `migrateGoalsToTree` — 旧・期間別の自由記入目標(state.goals)を目標ツリーへ一度だけ移行する
- 6342: `gtAddChild`
- 6348: `gtUpdate`
- 6349: `gtDelete`
- 6352: `goalSortDate` — 下位目標の並び替え用の日付キー（期間の開始日。期間なしは末尾）
- 6354: `sortedGoalChildren` — 子目標を日付順に並べる（同日は元の順序を維持＝安定ソート）
- 6355: `renderGoalTreeNode`
- 6413: `renderGoalTreeModal`
- 6652: `renderGoalTree`
- 6687: `renderGoals`
- 6796: `renderGoalPeriodModal` — 期間別カードのヘッダーをタップ → その期間の目標一覧（編集・追加）

### 目標履歴モーダル（6871行〜）

- 6872: `renderGoalHistory`

### 目標履歴編集モーダル（6945行〜）

- 6946: `renderGoalEditModal`
- 7009: `renderKondo`
- 7162: `renderCravingGraph` — 飲酒欲求（時間別）グラフ。閲覧のみ（入力は体調記録の各時間から）。アルコールタブに表示。
- 7189: `doFetchWeather`

### スコア記録モーダル（7242行〜）

- 7243: `openScoreModal`
- 7251: `renderScoreModal`

### 🍽 食べたものの一覧（自分で編集できる）（7329行〜）

- 7332: `defaultFoodCats` — 記録（daily.foods）は品目の「名前」の配列なので、一覧から消しても過去の記録はそのまま残る。
- 7334: `getFoodCats` — 既定の一覧は「まだ一度も保存していないとき」だけ使う。自分で変えた一覧が常に優先で、空にしても初期の内容は戻さない
- 7335: `saveFoodCats`
- 7336: `foodCatOf`
- 7337: `foodDaysWith`
- 7339: `addFoodItem` — 追加：空・同名（どのカテゴリでも）は受け付けない。戻り値はエラー文（""＝成功）
- 7346: `renameFoodItem` — 名前を変える。past=true なら過去の記録の名前も変える（同じ食べ物として続けて数えるため）
- 7363: `removeFoodItem`
- 7367: `setFoodEmoji`
- 7372: `moveFoodItem`
- 7376: `addFoodCat`
- 7381: `setFoodCat`
- 7382: `removeFoodCat`
- 7383: `moveFoodCat`

### 食材選択モーダル（7388行〜）

- 7389: `foodInput`
- 7395: `foodMiniBtn`
- 7401: `foodAddRow` — 編集モードの品目の追加欄

## 🍽 水分・栄養の「今の目安」（v15.44）（7414行〜）

- 7501: `foodRefKey`
- 7503: `foodNutriRefOf`
- 7515: `getFoodNutri`
- 7516: `saveFoodNutri`
- 7518: `foodNutriOf` — 1人前の値（自分で入れた値 → 最初からの目安 → 食品成分表の目安（名前で探す）→ なし＝未設定）
- 7519: `setFoodNutri`
- 7521: `nutriBody` — 体重（体組成の最新 → 飲酒の設定の体重 → 60kg）と基礎代謝
- 7524: `nutriTrainHours` — その日のトレーニングの時間（🏋️トレーニングモードの時間）
- 7526: `getNutriGoal` — 1日の目標を自分で決めた項目（state.nutriGoal＝{w,p,f,c,fib}。入れていない項目は体重からの自動）
- 7527: `saveNutriGoal`
- 7528: `setNutriGoal`
- 7529: `nutriAutoTargets`
- 7537: `nutriPctOf`
- 7538: `nutriTargets`
- 7550: `setNutriGoalPct`
- 7551: `setNutriGoalKcal`
- 7552: `setNutriGoalMode`
- 7555: `nutriIntake` — log を渡すと保存前の下書き（食べたものの記録画面）で数える
- 7568: `drinkCarbG`
- 7571: `nutriNowMin` — その日の「0時からの分」（0時を過ぎた夜は1440以上）
- 7573: `nutriDayFrame` — 起床・就寝目標（分）と食事の時刻
- 7583: `nutriPace` — 今の目安：水分（ml）と栄養（1日の何割か＋次の食事）
- 7593: `foodNotesOf` — 品目に付けたメモ（その日の foodLog の note。食事ごとに違えば「・」でつなぐ）と、メモつきの表示名（v15.106）
- 7594: `foodWithNote`
- 7595: `foodDraft`
- 7598: `newFoodLogUid`
- 7603: `foodMealTimes`
- 7608: `foodMealNearest`
- 7611: `foodMealOf`
- 7613: `foodMealT` — 記録に入れる t：区分の目安の時刻。ただし今日の記録で目安がまだ先なら今の時刻（食べたから記録する＝もう「とった」量に数える）
- 7615: `foodMealNextFree` — 同じ品目を別の食事でも食べた（2行目以降）ときの区分：いつもの区分がまだ使われていなければそれ、使われていれば次の食事から空いているもの
- 7618: `foodMealDefault` — 新しく選んだ品目の区分：🍺飲みモードの上から開いたら晩酌、ほかは今の時刻にいちばん近い食事（基準日が今日でなければ夕食）
- 7621: `foodDraftAdd` — meal を渡せばその区分で（渡さなければ foodMealDefault）
- 7622: `fmtFoodT`
- 7624: `foodNutriEditor` — 品目の栄養（1人前あたり）を直す欄
- 7642: `nutriRow` — 水分・栄養の1行（とった量／今の目安・バー・1日の量）。ウィジェットと日記の💧飲水量で共通
- 7659: `nutriCard`

### 🕰 しばらく食べていないもの（7716行〜）

- 7719: `foodLastEatenMap`
- 7720: `foodStaleList`
- 7726: `foodDaysAgoLabel`
- 7728: `foodNutriFolded` — 食べたものの「今の栄養」（たんぱく質・脂質・炭水化物・食物繊維。ウィジェットと同じ1行ずつ）。log＝保存前の下書き
- 7729: `foodNutriNow`
- 7742: `foodStaleLine` — モード画面の1行：しばらく食べていないもの（上位5品）。タップで食べたものの記録を開く
- 7750: `scaleFoodUnit` — 1人前の単位を量に合わせて（例：「1パック(45g)」×1.5 →「1.5パック(68g)」・「1/2個(70g)」×2 →「1個(140g)」・「100g」×1.5 →「150…
- 7761: `foodCatFoldSet` — 食べたものの記録：分類ごとの畳み（畳んだ分類をこの端末に覚える）
- 7762: `foodCatFolded`
- 7763: `setFoodCatFolded`
- 7764: `renderFoodModal`
- 7935: `saveFoods`

## 予定タブ（日・週・月・やること・買物）（7948行〜）

- 7955: `getDefaultColor`
- 7956: `setDefaultColor`
- 7959: `colorNameOf`
- 7962: `getColorLabels` — 色に付ける意味（例：食事・運動）。{ "#hex(小文字)": "ラベル" }
- 7963: `setColorLabel`
- 7964: `colorPickerRow`
- 7981: `saveSchedule`
- 7984: `saveRepeatEvents`
- 7987: `saveTasks`
- 7992: `parseDS` — 日付ユーティリティ
- 7993: `fmtDS`
- 7994: `addDays`
- 7996: `mdLabel` — 共通の整形ヘルパー（各所でインライン定義していた重複を集約）
- 7997: `hhmm`
- 8000: `getNightAwakeMins` — ds の朝までの夜（＝前日の夜）の中途覚醒の合計分。中途覚醒は夜の日（前日）に持つ

### 🛌 眠りの質（主観・1〜5）とひとことメモ（8001行〜）

- 8005: `sleepQualOf`
- 8006: `sleepQualDef`
- 8007: `sleepQualColor`
- 8009: `setSleepQual` — 同じ評価をもう一度押したら取り消し（押し間違いをその場で消せるように）
- 8010: `sleepNoteOf`
- 8011: `setSleepNote`
- 8013: `dreamOf` — 💭 夢。起きた直後ほど覚えているので、睡眠モードの画面からも書けるようにする（保存先は質と同じ朝の日付）
- 8014: `setDream`
- 8017: `sleepNoteField` — 🛌 眠りの質の「ひとことメモ」（日記→睡眠と睡眠モードの画面で同じものを使う）
- 8025: `dreamField`
- 8034: `sleepQualPicker` — 評価を選ぶボタンの並び（睡眠タブでも睡眠の履歴でも同じものを使う）。sm=小さい版
- 8050: `getNightSleepHours` — その日の朝に起きた睡眠(＝前日の就寝→当日の起床)の時間数（中途覚醒を差し引いた実睡眠）。未記録は null
- 8057: `migrateFoods` — 旧食材「ヨーグルト・乳酸菌飲料」を「乳酸菌飲料」に置き換え
- 8068: `migrateSleepModel` — 旧睡眠(sleepStart=就寝/sleepEnd=起床、同日)を新モデル(bedTime=当夜就寝/wakeTime=当朝起床)へ移行
- 8086: `repeatMatches` — 繰り返し予定が指定日にマッチするか
- 8113: `daySpanInclusive` — 2つの日付（YYYY-MM-DD）間の日数（含む両端）：同日=1
- 8114: `getEventsForDate`
- 8138: `repeatLabel` — 繰り返しタイプのラベル
- 8151: `itemAbsSpan` — 日跨ぎ対応：予定/実績の絶対分スパン（endNextDay または 終了<開始 で翌日へ延長）
- 8160: `crossOwnerSeg` — 所有日(vd)に表示する部分：[start, min(1440,end)]
- 8162: `crossTailSeg` — 翌日にまたがった尾部：[max(0,start-1440), end-1440]（開始が翌日の実績は翌日側で正しい開始時刻に）
- 8166: `goalActualsForDate` — 通常目標は node.doneAt、範囲一日目標は dailyDone[vd] のタイムスタンプを達成時刻に使う。
- 8184: `getRoutineOverride` — ルーティン実績ブロックの「その日だけの表示名・メモ」上書き（所有日DD＋グループキーで管理）
- 8185: `setRoutineOverride`
- 8186: `clearRoutineOverride`
- 8187: `routineOverrideTitle`
- 8189: `actualNoteOf` — 実績（睡眠・飲酒など、専用の編集を持たないブロック）へのメモ。日付＋キーで管理
- 8190: `setActualNote`
- 8191: `openActualMemo`
- 8192: `renderActualMemoModal`
- 8210: `getActualActivities`
- 8430: `openAddEvent` — 予定の新規追加（時刻タップからも利用）
- 8444: `openRoutineActualEdit` — ルーティン実績ブロックの「その日だけ」表示名・メモを編集
- 8452: `renderRoutineActualEditModal`
- 8489: `openActualEdit` — 実績（予定外の突発的な行動を含む）の追加・編集
- 8512: `renderActualModal`
- 8601: `ctClipToVd` — 計測の区間 [開始, 終了（無ければ今）] のうち、日 vd にかかる分を、その日の0時からの分で返す。かからなければ null
- 8604: `getPlannedExtras` — 左（予定）列に出すパターン由来のブロック（シフト計画＋パターン予定）
- 8675: `dayOccupancy` — 予定追加モーダルで「その日の予定・空き時間」を確認するために使う。excludeUidの予定は除外（編集中の自分自身）。
- 8701: `effectivePattern` — 「この日以降で時間を変更」（過去はそのまま）: p.reschedules の中で from<=ds の最新セグメントを適用
- 8717: `patternTimesFor` — どの日に掛かっていたかを調べるために使う）
- 8748: `patternCoversDay` — 予定の描画とまったく同じ計算をして、0時をまたぐぶんだけを「前日分」として扱えるようにする。
- 8758: `openPatternEdit` — パターン予定ブロックのタップ → 編集モーダル
- 8764: `timeField` — 自由入力の時刻フィールド（HH:MM）
- 8772: `renderPatternEditModal`
- 8976: `renderPlanCustomTodoModal` — 予定に出ている定期ルーティンをタップ → この日のみ削除など
- 9200: `padBody` — 汎用サブタブハブ（サブバー＋本文）
- 9201: `renderSubHub`

### 日記ハブ（生活記録・体調記録・アルコール）（9219行〜）

## トレーニング：体組成記録（写真から自動入力・推移）＋ ルーティン連動（9221行〜）

- 9230: `getBodyComps`
- 9231: `saveBodyComps`
- 9232: `bodyCompsSorted`
- 9233: `latestBodyComp`
- 9234: `prevBodyComp`
- 9235: `upsertBodyComp`
- 9236: `removeBodyComp`
- 9238: `parseJSONLoose` — ゆるくJSONを取り出す
- 9239: `bcNum`
- 9241: `fileToDownscaledBase64` — 画像を縮小してbase64（data:接頭辞なし）に
- 9243: `extractBodyCompFromPhoto` — 写真から体組成をAIで読み取り→確認フォームへ
- 9257: `openBodyCompForm`
- 9258: `renderBodyCompModal`

### ルーティンのトレーニング（timer/multi）連動（9283行〜）

- 9284: `trainingRec`
- 9285: `trainingSessions`
- 9286: `trainingMinutes`
- 9287: `gymVisited`
- 9288: `gymCountThisWeek`
- 9289: `gymCountThisMonth`
- 9291: `bcTrendChart` — 体組成の推移ミニ折れ線（metric）

### ワークアウト（種目/マシン・重量・回数・セット）。日次に保存（9308行〜）

- 9309: `workoutsOn`
- 9310: `setWorkouts`
- 9311: `addWorkout`
- 9313: `allWorkouts` — 全履歴（日付つき・新しい順）
- 9315: `workoutNames` — 種目名の一覧（最近使った順）
- 9317: `lastWorkout` — その種目の直近記録（今日vd以外の最新、無ければ全体の最新）
- 9319: `bestWorkout` — 最高の負荷：重量がいちばん重い回（同じ重量なら回数×セットが多い回）
- 9321: `woTotalReps` — 回数×セット（セットが無ければ1セット）
- 9323: `bestVolumeWorkout` — 最高の回数：回数×セットがいちばん多い回（同じなら重い回）

### 有酸素（ランニングマシン等：速度km/h・時間min・距離km）。日次に保存（9325行〜）

- 9327: `cardioOn`
- 9328: `setCardio`
- 9329: `addCardio`
- 9330: `allCardio`
- 9331: `cardioNames`

### タイマー式有酸素：区間(segment)ごとに速度を保持し、距離は速度×時間から自動計算（9332行〜）

- 9333: `cardioRunning`
- 9334: `cardioSegSeconds`
- 9335: `cardioSegDistanceKm`
- 9336: `fmtSecMS`
- 9338: `cardioLive` — 進行中セッションの現在値（最終区間は開始時刻から現在までを加算）
- 9347: `startCardio`
- 9349: `_cardioCloseLastSeg` — 進行中セッションの最終区間を閉じる（経過秒を確定）
- 9350: `cardioChangeSpeed`
- 9351: `stopCardio`

## 🌙 寝支度の時間のポップアップ（v15.104）：寝支度の時刻（就寝目標 − 寝支度にかける分＝windTarget…（9353行〜）

- 9361: `nightGateToggle` — ポップアップの一覧の1行をタップ：済み ⇄ まだ（v15.119）。ルーティンは睡眠前モードと同じ toggleTodoQuick、定期ルーティンは完了／取り消し（計測中なら止め…
- 9371: `nightGateItemsBox` — ポップアップの「今夜のルーティン」（タップでチェック。押すたびにこの部分だけ作り直す）
- 9389: `nightGateItems` — ポップアップに出すルーティン（その夜の分）：毎日のルーティンはいつも、定期ルーティンはその夜に該当する（繰り越し含む）ときだけ
- 9401: `getNightGateCfg`
- 9403: `saveNightGateCfg`
- 9404: `nightGateRec`
- 9405: `setNightGateRec`
- 9407: `nightGateDue` — いま出すか：寝支度の時刻を過ぎて（5時間以内）、まだ始めていない・寝ていない・例外にしていない・延長中でない
- 9415: `nightGateCheck`
- 9424: `nightGateShow`
- 9450: `renderNightGatePanel` — ⚙設定のカード
- 9493: `windDownAtFor`

## 🔁 定期ルーティンのお知らせ（v15.120）：選んだ定期ルーティンは、その日の開始時刻になったら全画面のお知らせを…（9495行〜）

- 9501: `getCtGateCfg`
- 9503: `saveCtGateCfg`
- 9504: `ctGateItemCfg`
- 9505: `ctGateRec`
- 9506: `setCtGateRec`
- 9508: `ctGateDue` — いまお知らせを出す回（いちばん早く始まったもの）。無ければ null
- 9525: `ctGateCheck`
- 9536: `ctGateShow`
- 9565: `gateItemsPicker` — 📋 お知らせに一緒に出すルーティンを選ぶ（ルーティン＋定期ルーティン）。items＝[{t:"item",id}｜{t:"ct",uid}]、onSet(新しい items)、…
- 9585: `renderCtGatePanel` — ⚙設定のカード

## 🔒 体調ロック（v15.100）：体調が悪いとき（体調の点数が低い・睡眠が短い・ケアのモード中）は、（9617行〜）

- 9625: `getLockCfg`
- 9627: `saveLockCfg`
- 9628: `getLockLog`
- 9629: `addLockLog`
- 9630: `lockUnlockedUntil`
- 9632: `lockReasons` — いまロックがかかる理由（無ければ空）
- 9641: `lockActive`
- 9643: `lockGate` — 止めて考える画面（#root の外に出すので、どの画面の上でも出る）。opts={kind,label,proceed,hold?}
- 9669: `lockStatus` — いまの状態：off（設定でOFF）／clear（条件なし）／locked（停止中）／unlocked（理由を書いて解除中）。key は変わったかどうかを見るため
- 9674: `lockStatusPopup` — ヘッダーの「🔒 停止中」を押したとき：何が止まっているか・理由・解除の取り消し・設定へ
- 9693: `shopHoldLeft`
- 9695: `renderLockPanel` — ⚙設定のカード

## 🧘 ヨガ・ストレッチ（動画で運動・v15.98）：YouTube の動画を流しながら、その時間を記録する。（9721行〜）

- 9726: `stretchOn`
- 9727: `setStretch`
- 9728: `ytIdFromUrl`
- 9730: `getYtFavs`
- 9731: `saveYtFavs`
- 9732: `ytFavTouch`
- 9735: `stretchSeconds` — 区間の合計（秒）。開いている区間は「いま」まで
- 9737: `stretchRunning` — 計測中の記録（前日から続いていることもある）
- 9738: `stretchUpd`
- 9739: `stretchSegOpen`
- 9740: `stretchSegClose`
- 9741: `stretchIsOn`
- 9743: `startStretch` — 始める（videoId なし＝動画なしで、すぐ計測を始める）
- 9752: `finishStretch` — 終えて記録する（1分未満は残さない）

### プレイヤー（#root の外）（9760行〜）

- 9762: `ytLoadApi`
- 9767: `ytDockEl`
- 9770: `ytDockPad`
- 9774: `ytDockClose`
- 9776: `ytDockOpen`
- 9811: `cardioTickFn`
- 9812: `lastCardio`
- 9813: `bestCardioDist`

### 🏋️ トレーニング履歴（分析タブ）（9814行〜）

- 9816: `trainDay` — 1日ぶんのトレーニングを1つにまとめる。ボリューム＝重量×回数×セットの合計
- 9828: `trainDays` — 直近n日のうち、記録のある日だけ（新しい順）
- 9829: `trainHistSummary`
- 9836: `workoutsByName` — 期間内の種目別まとめ（回数の多い順）。items は新しい順
- 9851: `woLabel` — 1回ぶんの表示（40kg × 10回 × 3セット）
- 9853: `caLabel` — 有酸素1本ぶんの表示
- 9860: `renderTrainingPanel`
- 10155: `renderDiaryHub`

### タスクハブ（TODO・目標・やること・買物）（10169行〜）

- 10170: `renderTaskHub`

### 設定タブ：ルーティン設定パネル（10181行〜）

- 10182: `routineTypeOf`
- 10183: `renderRoutinePanel`

### 設定ハブ（ルーティン設定・出力・読込）（10295行〜）

- 10296: `renderShiftPanel`
- 10357: `renderPlanPatternPanel`

### 表示（文字サイズ）（10571行〜）

- 10573: `getFontScale` — インラインpx指定が多いため、アプリ全体を一律ズームして拡大する方式。
- 10574: `applyFontScale`
- 10575: `setFontScale`
- 10577: `renderColorLegendPanel` — 🎨 色の意味（凡例）：各色に「食事」などの意味を付ける。カラーピッカーに表示される。
- 10601: `renderDisplayPanel`

### 機能一覧（目次）（10616行〜）

- 10661: `renderFeatureIndexPanel`
- 10689: `renderModeSettingsPanel`
- 10715: `goToNotifySettings` — 設定画面の「🔔 通知」を開く

### 設定画面：各項目をたためるようにする（10716行〜）

- 10719: `getSettingsOpen` — 見出しをタップで開閉できるようにし、閉じているときは中身を外す。開閉状態は保存する。
- 10726: `saveSettingsOpen`
- 10727: `isSettingOpen`
- 10728: `openSetting`
- 10730: `renderRecordStartPanel` — 📅 記録の開始日の設定カード（v15.112）
- 10744: `collapsibleSetting`
- 10760: `alexaShareLinkWarn` — よくある貼り間違い：Alexaアプリの「共有リンク」はルーティンを起動しない（QRコードのページが出るだけ）
- 10767: `alexaStatusHint` — 宛先が返した番号から、次に見るところの見当をつける
- 10776: `alexaShareLinkBody`
- 10782: `alexaTestResultBox` — テストの結果。返事が長いので消えるトーストではなく、画面に残して全部読めるようにする
- 10819: `copyText` — 文字列をコピー（クリップボードが使えないときは選択してもらう）

### ⏰ 時刻で鳴らす（サーバに予約を預ける）（10827行〜）

- 10831: `alexaRefOf`
- 10834: `alexaPlanItem`

### 🔇 特定の日・特定の回だけ鳴らさない（10841行〜）

- 10844: `getAlexaMute` — 日ごとに止めた日は、モードに入ったときの呼び出しも止める。過ぎた日付は保存のときに捨てる。
- 10845: `pruneAlexaMute`
- 10846: `alexaDayMuted`
- 10847: `alexaItemMuted`
- 10848: `setAlexaDayMute`
- 10849: `setAlexaItemMute`
- 10851: `alexaReservations` — サーバに預けるのは、止めていないものだけ
- 10853: `alexaReservationsAll` — これから ALEXA_PLAN_DAYS 日ぶんの「鳴らす予定」を作る（古い順・止めたものも含む）
- 10888: `alexaPlanHash`
- 10890: `alexaSyncPlan` — サーバへ預ける。中身が前と同じなら送らない
- 10915: `alexaServerStatus` — 🩺 サーバーの状態（預かっている予約・最後に時報が動いた時刻・最近の記録）。URL や認証は返ってこない
- 10930: `alexaSrvOutdated`
- 10935: `alexaFmtMin`
- 10937: `alexaRecentInterval` — 最近の時報の間隔（直近3回の差の真ん中）。サーバーの interval は直近12回の真ん中なので、cron を直してもしばらく古い間隔のまま
- 10942: `alexaCronHealth`
- 10957: `alexaSrvBox`
- 11003: `alexaMuteSection` — 🔇 日ごと・1件ずつ止める画面（⏰ 時刻で鳴らす の中）
- 11055: `alexaMaybeSyncPlan` — 起動後と1分ごとの見回りから呼ぶ（変わっていなければ何も送らない）
- 11057: `alexaRefPicker` — トリガーを選ぶ小さな部品（予定・就寝・定期ルーティンで共用）。値は {t,lead} か null
- 11078: `renderAlexaPanel` — 🔊 Alexa連携の設定。トリガーを作り、モード・予定・就寝目標などから選ぶ
- 11267: `renderSaveHistoryPanel` — 🕘 最近の保存（直前10件）。いちばん新しいものから1つずつ戻せる。
- 11297: `renderSettingsHub`

### 予定・タスクの横断検索（11356行〜）

- 11359: `collectSearchItems` — パターン／目標／TODO）を示して、その設定画面へ直接ジャンプできる。
- 11431: `searchNorm` — 検索用に文字をそろえる（v15.115）：全角/半角・大文字/小文字・カタカナ/ひらがな・空白の違いを無視
- 11432: `searchMatch`
- 11433: `renderScheduleSearch`
- 11491: `renderScheduleHub`
- 11518: `routineSetAllDone` — パターン予定に連動したルーティン（セット/単体）が完了しているか（グレーアウト判定用）
- 11526: `normLinkName` — 絵文字・記号・空白は無視して、文字と数字だけで完全一致を見る。
- 11527: `autoLinkRoutine`

### パターン予定の「この日は非表示」↔ 連動ルーティンの「除外」を揃える（11535行〜）

- 11538: `patternLinkedItemIds` — 対応づけは連動ルーティン（明示・自動どちらでも）。起床・就寝・シフト連動は対象外。
- 11545: `patternsLinkedToItem`
- 11547: `patternRoutineDay` — 連動ルーティンが記録される日（planBlockDone と同じ決め方）。非表示中でも求められるようにする
- 11557: `syncPatternHideToRoutines` — パターンを非表示／戻したら、連動ルーティンの除外も合わせる
- 11570: `syncRoutineExcludeToPatterns` — まとめ連動は「全部の項目が除外されたら非表示」（1つでも戻れば表示に戻る）。
- 11586: `patternLinkDone`

### ✓ 実績に出さずに「やった」印だけ付ける（11596行〜）

- 11600: `planDoneKey` — 通常の予定＝uid、パターン予定＝所有日(ovDate)に patternUid を記録する。
- 11606: `planDoneDay`
- 11607: `isPlanMarkedDone`
- 11611: `setPlanMarkedDone`
- 11619: `eventReflected` — 通常の予定が実績に反映済みか（実績に fromEventUid=この予定 のレコードがあるか）
- 11625: `planBlockDone` — 定期ルーティン=所有日でチェック済み／シフト=勤務時間入力／パターン=連動ルーティン完了／通常の予定=実績に反映済み
- 11648: `planRefPassed` — endMin は表示上の終了（日跨ぎでクリップ済み）。終日は日付が変わるまで過ぎない扱い。

### 日スケジュール（予定 vs 実際・0〜24時）（11658行〜）

- 11659: `renderDaySchedule`
- 12148: `attachScheduleGestures` — 予定タブ「日」のジェスチャー：単一指の左右スワイプで前後日、2本指ピンチで1時間の高さ調整

### 週カレンダー（12196行〜）

- 12197: `renderWeekCalendar`

### 月カレンダー（12281行〜）

- 12282: `renderMonthCalendar`

### やることリスト（重要度×緊急度マトリクス）（12326行〜）

### ✅ TODO：「やること」と「やりたいこと」を分けて持つ（12327行〜）

- 12334: `todoKindOf`
- 12335: `todoKindDef`
- 12336: `todoListOf`
- 12338: `getTodoSecOpen` — 開閉状態（両方ともたためる。閉じても件数は見える）
- 12345: `saveTodoSecOpen`
- 12346: `toggleTodoSec`
- 12348: `todoDraft` — 追加欄の入力は「やること」「やりたいこと」で別々に持つ
- 12353: `renderTaskMatrix`
- 12360: `todoSectionCard`
- 12425: `todoItemBox` — TODO 1件ぶんの箱（やること・やりたいこと どちらも同じ中身）

### 買物リスト（食品／消耗品／欲しい物 でタグ分け・内容編集可）（12572行〜）

- 12574: `shopCatOf`
- 12575: `shopCatLabel`
- 12577: `renderTaskList` — opts.onlyCat＝選んでいる分類（上のタブ）のものだけ並べる（🛒買物モード）。タブには未購入の数を出す

### 予定追加・編集モーダル（12697行〜）

- 12698: `renderAddEventModal`
- 13111: `parseAIJson` — AI応答からJSONを頑健に取り出す（```フェンス除去＋最初の{…}を抽出）

### AIスケジュール提案（13118行〜）

### AI呼び出し共通（api.php・テキスト応答）（13119行〜）

- 13120: `callAIText`

### AI呼び出し（画像つき・api.phpへimage/base64を送る）（13134行〜）

- 13135: `callAIVision`
- 13150: `chatHistoryText` — 会話履歴を1つのテキストにまとめる
- 13154: `runAICoach` — AIコーチ：朝の一手 / 夜の振り返り（タップ時のみ生成・その日分をキャッシュ）
- 13188: `saveRewards`
- 13190: `customTodoDoneCount` — 定期ルーティンの累計達成回数（全日でチェックされた回数）
- 13192: `fmtDur` — 所要時間の表示（ミリ秒 → 「1時間5分」等）
- 13196: `ctTimerState` — 計測中＝startTime あり・endTime なし／一時停止中＝paused:true（startTime なし・segs あり）／完了＝checked（segs があれば …
- 13197: `ctSegsMs`
- 13198: `ctElapsedMs`
- 13205: `startCustomTodoTimer`
- 13209: `pauseCustomTodoTimer`
- 13212: `stopCustomTodoTimer`
- 13218: `cancelCustomTodoTimer` — 計測をなかったことにする（一時停止中・計測中から）
- 13220: `ctTimerStatus` — 計測中・一時停止中の1行（経過・ここまで）。それ以外は null
- 13224: `ctTimerColor`

### ⏸ 中断の記録と編集（13225行〜）

- 13227: `ctRecSegs` — 中断＝区間と区間のあいだ（前の区間の終わり〜次の区間の始まり）。別に保存はせず、区間から出す。
- 13231: `ctPauses`
- 13235: `ctSegDraftOf` — 編集用の下書き。最初の開始が vd の翌日なら nd（翌日）を付ける
- 13237: `ctHm`
- 13238: `ctHmDiff`
- 13239: `ctSegSplit`
- 13242: `ctDraftTotals`
- 13246: `ctSaveSegDraft` — 下書きを保存する：時刻を順に並べ（前より早ければ翌日）、区間・中断・完了の状態を組み直す。エラーなら文を返す
- 13274: `ctSegListBox` — 計測と中断の並び（詳細画面の表示用）。中断が無ければ何も出さない

### ✏️ 計測中のまま開始時刻を直す（始め忘れ・押し遅れ）（13287行〜）

- 13290: `ctAdjustStart` — hm＝"HH:MM"。いまより後になる時刻は前日とみなす。エラーなら文を返す
- 13302: `openCtStartEdit`
- 13305: `ctStartChip` — 計測中の行に出す「HH:MM 開始 ✏️」。計測中でなければ null
- 13315: `appendModeOverlayModals` — モード画面（生活モード・セルフモード・睡眠前）の上に重ねるモーダル。定期ルーティンの行をタップしたときの詳細・編集と、開始時刻の修正
- 13326: `renderCtStartModal`
- 13356: `ctTimerControls` — ▶ 開始／⏸ 中断＋⏹ 終了／▶ 再開＋⏹ 終了 のボタン（定期ルーティンタブ・モード画面・ウィジェット・詳細で共用）
- 13375: `dayHasAlcohol` — その日にアルコールを摂取したか（翌日開始の飲酒は翌日側にカウント）
- 13381: `alcoholFreeStreak` — 休肝日の連続日数（今日から遡って、飲酒のない日が連続する数）。記録開始日より前は数えない。
- 13389: `anyAlcoholHistory` — 「昨日は飲まなかった」朝の振り返りカード（飲む人向け・午前〜昼に表示）
- 13390: `soberMorningCard`

### 🚱 休肝日の計画（家飲み・会社帰りの買物対策）（13416行〜）

- 13420: `getSoberCfg`
- 13421: `setSoberCfg`
- 13422: `saveSoberCfg`
- 13423: `soberPlanned`
- 13424: `setSoberPlanned`
- 13426: `soberRemindMin` — 声をかける時刻（その日の0時からの分）：勤務がある日は勤務の終わり（＝会社を出る時刻）、休みの日は設定の時刻
- 13431: `soberMsg`
- 13433: `soberWeekStats` — 今週（月〜日）の状況
- 13440: `soberMonthSaved` — 浮いたお金（今月：飲まなかった日×1日あたりの金額）
- 13444: `soberWeekCard`
- 13498: `soberBadge` — 休肝日◯日達成のバッジ（ヴィジェット・予定用）

### 未来投資（短期の衝動を我慢＝未来の自分への投資として記録。回数＋節約額を蓄積）（13503行〜）

- 13516: `getInvestActions`
- 13517: `saveInvestActions`

### 💰 モード画面の未来投資（13518行〜）

- 13520: `getModeInvestCats` — モードごとに「どの分類の行動を出すか」を選び、その画面から1タップで記録する（記録先は達成→未来投資と同じ）
- 13521: `saveModeInvestCats`
- 13522: `investCatList`
- 13523: `modeInvestCatsOf`
- 13524: `toggleModeInvestCat`
- 13526: `renameModeInvestCat` — 分類の名前を変えたら、モードの選択も新しい名前に付け替える（その名前の行動がもう残っていなければ）
- 13528: `appendModeInvest`
- 13560: `logInvest`
- 13563: `moveInvestLog` — 記録の日付/時刻を修正（別の日への移動にも対応）。oldT で対象を特定し、newDsへ移す。
- 13573: `investListOn`
- 13574: `investCountOn`
- 13575: `investCountRange`
- 13576: `investTotal`
- 13577: `investAmountOn`
- 13578: `investAmountRange`
- 13579: `investAmountTotal`
- 13581: `allInvestLogs` — これまでの未来投資すべて（新しい順）。各要素 {ds, t, label, cat, amount}
- 13588: `removeInvestLog` — 未来投資エントリを削除（日付＋タイムスタンプで特定・最初の一致を1件）

### 未来投資の「貯金」：累計投資額 − ご褒美で使った額（13593行〜）

- 13594: `getInvestSpends`
- 13595: `saveInvestSpends`
- 13596: `investSpentTotal`
- 13597: `investBalance`
- 13598: `addInvestSpend`
- 13600: `migrateResistsToInvest` — 旧「我慢(resists)」データを investments（🍺飲酒・¥0）へ一度だけ移行

### if-thenプラン（実行意図：「〜のとき→〜する」）（13613行〜）

- 13614: `getIfThenPlans`
- 13615: `saveIfThenPlans`
- 13616: `ifThenActiveNow`
- 13623: `ifThenCondLabel`
- 13630: `ifThenPlanCard` — if-thenプランの管理カード（動機づけ面談タブに設置）

### 飲みすぎ防止：飲酒の影響の可視化（13699行〜）

- 13701: `alcoholImpactStats` — 飲酒日の翌日 vs 休肝日の翌日の平均スコア・睡眠を集計
- 13716: `alcoholKcalRange` — 直近days日の「アルコール由来カロリー」（純アルコール7.1kcal/g）

### 純アルコール量(g)の集計＋上限設定（13717行〜）

- 13718: `pureAlcoholG`
- 13719: `pureAlcoholRangeG`
- 13721: `alcGaugeMiniCard` — 純アルコール量の簡易ゲージ（ウィジェット用・閲覧のみ）

### 次に飲みに行く予定（計画飲酒：次の飲酒日を先に決めて、それまでの目標にする）（13741行〜）

### 🩹 次にケアをする日（v15.83）：同じ仕組みを「種類」で分けて使う（drink＝飲みに行く／care＝ケア）（13742行〜）

- 13774: `npDayLabel` — 日付＋曜日（例：11/28(土)）。外飲み・ケア・温泉のカードで使う（v15.95）
- 13779: `npCycleDate` — 起点の種類 k の日付 ds から見た、種類 o のサイクル上の日（k→o が順に何個先か × 2週間）
- 13781: `npNextCycle` — 過ぎた日から6週間ずつ進めて、今日以降で最初の日
- 13783: `npSetDate` — 日付だけ入れ替える（別の機会なので予定との結びつきは切る。前の予定は残る）
- 13786: `npCycleAligned` — （6週間ずれた分は同じ並びとみなす。例：ケア11/20・温泉12/4・外飲み12/18 は、どのカードから見てもそろっている）
- 13788: `npAlignCycle`
- 13797: `npCycleRow` — カードの下に出すサイクルの行：3つの日付を日付順に並べ、そろっていなければ「そろえる」ボタン
- 13809: `npGet`
- 13810: `npSave`
- 13811: `getNextDrinkPlan`
- 13812: `saveNextDrinkPlan`
- 13813: `getNextCarePlan`
- 13814: `saveNextCarePlan`
- 13815: `getNextOnsenPlan`
- 13816: `saveNextOnsenPlan`

### 🍺🩹 予定 ↔ 予定タブ（13817行〜）

- 13820: `npEnsureId` — 時刻だけだと同じミリ秒に作り直した予定が前の予定と同じidになってしまうので、乱数を足す
- 13822: `npEvents` — この予定から作った予定（単発＋繰り返し）。予定側の ndId で結びつく
- 13831: `nextDrinkEvents`
- 13833: `npOpenAsEvent` — 「📅 予定に追加」：予定タブの追加画面を、その日・夜の時間で開く
- 13850: `openNextDrinkAsEvent`

### 🔗 すでに入れてある予定を、この予定に結びつける（13851行〜）

- 13853: `ndCandidateEvents` — 候補＝今日以降の単発の予定（繰り返しは1回ぶんを指せないので出さない）
- 13865: `npLinkEvent` — 結びつける：予定に ndId を付け、こちらの日付もその予定の日に合わせる
- 13873: `linkNextDrinkEvent`
- 13875: `unlinkNextDrinkEvent` — 結びつきだけ外す（予定そのものは消さない）
- 13880: `renderNdPickModal`
- 13906: `goToNextDrinkEvent` — その予定を予定タブで開く
- 13910: `syncNextDrinkFromEvent` — ① 予定を動かした → 結びついている飲み予定／ケアの日の日付も合わせる。変えたときは「どれを・何日に」を返す
- 13921: `nextDrinkCard` — ウィジェットでもアルコールタブでも同じものを出す（作った予定もそのまま見える）
- 13922: `nextCareCard`
- 13923: `nextOnsenCard`
- 13924: `nextPlanCard`
- 14029: `drinkNeedLabel`
- 14030: `drinkWhyList`
- 14031: `addDrinkWhy`
- 14032: `setDrinkWhy`
- 14034: `drinkWhyGate` — 入る前の画面（#drinkwhy-gate）
- 14073: `drinkWhyReflectDue` — モードを終えたあとの振り返り（#drinkwhy-reflect）：飲みに入った記録で答えがまだのもの（24時間以内）を、いまが🍶/🍻モードでないときに1つ聞く
- 14079: `drinkWhyReflectCheck`
- 14104: `drinkWhyCard` — 📊 アルコールタブ：飲む理由と、得られた割合（理由ごと）

### 気持ち（外飲みの引き金）の記録と集計（14123行〜）

- 14125: `moodLabel`
- 14126: `logUrge`
- 14127: `urgeMoodCounts`
- 14129: `urgeTriggerCard` — 🔎 飲みに行きたくなる引き金カード（気持ちの集計）。データが無ければnull。アルコールタブに設置
- 14149: `alcLimitDay`
- 14150: `alcLimitWeek`
- 14151: `saveAlcLimit`

### クーリングオフ・タイマー（外飲みの衝動を◯分待つ）（14152行〜）

- 14153: `coolOffRemainMin`
- 14154: `startCoolOff`
- 14155: `clearCoolOff`
- 14157: `coolOffCard` — クーリングオフ状態カード（進行中／経過後）。飲酒タブ・ヴィジェットで使用

## 根本解決の習慣機能（誤魔化さず・我慢に頼らず、普段から習慣づける）（14180行〜）

- 14183: `getLifeVision` — ① なりたい自分／減酒する理由（常に見える動機づけ）
- 14189: `saveLifeVision`
- 14190: `hasLifeVision`
- 14206: `getNightRitual`
- 14210: `saveNightRitual`
- 14211: `ritualDoneOn`
- 14212: `toggleRitualStep`
- 14213: `ritualCompleteOn`
- 14214: `ritualDoneCountOn`
- 14215: `ritualStreak`
- 14218: `getConnectGoal`
- 14225: `getConnectTags`
- 14226: `saveConnectGoal`
- 14227: `isConnectInvest`
- 14230: `upcomingEvents` — 日をまたぐ予定は最初の1回だけ（継続表示ぶんは重複させない）
- 14242: `moveConnectPlanRef` — （予定側は編集してもuidを変えないので、日付だけ追いかければ結びつきは切れない）
- 14251: `dropConnectPlanRef` — 予定を消したとき、その予定を指している🫂つながる予定の参照も片付ける
- 14260: `resolveConnectPlan` — 保存済みつながり予定の参照 {ds,uid} から実際の予定を解決（削除済みならnull）。旧形式(text)はそのまま
- 14261: `connectPlanLabel`
- 14262: `connectCountOn`
- 14263: `connectCountRange`
- 14265: `allConnectLogs` — これまで記録した全つながり（新しい順）。各要素 {ds, t, label}
- 14271: `mondayOfDS`
- 14273: `connectCountThisWeek` — 今週（月曜起点）のつながり回数
- 14275: `connectWeeklyStreak` — つながり目標を「週◯回」達成した連続週数
- 14284: `weeklyReviewStats` — 週次ふりかえり用：直近7日の心の調子（メンタル）平均・引き金トップ・つながり回数

## 動機づけ面談（MI）ベースの機能（14293行〜）

- 14297: `getMotivation` — ① 動機のものさし（重要度・自信度ルーラー）— 日ごとに記録
- 14298: `setMotivation`
- 14300: `motivationTrend` — 直近days日で記録のある重要度・自信度の推移
- 14322: `getCTJournal`
- 14323: `saveCTJournal`
- 14324: `addCTEntry`

### カード：動機のものさし（重要度・自信度ルーラー）（14325行〜）

- 14326: `motivationRulerCard`

### カード：チェンジトーク・ジャーナル（14384行〜）

- 14385: `changeTalkJournalCard`
- 14432: `recentChangeTalk` — 飲みたくなった時に出す“自分の言葉”を数件返す（最近＋ランダム）

### ④ 心の天秤（両価性の整理：飲み続ける/減らす の 良い点・コスト）（14433行〜）

- 14434: `getDecisBalance`
- 14435: `saveDecisBalance`
- 14436: `decisBalanceCard`

### ⑤ 大切にしたい価値（価値と現状のズレ＝MIの中核）（14470行〜）

- 14472: `getMIValues`
- 14473: `saveMIValues`
- 14474: `valuesCard`

### ⑥ 変化の計画書（Change Plan：準備が整ったら1枚に）（14506行〜）

- 14507: `getChangePlan`
- 14508: `saveChangePlan`
- 14510: `changePlanDeclaration` — 変化の計画書から「わたしの宣言」文を生成（未記入ならnull）
- 14512: `declarationCard` — 「わたしの宣言」カード（今日ヴィジェット用）。宣言があれば表示、なければ書くよう促す
- 14540: `applySoberChangePlan`
- 14552: `restorePrevChangePlan`
- 14557: `changePlanCard`

### カード②：飲まない夜のルーティン（毎晩チェック。飲酒という夜の習慣を別の流れに置き換える）（14604行〜）

- 14605: `nightRitualCard`

### カード③：つながり習慣＋週次ふりかえり（孤独＝外飲みの根っこ、を人とのつながりで満たす）（14658行〜）

- 14660: `connectHabitCard` — opts.onOpen：「週次ふりかえりを開く」を押したときの移り方（モード画面から開くときは画面を閉じてから）／opts.peek：プレビュー中は記録のボタンを押せない
- 14895: `goalNodeDone` — 目標ノードが達成済みか（範囲一日目標は当日のdailyDoneで判定）
- 14901: `goalPeriodAchievedCount` — 例：daily → 今日の目標を全部達成した日数、weekly → 週間目標を全部達成した週数。
- 14910: `goalRewardOf` — 🎁 目標に付けたご褒美（trigger {type:'goal', id}）。目標の設定画面から付け外しする
- 14911: `setGoalReward`
- 14917: `removeGoalRewards`
- 14919: `gtSubtreeIds`
- 14922: `rewardStatus` — 旧データ（trigger無し・daysのみ）は連続日数として扱う。
- 14967: `buildScheduleContext` — スケジュール提案の入力コンテキスト（データ部分）を組み立てる
- 15000: `schedColorCtx` — 🎨 予定の色の意味（設定で名前を付けた色だけ）。AI が提案に色を付けるときに使う（v15.93）
- 15002: `schedNormColors` — 提案の色をそろえる：一覧にない色は外す。前の提案で自分で選んだ色は、同じ名前の予定に引き継ぐ
- 15008: `runAISchedule`
- 15023: `aiScheduleChatSend` — スケジュール提案の対話（要望を反映して提案を更新）

### TODOデータ管理（15040行〜）

- 15041: `getTodo`
- 15044: `setTodo`
- 15051: `toggleExclude`

### TODO並び順管理（15060行〜）

- 15061: `getOrderedTodoItems`
- 15071: `moveTodoItem`

### たまにやること（N日/N週/Nヶ月ごとのカスタムTODO）（15081行〜）

- 15082: `saveCustomTodos`
- 15087: `pastVerFor` — 各要素 {until:'YYYY-MM-DD', snap:{...変更前の全フィールド}}。ds<=until の最も内側(=until最小)を採用。
- 15096: `freezePastVersion` — 本日すでに凍結済みなら何もしない（過去は最初の変更前を保つ）。
- 15104: `customTodoCfgFor`

### ⏸ 定期ルーティンの休止（15127行〜）

- 15130: `ctPauseOn` — 期間で持つので、再開しても休止前の記録や間隔の数え方（開始日からの周期）は変わらない。
- 15131: `ctPausedNow`
- 15133: `applyCustomTodoPauses` — まとめて休止・再開（休止の選択→確定から）。保存とAlexaの予約の送り直しは1回だけ
- 15143: `customTodoDue`
- 15183: `ctExplainDay` — 返り値 {shown:予定表のその日の列に出るか, lines:[{ok,t}]}（ok=true は出る理由・情報、false は出ない理由）
- 15227: `renderCtWhyModal`
- 15247: `dueCustomTodos`
- 15254: `ctRecountOk` — 数え直しができる間隔（N日ごと・N週ごと〔曜日つきも〕）。毎月・直ごとはできない
- 15255: `recountCustomTodoFrom`
- 15274: `moveCustomTodoDay`
- 15294: `customTodoOccurrence` — 完了/除外済みの過去回は繰り越さない（最新回のみ対象）。
- 15329: `dismissPastUnchecked` — **この完了で除外した日の一覧を返す**（完了を取り消したときに元へ戻すため）。
- 15345: `restorePastSkipped` — 完了を取り消したとき：その完了でまとめて除外した過去回を元に戻す（自分で「除外」した回は触らない）
- 15357: `ctFromDoneOk` — 曜日指定（毎週◯曜）と毎月◯日は日付そのものに意味があるので、カレンダー固定のまま。
- 15365: `reanchorCustomTodo` — 実施した日を新しい起点にする（reschedules に auto セグメントを積む）。直近12件だけ残す
- 15379: `unanchorCustomTodo` — 実施を取り消したら、その日を起点にしたぶんも取り消す（ひとつ前の起点に戻る）
- 15388: `completeCustomTodo` — 実施を記録する（すべての完了はここを通す）。fromDone の項目はこの日を新しい起点にする
- 15395: `completeCustomTodoCarry` — 繰り越しを実施した記録（今日ぶん）を作る。除外した過去回を skipped に残す
- 15400: `uncheckCustomTodo` — 完了の取り消し（チェック式・時間計測式の共通処理）。まとめて除外した過去回も戻す
- 15411: `customTodoTimeFor` — 曜日別の時間（さらに直で分けられる）があれば優先、なければ基本の timeH/timeM。
- 15443: `customTodoSpan` — tt(customTodoTimeForの戻り値)から [startMin, endMin] を得る。終了未設定は既定12分。
- 15452: `customTodoIntervalLabel`
- 15474: `nextCustomTodoDate`

### TODOタブ（15485行〜）

- 15488: `prevDay` — 日付を1日前に戻す
- 15496: `isTodoDone` — 指定アイテムが指定日に完了しているか
- 15512: `calcStreak` — 指定アイテムの連続達成日数（vdの日まで何日連続か）
- 15525: `renderTodo`

### たまにやること（N日/N週/Nヶ月ごと・曜日/シフト連動）タブ（15851行〜）

- 15852: `renderOccasional`

### アルコールタブ（16001行〜）

- 16003: `tastingDetailBox` — お酒の記録の中身（1日の一覧でも、まとめの一覧でも同じ見た目で出す）

### 🍶 お酒の記録の一覧（日をまたいで全部見返す）（16020行〜）

- 16022: `allTastingNotes` — 記録のある1杯だけを集める。{ds, drink, t}
- 16027: `tastingSearchText`
- 16031: `sortTastingNotes`
- 16039: `renderTastingLogCard`
- 16081: `tastingLogBody` — 一覧の中身だけを描き直す（検索を打つたびに画面全体を作り直さないため）
- 16123: `renderAlcohol`
- 16325: `getSoberTime`
- 16339: `removeDrink`
- 16349: `adjustDrinkWater` — 飲酒項目ごとの水分（1単位=100ml=0.1L）を増減し、飲水量(d.water)にも反映
- 16362: `recordEnd`
- 16363: `clearEnd`

### 追加・編集モーダル（16365行〜）

### 🍶 お酒の記録（テイスティングノート）（16366行〜）

- 16379: `tastingOf`
- 16380: `hasTasting`
- 16382: `roundHalf` — 星の値は0.5刻み（0.5〜5.0の10段階）。範囲外・半端な数はここでそろえる
- 16385: `cleanTasting` — 「お酒との近さ」はノンアル（度数0%）のときだけの項目なので、度数が入っていれば落とす。
- 16394: `starsLabel` — 文字で書くときは「★4.5」。0.5刻みなので星の数だけでは半分を表せないため数で添える
- 16395: `nearLabel`
- 16398: `starPicker` — 同じ値をもう一度押すと消す。onPick を渡さなければ表示だけ（読むだけの場所で使う）
- 16417: `renderAddDrinkModal`
- 16573: `renderEditEndModal`

### ログタブ（16592行〜）

### 分析ハブ（サブタブ：日次・週次／睡眠／トレーニング／総合分析／AI分析）（16593行〜）

- 16595: `dayRoutineStats` — その日のルーティン達成状況（除外を除いた実達成率）
- 16606: `heatColor`
- 16615: `overallDoneOnDay` — その日、除外を除く全ルーティンを達成したか
- 16622: `overallSkipDay` — その日のルーティンが全部「除外」だった日（連続には数えない・途切れさせもしない）（v15.108）

### ストリーク（連続達成）＋保護（月1回まで未達成を許容）（16623行〜）

- 16627: `computeStreakProtected` — あれば1回だけ許容して継続（保護日は日数に加算しない）。
- 16644: `currentOverallStreak` — 現在の連続達成（今日が未完了でも「まだ失敗ではない」ので昨日から数える）
- 16650: `bestOverallStreak` — 直近days日での最長連続（保護ルール込み・振り返り用）
- 16662: `maybeCelebrateStreak` — マイルストーン到達をお祝い（達成時に一度だけ）

### 達成ハブ（達成・未来投資）（16671行〜）

- 16672: `renderAchieveHub`

### if-thenプランニングハブ（実行意図：つまずく場面の先手を決めておく）（16682行〜）

- 16683: `renderIfThenHub`

### つながりハブ：つながり習慣＋週次ふりかえり（16692行〜）

- 16693: `renderConnectHub`

### 動機づけ面談（MI）ハブ：動機のものさし＋チェンジトーク・ジャーナル（16703行〜）

- 16704: `renderMotivationHub`

### 未来投資パネル（我慢／未来につながる行動を回数・金額で集計）（16720行〜）

- 16721: `renderInvestPanel`
- 16922: `investSpendCard` — 🎁 貯金を使う（ご褒美で使った額を残高から引く）カード。達成サブタブに設置
- 16963: `renderAchievement`

## 📈 履歴（分析タブ）：睡眠とトレーニングを過去にさかのぼって見る（17164行〜）

- 17167: `miniBars` — 小さな棒グラフ。arr=[{ds,v,t}] を古い順に。zero:true で0起点、false なら最小値の少し下を底にする
- 17190: `histPeriodRow` — 期間の切り替え（7日/30日…）
- 17202: `histStatCells` — まとめの数字を横並びに。cells=[[値,ラベル,色],…]
- 17210: `histChips` — 指標の切り替えチップ

### 🛏 睡眠履歴（17221行〜）

- 17223: `sleepHistBars`
- 17231: `renderSleepHistory`

### 🏋️ トレーニング履歴（17273行〜）

- 17275: `trainHistBars`
- 17282: `goToTrainingDay`
- 17283: `renderTrainHistory`
- 17380: `renderAnalysisHub`
- 17413: `modeStatPeriod` — 未来の日は含めない（1日あたり平均が薄まらないようにするため）。
- 17444: `periodRangeTabs` — 期間の切替タブ（1日／1週間／1ヶ月）と ‹ › のナビ。分析カードで共用する。
- 17451: `periodNavRow`
- 17466: `modeSessionListBox` — 期間の端で切れたセッションは（前から）／（先へ）を添えて、途中で切れていることが分かるようにする。
- 17495: `modeCheckBox` — 🩺 記録の点検：重なりが見つかったら知らせる（直し方は点検画面でひとつずつ選ぶ）。無ければ null
- 17512: `renderModeStatCard`
- 17634: `modeDayMetrics`
- 17645: `modeConditionInsights`
- 17669: `renderModeInsightCard`
- 17698: `renderModeDaySection` — 日別セクション：1日1行の24時間帯（いつどのモードだったか）。タップでその日の内訳を展開。
- 17749: `renderSelfLogCard` — 回数・合計/平均の所要時間・心の調子の before→after・直近のメモを表示する。
- 17805: `renderLog`

### 分析タブ（17908行〜）

### 週次レポート（17909行〜）

- 17911: `renderWeekly` — 週の推移（元・週次分析）。日次ログに統合したので、外枠の余白は持たせない。
- 18084: `renderScoreTrend` — 体調スコアの推移（時系列）カード。30日/12週/12ヶ月で平均スコアの変化を表示
- 18181: `anaBlockOf`
- 18183: `anaScoreModel`
- 18197: `anaDayScore`
- 18198: `anaLogAdj`
- 18200: `anaTCrit` — t分布の両側95%点（表を直線で補間）
- 18206: `anaDesc`
- 18214: `anaLevel`
- 18216: `anaCompare` — 2グループの平均の差（a−b）。ばらつきが0でも割れるよう、分散の下限を 0.25（標準偏差0.5点）に置く
- 18223: `anaLevelChip`
- 18227: `anaSigned`
- 18229: `anaVerdictRow` — 比べた結果の1行（「AはBより +0.8点」＋信頼度）
- 18239: `anaGroupRows` — グループごとの平均（棒）と95%の範囲（細い線）。3件未満の行は薄くして「少ない」と出す。
- 18256: `anaGroupCard`
- 18271: `anaPrevDs`
- 18272: `anaHasDay`
- 18273: `anaShiftOf`
- 18274: `anaModeHoursFirst`
- 18301: `anaFactorDef`
- 18303: `anaInv` — 小さな行列の逆行列（ガウス・ジョルダン）。p は十数個まで
- 18315: `anaDayTable` — 日ごとの表（y＝その日の体調、x＝各要因）。days を指定すると直近その日数だけ
- 18328: `anaModel` — リッジ回帰。戻り値 {n, effects:[{k,label,icon,how,unit,beta,se,t,level,eff,effSe,nObs,impact}], re…
- 18382: `anaBestModel`
- 18408: `anaThreshold` — 差がいちばんはっきりする値を探す。たくさんの値を試すぶん偶然の差が出やすいので、t を 1.25 で割って厳しめに判定する。
- 18424: `anaThresholdText`
- 18430: `anaEffectText` — 1行の説明（「1時間多く眠ると +0.8点」）
- 18435: `anaFoods` — 品目が多いほど偶然大きな差が出るので、両側4日以上ある品目だけ・差は日数に応じて小さめに見積もる（×n/(n+6)）。
- 18453: `anaFoodCard`
- 18483: `saveAnaChanges`
- 18484: `addAnaChange`
- 18489: `removeAnaChange`
- 18490: `anaChangeResult`
- 18508: `anaSummaryText` — AI に渡す「アプリで計算した分析結果」（AI には解釈と提案だけを頼み、傾向の読み取りはこちらの計算に揃える）
- 18543: `anaChangesCard`
- 18589: `anaNightModeMins` — 夜の時間帯（ds-1 の 18:00〜ds の 6:00）に重なったモードの分数
- 18594: `anaDayModeMins`
- 18596: `anaModesFrom`
- 18597: `anaWdAt`
- 18598: `anaCraveMax`
- 18629: `anaRecentDays`
- 18631: `anaDrivers` — 手前の原因：結果を「〇〇」にして同じ仕組み（リッジ回帰・信頼度）で調べる
- 18638: `anaChangePoint` — 変わり目：直近180日の〇〇の推移で、前後の平均の差がいちばんはっきりする日を探す（前後14日以上・t を2で割って厳しめに）
- 18669: `anaDriverValText`
- 18677: `anaFit` — 汎用の当てはめ（結果 y を列 X で説明）。列は標準化してリッジ（λ=1）。戻り値は列ごとの係数（元の単位あたり）と標準誤差
- 18694: `anaMediators` — 途中の変化（経路）の候補：その日の気分・飲酒欲求・体調状態（その日の記録のうち、その状態が付いた割合）
- 18710: `anaMediation` — a＝〇〇が途中の変化に与える影響、b＝途中の変化が体調に与える影響（〇〇もそろえる）、間接効果＝a×b（Sobel の標準誤差で信頼度）
- 18734: `anaByBlock` — 効く時間帯：時間帯ごとの体調（補正済み）を結果にして同じ要因で当てはめ、〇〇の効果を比べる
- 18746: `anaWhy` — なぜ？の中身を1回分まとめて計算（行を開いたときだけ・キャッシュ）
- 18755: `anaAskWhyAI` — 🤖 一般的な仕組み（AI）：記録で確かめたことはアプリが出し、AI には「一般に知られている仕組み」だけを書いてもらう
- 18770: `anaWhyBox` — 行を開いたときの「なぜ？」の表示
- 18837: `anaFactorDetail` — 行をタップすると、その要因のグループ別の平均（詳しい内容）が開く。
- 18851: `anaRankingCard`
- 18919: `renderAnalysis`
- 19257: `aiTagChip`
- 19258: `renderAIAnalysisCard`
- 19310: `buildAnalysisContext` — 総合分析の入力コンテキスト（データ部分）を組み立てる（初回分析・対話で共有）
- 19335: `buildModeContext` — AIに渡す「生活モード（時間の使い方）」の要約。1日平均・構成比・目標達成・日別内訳。
- 19359: `runAI`
- 19395: `aiAnalysisChatSend` — 総合分析の対話（データを踏まえた自由な質問応答）

### AIに質問（単体チャット）：アプリ内データを幅広く参照して事実ベースで答える（19409行〜）

- 19419: `qaNorm` — ④ 質問に期間（先月・9月・先週の土曜…）があれば、その期間の1日ごとの記録を詳しく渡す（qaRange）。
- 19422: `qaDsOf`
- 19426: `evRemindOf` — 時刻の無いもの（終日の予定・TODO・目標・時刻なしの定期ルーティン）は今までどおり時刻：remind={t:"HH:MM", note?}
- 19430: `fmtRemindBefore`
- 19432: `remindNorm` — 形をそろえる：relative＝「◯分前」の形（時刻だけの古い印は、予定の開始時刻 startMin との差にする）／そうでなければ時刻の形
- 19441: `remindBox` — o.defT()＝時刻の形で印を付けたときに入れる時刻・o.key＝どの欄か（data-remindkey）
- 19485: `ctRemindStarts` — 1つでもあれば「予定の時間／◯分前」で選べる。全部同じ時刻ならその時刻を返す（違えば null＝日によって変わる）
- 19492: `ctRemindRelative`
- 19493: `ctRemindStart`
- 19495: `remindStored` — 保存する形（メモが空なら note を持たない）。印なしは undefined（項目ごと消える）。relative＝◯分前の形で持つ
- 19497: `evRemindLabel`
- 19499: `qaEvText`
- 19503: `qaRecordDays`
- 19511: `qaRecords`
- 19550: `qaKeywords` — それが無いときだけ、ひらがなのかたまりを助詞で区切って使う
- 19563: `qaSearch`
- 19582: `qaRange` — 質問の期間：今日・昨日・今週・先週・今月・先月・今年・去年・M月・M月D日・M/D・N日前・N週間前・Nヶ月前
- 19606: `qaHitLine`
- 19608: `qaHitsBox` — 根拠の一覧（回答の下）：タップでその日へ。予定はその日の予定、ほかは日記
- 19628: `qaDateLine`
- 19658: `buildQAContext`
- 19684: `aiQAChatSend`
- 19706: `renderAIHub` — ✨は蓄積データからの総括、💬は個別の疑問。順に並べると「まず全体、次に深掘り」で読める。
- 19712: `renderAIQACard`
- 19725: `renderAIChat` — AIチャットUI（分析・スケジュール共用）

## エクスポート・インポート（全データ対応）（19753行〜）

- 19758: `downloadJSON` — iPhone の Safari は、押した直後に URL を消すと保存されないことがあるので、少し待ってから消す
- 19764: `exportData`
- 19768: `exportDataInner`
- 19776: `buildBackupPayload` — バックアップの中身（手動の書き出しと ☁️ConoHa 同期で共通）

## ☁️ ConoHa 同期（v15.69）：第1段階＝自動でサーバに預ける／第2段階＝別の端末（PCなど）で読み込む（19859行〜）

- 19866: `getSyncCfg`
- 19867: `setSyncCfg`
- 19868: `syncReady`
- 19869: `syncDefaultDevice`
- 19871: `syncMarkDirty`

### 双方向の同期（v15.70）：項目ごとの「最後に変えた時刻」を持ち、両方の端末で変えたときは新しいほうを残して混ぜる（19878行〜）

- 19883: `syncUnits` — 時刻は端末ごとに _syncstamps（{ユニット:変えた時刻}）。消したユニットも消した時刻を残す（消したことも新しいほうが勝つ）。
- 19902: `syncElKey` — 一覧の1件を見分ける鍵：uid → t（記録した時刻）→ 中身そのもの（食べたものの名前など）
- 19904: `syncElTime` — 一覧の並び：時刻のあるものは時刻順（翌日のものは後ろ）、ないものは入れた順
- 19909: `syncBuild` — ユニットから中身を組み立て直す（syncUnits の逆）
- 19928: `getSyncStamps`
- 19932: `saveSyncStamps`
- 19940: `syncStampNow` — 前に見たときと比べて、変わった・消えたユニットに今の時刻を付ける（はじめては基準を覚えるだけ）
- 19950: `syncStampSoon`
- 19952: `syncDupSig` — 重複を見分けるしるし：種類・名前と時刻（時刻のない記録は重複を見ない）
- 19960: `syncArchKey` — 年ごとに ConoHa に置いている年の記録のユニットか（logs / dailies / todos / modeLog の日付から）
- 19961: `syncMerge`
- 19984: `_hex`
- 19986: `syncDeriveKeys` — 合言葉 → 暗号の鍵（端末の中だけ）とサーバに見せる値。どの端末でも同じ合言葉なら同じ値になる
- 19992: `syncAesKey`
- 19994: `syncStreamBytes`
- 19996: `syncEncode` — 形式："HS1"＋圧縮(1)/なし(0)＋IV(12)＋暗号文
- 20003: `syncDecode`
- 20010: `syncFetch`
- 20015: `syncErrMsg`
- 20017: `syncUpload` — 今のデータを送る。force＝別の端末の新しいデータがあっても、この端末の内容で上書きする（前の版はサーバに残る）
- 20044: `syncMeta`
- 20046: `syncDownload` — サーバのデータ（id があればその版）を取ってきて、中身を返す
- 20054: `syncMergeFromServer`
- 20071: `syncApply` — asChange＝この端末の変更として扱う（過去の版に戻したとき：戻した所に今の時刻を付けて、次に送ると他の端末でも勝つ）
- 20089: `syncPullInteractive`
- 20103: `syncPutArchive` — 年ごとに書き出した記録（アーカイブ）を ConoHa にも預ける（版とは別の、消えない場所。暗号化は同じ）
- 20113: `syncListArchives`
- 20114: `syncGetArchive`
- 20120: `syncViewRemote` — ConoHa の過去の版・年ごとの記録を「見るだけ」で開く
- 20126: `syncMergeArchiveInteractive`
- 20134: `fmtSyncTime`
- 20136: `syncAutoTick` — 毎分：変更があってから2分たったら送る（失敗が続くときは5分あける）
- 20145: `syncCheckRemote` — 開いたとき・画面に戻ったとき：サーバの方が新しければ読み込む（この端末に送っていない変更があれば聞く）
- 20161: `syncPeriodicCheck`

## 📨 Claude からの提案（限定書き込み・v15.78）：Muse が propose.php に置いた暗号化され…（20178行〜）

- 20186: `propUrl`
- 20187: `propFetch`
- 20191: `propLoad`
- 20192: `propSave`
- 20193: `getPropCache`
- 20194: `getPropDone`
- 20195: `markPropDone`
- 20197: `propPeriodKeyOk` — 期間キーがアプリの形か（pkParse で読めて、中身も正しい）
- 20208: `_propStr`
- 20209: `_propInt`
- 20211: `propCheckOp` — 1つの op を確かめて、受け付ける項目だけにした形を返す（だめなら {err}）。dup＝もうあるので反映しない
- 20261: `propShopDup` — 買物リストに同じ文面の、まだ買っていない項目があるか
- 20263: `propValidate` — 提案全体を確かめる → {ok, ops:[{op,dup}], reason, err}
- 20276: `propRefresh` — サーバの保留中の一覧を見て、新しい提案を取ってくる（同期のついで）
- 20300: `propItems` — 表示用：今のデータで確かめ直した提案の一覧（反映待ち）と、読めない・形が違うもの
- 20306: `propPickedColor` — 🎨 提案の予定に自分で選んだ色（提案ID→操作の番号→色。端末の中だけ・決めたら消す）（v15.94）
- 20307: `propDecide`
- 20349: `propDeleteBad`
- 20356: `propOpText` — 提案の1つの操作を読みやすく
- 20366: `proposalsCard` — ホームの「📨 Claude からの提案」カード（反映待ちがあるときだけ）
- 20407: `renderSyncPanel` — ⚙設定のカード
- 20526: `importData`
- 20549: `backupSummary`
- 20562: `applyBackupPayload` — バックアップの中身を今のデータに反映する（手動の読込と ☁️ConoHa から読み込むで共通。今のデータは上書き）

### バックアップの閲覧（読み取り専用・現在のデータは上書きしない）（20645行〜）

- 20647: `viewBackupFile`
- 20657: `viewBackupPayload` — バックアップの中身を「見るだけ」で開く（今のデータは保存も上書きもしない）。ファイルからと ☁️ConoHa から（過去の版・年ごとの記録）で共通
- 20712: `exitBackupView`
- 20721: `renderAddNapModal`
- 20770: `renderAddAwakeModal`
- 20812: `recentMedNames` — 過去に記録した薬名（よく使う候補）
- 20819: `renderAddMedModal`
- 20869: `renderTemptationModal` — 🚪 外に飲みに行きたくなったら押す「踏みとどまりボタン」
- 21003: `renderAddEjacModal`
- 21065: `renderEditSessionModal`
- 21116: `renderCustomTodoModal`
- 21424: `renderEditCheckTimeModal`

### 🕒 モードの時間を直すモーダル（21457行〜）

### 🕒 モードの時間を挿入するモーダル（21460行〜）

- 21462: `openModeInsert` — 記録し忘れた時間を後から埋めたり、長いモードの途中に別のモードを差し込む。
- 21475: `renderModeCheckModal` — 🩺 モードの記録の点検：見つかった問題をひとつずつ、どう直すか選ぶ
- 21546: `renderModeInsertModal`
- 21634: `openModeTimeEdit`
- 21643: `renderModeTimeModal`
- 21773: `renderEditTimerModal`

## 起動（21824行〜）

### 入力画面（モーダル）の外側を押したとき（v15.129）（21857行〜）

- 21862: `isTypingEl`

### 入力中は、同期などの裏の描き直しを待つ（v15.129）（21869行〜）

- 21872: `isEditingNow`
- 21873: `bgRender`
- 21931: `updateNowLine` — 現在時刻ラインだけを再描画なしで自動更新（30秒ごと）
