# CODEMAP-INDEX — health.html の関数・区切りの一覧（自動生成）

> **手で直さない。** `node tools/codemap-index.js` で作り直す（v15.113 時点・トップレベルの関数 1204 個）。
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
- 163: `getArchivedYears` — 🗄 アプリから消した（書き出した）年の一覧（v15.113）：日記から「その年を見る」を出すため。端末ごと（_archivedyears）＋ConoHa に預けた年
- 165: `rememberArchivedYear`
- 169: `refreshArchCloudYears`
- 172: `openArchivedYear` — その年を開く：ConoHa に預けてあればそこから、無ければ書き出したファイルを選んでもらう
- 184: `archivedYearsRow` — 日記の上に出す「🗄 書き出した年」の行
- 194: `deleteArchivedYear` — ② 保存できたのを確かめてから消す
- 208: `isArchiveFile` — 書き出したファイル（kind:"archive"）を読み込む：その年の分を今のデータに足す。同じ日・同じ時間がすでにあれば今のデータを残す
- 209: `mergeArchive`
- 225: `renderStorageAlertModal`

### AIプロキシ設定（★キー変更はここ1箇所。公開配信のためキーは露出前提。（295行〜）

- 299: `aiHeaders`

### 取り消し（Undo）機構（301行〜）

- 353: `UNDO_FIELDS` — 戻す（元に戻す／最近の保存）で復元する state フィールド。
- 359: `snapshotData`
- 364: `persistAll`
- 371: `saveGoals`

### 🕘 保存の履歴（直前10件・設定画面から1つずつ戻せる）（372行〜）

- 379: `getSaveHist`
- 381: `recordSave` — key が同じ保存が短時間に続いたときは1件にまとめる（連打・微修正で履歴が埋まらないように）
- 398: `touchSnapBaseline`
- 409: `restoreSave` — 押すたびに1つずつさかのぼれる。
- 426: `dailySaveLabel`
- 431: `todoSaveLabel`
- 436: `pushUndo`
- 440: `doUndo`
- 453: `showUndoBar`
- 465: `hideUndoBar`
- 514: `getTodoItems` — 既定の項目（TODO_ITEMS）は「まだ一度も保存していないとき」だけ使う。自分の一覧が常に優先で、全部消しても初期の項目は戻さない
- 517: `saveTodoItems`
- 531: `cloneRoutines`
- 534: `migrateRoutines` — 既存の割り当ては変更せず、他グループに未割り当ての項目だけを新グループへ入れる。
- 546: `migrateRoutineModes` — 未設定の項目は、その項目が属するまとめの既定モードから引き継ぐ（従来の表示と同じになる）。
- 559: `saveRoutines`
- 561: `migrateToothbrush` — 既存ユーザーに「朝歯磨き（着替えの後）」「夜歯磨き（日記の後）」を一度だけ補完する移行。

### シフトパターン（勤務の週間繰り返し）（584行〜）

- 597: `saveShiftColors`
- 599: `getEjacColor` — 射精記録の表示色（変更可能）
- 600: `setEjacColor`
- 602: `getSleepColor` — 睡眠・飲酒の実績表示色（変更可能）
- 603: `setSleepColor`
- 604: `getAlcColor`
- 605: `setAlcColor`
- 607: `mondayStr` — 直近の月曜日(YYYY-MM-DD)
- 612: `defaultShiftPattern` — 既定パターン：2週交代（1週目=平日1直、2週目=平日2直、土日休み）
- 623: `saveShiftPattern`
- 627: `setShiftPatternConfirm` — （OK＝この日の変更を残す／キャンセル＝新しいパターンに合わせる＝その日の変更（時間を含む）を外す。名前・場所・メモは残す）
- 644: `getRecordStart` — （その日に直接入れた予定・実績・記録はそのまま）。state.recordStart="YYYY-MM-DD"｜null（_recordstart）
- 645: `setRecordStart`
- 646: `beforeRecordStart`
- 647: `getPatternShift`
- 662: `getPlanShiftKey` — planShift は "s1"/"s2"/"off" または カスタム時刻オブジェクト {startH,startM,endH,endM}
- 670: `basePlanShiftKey` — カスタム時刻を無視した「本来のシフト種別」（保存済みkey→plain上書き→パターンの順）
- 677: `getPlanShiftBlock` — 予定(左)に描くシフトブロック（キー or カスタム時刻に対応）。休み/なしは null
- 694: `shiftBlockSpan` — 勤務の絶対時間（その日の0時からの分）。「終了は翌日」か、終了が開始以前なら翌日まで（v15.89）
- 696: `currentShiftKey` — 週カレンダー等の表示用（＝予定シフト）
- 698: `setDayShift` — その日の予定シフトを上書き。key=null でパターンに戻す（※実績のworkStartには触れない）
- 705: `changeDayShift` — （OK＝時間はそのままでシフトの種類だけ変える／キャンセル＝新しいシフトの決まった時間。休みにするときは聞かずに時間を外す）

### パターン予定（睡眠など・毎週の計画ブロック。予定＝左列に表示）（715行〜）

- 716: `defaultPlanPatterns`
- 719: `savePlanPatterns`
- 765: `fe`

## ユーティリティ（769行〜）

- 771: `todayStr`
- 775: `scoreColor`
- 777: `textOn` — 背景色に対して読みやすい文字色（明るい背景→濃色 / 暗い背景→白）を返す
- 779: `mixHex` — 2色を重み t（=aの割合 0〜1）で混ぜて #rrggbb を返す
- 787: `outlineDarkText`
- 820: `tintSurfaces`
- 835: `scoreLabel`
- 837: `pressureLevel`
- 844: `wEmoji`
- 850: `wLabel`
- 884: `fetchWeatherAPI` — Open-Meteo 天気取得
- 906: `genForecast`

## アルコール計算（909行〜）

- 911: `pureAlcohol`
- 912: `resolveDT`
- 914: `calcBAC`
- 942: `bacWeightKg` — ユーザーの体重・性別を用いたBAC（未設定は 60kg・男性）
- 943: `bacSexV`
- 944: `userBAC`
- 945: `saveBacProfile`
- 946: `bacLevel`

## 状態管理（955行〜）

- 1041: `loadStorage`
- 1218: `migrateOldSchedule` — 旧「予定」タブ（v8.3）のデータを新モデルへ移行

### 保存の共通ヘルパー（失敗を検知してユーザーに通知）（1249行〜）

- 1254: `safeSet`
- 1278: `flushStorage`
- 1284: `saveStorage`
- 1292: `getDaily`
- 1295: `setDaily`
- 1302: `getLog`
- 1305: `setLog`

## HTML生成ヘルパー（1317行〜）

- 1319: `h`
- 1340: `div`
- 1341: `btn`
- 1342: `span`
- 1343: `txt`
- 1345: `clockField` — 時刻入力（時計タイプ <input type=time>）。h:m を表示し、変更時 onSet(H,M) を呼ぶ。
- 1354: `workEndAbsH` — 実際の勤務の退勤（その日の0時からの時間・h）。「退勤は翌日」か、退勤が出勤以前なら翌日（＋24h）（v15.91）
- 1355: `workTimeField`

## BACグラフ（Canvas）（1364行〜）

- 1367: `bacGraphCard` — 📊 血中アルコール推移のカード（アルコールタブと🍶飲みモードで共通）。opts.noCfg＝体重・性別の設定を出さない
- 1460: `renderBACChart`

## 画面描画（1624行〜）

- 1630: `innerScrollViewKey` — 箱は「content からの位置（子の番号の並び）」で見分ける。別の画面に移ったときは戻さない（一番上から）
- 1631: `keepInnerScroll`
- 1648: `followActiveDay` — 自分で別の日を開いているときは動かさない
- 1655: `render`
- 1811: `updateHeaderDynamic`

### ヘッダー（1847行〜）

- 1849: `headerModeStrip` — ヘッダーの「今のモード」帯（日付の上に常時表示）。タップでそのモードの画面、🔀で切替画面。
- 1884: `renderHeader`
- 1996: `prevDate`
- 2003: `nextDate`

### ウィジェットの表示項目（ユーザーが表示/非表示を選べる）（2011行〜）

- 2037: `getWidgetSections`
- 2038: `wSecOn`
- 2039: `saveWidgetSections`
- 2041: `widgetOrder` — 表示順（保存済みの順＋未登録の新項目は末尾）
- 2048: `saveWidgetOrder`
- 2049: `moveWidgetSection`
- 2050: `widgetSectionLabel`

## 就寝リズム（就寝ドリフト対策）（2052行〜）

- 2055: `getSleepGoal`
- 2056: `saveSleepGoal`
- 2057: `sleepTol`
- 2058: `cdLeadMin`
- 2059: `windLeadCommon`
- 2061: `windLeadForShift` — v15.107：直ごとの寝支度リード（sleepGoal.windLeadByShift={s1,s2,off,off2}・無い直は共通）
- 2062: `windLeadMin`
- 2064: `sleepGoalByShift` — 睡眠目標が直別か（byShift または 連動先の睡眠パターンがbyShift）
- 2066: `bedTimeForShiftKey` — 各直の就寝時刻 {H,M}（連動パターン→byShift設定→共通の順）
- 2071: `bedTimeCommon`
- 2073: `syncWindPattern` — 寝支度パターンの時刻を「就寝目標−リード」へ自動同期（直別なら各直で）
- 2087: `sleepNightDay` — 就寝の「夜」を所有する日：午前中（0〜11時）はまだ前夜の続きなので前日を指す
- 2088: `windTargetNightMin`
- 2089: `windCountdownMin`
- 2090: `toNightMin`
- 2091: `bedFloatToNightMin`
- 2092: `fmtHM`
- 2094: `sleepTargetForDate` — その日の就寝/起床目標（直別が有効ならその日のシフトで、無ければ共通）
- 2100: `bedTargetNightMin`
- 2102: `recentBedNights` — 直近days夜の実就寝（夜基準分＋その夜の目標とのズレdev）。昨夜(=昨日のbedTime)から過去へ
- 2104: `bedDrift` — ドリフト（目標より遅い方向のズレdevが増えている＝diffが正）
- 2110: `bedStreak` — 目標±許容内に寝た連続夜数（その夜の目標で判定）
- 2112: `bedCountdownMin` — 今夜の就寝までの分（負=超過）。今日のシフトの目標で
- 2113: `windDownAt`
- 2117: `startWindDown` — 新しく記録したときだけ true を返す。
- 2126: `saveWindDownTime` — 0〜11時の指定は「その夜の翌日」＝日付をまたいだ深夜として扱う。
- 2138: `openWindEdit` — 🛏 寝支度の時刻を編集するUIを開く（いまの記録値を初期値にする）
- 2142: `goToSleepSettings`
- 2144: `sleepRhythmSettingsCard` — 就寝リズムの設定カード（設定画面に配置）。目標の入力フォーム
- 2227: `sleepRhythmCard` — 就寝リズムカード（full=生活記録：推移まで／compact=ウィジェット）※設定は設定画面
- 2353: `backupDaysAgo` — 最終バックアップからの経過日数（未実施は null）

## 🌙 睡眠前モード（寝支度を始めると全画面で起動する専用画面）（2360行〜）

- 2365: `routineGroupItems` — 指定グループ（例 "night" / "morning"）に割り当てたルーティン項目を、ルーティンと同じ並び順で返す
- 2372: `itemModes` — 表示するモードは複数選べる（modes:[…]）。mode は先頭のモード（旧版との互換のため一緒に持つ）
- 2373: `setItemModes`
- 2374: `routineItemsForMode`
- 2380: `routineModeSections` — 未所属の項目は最後に「その他」としてまとめる。 -> [{key,title,color,items}]
- 2393: `windDownChecklistItems`
- 2395: `toggleTodoQuick` — 汎用の「完了/未完了」トグル（チェック式・タイマー式の両対応。睡眠前モード用の簡易版）
- 2413: `sleepModeTick` — 時計を1分ごとに更新（睡眠前モード起動中のみ）
- 2418: `exitSleepMode`
- 2420: `sleepModeEntryCard` — 睡眠前モードの入口カード（寝支度中〜就寝記録まで表示）
- 2433: `renderSleepMode`

## 🧭 セルフモード（気分・状態の切り替え支援）— 睡眠前モードの汎用版（2567行〜）

## 🕒 ライフモード（常に1つの生活モードに属し、時間を記録する）（2580行〜）

- 2611: `isCareMode` — ケアモード（時間は計測するが「いつもの生活」ではないモード）かどうか
- 2612: `getLifeModes`
- 2618: `migrateModeOrder`
- 2630: `migrateSeikatsuMode`
- 2658: `saveLifeModes`
- 2659: `lifeModeDef`
- 2661: `migrateLifeModes` — 既存の保存済みモード一覧に、新しい既定モード（朝/飲み/睡眠前など）を不足分だけ補完
- 2663: `getModeLog`
- 2667: `saveModeLog`
- 2668: `currentModeSession`
- 2669: `currentLifeModeKey`
- 2672: `dayCutoffH` — 就寝を記録し忘れた場合の安全弁として、フォールバック時刻（既定12:00＝正午）以降は当日にする。
- 2675: `activeDay` — 起床を記録しないままでも、dayCutoffH（既定12時）を過ぎたら当日にする
- 2682: `nightDayOf` — その時刻の「夜」の日（就寝・中途覚醒を持つ日）と「朝」の日（起床を持つ日）。正午より前は前の晩の続き
- 2683: `wakeDayOf`

