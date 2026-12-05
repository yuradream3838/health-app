# CODEMAP-INDEX — health.html の関数・区切りの一覧（自動生成）

> **手で直さない。** `node tools/codemap-index.js` で作り直す（v15.119 時点・トップレベルの関数 1220 個）。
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
- 1675: `render`
- 1831: `updateHeaderDynamic`

### ヘッダー（1867行〜）

- 1869: `headerModeStrip` — ヘッダーの「今のモード」帯（日付の上に常時表示）。タップでそのモードの画面、🔀で切替画面。
- 1904: `renderHeader`
- 2016: `prevDate`
- 2023: `nextDate`

### ウィジェットの表示項目（ユーザーが表示/非表示を選べる）（2031行〜）

- 2057: `getWidgetSections`
- 2058: `wSecOn`
- 2059: `saveWidgetSections`
- 2061: `widgetOrder` — 表示順（保存済みの順＋未登録の新項目は末尾）
- 2068: `saveWidgetOrder`
- 2069: `moveWidgetSection`
- 2070: `widgetSectionLabel`

## 就寝リズム（就寝ドリフト対策）（2072行〜）

- 2075: `getSleepGoal`
- 2076: `saveSleepGoal`
- 2077: `sleepTol`
- 2078: `cdLeadMin`
- 2079: `windLeadCommon`
- 2081: `windLeadForShift` — v15.107：直ごとの寝支度リード（sleepGoal.windLeadByShift={s1,s2,off,off2}・無い直は共通）
- 2082: `windLeadMin`
- 2084: `sleepGoalByShift` — 睡眠目標が直別か（byShift または 連動先の睡眠パターンがbyShift）
- 2086: `bedTimeForShiftKey` — 各直の就寝時刻 {H,M}（連動パターン→byShift設定→共通の順）
- 2091: `bedTimeCommon`
- 2093: `syncWindPattern` — 寝支度パターンの時刻を「就寝目標−リード」へ自動同期（直別なら各直で）
- 2107: `sleepNightDay` — 就寝の「夜」を所有する日：午前中（0〜11時）はまだ前夜の続きなので前日を指す
- 2108: `windTargetNightMin`
- 2109: `windCountdownMin`
- 2110: `toNightMin`
- 2111: `bedFloatToNightMin`
- 2112: `fmtHM`
- 2114: `sleepTargetForDate` — その日の就寝/起床目標（直別が有効ならその日のシフトで、無ければ共通）
- 2120: `bedTargetNightMin`
- 2122: `recentBedNights` — 直近days夜の実就寝（夜基準分＋その夜の目標とのズレdev）。昨夜(=昨日のbedTime)から過去へ
- 2124: `bedDrift` — ドリフト（目標より遅い方向のズレdevが増えている＝diffが正）
- 2130: `bedStreak` — 目標±許容内に寝た連続夜数（その夜の目標で判定）
- 2132: `bedCountdownMin` — 今夜の就寝までの分（負=超過）。今日のシフトの目標で
- 2133: `windDownAt`
- 2137: `startWindDown` — 新しく記録したときだけ true を返す。
- 2146: `saveWindDownTime` — 0〜11時の指定は「その夜の翌日」＝日付をまたいだ深夜として扱う。
- 2158: `openWindEdit` — 🛏 寝支度の時刻を編集するUIを開く（いまの記録値を初期値にする）
- 2162: `goToSleepSettings`
- 2164: `sleepRhythmSettingsCard` — 就寝リズムの設定カード（設定画面に配置）。目標の入力フォーム
- 2247: `sleepRhythmCard` — 就寝リズムカード（full=生活記録：推移まで／compact=ウィジェット）※設定は設定画面
- 2373: `backupDaysAgo` — 最終バックアップからの経過日数（未実施は null）

## 🌙 睡眠前モード（寝支度を始めると全画面で起動する専用画面）（2380行〜）

- 2385: `routineGroupItems` — 指定グループ（例 "night" / "morning"）に割り当てたルーティン項目を、ルーティンと同じ並び順で返す
- 2392: `itemModes` — 表示するモードは複数選べる（modes:[…]）。mode は先頭のモード（旧版との互換のため一緒に持つ）
- 2393: `setItemModes`
- 2394: `routineItemsForMode`
- 2400: `routineModeSections` — 未所属の項目は最後に「その他」としてまとめる。 -> [{key,title,color,items}]
- 2413: `windDownChecklistItems`
- 2415: `toggleTodoQuick` — 汎用の「完了/未完了」トグル（チェック式・タイマー式の両対応。睡眠前モード用の簡易版）
- 2433: `sleepModeTick` — 時計を1分ごとに更新（睡眠前モード起動中のみ）
- 2438: `exitSleepMode`
- 2440: `sleepModeEntryCard` — 睡眠前モードの入口カード（寝支度中〜就寝記録まで表示）
- 2453: `renderSleepMode`

## 🧭 セルフモード（気分・状態の切り替え支援）— 睡眠前モードの汎用版（2587行〜）

## 🕒 ライフモード（常に1つの生活モードに属し、時間を記録する）（2600行〜）

- 2631: `isCareMode` — ケアモード（時間は計測するが「いつもの生活」ではないモード）かどうか
- 2632: `getLifeModes`
- 2638: `migrateModeOrder`
- 2650: `migrateSeikatsuMode`
- 2678: `saveLifeModes`
- 2679: `lifeModeDef`
- 2681: `migrateLifeModes` — 既存の保存済みモード一覧に、新しい既定モード（朝/飲み/睡眠前など）を不足分だけ補完
- 2683: `getModeLog`
- 2687: `saveModeLog`
- 2688: `currentModeSession`
- 2689: `currentLifeModeKey`
- 2692: `dayCutoffH` — 就寝を記録し忘れた場合の安全弁として、フォールバック時刻（既定12:00＝正午）以降は当日にする。
- 2695: `activeDay` — 起床を記録しないままでも、dayCutoffH（既定12時）を過ぎたら当日にする
- 2702: `nightDayOf` — その時刻の「夜」の日（就寝・中途覚醒を持つ日）と「朝」の日（起床を持つ日）。正午より前は前の晩の続き
- 2703: `wakeDayOf`

### 🔊 Alexa連携（2704行〜）

### 名前付きトリガー（2714行〜）

- 2716: `getAlexaTriggers` — 「照明を落とす」のように名前を付けて1つ作っておき、モード・予定・就寝目標などから選ぶ。
- 2717: `getAlexaModes`
- 2718: `getAlexaSleep`
- 2719: `alexaTrigger`
- 2720: `alexaTriggerReady`
- 2721: `newAlexaTriggerId`
- 2722: `addAlexaTrigger`
- 2723: `setAlexaTrigger`
- 2724: `removeAlexaTrigger`
- 2730: `saveAlexa`
- 2735: `migrateAlexaHooks` — 旧い形（モードごとにURLを直接持っていた）を、名前付きトリガーへ移す
- 2751: `alexaRelayUrl`
- 2752: `alexaUsingRelay`
- 2754: `alexaCall` — 叩く。done({ok,msg,body,status,blind}) で結果を返す（そのまま叩くときは blind=true＝結果が分からない）
- 2777: `alexaFireMode` — モードに入ったとき。起動直後の自動復帰では鳴らさない（開くたびに鳴ってしまうため）
- 2787: `switchLifeMode`
- 2796: `noteWakeOnLeaveSleep` — 夜中に🏠生活などへ一時的に移っただけ（トイレ等）では起床にしない（そのあと睡眠へ戻ることがあるため）
- 2806: `recordSleepAwakening` — 夜中に目が覚めて落ち込み・さみしいモードを使った時間は、眠れていない時間だから。
- 2865: `awakeDayOf` — 中途覚醒は「その夜の日」（就寝と同じ日）に持つ（v15.34。以前は目が覚めた朝の日）
- 2868: `noteAwakeOnCareEnter` — 手で先に押してあればそちらを使う。睡眠へ戻ると上で締め、朝などへ出たら起床なので消す。
- 2882: `getModeGoals` — モード別の「1日の目標時間（分）」。0/未設定なら目標なし
- 2883: `saveModeGoals`
- 2886: `modeGoalOf` — 古い形（数値ひとつ＝これ以上）もそのまま読めるようにしておく。
- 2892: `modeGoalMin`
- 2893: `modeGoalMax`
- 2894: `setModeGoal`
- 2901: `modeGoalStatus` — 目標に対していまどうか。以上／以下のどちらを外しているかまで返す
- 2907: `modeGoalLabel`
- 2913: `nonCareModes` — 既定モードにできるのは「いつもの生活」側のモードだけ（ケアは除く）
- 2914: `getDefaultMode`
- 2918: `modeUsesTags`
- 2919: `getModeTags`
- 2924: `saveModeTags`
- 2925: `currentModeTag`
- 2928: `setCurrentModeTag` — そこまでの時間を前のタグのまま残すため、セッションをその場で区切って新しく始める。
- 2936: `modeTagTotalsForDay`
- 2942: `modeTagTotalsForRange`
- 2943: `setDefaultMode`
- 2944: `ensureActiveMode`
- 2946: `gohomeComplete` — 帰宅ルーティン（gohomeグループ）が全て完了しているか。項目が無ければ完了扱い
- 2947: `endLifeMode`

### 🕒 モードの時間を直す（2948行〜）

- 2955: `modeSessionBounds` — その境目を動かせる範囲と、一緒に動く隣のセッションを返す
- 2973: `setModeSessionTime` — 実際に動かす。範囲外なら理由を返して何も変えない

### 🛏 寝支度スタート ↔ 🌙睡眠前モードの開始 を同じ時刻に保つ（2981行〜）

- 2986: `nightDayOfTs` — その時刻が「どの夜のもの」か。正午より前は前日の夜（深夜＝その夜の続き）
- 2988: `sleepprepSessionForNight` — その夜の睡眠前モードのセッション（いちばん新しいもの）
- 2994: `syncWindDownFromMode` — モードの開始を直した → 寝支度スタートも同じ時刻にする
- 3004: `syncModeFromWindDown` — 前後のモードとぶつかって動かせなかったときは、その理由を返す（記録自体は残す）
- 3021: `insertModeSession` — 終わりが「いま」に届くときは、その挿入が進行中のモードになる。
- 3055: `mergeAdjacentModes` — 隣が同じモードになったらつなげ、1秒未満の切れ端は捨てる（無駄な切り替えを残さない）
- 3072: `deleteModeSession` — 消したのが進行中なら、前のモードが進行中に戻る。

### 🕒 モードの記録の点検（3085行〜）

- 3094: `modeFixDefault`
- 3096: `modeOverDays` — 1日の合計が24時間を超えている日
- 3105: `modeLogProblems`
- 3131: `applyModeLogFixes` — 選んだ直し方を当てる。choices={問題id:選択肢}（省略は既定）。返り値＝直した件数
- 3167: `zeroModeSessions` — 1分未満で終わっている記録（一覧で「0分」に見えるもの）をまとめて消す
- 3168: `cleanupZeroModes`
- 3187: `resolveModeTime` — 0時をまたぐモード（睡眠など）でも「前日にする」のような操作が要らない。
- 3200: `nextModeAfter` — このモードを終えたら次に入るモード（ボタンに行き先を出すために使う）
- 3210: `nextModeLabel`
- 3212: `prevNonCareSession` — 進行中セッションより前にいた「ケアでない」モード（ケアを終えたら元いた生活へ戻すために使う）
- 3218: `finishLifeMode` — モードを終了する。次モードが決まっていればそこへ自動で切り替える（決まっていなければ既定モードへ戻る）
- 3232: `isPeek` — 時間は記録されず、モードを終える/切り替える操作はプレビュー中は出さない。
- 3233: `closePeek`
- 3239: `peekDisabled`
- 3249: `careQuickRow` — ケアを終えると直前のモードへ自動で戻るので、押しても居場所は失われない。
- 3268: `peekBanner`
- 3282: `openLifeMode`

### 自動切替（勤務シフト起点。手動切替は次の境界まで優先）（3299行〜）

- 3300: `autoModeKey`
- 3307: `saveAutoState`
- 3309: `autoModeTick` — 実行：勤務境界をまたいだら自動でモードを切替。true を返したら再描画が必要

## 🔔 セルフスイッチ・ナッジ（今の状態に合わせて切り替えを提案）（3329行〜）

- 3332: `getWakeGoal`
- 3333: `saveWakeGoal`
- 3334: `wakeGoalMinsFor`
- 3335: `moodCheckMin`

### 🔔 通知（切り替え提案）の項目と設定（3336行〜）

- 3360: `nudgeDef`
- 3362: `fmtMinLabel` — 分 → 「90分」「3時間」「1時間30分」
- 3363: `getNudgeRules`
- 3368: `nudgeOn`
- 3370: `nudgeNum` — その項目の時間設定（分）。未設定なら既定値
- 3375: `setNudgeNum`
- 3382: `setNudgeOn`
- 3384: `sleepNudgeLead` — 就寝の提案を出し始める「目標の何分前から」。未設定なら就寝リズムのカウントダウンに合わせる
- 3386: `quietHours` — 端末通知を鳴らさない時間帯（バナーは出る）。from==to なら無効
- 3387: `inQuietHours`
- 3392: `notifyRepeatMin`
- 3393: `nudgeCfgPayload`
- 3394: `applyNudgeCfg`
- 3395: `saveNudgeCfg`
- 3397: `canNotify` — 端末通知（ローカル通知）。サーバなしのためアプリ起動中/バックグラウンド中のみベストエフォート
- 3398: `requestNotify`
- 3402: `fireNudgeNotification`
- 3411: `nudgeNotifyTick` — 「通知を出さない時間帯」の間は鳴らさない（アプリ内のバナーは今までどおり出る）
- 3423: `getNudgeState` — 当日・トリガー別の snooze/dismiss/answered 状態
- 3424: `saveNudges`
- 3425: `nudgeR`
- 3426: `nudgeActive`
- 3427: `snoozeNudge`
- 3428: `dismissNudge`
- 3431: `mealKeyFromTitle`
- 3437: `mealRoutineDone`
- 3439: `scheduledMealsForDay` — その日の予定から食事の予定時刻を集める（同じ食事は最も早い予定を採用）。{key,startMin,label}[]
- 3447: `currentMealDue` — 予定時刻を過ぎて未記録の食事があれば返す（予定時刻〜+2時間の間だけ提案）
- 3454: `evalNudges` — 全ルールを評価して最優先の1件を返す（なければ null）
- 3481: `afterMoodRecorded` — （絵文字5択だった頃と同じしきい値。1〜10 のうち 4以下＝落ち込み、10＝たかぶり）
- 3487: `nudgeBanner`
- 3518: `modeTotalsForDay`
- 3520: `modeTotalsForRange` — 複数日のモード別時間を合算（キー→ミリ秒）
- 3524: `modeSessionsForRange` — 合計は modeTotalsForRange と一致する。
- 3539: `modeSegmentsForDay` — その日(0〜24時)を、選択していたモードで切り出したセグメント。予定タブの色帯と日別集計で共用。
- 3550: `routineItemSec` — ルーティン項目の当日の計測秒（タイマー式：セッション/開始終了の合計。実行中は現在まで加算）
- 3553: `openRoutineTimeEdit` — モード画面からルーティンの記録時刻を直す（タスクタブと同じ画面を開く。vd はモード画面の日＝state.rtEditVd）
- 3564: `rtTimeChip` — 「7:30 ✏️」のような小さい時刻ボタン（押すと時刻を直す画面）
- 3566: `routineItemRow`
- 3634: `lifeTick`
- 3636: `renderModeSwitcher` — フルスクリーン：モード切替画面（生活モード＋ケアモード＋編集）
- 3683: `renderModeEditor`
- 3738: `notifyNumField` — ①全体のON/OFF ②端末通知 ③通知を出さない時間帯・再通知の間隔 ④項目ごとのON/OFFと時刻・分
- 3746: `nudgeRuleCard` — 1項目ぶんのカード（ON/OFF＋その項目の時間設定）
- 3799: `renderNotifyPanel`
- 3807: `renderNudgeConfig`
- 3863: `addWaterGlass` — 💧 水を1杯（0.2L）足す。モード画面のボタンはどれもこれを使う
- 3864: `addWaterL`
- 3866: `appendModeWater` — 💧 飲水量（v15.110）：どのモード画面にも同じ行を出す（保存先は日記の飲水量 daily.water と同じ）
- 3880: `openAddDrink` — 🍺 飲み物の追加画面を開く（アルコールタブと同じ）。nextDay＝翌日扱いで記録する（深夜0時すぎの基準日ずれ）
- 3885: `openFoodFor` — ・品目名の一覧（foods）に無くても、食事ごとの記録（foodLog）にある品目は選んだ状態にする
- 3892: `openFoodRecord`
- 3894: `foodMerge3` — 自分の変更（開いた時点 base → 画面の draft・sel）を、いまの記録 cur に重ねる。返す {log, foods}
- 3908: `foodRebase` — 記録画面を開いている間に同期などで記録が変わったら、画面の中身を最新に合わせ直す（自分の変更は残す）

### 🧘 瞑想タイマー（🛋休息モード）（3916行〜）

- 3924: `timerVibrate`
- 3925: `medChime`
- 3932: `medStart`
- 3940: `medStop`
- 3941: `medFinish`
- 3947: `medEnsureTick`
- 3956: `drinkRecordList` — 🍺 その日に飲んだものの一覧（種類・量・度数・時刻＋飲み終わり／削除）。🍶飲みモードと🍻外飲モードで同じものを使う。無ければ null
- 3973: `meditationTimerCard`
- 3994: `lifeActionBtn`
- 3996: `lifeRoutineChecklist` — 指定した項目リストを1枚のチェックリストカードとして描画（見出し・達成数・合計時間つき）
- 4011: `ctShowModes` — v15.108：「表示するモード」（ct.showModes）を選んだものは、そのモードに出す（選んでいなければ既定モード）
- 4012: `ctInMode`
- 4013: `customTodosForMode`
- 4034: `modeCustomTodoRow` — 定期ルーティンの1行（チェック式＝✓トグル／時間計測式＝▶開始・⏹停止）。予定タブにあったものと同じ操作。
- 4094: `appendModeRoutines` — そのモードに割り当てられたルーティンを、まとめごとのカードにして inner に追加する
- 4108: `appendModeCustomTodos` — 🔁 定期ルーティン（このモードに割り当てた分）をカードにして追加
- 4119: `modeTagPicker` — 🏷 モードのタグを選ぶカード（交流モードなど）。その場で追加・改名・削除もできる。
- 4157: `renderLifeScreen` — 背景のグラデーションは上が半透明なので、下に #0b1120 を敷いて後ろのアプリ画面が透けないようにする
- 4305: `getSelfChecksCfg`
- 4310: `saveSelfChecksCfg`
- 4312: `selfChecklistCard` — モードのチェックリスト（表示＋その場編集）。チェック状態は state.selfChecks に添字で保持（モード起動ごとにリセット）
- 4349: `getSelfModeLog`
- 4350: `saveSelfModeLog`
- 4352: `enterSelfMode` — resume=true（既に進行中のモードを開き直した）のときは、経過時間・チェック・待ちタイマー・メモ・気分を引き継ぐ
- 4365: `selfModeStartAt` — 開き直しやアプリ再起動でもリセットされないようモードセッションの開始時刻を使う。
- 4371: `exitSelfMode` — opts.keepMode＝モードの時間は終わらせない（このあと自分で次のモードを選ぶとき。選んだ時点で朝の時間が終わる）
- 4398: `leaveSelfScreen` — ヘッダーの現在モードバーからいつでも戻ってこられる。
- 4402: `selfModeTick`
- 4406: `breathingGuide`
- 4417: `selfCondHour` — 記録先は基準日(activeDay)の「現在の時刻」。
- 4421: `selfCondDay` — 「前日の同じ時刻」（＝24時間前）に入ってしまうため、ここでは必ず実際の日付を使う。

### 💓 脈拍（任意）：数字を入れるか、15秒のタイマーで測る（4422行〜）

- 4427: `pulsePhaseAt`
- 4428: `pulseStart`
- 4429: `pulseStop`
- 4430: `pulseEnsureTick`
- 4442: `pulseValid`
- 4444: `tempValid` — 🌡 体温（任意・v15.117）：34.0〜42.0℃、0.1刻み。体調記録（logs[].temp）に保存。脈拍と同じく時間ごとの記録画面とモード画面の体調カードの両方に出す
- 4445: `tempField`
- 4461: `pulseField` — cur＝いまの値（回/分 or null）、onSet(v)＝値を入れる、key＝どの入力欄か、pal＝色
- 4514: `selfCondRecorded` — その時間に体調の記録があるか（体調記録タブで入れた分も含む）
- 4520: `selfCondBuf` — 入力中の下書き（日付＋時刻が変わったら既存の記録から作り直す）
- 4535: `appendModeCondition` — どのモード画面でも同じ体調記録カードを出す。その時間に記録があれば1行の記録済み表示にする。
- 4541: `selfCondDoneRow` — 記録済みの時間は入力欄を出さず、1行の記録済み表示（✏️で修正できる）
- 4562: `selfConditionCard`
- 4637: `selfActionBtn`
- 4639: `ejacRows` — 💧 射精の記録：一覧の取得と、記録/編集モーダルの起動・削除。生活記録とエロモードで共用。
- 4645: `openEjacModal` — 0時を過ぎていると今の時刻は基準日の「翌日」にあたるので ON にして渡す（飲み物の追加と同じ扱い）。
- 4654: `deleteEjac`
- 4663: `ejacSectionForMode` — 🔥エロモード内の「射精の記録」セクション（記録画面を開く／一覧／編集・削除）
- 4691: `renderSelfMode`
- 4860: `bigExitBtn` — opts.pick＝記録して終えたら、決まったモードへは移らず「モードを選ぶ」画面を開く（☀️朝モード）

### ウィジェット（今日の予定＋ルーティンをまとめて素早く確認・チェック）（4867行〜）

### 🌙 前日から続いている計測（v15.109）（4869行〜）

- 4872: `todoTimerOpen` — その日の分をまだ始めていない（除外もしていない）ときだけ、前日の「計測中」を引き継いで見せる。
- 4873: `todoTimerDay`
- 4881: `todoOpenStart`
- 4882: `stopTodoTimerOn`
- 4885: `ctTimerDay`
- 4893: `ctTimerRec` — 表示用の記録（前日から続いていれば前日の記録の写し＋_carryFrom）

### ⏱ 計測中のルーティン・定期ルーティン（v15.108）（4894行〜）

- 4896: `runningTimers` — 今日と前2日のうち、計測中のもの（ルーティンのタイマー式・定期ルーティンの時間計測式）。日をまたいで続いているものも拾う
- 4906: `stopRunningTimer`
- 4910: `runningTimersCard`
- 4926: `renderWidgetView`
- 5312: `exitWidget`

### 今日タブ（5314行〜）

- 5315: `renderToday`

### 🌙 中途覚醒を睡眠と同じ「時刻の欄＋今」で記録する（5327行〜）

- 5331: `newAwakeUid` — 同じ日の中で重ならない uid（同じミリ秒に自動と手入力が重なっても取り違えないように）
- 5332: `openAwake`
- 5333: `awakeSpanMins`
- 5334: `setAwakeStart`
- 5340: `setAwakeEnd`
- 5349: `awakeRange` — 夜の通し分（その朝の前日 0:00 起点。12時より前は朝の側）。中途覚醒の重なりを調べるのに使う
- 5350: `awakeFromRange`
- 5355: `mergeAwakeInto` — まとめた記録は先にあった方の uid を引き継ぎ、ケアから入った印（modeLabel）はどれかに付いていれば残す。

### 💤 昼寝も中途覚醒と同じ「時刻の欄＋今」（v15.105）：寝た時刻だけ入れると「記録中」（open:true・mins:0）、起きた時…（5366行〜）

- 5367: `openNap`
- 5368: `setNapStart`
- 5373: `setNapEnd`
- 5379: `cancelOpenNap`
- 5380: `cancelOpenAwake`
- 5381: `awakeTimeRow`
- 5402: `buildSleepSections` — 睡眠関係のセクション（睡眠・就寝リズム・中途覚醒・昼寝）。生活記録から【睡眠】サブタブへ分離