### 🔊 Alexa連携（2684行〜）

### 名前付きトリガー（2694行〜）

- 2696: `getAlexaTriggers` — 「照明を落とす」のように名前を付けて1つ作っておき、モード・予定・就寝目標などから選ぶ。
- 2697: `getAlexaModes`
- 2698: `getAlexaSleep`
- 2699: `alexaTrigger`
- 2700: `alexaTriggerReady`
- 2701: `newAlexaTriggerId`
- 2702: `addAlexaTrigger`
- 2703: `setAlexaTrigger`
- 2704: `removeAlexaTrigger`
- 2710: `saveAlexa`
- 2715: `migrateAlexaHooks` — 旧い形（モードごとにURLを直接持っていた）を、名前付きトリガーへ移す
- 2731: `alexaRelayUrl`
- 2732: `alexaUsingRelay`
- 2734: `alexaCall` — 叩く。done({ok,msg,body,status,blind}) で結果を返す（そのまま叩くときは blind=true＝結果が分からない）
- 2757: `alexaFireMode` — モードに入ったとき。起動直後の自動復帰では鳴らさない（開くたびに鳴ってしまうため）
- 2767: `switchLifeMode`
- 2776: `noteWakeOnLeaveSleep` — 夜中に🏠生活などへ一時的に移っただけ（トイレ等）では起床にしない（そのあと睡眠へ戻ることがあるため）
- 2786: `recordSleepAwakening` — 夜中に目が覚めて落ち込み・さみしいモードを使った時間は、眠れていない時間だから。
- 2845: `awakeDayOf` — 中途覚醒は「その夜の日」（就寝と同じ日）に持つ（v15.34。以前は目が覚めた朝の日）
- 2848: `noteAwakeOnCareEnter` — 手で先に押してあればそちらを使う。睡眠へ戻ると上で締め、朝などへ出たら起床なので消す。
- 2862: `getModeGoals` — モード別の「1日の目標時間（分）」。0/未設定なら目標なし
- 2863: `saveModeGoals`
- 2866: `modeGoalOf` — 古い形（数値ひとつ＝これ以上）もそのまま読めるようにしておく。
- 2872: `modeGoalMin`
- 2873: `modeGoalMax`
- 2874: `setModeGoal`
- 2881: `modeGoalStatus` — 目標に対していまどうか。以上／以下のどちらを外しているかまで返す
- 2887: `modeGoalLabel`
- 2893: `nonCareModes` — 既定モードにできるのは「いつもの生活」側のモードだけ（ケアは除く）
- 2894: `getDefaultMode`
- 2898: `modeUsesTags`
- 2899: `getModeTags`
- 2904: `saveModeTags`
- 2905: `currentModeTag`
- 2908: `setCurrentModeTag` — そこまでの時間を前のタグのまま残すため、セッションをその場で区切って新しく始める。
- 2916: `modeTagTotalsForDay`
- 2922: `modeTagTotalsForRange`
- 2923: `setDefaultMode`
- 2924: `ensureActiveMode`
- 2926: `gohomeComplete` — 帰宅ルーティン（gohomeグループ）が全て完了しているか。項目が無ければ完了扱い
- 2927: `endLifeMode`

### 🕒 モードの時間を直す（2928行〜）

- 2935: `modeSessionBounds` — その境目を動かせる範囲と、一緒に動く隣のセッションを返す
- 2953: `setModeSessionTime` — 実際に動かす。範囲外なら理由を返して何も変えない

### 🛏 寝支度スタート ↔ 🌙睡眠前モードの開始 を同じ時刻に保つ（2961行〜）

- 2966: `nightDayOfTs` — その時刻が「どの夜のもの」か。正午より前は前日の夜（深夜＝その夜の続き）
- 2968: `sleepprepSessionForNight` — その夜の睡眠前モードのセッション（いちばん新しいもの）
- 2974: `syncWindDownFromMode` — モードの開始を直した → 寝支度スタートも同じ時刻にする
- 2984: `syncModeFromWindDown` — 前後のモードとぶつかって動かせなかったときは、その理由を返す（記録自体は残す）
- 3001: `insertModeSession` — 終わりが「いま」に届くときは、その挿入が進行中のモードになる。
- 3035: `mergeAdjacentModes` — 隣が同じモードになったらつなげ、1秒未満の切れ端は捨てる（無駄な切り替えを残さない）
- 3052: `deleteModeSession` — 消したのが進行中なら、前のモードが進行中に戻る。

### 🕒 モードの記録の点検（3065行〜）

- 3074: `modeFixDefault`
- 3076: `modeOverDays` — 1日の合計が24時間を超えている日
- 3085: `modeLogProblems`
- 3111: `applyModeLogFixes` — 選んだ直し方を当てる。choices={問題id:選択肢}（省略は既定）。返り値＝直した件数
- 3147: `zeroModeSessions` — 1分未満で終わっている記録（一覧で「0分」に見えるもの）をまとめて消す
- 3148: `cleanupZeroModes`
- 3167: `resolveModeTime` — 0時をまたぐモード（睡眠など）でも「前日にする」のような操作が要らない。
- 3180: `nextModeAfter` — このモードを終えたら次に入るモード（ボタンに行き先を出すために使う）
- 3190: `nextModeLabel`
- 3192: `prevNonCareSession` — 進行中セッションより前にいた「ケアでない」モード（ケアを終えたら元いた生活へ戻すために使う）
- 3198: `finishLifeMode` — モードを終了する。次モードが決まっていればそこへ自動で切り替える（決まっていなければ既定モードへ戻る）
- 3212: `isPeek` — 時間は記録されず、モードを終える/切り替える操作はプレビュー中は出さない。
- 3213: `closePeek`
- 3219: `peekDisabled`
- 3229: `careQuickRow` — ケアを終えると直前のモードへ自動で戻るので、押しても居場所は失われない。
- 3248: `peekBanner`
- 3262: `openLifeMode`

### 自動切替（勤務シフト起点。手動切替は次の境界まで優先）（3279行〜）

- 3280: `autoModeKey`
- 3287: `saveAutoState`
- 3289: `autoModeTick` — 実行：勤務境界をまたいだら自動でモードを切替。true を返したら再描画が必要

## 🔔 セルフスイッチ・ナッジ（今の状態に合わせて切り替えを提案）（3309行〜）

- 3312: `getWakeGoal`
- 3313: `saveWakeGoal`
- 3314: `wakeGoalMinsFor`
- 3315: `moodCheckMin`

### 🔔 通知（切り替え提案）の項目と設定（3316行〜）

- 3340: `nudgeDef`
- 3342: `fmtMinLabel` — 分 → 「90分」「3時間」「1時間30分」
- 3343: `getNudgeRules`
- 3348: `nudgeOn`
- 3350: `nudgeNum` — その項目の時間設定（分）。未設定なら既定値
- 3355: `setNudgeNum`
- 3362: `setNudgeOn`
- 3364: `sleepNudgeLead` — 就寝の提案を出し始める「目標の何分前から」。未設定なら就寝リズムのカウントダウンに合わせる
- 3366: `quietHours` — 端末通知を鳴らさない時間帯（バナーは出る）。from==to なら無効
- 3367: `inQuietHours`
- 3372: `notifyRepeatMin`
- 3373: `nudgeCfgPayload`
- 3374: `applyNudgeCfg`
- 3375: `saveNudgeCfg`
- 3377: `canNotify` — 端末通知（ローカル通知）。サーバなしのためアプリ起動中/バックグラウンド中のみベストエフォート
- 3378: `requestNotify`
- 3382: `fireNudgeNotification`
- 3391: `nudgeNotifyTick` — 「通知を出さない時間帯」の間は鳴らさない（アプリ内のバナーは今までどおり出る）
- 3403: `getNudgeState` — 当日・トリガー別の snooze/dismiss/answered 状態
- 3404: `saveNudges`
- 3405: `nudgeR`
- 3406: `nudgeActive`
- 3407: `snoozeNudge`
- 3408: `dismissNudge`
- 3411: `mealKeyFromTitle`
- 3417: `mealRoutineDone`
- 3419: `scheduledMealsForDay` — その日の予定から食事の予定時刻を集める（同じ食事は最も早い予定を採用）。{key,startMin,label}[]
- 3427: `currentMealDue` — 予定時刻を過ぎて未記録の食事があれば返す（予定時刻〜+2時間の間だけ提案）
- 3434: `evalNudges` — 全ルールを評価して最優先の1件を返す（なければ null）
- 3461: `afterMoodRecorded` — （絵文字5択だった頃と同じしきい値。1〜10 のうち 4以下＝落ち込み、10＝たかぶり）
- 3467: `nudgeBanner`
- 3498: `modeTotalsForDay`
- 3500: `modeTotalsForRange` — 複数日のモード別時間を合算（キー→ミリ秒）
- 3504: `modeSessionsForRange` — 合計は modeTotalsForRange と一致する。
- 3519: `modeSegmentsForDay` — その日(0〜24時)を、選択していたモードで切り出したセグメント。予定タブの色帯と日別集計で共用。
- 3530: `routineItemSec` — ルーティン項目の当日の計測秒（タイマー式：セッション/開始終了の合計。実行中は現在まで加算）
- 3533: `openRoutineTimeEdit` — モード画面からルーティンの記録時刻を直す（タスクタブと同じ画面を開く。vd はモード画面の日＝state.rtEditVd）
- 3544: `rtTimeChip` — 「7:30 ✏️」のような小さい時刻ボタン（押すと時刻を直す画面）
- 3546: `routineItemRow`
- 3614: `lifeTick`
- 3616: `renderModeSwitcher` — フルスクリーン：モード切替画面（生活モード＋ケアモード＋編集）
- 3663: `renderModeEditor`
- 3718: `notifyNumField` — ①全体のON/OFF ②端末通知 ③通知を出さない時間帯・再通知の間隔 ④項目ごとのON/OFFと時刻・分
- 3726: `nudgeRuleCard` — 1項目ぶんのカード（ON/OFF＋その項目の時間設定）
- 3779: `renderNotifyPanel`
- 3787: `renderNudgeConfig`
- 3843: `addWaterGlass` — 💧 水を1杯（0.2L）足す。モード画面のボタンはどれもこれを使う
- 3844: `addWaterL`
- 3846: `appendModeWater` — 💧 飲水量（v15.110）：どのモード画面にも同じ行を出す（保存先は日記の飲水量 daily.water と同じ）
- 3860: `openAddDrink` — 🍺 飲み物の追加画面を開く（アルコールタブと同じ）。nextDay＝翌日扱いで記録する（深夜0時すぎの基準日ずれ）
- 3865: `openFoodFor` — ・品目名の一覧（foods）に無くても、食事ごとの記録（foodLog）にある品目は選んだ状態にする
- 3872: `openFoodRecord`
- 3874: `foodMerge3` — 自分の変更（開いた時点 base → 画面の draft・sel）を、いまの記録 cur に重ねる。返す {log, foods}
- 3888: `foodRebase` — 記録画面を開いている間に同期などで記録が変わったら、画面の中身を最新に合わせ直す（自分の変更は残す）

### 🧘 瞑想タイマー（🛋休息モード）（3896行〜）