### 🛏 夜ごとの睡眠（分析→睡眠の履歴で使う）（5552行〜）

- 5557: `sleepLogNight`
- 5579: `sleepLogNights` — 直近n夜（今夜から過去へ）。今夜はまだ就寝前のことがあるので、記録があるときだけ含める
- 5585: `sleepLogSummary` — 平均などのまとめ（記録のある夜だけで計算）
- 5599: `sleepLogBand` — 1夜ぶんの帯（18:00〜翌12:00）。就寝→起床を塗り、中途覚醒は抜き、寝支度と就寝目標の印を出す
- 5625: `sleepNightJumpDS` — 行をタップしたときの行き先もその朝に合わせる。まだ朝が来ていない夜（今夜）は就寝日のまま。
- 5627: `sleepNightRow` — 夜ごとの1行（分析→睡眠の履歴）
- 5663: `sleepLogLegend`
- 5667: `goToSleepHistory`
- 5668: `renderSleepPanel`
- 5684: `renderDailyPanel`
- 5890: `renderSummaryCard`

### 目標タブ（5920行〜）

- 5922: `getGoalKey`
- 5941: `goalPeriodLabel`
- 5960: `saveGoalTree` — 目標ツリー（年間目標→下位目標へ掘り下げる階層構造）
- 5961: `gtNewId`
- 5963: `gtFind` — 再帰探索：id のノードと親配列を返す
- 5973: `gtCollectByPeriod`
- 5981: `dailyGoalStart` — 一日目標の複数日対応：dailyEnd があれば periodKey の日付〜dailyEnd の各日に表示。完了は日ごと(dailyDone)。
- 5982: `isRangeDaily`
- 5983: `gtDailyActive`
- 5984: `gtCollectDaily`
- 5987: `gtCollectPeriodlessActive` — 予定タブ・今日ヴィジェットに「今やるべき具体目標」として表示するため。{node, anc}（ancは連動元の期間目標）。
- 5998: `dailyGoalDone`
- 5999: `setDailyGoalDone`
- 6001: `setGoalDone` — 目標の達成状態を切替。達成時は達成時刻(doneAt)を記録し、予定の「実績」に達成マーカーとして表示できるようにする。
- 6005: `openGoalAsEvent` — fromGoal等の紐付けは一切しないため、予定を実績化しても目標は達成にならず、目標を達成しても予定は消化されない。
- 6023: `goalEvents` — 🎯 その目標から作った予定（単発＋繰り返し）。予定側の goalId で結びつく

### 🎯目標の期間 ↔ その目標から作った予定の日付 を連動させる（6032行〜）

- 6036: `daysBetweenDS`
- 6038: `shiftLinkedEvent` — 予定1件を delta 日ずらす（単発はscheduleの中で移動、繰り返しは開始日をずらす）
- 6056: `syncGoalFromEvent` — 日次＝その日に、週間〜年間＝その日を含む期間に。変えたときは新しい期間のラベルを返す
- 6075: `syncEventsFromGoal` — ② 目標の期間が変わった → その目標から作った予定も同じ日数だけずらす。動かした件数を返す
- 6091: `goalEventTimeLabel` — 予定1件の時間ラベル（終日／繰り返しも扱う）
- 6098: `goToGoalEvent` — その予定を予定タブで開く（日ビュー・その日付へ）
- 6103: `dailyRangeLabel`
- 6105: `goalScheduleTargetDate` — 目標を予定化する際の初期日付：期間目標はその期間内なら今日、未来の期間なら開始日
- 6116: `goalScheduleBtn` — 📅 予定に追加。すでにこの目標から予定を作ってあれば、ボタンではなく**その予定の日付**を出す（タップでその日へ）

### 🎯 目標の達成判定（アプリ内でここ1本に統一する）（6130行〜）

- 6139: `goalRule` — （やっていない日を「やった」ことにしないため）。
- 6148: `goalAchieved`
- 6159: `goalGauge` — 進捗ゲージ（直下の子で数える）。子が無ければ null
- 6171: `migrateGoalRules` — ルール自体は「自分で判定」に寄せる（勝手に未達成へ戻さない）。
- 6186: `goalIsRollup` — ゲージで表す目標か（子があり、かつ自分で判定するのでないもの）＝週次などの積み上げ型
- 6188: `goalRuleChooser` — 達成ルールの選択UI（下位目標を作るときと、目標の編集画面の両方で同じものを使う）
- 6205: `goalPeriodRange` — periodKey → 日付範囲 {start,end}
- 6216: `countLinkedRoutineDone` — 連結した習慣（ルーティン/定期ルーティン）の期間内の実施回数
- 6232: `linkedRoutineNames` — 連結習慣の名前一覧
- 6236: `buildGoalCoachContext` — AIコーチ用：目標ツリーを階層・期間・進捗・連結習慣つきで文字列化
- 6253: `gtCollectByPeriodCarry` — same-type の periodKey は同一プレフィックスなので文字列比較で前後判定できる。
- 6267: `pkParse` — periodKey（例 quarterly_2026-Q1）の解析・表示・生成
- 6276: `pkLabel`
- 6285: `pkShort`
- 6295: `pkDefault` — 期間タイプ選択時の既定 periodKey（親の年に合わせ、閲覧中の日付を基準に）
- 6309: `migrateGoalsToTree` — 旧・期間別の自由記入目標(state.goals)を目標ツリーへ一度だけ移行する
- 6328: `gtAddChild`
- 6334: `gtUpdate`
- 6335: `gtDelete`
- 6338: `goalSortDate` — 下位目標の並び替え用の日付キー（期間の開始日。期間なしは末尾）
- 6340: `sortedGoalChildren` — 子目標を日付順に並べる（同日は元の順序を維持＝安定ソート）
- 6341: `renderGoalTreeNode`
- 6399: `renderGoalTreeModal`
- 6638: `renderGoalTree`
- 6673: `renderGoals`
- 6782: `renderGoalPeriodModal` — 期間別カードのヘッダーをタップ → その期間の目標一覧（編集・追加）

### 目標履歴モーダル（6857行〜）

- 6858: `renderGoalHistory`

### 目標履歴編集モーダル（6931行〜）

- 6932: `renderGoalEditModal`
- 6995: `renderKondo`
- 7148: `renderCravingGraph` — 飲酒欲求（時間別）グラフ。閲覧のみ（入力は体調記録の各時間から）。アルコールタブに表示。
- 7175: `doFetchWeather`

### スコア記録モーダル（7228行〜）

- 7229: `openScoreModal`
- 7237: `renderScoreModal`

### 🍽 食べたものの一覧（自分で編集できる）（7315行〜）

- 7318: `defaultFoodCats` — 記録（daily.foods）は品目の「名前」の配列なので、一覧から消しても過去の記録はそのまま残る。
- 7320: `getFoodCats` — 既定の一覧は「まだ一度も保存していないとき」だけ使う。自分で変えた一覧が常に優先で、空にしても初期の内容は戻さない
- 7321: `saveFoodCats`
- 7322: `foodCatOf`
- 7323: `foodDaysWith`
- 7325: `addFoodItem` — 追加：空・同名（どのカテゴリでも）は受け付けない。戻り値はエラー文（""＝成功）
- 7332: `renameFoodItem` — 名前を変える。past=true なら過去の記録の名前も変える（同じ食べ物として続けて数えるため）
- 7349: `removeFoodItem`
- 7353: `setFoodEmoji`
- 7358: `moveFoodItem`
- 7362: `addFoodCat`
- 7367: `setFoodCat`
- 7368: `removeFoodCat`
- 7369: `moveFoodCat`

### 食材選択モーダル（7374行〜）

- 7375: `foodInput`
- 7381: `foodMiniBtn`
- 7387: `foodAddRow` — 編集モードの品目の追加欄

## 🍽 水分・栄養の「今の目安」（v15.44）（7400行〜）

- 7487: `foodRefKey`
- 7489: `foodNutriRefOf`
- 7501: `getFoodNutri`
- 7502: `saveFoodNutri`
- 7504: `foodNutriOf` — 1人前の値（自分で入れた値 → 最初からの目安 → 食品成分表の目安（名前で探す）→ なし＝未設定）
- 7505: `setFoodNutri`
- 7507: `nutriBody` — 体重（体組成の最新 → 飲酒の設定の体重 → 60kg）と基礎代謝
- 7510: `nutriTrainHours` — その日のトレーニングの時間（🏋️トレーニングモードの時間）
- 7512: `getNutriGoal` — 1日の目標を自分で決めた項目（state.nutriGoal＝{w,p,f,c,fib}。入れていない項目は体重からの自動）
- 7513: `saveNutriGoal`
- 7514: `setNutriGoal`
- 7515: `nutriAutoTargets`
- 7523: `nutriPctOf`
- 7524: `nutriTargets`
- 7536: `setNutriGoalPct`
- 7537: `setNutriGoalKcal`
- 7538: `setNutriGoalMode`
- 7541: `nutriIntake` — log を渡すと保存前の下書き（食べたものの記録画面）で数える
- 7554: `drinkCarbG`
- 7557: `nutriNowMin` — その日の「0時からの分」（0時を過ぎた夜は1440以上）
- 7559: `nutriDayFrame` — 起床・就寝目標（分）と食事の時刻
- 7569: `nutriPace` — 今の目安：水分（ml）と栄養（1日の何割か＋次の食事）
- 7579: `foodNotesOf` — 品目に付けたメモ（その日の foodLog の note。食事ごとに違えば「・」でつなぐ）と、メモつきの表示名（v15.106）
- 7580: `foodWithNote`
- 7581: `foodDraft`
- 7584: `newFoodLogUid`
- 7589: `foodMealTimes`
- 7592: `foodMealNearest`
- 7594: `foodMealOf`
- 7596: `foodMealT` — 記録に入れる t：区分の目安の時刻。ただし今日の記録で目安がまだ先なら今の時刻（食べたから記録する＝もう「とった」量に数える）
- 7598: `foodMealNextFree` — 同じ品目を別の食事でも食べた（2行目以降）ときの区分：いつもの区分がまだ使われていなければそれ、使われていれば次の食事から空いているもの
- 7601: `foodMealDefault` — 新しく選んだ品目の区分：🍺飲みモードの上から開いたら晩酌、ほかは今の時刻にいちばん近い食事（基準日が今日でなければ夕食）
- 7604: `foodDraftAdd` — meal を渡せばその区分で（渡さなければ foodMealDefault）
- 7605: `fmtFoodT`
- 7607: `foodNutriEditor` — 品目の栄養（1人前あたり）を直す欄
- 7625: `nutriRow` — 水分・栄養の1行（とった量／今の目安・バー・1日の量）。ウィジェットと日記の💧飲水量で共通
- 7642: `nutriCard`

### 🕰 しばらく食べていないもの（7699行〜）

- 7702: `foodLastEatenMap`
- 7703: `foodStaleList`
- 7709: `foodDaysAgoLabel`
- 7711: `foodNutriFolded` — 食べたものの「今の栄養」（たんぱく質・脂質・炭水化物・食物繊維。ウィジェットと同じ1行ずつ）。log＝保存前の下書き
- 7712: `foodNutriNow`
- 7725: `foodStaleLine` — モード画面の1行：しばらく食べていないもの（上位5品）。タップで食べたものの記録を開く
- 7733: `scaleFoodUnit` — 1人前の単位を量に合わせて（例：「1パック(45g)」×1.5 →「1.5パック(68g)」・「1/2個(70g)」×2 →「1個(140g)」・「100g」×1.5 →「150…
- 7744: `foodCatFoldSet` — 食べたものの記録：分類ごとの畳み（畳んだ分類をこの端末に覚える）
- 7745: `foodCatFolded`
- 7746: `setFoodCatFolded`
- 7747: `renderFoodModal`
- 7918: `saveFoods`

## 予定タブ（日・週・月・やること・買物）（7931行〜）

- 7938: `getDefaultColor`
- 7939: `setDefaultColor`
- 7942: `colorNameOf`
- 7945: `getColorLabels` — 色に付ける意味（例：食事・運動）。{ "#hex(小文字)": "ラベル" }
- 7946: `setColorLabel`
- 7947: `colorPickerRow`
- 7964: `saveSchedule`
- 7967: `saveRepeatEvents`
- 7970: `saveTasks`
- 7975: `parseDS` — 日付ユーティリティ
- 7976: `fmtDS`
- 7977: `addDays`
- 7979: `mdLabel` — 共通の整形ヘルパー（各所でインライン定義していた重複を集約）
- 7980: `hhmm`
- 7983: `getNightAwakeMins` — ds の朝までの夜（＝前日の夜）の中途覚醒の合計分。中途覚醒は夜の日（前日）に持つ

### 🛌 眠りの質（主観・1〜5）とひとことメモ（7984行〜）

- 7988: `sleepQualOf`
- 7989: `sleepQualDef`
- 7990: `sleepQualColor`
- 7992: `setSleepQual` — 同じ評価をもう一度押したら取り消し（押し間違いをその場で消せるように）
- 7993: `sleepNoteOf`
- 7994: `setSleepNote`
- 7996: `dreamOf` — 💭 夢。起きた直後ほど覚えているので、睡眠モードの画面からも書けるようにする（保存先は質と同じ朝の日付）
- 7997: `setDream`
- 8000: `sleepNoteField` — 🛌 眠りの質の「ひとことメモ」（日記→睡眠と睡眠モードの画面で同じものを使う）
- 8008: `dreamField`
- 8017: `sleepQualPicker` — 評価を選ぶボタンの並び（睡眠タブでも睡眠の履歴でも同じものを使う）。sm=小さい版
- 8033: `getNightSleepHours` — その日の朝に起きた睡眠(＝前日の就寝→当日の起床)の時間数（中途覚醒を差し引いた実睡眠）。未記録は null
- 8040: `migrateFoods` — 旧食材「ヨーグルト・乳酸菌飲料」を「乳酸菌飲料」に置き換え
- 8051: `migrateSleepModel` — 旧睡眠(sleepStart=就寝/sleepEnd=起床、同日)を新モデル(bedTime=当夜就寝/wakeTime=当朝起床)へ移行
- 8069: `repeatMatches` — 繰り返し予定が指定日にマッチするか
- 8096: `daySpanInclusive` — 2つの日付（YYYY-MM-DD）間の日数（含む両端）：同日=1
- 8097: `getEventsForDate`
- 8121: `repeatLabel` — 繰り返しタイプのラベル
- 8134: `itemAbsSpan` — 日跨ぎ対応：予定/実績の絶対分スパン（endNextDay または 終了<開始 で翌日へ延長）
- 8143: `crossOwnerSeg` — 所有日(vd)に表示する部分：[start, min(1440,end)]
- 8145: `crossTailSeg` — 翌日にまたがった尾部：[max(0,start-1440), end-1440]（開始が翌日の実績は翌日側で正しい開始時刻に）
- 8149: `goalActualsForDate` — 通常目標は node.doneAt、範囲一日目標は dailyDone[vd] のタイムスタンプを達成時刻に使う。
- 8167: `getRoutineOverride` — ルーティン実績ブロックの「その日だけの表示名・メモ」上書き（所有日DD＋グループキーで管理）
- 8168: `setRoutineOverride`
- 8169: `clearRoutineOverride`
- 8170: `routineOverrideTitle`
- 8172: `actualNoteOf` — 実績（睡眠・飲酒など、専用の編集を持たないブロック）へのメモ。日付＋キーで管理
- 8173: `setActualNote`
- 8174: `openActualMemo`
- 8175: `renderActualMemoModal`
- 8193: `getActualActivities`
- 8408: `openAddEvent` — 予定の新規追加（時刻タップからも利用）
- 8422: `openRoutineActualEdit` — ルーティン実績ブロックの「その日だけ」表示名・メモを編集
- 8430: `renderRoutineActualEditModal`
- 8467: `openActualEdit` — 実績（予定外の突発的な行動を含む）の追加・編集
- 8490: `renderActualModal`
- 8579: `getPlannedExtras` — 左（予定）列に出すパターン由来のブロック（シフト計画＋パターン予定）
- 8644: `dayOccupancy` — 予定追加モーダルで「その日の予定・空き時間」を確認するために使う。excludeUidの予定は除外（編集中の自分自身）。
- 8670: `effectivePattern` — 「この日以降で時間を変更」（過去はそのまま）: p.reschedules の中で from<=ds の最新セグメントを適用
- 8686: `patternTimesFor` — どの日に掛かっていたかを調べるために使う）
- 8717: `patternCoversDay` — 予定の描画とまったく同じ計算をして、0時をまたぐぶんだけを「前日分」として扱えるようにする。
- 8727: `openPatternEdit` — パターン予定ブロックのタップ → 編集モーダル
- 8733: `timeField` — 自由入力の時刻フィールド（HH:MM）
- 8741: `renderPatternEditModal`
- 8945: `renderPlanCustomTodoModal` — 予定に出ている定期ルーティンをタップ → この日のみ削除など
- 9159: `padBody` — 汎用サブタブハブ（サブバー＋本文）
- 9160: `renderSubHub`

### 日記ハブ（生活記録・体調記録・アルコール）（9178行〜）

## トレーニング：体組成記録（写真から自動入力・推移）＋ ルーティン連動（9180行〜）

- 9189: `getBodyComps`
- 9190: `saveBodyComps`
- 9191: `bodyCompsSorted`
- 9192: `latestBodyComp`
- 9193: `prevBodyComp`
- 9194: `upsertBodyComp`
- 9195: `removeBodyComp`
- 9197: `parseJSONLoose` — ゆるくJSONを取り出す
- 9198: `bcNum`
- 9200: `fileToDownscaledBase64` — 画像を縮小してbase64（data:接頭辞なし）に
- 9202: `extractBodyCompFromPhoto` — 写真から体組成をAIで読み取り→確認フォームへ
- 9216: `openBodyCompForm`
- 9217: `renderBodyCompModal`

### ルーティンのトレーニング（timer/multi）連動（9242行〜）

- 9243: `trainingRec`
- 9244: `trainingSessions`
- 9245: `trainingMinutes`
- 9246: `gymVisited`
- 9247: `gymCountThisWeek`
- 9248: `gymCountThisMonth`
- 9250: `bcTrendChart` — 体組成の推移ミニ折れ線（metric）

### ワークアウト（種目/マシン・重量・回数・セット）。日次に保存（9267行〜）

- 9268: `workoutsOn`
- 9269: `setWorkouts`
- 9270: `addWorkout`
- 9272: `allWorkouts` — 全履歴（日付つき・新しい順）
- 9274: `workoutNames` — 種目名の一覧（最近使った順）
- 9276: `lastWorkout` — その種目の直近記録（今日vd以外の最新、無ければ全体の最新）
- 9278: `bestWorkout` — 最高の負荷：重量がいちばん重い回（同じ重量なら回数×セットが多い回）
- 9280: `woTotalReps` — 回数×セット（セットが無ければ1セット）
- 9282: `bestVolumeWorkout` — 最高の回数：回数×セットがいちばん多い回（同じなら重い回）

### 有酸素（ランニングマシン等：速度km/h・時間min・距離km）。日次に保存（9284行〜）

- 9286: `cardioOn`
- 9287: `setCardio`
- 9288: `addCardio`
- 9289: `allCardio`
- 9290: `cardioNames`

### タイマー式有酸素：区間(segment)ごとに速度を保持し、距離は速度×時間から自動計算（9291行〜）

- 9292: `cardioRunning`
- 9293: `cardioSegSeconds`
- 9294: `cardioSegDistanceKm`
- 9295: `fmtSecMS`
- 9297: `cardioLive` — 進行中セッションの現在値（最終区間は開始時刻から現在までを加算）
- 9306: `startCardio`
- 9308: `_cardioCloseLastSeg` — 進行中セッションの最終区間を閉じる（経過秒を確定）
- 9309: `cardioChangeSpeed`
- 9310: `stopCardio`

## 🌙 寝支度の時間のポップアップ（v15.104）：寝支度の時刻（就寝目標 − 寝支度にかける分＝windTarget…（9312行〜）

- 9320: `nightGateToggle` — ポップアップの一覧の1行をタップ：済み ⇄ まだ（v15.119）。ルーティンは睡眠前モードと同じ toggleTodoQuick、定期ルーティンは完了／取り消し（計測中なら止め…
- 9330: `nightGateItemsBox` — ポップアップの「今夜のルーティン」（タップでチェック。押すたびにこの部分だけ作り直す）
- 9347: `nightGateItems` — ポップアップに出すルーティン（その夜の分）：毎日のルーティンはいつも、定期ルーティンはその夜に該当する（繰り越し含む）ときだけ
- 9359: `getNightGateCfg`
- 9361: `saveNightGateCfg`
- 9362: `nightGateRec`
- 9363: `setNightGateRec`
- 9365: `nightGateDue` — いま出すか：寝支度の時刻を過ぎて（5時間以内）、まだ始めていない・寝ていない・例外にしていない・延長中でない
- 9373: `nightGateCheck`
- 9382: `nightGateShow`
- 9408: `renderNightGatePanel` — ⚙設定のカード
- 9451: `windDownAtFor`

## 🔒 体調ロック（v15.100）：体調が悪いとき（体調の点数が低い・睡眠が短い・ケアのモード中）は、（9453行〜）

- 9461: `getLockCfg`
- 9463: `saveLockCfg`
- 9464: `getLockLog`
- 9465: `addLockLog`
- 9466: `lockUnlockedUntil`
- 9468: `lockReasons` — いまロックがかかる理由（無ければ空）
- 9477: `lockActive`
- 9479: `lockGate` — 止めて考える画面（#root の外に出すので、どの画面の上でも出る）。opts={kind,label,proceed,hold?}
- 9505: `lockStatus` — いまの状態：off（設定でOFF）／clear（条件なし）／locked（停止中）／unlocked（理由を書いて解除中）。key は変わったかどうかを見るため
- 9510: `lockStatusPopup` — ヘッダーの「🔒 停止中」を押したとき：何が止まっているか・理由・解除の取り消し・設定へ
- 9529: `shopHoldLeft`
- 9531: `renderLockPanel` — ⚙設定のカード

## 🧘 ヨガ・ストレッチ（動画で運動・v15.98）：YouTube の動画を流しながら、その時間を記録する。（9557行〜）

- 9562: `stretchOn`
- 9563: `setStretch`
- 9564: `ytIdFromUrl`
- 9566: `getYtFavs`
- 9567: `saveYtFavs`
- 9568: `ytFavTouch`
- 9571: `stretchSeconds` — 区間の合計（秒）。開いている区間は「いま」まで
- 9573: `stretchRunning` — 計測中の記録（前日から続いていることもある）
- 9574: `stretchUpd`
- 9575: `stretchSegOpen`
- 9576: `stretchSegClose`
- 9577: `stretchIsOn`
- 9579: `startStretch` — 始める（videoId なし＝動画なしで、すぐ計測を始める）
- 9588: `finishStretch` — 終えて記録する（1分未満は残さない）

### プレイヤー（#root の外）（9596行〜）

- 9598: `ytLoadApi`
- 9603: `ytDockEl`
- 9606: `ytDockPad`
- 9610: `ytDockClose`
- 9612: `ytDockOpen`
- 9647: `cardioTickFn`
- 9648: `lastCardio`
- 9649: `bestCardioDist`

### 🏋️ トレーニング履歴（分析タブ）（9650行〜）

- 9652: `trainDay` — 1日ぶんのトレーニングを1つにまとめる。ボリューム＝重量×回数×セットの合計
- 9664: `trainDays` — 直近n日のうち、記録のある日だけ（新しい順）
- 9665: `trainHistSummary`
- 9672: `workoutsByName` — 期間内の種目別まとめ（回数の多い順）。items は新しい順
- 9687: `woLabel` — 1回ぶんの表示（40kg × 10回 × 3セット）
- 9689: `caLabel` — 有酸素1本ぶんの表示
- 9696: `renderTrainingPanel`
- 9991: `renderDiaryHub`