- 3904: `timerVibrate`
- 3905: `medChime`
- 3912: `medStart`
- 3920: `medStop`
- 3921: `medFinish`
- 3927: `medEnsureTick`
- 3936: `drinkRecordList` — 🍺 その日に飲んだものの一覧（種類・量・度数・時刻＋飲み終わり／削除）。🍶飲みモードと🍻外飲モードで同じものを使う。無ければ null
- 3953: `meditationTimerCard`
- 3974: `lifeActionBtn`
- 3976: `lifeRoutineChecklist` — 指定した項目リストを1枚のチェックリストカードとして描画（見出し・達成数・合計時間つき）
- 3991: `ctShowModes` — v15.108：「表示するモード」（ct.showModes）を選んだものは、そのモードに出す（選んでいなければ既定モード）
- 3992: `ctInMode`
- 3993: `customTodosForMode`
- 4014: `modeCustomTodoRow` — 定期ルーティンの1行（チェック式＝✓トグル／時間計測式＝▶開始・⏹停止）。予定タブにあったものと同じ操作。
- 4074: `appendModeRoutines` — そのモードに割り当てられたルーティンを、まとめごとのカードにして inner に追加する
- 4088: `appendModeCustomTodos` — 🔁 定期ルーティン（このモードに割り当てた分）をカードにして追加
- 4099: `modeTagPicker` — 🏷 モードのタグを選ぶカード（交流モードなど）。その場で追加・改名・削除もできる。
- 4137: `renderLifeScreen` — 背景のグラデーションは上が半透明なので、下に #0b1120 を敷いて後ろのアプリ画面が透けないようにする
- 4285: `getSelfChecksCfg`
- 4290: `saveSelfChecksCfg`
- 4292: `selfChecklistCard` — モードのチェックリスト（表示＋その場編集）。チェック状態は state.selfChecks に添字で保持（モード起動ごとにリセット）
- 4329: `getSelfModeLog`
- 4330: `saveSelfModeLog`
- 4332: `enterSelfMode` — resume=true（既に進行中のモードを開き直した）のときは、経過時間・チェック・待ちタイマー・メモ・気分を引き継ぐ
- 4345: `selfModeStartAt` — 開き直しやアプリ再起動でもリセットされないようモードセッションの開始時刻を使う。
- 4351: `exitSelfMode` — opts.keepMode＝モードの時間は終わらせない（このあと自分で次のモードを選ぶとき。選んだ時点で朝の時間が終わる）
- 4378: `leaveSelfScreen` — ヘッダーの現在モードバーからいつでも戻ってこられる。
- 4382: `selfModeTick`
- 4386: `breathingGuide`
- 4397: `selfCondHour` — 記録先は基準日(activeDay)の「現在の時刻」。
- 4401: `selfCondDay` — 「前日の同じ時刻」（＝24時間前）に入ってしまうため、ここでは必ず実際の日付を使う。

### 💓 脈拍（任意）：数字を入れるか、15秒のタイマーで測る（4402行〜）

- 4407: `pulsePhaseAt`
- 4408: `pulseStart`
- 4409: `pulseStop`
- 4410: `pulseEnsureTick`
- 4422: `pulseValid`
- 4424: `pulseField` — cur＝いまの値（回/分 or null）、onSet(v)＝値を入れる、key＝どの入力欄か、pal＝色
- 4477: `selfCondRecorded` — その時間に体調の記録があるか（体調記録タブで入れた分も含む）
- 4483: `selfCondBuf` — 入力中の下書き（日付＋時刻が変わったら既存の記録から作り直す）
- 4498: `appendModeCondition` — どのモード画面でも同じ体調記録カードを出す。その時間に記録があれば1行の記録済み表示にする。
- 4504: `selfCondDoneRow` — 記録済みの時間は入力欄を出さず、1行の記録済み表示（✏️で修正できる）
- 4524: `selfConditionCard`
- 4598: `selfActionBtn`
- 4600: `ejacRows` — 💧 射精の記録：一覧の取得と、記録/編集モーダルの起動・削除。生活記録とエロモードで共用。
- 4606: `openEjacModal` — 0時を過ぎていると今の時刻は基準日の「翌日」にあたるので ON にして渡す（飲み物の追加と同じ扱い）。
- 4615: `deleteEjac`
- 4624: `ejacSectionForMode` — 🔥エロモード内の「射精の記録」セクション（記録画面を開く／一覧／編集・削除）
- 4652: `renderSelfMode`
- 4821: `bigExitBtn` — opts.pick＝記録して終えたら、決まったモードへは移らず「モードを選ぶ」画面を開く（☀️朝モード）

### ウィジェット（今日の予定＋ルーティンをまとめて素早く確認・チェック）（4828行〜）

### 🌙 前日から続いている計測（v15.109）（4830行〜）

- 4833: `todoTimerOpen` — その日の分をまだ始めていない（除外もしていない）ときだけ、前日の「計測中」を引き継いで見せる。
- 4834: `todoTimerDay`
- 4842: `todoOpenStart`
- 4843: `stopTodoTimerOn`
- 4846: `ctTimerDay`
- 4854: `ctTimerRec` — 表示用の記録（前日から続いていれば前日の記録の写し＋_carryFrom）

### ⏱ 計測中のルーティン・定期ルーティン（v15.108）（4855行〜）

- 4857: `runningTimers` — 今日と前2日のうち、計測中のもの（ルーティンのタイマー式・定期ルーティンの時間計測式）。日をまたいで続いているものも拾う
- 4867: `stopRunningTimer`
- 4871: `runningTimersCard`
- 4887: `renderWidgetView`
- 5273: `exitWidget`

### 今日タブ（5275行〜）

- 5276: `renderToday`

### 🌙 中途覚醒を睡眠と同じ「時刻の欄＋今」で記録する（5288行〜）

- 5292: `newAwakeUid` — 同じ日の中で重ならない uid（同じミリ秒に自動と手入力が重なっても取り違えないように）
- 5293: `openAwake`
- 5294: `awakeSpanMins`
- 5295: `setAwakeStart`
- 5301: `setAwakeEnd`
- 5310: `awakeRange` — 夜の通し分（その朝の前日 0:00 起点。12時より前は朝の側）。中途覚醒の重なりを調べるのに使う
- 5311: `awakeFromRange`
- 5316: `mergeAwakeInto` — まとめた記録は先にあった方の uid を引き継ぎ、ケアから入った印（modeLabel）はどれかに付いていれば残す。

### 💤 昼寝も中途覚醒と同じ「時刻の欄＋今」（v15.105）：寝た時刻だけ入れると「記録中」（open:true・mins:0）、起きた時…（5327行〜）

- 5328: `openNap`
- 5329: `setNapStart`
- 5334: `setNapEnd`
- 5340: `cancelOpenNap`
- 5341: `cancelOpenAwake`
- 5342: `awakeTimeRow`
- 5363: `buildSleepSections` — 睡眠関係のセクション（睡眠・就寝リズム・中途覚醒・昼寝）。生活記録から【睡眠】サブタブへ分離

### 🛏 夜ごとの睡眠（分析→睡眠の履歴で使う）（5513行〜）

- 5518: `sleepLogNight`
- 5540: `sleepLogNights` — 直近n夜（今夜から過去へ）。今夜はまだ就寝前のことがあるので、記録があるときだけ含める
- 5546: `sleepLogSummary` — 平均などのまとめ（記録のある夜だけで計算）
- 5560: `sleepLogBand` — 1夜ぶんの帯（18:00〜翌12:00）。就寝→起床を塗り、中途覚醒は抜き、寝支度と就寝目標の印を出す
- 5586: `sleepNightJumpDS` — 行をタップしたときの行き先もその朝に合わせる。まだ朝が来ていない夜（今夜）は就寝日のまま。
- 5588: `sleepNightRow` — 夜ごとの1行（分析→睡眠の履歴）
- 5624: `sleepLogLegend`
- 5628: `goToSleepHistory`
- 5629: `renderSleepPanel`
- 5645: `renderDailyPanel`
- 5851: `renderSummaryCard`

### 目標タブ（5881行〜）

- 5883: `getGoalKey`
- 5902: `goalPeriodLabel`
- 5921: `saveGoalTree` — 目標ツリー（年間目標→下位目標へ掘り下げる階層構造）
- 5922: `gtNewId`
- 5924: `gtFind` — 再帰探索：id のノードと親配列を返す
- 5934: `gtCollectByPeriod`
- 5942: `dailyGoalStart` — 一日目標の複数日対応：dailyEnd があれば periodKey の日付〜dailyEnd の各日に表示。完了は日ごと(dailyDone)。
- 5943: `isRangeDaily`
- 5944: `gtDailyActive`
- 5945: `gtCollectDaily`
- 5948: `gtCollectPeriodlessActive` — 予定タブ・今日ヴィジェットに「今やるべき具体目標」として表示するため。{node, anc}（ancは連動元の期間目標）。
- 5959: `dailyGoalDone`
- 5960: `setDailyGoalDone`
- 5962: `setGoalDone` — 目標の達成状態を切替。達成時は達成時刻(doneAt)を記録し、予定の「実績」に達成マーカーとして表示できるようにする。
- 5966: `openGoalAsEvent` — fromGoal等の紐付けは一切しないため、予定を実績化しても目標は達成にならず、目標を達成しても予定は消化されない。
- 5984: `goalEvents` — 🎯 その目標から作った予定（単発＋繰り返し）。予定側の goalId で結びつく

### 🎯目標の期間 ↔ その目標から作った予定の日付 を連動させる（5993行〜）

- 5997: `daysBetweenDS`
- 5999: `shiftLinkedEvent` — 予定1件を delta 日ずらす（単発はscheduleの中で移動、繰り返しは開始日をずらす）
- 6017: `syncGoalFromEvent` — 日次＝その日に、週間〜年間＝その日を含む期間に。変えたときは新しい期間のラベルを返す
- 6036: `syncEventsFromGoal` — ② 目標の期間が変わった → その目標から作った予定も同じ日数だけずらす。動かした件数を返す
- 6052: `goalEventTimeLabel` — 予定1件の時間ラベル（終日／繰り返しも扱う）
- 6059: `goToGoalEvent` — その予定を予定タブで開く（日ビュー・その日付へ）
- 6064: `dailyRangeLabel`
- 6066: `goalScheduleTargetDate` — 目標を予定化する際の初期日付：期間目標はその期間内なら今日、未来の期間なら開始日
- 6077: `goalScheduleBtn` — 📅 予定に追加。すでにこの目標から予定を作ってあれば、ボタンではなく**その予定の日付**を出す（タップでその日へ）

### 🎯 目標の達成判定（アプリ内でここ1本に統一する）（6091行〜）

- 6100: `goalRule` — （やっていない日を「やった」ことにしないため）。
- 6109: `goalAchieved`
- 6120: `goalGauge` — 進捗ゲージ（直下の子で数える）。子が無ければ null
- 6132: `migrateGoalRules` — ルール自体は「自分で判定」に寄せる（勝手に未達成へ戻さない）。
- 6147: `goalIsRollup` — ゲージで表す目標か（子があり、かつ自分で判定するのでないもの）＝週次などの積み上げ型
- 6149: `goalRuleChooser` — 達成ルールの選択UI（下位目標を作るときと、目標の編集画面の両方で同じものを使う）
- 6166: `goalPeriodRange` — periodKey → 日付範囲 {start,end}
- 6177: `countLinkedRoutineDone` — 連結した習慣（ルーティン/定期ルーティン）の期間内の実施回数
- 6193: `linkedRoutineNames` — 連結習慣の名前一覧
- 6197: `buildGoalCoachContext` — AIコーチ用：目標ツリーを階層・期間・進捗・連結習慣つきで文字列化
- 6214: `gtCollectByPeriodCarry` — same-type の periodKey は同一プレフィックスなので文字列比較で前後判定できる。
- 6228: `pkParse` — periodKey（例 quarterly_2026-Q1）の解析・表示・生成
- 6237: `pkLabel`
- 6246: `pkShort`
- 6256: `pkDefault` — 期間タイプ選択時の既定 periodKey（親の年に合わせ、閲覧中の日付を基準に）
- 6270: `migrateGoalsToTree` — 旧・期間別の自由記入目標(state.goals)を目標ツリーへ一度だけ移行する
- 6289: `gtAddChild`
- 6295: `gtUpdate`
- 6296: `gtDelete`
- 6299: `goalSortDate` — 下位目標の並び替え用の日付キー（期間の開始日。期間なしは末尾）
- 6301: `sortedGoalChildren` — 子目標を日付順に並べる（同日は元の順序を維持＝安定ソート）
- 6302: `renderGoalTreeNode`
- 6360: `renderGoalTreeModal`
- 6599: `renderGoalTree`
- 6634: `renderGoals`
- 6743: `renderGoalPeriodModal` — 期間別カードのヘッダーをタップ → その期間の目標一覧（編集・追加）

### 目標履歴モーダル（6818行〜）

- 6819: `renderGoalHistory`

### 目標履歴編集モーダル（6892行〜）

- 6893: `renderGoalEditModal`
- 6956: `renderKondo`
- 7108: `renderCravingGraph` — 飲酒欲求（時間別）グラフ。閲覧のみ（入力は体調記録の各時間から）。アルコールタブに表示。
- 7135: `doFetchWeather`

### スコア記録モーダル（7188行〜）

- 7189: `openScoreModal`
- 7197: `renderScoreModal`

### 🍽 食べたものの一覧（自分で編集できる）（7274行〜）

- 7277: `defaultFoodCats` — 記録（daily.foods）は品目の「名前」の配列なので、一覧から消しても過去の記録はそのまま残る。
- 7279: `getFoodCats` — 既定の一覧は「まだ一度も保存していないとき」だけ使う。自分で変えた一覧が常に優先で、空にしても初期の内容は戻さない
- 7280: `saveFoodCats`
- 7281: `foodCatOf`
- 7282: `foodDaysWith`
- 7284: `addFoodItem` — 追加：空・同名（どのカテゴリでも）は受け付けない。戻り値はエラー文（""＝成功）
- 7291: `renameFoodItem` — 名前を変える。past=true なら過去の記録の名前も変える（同じ食べ物として続けて数えるため）
- 7308: `removeFoodItem`
- 7312: `setFoodEmoji`
- 7317: `moveFoodItem`
- 7321: `addFoodCat`
- 7326: `setFoodCat`
- 7327: `removeFoodCat`
- 7328: `moveFoodCat`