### タスクハブ（TODO・目標・やること・買物）（10005行〜）

- 10006: `renderTaskHub`

### 設定タブ：ルーティン設定パネル（10017行〜）

- 10018: `routineTypeOf`
- 10019: `renderRoutinePanel`

### 設定ハブ（ルーティン設定・出力・読込）（10131行〜）

- 10132: `renderShiftPanel`
- 10193: `renderPlanPatternPanel`

### 表示（文字サイズ）（10407行〜）

- 10409: `getFontScale` — インラインpx指定が多いため、アプリ全体を一律ズームして拡大する方式。
- 10410: `applyFontScale`
- 10411: `setFontScale`
- 10413: `renderColorLegendPanel` — 🎨 色の意味（凡例）：各色に「食事」などの意味を付ける。カラーピッカーに表示される。
- 10437: `renderDisplayPanel`

### 機能一覧（目次）（10452行〜）

- 10497: `renderFeatureIndexPanel`
- 10525: `renderModeSettingsPanel`
- 10551: `goToNotifySettings` — 設定画面の「🔔 通知」を開く

### 設定画面：各項目をたためるようにする（10552行〜）

- 10555: `getSettingsOpen` — 見出しをタップで開閉できるようにし、閉じているときは中身を外す。開閉状態は保存する。
- 10562: `saveSettingsOpen`
- 10563: `isSettingOpen`
- 10564: `openSetting`
- 10566: `renderRecordStartPanel` — 📅 記録の開始日の設定カード（v15.112）
- 10580: `collapsibleSetting`
- 10596: `alexaShareLinkWarn` — よくある貼り間違い：Alexaアプリの「共有リンク」はルーティンを起動しない（QRコードのページが出るだけ）
- 10603: `alexaStatusHint` — 宛先が返した番号から、次に見るところの見当をつける
- 10612: `alexaShareLinkBody`
- 10618: `alexaTestResultBox` — テストの結果。返事が長いので消えるトーストではなく、画面に残して全部読めるようにする
- 10655: `copyText` — 文字列をコピー（クリップボードが使えないときは選択してもらう）

### ⏰ 時刻で鳴らす（サーバに予約を預ける）（10663行〜）

- 10667: `alexaRefOf`
- 10670: `alexaPlanItem`

### 🔇 特定の日・特定の回だけ鳴らさない（10677行〜）

- 10680: `getAlexaMute` — 日ごとに止めた日は、モードに入ったときの呼び出しも止める。過ぎた日付は保存のときに捨てる。
- 10681: `pruneAlexaMute`
- 10682: `alexaDayMuted`
- 10683: `alexaItemMuted`
- 10684: `setAlexaDayMute`
- 10685: `setAlexaItemMute`
- 10687: `alexaReservations` — サーバに預けるのは、止めていないものだけ
- 10689: `alexaReservationsAll` — これから ALEXA_PLAN_DAYS 日ぶんの「鳴らす予定」を作る（古い順・止めたものも含む）
- 10724: `alexaPlanHash`
- 10726: `alexaSyncPlan` — サーバへ預ける。中身が前と同じなら送らない
- 10751: `alexaServerStatus` — 🩺 サーバーの状態（預かっている予約・最後に時報が動いた時刻・最近の記録）。URL や認証は返ってこない
- 10766: `alexaSrvOutdated`
- 10771: `alexaFmtMin`
- 10773: `alexaRecentInterval` — 最近の時報の間隔（直近3回の差の真ん中）。サーバーの interval は直近12回の真ん中なので、cron を直してもしばらく古い間隔のまま
- 10778: `alexaCronHealth`
- 10793: `alexaSrvBox`
- 10839: `alexaMuteSection` — 🔇 日ごと・1件ずつ止める画面（⏰ 時刻で鳴らす の中）
- 10891: `alexaMaybeSyncPlan` — 起動後と1分ごとの見回りから呼ぶ（変わっていなければ何も送らない）
- 10893: `alexaRefPicker` — トリガーを選ぶ小さな部品（予定・就寝・定期ルーティンで共用）。値は {t,lead} か null
- 10914: `renderAlexaPanel` — 🔊 Alexa連携の設定。トリガーを作り、モード・予定・就寝目標などから選ぶ
- 11103: `renderSaveHistoryPanel` — 🕘 最近の保存（直前10件）。いちばん新しいものから1つずつ戻せる。
- 11133: `renderSettingsHub`

### 予定・タスクの横断検索（11191行〜）

- 11194: `collectSearchItems` — パターン／目標／TODO）を示して、その設定画面へ直接ジャンプできる。
- 11266: `searchNorm` — 検索用に文字をそろえる（v15.115）：全角/半角・大文字/小文字・カタカナ/ひらがな・空白の違いを無視
- 11267: `searchMatch`
- 11268: `renderScheduleSearch`
- 11326: `renderScheduleHub`
- 11353: `routineSetAllDone` — パターン予定に連動したルーティン（セット/単体）が完了しているか（グレーアウト判定用）
- 11361: `normLinkName` — 絵文字・記号・空白は無視して、文字と数字だけで完全一致を見る。
- 11362: `autoLinkRoutine`

### パターン予定の「この日は非表示」↔ 連動ルーティンの「除外」を揃える（11370行〜）

- 11373: `patternLinkedItemIds` — 対応づけは連動ルーティン（明示・自動どちらでも）。起床・就寝・シフト連動は対象外。
- 11380: `patternsLinkedToItem`
- 11382: `patternRoutineDay` — 連動ルーティンが記録される日（planBlockDone と同じ決め方）。非表示中でも求められるようにする
- 11392: `syncPatternHideToRoutines` — パターンを非表示／戻したら、連動ルーティンの除外も合わせる
- 11405: `syncRoutineExcludeToPatterns` — まとめ連動は「全部の項目が除外されたら非表示」（1つでも戻れば表示に戻る）。
- 11421: `patternLinkDone`

### ✓ 実績に出さずに「やった」印だけ付ける（11431行〜）

- 11435: `planDoneKey` — 通常の予定＝uid、パターン予定＝所有日(ovDate)に patternUid を記録する。
- 11441: `planDoneDay`
- 11442: `isPlanMarkedDone`
- 11446: `setPlanMarkedDone`
- 11454: `eventReflected` — 通常の予定が実績に反映済みか（実績に fromEventUid=この予定 のレコードがあるか）
- 11460: `planBlockDone` — 定期ルーティン=所有日でチェック済み／シフト=勤務時間入力／パターン=連動ルーティン完了／通常の予定=実績に反映済み
- 11480: `planRefPassed` — endMin は表示上の終了（日跨ぎでクリップ済み）。終日は日付が変わるまで過ぎない扱い。

### 日スケジュール（予定 vs 実際・0〜24時）（11490行〜）

- 11491: `renderDaySchedule`
- 11980: `attachScheduleGestures` — 予定タブ「日」のジェスチャー：単一指の左右スワイプで前後日、2本指ピンチで1時間の高さ調整

### 週カレンダー（12028行〜）

- 12029: `renderWeekCalendar`

### 月カレンダー（12113行〜）

- 12114: `renderMonthCalendar`

### やることリスト（重要度×緊急度マトリクス）（12158行〜）

### ✅ TODO：「やること」と「やりたいこと」を分けて持つ（12159行〜）

- 12166: `todoKindOf`
- 12167: `todoKindDef`
- 12168: `todoListOf`
- 12170: `getTodoSecOpen` — 開閉状態（両方ともたためる。閉じても件数は見える）
- 12177: `saveTodoSecOpen`
- 12178: `toggleTodoSec`
- 12180: `todoDraft` — 追加欄の入力は「やること」「やりたいこと」で別々に持つ
- 12185: `renderTaskMatrix`
- 12192: `todoSectionCard`
- 12257: `todoItemBox` — TODO 1件ぶんの箱（やること・やりたいこと どちらも同じ中身）

### 買物リスト（食品／消耗品／欲しい物 でタグ分け・内容編集可）（12404行〜）

- 12406: `shopCatOf`
- 12407: `shopCatLabel`
- 12409: `renderTaskList` — opts.onlyCat＝選んでいる分類（上のタブ）のものだけ並べる（🛒買物モード）。タブには未購入の数を出す

### 予定追加・編集モーダル（12529行〜）

- 12530: `renderAddEventModal`
- 12943: `parseAIJson` — AI応答からJSONを頑健に取り出す（```フェンス除去＋最初の{…}を抽出）

### AIスケジュール提案（12950行〜）

### AI呼び出し共通（api.php・テキスト応答）（12951行〜）

- 12952: `callAIText`

### AI呼び出し（画像つき・api.phpへimage/base64を送る）（12966行〜）

- 12967: `callAIVision`
- 12982: `chatHistoryText` — 会話履歴を1つのテキストにまとめる
- 12986: `runAICoach` — AIコーチ：朝の一手 / 夜の振り返り（タップ時のみ生成・その日分をキャッシュ）
- 13020: `saveRewards`
- 13022: `customTodoDoneCount` — 定期ルーティンの累計達成回数（全日でチェックされた回数）
- 13024: `fmtDur` — 所要時間の表示（ミリ秒 → 「1時間5分」等）
- 13028: `ctTimerState` — 計測中＝startTime あり・endTime なし／中断中＝paused:true（startTime なし・segs あり）／完了＝checked（segs があれば du…
- 13029: `ctSegsMs`
- 13030: `ctElapsedMs`
- 13037: `startCustomTodoTimer`
- 13041: `pauseCustomTodoTimer`
- 13044: `stopCustomTodoTimer`
- 13050: `cancelCustomTodoTimer` — 計測をなかったことにする（中断中・計測中から）
- 13052: `ctTimerStatus` — 計測中・中断中の1行（経過・ここまで）。それ以外は null
- 13056: `ctTimerColor`

### ⏸ 中断の記録と編集（13057行〜）

- 13059: `ctRecSegs` — 中断＝区間と区間のあいだ（前の区間の終わり〜次の区間の始まり）。別に保存はせず、区間から出す。
- 13063: `ctPauses`
- 13067: `ctSegDraftOf` — 編集用の下書き。最初の開始が vd の翌日なら nd（翌日）を付ける
- 13069: `ctHm`
- 13070: `ctHmDiff`
- 13071: `ctSegSplit`
- 13074: `ctDraftTotals`
- 13078: `ctSaveSegDraft` — 下書きを保存する：時刻を順に並べ（前より早ければ翌日）、区間・中断・完了の状態を組み直す。エラーなら文を返す
- 13106: `ctSegListBox` — 計測と中断の並び（詳細画面の表示用）。中断が無ければ何も出さない

### ✏️ 計測中のまま開始時刻を直す（始め忘れ・押し遅れ）（13119行〜）

- 13122: `ctAdjustStart` — hm＝"HH:MM"。いまより後になる時刻は前日とみなす。エラーなら文を返す
- 13134: `openCtStartEdit`
- 13137: `ctStartChip` — 計測中の行に出す「HH:MM 開始 ✏️」。計測中でなければ null
- 13147: `appendModeOverlayModals` — モード画面（生活モード・セルフモード・睡眠前）の上に重ねるモーダル。定期ルーティンの行をタップしたときの詳細・編集と、開始時刻の修正
- 13158: `renderCtStartModal`
- 13188: `ctTimerControls` — ▶ 開始／⏸ 中断＋⏹ 終了／▶ 再開＋⏹ 終了 のボタン（定期ルーティンタブ・モード画面・ウィジェット・詳細で共用）
- 13205: `dayHasAlcohol` — その日にアルコールを摂取したか（翌日開始の飲酒は翌日側にカウント）
- 13211: `alcoholFreeStreak` — 休肝日の連続日数（今日から遡って、飲酒のない日が連続する数）。記録開始日より前は数えない。
- 13219: `anyAlcoholHistory` — 「昨日は飲まなかった」朝の振り返りカード（飲む人向け・午前〜昼に表示）
- 13220: `soberMorningCard`

### 🚱 休肝日の計画（家飲み・会社帰りの買物対策）（13246行〜）

- 13250: `getSoberCfg`
- 13251: `setSoberCfg`
- 13252: `saveSoberCfg`
- 13253: `soberPlanned`
- 13254: `setSoberPlanned`
- 13256: `soberRemindMin` — 声をかける時刻（その日の0時からの分）：勤務がある日は勤務の終わり（＝会社を出る時刻）、休みの日は設定の時刻
- 13261: `soberMsg`
- 13263: `soberWeekStats` — 今週（月〜日）の状況
- 13270: `soberMonthSaved` — 浮いたお金（今月：飲まなかった日×1日あたりの金額）
- 13274: `soberWeekCard`
- 13328: `soberBadge` — 休肝日◯日達成のバッジ（ヴィジェット・予定用）

### 未来投資（短期の衝動を我慢＝未来の自分への投資として記録。回数＋節約額を蓄積）（13333行〜）

- 13346: `getInvestActions`
- 13347: `saveInvestActions`

### 💰 モード画面の未来投資（13348行〜）

- 13350: `getModeInvestCats` — モードごとに「どの分類の行動を出すか」を選び、その画面から1タップで記録する（記録先は達成→未来投資と同じ）
- 13351: `saveModeInvestCats`
- 13352: `investCatList`
- 13353: `modeInvestCatsOf`
- 13354: `toggleModeInvestCat`
- 13356: `renameModeInvestCat` — 分類の名前を変えたら、モードの選択も新しい名前に付け替える（その名前の行動がもう残っていなければ）
- 13358: `appendModeInvest`
- 13390: `logInvest`
- 13393: `moveInvestLog` — 記録の日付/時刻を修正（別の日への移動にも対応）。oldT で対象を特定し、newDsへ移す。
- 13403: `investListOn`
- 13404: `investCountOn`
- 13405: `investCountRange`
- 13406: `investTotal`
- 13407: `investAmountOn`
- 13408: `investAmountRange`
- 13409: `investAmountTotal`
- 13411: `allInvestLogs` — これまでの未来投資すべて（新しい順）。各要素 {ds, t, label, cat, amount}
- 13418: `removeInvestLog` — 未来投資エントリを削除（日付＋タイムスタンプで特定・最初の一致を1件）

### 未来投資の「貯金」：累計投資額 − ご褒美で使った額（13423行〜）

- 13424: `getInvestSpends`
- 13425: `saveInvestSpends`
- 13426: `investSpentTotal`
- 13427: `investBalance`
- 13428: `addInvestSpend`
- 13430: `migrateResistsToInvest` — 旧「我慢(resists)」データを investments（🍺飲酒・¥0）へ一度だけ移行

### if-thenプラン（実行意図：「〜のとき→〜する」）（13443行〜）

- 13444: `getIfThenPlans`
- 13445: `saveIfThenPlans`
- 13446: `ifThenActiveNow`
- 13453: `ifThenCondLabel`
- 13460: `ifThenPlanCard` — if-thenプランの管理カード（動機づけ面談タブに設置）

### 飲みすぎ防止：飲酒の影響の可視化（13529行〜）

- 13531: `alcoholImpactStats` — 飲酒日の翌日 vs 休肝日の翌日の平均スコア・睡眠を集計
- 13546: `alcoholKcalRange` — 直近days日の「アルコール由来カロリー」（純アルコール7.1kcal/g）

### 純アルコール量(g)の集計＋上限設定（13547行〜）

- 13548: `pureAlcoholG`
- 13549: `pureAlcoholRangeG`
- 13551: `alcGaugeMiniCard` — 純アルコール量の簡易ゲージ（ウィジェット用・閲覧のみ）

### 次に飲みに行く予定（計画飲酒：次の飲酒日を先に決めて、それまでの目標にする）（13571行〜）

### 🩹 次にケアをする日（v15.83）：同じ仕組みを「種類」で分けて使う（drink＝飲みに行く／care＝ケア）（13572行〜）

- 13604: `npDayLabel` — 日付＋曜日（例：11/28(土)）。外飲み・ケア・温泉のカードで使う（v15.95）
- 13609: `npCycleDate` — 起点の種類 k の日付 ds から見た、種類 o のサイクル上の日（k→o が順に何個先か × 2週間）
- 13611: `npNextCycle` — 過ぎた日から6週間ずつ進めて、今日以降で最初の日
- 13613: `npSetDate` — 日付だけ入れ替える（別の機会なので予定との結びつきは切る。前の予定は残る）
- 13616: `npCycleAligned` — （6週間ずれた分は同じ並びとみなす。例：ケア11/20・温泉12/4・外飲み12/18 は、どのカードから見てもそろっている）
- 13618: `npAlignCycle`
- 13627: `npCycleRow` — カードの下に出すサイクルの行：3つの日付を日付順に並べ、そろっていなければ「そろえる」ボタン
- 13639: `npGet`
- 13640: `npSave`
- 13641: `getNextDrinkPlan`
- 13642: `saveNextDrinkPlan`
- 13643: `getNextCarePlan`
- 13644: `saveNextCarePlan`
- 13645: `getNextOnsenPlan`
- 13646: `saveNextOnsenPlan`

### 🍺🩹 予定 ↔ 予定タブ（13647行〜）

- 13650: `npEnsureId` — 時刻だけだと同じミリ秒に作り直した予定が前の予定と同じidになってしまうので、乱数を足す
- 13652: `npEvents` — この予定から作った予定（単発＋繰り返し）。予定側の ndId で結びつく
- 13661: `nextDrinkEvents`
- 13663: `npOpenAsEvent` — 「📅 予定に追加」：予定タブの追加画面を、その日・夜の時間で開く
- 13680: `openNextDrinkAsEvent`

### 🔗 すでに入れてある予定を、この予定に結びつける（13681行〜）

- 13683: `ndCandidateEvents` — 候補＝今日以降の単発の予定（繰り返しは1回ぶんを指せないので出さない）
- 13695: `npLinkEvent` — 結びつける：予定に ndId を付け、こちらの日付もその予定の日に合わせる
- 13703: `linkNextDrinkEvent`
- 13705: `unlinkNextDrinkEvent` — 結びつきだけ外す（予定そのものは消さない）
- 13710: `renderNdPickModal`
- 13736: `goToNextDrinkEvent` — その予定を予定タブで開く
- 13740: `syncNextDrinkFromEvent` — ① 予定を動かした → 結びついている飲み予定／ケアの日の日付も合わせる。変えたときは「どれを・何日に」を返す
- 13751: `nextDrinkCard` — ウィジェットでもアルコールタブでも同じものを出す（作った予定もそのまま見える）
- 13752: `nextCareCard`
- 13753: `nextOnsenCard`
- 13754: `nextPlanCard`

### 気持ち（外飲みの引き金）の記録と集計（13852行〜）

- 13854: `moodLabel`
- 13855: `logUrge`
- 13856: `urgeMoodCounts`
- 13858: `urgeTriggerCard` — 🔎 飲みに行きたくなる引き金カード（気持ちの集計）。データが無ければnull。アルコールタブに設置
- 13878: `alcLimitDay`
- 13879: `alcLimitWeek`
- 13880: `saveAlcLimit`

### クーリングオフ・タイマー（外飲みの衝動を◯分待つ）（13881行〜）

- 13882: `coolOffRemainMin`
- 13883: `startCoolOff`
- 13884: `clearCoolOff`
- 13886: `coolOffCard` — クーリングオフ状態カード（進行中／経過後）。飲酒タブ・ヴィジェットで使用

## 根本解決の習慣機能（誤魔化さず・我慢に頼らず、普段から習慣づける）（13909行〜）

- 13912: `getLifeVision` — ① なりたい自分／減酒する理由（常に見える動機づけ）
- 13918: `saveLifeVision`
- 13919: `hasLifeVision`
- 13935: `getNightRitual`
- 13939: `saveNightRitual`
- 13940: `ritualDoneOn`
- 13941: `toggleRitualStep`
- 13942: `ritualCompleteOn`
- 13943: `ritualDoneCountOn`
- 13944: `ritualStreak`
- 13947: `getConnectGoal`
- 13954: `getConnectTags`
- 13955: `saveConnectGoal`
- 13956: `isConnectInvest`
- 13959: `upcomingEvents` — 日をまたぐ予定は最初の1回だけ（継続表示ぶんは重複させない）
- 13971: `moveConnectPlanRef` — （予定側は編集してもuidを変えないので、日付だけ追いかければ結びつきは切れない）
- 13980: `dropConnectPlanRef` — 予定を消したとき、その予定を指している🫂つながる予定の参照も片付ける
- 13989: `resolveConnectPlan` — 保存済みつながり予定の参照 {ds,uid} から実際の予定を解決（削除済みならnull）。旧形式(text)はそのまま
- 13990: `connectPlanLabel`
- 13991: `connectCountOn`
- 13992: `connectCountRange`
- 13994: `allConnectLogs` — これまで記録した全つながり（新しい順）。各要素 {ds, t, label}
- 14000: `mondayOfDS`
- 14002: `connectCountThisWeek` — 今週（月曜起点）のつながり回数
- 14004: `connectWeeklyStreak` — つながり目標を「週◯回」達成した連続週数
- 14013: `weeklyReviewStats` — 週次ふりかえり用：直近7日の心の調子（メンタル）平均・引き金トップ・つながり回数

## 動機づけ面談（MI）ベースの機能（14022行〜）

- 14026: `getMotivation` — ① 動機のものさし（重要度・自信度ルーラー）— 日ごとに記録
- 14027: `setMotivation`
- 14029: `motivationTrend` — 直近days日で記録のある重要度・自信度の推移
- 14051: `getCTJournal`
- 14052: `saveCTJournal`
- 14053: `addCTEntry`

### カード：動機のものさし（重要度・自信度ルーラー）（14054行〜）

- 14055: `motivationRulerCard`

### カード：チェンジトーク・ジャーナル（14113行〜）

- 14114: `changeTalkJournalCard`
- 14161: `recentChangeTalk` — 飲みたくなった時に出す“自分の言葉”を数件返す（最近＋ランダム）

### ④ 心の天秤（両価性の整理：飲み続ける/減らす の 良い点・コスト）（14162行〜）

- 14163: `getDecisBalance`
- 14164: `saveDecisBalance`
- 14165: `decisBalanceCard`

### ⑤ 大切にしたい価値（価値と現状のズレ＝MIの中核）（14199行〜）

- 14201: `getMIValues`
- 14202: `saveMIValues`
- 14203: `valuesCard`

### ⑥ 変化の計画書（Change Plan：準備が整ったら1枚に）（14235行〜）

- 14236: `getChangePlan`
- 14237: `saveChangePlan`
- 14239: `changePlanDeclaration` — 変化の計画書から「わたしの宣言」文を生成（未記入ならnull）
- 14241: `declarationCard` — 「わたしの宣言」カード（今日ヴィジェット用）。宣言があれば表示、なければ書くよう促す
- 14269: `applySoberChangePlan`
- 14281: `restorePrevChangePlan`
- 14286: `changePlanCard`

### カード②：飲まない夜のルーティン（毎晩チェック。飲酒という夜の習慣を別の流れに置き換える）（14333行〜）

- 14334: `nightRitualCard`

### カード③：つながり習慣＋週次ふりかえり（孤独＝外飲みの根っこ、を人とのつながりで満たす）（14387行〜）

- 14389: `connectHabitCard` — opts.onOpen：「週次ふりかえりを開く」を押したときの移り方（モード画面から開くときは画面を閉じてから）／opts.peek：プレビュー中は記録のボタンを押せない
- 14624: `goalNodeDone` — 目標ノードが達成済みか（範囲一日目標は当日のdailyDoneで判定）
- 14630: `goalPeriodAchievedCount` — 例：daily → 今日の目標を全部達成した日数、weekly → 週間目標を全部達成した週数。
- 14639: `goalRewardOf` — 🎁 目標に付けたご褒美（trigger {type:'goal', id}）。目標の設定画面から付け外しする
- 14640: `setGoalReward`
- 14646: `removeGoalRewards`
- 14648: `gtSubtreeIds`
- 14651: `rewardStatus` — 旧データ（trigger無し・daysのみ）は連続日数として扱う。
- 14696: `buildScheduleContext` — スケジュール提案の入力コンテキスト（データ部分）を組み立てる
- 14729: `schedColorCtx` — 🎨 予定の色の意味（設定で名前を付けた色だけ）。AI が提案に色を付けるときに使う（v15.93）
- 14731: `schedNormColors` — 提案の色をそろえる：一覧にない色は外す。前の提案で自分で選んだ色は、同じ名前の予定に引き継ぐ
- 14737: `runAISchedule`
- 14752: `aiScheduleChatSend` — スケジュール提案の対話（要望を反映して提案を更新）

### TODOデータ管理（14769行〜）

- 14770: `getTodo`
- 14773: `setTodo`
- 14780: `toggleExclude`

### TODO並び順管理（14789行〜）

- 14790: `getOrderedTodoItems`
- 14800: `moveTodoItem`

### たまにやること（N日/N週/Nヶ月ごとのカスタムTODO）（14810行〜）

- 14811: `saveCustomTodos`
- 14816: `pastVerFor` — 各要素 {until:'YYYY-MM-DD', snap:{...変更前の全フィールド}}。ds<=until の最も内側(=until最小)を採用。
- 14825: `freezePastVersion` — 本日すでに凍結済みなら何もしない（過去は最初の変更前を保つ）。
- 14833: `customTodoCfgFor`

### ⏸ 定期ルーティンの休止（14856行〜）

- 14859: `ctPauseOn` — 期間で持つので、再開しても休止前の記録や間隔の数え方（開始日からの周期）は変わらない。
- 14860: `ctPausedNow`
- 14862: `applyCustomTodoPauses` — まとめて休止・再開（休止の選択→確定から）。保存とAlexaの予約の送り直しは1回だけ
- 14872: `customTodoDue`
- 14910: `dueCustomTodos`
- 14913: `moveCustomTodoDay` — 内容の上書き（時刻・名前・メモ）は引き継ぐ。完了状態は引き継がない（未実施で移動）。
- 14933: `customTodoOccurrence` — 完了/除外済みの過去回は繰り越さない（最新回のみ対象）。
- 14968: `dismissPastUnchecked` — **この完了で除外した日の一覧を返す**（完了を取り消したときに元へ戻すため）。
- 14984: `restorePastSkipped` — 完了を取り消したとき：その完了でまとめて除外した過去回を元に戻す（自分で「除外」した回は触らない）
- 14996: `ctFromDoneOk` — 曜日指定（毎週◯曜）と毎月◯日は日付そのものに意味があるので、カレンダー固定のまま。
- 15004: `reanchorCustomTodo` — 実施した日を新しい起点にする（reschedules に auto セグメントを積む）。直近12件だけ残す
- 15018: `unanchorCustomTodo` — 実施を取り消したら、その日を起点にしたぶんも取り消す（ひとつ前の起点に戻る）
- 15027: `completeCustomTodo` — 実施を記録する（すべての完了はここを通す）。fromDone の項目はこの日を新しい起点にする
- 15034: `completeCustomTodoCarry` — 繰り越しを実施した記録（今日ぶん）を作る。除外した過去回を skipped に残す
- 15039: `uncheckCustomTodo` — 完了の取り消し（チェック式・時間計測式の共通処理）。まとめて除外した過去回も戻す
- 15050: `customTodoTimeFor` — 曜日別の時間（さらに直で分けられる）があれば優先、なければ基本の timeH/timeM。
- 15082: `customTodoSpan` — tt(customTodoTimeForの戻り値)から [startMin, endMin] を得る。終了未設定は既定12分。
- 15091: `customTodoIntervalLabel`
- 15113: `nextCustomTodoDate`

### TODOタブ（15124行〜）

- 15127: `prevDay` — 日付を1日前に戻す
- 15135: `isTodoDone` — 指定アイテムが指定日に完了しているか
- 15151: `calcStreak` — 指定アイテムの連続達成日数（vdの日まで何日連続か）
- 15164: `renderTodo`

### たまにやること（N日/N週/Nヶ月ごと・曜日/シフト連動）タブ（15490行〜）

- 15491: `renderOccasional`

### アルコールタブ（15639行〜）

- 15641: `tastingDetailBox` — お酒の記録の中身（1日の一覧でも、まとめの一覧でも同じ見た目で出す）

### 🍶 お酒の記録の一覧（日をまたいで全部見返す）（15658行〜）

- 15660: `allTastingNotes` — 記録のある1杯だけを集める。{ds, drink, t}
- 15665: `tastingSearchText`
- 15669: `sortTastingNotes`
- 15677: `renderTastingLogCard`
- 15719: `tastingLogBody` — 一覧の中身だけを描き直す（検索を打つたびに画面全体を作り直さないため）
- 15761: `renderAlcohol`
- 15962: `getSoberTime`
- 15976: `removeDrink`
- 15986: `adjustDrinkWater` — 飲酒項目ごとの水分（1単位=100ml=0.1L）を増減し、飲水量(d.water)にも反映
- 15999: `recordEnd`
- 16000: `clearEnd`

### 追加・編集モーダル（16002行〜）

### 🍶 お酒の記録（テイスティングノート）（16003行〜）

- 16016: `tastingOf`
- 16017: `hasTasting`
- 16019: `roundHalf` — 星の値は0.5刻み（0.5〜5.0の10段階）。範囲外・半端な数はここでそろえる
- 16022: `cleanTasting` — 「お酒との近さ」はノンアル（度数0%）のときだけの項目なので、度数が入っていれば落とす。
- 16031: `starsLabel` — 文字で書くときは「★4.5」。0.5刻みなので星の数だけでは半分を表せないため数で添える
- 16032: `nearLabel`
- 16035: `starPicker` — 同じ値をもう一度押すと消す。onPick を渡さなければ表示だけ（読むだけの場所で使う）
- 16054: `renderAddDrinkModal`
- 16210: `renderEditEndModal`

### ログタブ（16229行〜）

### 分析ハブ（サブタブ：日次・週次／睡眠／トレーニング／総合分析／AI分析）（16230行〜）

- 16232: `dayRoutineStats` — その日のルーティン達成状況（除外を除いた実達成率）
- 16243: `heatColor`
- 16252: `overallDoneOnDay` — その日、除外を除く全ルーティンを達成したか
- 16259: `overallSkipDay` — その日のルーティンが全部「除外」だった日（連続には数えない・途切れさせもしない）（v15.108）

### ストリーク（連続達成）＋保護（月1回まで未達成を許容）（16260行〜）

- 16264: `computeStreakProtected` — あれば1回だけ許容して継続（保護日は日数に加算しない）。
- 16281: `currentOverallStreak` — 現在の連続達成（今日が未完了でも「まだ失敗ではない」ので昨日から数える）
- 16287: `bestOverallStreak` — 直近days日での最長連続（保護ルール込み・振り返り用）
- 16299: `maybeCelebrateStreak` — マイルストーン到達をお祝い（達成時に一度だけ）

### 達成ハブ（達成・未来投資）（16308行〜）

- 16309: `renderAchieveHub`

### if-thenプランニングハブ（実行意図：つまずく場面の先手を決めておく）（16319行〜）

- 16320: `renderIfThenHub`

### つながりハブ：つながり習慣＋週次ふりかえり（16329行〜）

- 16330: `renderConnectHub`

### 動機づけ面談（MI）ハブ：動機のものさし＋チェンジトーク・ジャーナル（16340行〜）

- 16341: `renderMotivationHub`

### 未来投資パネル（我慢／未来につながる行動を回数・金額で集計）（16357行〜）

- 16358: `renderInvestPanel`
- 16559: `investSpendCard` — 🎁 貯金を使う（ご褒美で使った額を残高から引く）カード。達成サブタブに設置
- 16600: `renderAchievement`

## 📈 履歴（分析タブ）：睡眠とトレーニングを過去にさかのぼって見る（16801行〜）

- 16804: `miniBars` — 小さな棒グラフ。arr=[{ds,v,t}] を古い順に。zero:true で0起点、false なら最小値の少し下を底にする
- 16827: `histPeriodRow` — 期間の切り替え（7日/30日…）
- 16839: `histStatCells` — まとめの数字を横並びに。cells=[[値,ラベル,色],…]
- 16847: `histChips` — 指標の切り替えチップ

### 🛏 睡眠履歴（16858行〜）

- 16860: `sleepHistBars`
- 16868: `renderSleepHistory`

### 🏋️ トレーニング履歴（16910行〜）

- 16912: `trainHistBars`
- 16919: `goToTrainingDay`
- 16920: `renderTrainHistory`
- 17017: `renderAnalysisHub`
- 17050: `modeStatPeriod` — 未来の日は含めない（1日あたり平均が薄まらないようにするため）。
- 17081: `periodRangeTabs` — 期間の切替タブ（1日／1週間／1ヶ月）と ‹ › のナビ。分析カードで共用する。
- 17088: `periodNavRow`
- 17103: `modeSessionListBox` — 期間の端で切れたセッションは（前から）／（先へ）を添えて、途中で切れていることが分かるようにする。
- 17132: `modeCheckBox` — 🩺 記録の点検：重なりが見つかったら知らせる（直し方は点検画面でひとつずつ選ぶ）。無ければ null
- 17149: `renderModeStatCard`
- 17271: `modeDayMetrics`
- 17282: `modeConditionInsights`
- 17306: `renderModeInsightCard`
- 17335: `renderModeDaySection` — 日別セクション：1日1行の24時間帯（いつどのモードだったか）。タップでその日の内訳を展開。
- 17386: `renderSelfLogCard` — 回数・合計/平均の所要時間・心の調子の before→after・直近のメモを表示する。
- 17442: `renderLog`

### 分析タブ（17545行〜）

### 週次レポート（17546行〜）

- 17548: `renderWeekly` — 週の推移（元・週次分析）。日次ログに統合したので、外枠の余白は持たせない。
- 17721: `renderScoreTrend` — 体調スコアの推移（時系列）カード。30日/12週/12ヶ月で平均スコアの変化を表示
- 17818: `anaBlockOf`
- 17820: `anaScoreModel`
- 17834: `anaDayScore`
- 17835: `anaLogAdj`
- 17837: `anaTCrit` — t分布の両側95%点（表を直線で補間）
- 17843: `anaDesc`
- 17851: `anaLevel`
- 17853: `anaCompare` — 2グループの平均の差（a−b）。ばらつきが0でも割れるよう、分散の下限を 0.25（標準偏差0.5点）に置く
- 17860: `anaLevelChip`
- 17864: `anaSigned`
- 17866: `anaVerdictRow` — 比べた結果の1行（「AはBより +0.8点」＋信頼度）
- 17876: `anaGroupRows` — グループごとの平均（棒）と95%の範囲（細い線）。3件未満の行は薄くして「少ない」と出す。
- 17893: `anaGroupCard`
- 17908: `anaPrevDs`
- 17909: `anaHasDay`
- 17910: `anaShiftOf`
- 17911: `anaModeHoursFirst`
- 17938: `anaFactorDef`
- 17940: `anaInv` — 小さな行列の逆行列（ガウス・ジョルダン）。p は十数個まで
- 17952: `anaDayTable` — 日ごとの表（y＝その日の体調、x＝各要因）。days を指定すると直近その日数だけ
- 17965: `anaModel` — リッジ回帰。戻り値 {n, effects:[{k,label,icon,how,unit,beta,se,t,level,eff,effSe,nObs,impact}], re…
- 18019: `anaBestModel`
- 18045: `anaThreshold` — 差がいちばんはっきりする値を探す。たくさんの値を試すぶん偶然の差が出やすいので、t を 1.25 で割って厳しめに判定する。
- 18061: `anaThresholdText`
- 18067: `anaEffectText` — 1行の説明（「1時間多く眠ると +0.8点」）
- 18072: `anaFoods` — 品目が多いほど偶然大きな差が出るので、両側4日以上ある品目だけ・差は日数に応じて小さめに見積もる（×n/(n+6)）。
- 18090: `anaFoodCard`
- 18120: `saveAnaChanges`
- 18121: `addAnaChange`
- 18126: `removeAnaChange`
- 18127: `anaChangeResult`
- 18145: `anaSummaryText` — AI に渡す「アプリで計算した分析結果」（AI には解釈と提案だけを頼み、傾向の読み取りはこちらの計算に揃える）
- 18180: `anaChangesCard`
- 18226: `anaNightModeMins` — 夜の時間帯（ds-1 の 18:00〜ds の 6:00）に重なったモードの分数
- 18231: `anaDayModeMins`
- 18233: `anaModesFrom`
- 18234: `anaWdAt`
- 18235: `anaCraveMax`
- 18266: `anaRecentDays`
- 18268: `anaDrivers` — 手前の原因：結果を「〇〇」にして同じ仕組み（リッジ回帰・信頼度）で調べる
- 18275: `anaChangePoint` — 変わり目：直近180日の〇〇の推移で、前後の平均の差がいちばんはっきりする日を探す（前後14日以上・t を2で割って厳しめに）
- 18306: `anaDriverValText`
- 18314: `anaFit` — 汎用の当てはめ（結果 y を列 X で説明）。列は標準化してリッジ（λ=1）。戻り値は列ごとの係数（元の単位あたり）と標準誤差
- 18331: `anaMediators` — 途中の変化（経路）の候補：その日の気分・飲酒欲求・体調状態（その日の記録のうち、その状態が付いた割合）
- 18347: `anaMediation` — a＝〇〇が途中の変化に与える影響、b＝途中の変化が体調に与える影響（〇〇もそろえる）、間接効果＝a×b（Sobel の標準誤差で信頼度）
- 18371: `anaByBlock` — 効く時間帯：時間帯ごとの体調（補正済み）を結果にして同じ要因で当てはめ、〇〇の効果を比べる
- 18383: `anaWhy` — なぜ？の中身を1回分まとめて計算（行を開いたときだけ・キャッシュ）
- 18392: `anaAskWhyAI` — 🤖 一般的な仕組み（AI）：記録で確かめたことはアプリが出し、AI には「一般に知られている仕組み」だけを書いてもらう
- 18407: `anaWhyBox` — 行を開いたときの「なぜ？」の表示
- 18474: `anaFactorDetail` — 行をタップすると、その要因のグループ別の平均（詳しい内容）が開く。
- 18488: `anaRankingCard`
- 18556: `renderAnalysis`
- 18894: `aiTagChip`
- 18895: `renderAIAnalysisCard`
- 18947: `buildAnalysisContext` — 総合分析の入力コンテキスト（データ部分）を組み立てる（初回分析・対話で共有）
- 18972: `buildModeContext` — AIに渡す「生活モード（時間の使い方）」の要約。1日平均・構成比・目標達成・日別内訳。
- 18996: `runAI`
- 19032: `aiAnalysisChatSend` — 総合分析の対話（データを踏まえた自由な質問応答）

### AIに質問（単体チャット）：アプリ内データを幅広く参照して事実ベースで答える（19046行〜）

- 19056: `qaNorm` — ④ 質問に期間（先月・9月・先週の土曜…）があれば、その期間の1日ごとの記録を詳しく渡す（qaRange）。
- 19059: `qaDsOf`
- 19063: `evRemindOf` — 時刻の無いもの（終日の予定・TODO・目標・時刻なしの定期ルーティン）は今までどおり時刻：remind={t:"HH:MM", note?}
- 19067: `fmtRemindBefore`
- 19069: `remindNorm` — 形をそろえる：relative＝「◯分前」の形（時刻だけの古い印は、予定の開始時刻 startMin との差にする）／そうでなければ時刻の形
- 19078: `remindBox` — o.defT()＝時刻の形で印を付けたときに入れる時刻・o.key＝どの欄か（data-remindkey）
- 19122: `ctRemindStarts` — 1つでもあれば「予定の時間／◯分前」で選べる。全部同じ時刻ならその時刻を返す（違えば null＝日によって変わる）
- 19129: `ctRemindRelative`
- 19130: `ctRemindStart`
- 19132: `remindStored` — 保存する形（メモが空なら note を持たない）。印なしは undefined（項目ごと消える）。relative＝◯分前の形で持つ
- 19134: `evRemindLabel`
- 19136: `qaEvText`
- 19140: `qaRecordDays`
- 19148: `qaRecords`
- 19187: `qaKeywords` — それが無いときだけ、ひらがなのかたまりを助詞で区切って使う
- 19200: `qaSearch`
- 19219: `qaRange` — 質問の期間：今日・昨日・今週・先週・今月・先月・今年・去年・M月・M月D日・M/D・N日前・N週間前・Nヶ月前
- 19243: `qaHitLine`
- 19245: `qaHitsBox` — 根拠の一覧（回答の下）：タップでその日へ。予定はその日の予定、ほかは日記
- 19265: `qaDateLine`
- 19295: `buildQAContext`
- 19321: `aiQAChatSend`
- 19343: `renderAIHub` — ✨は蓄積データからの総括、💬は個別の疑問。順に並べると「まず全体、次に深掘り」で読める。
- 19349: `renderAIQACard`
- 19362: `renderAIChat` — AIチャットUI（分析・スケジュール共用）

## エクスポート・インポート（全データ対応）（19390行〜）

- 19395: `downloadJSON` — iPhone の Safari は、押した直後に URL を消すと保存されないことがあるので、少し待ってから消す
- 19401: `exportData`
- 19405: `exportDataInner`
- 19413: `buildBackupPayload` — バックアップの中身（手動の書き出しと ☁️ConoHa 同期で共通）

## ☁️ ConoHa 同期（v15.69）：第1段階＝自動でサーバに預ける／第2段階＝別の端末（PCなど）で読み込む（19495行〜）

- 19502: `getSyncCfg`
- 19503: `setSyncCfg`
- 19504: `syncReady`
- 19505: `syncDefaultDevice`
- 19507: `syncMarkDirty`

### 双方向の同期（v15.70）：項目ごとの「最後に変えた時刻」を持ち、両方の端末で変えたときは新しいほうを残して混ぜる（19514行〜）

- 19519: `syncUnits` — 時刻は端末ごとに _syncstamps（{ユニット:変えた時刻}）。消したユニットも消した時刻を残す（消したことも新しいほうが勝つ）。
- 19538: `syncElKey` — 一覧の1件を見分ける鍵：uid → t（記録した時刻）→ 中身そのもの（食べたものの名前など）
- 19540: `syncElTime` — 一覧の並び：時刻のあるものは時刻順（翌日のものは後ろ）、ないものは入れた順
- 19545: `syncBuild` — ユニットから中身を組み立て直す（syncUnits の逆）
- 19564: `getSyncStamps`
- 19568: `saveSyncStamps`
- 19576: `syncStampNow` — 前に見たときと比べて、変わった・消えたユニットに今の時刻を付ける（はじめては基準を覚えるだけ）
- 19586: `syncStampSoon`
- 19588: `syncDupSig` — 重複を見分けるしるし：種類・名前と時刻（時刻のない記録は重複を見ない）
- 19596: `syncArchKey` — 年ごとに ConoHa に置いている年の記録のユニットか（logs / dailies / todos / modeLog の日付から）
- 19597: `syncMerge`
- 19620: `_hex`
- 19622: `syncDeriveKeys` — 合言葉 → 暗号の鍵（端末の中だけ）とサーバに見せる値。どの端末でも同じ合言葉なら同じ値になる
- 19628: `syncAesKey`
- 19630: `syncStreamBytes`
- 19632: `syncEncode` — 形式："HS1"＋圧縮(1)/なし(0)＋IV(12)＋暗号文
- 19639: `syncDecode`
- 19646: `syncFetch`
- 19651: `syncErrMsg`
- 19653: `syncUpload` — 今のデータを送る。force＝別の端末の新しいデータがあっても、この端末の内容で上書きする（前の版はサーバに残る）
- 19680: `syncMeta`
- 19682: `syncDownload` — サーバのデータ（id があればその版）を取ってきて、中身を返す
- 19690: `syncMergeFromServer`
- 19707: `syncApply` — asChange＝この端末の変更として扱う（過去の版に戻したとき：戻した所に今の時刻を付けて、次に送ると他の端末でも勝つ）
- 19725: `syncPullInteractive`
- 19739: `syncPutArchive` — 年ごとに書き出した記録（アーカイブ）を ConoHa にも預ける（版とは別の、消えない場所。暗号化は同じ）
- 19749: `syncListArchives`
- 19750: `syncGetArchive`
- 19756: `syncViewRemote` — ConoHa の過去の版・年ごとの記録を「見るだけ」で開く
- 19762: `syncMergeArchiveInteractive`
- 19770: `fmtSyncTime`
- 19772: `syncAutoTick` — 毎分：変更があってから2分たったら送る（失敗が続くときは5分あける）
- 19781: `syncCheckRemote` — 開いたとき・画面に戻ったとき：サーバの方が新しければ読み込む（この端末に送っていない変更があれば聞く）
- 19797: `syncPeriodicCheck`

## 📨 Claude からの提案（限定書き込み・v15.78）：Muse が propose.php に置いた暗号化され…（19814行〜）

- 19822: `propUrl`
- 19823: `propFetch`
- 19827: `propLoad`
- 19828: `propSave`
- 19829: `getPropCache`
- 19830: `getPropDone`
- 19831: `markPropDone`
- 19833: `propPeriodKeyOk` — 期間キーがアプリの形か（pkParse で読めて、中身も正しい）
- 19844: `_propStr`
- 19845: `_propInt`
- 19847: `propCheckOp` — 1つの op を確かめて、受け付ける項目だけにした形を返す（だめなら {err}）。dup＝もうあるので反映しない
- 19897: `propShopDup` — 買物リストに同じ文面の、まだ買っていない項目があるか
- 19899: `propValidate` — 提案全体を確かめる → {ok, ops:[{op,dup}], reason, err}
- 19912: `propRefresh` — サーバの保留中の一覧を見て、新しい提案を取ってくる（同期のついで）
- 19936: `propItems` — 表示用：今のデータで確かめ直した提案の一覧（反映待ち）と、読めない・形が違うもの
- 19942: `propPickedColor` — 🎨 提案の予定に自分で選んだ色（提案ID→操作の番号→色。端末の中だけ・決めたら消す）（v15.94）
- 19943: `propDecide`
- 19985: `propDeleteBad`
- 19992: `propOpText` — 提案の1つの操作を読みやすく
- 20002: `proposalsCard` — ホームの「📨 Claude からの提案」カード（反映待ちがあるときだけ）
- 20043: `renderSyncPanel` — ⚙設定のカード
- 20162: `importData`
- 20185: `backupSummary`
- 20198: `applyBackupPayload` — バックアップの中身を今のデータに反映する（手動の読込と ☁️ConoHa から読み込むで共通。今のデータは上書き）

### バックアップの閲覧（読み取り専用・現在のデータは上書きしない）（20280行〜）

- 20282: `viewBackupFile`
- 20292: `viewBackupPayload` — バックアップの中身を「見るだけ」で開く（今のデータは保存も上書きもしない）。ファイルからと ☁️ConoHa から（過去の版・年ごとの記録）で共通
- 20347: `exitBackupView`
- 20356: `renderAddNapModal`
- 20405: `renderAddAwakeModal`
- 20447: `recentMedNames` — 過去に記録した薬名（よく使う候補）
- 20454: `renderAddMedModal`
- 20504: `renderTemptationModal` — 🚪 外に飲みに行きたくなったら押す「踏みとどまりボタン」
- 20638: `renderAddEjacModal`
- 20700: `renderEditSessionModal`
- 20751: `renderCustomTodoModal`
- 21049: `renderEditCheckTimeModal`

### 🕒 モードの時間を直すモーダル（21082行〜）

### 🕒 モードの時間を挿入するモーダル（21085行〜）

- 21087: `openModeInsert` — 記録し忘れた時間を後から埋めたり、長いモードの途中に別のモードを差し込む。
- 21100: `renderModeCheckModal` — 🩺 モードの記録の点検：見つかった問題をひとつずつ、どう直すか選ぶ
- 21171: `renderModeInsertModal`
- 21259: `openModeTimeEdit`
- 21268: `renderModeTimeModal`
- 21398: `renderEditTimerModal`

## 起動（21449行〜）

- 21538: `updateNowLine` — 現在時刻ラインだけを再描画なしで自動更新（30秒ごと）