### 食材選択モーダル（7333行〜）

- 7334: `foodInput`
- 7340: `foodMiniBtn`
- 7346: `foodAddRow` — 編集モードの品目の追加欄

## 🍽 水分・栄養の「今の目安」（v15.44）（7359行〜）

- 7446: `foodRefKey`
- 7448: `foodNutriRefOf`
- 7460: `getFoodNutri`
- 7461: `saveFoodNutri`
- 7463: `foodNutriOf` — 1人前の値（自分で入れた値 → 最初からの目安 → 食品成分表の目安（名前で探す）→ なし＝未設定）
- 7464: `setFoodNutri`
- 7466: `nutriBody` — 体重（体組成の最新 → 飲酒の設定の体重 → 60kg）と基礎代謝
- 7469: `nutriTrainHours` — その日のトレーニングの時間（🏋️トレーニングモードの時間）
- 7471: `getNutriGoal` — 1日の目標を自分で決めた項目（state.nutriGoal＝{w,p,f,c,fib}。入れていない項目は体重からの自動）
- 7472: `saveNutriGoal`
- 7473: `setNutriGoal`
- 7474: `nutriAutoTargets`
- 7482: `nutriPctOf`
- 7483: `nutriTargets`
- 7495: `setNutriGoalPct`
- 7496: `setNutriGoalKcal`
- 7497: `setNutriGoalMode`
- 7500: `nutriIntake` — log を渡すと保存前の下書き（食べたものの記録画面）で数える
- 7513: `drinkCarbG`
- 7516: `nutriNowMin` — その日の「0時からの分」（0時を過ぎた夜は1440以上）
- 7518: `nutriDayFrame` — 起床・就寝目標（分）と食事の時刻
- 7528: `nutriPace` — 今の目安：水分（ml）と栄養（1日の何割か＋次の食事）
- 7538: `foodNotesOf` — 品目に付けたメモ（その日の foodLog の note。食事ごとに違えば「・」でつなぐ）と、メモつきの表示名（v15.106）
- 7539: `foodWithNote`
- 7540: `foodDraft`
- 7543: `newFoodLogUid`
- 7548: `foodMealTimes`
- 7551: `foodMealNearest`
- 7553: `foodMealOf`
- 7555: `foodMealT` — 記録に入れる t：区分の目安の時刻。ただし今日の記録で目安がまだ先なら今の時刻（食べたから記録する＝もう「とった」量に数える）
- 7557: `foodMealNextFree` — 同じ品目を別の食事でも食べた（2行目以降）ときの区分：いつもの区分がまだ使われていなければそれ、使われていれば次の食事から空いているもの
- 7560: `foodMealDefault` — 新しく選んだ品目の区分：🍺飲みモードの上から開いたら晩酌、ほかは今の時刻にいちばん近い食事（基準日が今日でなければ夕食）
- 7563: `foodDraftAdd` — meal を渡せばその区分で（渡さなければ foodMealDefault）
- 7564: `fmtFoodT`
- 7566: `foodNutriEditor` — 品目の栄養（1人前あたり）を直す欄
- 7584: `nutriRow` — 水分・栄養の1行（とった量／今の目安・バー・1日の量）。ウィジェットと日記の💧飲水量で共通
- 7601: `nutriCard`

### 🕰 しばらく食べていないもの（7658行〜）

- 7661: `foodLastEatenMap`
- 7662: `foodStaleList`
- 7668: `foodDaysAgoLabel`
- 7670: `foodNutriFolded` — 食べたものの「今の栄養」（たんぱく質・脂質・炭水化物・食物繊維。ウィジェットと同じ1行ずつ）。log＝保存前の下書き
- 7671: `foodNutriNow`
- 7684: `foodStaleLine` — モード画面の1行：しばらく食べていないもの（上位5品）。タップで食べたものの記録を開く
- 7692: `scaleFoodUnit` — 1人前の単位を量に合わせて（例：「1パック(45g)」×1.5 →「1.5パック(68g)」・「1/2個(70g)」×2 →「1個(140g)」・「100g」×1.5 →「150…
- 7703: `foodCatFoldSet` — 食べたものの記録：分類ごとの畳み（畳んだ分類をこの端末に覚える）
- 7704: `foodCatFolded`
- 7705: `setFoodCatFolded`
- 7706: `renderFoodModal`
- 7877: `saveFoods`

## 予定タブ（日・週・月・やること・買物）（7890行〜）

- 7897: `getDefaultColor`
- 7898: `setDefaultColor`
- 7901: `colorNameOf`
- 7904: `getColorLabels` — 色に付ける意味（例：食事・運動）。{ "#hex(小文字)": "ラベル" }
- 7905: `setColorLabel`
- 7906: `colorPickerRow`
- 7923: `saveSchedule`
- 7926: `saveRepeatEvents`
- 7929: `saveTasks`
- 7934: `parseDS` — 日付ユーティリティ
- 7935: `fmtDS`
- 7936: `addDays`
- 7938: `mdLabel` — 共通の整形ヘルパー（各所でインライン定義していた重複を集約）
- 7939: `hhmm`
- 7942: `getNightAwakeMins` — ds の朝までの夜（＝前日の夜）の中途覚醒の合計分。中途覚醒は夜の日（前日）に持つ

### 🛌 眠りの質（主観・1〜5）とひとことメモ（7943行〜）

- 7947: `sleepQualOf`
- 7948: `sleepQualDef`
- 7949: `sleepQualColor`
- 7951: `setSleepQual` — 同じ評価をもう一度押したら取り消し（押し間違いをその場で消せるように）
- 7952: `sleepNoteOf`
- 7953: `setSleepNote`
- 7955: `dreamOf` — 💭 夢。起きた直後ほど覚えているので、睡眠モードの画面からも書けるようにする（保存先は質と同じ朝の日付）
- 7956: `setDream`
- 7959: `sleepNoteField` — 🛌 眠りの質の「ひとことメモ」（日記→睡眠と睡眠モードの画面で同じものを使う）
- 7967: `dreamField`
- 7976: `sleepQualPicker` — 評価を選ぶボタンの並び（睡眠タブでも睡眠の履歴でも同じものを使う）。sm=小さい版
- 7992: `getNightSleepHours` — その日の朝に起きた睡眠(＝前日の就寝→当日の起床)の時間数（中途覚醒を差し引いた実睡眠）。未記録は null
- 7999: `migrateFoods` — 旧食材「ヨーグルト・乳酸菌飲料」を「乳酸菌飲料」に置き換え
- 8010: `migrateSleepModel` — 旧睡眠(sleepStart=就寝/sleepEnd=起床、同日)を新モデル(bedTime=当夜就寝/wakeTime=当朝起床)へ移行
- 8028: `repeatMatches` — 繰り返し予定が指定日にマッチするか
- 8055: `daySpanInclusive` — 2つの日付（YYYY-MM-DD）間の日数（含む両端）：同日=1
- 8056: `getEventsForDate`
- 8080: `repeatLabel` — 繰り返しタイプのラベル
- 8093: `itemAbsSpan` — 日跨ぎ対応：予定/実績の絶対分スパン（endNextDay または 終了<開始 で翌日へ延長）
- 8102: `crossOwnerSeg` — 所有日(vd)に表示する部分：[start, min(1440,end)]
- 8104: `crossTailSeg` — 翌日にまたがった尾部：[max(0,start-1440), end-1440]（開始が翌日の実績は翌日側で正しい開始時刻に）
- 8108: `goalActualsForDate` — 通常目標は node.doneAt、範囲一日目標は dailyDone[vd] のタイムスタンプを達成時刻に使う。
- 8126: `getRoutineOverride` — ルーティン実績ブロックの「その日だけの表示名・メモ」上書き（所有日DD＋グループキーで管理）
- 8127: `setRoutineOverride`
- 8128: `clearRoutineOverride`
- 8129: `routineOverrideTitle`
- 8131: `actualNoteOf` — 実績（睡眠・飲酒など、専用の編集を持たないブロック）へのメモ。日付＋キーで管理
- 8132: `setActualNote`
- 8133: `openActualMemo`
- 8134: `renderActualMemoModal`
- 8152: `getActualActivities`
- 8367: `openAddEvent` — 予定の新規追加（時刻タップからも利用）
- 8381: `openRoutineActualEdit` — ルーティン実績ブロックの「その日だけ」表示名・メモを編集
- 8389: `renderRoutineActualEditModal`
- 8426: `openActualEdit` — 実績（予定外の突発的な行動を含む）の追加・編集
- 8449: `renderActualModal`
- 8538: `getPlannedExtras` — 左（予定）列に出すパターン由来のブロック（シフト計画＋パターン予定）
- 8603: `dayOccupancy` — 予定追加モーダルで「その日の予定・空き時間」を確認するために使う。excludeUidの予定は除外（編集中の自分自身）。
- 8629: `effectivePattern` — 「この日以降で時間を変更」（過去はそのまま）: p.reschedules の中で from<=ds の最新セグメントを適用
- 8645: `patternTimesFor` — どの日に掛かっていたかを調べるために使う）
- 8676: `patternCoversDay` — 予定の描画とまったく同じ計算をして、0時をまたぐぶんだけを「前日分」として扱えるようにする。
- 8686: `openPatternEdit` — パターン予定ブロックのタップ → 編集モーダル
- 8692: `timeField` — 自由入力の時刻フィールド（HH:MM）
- 8700: `renderPatternEditModal`
- 8904: `renderPlanCustomTodoModal` — 予定に出ている定期ルーティンをタップ → この日のみ削除など
- 9118: `padBody` — 汎用サブタブハブ（サブバー＋本文）
- 9119: `renderSubHub`

### 日記ハブ（生活記録・体調記録・アルコール）（9137行〜）

## トレーニング：体組成記録（写真から自動入力・推移）＋ ルーティン連動（9139行〜）

- 9148: `getBodyComps`
- 9149: `saveBodyComps`
- 9150: `bodyCompsSorted`
- 9151: `latestBodyComp`
- 9152: `prevBodyComp`
- 9153: `upsertBodyComp`
- 9154: `removeBodyComp`
- 9156: `parseJSONLoose` — ゆるくJSONを取り出す
- 9157: `bcNum`
- 9159: `fileToDownscaledBase64` — 画像を縮小してbase64（data:接頭辞なし）に
- 9161: `extractBodyCompFromPhoto` — 写真から体組成をAIで読み取り→確認フォームへ
- 9175: `openBodyCompForm`
- 9176: `renderBodyCompModal`

### ルーティンのトレーニング（timer/multi）連動（9201行〜）

- 9202: `trainingRec`
- 9203: `trainingSessions`
- 9204: `trainingMinutes`
- 9205: `gymVisited`
- 9206: `gymCountThisWeek`
- 9207: `gymCountThisMonth`
- 9209: `bcTrendChart` — 体組成の推移ミニ折れ線（metric）

### ワークアウト（種目/マシン・重量・回数・セット）。日次に保存（9226行〜）

- 9227: `workoutsOn`
- 9228: `setWorkouts`
- 9229: `addWorkout`
- 9231: `allWorkouts` — 全履歴（日付つき・新しい順）
- 9233: `workoutNames` — 種目名の一覧（最近使った順）
- 9235: `lastWorkout` — その種目の直近記録（今日vd以外の最新、無ければ全体の最新）
- 9237: `bestWorkout` — 最高の負荷：重量がいちばん重い回（同じ重量なら回数×セットが多い回）
- 9239: `woTotalReps` — 回数×セット（セットが無ければ1セット）
- 9241: `bestVolumeWorkout` — 最高の回数：回数×セットがいちばん多い回（同じなら重い回）

### 有酸素（ランニングマシン等：速度km/h・時間min・距離km）。日次に保存（9243行〜）

- 9245: `cardioOn`
- 9246: `setCardio`
- 9247: `addCardio`
- 9248: `allCardio`
- 9249: `cardioNames`

### タイマー式有酸素：区間(segment)ごとに速度を保持し、距離は速度×時間から自動計算（9250行〜）

- 9251: `cardioRunning`
- 9252: `cardioSegSeconds`
- 9253: `cardioSegDistanceKm`
- 9254: `fmtSecMS`
- 9256: `cardioLive` — 進行中セッションの現在値（最終区間は開始時刻から現在までを加算）
- 9265: `startCardio`
- 9267: `_cardioCloseLastSeg` — 進行中セッションの最終区間を閉じる（経過秒を確定）
- 9268: `cardioChangeSpeed`
- 9269: `stopCardio`

## 🌙 寝支度の時間のポップアップ（v15.104）：寝支度の時刻（就寝目標 − 寝支度にかける分＝windTarget…（9271行〜）

- 9278: `getNightGateCfg`
- 9280: `saveNightGateCfg`
- 9281: `nightGateRec`
- 9282: `setNightGateRec`
- 9284: `nightGateDue` — いま出すか：寝支度の時刻を過ぎて（5時間以内）、まだ始めていない・寝ていない・例外にしていない・延長中でない
- 9292: `nightGateCheck`
- 9301: `nightGateShow`
- 9326: `renderNightGatePanel` — ⚙設定のカード
- 9352: `windDownAtFor`

## 🔒 体調ロック（v15.100）：体調が悪いとき（体調の点数が低い・睡眠が短い・ケアのモード中）は、（9354行〜）

- 9362: `getLockCfg`
- 9364: `saveLockCfg`
- 9365: `getLockLog`
- 9366: `addLockLog`
- 9367: `lockUnlockedUntil`
- 9369: `lockReasons` — いまロックがかかる理由（無ければ空）
- 9378: `lockActive`
- 9380: `lockGate` — 止めて考える画面（#root の外に出すので、どの画面の上でも出る）。opts={kind,label,proceed,hold?}
- 9406: `lockStatus` — いまの状態：off（設定でOFF）／clear（条件なし）／locked（停止中）／unlocked（理由を書いて解除中）。key は変わったかどうかを見るため
- 9411: `lockStatusPopup` — ヘッダーの「🔒 停止中」を押したとき：何が止まっているか・理由・解除の取り消し・設定へ
- 9430: `shopHoldLeft`
- 9432: `renderLockPanel` — ⚙設定のカード

## 🧘 ヨガ・ストレッチ（動画で運動・v15.98）：YouTube の動画を流しながら、その時間を記録する。（9458行〜）

- 9463: `stretchOn`
- 9464: `setStretch`
- 9465: `ytIdFromUrl`
- 9467: `getYtFavs`
- 9468: `saveYtFavs`
- 9469: `ytFavTouch`
- 9472: `stretchSeconds` — 区間の合計（秒）。開いている区間は「いま」まで
- 9474: `stretchRunning` — 計測中の記録（前日から続いていることもある）
- 9475: `stretchUpd`
- 9476: `stretchSegOpen`
- 9477: `stretchSegClose`
- 9478: `stretchIsOn`
- 9480: `startStretch` — 始める（videoId なし＝動画なしで、すぐ計測を始める）
- 9489: `finishStretch` — 終えて記録する（1分未満は残さない）

### プレイヤー（#root の外）（9497行〜）

- 9499: `ytLoadApi`
- 9504: `ytDockEl`
- 9507: `ytDockPad`
- 9511: `ytDockClose`
- 9513: `ytDockOpen`
- 9548: `cardioTickFn`
- 9549: `lastCardio`
- 9550: `bestCardioDist`

### 🏋️ トレーニング履歴（分析タブ）（9551行〜）

- 9553: `trainDay` — 1日ぶんのトレーニングを1つにまとめる。ボリューム＝重量×回数×セットの合計
- 9565: `trainDays` — 直近n日のうち、記録のある日だけ（新しい順）
- 9566: `trainHistSummary`
- 9573: `workoutsByName` — 期間内の種目別まとめ（回数の多い順）。items は新しい順
- 9588: `woLabel` — 1回ぶんの表示（40kg × 10回 × 3セット）
- 9590: `caLabel` — 有酸素1本ぶんの表示
- 9597: `renderTrainingPanel`
- 9892: `renderDiaryHub`

### タスクハブ（TODO・目標・やること・買物）（9909行〜）

- 9910: `renderTaskHub`

### 設定タブ：ルーティン設定パネル（9921行〜）

- 9922: `routineTypeOf`
- 9923: `renderRoutinePanel`

### 設定ハブ（ルーティン設定・出力・読込）（10035行〜）

- 10036: `renderShiftPanel`
- 10097: `renderPlanPatternPanel`

### 表示（文字サイズ）（10311行〜）

- 10313: `getFontScale` — インラインpx指定が多いため、アプリ全体を一律ズームして拡大する方式。
- 10314: `applyFontScale`
- 10315: `setFontScale`
- 10317: `renderColorLegendPanel` — 🎨 色の意味（凡例）：各色に「食事」などの意味を付ける。カラーピッカーに表示される。
- 10341: `renderDisplayPanel`

### 機能一覧（目次）（10356行〜）

- 10401: `renderFeatureIndexPanel`
- 10429: `renderModeSettingsPanel`
- 10455: `goToNotifySettings` — 設定画面の「🔔 通知」を開く

### 設定画面：各項目をたためるようにする（10456行〜）

- 10459: `getSettingsOpen` — 見出しをタップで開閉できるようにし、閉じているときは中身を外す。開閉状態は保存する。
- 10466: `saveSettingsOpen`
- 10467: `isSettingOpen`
- 10468: `openSetting`
- 10470: `renderRecordStartPanel` — 📅 記録の開始日の設定カード（v15.112）
- 10484: `collapsibleSetting`
- 10500: `alexaShareLinkWarn` — よくある貼り間違い：Alexaアプリの「共有リンク」はルーティンを起動しない（QRコードのページが出るだけ）
- 10507: `alexaStatusHint` — 宛先が返した番号から、次に見るところの見当をつける
- 10516: `alexaShareLinkBody`
- 10522: `alexaTestResultBox` — テストの結果。返事が長いので消えるトーストではなく、画面に残して全部読めるようにする
- 10559: `copyText` — 文字列をコピー（クリップボードが使えないときは選択してもらう）

### ⏰ 時刻で鳴らす（サーバに予約を預ける）（10567行〜）

- 10571: `alexaRefOf`
- 10574: `alexaPlanItem`

### 🔇 特定の日・特定の回だけ鳴らさない（10581行〜）

- 10584: `getAlexaMute` — 日ごとに止めた日は、モードに入ったときの呼び出しも止める。過ぎた日付は保存のときに捨てる。
- 10585: `pruneAlexaMute`
- 10586: `alexaDayMuted`
- 10587: `alexaItemMuted`
- 10588: `setAlexaDayMute`
- 10589: `setAlexaItemMute`
- 10591: `alexaReservations` — サーバに預けるのは、止めていないものだけ
- 10593: `alexaReservationsAll` — これから ALEXA_PLAN_DAYS 日ぶんの「鳴らす予定」を作る（古い順・止めたものも含む）
- 10628: `alexaPlanHash`
- 10630: `alexaSyncPlan` — サーバへ預ける。中身が前と同じなら送らない
- 10655: `alexaServerStatus` — 🩺 サーバーの状態（預かっている予約・最後に時報が動いた時刻・最近の記録）。URL や認証は返ってこない
- 10670: `alexaSrvOutdated`
- 10675: `alexaFmtMin`
- 10677: `alexaRecentInterval` — 最近の時報の間隔（直近3回の差の真ん中）。サーバーの interval は直近12回の真ん中なので、cron を直してもしばらく古い間隔のまま
- 10682: `alexaCronHealth`
- 10697: `alexaSrvBox`
- 10743: `alexaMuteSection` — 🔇 日ごと・1件ずつ止める画面（⏰ 時刻で鳴らす の中）
- 10795: `alexaMaybeSyncPlan` — 起動後と1分ごとの見回りから呼ぶ（変わっていなければ何も送らない）
- 10797: `alexaRefPicker` — トリガーを選ぶ小さな部品（予定・就寝・定期ルーティンで共用）。値は {t,lead} か null
- 10818: `renderAlexaPanel` — 🔊 Alexa連携の設定。トリガーを作り、モード・予定・就寝目標などから選ぶ
- 11007: `renderSaveHistoryPanel` — 🕘 最近の保存（直前10件）。いちばん新しいものから1つずつ戻せる。
- 11037: `renderSettingsHub`

### 予定・タスクの横断検索（11095行〜）

- 11098: `collectSearchItems` — パターン／目標／TODO）を示して、その設定画面へ直接ジャンプできる。
- 11164: `renderScheduleSearch`
- 11216: `renderScheduleHub`
- 11243: `routineSetAllDone` — パターン予定に連動したルーティン（セット/単体）が完了しているか（グレーアウト判定用）
- 11251: `normLinkName` — 絵文字・記号・空白は無視して、文字と数字だけで完全一致を見る。
- 11252: `autoLinkRoutine`

### パターン予定の「この日は非表示」↔ 連動ルーティンの「除外」を揃える（11260行〜）

- 11263: `patternLinkedItemIds` — 対応づけは連動ルーティン（明示・自動どちらでも）。起床・就寝・シフト連動は対象外。
- 11270: `patternsLinkedToItem`
- 11272: `patternRoutineDay` — 連動ルーティンが記録される日（planBlockDone と同じ決め方）。非表示中でも求められるようにする
- 11282: `syncPatternHideToRoutines` — パターンを非表示／戻したら、連動ルーティンの除外も合わせる
- 11295: `syncRoutineExcludeToPatterns` — まとめ連動は「全部の項目が除外されたら非表示」（1つでも戻れば表示に戻る）。
- 11311: `patternLinkDone`

### ✓ 実績に出さずに「やった」印だけ付ける（11321行〜）

- 11325: `planDoneKey` — 通常の予定＝uid、パターン予定＝所有日(ovDate)に patternUid を記録する。
- 11331: `planDoneDay`
- 11332: `isPlanMarkedDone`
- 11336: `setPlanMarkedDone`
- 11344: `eventReflected` — 通常の予定が実績に反映済みか（実績に fromEventUid=この予定 のレコードがあるか）
- 11350: `planBlockDone` — 定期ルーティン=所有日でチェック済み／シフト=勤務時間入力／パターン=連動ルーティン完了／通常の予定=実績に反映済み
- 11370: `planRefPassed` — endMin は表示上の終了（日跨ぎでクリップ済み）。終日は日付が変わるまで過ぎない扱い。

### 日スケジュール（予定 vs 実際・0〜24時）（11380行〜）

- 11381: `renderDaySchedule`
- 11870: `attachScheduleGestures` — 予定タブ「日」のジェスチャー：単一指の左右スワイプで前後日、2本指ピンチで1時間の高さ調整

### 週カレンダー（11918行〜）

- 11919: `renderWeekCalendar`

### 月カレンダー（12003行〜）

- 12004: `renderMonthCalendar`

### やることリスト（重要度×緊急度マトリクス）（12048行〜）

### ✅ TODO：「やること」と「やりたいこと」を分けて持つ（12049行〜）

- 12056: `todoKindOf`
- 12057: `todoKindDef`
- 12058: `todoListOf`
- 12060: `getTodoSecOpen` — 開閉状態（両方ともたためる。閉じても件数は見える）
- 12067: `saveTodoSecOpen`
- 12068: `toggleTodoSec`
- 12070: `todoDraft` — 追加欄の入力は「やること」「やりたいこと」で別々に持つ
- 12075: `renderTaskMatrix`
- 12082: `todoSectionCard`
- 12147: `todoItemBox` — TODO 1件ぶんの箱（やること・やりたいこと どちらも同じ中身）

### 買物リスト（食品／消耗品／欲しい物 でタグ分け・内容編集可）（12294行〜）

- 12296: `shopCatOf`
- 12297: `shopCatLabel`
- 12299: `renderTaskList` — opts.onlyCat＝選んでいる分類（上のタブ）のものだけ並べる（🛒買物モード）。タブには未購入の数を出す

### 予定追加・編集モーダル（12419行〜）

- 12420: `renderAddEventModal`
- 12833: `parseAIJson` — AI応答からJSONを頑健に取り出す（```フェンス除去＋最初の{…}を抽出）

### AIスケジュール提案（12840行〜）

### AI呼び出し共通（api.php・テキスト応答）（12841行〜）

- 12842: `callAIText`

### AI呼び出し（画像つき・api.phpへimage/base64を送る）（12856行〜）

- 12857: `callAIVision`
- 12872: `chatHistoryText` — 会話履歴を1つのテキストにまとめる
- 12876: `runAICoach` — AIコーチ：朝の一手 / 夜の振り返り（タップ時のみ生成・その日分をキャッシュ）
- 12910: `saveRewards`
- 12912: `customTodoDoneCount` — 定期ルーティンの累計達成回数（全日でチェックされた回数）
- 12914: `fmtDur` — 所要時間の表示（ミリ秒 → 「1時間5分」等）
- 12918: `ctTimerState` — 計測中＝startTime あり・endTime なし／中断中＝paused:true（startTime なし・segs あり）／完了＝checked（segs があれば du…
- 12919: `ctSegsMs`
- 12920: `ctElapsedMs`
- 12927: `startCustomTodoTimer`
- 12931: `pauseCustomTodoTimer`
- 12934: `stopCustomTodoTimer`
- 12940: `cancelCustomTodoTimer` — 計測をなかったことにする（中断中・計測中から）
- 12942: `ctTimerStatus` — 計測中・中断中の1行（経過・ここまで）。それ以外は null
- 12946: `ctTimerColor`

### ⏸ 中断の記録と編集（12947行〜）

- 12949: `ctRecSegs` — 中断＝区間と区間のあいだ（前の区間の終わり〜次の区間の始まり）。別に保存はせず、区間から出す。
- 12953: `ctPauses`
- 12957: `ctSegDraftOf` — 編集用の下書き。最初の開始が vd の翌日なら nd（翌日）を付ける
- 12959: `ctHm`
- 12960: `ctHmDiff`
- 12961: `ctSegSplit`
- 12964: `ctDraftTotals`
- 12968: `ctSaveSegDraft` — 下書きを保存する：時刻を順に並べ（前より早ければ翌日）、区間・中断・完了の状態を組み直す。エラーなら文を返す
- 12996: `ctSegListBox` — 計測と中断の並び（詳細画面の表示用）。中断が無ければ何も出さない

### ✏️ 計測中のまま開始時刻を直す（始め忘れ・押し遅れ）（13009行〜）

- 13012: `ctAdjustStart` — hm＝"HH:MM"。いまより後になる時刻は前日とみなす。エラーなら文を返す
- 13024: `openCtStartEdit`
- 13027: `ctStartChip` — 計測中の行に出す「HH:MM 開始 ✏️」。計測中でなければ null
- 13037: `appendModeOverlayModals` — モード画面（生活モード・セルフモード・睡眠前）の上に重ねるモーダル。定期ルーティンの行をタップしたときの詳細・編集と、開始時刻の修正
- 13048: `renderCtStartModal`
- 13078: `ctTimerControls` — ▶ 開始／⏸ 中断＋⏹ 終了／▶ 再開＋⏹ 終了 のボタン（定期ルーティンタブ・モード画面・ウィジェット・詳細で共用）
- 13095: `dayHasAlcohol` — その日にアルコールを摂取したか（翌日開始の飲酒は翌日側にカウント）
- 13101: `alcoholFreeStreak` — 休肝日の連続日数（今日から遡って、飲酒のない日が連続する数）。記録開始日より前は数えない。
- 13109: `anyAlcoholHistory` — 「昨日は飲まなかった」朝の振り返りカード（飲む人向け・午前〜昼に表示）
- 13110: `soberMorningCard`

### 🚱 休肝日の計画（家飲み・会社帰りの買物対策）（13136行〜）

- 13140: `getSoberCfg`
- 13141: `setSoberCfg`
- 13142: `saveSoberCfg`
- 13143: `soberPlanned`
- 13144: `setSoberPlanned`
- 13146: `soberRemindMin` — 声をかける時刻（その日の0時からの分）：勤務がある日は勤務の終わり（＝会社を出る時刻）、休みの日は設定の時刻
- 13151: `soberMsg`
- 13153: `soberWeekStats` — 今週（月〜日）の状況
- 13160: `soberMonthSaved` — 浮いたお金（今月：飲まなかった日×1日あたりの金額）
- 13164: `soberWeekCard`
- 13218: `soberBadge` — 休肝日◯日達成のバッジ（ヴィジェット・予定用）

### 未来投資（短期の衝動を我慢＝未来の自分への投資として記録。回数＋節約額を蓄積）（13223行〜）

- 13236: `getInvestActions`
- 13237: `saveInvestActions`

### 💰 モード画面の未来投資（13238行〜）

- 13240: `getModeInvestCats` — モードごとに「どの分類の行動を出すか」を選び、その画面から1タップで記録する（記録先は達成→未来投資と同じ）
- 13241: `saveModeInvestCats`
- 13242: `investCatList`
- 13243: `modeInvestCatsOf`
- 13244: `toggleModeInvestCat`
- 13246: `renameModeInvestCat` — 分類の名前を変えたら、モードの選択も新しい名前に付け替える（その名前の行動がもう残っていなければ）
- 13248: `appendModeInvest`
- 13280: `logInvest`
- 13283: `moveInvestLog` — 記録の日付/時刻を修正（別の日への移動にも対応）。oldT で対象を特定し、newDsへ移す。
- 13293: `investListOn`
- 13294: `investCountOn`
- 13295: `investCountRange`
- 13296: `investTotal`
- 13297: `investAmountOn`
- 13298: `investAmountRange`
- 13299: `investAmountTotal`
- 13301: `allInvestLogs` — これまでの未来投資すべて（新しい順）。各要素 {ds, t, label, cat, amount}
- 13308: `removeInvestLog` — 未来投資エントリを削除（日付＋タイムスタンプで特定・最初の一致を1件）

### 未来投資の「貯金」：累計投資額 − ご褒美で使った額（13313行〜）

- 13314: `getInvestSpends`
- 13315: `saveInvestSpends`
- 13316: `investSpentTotal`
- 13317: `investBalance`
- 13318: `addInvestSpend`
- 13320: `migrateResistsToInvest` — 旧「我慢(resists)」データを investments（🍺飲酒・¥0）へ一度だけ移行

### if-thenプラン（実行意図：「〜のとき→〜する」）（13333行〜）

- 13334: `getIfThenPlans`
- 13335: `saveIfThenPlans`
- 13336: `ifThenActiveNow`
- 13343: `ifThenCondLabel`
- 13350: `ifThenPlanCard` — if-thenプランの管理カード（動機づけ面談タブに設置）

### 飲みすぎ防止：飲酒の影響の可視化（13419行〜）

- 13421: `alcoholImpactStats` — 飲酒日の翌日 vs 休肝日の翌日の平均スコア・睡眠を集計
- 13436: `alcoholKcalRange` — 直近days日の「アルコール由来カロリー」（純アルコール7.1kcal/g）

### 純アルコール量(g)の集計＋上限設定（13437行〜）

- 13438: `pureAlcoholG`
- 13439: `pureAlcoholRangeG`
- 13441: `alcGaugeMiniCard` — 純アルコール量の簡易ゲージ（ウィジェット用・閲覧のみ）

### 次に飲みに行く予定（計画飲酒：次の飲酒日を先に決めて、それまでの目標にする）（13461行〜）

### 🩹 次にケアをする日（v15.83）：同じ仕組みを「種類」で分けて使う（drink＝飲みに行く／care＝ケア）（13462行〜）

- 13494: `npDayLabel` — 日付＋曜日（例：11/28(土)）。外飲み・ケア・温泉のカードで使う（v15.95）
- 13499: `npCycleDate` — 起点の種類 k の日付 ds から見た、種類 o のサイクル上の日（k→o が順に何個先か × 2週間）
- 13501: `npNextCycle` — 過ぎた日から6週間ずつ進めて、今日以降で最初の日
- 13503: `npSetDate` — 日付だけ入れ替える（別の機会なので予定との結びつきは切る。前の予定は残る）
- 13506: `npCycleAligned` — （6週間ずれた分は同じ並びとみなす。例：ケア11/20・温泉12/4・外飲み12/18 は、どのカードから見てもそろっている）
- 13508: `npAlignCycle`
- 13517: `npCycleRow` — カードの下に出すサイクルの行：3つの日付を日付順に並べ、そろっていなければ「そろえる」ボタン
- 13529: `npGet`
- 13530: `npSave`
- 13531: `getNextDrinkPlan`
- 13532: `saveNextDrinkPlan`
- 13533: `getNextCarePlan`
- 13534: `saveNextCarePlan`
- 13535: `getNextOnsenPlan`
- 13536: `saveNextOnsenPlan`

### 🍺🩹 予定 ↔ 予定タブ（13537行〜）

- 13540: `npEnsureId` — 時刻だけだと同じミリ秒に作り直した予定が前の予定と同じidになってしまうので、乱数を足す
- 13542: `npEvents` — この予定から作った予定（単発＋繰り返し）。予定側の ndId で結びつく
- 13551: `nextDrinkEvents`
- 13553: `npOpenAsEvent` — 「📅 予定に追加」：予定タブの追加画面を、その日・夜の時間で開く
- 13570: `openNextDrinkAsEvent`

### 🔗 すでに入れてある予定を、この予定に結びつける（13571行〜）

- 13573: `ndCandidateEvents` — 候補＝今日以降の単発の予定（繰り返しは1回ぶんを指せないので出さない）
- 13585: `npLinkEvent` — 結びつける：予定に ndId を付け、こちらの日付もその予定の日に合わせる
- 13593: `linkNextDrinkEvent`
- 13595: `unlinkNextDrinkEvent` — 結びつきだけ外す（予定そのものは消さない）
- 13600: `renderNdPickModal`
- 13626: `goToNextDrinkEvent` — その予定を予定タブで開く
- 13630: `syncNextDrinkFromEvent` — ① 予定を動かした → 結びついている飲み予定／ケアの日の日付も合わせる。変えたときは「どれを・何日に」を返す
- 13641: `nextDrinkCard` — ウィジェットでもアルコールタブでも同じものを出す（作った予定もそのまま見える）
- 13642: `nextCareCard`
- 13643: `nextOnsenCard`
- 13644: `nextPlanCard`

### 気持ち（外飲みの引き金）の記録と集計（13742行〜）

- 13744: `moodLabel`
- 13745: `logUrge`
- 13746: `urgeMoodCounts`
- 13748: `urgeTriggerCard` — 🔎 飲みに行きたくなる引き金カード（気持ちの集計）。データが無ければnull。アルコールタブに設置
- 13768: `alcLimitDay`
- 13769: `alcLimitWeek`
- 13770: `saveAlcLimit`

### クーリングオフ・タイマー（外飲みの衝動を◯分待つ）（13771行〜）

- 13772: `coolOffRemainMin`
- 13773: `startCoolOff`
- 13774: `clearCoolOff`
- 13776: `coolOffCard` — クーリングオフ状態カード（進行中／経過後）。飲酒タブ・ヴィジェットで使用

## 根本解決の習慣機能（誤魔化さず・我慢に頼らず、普段から習慣づける）（13799行〜）

- 13802: `getLifeVision` — ① なりたい自分／減酒する理由（常に見える動機づけ）
- 13808: `saveLifeVision`
- 13809: `hasLifeVision`
- 13825: `getNightRitual`
- 13829: `saveNightRitual`
- 13830: `ritualDoneOn`
- 13831: `toggleRitualStep`
- 13832: `ritualCompleteOn`
- 13833: `ritualDoneCountOn`
- 13834: `ritualStreak`
- 13837: `getConnectGoal`
- 13844: `getConnectTags`
- 13845: `saveConnectGoal`
- 13846: `isConnectInvest`
- 13849: `upcomingEvents` — 日をまたぐ予定は最初の1回だけ（継続表示ぶんは重複させない）
- 13861: `moveConnectPlanRef` — （予定側は編集してもuidを変えないので、日付だけ追いかければ結びつきは切れない）
- 13870: `dropConnectPlanRef` — 予定を消したとき、その予定を指している🫂つながる予定の参照も片付ける
- 13879: `resolveConnectPlan` — 保存済みつながり予定の参照 {ds,uid} から実際の予定を解決（削除済みならnull）。旧形式(text)はそのまま
- 13880: `connectPlanLabel`
- 13881: `connectCountOn`
- 13882: `connectCountRange`
- 13884: `allConnectLogs` — これまで記録した全つながり（新しい順）。各要素 {ds, t, label}
- 13890: `mondayOfDS`
- 13892: `connectCountThisWeek` — 今週（月曜起点）のつながり回数
- 13894: `connectWeeklyStreak` — つながり目標を「週◯回」達成した連続週数
- 13903: `weeklyReviewStats` — 週次ふりかえり用：直近7日の心の調子（メンタル）平均・引き金トップ・つながり回数

## 動機づけ面談（MI）ベースの機能（13912行〜）

- 13916: `getMotivation` — ① 動機のものさし（重要度・自信度ルーラー）— 日ごとに記録
- 13917: `setMotivation`
- 13919: `motivationTrend` — 直近days日で記録のある重要度・自信度の推移
- 13941: `getCTJournal`
- 13942: `saveCTJournal`
- 13943: `addCTEntry`

### カード：動機のものさし（重要度・自信度ルーラー）（13944行〜）

- 13945: `motivationRulerCard`

### カード：チェンジトーク・ジャーナル（14003行〜）

- 14004: `changeTalkJournalCard`
- 14051: `recentChangeTalk` — 飲みたくなった時に出す“自分の言葉”を数件返す（最近＋ランダム）

### ④ 心の天秤（両価性の整理：飲み続ける/減らす の 良い点・コスト）（14052行〜）

- 14053: `getDecisBalance`
- 14054: `saveDecisBalance`
- 14055: `decisBalanceCard`

### ⑤ 大切にしたい価値（価値と現状のズレ＝MIの中核）（14089行〜）

- 14091: `getMIValues`
- 14092: `saveMIValues`
- 14093: `valuesCard`

### ⑥ 変化の計画書（Change Plan：準備が整ったら1枚に）（14125行〜）

- 14126: `getChangePlan`
- 14127: `saveChangePlan`
- 14129: `changePlanDeclaration` — 変化の計画書から「わたしの宣言」文を生成（未記入ならnull）
- 14131: `declarationCard` — 「わたしの宣言」カード（今日ヴィジェット用）。宣言があれば表示、なければ書くよう促す
- 14159: `applySoberChangePlan`
- 14171: `restorePrevChangePlan`
- 14176: `changePlanCard`

### カード②：飲まない夜のルーティン（毎晩チェック。飲酒という夜の習慣を別の流れに置き換える）（14223行〜）

- 14224: `nightRitualCard`

### カード③：つながり習慣＋週次ふりかえり（孤独＝外飲みの根っこ、を人とのつながりで満たす）（14277行〜）

- 14279: `connectHabitCard` — opts.onOpen：「週次ふりかえりを開く」を押したときの移り方（モード画面から開くときは画面を閉じてから）／opts.peek：プレビュー中は記録のボタンを押せない
- 14514: `goalNodeDone` — 目標ノードが達成済みか（範囲一日目標は当日のdailyDoneで判定）
- 14520: `goalPeriodAchievedCount` — 例：daily → 今日の目標を全部達成した日数、weekly → 週間目標を全部達成した週数。
- 14529: `goalRewardOf` — 🎁 目標に付けたご褒美（trigger {type:'goal', id}）。目標の設定画面から付け外しする
- 14530: `setGoalReward`
- 14536: `removeGoalRewards`
- 14538: `gtSubtreeIds`
- 14541: `rewardStatus` — 旧データ（trigger無し・daysのみ）は連続日数として扱う。
- 14586: `buildScheduleContext` — スケジュール提案の入力コンテキスト（データ部分）を組み立てる
- 14619: `schedColorCtx` — 🎨 予定の色の意味（設定で名前を付けた色だけ）。AI が提案に色を付けるときに使う（v15.93）
- 14621: `schedNormColors` — 提案の色をそろえる：一覧にない色は外す。前の提案で自分で選んだ色は、同じ名前の予定に引き継ぐ
- 14627: `runAISchedule`
- 14642: `aiScheduleChatSend` — スケジュール提案の対話（要望を反映して提案を更新）

### TODOデータ管理（14659行〜）

- 14660: `getTodo`
- 14663: `setTodo`
- 14670: `toggleExclude`

### TODO並び順管理（14679行〜）

- 14680: `getOrderedTodoItems`
- 14690: `moveTodoItem`

### たまにやること（N日/N週/Nヶ月ごとのカスタムTODO）（14700行〜）

- 14701: `saveCustomTodos`
- 14706: `pastVerFor` — 各要素 {until:'YYYY-MM-DD', snap:{...変更前の全フィールド}}。ds<=until の最も内側(=until最小)を採用。
- 14715: `freezePastVersion` — 本日すでに凍結済みなら何もしない（過去は最初の変更前を保つ）。
- 14723: `customTodoCfgFor`

### ⏸ 定期ルーティンの休止（14746行〜）

- 14749: `ctPauseOn` — 期間で持つので、再開しても休止前の記録や間隔の数え方（開始日からの周期）は変わらない。
- 14750: `ctPausedNow`
- 14752: `applyCustomTodoPauses` — まとめて休止・再開（休止の選択→確定から）。保存とAlexaの予約の送り直しは1回だけ
- 14762: `customTodoDue`
- 14800: `dueCustomTodos`
- 14803: `moveCustomTodoDay` — 内容の上書き（時刻・名前・メモ）は引き継ぐ。完了状態は引き継がない（未実施で移動）。
- 14823: `customTodoOccurrence` — 完了/除外済みの過去回は繰り越さない（最新回のみ対象）。
- 14858: `dismissPastUnchecked` — **この完了で除外した日の一覧を返す**（完了を取り消したときに元へ戻すため）。
- 14874: `restorePastSkipped` — 完了を取り消したとき：その完了でまとめて除外した過去回を元に戻す（自分で「除外」した回は触らない）
- 14886: `ctFromDoneOk` — 曜日指定（毎週◯曜）と毎月◯日は日付そのものに意味があるので、カレンダー固定のまま。
- 14894: `reanchorCustomTodo` — 実施した日を新しい起点にする（reschedules に auto セグメントを積む）。直近12件だけ残す
- 14908: `unanchorCustomTodo` — 実施を取り消したら、その日を起点にしたぶんも取り消す（ひとつ前の起点に戻る）
- 14917: `completeCustomTodo` — 実施を記録する（すべての完了はここを通す）。fromDone の項目はこの日を新しい起点にする
- 14924: `completeCustomTodoCarry` — 繰り越しを実施した記録（今日ぶん）を作る。除外した過去回を skipped に残す
- 14929: `uncheckCustomTodo` — 完了の取り消し（チェック式・時間計測式の共通処理）。まとめて除外した過去回も戻す
- 14940: `customTodoTimeFor` — 曜日別の時間（さらに直で分けられる）があれば優先、なければ基本の timeH/timeM。
- 14972: `customTodoSpan` — tt(customTodoTimeForの戻り値)から [startMin, endMin] を得る。終了未設定は既定12分。
- 14981: `customTodoIntervalLabel`
- 15003: `nextCustomTodoDate`

### TODOタブ（15014行〜）

- 15017: `prevDay` — 日付を1日前に戻す
- 15025: `isTodoDone` — 指定アイテムが指定日に完了しているか
- 15041: `calcStreak` — 指定アイテムの連続達成日数（vdの日まで何日連続か）
- 15054: `renderTodo`

### たまにやること（N日/N週/Nヶ月ごと・曜日/シフト連動）タブ（15380行〜）

- 15381: `renderOccasional`

### アルコールタブ（15529行〜）

- 15531: `tastingDetailBox` — お酒の記録の中身（1日の一覧でも、まとめの一覧でも同じ見た目で出す）

### 🍶 お酒の記録の一覧（日をまたいで全部見返す）（15548行〜）

- 15550: `allTastingNotes` — 記録のある1杯だけを集める。{ds, drink, t}
- 15555: `tastingSearchText`
- 15559: `sortTastingNotes`
- 15567: `renderTastingLogCard`
- 15609: `tastingLogBody` — 一覧の中身だけを描き直す（検索を打つたびに画面全体を作り直さないため）
- 15651: `renderAlcohol`
- 15852: `getSoberTime`
- 15866: `removeDrink`
- 15876: `adjustDrinkWater` — 飲酒項目ごとの水分（1単位=100ml=0.1L）を増減し、飲水量(d.water)にも反映
- 15889: `recordEnd`
- 15890: `clearEnd`

### 追加・編集モーダル（15892行〜）

### 🍶 お酒の記録（テイスティングノート）（15893行〜）

- 15906: `tastingOf`
- 15907: `hasTasting`
- 15909: `roundHalf` — 星の値は0.5刻み（0.5〜5.0の10段階）。範囲外・半端な数はここでそろえる
- 15912: `cleanTasting` — 「お酒との近さ」はノンアル（度数0%）のときだけの項目なので、度数が入っていれば落とす。
- 15921: `starsLabel` — 文字で書くときは「★4.5」。0.5刻みなので星の数だけでは半分を表せないため数で添える
- 15922: `nearLabel`
- 15925: `starPicker` — 同じ値をもう一度押すと消す。onPick を渡さなければ表示だけ（読むだけの場所で使う）
- 15944: `renderAddDrinkModal`
- 16100: `renderEditEndModal`

### ログタブ（16119行〜）

### 分析ハブ（サブタブ：日次・週次／睡眠／トレーニング／総合分析／AI分析）（16120行〜）

- 16122: `dayRoutineStats` — その日のルーティン達成状況（除外を除いた実達成率）
- 16133: `heatColor`
- 16142: `overallDoneOnDay` — その日、除外を除く全ルーティンを達成したか
- 16149: `overallSkipDay` — その日のルーティンが全部「除外」だった日（連続には数えない・途切れさせもしない）（v15.108）

### ストリーク（連続達成）＋保護（月1回まで未達成を許容）（16150行〜）

- 16154: `computeStreakProtected` — あれば1回だけ許容して継続（保護日は日数に加算しない）。
- 16171: `currentOverallStreak` — 現在の連続達成（今日が未完了でも「まだ失敗ではない」ので昨日から数える）
- 16177: `bestOverallStreak` — 直近days日での最長連続（保護ルール込み・振り返り用）
- 16189: `maybeCelebrateStreak` — マイルストーン到達をお祝い（達成時に一度だけ）

### 達成ハブ（達成・未来投資）（16198行〜）

- 16199: `renderAchieveHub`

### if-thenプランニングハブ（実行意図：つまずく場面の先手を決めておく）（16209行〜）

- 16210: `renderIfThenHub`

### つながりハブ：つながり習慣＋週次ふりかえり（16219行〜）

- 16220: `renderConnectHub`

### 動機づけ面談（MI）ハブ：動機のものさし＋チェンジトーク・ジャーナル（16230行〜）

- 16231: `renderMotivationHub`

### 未来投資パネル（我慢／未来につながる行動を回数・金額で集計）（16247行〜）

- 16248: `renderInvestPanel`
- 16449: `investSpendCard` — 🎁 貯金を使う（ご褒美で使った額を残高から引く）カード。達成サブタブに設置
- 16490: `renderAchievement`

## 📈 履歴（分析タブ）：睡眠とトレーニングを過去にさかのぼって見る（16691行〜）

- 16694: `miniBars` — 小さな棒グラフ。arr=[{ds,v,t}] を古い順に。zero:true で0起点、false なら最小値の少し下を底にする
- 16717: `histPeriodRow` — 期間の切り替え（7日/30日…）
- 16729: `histStatCells` — まとめの数字を横並びに。cells=[[値,ラベル,色],…]
- 16737: `histChips` — 指標の切り替えチップ

### 🛏 睡眠履歴（16748行〜）

- 16750: `sleepHistBars`
- 16758: `renderSleepHistory`

### 🏋️ トレーニング履歴（16800行〜）

- 16802: `trainHistBars`
- 16809: `goToTrainingDay`
- 16810: `renderTrainHistory`
- 16907: `renderAnalysisHub`
- 16940: `modeStatPeriod` — 未来の日は含めない（1日あたり平均が薄まらないようにするため）。
- 16971: `periodRangeTabs` — 期間の切替タブ（1日／1週間／1ヶ月）と ‹ › のナビ。分析カードで共用する。
- 16978: `periodNavRow`
- 16993: `modeSessionListBox` — 期間の端で切れたセッションは（前から）／（先へ）を添えて、途中で切れていることが分かるようにする。
- 17022: `modeCheckBox` — 🩺 記録の点検：重なりが見つかったら知らせる（直し方は点検画面でひとつずつ選ぶ）。無ければ null
- 17039: `renderModeStatCard`
- 17161: `modeDayMetrics`
- 17172: `modeConditionInsights`
- 17196: `renderModeInsightCard`
- 17225: `renderModeDaySection` — 日別セクション：1日1行の24時間帯（いつどのモードだったか）。タップでその日の内訳を展開。
- 17276: `renderSelfLogCard` — 回数・合計/平均の所要時間・心の調子の before→after・直近のメモを表示する。
- 17332: `renderLog`

### 分析タブ（17435行〜）

### 週次レポート（17436行〜）

- 17438: `renderWeekly` — 週の推移（元・週次分析）。日次ログに統合したので、外枠の余白は持たせない。
- 17611: `renderScoreTrend` — 体調スコアの推移（時系列）カード。30日/12週/12ヶ月で平均スコアの変化を表示
- 17708: `anaBlockOf`
- 17710: `anaScoreModel`
- 17724: `anaDayScore`
- 17725: `anaLogAdj`
- 17727: `anaTCrit` — t分布の両側95%点（表を直線で補間）
- 17733: `anaDesc`
- 17741: `anaLevel`
- 17743: `anaCompare` — 2グループの平均の差（a−b）。ばらつきが0でも割れるよう、分散の下限を 0.25（標準偏差0.5点）に置く
- 17750: `anaLevelChip`
- 17754: `anaSigned`
- 17756: `anaVerdictRow` — 比べた結果の1行（「AはBより +0.8点」＋信頼度）
- 17766: `anaGroupRows` — グループごとの平均（棒）と95%の範囲（細い線）。3件未満の行は薄くして「少ない」と出す。
- 17783: `anaGroupCard`
- 17798: `anaPrevDs`
- 17799: `anaHasDay`
- 17800: `anaShiftOf`
- 17801: `anaModeHoursFirst`
- 17828: `anaFactorDef`
- 17830: `anaInv` — 小さな行列の逆行列（ガウス・ジョルダン）。p は十数個まで
- 17842: `anaDayTable` — 日ごとの表（y＝その日の体調、x＝各要因）。days を指定すると直近その日数だけ
- 17855: `anaModel` — リッジ回帰。戻り値 {n, effects:[{k,label,icon,how,unit,beta,se,t,level,eff,effSe,nObs,impact}], re…
- 17909: `anaBestModel`
- 17935: `anaThreshold` — 差がいちばんはっきりする値を探す。たくさんの値を試すぶん偶然の差が出やすいので、t を 1.25 で割って厳しめに判定する。
- 17951: `anaThresholdText`
- 17957: `anaEffectText` — 1行の説明（「1時間多く眠ると +0.8点」）
- 17962: `anaFoods` — 品目が多いほど偶然大きな差が出るので、両側4日以上ある品目だけ・差は日数に応じて小さめに見積もる（×n/(n+6)）。
- 17980: `anaFoodCard`
- 18010: `saveAnaChanges`
- 18011: `addAnaChange`
- 18016: `removeAnaChange`
- 18017: `anaChangeResult`
- 18035: `anaSummaryText` — AI に渡す「アプリで計算した分析結果」（AI には解釈と提案だけを頼み、傾向の読み取りはこちらの計算に揃える）
- 18070: `anaChangesCard`
- 18116: `anaNightModeMins` — 夜の時間帯（ds-1 の 18:00〜ds の 6:00）に重なったモードの分数
- 18121: `anaDayModeMins`
- 18123: `anaModesFrom`
- 18124: `anaWdAt`
- 18125: `anaCraveMax`
- 18156: `anaRecentDays`
- 18158: `anaDrivers` — 手前の原因：結果を「〇〇」にして同じ仕組み（リッジ回帰・信頼度）で調べる
- 18165: `anaChangePoint` — 変わり目：直近180日の〇〇の推移で、前後の平均の差がいちばんはっきりする日を探す（前後14日以上・t を2で割って厳しめに）
- 18196: `anaDriverValText`
- 18204: `anaFit` — 汎用の当てはめ（結果 y を列 X で説明）。列は標準化してリッジ（λ=1）。戻り値は列ごとの係数（元の単位あたり）と標準誤差
- 18221: `anaMediators` — 途中の変化（経路）の候補：その日の気分・飲酒欲求・体調状態（その日の記録のうち、その状態が付いた割合）
- 18237: `anaMediation` — a＝〇〇が途中の変化に与える影響、b＝途中の変化が体調に与える影響（〇〇もそろえる）、間接効果＝a×b（Sobel の標準誤差で信頼度）
- 18261: `anaByBlock` — 効く時間帯：時間帯ごとの体調（補正済み）を結果にして同じ要因で当てはめ、〇〇の効果を比べる
- 18273: `anaWhy` — なぜ？の中身を1回分まとめて計算（行を開いたときだけ・キャッシュ）
- 18282: `anaAskWhyAI` — 🤖 一般的な仕組み（AI）：記録で確かめたことはアプリが出し、AI には「一般に知られている仕組み」だけを書いてもらう
- 18297: `anaWhyBox` — 行を開いたときの「なぜ？」の表示
- 18364: `anaFactorDetail` — 行をタップすると、その要因のグループ別の平均（詳しい内容）が開く。
- 18378: `anaRankingCard`
- 18446: `renderAnalysis`
- 18784: `aiTagChip`
- 18785: `renderAIAnalysisCard`
- 18837: `buildAnalysisContext` — 総合分析の入力コンテキスト（データ部分）を組み立てる（初回分析・対話で共有）
- 18862: `buildModeContext` — AIに渡す「生活モード（時間の使い方）」の要約。1日平均・構成比・目標達成・日別内訳。
- 18886: `runAI`
- 18922: `aiAnalysisChatSend` — 総合分析の対話（データを踏まえた自由な質問応答）

### AIに質問（単体チャット）：アプリ内データを幅広く参照して事実ベースで答える（18936行〜）

- 18946: `qaNorm` — ④ 質問に期間（先月・9月・先週の土曜…）があれば、その期間の1日ごとの記録を詳しく渡す（qaRange）。
- 18949: `qaDsOf`
- 18953: `evRemindOf` — 時刻の無いもの（終日の予定・TODO・目標・時刻なしの定期ルーティン）は今までどおり時刻：remind={t:"HH:MM", note?}
- 18957: `fmtRemindBefore`
- 18959: `remindNorm` — 形をそろえる：relative＝「◯分前」の形（時刻だけの古い印は、予定の開始時刻 startMin との差にする）／そうでなければ時刻の形
- 18968: `remindBox` — o.defT()＝時刻の形で印を付けたときに入れる時刻・o.key＝どの欄か（data-remindkey）
- 19012: `ctRemindStarts` — 1つでもあれば「予定の時間／◯分前」で選べる。全部同じ時刻ならその時刻を返す（違えば null＝日によって変わる）
- 19019: `ctRemindRelative`
- 19020: `ctRemindStart`
- 19022: `remindStored` — 保存する形（メモが空なら note を持たない）。印なしは undefined（項目ごと消える）。relative＝◯分前の形で持つ
- 19024: `evRemindLabel`
- 19026: `qaEvText`
- 19030: `qaRecordDays`
- 19038: `qaRecords`
- 19077: `qaKeywords` — それが無いときだけ、ひらがなのかたまりを助詞で区切って使う
- 19090: `qaSearch`
- 19109: `qaRange` — 質問の期間：今日・昨日・今週・先週・今月・先月・今年・去年・M月・M月D日・M/D・N日前・N週間前・Nヶ月前
- 19133: `qaHitLine`
- 19135: `qaHitsBox` — 根拠の一覧（回答の下）：タップでその日へ。予定はその日の予定、ほかは日記
- 19155: `qaDateLine`
- 19185: `buildQAContext`
- 19211: `aiQAChatSend`
- 19233: `renderAIHub` — ✨は蓄積データからの総括、💬は個別の疑問。順に並べると「まず全体、次に深掘り」で読める。
- 19239: `renderAIQACard`
- 19252: `renderAIChat` — AIチャットUI（分析・スケジュール共用）

## エクスポート・インポート（全データ対応）（19280行〜）

- 19285: `downloadJSON` — iPhone の Safari は、押した直後に URL を消すと保存されないことがあるので、少し待ってから消す
- 19291: `exportData`
- 19295: `exportDataInner`
- 19303: `buildBackupPayload` — バックアップの中身（手動の書き出しと ☁️ConoHa 同期で共通）

## ☁️ ConoHa 同期（v15.69）：第1段階＝自動でサーバに預ける／第2段階＝別の端末（PCなど）で読み込む（19384行〜）

- 19391: `getSyncCfg`
- 19392: `setSyncCfg`
- 19393: `syncReady`
- 19394: `syncDefaultDevice`
- 19396: `syncMarkDirty`

### 双方向の同期（v15.70）：項目ごとの「最後に変えた時刻」を持ち、両方の端末で変えたときは新しいほうを残して混ぜる（19403行〜）

- 19408: `syncUnits` — 時刻は端末ごとに _syncstamps（{ユニット:変えた時刻}）。消したユニットも消した時刻を残す（消したことも新しいほうが勝つ）。
- 19427: `syncElKey` — 一覧の1件を見分ける鍵：uid → t（記録した時刻）→ 中身そのもの（食べたものの名前など）
- 19429: `syncElTime` — 一覧の並び：時刻のあるものは時刻順（翌日のものは後ろ）、ないものは入れた順
- 19434: `syncBuild` — ユニットから中身を組み立て直す（syncUnits の逆）
- 19453: `getSyncStamps`
- 19454: `saveSyncStamps`
- 19457: `syncStampNow` — 前に見たときと比べて、変わった・消えたユニットに今の時刻を付ける（はじめては基準を覚えるだけ）
- 19467: `syncStampSoon`
- 19469: `syncDupSig` — 重複を見分けるしるし：種類・名前と時刻（時刻のない記録は重複を見ない）
- 19476: `syncMerge` — 両方にあって違えば、新しく書き出したほうを残す。返す {p, stamps, fromL(この端末から採った数), fromS(サーバから採った数)}
- 19497: `_hex`
- 19499: `syncDeriveKeys` — 合言葉 → 暗号の鍵（端末の中だけ）とサーバに見せる値。どの端末でも同じ合言葉なら同じ値になる
- 19505: `syncAesKey`
- 19507: `syncStreamBytes`
- 19509: `syncEncode` — 形式："HS1"＋圧縮(1)/なし(0)＋IV(12)＋暗号文
- 19516: `syncDecode`
- 19523: `syncFetch`
- 19528: `syncErrMsg`
- 19530: `syncUpload` — 今のデータを送る。force＝別の端末の新しいデータがあっても、この端末の内容で上書きする（前の版はサーバに残る）
- 19557: `syncMeta`
- 19559: `syncDownload` — サーバのデータ（id があればその版）を取ってきて、中身を返す
- 19567: `syncMergeFromServer`
- 19584: `syncApply` — asChange＝この端末の変更として扱う（過去の版に戻したとき：戻した所に今の時刻を付けて、次に送ると他の端末でも勝つ）
- 19602: `syncPullInteractive`
- 19616: `syncPutArchive` — 年ごとに書き出した記録（アーカイブ）を ConoHa にも預ける（版とは別の、消えない場所。暗号化は同じ）
- 19626: `syncListArchives`
- 19627: `syncGetArchive`
- 19633: `syncViewRemote` — ConoHa の過去の版・年ごとの記録を「見るだけ」で開く
- 19639: `syncMergeArchiveInteractive`
- 19647: `fmtSyncTime`
- 19649: `syncAutoTick` — 毎分：変更があってから2分たったら送る（失敗が続くときは5分あける）
- 19658: `syncCheckRemote` — 開いたとき・画面に戻ったとき：サーバの方が新しければ読み込む（この端末に送っていない変更があれば聞く）
- 19674: `syncPeriodicCheck`

## 📨 Claude からの提案（限定書き込み・v15.78）：Muse が propose.php に置いた暗号化され…（19691行〜）

- 19699: `propUrl`
- 19700: `propFetch`
- 19704: `propLoad`
- 19705: `propSave`
- 19706: `getPropCache`
- 19707: `getPropDone`
- 19708: `markPropDone`
- 19710: `propPeriodKeyOk` — 期間キーがアプリの形か（pkParse で読めて、中身も正しい）
- 19721: `_propStr`
- 19722: `_propInt`
- 19724: `propCheckOp` — 1つの op を確かめて、受け付ける項目だけにした形を返す（だめなら {err}）。dup＝もうあるので反映しない
- 19774: `propShopDup` — 買物リストに同じ文面の、まだ買っていない項目があるか
- 19776: `propValidate` — 提案全体を確かめる → {ok, ops:[{op,dup}], reason, err}
- 19789: `propRefresh` — サーバの保留中の一覧を見て、新しい提案を取ってくる（同期のついで）
- 19813: `propItems` — 表示用：今のデータで確かめ直した提案の一覧（反映待ち）と、読めない・形が違うもの
- 19819: `propPickedColor` — 🎨 提案の予定に自分で選んだ色（提案ID→操作の番号→色。端末の中だけ・決めたら消す）（v15.94）
- 19820: `propDecide`
- 19862: `propDeleteBad`
- 19869: `propOpText` — 提案の1つの操作を読みやすく
- 19879: `proposalsCard` — ホームの「📨 Claude からの提案」カード（反映待ちがあるときだけ）
- 19920: `renderSyncPanel` — ⚙設定のカード
- 20039: `importData`
- 20062: `backupSummary`
- 20075: `applyBackupPayload` — バックアップの中身を今のデータに反映する（手動の読込と ☁️ConoHa から読み込むで共通。今のデータは上書き）

### バックアップの閲覧（読み取り専用・現在のデータは上書きしない）（20156行〜）

- 20158: `viewBackupFile`
- 20168: `viewBackupPayload` — バックアップの中身を「見るだけ」で開く（今のデータは保存も上書きもしない）。ファイルからと ☁️ConoHa から（過去の版・年ごとの記録）で共通
- 20224: `exitBackupView`
- 20233: `renderAddNapModal`
- 20282: `renderAddAwakeModal`
- 20324: `recentMedNames` — 過去に記録した薬名（よく使う候補）
- 20331: `renderAddMedModal`
- 20381: `renderTemptationModal` — 🚪 外に飲みに行きたくなったら押す「踏みとどまりボタン」
- 20515: `renderAddEjacModal`
- 20577: `renderEditSessionModal`
- 20628: `renderCustomTodoModal`
- 20926: `renderEditCheckTimeModal`

### 🕒 モードの時間を直すモーダル（20959行〜）

### 🕒 モードの時間を挿入するモーダル（20962行〜）

- 20964: `openModeInsert` — 記録し忘れた時間を後から埋めたり、長いモードの途中に別のモードを差し込む。
- 20977: `renderModeCheckModal` — 🩺 モードの記録の点検：見つかった問題をひとつずつ、どう直すか選ぶ
- 21048: `renderModeInsertModal`
- 21136: `openModeTimeEdit`
- 21145: `renderModeTimeModal`
- 21275: `renderEditTimerModal`

## 起動（21326行〜）

- 21415: `updateNowLine` — 現在時刻ラインだけを再描画なしで自動更新（30秒ごと）
