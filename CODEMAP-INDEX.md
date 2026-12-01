# CODEMAP-INDEX — health.html の関数・区切りの一覧（自動生成）

> **手で直さない。** `node tools/codemap-index.js` で作り直す（v15.106 時点・トップレベルの関数 1179 個）。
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
- 163: `deleteArchivedYear` — ② 保存できたのを確かめてから消す
- 176: `isArchiveFile` — 書き出したファイル（kind:"archive"）を読み込む：その年の分を今のデータに足す。同じ日・同じ時間がすでにあれば今のデータを残す
- 177: `mergeArchive`
- 193: `renderStorageAlertModal`

### AIプロキシ設定（★キー変更はここ1箇所。公開配信のためキーは露出前提。（263行〜）

- 267: `aiHeaders`

### 取り消し（Undo）機構（269行〜）

- 321: `UNDO_FIELDS` — 戻す（元に戻す／最近の保存）で復元する state フィールド。
- 327: `snapshotData`
- 332: `persistAll`
- 339: `saveGoals`

### 🕘 保存の履歴（直前10件・設定画面から1つずつ戻せる）（340行〜）

- 347: `getSaveHist`
- 349: `recordSave` — key が同じ保存が短時間に続いたときは1件にまとめる（連打・微修正で履歴が埋まらないように）
- 366: `touchSnapBaseline`
- 377: `restoreSave` — 押すたびに1つずつさかのぼれる。
- 394: `dailySaveLabel`
- 399: `todoSaveLabel`
- 404: `pushUndo`
- 408: `doUndo`
- 421: `showUndoBar`
- 433: `hideUndoBar`
- 482: `getTodoItems` — 既定の項目（TODO_ITEMS）は「まだ一度も保存していないとき」だけ使う。自分の一覧が常に優先で、全部消しても初期の項目は戻さない
- 485: `saveTodoItems`
- 499: `cloneRoutines`
- 502: `migrateRoutines` — 既存の割り当ては変更せず、他グループに未割り当ての項目だけを新グループへ入れる。
- 514: `migrateRoutineModes` — 未設定の項目は、その項目が属するまとめの既定モードから引き継ぐ（従来の表示と同じになる）。
- 527: `saveRoutines`
- 529: `migrateToothbrush` — 既存ユーザーに「朝歯磨き（着替えの後）」「夜歯磨き（日記の後）」を一度だけ補完する移行。

### シフトパターン（勤務の週間繰り返し）（552行〜）

- 565: `saveShiftColors`
- 567: `getEjacColor` — 射精記録の表示色（変更可能）
- 568: `setEjacColor`
- 570: `getSleepColor` — 睡眠・飲酒の実績表示色（変更可能）
- 571: `setSleepColor`
- 572: `getAlcColor`
- 573: `setAlcColor`
- 575: `mondayStr` — 直近の月曜日(YYYY-MM-DD)
- 580: `defaultShiftPattern` — 既定パターン：2週交代（1週目=平日1直、2週目=平日2直、土日休み）
- 591: `saveShiftPattern`
- 595: `setShiftPatternConfirm` — （OK＝この日の変更を残す／キャンセル＝新しいパターンに合わせる＝その日の変更（時間を含む）を外す。名前・場所・メモは残す）
- 610: `getPatternShift` — 指定日のパターン上のシフトキー（s1/s2/off）を返す。無効・範囲外はnull
- 624: `getPlanShiftKey` — planShift は "s1"/"s2"/"off" または カスタム時刻オブジェクト {startH,startM,endH,endM}
- 632: `basePlanShiftKey` — カスタム時刻を無視した「本来のシフト種別」（保存済みkey→plain上書き→パターンの順）
- 639: `getPlanShiftBlock` — 予定(左)に描くシフトブロック（キー or カスタム時刻に対応）。休み/なしは null
- 656: `shiftBlockSpan` — 勤務の絶対時間（その日の0時からの分）。「終了は翌日」か、終了が開始以前なら翌日まで（v15.89）
- 658: `currentShiftKey` — 週カレンダー等の表示用（＝予定シフト）
- 660: `setDayShift` — その日の予定シフトを上書き。key=null でパターンに戻す（※実績のworkStartには触れない）
- 667: `changeDayShift` — （OK＝時間はそのままでシフトの種類だけ変える／キャンセル＝新しいシフトの決まった時間。休みにするときは聞かずに時間を外す）

### パターン予定（睡眠など・毎週の計画ブロック。予定＝左列に表示）（677行〜）

- 678: `defaultPlanPatterns`
- 681: `savePlanPatterns`
- 727: `fe`

## ユーティリティ（731行〜）

- 733: `todayStr`
- 737: `scoreColor`
- 739: `textOn` — 背景色に対して読みやすい文字色（明るい背景→濃色 / 暗い背景→白）を返す
- 741: `mixHex` — 2色を重み t（=aの割合 0〜1）で混ぜて #rrggbb を返す
- 749: `outlineDarkText`
- 782: `tintSurfaces`
- 797: `scoreLabel`
- 799: `pressureLevel`
- 806: `wEmoji`
- 812: `wLabel`
- 846: `fetchWeatherAPI` — Open-Meteo 天気取得
- 868: `genForecast`

## アルコール計算（871行〜）

- 873: `pureAlcohol`
- 874: `resolveDT`
- 876: `calcBAC`
- 904: `bacWeightKg` — ユーザーの体重・性別を用いたBAC（未設定は 60kg・男性）
- 905: `bacSexV`
- 906: `userBAC`
- 907: `saveBacProfile`
- 908: `bacLevel`

## 状態管理（917行〜）

- 1003: `loadStorage`
- 1180: `migrateOldSchedule` — 旧「予定」タブ（v8.3）のデータを新モデルへ移行

### 保存の共通ヘルパー（失敗を検知してユーザーに通知）（1211行〜）

- 1216: `safeSet`
- 1240: `flushStorage`
- 1246: `saveStorage`
- 1254: `getDaily`
- 1257: `setDaily`
- 1264: `getLog`
- 1267: `setLog`

## HTML生成ヘルパー（1279行〜）

- 1281: `h`
- 1302: `div`
- 1303: `btn`
- 1304: `span`
- 1305: `txt`
- 1307: `clockField` — 時刻入力（時計タイプ <input type=time>）。h:m を表示し、変更時 onSet(H,M) を呼ぶ。
- 1316: `workEndAbsH` — 実際の勤務の退勤（その日の0時からの時間・h）。「退勤は翌日」か、退勤が出勤以前なら翌日（＋24h）（v15.91）
- 1317: `workTimeField`

## BACグラフ（Canvas）（1326行〜）

- 1329: `bacGraphCard` — 📊 血中アルコール推移のカード（アルコールタブと🍶飲みモードで共通）。opts.noCfg＝体重・性別の設定を出さない
- 1422: `renderBACChart`

## 画面描画（1586行〜）

- 1592: `innerScrollViewKey` — 箱は「content からの位置（子の番号の並び）」で見分ける。別の画面に移ったときは戻さない（一番上から）
- 1593: `keepInnerScroll`
- 1610: `followActiveDay` — 自分で別の日を開いているときは動かさない
- 1617: `render`
- 1773: `updateHeaderDynamic`

### ヘッダー（1809行〜）

- 1811: `headerModeStrip` — ヘッダーの「今のモード」帯（日付の上に常時表示）。タップでそのモードの画面、🔀で切替画面。
- 1846: `renderHeader`
- 1958: `prevDate`
- 1965: `nextDate`

### ウィジェットの表示項目（ユーザーが表示/非表示を選べる）（1973行〜）

- 1999: `getWidgetSections`
- 2000: `wSecOn`
- 2001: `saveWidgetSections`
- 2003: `widgetOrder` — 表示順（保存済みの順＋未登録の新項目は末尾）
- 2010: `saveWidgetOrder`
- 2011: `moveWidgetSection`
- 2012: `widgetSectionLabel`

## 就寝リズム（就寝ドリフト対策）（2014行〜）

- 2017: `getSleepGoal`
- 2018: `saveSleepGoal`
- 2019: `sleepTol`
- 2020: `cdLeadMin`
- 2021: `windLeadMin`
- 2023: `sleepGoalByShift` — 睡眠目標が直別か（byShift または 連動先の睡眠パターンがbyShift）
- 2025: `bedTimeForShiftKey` — 各直の就寝時刻 {H,M}（連動パターン→byShift設定→共通の順）
- 2030: `bedTimeCommon`
- 2032: `syncWindPattern` — 寝支度パターンの時刻を「就寝目標−リード」へ自動同期（直別なら各直で）
- 2047: `sleepNightDay` — 就寝の「夜」を所有する日：午前中（0〜11時）はまだ前夜の続きなので前日を指す
- 2048: `windTargetNightMin`
- 2049: `windCountdownMin`
- 2050: `toNightMin`
- 2051: `bedFloatToNightMin`
- 2052: `fmtHM`
- 2054: `sleepTargetForDate` — その日の就寝/起床目標（直別が有効ならその日のシフトで、無ければ共通）
- 2060: `bedTargetNightMin`
- 2062: `recentBedNights` — 直近days夜の実就寝（夜基準分＋その夜の目標とのズレdev）。昨夜(=昨日のbedTime)から過去へ
- 2064: `bedDrift` — ドリフト（目標より遅い方向のズレdevが増えている＝diffが正）
- 2070: `bedStreak` — 目標±許容内に寝た連続夜数（その夜の目標で判定）
- 2072: `bedCountdownMin` — 今夜の就寝までの分（負=超過）。今日のシフトの目標で
- 2073: `windDownAt`
- 2077: `startWindDown` — 新しく記録したときだけ true を返す。
- 2086: `saveWindDownTime` — 0〜11時の指定は「その夜の翌日」＝日付をまたいだ深夜として扱う。
- 2098: `openWindEdit` — 🛏 寝支度の時刻を編集するUIを開く（いまの記録値を初期値にする）
- 2102: `goToSleepSettings`
- 2104: `sleepRhythmSettingsCard` — 就寝リズムの設定カード（設定画面に配置）。目標の入力フォーム
- 2178: `sleepRhythmCard` — 就寝リズムカード（full=生活記録：推移まで／compact=ウィジェット）※設定は設定画面
- 2304: `backupDaysAgo` — 最終バックアップからの経過日数（未実施は null）

## 🌙 睡眠前モード（寝支度を始めると全画面で起動する専用画面）（2311行〜）

- 2316: `routineGroupItems` — 指定グループ（例 "night" / "morning"）に割り当てたルーティン項目を、ルーティンと同じ並び順で返す
- 2323: `itemModes` — 表示するモードは複数選べる（modes:[…]）。mode は先頭のモード（旧版との互換のため一緒に持つ）
- 2324: `setItemModes`
- 2325: `routineItemsForMode`
- 2331: `routineModeSections` — 未所属の項目は最後に「その他」としてまとめる。 -> [{key,title,color,items}]
- 2344: `windDownChecklistItems`
- 2346: `toggleTodoQuick` — 汎用の「完了/未完了」トグル（チェック式・タイマー式の両対応。睡眠前モード用の簡易版）
- 2364: `sleepModeTick` — 時計を1分ごとに更新（睡眠前モード起動中のみ）
- 2369: `exitSleepMode`
- 2371: `sleepModeEntryCard` — 睡眠前モードの入口カード（寝支度中〜就寝記録まで表示）
- 2384: `renderSleepMode`

## 🧭 セルフモード（気分・状態の切り替え支援）— 睡眠前モードの汎用版（2517行〜）

## 🕒 ライフモード（常に1つの生活モードに属し、時間を記録する）（2530行〜）

- 2561: `isCareMode` — ケアモード（時間は計測するが「いつもの生活」ではないモード）かどうか
- 2562: `getLifeModes`
- 2568: `migrateModeOrder`
- 2580: `migrateSeikatsuMode`
- 2608: `saveLifeModes`
- 2609: `lifeModeDef`
- 2611: `migrateLifeModes` — 既存の保存済みモード一覧に、新しい既定モード（朝/飲み/睡眠前など）を不足分だけ補完
- 2613: `getModeLog`
- 2617: `saveModeLog`
- 2618: `currentModeSession`
- 2619: `currentLifeModeKey`
- 2622: `dayCutoffH` — 就寝を記録し忘れた場合の安全弁として、フォールバック時刻（既定12:00＝正午）以降は当日にする。
- 2625: `activeDay` — 起床を記録しないままでも、dayCutoffH（既定12時）を過ぎたら当日にする
- 2632: `nightDayOf` — その時刻の「夜」の日（就寝・中途覚醒を持つ日）と「朝」の日（起床を持つ日）。正午より前は前の晩の続き
- 2633: `wakeDayOf`

### 🔊 Alexa連携（2634行〜）

### 名前付きトリガー（2644行〜）

- 2646: `getAlexaTriggers` — 「照明を落とす」のように名前を付けて1つ作っておき、モード・予定・就寝目標などから選ぶ。
- 2647: `getAlexaModes`
- 2648: `getAlexaSleep`
- 2649: `alexaTrigger`
- 2650: `alexaTriggerReady`
- 2651: `newAlexaTriggerId`
- 2652: `addAlexaTrigger`
- 2653: `setAlexaTrigger`
- 2654: `removeAlexaTrigger`
- 2660: `saveAlexa`
- 2665: `migrateAlexaHooks` — 旧い形（モードごとにURLを直接持っていた）を、名前付きトリガーへ移す
- 2681: `alexaRelayUrl`
- 2682: `alexaUsingRelay`
- 2684: `alexaCall` — 叩く。done({ok,msg,body,status,blind}) で結果を返す（そのまま叩くときは blind=true＝結果が分からない）
- 2707: `alexaFireMode` — モードに入ったとき。起動直後の自動復帰では鳴らさない（開くたびに鳴ってしまうため）
- 2717: `switchLifeMode`
- 2726: `noteWakeOnLeaveSleep` — 夜中に🏠生活などへ一時的に移っただけ（トイレ等）では起床にしない（そのあと睡眠へ戻ることがあるため）
- 2736: `recordSleepAwakening` — 夜中に目が覚めて落ち込み・さみしいモードを使った時間は、眠れていない時間だから。
- 2795: `awakeDayOf` — 中途覚醒は「その夜の日」（就寝と同じ日）に持つ（v15.34。以前は目が覚めた朝の日）
- 2798: `noteAwakeOnCareEnter` — 手で先に押してあればそちらを使う。睡眠へ戻ると上で締め、朝などへ出たら起床なので消す。
- 2812: `getModeGoals` — モード別の「1日の目標時間（分）」。0/未設定なら目標なし
- 2813: `saveModeGoals`
- 2816: `modeGoalOf` — 古い形（数値ひとつ＝これ以上）もそのまま読めるようにしておく。
- 2822: `modeGoalMin`
- 2823: `modeGoalMax`
- 2824: `setModeGoal`
- 2831: `modeGoalStatus` — 目標に対していまどうか。以上／以下のどちらを外しているかまで返す
- 2837: `modeGoalLabel`
- 2843: `nonCareModes` — 既定モードにできるのは「いつもの生活」側のモードだけ（ケアは除く）
- 2844: `getDefaultMode`
- 2848: `modeUsesTags`
- 2849: `getModeTags`
- 2854: `saveModeTags`
- 2855: `currentModeTag`
- 2858: `setCurrentModeTag` — そこまでの時間を前のタグのまま残すため、セッションをその場で区切って新しく始める。
- 2866: `modeTagTotalsForDay`
- 2872: `modeTagTotalsForRange`
- 2873: `setDefaultMode`
- 2874: `ensureActiveMode`
- 2876: `gohomeComplete` — 帰宅ルーティン（gohomeグループ）が全て完了しているか。項目が無ければ完了扱い
- 2877: `endLifeMode`

### 🕒 モードの時間を直す（2878行〜）

- 2885: `modeSessionBounds` — その境目を動かせる範囲と、一緒に動く隣のセッションを返す
- 2903: `setModeSessionTime` — 実際に動かす。範囲外なら理由を返して何も変えない

### 🛏 寝支度スタート ↔ 🌙睡眠前モードの開始 を同じ時刻に保つ（2911行〜）

- 2916: `nightDayOfTs` — その時刻が「どの夜のもの」か。正午より前は前日の夜（深夜＝その夜の続き）
- 2918: `sleepprepSessionForNight` — その夜の睡眠前モードのセッション（いちばん新しいもの）
- 2924: `syncWindDownFromMode` — モードの開始を直した → 寝支度スタートも同じ時刻にする
- 2934: `syncModeFromWindDown` — 前後のモードとぶつかって動かせなかったときは、その理由を返す（記録自体は残す）
- 2951: `insertModeSession` — 終わりが「いま」に届くときは、その挿入が進行中のモードになる。
- 2985: `mergeAdjacentModes` — 隣が同じモードになったらつなげ、1秒未満の切れ端は捨てる（無駄な切り替えを残さない）
- 3002: `deleteModeSession` — 消したのが進行中なら、前のモードが進行中に戻る。

### 🕒 モードの記録の点検（3015行〜）

- 3024: `modeFixDefault`
- 3026: `modeOverDays` — 1日の合計が24時間を超えている日
- 3035: `modeLogProblems`
- 3061: `applyModeLogFixes` — 選んだ直し方を当てる。choices={問題id:選択肢}（省略は既定）。返り値＝直した件数
- 3097: `zeroModeSessions` — 1分未満で終わっている記録（一覧で「0分」に見えるもの）をまとめて消す
- 3098: `cleanupZeroModes`
- 3117: `resolveModeTime` — 0時をまたぐモード（睡眠など）でも「前日にする」のような操作が要らない。
- 3130: `nextModeAfter` — このモードを終えたら次に入るモード（ボタンに行き先を出すために使う）
- 3140: `nextModeLabel`
- 3142: `prevNonCareSession` — 進行中セッションより前にいた「ケアでない」モード（ケアを終えたら元いた生活へ戻すために使う）
- 3148: `finishLifeMode` — モードを終了する。次モードが決まっていればそこへ自動で切り替える（決まっていなければ既定モードへ戻る）
- 3162: `isPeek` — 時間は記録されず、モードを終える/切り替える操作はプレビュー中は出さない。
- 3163: `closePeek`
- 3169: `peekDisabled`
- 3179: `careQuickRow` — ケアを終えると直前のモードへ自動で戻るので、押しても居場所は失われない。
- 3198: `peekBanner`
- 3212: `openLifeMode`

### 自動切替（勤務シフト起点。手動切替は次の境界まで優先）（3229行〜）

- 3230: `autoModeKey`
- 3237: `saveAutoState`
- 3239: `autoModeTick` — 実行：勤務境界をまたいだら自動でモードを切替。true を返したら再描画が必要

## 🔔 セルフスイッチ・ナッジ（今の状態に合わせて切り替えを提案）（3259行〜）

- 3262: `getWakeGoal`
- 3263: `saveWakeGoal`
- 3264: `wakeGoalMinsFor`
- 3265: `moodCheckMin`

### 🔔 通知（切り替え提案）の項目と設定（3266行〜）

- 3290: `nudgeDef`
- 3292: `fmtMinLabel` — 分 → 「90分」「3時間」「1時間30分」
- 3293: `getNudgeRules`
- 3298: `nudgeOn`
- 3300: `nudgeNum` — その項目の時間設定（分）。未設定なら既定値
- 3305: `setNudgeNum`
- 3312: `setNudgeOn`
- 3314: `sleepNudgeLead` — 就寝の提案を出し始める「目標の何分前から」。未設定なら就寝リズムのカウントダウンに合わせる
- 3316: `quietHours` — 端末通知を鳴らさない時間帯（バナーは出る）。from==to なら無効
- 3317: `inQuietHours`
- 3322: `notifyRepeatMin`
- 3323: `nudgeCfgPayload`
- 3324: `applyNudgeCfg`
- 3325: `saveNudgeCfg`
- 3327: `canNotify` — 端末通知（ローカル通知）。サーバなしのためアプリ起動中/バックグラウンド中のみベストエフォート
- 3328: `requestNotify`
- 3332: `fireNudgeNotification`
- 3341: `nudgeNotifyTick` — 「通知を出さない時間帯」の間は鳴らさない（アプリ内のバナーは今までどおり出る）
- 3353: `getNudgeState` — 当日・トリガー別の snooze/dismiss/answered 状態
- 3354: `saveNudges`
- 3355: `nudgeR`
- 3356: `nudgeActive`
- 3357: `snoozeNudge`
- 3358: `dismissNudge`
- 3361: `mealKeyFromTitle`
- 3367: `mealRoutineDone`
- 3369: `scheduledMealsForDay` — その日の予定から食事の予定時刻を集める（同じ食事は最も早い予定を採用）。{key,startMin,label}[]
- 3377: `currentMealDue` — 予定時刻を過ぎて未記録の食事があれば返す（予定時刻〜+2時間の間だけ提案）
- 3384: `evalNudges` — 全ルールを評価して最優先の1件を返す（なければ null）
- 3411: `afterMoodRecorded` — （絵文字5択だった頃と同じしきい値。1〜10 のうち 4以下＝落ち込み、10＝たかぶり）
- 3417: `nudgeBanner`
- 3448: `modeTotalsForDay`
- 3450: `modeTotalsForRange` — 複数日のモード別時間を合算（キー→ミリ秒）
- 3454: `modeSessionsForRange` — 合計は modeTotalsForRange と一致する。
- 3469: `modeSegmentsForDay` — その日(0〜24時)を、選択していたモードで切り出したセグメント。予定タブの色帯と日別集計で共用。
- 3480: `routineItemSec` — ルーティン項目の当日の計測秒（タイマー式：セッション/開始終了の合計。実行中は現在まで加算）
- 3483: `openRoutineTimeEdit` — モード画面からルーティンの記録時刻を直す（タスクタブと同じ画面を開く。vd はモード画面の日＝state.rtEditVd）
- 3494: `rtTimeChip` — 「7:30 ✏️」のような小さい時刻ボタン（押すと時刻を直す画面）
- 3496: `routineItemRow`
- 3562: `lifeTick`
- 3564: `renderModeSwitcher` — フルスクリーン：モード切替画面（生活モード＋ケアモード＋編集）
- 3611: `renderModeEditor`
- 3666: `notifyNumField` — ①全体のON/OFF ②端末通知 ③通知を出さない時間帯・再通知の間隔 ④項目ごとのON/OFFと時刻・分
- 3674: `nudgeRuleCard` — 1項目ぶんのカード（ON/OFF＋その項目の時間設定）
- 3727: `renderNotifyPanel`
- 3735: `renderNudgeConfig`
- 3791: `addWaterGlass` — 💧 水を1杯（0.2L）足す。モード画面のボタンはどれもこれを使う
- 3793: `openAddDrink` — 🍺 飲み物の追加画面を開く（アルコールタブと同じ）。nextDay＝翌日扱いで記録する（深夜0時すぎの基準日ずれ）
- 3798: `openFoodFor` — ・品目名の一覧（foods）に無くても、食事ごとの記録（foodLog）にある品目は選んだ状態にする
- 3805: `openFoodRecord`
- 3807: `foodMerge3` — 自分の変更（開いた時点 base → 画面の draft・sel）を、いまの記録 cur に重ねる。返す {log, foods}
- 3821: `foodRebase` — 記録画面を開いている間に同期などで記録が変わったら、画面の中身を最新に合わせ直す（自分の変更は残す）

### 🧘 瞑想タイマー（🛋休息モード）（3829行〜）

- 3837: `timerVibrate`
- 3838: `medChime`
- 3845: `medStart`
- 3853: `medStop`
- 3854: `medFinish`
- 3860: `medEnsureTick`
- 3869: `drinkRecordList` — 🍺 その日に飲んだものの一覧（種類・量・度数・時刻＋飲み終わり／削除）。🍶飲みモードと🍻外飲モードで同じものを使う。無ければ null
- 3886: `meditationTimerCard`
- 3907: `lifeActionBtn`
- 3909: `lifeRoutineChecklist` — 指定した項目リストを1枚のチェックリストカードとして描画（見出し・達成数・合計時間つき）
- 3923: `customTodosForMode` — ・完了したものは非表示
- 3944: `modeCustomTodoRow` — 定期ルーティンの1行（チェック式＝✓トグル／時間計測式＝▶開始・⏹停止）。予定タブにあったものと同じ操作。
- 4004: `appendModeRoutines` — そのモードに割り当てられたルーティンを、まとめごとのカードにして inner に追加する
- 4018: `appendModeCustomTodos` — 🔁 定期ルーティン（このモードに割り当てた分）をカードにして追加
- 4029: `modeTagPicker` — 🏷 モードのタグを選ぶカード（交流モードなど）。その場で追加・改名・削除もできる。
- 4067: `renderLifeScreen` — 背景のグラデーションは上が半透明なので、下に #0b1120 を敷いて後ろのアプリ画面が透けないようにする
- 4219: `getSelfChecksCfg`
- 4224: `saveSelfChecksCfg`
- 4226: `selfChecklistCard` — モードのチェックリスト（表示＋その場編集）。チェック状態は state.selfChecks に添字で保持（モード起動ごとにリセット）
- 4263: `getSelfModeLog`
- 4264: `saveSelfModeLog`
- 4266: `enterSelfMode` — resume=true（既に進行中のモードを開き直した）のときは、経過時間・チェック・待ちタイマー・メモ・気分を引き継ぐ
- 4279: `selfModeStartAt` — 開き直しやアプリ再起動でもリセットされないようモードセッションの開始時刻を使う。
- 4285: `exitSelfMode` — opts.keepMode＝モードの時間は終わらせない（このあと自分で次のモードを選ぶとき。選んだ時点で朝の時間が終わる）
- 4312: `leaveSelfScreen` — ヘッダーの現在モードバーからいつでも戻ってこられる。
- 4316: `selfModeTick`
- 4320: `breathingGuide`
- 4331: `selfCondHour` — 記録先は基準日(activeDay)の「現在の時刻」。
- 4335: `selfCondDay` — 「前日の同じ時刻」（＝24時間前）に入ってしまうため、ここでは必ず実際の日付を使う。

### 💓 脈拍（任意）：数字を入れるか、15秒のタイマーで測る（4336行〜）

- 4341: `pulsePhaseAt`
- 4342: `pulseStart`
- 4343: `pulseStop`
- 4344: `pulseEnsureTick`
- 4356: `pulseValid`
- 4358: `pulseField` — cur＝いまの値（回/分 or null）、onSet(v)＝値を入れる、key＝どの入力欄か、pal＝色
- 4411: `selfCondRecorded` — その時間に体調の記録があるか（体調記録タブで入れた分も含む）
- 4417: `selfCondBuf` — 入力中の下書き（日付＋時刻が変わったら既存の記録から作り直す）
- 4432: `appendModeCondition` — どのモード画面でも同じ体調記録カードを出す。その時間に記録があれば1行の記録済み表示にする。
- 4438: `selfCondDoneRow` — 記録済みの時間は入力欄を出さず、1行の記録済み表示（✏️で修正できる）
- 4458: `selfConditionCard`
- 4532: `selfActionBtn`
- 4534: `ejacRows` — 💧 射精の記録：一覧の取得と、記録/編集モーダルの起動・削除。生活記録とエロモードで共用。
- 4540: `openEjacModal` — 0時を過ぎていると今の時刻は基準日の「翌日」にあたるので ON にして渡す（飲み物の追加と同じ扱い）。
- 4549: `deleteEjac`
- 4558: `ejacSectionForMode` — 🔥エロモード内の「射精の記録」セクション（記録画面を開く／一覧／編集・削除）
- 4586: `renderSelfMode`
- 4755: `bigExitBtn` — opts.pick＝記録して終えたら、決まったモードへは移らず「モードを選ぶ」画面を開く（☀️朝モード）

### ウィジェット（今日の予定＋ルーティンをまとめて素早く確認・チェック）（4762行〜）

- 4764: `renderWidgetView` — URLハッシュ #widget で直接起動でき、ホーム画面ショートカットから開ける。
- 5148: `exitWidget`

### 今日タブ（5150行〜）

- 5151: `renderToday`

### 🌙 中途覚醒を睡眠と同じ「時刻の欄＋今」で記録する（5163行〜）

- 5167: `newAwakeUid` — 同じ日の中で重ならない uid（同じミリ秒に自動と手入力が重なっても取り違えないように）
- 5168: `openAwake`
- 5169: `awakeSpanMins`
- 5170: `setAwakeStart`
- 5176: `setAwakeEnd`
- 5185: `awakeRange` — 夜の通し分（その朝の前日 0:00 起点。12時より前は朝の側）。中途覚醒の重なりを調べるのに使う
- 5186: `awakeFromRange`
- 5191: `mergeAwakeInto` — まとめた記録は先にあった方の uid を引き継ぎ、ケアから入った印（modeLabel）はどれかに付いていれば残す。

### 💤 昼寝も中途覚醒と同じ「時刻の欄＋今」（v15.105）：寝た時刻だけ入れると「記録中」（open:true・mins:0）、起きた時…（5202行〜）

- 5203: `openNap`
- 5204: `setNapStart`
- 5209: `setNapEnd`
- 5215: `cancelOpenNap`
- 5216: `cancelOpenAwake`
- 5217: `awakeTimeRow`
- 5238: `buildSleepSections` — 睡眠関係のセクション（睡眠・就寝リズム・中途覚醒・昼寝）。生活記録から【睡眠】サブタブへ分離

### 🛏 夜ごとの睡眠（分析→睡眠の履歴で使う）（5388行〜）

- 5393: `sleepLogNight`
- 5415: `sleepLogNights` — 直近n夜（今夜から過去へ）。今夜はまだ就寝前のことがあるので、記録があるときだけ含める
- 5421: `sleepLogSummary` — 平均などのまとめ（記録のある夜だけで計算）
- 5435: `sleepLogBand` — 1夜ぶんの帯（18:00〜翌12:00）。就寝→起床を塗り、中途覚醒は抜き、寝支度と就寝目標の印を出す
- 5461: `sleepNightJumpDS` — 行をタップしたときの行き先もその朝に合わせる。まだ朝が来ていない夜（今夜）は就寝日のまま。
- 5463: `sleepNightRow` — 夜ごとの1行（分析→睡眠の履歴）
- 5499: `sleepLogLegend`
- 5503: `goToSleepHistory`
- 5504: `renderSleepPanel`
- 5520: `renderDailyPanel`
- 5726: `renderSummaryCard`

### 目標タブ（5756行〜）

- 5758: `getGoalKey`
- 5777: `goalPeriodLabel`
- 5796: `saveGoalTree` — 目標ツリー（年間目標→下位目標へ掘り下げる階層構造）
- 5797: `gtNewId`
- 5799: `gtFind` — 再帰探索：id のノードと親配列を返す
- 5809: `gtCollectByPeriod`
- 5817: `dailyGoalStart` — 一日目標の複数日対応：dailyEnd があれば periodKey の日付〜dailyEnd の各日に表示。完了は日ごと(dailyDone)。
- 5818: `isRangeDaily`
- 5819: `gtDailyActive`
- 5820: `gtCollectDaily`
- 5823: `gtCollectPeriodlessActive` — 予定タブ・今日ヴィジェットに「今やるべき具体目標」として表示するため。{node, anc}（ancは連動元の期間目標）。
- 5834: `dailyGoalDone`
- 5835: `setDailyGoalDone`
- 5837: `setGoalDone` — 目標の達成状態を切替。達成時は達成時刻(doneAt)を記録し、予定の「実績」に達成マーカーとして表示できるようにする。
- 5841: `openGoalAsEvent` — fromGoal等の紐付けは一切しないため、予定を実績化しても目標は達成にならず、目標を達成しても予定は消化されない。
- 5859: `goalEvents` — 🎯 その目標から作った予定（単発＋繰り返し）。予定側の goalId で結びつく

### 🎯目標の期間 ↔ その目標から作った予定の日付 を連動させる（5868行〜）

- 5872: `daysBetweenDS`
- 5874: `shiftLinkedEvent` — 予定1件を delta 日ずらす（単発はscheduleの中で移動、繰り返しは開始日をずらす）
- 5892: `syncGoalFromEvent` — 日次＝その日に、週間〜年間＝その日を含む期間に。変えたときは新しい期間のラベルを返す
- 5911: `syncEventsFromGoal` — ② 目標の期間が変わった → その目標から作った予定も同じ日数だけずらす。動かした件数を返す
- 5927: `goalEventTimeLabel` — 予定1件の時間ラベル（終日／繰り返しも扱う）
- 5934: `goToGoalEvent` — その予定を予定タブで開く（日ビュー・その日付へ）
- 5939: `dailyRangeLabel`
- 5941: `goalScheduleTargetDate` — 目標を予定化する際の初期日付：期間目標はその期間内なら今日、未来の期間なら開始日
- 5952: `goalScheduleBtn` — 📅 予定に追加。すでにこの目標から予定を作ってあれば、ボタンではなく**その予定の日付**を出す（タップでその日へ）

### 🎯 目標の達成判定（アプリ内でここ1本に統一する）（5966行〜）

- 5975: `goalRule` — （やっていない日を「やった」ことにしないため）。
- 5984: `goalAchieved`
- 5995: `goalGauge` — 進捗ゲージ（直下の子で数える）。子が無ければ null
- 6007: `migrateGoalRules` — ルール自体は「自分で判定」に寄せる（勝手に未達成へ戻さない）。
- 6022: `goalIsRollup` — ゲージで表す目標か（子があり、かつ自分で判定するのでないもの）＝週次などの積み上げ型
- 6024: `goalRuleChooser` — 達成ルールの選択UI（下位目標を作るときと、目標の編集画面の両方で同じものを使う）
- 6041: `goalPeriodRange` — periodKey → 日付範囲 {start,end}
- 6052: `countLinkedRoutineDone` — 連結した習慣（ルーティン/定期ルーティン）の期間内の実施回数
- 6068: `linkedRoutineNames` — 連結習慣の名前一覧
- 6072: `buildGoalCoachContext` — AIコーチ用：目標ツリーを階層・期間・進捗・連結習慣つきで文字列化
- 6089: `gtCollectByPeriodCarry` — same-type の periodKey は同一プレフィックスなので文字列比較で前後判定できる。
- 6103: `pkParse` — periodKey（例 quarterly_2026-Q1）の解析・表示・生成
- 6112: `pkLabel`
- 6121: `pkShort`
- 6131: `pkDefault` — 期間タイプ選択時の既定 periodKey（親の年に合わせ、閲覧中の日付を基準に）
- 6145: `migrateGoalsToTree` — 旧・期間別の自由記入目標(state.goals)を目標ツリーへ一度だけ移行する
- 6164: `gtAddChild`
- 6170: `gtUpdate`
- 6171: `gtDelete`
- 6174: `goalSortDate` — 下位目標の並び替え用の日付キー（期間の開始日。期間なしは末尾）
- 6176: `sortedGoalChildren` — 子目標を日付順に並べる（同日は元の順序を維持＝安定ソート）
- 6177: `renderGoalTreeNode`
- 6235: `renderGoalTreeModal`
- 6474: `renderGoalTree`
- 6509: `renderGoals`
- 6618: `renderGoalPeriodModal` — 期間別カードのヘッダーをタップ → その期間の目標一覧（編集・追加）

### 目標履歴モーダル（6693行〜）

- 6694: `renderGoalHistory`

### 目標履歴編集モーダル（6767行〜）

- 6768: `renderGoalEditModal`
- 6831: `renderKondo`
- 6983: `renderCravingGraph` — 飲酒欲求（時間別）グラフ。閲覧のみ（入力は体調記録の各時間から）。アルコールタブに表示。
- 7010: `doFetchWeather`

### スコア記録モーダル（7063行〜）

- 7064: `openScoreModal`
- 7072: `renderScoreModal`

### 🍽 食べたものの一覧（自分で編集できる）（7149行〜）

- 7152: `defaultFoodCats` — 記録（daily.foods）は品目の「名前」の配列なので、一覧から消しても過去の記録はそのまま残る。
- 7154: `getFoodCats` — 既定の一覧は「まだ一度も保存していないとき」だけ使う。自分で変えた一覧が常に優先で、空にしても初期の内容は戻さない
- 7155: `saveFoodCats`
- 7156: `foodCatOf`
- 7157: `foodDaysWith`
- 7159: `addFoodItem` — 追加：空・同名（どのカテゴリでも）は受け付けない。戻り値はエラー文（""＝成功）
- 7166: `renameFoodItem` — 名前を変える。past=true なら過去の記録の名前も変える（同じ食べ物として続けて数えるため）
- 7183: `removeFoodItem`
- 7187: `setFoodEmoji`
- 7192: `moveFoodItem`
- 7196: `addFoodCat`
- 7201: `setFoodCat`
- 7202: `removeFoodCat`
- 7203: `moveFoodCat`

### 食材選択モーダル（7208行〜）

- 7209: `foodInput`
- 7215: `foodMiniBtn`
- 7221: `foodAddRow` — 編集モードの品目の追加欄

## 🍽 水分・栄養の「今の目安」（v15.44）（7234行〜）

- 7321: `foodRefKey`
- 7323: `foodNutriRefOf`
- 7335: `getFoodNutri`
- 7336: `saveFoodNutri`
- 7338: `foodNutriOf` — 1人前の値（自分で入れた値 → 最初からの目安 → 食品成分表の目安（名前で探す）→ なし＝未設定）
- 7339: `setFoodNutri`
- 7341: `nutriBody` — 体重（体組成の最新 → 飲酒の設定の体重 → 60kg）と基礎代謝
- 7344: `nutriTrainHours` — その日のトレーニングの時間（🏋️トレーニングモードの時間）
- 7346: `getNutriGoal` — 1日の目標を自分で決めた項目（state.nutriGoal＝{w,p,f,c,fib}。入れていない項目は体重からの自動）
- 7347: `saveNutriGoal`
- 7348: `setNutriGoal`
- 7349: `nutriAutoTargets`
- 7357: `nutriPctOf`
- 7358: `nutriTargets`
- 7370: `setNutriGoalPct`
- 7371: `setNutriGoalKcal`
- 7372: `setNutriGoalMode`
- 7375: `nutriIntake` — log を渡すと保存前の下書き（食べたものの記録画面）で数える
- 7388: `drinkCarbG`
- 7391: `nutriNowMin` — その日の「0時からの分」（0時を過ぎた夜は1440以上）
- 7393: `nutriDayFrame` — 起床・就寝目標（分）と食事の時刻
- 7403: `nutriPace` — 今の目安：水分（ml）と栄養（1日の何割か＋次の食事）
- 7413: `foodNotesOf` — 品目に付けたメモ（その日の foodLog の note。食事ごとに違えば「・」でつなぐ）と、メモつきの表示名（v15.106）
- 7414: `foodWithNote`
- 7415: `foodDraft`
- 7418: `newFoodLogUid`
- 7423: `foodMealTimes`
- 7426: `foodMealNearest`
- 7428: `foodMealOf`
- 7430: `foodMealT` — 記録に入れる t：区分の目安の時刻。ただし今日の記録で目安がまだ先なら今の時刻（食べたから記録する＝もう「とった」量に数える）
- 7432: `foodMealNextFree` — 同じ品目を別の食事でも食べた（2行目以降）ときの区分：いつもの区分がまだ使われていなければそれ、使われていれば次の食事から空いているもの
- 7435: `foodMealDefault` — 新しく選んだ品目の区分：🍺飲みモードの上から開いたら晩酌、ほかは今の時刻にいちばん近い食事（基準日が今日でなければ夕食）
- 7438: `foodDraftAdd` — meal を渡せばその区分で（渡さなければ foodMealDefault）
- 7439: `fmtFoodT`
- 7441: `foodNutriEditor` — 品目の栄養（1人前あたり）を直す欄
- 7459: `nutriRow` — 水分・栄養の1行（とった量／今の目安・バー・1日の量）。ウィジェットと日記の💧飲水量で共通
- 7476: `nutriCard`

### 🕰 しばらく食べていないもの（7533行〜）

- 7536: `foodLastEatenMap`
- 7537: `foodStaleList`
- 7543: `foodDaysAgoLabel`
- 7545: `foodNutriFolded` — 食べたものの「今の栄養」（たんぱく質・脂質・炭水化物・食物繊維。ウィジェットと同じ1行ずつ）。log＝保存前の下書き
- 7546: `foodNutriNow`
- 7559: `foodStaleLine` — モード画面の1行：しばらく食べていないもの（上位5品）。タップで食べたものの記録を開く
- 7567: `scaleFoodUnit` — 1人前の単位を量に合わせて（例：「1パック(45g)」×1.5 →「1.5パック(68g)」・「1/2個(70g)」×2 →「1個(140g)」・「100g」×1.5 →「150…
- 7578: `foodCatFoldSet` — 食べたものの記録：分類ごとの畳み（畳んだ分類をこの端末に覚える）
- 7579: `foodCatFolded`
- 7580: `setFoodCatFolded`
- 7581: `renderFoodModal`
- 7752: `saveFoods`

## 予定タブ（日・週・月・やること・買物）（7765行〜）

- 7772: `getDefaultColor`
- 7773: `setDefaultColor`
- 7776: `colorNameOf`
- 7779: `getColorLabels` — 色に付ける意味（例：食事・運動）。{ "#hex(小文字)": "ラベル" }
- 7780: `setColorLabel`
- 7781: `colorPickerRow`
- 7798: `saveSchedule`
- 7801: `saveRepeatEvents`
- 7804: `saveTasks`
- 7809: `parseDS` — 日付ユーティリティ
- 7810: `fmtDS`
- 7811: `addDays`
- 7813: `mdLabel` — 共通の整形ヘルパー（各所でインライン定義していた重複を集約）
- 7814: `hhmm`
- 7817: `getNightAwakeMins` — ds の朝までの夜（＝前日の夜）の中途覚醒の合計分。中途覚醒は夜の日（前日）に持つ

### 🛌 眠りの質（主観・1〜5）とひとことメモ（7818行〜）

- 7822: `sleepQualOf`
- 7823: `sleepQualDef`
- 7824: `sleepQualColor`
- 7826: `setSleepQual` — 同じ評価をもう一度押したら取り消し（押し間違いをその場で消せるように）
- 7827: `sleepNoteOf`
- 7828: `setSleepNote`
- 7830: `dreamOf` — 💭 夢。起きた直後ほど覚えているので、睡眠モードの画面からも書けるようにする（保存先は質と同じ朝の日付）
- 7831: `setDream`
- 7834: `sleepNoteField` — 🛌 眠りの質の「ひとことメモ」（日記→睡眠と睡眠モードの画面で同じものを使う）
- 7842: `dreamField`
- 7851: `sleepQualPicker` — 評価を選ぶボタンの並び（睡眠タブでも睡眠の履歴でも同じものを使う）。sm=小さい版
- 7867: `getNightSleepHours` — その日の朝に起きた睡眠(＝前日の就寝→当日の起床)の時間数（中途覚醒を差し引いた実睡眠）。未記録は null
- 7874: `migrateFoods` — 旧食材「ヨーグルト・乳酸菌飲料」を「乳酸菌飲料」に置き換え
- 7885: `migrateSleepModel` — 旧睡眠(sleepStart=就寝/sleepEnd=起床、同日)を新モデル(bedTime=当夜就寝/wakeTime=当朝起床)へ移行
- 7903: `repeatMatches` — 繰り返し予定が指定日にマッチするか
- 7930: `daySpanInclusive` — 2つの日付（YYYY-MM-DD）間の日数（含む両端）：同日=1
- 7931: `getEventsForDate`
- 7955: `repeatLabel` — 繰り返しタイプのラベル
- 7968: `itemAbsSpan` — 日跨ぎ対応：予定/実績の絶対分スパン（endNextDay または 終了<開始 で翌日へ延長）
- 7977: `crossOwnerSeg` — 所有日(vd)に表示する部分：[start, min(1440,end)]
- 7979: `crossTailSeg` — 翌日にまたがった尾部：[max(0,start-1440), end-1440]（開始が翌日の実績は翌日側で正しい開始時刻に）
- 7983: `goalActualsForDate` — 通常目標は node.doneAt、範囲一日目標は dailyDone[vd] のタイムスタンプを達成時刻に使う。
- 8001: `getRoutineOverride` — ルーティン実績ブロックの「その日だけの表示名・メモ」上書き（所有日DD＋グループキーで管理）
- 8002: `setRoutineOverride`
- 8003: `clearRoutineOverride`
- 8004: `routineOverrideTitle`
- 8006: `actualNoteOf` — 実績（睡眠・飲酒など、専用の編集を持たないブロック）へのメモ。日付＋キーで管理
- 8007: `setActualNote`
- 8008: `openActualMemo`
- 8009: `renderActualMemoModal`
- 8027: `getActualActivities`
- 8242: `openAddEvent` — 予定の新規追加（時刻タップからも利用）
- 8256: `openRoutineActualEdit` — ルーティン実績ブロックの「その日だけ」表示名・メモを編集
- 8264: `renderRoutineActualEditModal`
- 8301: `openActualEdit` — 実績（予定外の突発的な行動を含む）の追加・編集
- 8324: `renderActualModal`
- 8413: `getPlannedExtras` — 左（予定）列に出すパターン由来のブロック（シフト計画＋パターン予定）
- 8478: `dayOccupancy` — 予定追加モーダルで「その日の予定・空き時間」を確認するために使う。excludeUidの予定は除外（編集中の自分自身）。
- 8504: `effectivePattern` — 「この日以降で時間を変更」（過去はそのまま）: p.reschedules の中で from<=ds の最新セグメントを適用
- 8520: `patternTimesFor` — どの日に掛かっていたかを調べるために使う）
- 8550: `patternCoversDay` — 予定の描画とまったく同じ計算をして、0時をまたぐぶんだけを「前日分」として扱えるようにする。
- 8560: `openPatternEdit` — パターン予定ブロックのタップ → 編集モーダル
- 8566: `timeField` — 自由入力の時刻フィールド（HH:MM）
- 8574: `renderPatternEditModal`
- 8778: `renderPlanCustomTodoModal` — 予定に出ている定期ルーティンをタップ → この日のみ削除など
- 8992: `padBody` — 汎用サブタブハブ（サブバー＋本文）
- 8993: `renderSubHub`

### 日記ハブ（生活記録・体調記録・アルコール）（9011行〜）

## トレーニング：体組成記録（写真から自動入力・推移）＋ ルーティン連動（9013行〜）

- 9022: `getBodyComps`
- 9023: `saveBodyComps`
- 9024: `bodyCompsSorted`
- 9025: `latestBodyComp`
- 9026: `prevBodyComp`
- 9027: `upsertBodyComp`
- 9028: `removeBodyComp`
- 9030: `parseJSONLoose` — ゆるくJSONを取り出す
- 9031: `bcNum`
- 9033: `fileToDownscaledBase64` — 画像を縮小してbase64（data:接頭辞なし）に
- 9035: `extractBodyCompFromPhoto` — 写真から体組成をAIで読み取り→確認フォームへ
- 9049: `openBodyCompForm`
- 9050: `renderBodyCompModal`

### ルーティンのトレーニング（timer/multi）連動（9075行〜）

- 9076: `trainingRec`
- 9077: `trainingSessions`
- 9078: `trainingMinutes`
- 9079: `gymVisited`
- 9080: `gymCountThisWeek`
- 9081: `gymCountThisMonth`
- 9083: `bcTrendChart` — 体組成の推移ミニ折れ線（metric）

### ワークアウト（種目/マシン・重量・回数・セット）。日次に保存（9100行〜）

- 9101: `workoutsOn`
- 9102: `setWorkouts`
- 9103: `addWorkout`
- 9105: `allWorkouts` — 全履歴（日付つき・新しい順）
- 9107: `workoutNames` — 種目名の一覧（最近使った順）
- 9109: `lastWorkout` — その種目の直近記録（今日vd以外の最新、無ければ全体の最新）
- 9111: `bestWorkout` — 最高の負荷：重量がいちばん重い回（同じ重量なら回数×セットが多い回）
- 9113: `woTotalReps` — 回数×セット（セットが無ければ1セット）
- 9115: `bestVolumeWorkout` — 最高の回数：回数×セットがいちばん多い回（同じなら重い回）

### 有酸素（ランニングマシン等：速度km/h・時間min・距離km）。日次に保存（9117行〜）

- 9119: `cardioOn`
- 9120: `setCardio`
- 9121: `addCardio`
- 9122: `allCardio`
- 9123: `cardioNames`

### タイマー式有酸素：区間(segment)ごとに速度を保持し、距離は速度×時間から自動計算（9124行〜）

- 9125: `cardioRunning`
- 9126: `cardioSegSeconds`
- 9127: `cardioSegDistanceKm`
- 9128: `fmtSecMS`
- 9130: `cardioLive` — 進行中セッションの現在値（最終区間は開始時刻から現在までを加算）
- 9139: `startCardio`
- 9141: `_cardioCloseLastSeg` — 進行中セッションの最終区間を閉じる（経過秒を確定）
- 9142: `cardioChangeSpeed`
- 9143: `stopCardio`

## 🌙 寝支度の時間のポップアップ（v15.104）：寝支度の時刻（就寝目標 − 寝支度にかける分＝windTarget…（9145行〜）

- 9152: `getNightGateCfg`
- 9154: `saveNightGateCfg`
- 9155: `nightGateRec`
- 9156: `setNightGateRec`
- 9158: `nightGateDue` — いま出すか：寝支度の時刻を過ぎて（5時間以内）、まだ始めていない・寝ていない・例外にしていない・延長中でない
- 9166: `nightGateCheck`
- 9175: `nightGateShow`
- 9200: `renderNightGatePanel` — ⚙設定のカード
- 9226: `windDownAtFor`

## 🔒 体調ロック（v15.100）：体調が悪いとき（体調の点数が低い・睡眠が短い・ケアのモード中）は、（9228行〜）

- 9236: `getLockCfg`
- 9238: `saveLockCfg`
- 9239: `getLockLog`
- 9240: `addLockLog`
- 9241: `lockUnlockedUntil`
- 9243: `lockReasons` — いまロックがかかる理由（無ければ空）
- 9252: `lockActive`
- 9254: `lockGate` — 止めて考える画面（#root の外に出すので、どの画面の上でも出る）。opts={kind,label,proceed,hold?}
- 9280: `lockStatus` — いまの状態：off（設定でOFF）／clear（条件なし）／locked（停止中）／unlocked（理由を書いて解除中）。key は変わったかどうかを見るため
- 9285: `lockStatusPopup` — ヘッダーの「🔒 停止中」を押したとき：何が止まっているか・理由・解除の取り消し・設定へ
- 9304: `shopHoldLeft`
- 9306: `renderLockPanel` — ⚙設定のカード

## 🧘 ヨガ・ストレッチ（動画で運動・v15.98）：YouTube の動画を流しながら、その時間を記録する。（9332行〜）

- 9337: `stretchOn`
- 9338: `setStretch`
- 9339: `ytIdFromUrl`
- 9341: `getYtFavs`
- 9342: `saveYtFavs`
- 9343: `ytFavTouch`
- 9346: `stretchSeconds` — 区間の合計（秒）。開いている区間は「いま」まで
- 9348: `stretchRunning` — 計測中の記録（前日から続いていることもある）
- 9349: `stretchUpd`
- 9350: `stretchSegOpen`
- 9351: `stretchSegClose`
- 9352: `stretchIsOn`
- 9354: `startStretch` — 始める（videoId なし＝動画なしで、すぐ計測を始める）
- 9363: `finishStretch` — 終えて記録する（1分未満は残さない）

### プレイヤー（#root の外）（9371行〜）

- 9373: `ytLoadApi`
- 9378: `ytDockEl`
- 9381: `ytDockPad`
- 9385: `ytDockClose`
- 9387: `ytDockOpen`
- 9422: `cardioTickFn`
- 9423: `lastCardio`
- 9424: `bestCardioDist`

### 🏋️ トレーニング履歴（分析タブ）（9425行〜）

- 9427: `trainDay` — 1日ぶんのトレーニングを1つにまとめる。ボリューム＝重量×回数×セットの合計
- 9439: `trainDays` — 直近n日のうち、記録のある日だけ（新しい順）
- 9440: `trainHistSummary`
- 9447: `workoutsByName` — 期間内の種目別まとめ（回数の多い順）。items は新しい順
- 9462: `woLabel` — 1回ぶんの表示（40kg × 10回 × 3セット）
- 9464: `caLabel` — 有酸素1本ぶんの表示
- 9471: `renderTrainingPanel`
- 9766: `renderDiaryHub`

### タスクハブ（TODO・目標・やること・買物）（9780行〜）

- 9781: `renderTaskHub`

### 設定タブ：ルーティン設定パネル（9792行〜）

- 9793: `routineTypeOf`
- 9794: `renderRoutinePanel`

### 設定ハブ（ルーティン設定・出力・読込）（9906行〜）

- 9907: `renderShiftPanel`
- 9968: `renderPlanPatternPanel`

### 表示（文字サイズ）（10182行〜）

- 10184: `getFontScale` — インラインpx指定が多いため、アプリ全体を一律ズームして拡大する方式。
- 10185: `applyFontScale`
- 10186: `setFontScale`
- 10188: `renderColorLegendPanel` — 🎨 色の意味（凡例）：各色に「食事」などの意味を付ける。カラーピッカーに表示される。
- 10212: `renderDisplayPanel`

### 機能一覧（目次）（10227行〜）

- 10272: `renderFeatureIndexPanel`
- 10300: `renderModeSettingsPanel`
- 10326: `goToNotifySettings` — 設定画面の「🔔 通知」を開く

### 設定画面：各項目をたためるようにする（10327行〜）

- 10330: `getSettingsOpen` — 見出しをタップで開閉できるようにし、閉じているときは中身を外す。開閉状態は保存する。
- 10337: `saveSettingsOpen`
- 10338: `isSettingOpen`
- 10339: `openSetting`
- 10340: `collapsibleSetting`
- 10356: `alexaShareLinkWarn` — よくある貼り間違い：Alexaアプリの「共有リンク」はルーティンを起動しない（QRコードのページが出るだけ）
- 10363: `alexaStatusHint` — 宛先が返した番号から、次に見るところの見当をつける
- 10372: `alexaShareLinkBody`
- 10378: `alexaTestResultBox` — テストの結果。返事が長いので消えるトーストではなく、画面に残して全部読めるようにする
- 10415: `copyText` — 文字列をコピー（クリップボードが使えないときは選択してもらう）

### ⏰ 時刻で鳴らす（サーバに予約を預ける）（10423行〜）

- 10427: `alexaRefOf`
- 10430: `alexaPlanItem`

### 🔇 特定の日・特定の回だけ鳴らさない（10437行〜）

- 10440: `getAlexaMute` — 日ごとに止めた日は、モードに入ったときの呼び出しも止める。過ぎた日付は保存のときに捨てる。
- 10441: `pruneAlexaMute`
- 10442: `alexaDayMuted`
- 10443: `alexaItemMuted`
- 10444: `setAlexaDayMute`
- 10445: `setAlexaItemMute`
- 10447: `alexaReservations` — サーバに預けるのは、止めていないものだけ
- 10449: `alexaReservationsAll` — これから ALEXA_PLAN_DAYS 日ぶんの「鳴らす予定」を作る（古い順・止めたものも含む）
- 10484: `alexaPlanHash`
- 10486: `alexaSyncPlan` — サーバへ預ける。中身が前と同じなら送らない
- 10511: `alexaServerStatus` — 🩺 サーバーの状態（預かっている予約・最後に時報が動いた時刻・最近の記録）。URL や認証は返ってこない
- 10526: `alexaSrvOutdated`
- 10531: `alexaFmtMin`
- 10533: `alexaRecentInterval` — 最近の時報の間隔（直近3回の差の真ん中）。サーバーの interval は直近12回の真ん中なので、cron を直してもしばらく古い間隔のまま
- 10538: `alexaCronHealth`
- 10553: `alexaSrvBox`
- 10599: `alexaMuteSection` — 🔇 日ごと・1件ずつ止める画面（⏰ 時刻で鳴らす の中）
- 10651: `alexaMaybeSyncPlan` — 起動後と1分ごとの見回りから呼ぶ（変わっていなければ何も送らない）
- 10653: `alexaRefPicker` — トリガーを選ぶ小さな部品（予定・就寝・定期ルーティンで共用）。値は {t,lead} か null
- 10674: `renderAlexaPanel` — 🔊 Alexa連携の設定。トリガーを作り、モード・予定・就寝目標などから選ぶ
- 10863: `renderSaveHistoryPanel` — 🕘 最近の保存（直前10件）。いちばん新しいものから1つずつ戻せる。
- 10893: `renderSettingsHub`

### 予定・タスクの横断検索（10950行〜）

- 10953: `collectSearchItems` — パターン／目標／TODO）を示して、その設定画面へ直接ジャンプできる。
- 11019: `renderScheduleSearch`
- 11071: `renderScheduleHub`
- 11098: `routineSetAllDone` — パターン予定に連動したルーティン（セット/単体）が完了しているか（グレーアウト判定用）
- 11106: `normLinkName` — 絵文字・記号・空白は無視して、文字と数字だけで完全一致を見る。
- 11107: `autoLinkRoutine`

### パターン予定の「この日は非表示」↔ 連動ルーティンの「除外」を揃える（11115行〜）

- 11118: `patternLinkedItemIds` — 対応づけは連動ルーティン（明示・自動どちらでも）。起床・就寝・シフト連動は対象外。
- 11125: `patternsLinkedToItem`
- 11127: `patternRoutineDay` — 連動ルーティンが記録される日（planBlockDone と同じ決め方）。非表示中でも求められるようにする
- 11137: `syncPatternHideToRoutines` — パターンを非表示／戻したら、連動ルーティンの除外も合わせる
- 11150: `syncRoutineExcludeToPatterns` — まとめ連動は「全部の項目が除外されたら非表示」（1つでも戻れば表示に戻る）。
- 11166: `patternLinkDone`

### ✓ 実績に出さずに「やった」印だけ付ける（11176行〜）

- 11180: `planDoneKey` — 通常の予定＝uid、パターン予定＝所有日(ovDate)に patternUid を記録する。
- 11186: `planDoneDay`
- 11187: `isPlanMarkedDone`
- 11191: `setPlanMarkedDone`
- 11199: `eventReflected` — 通常の予定が実績に反映済みか（実績に fromEventUid=この予定 のレコードがあるか）
- 11205: `planBlockDone` — 定期ルーティン=所有日でチェック済み／シフト=勤務時間入力／パターン=連動ルーティン完了／通常の予定=実績に反映済み
- 11225: `planRefPassed` — endMin は表示上の終了（日跨ぎでクリップ済み）。終日は日付が変わるまで過ぎない扱い。

### 日スケジュール（予定 vs 実際・0〜24時）（11235行〜）

- 11236: `renderDaySchedule`
- 11725: `attachScheduleGestures` — 予定タブ「日」のジェスチャー：単一指の左右スワイプで前後日、2本指ピンチで1時間の高さ調整

### 週カレンダー（11773行〜）

- 11774: `renderWeekCalendar`

### 月カレンダー（11858行〜）

- 11859: `renderMonthCalendar`

### やることリスト（重要度×緊急度マトリクス）（11903行〜）

### ✅ TODO：「やること」と「やりたいこと」を分けて持つ（11904行〜）

- 11911: `todoKindOf`
- 11912: `todoKindDef`
- 11913: `todoListOf`
- 11915: `getTodoSecOpen` — 開閉状態（両方ともたためる。閉じても件数は見える）
- 11922: `saveTodoSecOpen`
- 11923: `toggleTodoSec`
- 11925: `todoDraft` — 追加欄の入力は「やること」「やりたいこと」で別々に持つ
- 11930: `renderTaskMatrix`
- 11937: `todoSectionCard`
- 12002: `todoItemBox` — TODO 1件ぶんの箱（やること・やりたいこと どちらも同じ中身）

### 買物リスト（食品／消耗品／欲しい物 でタグ分け・内容編集可）（12149行〜）

- 12151: `shopCatOf`
- 12152: `shopCatLabel`
- 12154: `renderTaskList` — opts.onlyCat＝選んでいる分類（上のタブ）のものだけ並べる（🛒買物モード）。タブには未購入の数を出す

### 予定追加・編集モーダル（12274行〜）

- 12275: `renderAddEventModal`
- 12688: `parseAIJson` — AI応答からJSONを頑健に取り出す（```フェンス除去＋最初の{…}を抽出）

### AIスケジュール提案（12695行〜）

### AI呼び出し共通（api.php・テキスト応答）（12696行〜）

- 12697: `callAIText`

### AI呼び出し（画像つき・api.phpへimage/base64を送る）（12711行〜）

- 12712: `callAIVision`
- 12727: `chatHistoryText` — 会話履歴を1つのテキストにまとめる
- 12731: `runAICoach` — AIコーチ：朝の一手 / 夜の振り返り（タップ時のみ生成・その日分をキャッシュ）
- 12765: `saveRewards`
- 12767: `customTodoDoneCount` — 定期ルーティンの累計達成回数（全日でチェックされた回数）
- 12769: `fmtDur` — 所要時間の表示（ミリ秒 → 「1時間5分」等）
- 12773: `ctTimerState` — 計測中＝startTime あり・endTime なし／中断中＝paused:true（startTime なし・segs あり）／完了＝checked（segs があれば du…
- 12774: `ctSegsMs`
- 12775: `ctElapsedMs`
- 12782: `startCustomTodoTimer`
- 12786: `pauseCustomTodoTimer`
- 12789: `stopCustomTodoTimer`
- 12795: `cancelCustomTodoTimer` — 計測をなかったことにする（中断中・計測中から）
- 12797: `ctTimerStatus` — 計測中・中断中の1行（経過・ここまで）。それ以外は null
- 12801: `ctTimerColor`

### ⏸ 中断の記録と編集（12802行〜）

- 12804: `ctRecSegs` — 中断＝区間と区間のあいだ（前の区間の終わり〜次の区間の始まり）。別に保存はせず、区間から出す。
- 12808: `ctPauses`
- 12812: `ctSegDraftOf` — 編集用の下書き。最初の開始が vd の翌日なら nd（翌日）を付ける
- 12814: `ctHm`
- 12815: `ctHmDiff`
- 12816: `ctSegSplit`
- 12819: `ctDraftTotals`
- 12823: `ctSaveSegDraft` — 下書きを保存する：時刻を順に並べ（前より早ければ翌日）、区間・中断・完了の状態を組み直す。エラーなら文を返す
- 12851: `ctSegListBox` — 計測と中断の並び（詳細画面の表示用）。中断が無ければ何も出さない

### ✏️ 計測中のまま開始時刻を直す（始め忘れ・押し遅れ）（12864行〜）

- 12867: `ctAdjustStart` — hm＝"HH:MM"。いまより後になる時刻は前日とみなす。エラーなら文を返す
- 12879: `openCtStartEdit`
- 12882: `ctStartChip` — 計測中の行に出す「HH:MM 開始 ✏️」。計測中でなければ null
- 12892: `appendModeOverlayModals` — モード画面（生活モード・セルフモード・睡眠前）の上に重ねるモーダル。定期ルーティンの行をタップしたときの詳細・編集と、開始時刻の修正
- 12903: `renderCtStartModal`
- 12933: `ctTimerControls` — ▶ 開始／⏸ 中断＋⏹ 終了／▶ 再開＋⏹ 終了 のボタン（定期ルーティンタブ・モード画面・ウィジェット・詳細で共用）
- 12949: `dayHasAlcohol` — その日にアルコールを摂取したか（翌日開始の飲酒は翌日側にカウント）
- 12955: `alcoholFreeStreak` — 休肝日の連続日数（今日から遡って、飲酒のない日が連続する数）。記録開始日より前は数えない。
- 12963: `anyAlcoholHistory` — 「昨日は飲まなかった」朝の振り返りカード（飲む人向け・午前〜昼に表示）
- 12964: `soberMorningCard`

### 🚱 休肝日の計画（家飲み・会社帰りの買物対策）（12990行〜）

- 12994: `getSoberCfg`
- 12995: `setSoberCfg`
- 12996: `saveSoberCfg`
- 12997: `soberPlanned`
- 12998: `setSoberPlanned`
- 13000: `soberRemindMin` — 声をかける時刻（その日の0時からの分）：勤務がある日は勤務の終わり（＝会社を出る時刻）、休みの日は設定の時刻
- 13005: `soberMsg`
- 13007: `soberWeekStats` — 今週（月〜日）の状況
- 13014: `soberMonthSaved` — 浮いたお金（今月：飲まなかった日×1日あたりの金額）
- 13018: `soberWeekCard`
- 13072: `soberBadge` — 休肝日◯日達成のバッジ（ヴィジェット・予定用）

### 未来投資（短期の衝動を我慢＝未来の自分への投資として記録。回数＋節約額を蓄積）（13077行〜）

- 13090: `getInvestActions`
- 13091: `saveInvestActions`

### 💰 モード画面の未来投資（13092行〜）

- 13094: `getModeInvestCats` — モードごとに「どの分類の行動を出すか」を選び、その画面から1タップで記録する（記録先は達成→未来投資と同じ）
- 13095: `saveModeInvestCats`
- 13096: `investCatList`
- 13097: `modeInvestCatsOf`
- 13098: `toggleModeInvestCat`
- 13100: `renameModeInvestCat` — 分類の名前を変えたら、モードの選択も新しい名前に付け替える（その名前の行動がもう残っていなければ）
- 13102: `appendModeInvest`
- 13134: `logInvest`
- 13137: `moveInvestLog` — 記録の日付/時刻を修正（別の日への移動にも対応）。oldT で対象を特定し、newDsへ移す。
- 13147: `investListOn`
- 13148: `investCountOn`
- 13149: `investCountRange`
- 13150: `investTotal`
- 13151: `investAmountOn`
- 13152: `investAmountRange`
- 13153: `investAmountTotal`
- 13155: `allInvestLogs` — これまでの未来投資すべて（新しい順）。各要素 {ds, t, label, cat, amount}
- 13162: `removeInvestLog` — 未来投資エントリを削除（日付＋タイムスタンプで特定・最初の一致を1件）

### 未来投資の「貯金」：累計投資額 − ご褒美で使った額（13167行〜）

- 13168: `getInvestSpends`
- 13169: `saveInvestSpends`
- 13170: `investSpentTotal`
- 13171: `investBalance`
- 13172: `addInvestSpend`
- 13174: `migrateResistsToInvest` — 旧「我慢(resists)」データを investments（🍺飲酒・¥0）へ一度だけ移行

### if-thenプラン（実行意図：「〜のとき→〜する」）（13187行〜）

- 13188: `getIfThenPlans`
- 13189: `saveIfThenPlans`
- 13190: `ifThenActiveNow`
- 13197: `ifThenCondLabel`
- 13204: `ifThenPlanCard` — if-thenプランの管理カード（動機づけ面談タブに設置）

### 飲みすぎ防止：飲酒の影響の可視化（13273行〜）

- 13275: `alcoholImpactStats` — 飲酒日の翌日 vs 休肝日の翌日の平均スコア・睡眠を集計
- 13290: `alcoholKcalRange` — 直近days日の「アルコール由来カロリー」（純アルコール7.1kcal/g）

### 純アルコール量(g)の集計＋上限設定（13291行〜）

- 13292: `pureAlcoholG`
- 13293: `pureAlcoholRangeG`
- 13295: `alcGaugeMiniCard` — 純アルコール量の簡易ゲージ（ウィジェット用・閲覧のみ）

### 次に飲みに行く予定（計画飲酒：次の飲酒日を先に決めて、それまでの目標にする）（13315行〜）

### 🩹 次にケアをする日（v15.83）：同じ仕組みを「種類」で分けて使う（drink＝飲みに行く／care＝ケア）（13316行〜）

- 13348: `npDayLabel` — 日付＋曜日（例：11/28(土)）。外飲み・ケア・温泉のカードで使う（v15.95）
- 13353: `npCycleDate` — 起点の種類 k の日付 ds から見た、種類 o のサイクル上の日（k→o が順に何個先か × 2週間）
- 13355: `npNextCycle` — 過ぎた日から6週間ずつ進めて、今日以降で最初の日
- 13357: `npSetDate` — 日付だけ入れ替える（別の機会なので予定との結びつきは切る。前の予定は残る）
- 13360: `npCycleAligned` — （6週間ずれた分は同じ並びとみなす。例：ケア11/20・温泉12/4・外飲み12/18 は、どのカードから見てもそろっている）
- 13362: `npAlignCycle`
- 13371: `npCycleRow` — カードの下に出すサイクルの行：3つの日付を日付順に並べ、そろっていなければ「そろえる」ボタン
- 13383: `npGet`
- 13384: `npSave`
- 13385: `getNextDrinkPlan`
- 13386: `saveNextDrinkPlan`
- 13387: `getNextCarePlan`
- 13388: `saveNextCarePlan`
- 13389: `getNextOnsenPlan`
- 13390: `saveNextOnsenPlan`

### 🍺🩹 予定 ↔ 予定タブ（13391行〜）

- 13394: `npEnsureId` — 時刻だけだと同じミリ秒に作り直した予定が前の予定と同じidになってしまうので、乱数を足す
- 13396: `npEvents` — この予定から作った予定（単発＋繰り返し）。予定側の ndId で結びつく
- 13405: `nextDrinkEvents`
- 13407: `npOpenAsEvent` — 「📅 予定に追加」：予定タブの追加画面を、その日・夜の時間で開く
- 13424: `openNextDrinkAsEvent`

### 🔗 すでに入れてある予定を、この予定に結びつける（13425行〜）

- 13427: `ndCandidateEvents` — 候補＝今日以降の単発の予定（繰り返しは1回ぶんを指せないので出さない）
- 13439: `npLinkEvent` — 結びつける：予定に ndId を付け、こちらの日付もその予定の日に合わせる
- 13447: `linkNextDrinkEvent`
- 13449: `unlinkNextDrinkEvent` — 結びつきだけ外す（予定そのものは消さない）
- 13454: `renderNdPickModal`
- 13480: `goToNextDrinkEvent` — その予定を予定タブで開く
- 13484: `syncNextDrinkFromEvent` — ① 予定を動かした → 結びついている飲み予定／ケアの日の日付も合わせる。変えたときは「どれを・何日に」を返す
- 13495: `nextDrinkCard` — ウィジェットでもアルコールタブでも同じものを出す（作った予定もそのまま見える）
- 13496: `nextCareCard`
- 13497: `nextOnsenCard`
- 13498: `nextPlanCard`

### 気持ち（外飲みの引き金）の記録と集計（13596行〜）

- 13598: `moodLabel`
- 13599: `logUrge`
- 13600: `urgeMoodCounts`
- 13602: `urgeTriggerCard` — 🔎 飲みに行きたくなる引き金カード（気持ちの集計）。データが無ければnull。アルコールタブに設置
- 13622: `alcLimitDay`
- 13623: `alcLimitWeek`
- 13624: `saveAlcLimit`

### クーリングオフ・タイマー（外飲みの衝動を◯分待つ）（13625行〜）

- 13626: `coolOffRemainMin`
- 13627: `startCoolOff`
- 13628: `clearCoolOff`
- 13630: `coolOffCard` — クーリングオフ状態カード（進行中／経過後）。飲酒タブ・ヴィジェットで使用

## 根本解決の習慣機能（誤魔化さず・我慢に頼らず、普段から習慣づける）（13653行〜）

- 13656: `getLifeVision` — ① なりたい自分／減酒する理由（常に見える動機づけ）
- 13662: `saveLifeVision`
- 13663: `hasLifeVision`
- 13679: `getNightRitual`
- 13683: `saveNightRitual`
- 13684: `ritualDoneOn`
- 13685: `toggleRitualStep`
- 13686: `ritualCompleteOn`
- 13687: `ritualDoneCountOn`
- 13688: `ritualStreak`
- 13691: `getConnectGoal`
- 13698: `getConnectTags`
- 13699: `saveConnectGoal`
- 13700: `isConnectInvest`
- 13703: `upcomingEvents` — 日をまたぐ予定は最初の1回だけ（継続表示ぶんは重複させない）
- 13715: `moveConnectPlanRef` — （予定側は編集してもuidを変えないので、日付だけ追いかければ結びつきは切れない）
- 13724: `dropConnectPlanRef` — 予定を消したとき、その予定を指している🫂つながる予定の参照も片付ける
- 13733: `resolveConnectPlan` — 保存済みつながり予定の参照 {ds,uid} から実際の予定を解決（削除済みならnull）。旧形式(text)はそのまま
- 13734: `connectPlanLabel`
- 13735: `connectCountOn`
- 13736: `connectCountRange`
- 13738: `allConnectLogs` — これまで記録した全つながり（新しい順）。各要素 {ds, t, label}
- 13744: `mondayOfDS`
- 13746: `connectCountThisWeek` — 今週（月曜起点）のつながり回数
- 13748: `connectWeeklyStreak` — つながり目標を「週◯回」達成した連続週数
- 13757: `weeklyReviewStats` — 週次ふりかえり用：直近7日の心の調子（メンタル）平均・引き金トップ・つながり回数

## 動機づけ面談（MI）ベースの機能（13766行〜）

- 13770: `getMotivation` — ① 動機のものさし（重要度・自信度ルーラー）— 日ごとに記録
- 13771: `setMotivation`
- 13773: `motivationTrend` — 直近days日で記録のある重要度・自信度の推移
- 13795: `getCTJournal`
- 13796: `saveCTJournal`
- 13797: `addCTEntry`

### カード：動機のものさし（重要度・自信度ルーラー）（13798行〜）

- 13799: `motivationRulerCard`

### カード：チェンジトーク・ジャーナル（13857行〜）

- 13858: `changeTalkJournalCard`
- 13905: `recentChangeTalk` — 飲みたくなった時に出す“自分の言葉”を数件返す（最近＋ランダム）

### ④ 心の天秤（両価性の整理：飲み続ける/減らす の 良い点・コスト）（13906行〜）

- 13907: `getDecisBalance`
- 13908: `saveDecisBalance`
- 13909: `decisBalanceCard`

### ⑤ 大切にしたい価値（価値と現状のズレ＝MIの中核）（13943行〜）

- 13945: `getMIValues`
- 13946: `saveMIValues`
- 13947: `valuesCard`

### ⑥ 変化の計画書（Change Plan：準備が整ったら1枚に）（13979行〜）

- 13980: `getChangePlan`
- 13981: `saveChangePlan`
- 13983: `changePlanDeclaration` — 変化の計画書から「わたしの宣言」文を生成（未記入ならnull）
- 13985: `declarationCard` — 「わたしの宣言」カード（今日ヴィジェット用）。宣言があれば表示、なければ書くよう促す
- 14013: `applySoberChangePlan`
- 14025: `restorePrevChangePlan`
- 14030: `changePlanCard`

### カード②：飲まない夜のルーティン（毎晩チェック。飲酒という夜の習慣を別の流れに置き換える）（14077行〜）

- 14078: `nightRitualCard`

### カード③：つながり習慣＋週次ふりかえり（孤独＝外飲みの根っこ、を人とのつながりで満たす）（14131行〜）

- 14133: `connectHabitCard` — opts.onOpen：「週次ふりかえりを開く」を押したときの移り方（モード画面から開くときは画面を閉じてから）／opts.peek：プレビュー中は記録のボタンを押せない
- 14368: `goalNodeDone` — 目標ノードが達成済みか（範囲一日目標は当日のdailyDoneで判定）
- 14374: `goalPeriodAchievedCount` — 例：daily → 今日の目標を全部達成した日数、weekly → 週間目標を全部達成した週数。
- 14383: `goalRewardOf` — 🎁 目標に付けたご褒美（trigger {type:'goal', id}）。目標の設定画面から付け外しする
- 14384: `setGoalReward`
- 14390: `removeGoalRewards`
- 14392: `gtSubtreeIds`
- 14395: `rewardStatus` — 旧データ（trigger無し・daysのみ）は連続日数として扱う。
- 14440: `buildScheduleContext` — スケジュール提案の入力コンテキスト（データ部分）を組み立てる
- 14473: `schedColorCtx` — 🎨 予定の色の意味（設定で名前を付けた色だけ）。AI が提案に色を付けるときに使う（v15.93）
- 14475: `schedNormColors` — 提案の色をそろえる：一覧にない色は外す。前の提案で自分で選んだ色は、同じ名前の予定に引き継ぐ
- 14481: `runAISchedule`
- 14496: `aiScheduleChatSend` — スケジュール提案の対話（要望を反映して提案を更新）

### TODOデータ管理（14513行〜）

- 14514: `getTodo`
- 14517: `setTodo`
- 14524: `toggleExclude`

### TODO並び順管理（14533行〜）

- 14534: `getOrderedTodoItems`
- 14544: `moveTodoItem`

### たまにやること（N日/N週/Nヶ月ごとのカスタムTODO）（14554行〜）

- 14555: `saveCustomTodos`
- 14560: `pastVerFor` — 各要素 {until:'YYYY-MM-DD', snap:{...変更前の全フィールド}}。ds<=until の最も内側(=until最小)を採用。
- 14569: `freezePastVersion` — 本日すでに凍結済みなら何もしない（過去は最初の変更前を保つ）。
- 14577: `customTodoCfgFor`

### ⏸ 定期ルーティンの休止（14600行〜）

- 14603: `ctPauseOn` — 期間で持つので、再開しても休止前の記録や間隔の数え方（開始日からの周期）は変わらない。
- 14604: `ctPausedNow`
- 14606: `applyCustomTodoPauses` — まとめて休止・再開（休止の選択→確定から）。保存とAlexaの予約の送り直しは1回だけ
- 14616: `customTodoDue`
- 14653: `dueCustomTodos`
- 14656: `moveCustomTodoDay` — 内容の上書き（時刻・名前・メモ）は引き継ぐ。完了状態は引き継がない（未実施で移動）。
- 14676: `customTodoOccurrence` — 完了/除外済みの過去回は繰り越さない（最新回のみ対象）。
- 14711: `dismissPastUnchecked` — **この完了で除外した日の一覧を返す**（完了を取り消したときに元へ戻すため）。
- 14727: `restorePastSkipped` — 完了を取り消したとき：その完了でまとめて除外した過去回を元に戻す（自分で「除外」した回は触らない）
- 14739: `ctFromDoneOk` — 曜日指定（毎週◯曜）と毎月◯日は日付そのものに意味があるので、カレンダー固定のまま。
- 14747: `reanchorCustomTodo` — 実施した日を新しい起点にする（reschedules に auto セグメントを積む）。直近12件だけ残す
- 14761: `unanchorCustomTodo` — 実施を取り消したら、その日を起点にしたぶんも取り消す（ひとつ前の起点に戻る）
- 14770: `completeCustomTodo` — 実施を記録する（すべての完了はここを通す）。fromDone の項目はこの日を新しい起点にする
- 14777: `completeCustomTodoCarry` — 繰り越しを実施した記録（今日ぶん）を作る。除外した過去回を skipped に残す
- 14782: `uncheckCustomTodo` — 完了の取り消し（チェック式・時間計測式の共通処理）。まとめて除外した過去回も戻す
- 14793: `customTodoTimeFor` — 曜日別の時間（さらに直で分けられる）があれば優先、なければ基本の timeH/timeM。
- 14825: `customTodoSpan` — tt(customTodoTimeForの戻り値)から [startMin, endMin] を得る。終了未設定は既定12分。
- 14834: `customTodoIntervalLabel`
- 14856: `nextCustomTodoDate`

### TODOタブ（14867行〜）

- 14870: `prevDay` — 日付を1日前に戻す
- 14878: `isTodoDone` — 指定アイテムが指定日に完了しているか
- 14894: `calcStreak` — 指定アイテムの連続達成日数（vdの日まで何日連続か）
- 14905: `renderTodo`

### たまにやること（N日/N週/Nヶ月ごと・曜日/シフト連動）タブ（15219行〜）

- 15220: `renderOccasional`

### アルコールタブ（15368行〜）

- 15370: `tastingDetailBox` — お酒の記録の中身（1日の一覧でも、まとめの一覧でも同じ見た目で出す）

### 🍶 お酒の記録の一覧（日をまたいで全部見返す）（15387行〜）

- 15389: `allTastingNotes` — 記録のある1杯だけを集める。{ds, drink, t}
- 15394: `tastingSearchText`
- 15398: `sortTastingNotes`
- 15406: `renderTastingLogCard`
- 15448: `tastingLogBody` — 一覧の中身だけを描き直す（検索を打つたびに画面全体を作り直さないため）
- 15490: `renderAlcohol`
- 15691: `getSoberTime`
- 15705: `removeDrink`
- 15715: `adjustDrinkWater` — 飲酒項目ごとの水分（1単位=100ml=0.1L）を増減し、飲水量(d.water)にも反映
- 15728: `recordEnd`
- 15729: `clearEnd`

### 追加・編集モーダル（15731行〜）

### 🍶 お酒の記録（テイスティングノート）（15732行〜）

- 15745: `tastingOf`
- 15746: `hasTasting`
- 15748: `roundHalf` — 星の値は0.5刻み（0.5〜5.0の10段階）。範囲外・半端な数はここでそろえる
- 15751: `cleanTasting` — 「お酒との近さ」はノンアル（度数0%）のときだけの項目なので、度数が入っていれば落とす。
- 15760: `starsLabel` — 文字で書くときは「★4.5」。0.5刻みなので星の数だけでは半分を表せないため数で添える
- 15761: `nearLabel`
- 15764: `starPicker` — 同じ値をもう一度押すと消す。onPick を渡さなければ表示だけ（読むだけの場所で使う）
- 15783: `renderAddDrinkModal`
- 15939: `renderEditEndModal`

### ログタブ（15958行〜）

### 分析ハブ（サブタブ：日次・週次／睡眠／トレーニング／総合分析／AI分析）（15959行〜）

- 15961: `dayRoutineStats` — その日のルーティン達成状況（除外を除いた実達成率）
- 15972: `heatColor`
- 15981: `overallDoneOnDay` — その日、除外を除く全ルーティンを達成したか

### ストリーク（連続達成）＋保護（月1回まで未達成を許容）（15987行〜）

- 15991: `computeStreakProtected` — あれば1回だけ許容して継続（保護日は日数に加算しない）。
- 16007: `currentOverallStreak` — 現在の連続達成（今日が未完了でも「まだ失敗ではない」ので昨日から数える）
- 16013: `bestOverallStreak` — 直近days日での最長連続（保護ルール込み・振り返り用）
- 16024: `maybeCelebrateStreak` — マイルストーン到達をお祝い（達成時に一度だけ）

### 達成ハブ（達成・未来投資）（16033行〜）

- 16034: `renderAchieveHub`

### if-thenプランニングハブ（実行意図：つまずく場面の先手を決めておく）（16044行〜）

- 16045: `renderIfThenHub`

### つながりハブ：つながり習慣＋週次ふりかえり（16054行〜）

- 16055: `renderConnectHub`

### 動機づけ面談（MI）ハブ：動機のものさし＋チェンジトーク・ジャーナル（16065行〜）

- 16066: `renderMotivationHub`

### 未来投資パネル（我慢／未来につながる行動を回数・金額で集計）（16082行〜）

- 16083: `renderInvestPanel`
- 16284: `investSpendCard` — 🎁 貯金を使う（ご褒美で使った額を残高から引く）カード。達成サブタブに設置
- 16325: `renderAchievement`

## 📈 履歴（分析タブ）：睡眠とトレーニングを過去にさかのぼって見る（16526行〜）

- 16529: `miniBars` — 小さな棒グラフ。arr=[{ds,v,t}] を古い順に。zero:true で0起点、false なら最小値の少し下を底にする
- 16552: `histPeriodRow` — 期間の切り替え（7日/30日…）
- 16564: `histStatCells` — まとめの数字を横並びに。cells=[[値,ラベル,色],…]
- 16572: `histChips` — 指標の切り替えチップ

### 🛏 睡眠履歴（16583行〜）

- 16585: `sleepHistBars`
- 16593: `renderSleepHistory`

### 🏋️ トレーニング履歴（16635行〜）

- 16637: `trainHistBars`
- 16644: `goToTrainingDay`
- 16645: `renderTrainHistory`
- 16742: `renderAnalysisHub`
- 16775: `modeStatPeriod` — 未来の日は含めない（1日あたり平均が薄まらないようにするため）。
- 16806: `periodRangeTabs` — 期間の切替タブ（1日／1週間／1ヶ月）と ‹ › のナビ。分析カードで共用する。
- 16813: `periodNavRow`
- 16828: `modeSessionListBox` — 期間の端で切れたセッションは（前から）／（先へ）を添えて、途中で切れていることが分かるようにする。
- 16857: `modeCheckBox` — 🩺 記録の点検：重なりが見つかったら知らせる（直し方は点検画面でひとつずつ選ぶ）。無ければ null
- 16874: `renderModeStatCard`
- 16996: `modeDayMetrics`
- 17007: `modeConditionInsights`
- 17031: `renderModeInsightCard`
- 17060: `renderModeDaySection` — 日別セクション：1日1行の24時間帯（いつどのモードだったか）。タップでその日の内訳を展開。
- 17111: `renderSelfLogCard` — 回数・合計/平均の所要時間・心の調子の before→after・直近のメモを表示する。
- 17167: `renderLog`

### 分析タブ（17270行〜）

### 週次レポート（17271行〜）

- 17273: `renderWeekly` — 週の推移（元・週次分析）。日次ログに統合したので、外枠の余白は持たせない。
- 17446: `renderScoreTrend` — 体調スコアの推移（時系列）カード。30日/12週/12ヶ月で平均スコアの変化を表示
- 17543: `anaBlockOf`
- 17545: `anaScoreModel`
- 17559: `anaDayScore`
- 17560: `anaLogAdj`
- 17562: `anaTCrit` — t分布の両側95%点（表を直線で補間）
- 17568: `anaDesc`
- 17576: `anaLevel`
- 17578: `anaCompare` — 2グループの平均の差（a−b）。ばらつきが0でも割れるよう、分散の下限を 0.25（標準偏差0.5点）に置く
- 17585: `anaLevelChip`
- 17589: `anaSigned`
- 17591: `anaVerdictRow` — 比べた結果の1行（「AはBより +0.8点」＋信頼度）
- 17601: `anaGroupRows` — グループごとの平均（棒）と95%の範囲（細い線）。3件未満の行は薄くして「少ない」と出す。
- 17618: `anaGroupCard`
- 17633: `anaPrevDs`
- 17634: `anaHasDay`
- 17635: `anaShiftOf`
- 17636: `anaModeHoursFirst`
- 17663: `anaFactorDef`
- 17665: `anaInv` — 小さな行列の逆行列（ガウス・ジョルダン）。p は十数個まで
- 17677: `anaDayTable` — 日ごとの表（y＝その日の体調、x＝各要因）。days を指定すると直近その日数だけ
- 17690: `anaModel` — リッジ回帰。戻り値 {n, effects:[{k,label,icon,how,unit,beta,se,t,level,eff,effSe,nObs,impact}], re…
- 17744: `anaBestModel`
- 17770: `anaThreshold` — 差がいちばんはっきりする値を探す。たくさんの値を試すぶん偶然の差が出やすいので、t を 1.25 で割って厳しめに判定する。
- 17786: `anaThresholdText`
- 17792: `anaEffectText` — 1行の説明（「1時間多く眠ると +0.8点」）
- 17797: `anaFoods` — 品目が多いほど偶然大きな差が出るので、両側4日以上ある品目だけ・差は日数に応じて小さめに見積もる（×n/(n+6)）。
- 17815: `anaFoodCard`
- 17845: `saveAnaChanges`
- 17846: `addAnaChange`
- 17851: `removeAnaChange`
- 17852: `anaChangeResult`
- 17870: `anaSummaryText` — AI に渡す「アプリで計算した分析結果」（AI には解釈と提案だけを頼み、傾向の読み取りはこちらの計算に揃える）
- 17905: `anaChangesCard`
- 17951: `anaNightModeMins` — 夜の時間帯（ds-1 の 18:00〜ds の 6:00）に重なったモードの分数
- 17956: `anaDayModeMins`
- 17958: `anaModesFrom`
- 17959: `anaWdAt`
- 17960: `anaCraveMax`
- 17991: `anaRecentDays`
- 17993: `anaDrivers` — 手前の原因：結果を「〇〇」にして同じ仕組み（リッジ回帰・信頼度）で調べる
- 18000: `anaChangePoint` — 変わり目：直近180日の〇〇の推移で、前後の平均の差がいちばんはっきりする日を探す（前後14日以上・t を2で割って厳しめに）
- 18031: `anaDriverValText`
- 18039: `anaFit` — 汎用の当てはめ（結果 y を列 X で説明）。列は標準化してリッジ（λ=1）。戻り値は列ごとの係数（元の単位あたり）と標準誤差
- 18056: `anaMediators` — 途中の変化（経路）の候補：その日の気分・飲酒欲求・体調状態（その日の記録のうち、その状態が付いた割合）
- 18072: `anaMediation` — a＝〇〇が途中の変化に与える影響、b＝途中の変化が体調に与える影響（〇〇もそろえる）、間接効果＝a×b（Sobel の標準誤差で信頼度）
- 18096: `anaByBlock` — 効く時間帯：時間帯ごとの体調（補正済み）を結果にして同じ要因で当てはめ、〇〇の効果を比べる
- 18108: `anaWhy` — なぜ？の中身を1回分まとめて計算（行を開いたときだけ・キャッシュ）
- 18117: `anaAskWhyAI` — 🤖 一般的な仕組み（AI）：記録で確かめたことはアプリが出し、AI には「一般に知られている仕組み」だけを書いてもらう
- 18132: `anaWhyBox` — 行を開いたときの「なぜ？」の表示
- 18199: `anaFactorDetail` — 行をタップすると、その要因のグループ別の平均（詳しい内容）が開く。
- 18213: `anaRankingCard`
- 18281: `renderAnalysis`
- 18619: `aiTagChip`
- 18620: `renderAIAnalysisCard`
- 18672: `buildAnalysisContext` — 総合分析の入力コンテキスト（データ部分）を組み立てる（初回分析・対話で共有）
- 18697: `buildModeContext` — AIに渡す「生活モード（時間の使い方）」の要約。1日平均・構成比・目標達成・日別内訳。
- 18721: `runAI`
- 18757: `aiAnalysisChatSend` — 総合分析の対話（データを踏まえた自由な質問応答）

### AIに質問（単体チャット）：アプリ内データを幅広く参照して事実ベースで答える（18771行〜）

- 18781: `qaNorm` — ④ 質問に期間（先月・9月・先週の土曜…）があれば、その期間の1日ごとの記録を詳しく渡す（qaRange）。
- 18784: `qaDsOf`
- 18788: `evRemindOf` — 時刻の無いもの（終日の予定・TODO・目標・時刻なしの定期ルーティン）は今までどおり時刻：remind={t:"HH:MM", note?}
- 18792: `fmtRemindBefore`
- 18794: `remindNorm` — 形をそろえる：relative＝「◯分前」の形（時刻だけの古い印は、予定の開始時刻 startMin との差にする）／そうでなければ時刻の形
- 18803: `remindBox` — o.defT()＝時刻の形で印を付けたときに入れる時刻・o.key＝どの欄か（data-remindkey）
- 18847: `ctRemindStarts` — 1つでもあれば「予定の時間／◯分前」で選べる。全部同じ時刻ならその時刻を返す（違えば null＝日によって変わる）
- 18854: `ctRemindRelative`
- 18855: `ctRemindStart`
- 18857: `remindStored` — 保存する形（メモが空なら note を持たない）。印なしは undefined（項目ごと消える）。relative＝◯分前の形で持つ
- 18859: `evRemindLabel`
- 18861: `qaEvText`
- 18865: `qaRecordDays`
- 18873: `qaRecords`
- 18912: `qaKeywords` — それが無いときだけ、ひらがなのかたまりを助詞で区切って使う
- 18925: `qaSearch`
- 18944: `qaRange` — 質問の期間：今日・昨日・今週・先週・今月・先月・今年・去年・M月・M月D日・M/D・N日前・N週間前・Nヶ月前
- 18968: `qaHitLine`
- 18970: `qaHitsBox` — 根拠の一覧（回答の下）：タップでその日へ。予定はその日の予定、ほかは日記
- 18990: `qaDateLine`
- 19020: `buildQAContext`
- 19046: `aiQAChatSend`
- 19068: `renderAIHub` — ✨は蓄積データからの総括、💬は個別の疑問。順に並べると「まず全体、次に深掘り」で読める。
- 19074: `renderAIQACard`
- 19087: `renderAIChat` — AIチャットUI（分析・スケジュール共用）

## エクスポート・インポート（全データ対応）（19115行〜）

- 19120: `downloadJSON` — iPhone の Safari は、押した直後に URL を消すと保存されないことがあるので、少し待ってから消す
- 19126: `exportData`
- 19130: `exportDataInner`
- 19138: `buildBackupPayload` — バックアップの中身（手動の書き出しと ☁️ConoHa 同期で共通）

## ☁️ ConoHa 同期（v15.69）：第1段階＝自動でサーバに預ける／第2段階＝別の端末（PCなど）で読み込む（19218行〜）

- 19225: `getSyncCfg`
- 19226: `setSyncCfg`
- 19227: `syncReady`
- 19228: `syncDefaultDevice`
- 19230: `syncMarkDirty`

### 双方向の同期（v15.70）：項目ごとの「最後に変えた時刻」を持ち、両方の端末で変えたときは新しいほうを残して混ぜる（19237行〜）

- 19242: `syncUnits` — 時刻は端末ごとに _syncstamps（{ユニット:変えた時刻}）。消したユニットも消した時刻を残す（消したことも新しいほうが勝つ）。
- 19261: `syncElKey` — 一覧の1件を見分ける鍵：uid → t（記録した時刻）→ 中身そのもの（食べたものの名前など）
- 19263: `syncElTime` — 一覧の並び：時刻のあるものは時刻順（翌日のものは後ろ）、ないものは入れた順
- 19268: `syncBuild` — ユニットから中身を組み立て直す（syncUnits の逆）
- 19287: `getSyncStamps`
- 19288: `saveSyncStamps`
- 19291: `syncStampNow` — 前に見たときと比べて、変わった・消えたユニットに今の時刻を付ける（はじめては基準を覚えるだけ）
- 19301: `syncStampSoon`
- 19303: `syncDupSig` — 重複を見分けるしるし：種類・名前と時刻（時刻のない記録は重複を見ない）
- 19310: `syncMerge` — 両方にあって違えば、新しく書き出したほうを残す。返す {p, stamps, fromL(この端末から採った数), fromS(サーバから採った数)}
- 19331: `_hex`
- 19333: `syncDeriveKeys` — 合言葉 → 暗号の鍵（端末の中だけ）とサーバに見せる値。どの端末でも同じ合言葉なら同じ値になる
- 19339: `syncAesKey`
- 19341: `syncStreamBytes`
- 19343: `syncEncode` — 形式："HS1"＋圧縮(1)/なし(0)＋IV(12)＋暗号文
- 19350: `syncDecode`
- 19357: `syncFetch`
- 19362: `syncErrMsg`
- 19364: `syncUpload` — 今のデータを送る。force＝別の端末の新しいデータがあっても、この端末の内容で上書きする（前の版はサーバに残る）
- 19391: `syncMeta`
- 19393: `syncDownload` — サーバのデータ（id があればその版）を取ってきて、中身を返す
- 19401: `syncMergeFromServer`
- 19418: `syncApply` — asChange＝この端末の変更として扱う（過去の版に戻したとき：戻した所に今の時刻を付けて、次に送ると他の端末でも勝つ）
- 19436: `syncPullInteractive`
- 19450: `syncPutArchive` — 年ごとに書き出した記録（アーカイブ）を ConoHa にも預ける（版とは別の、消えない場所。暗号化は同じ）
- 19460: `syncListArchives`
- 19461: `syncGetArchive`
- 19467: `syncViewRemote` — ConoHa の過去の版・年ごとの記録を「見るだけ」で開く
- 19473: `syncMergeArchiveInteractive`
- 19481: `fmtSyncTime`
- 19483: `syncAutoTick` — 毎分：変更があってから2分たったら送る（失敗が続くときは5分あける）
- 19492: `syncCheckRemote` — 開いたとき・画面に戻ったとき：サーバの方が新しければ読み込む（この端末に送っていない変更があれば聞く）
- 19508: `syncPeriodicCheck`

## 📨 Claude からの提案（限定書き込み・v15.78）：Muse が propose.php に置いた暗号化され…（19525行〜）

- 19533: `propUrl`
- 19534: `propFetch`
- 19538: `propLoad`
- 19539: `propSave`
- 19540: `getPropCache`
- 19541: `getPropDone`
- 19542: `markPropDone`
- 19544: `propPeriodKeyOk` — 期間キーがアプリの形か（pkParse で読めて、中身も正しい）
- 19555: `_propStr`
- 19556: `_propInt`
- 19558: `propCheckOp` — 1つの op を確かめて、受け付ける項目だけにした形を返す（だめなら {err}）。dup＝もうあるので反映しない
- 19608: `propShopDup` — 買物リストに同じ文面の、まだ買っていない項目があるか
- 19610: `propValidate` — 提案全体を確かめる → {ok, ops:[{op,dup}], reason, err}
- 19620: `propRefresh` — サーバの保留中の一覧を見て、新しい提案を取ってくる（同期のついで）
- 19644: `propItems` — 表示用：今のデータで確かめ直した提案の一覧（反映待ち）と、読めない・形が違うもの
- 19649: `propPickedColor` — 🎨 提案の予定に自分で選んだ色（提案ID→操作の番号→色。端末の中だけ・決めたら消す）（v15.94）
- 19650: `propDecide`
- 19689: `propDeleteBad`
- 19696: `propOpText` — 提案の1つの操作を読みやすく
- 19706: `proposalsCard` — ホームの「📨 Claude からの提案」カード（反映待ちがあるときだけ）
- 19736: `renderSyncPanel` — ⚙設定のカード
- 19855: `importData`
- 19878: `backupSummary`
- 19891: `applyBackupPayload` — バックアップの中身を今のデータに反映する（手動の読込と ☁️ConoHa から読み込むで共通。今のデータは上書き）

### バックアップの閲覧（読み取り専用・現在のデータは上書きしない）（19971行〜）

- 19973: `viewBackupFile`
- 19983: `viewBackupPayload` — バックアップの中身を「見るだけ」で開く（今のデータは保存も上書きもしない）。ファイルからと ☁️ConoHa から（過去の版・年ごとの記録）で共通
- 20021: `exitBackupView`
- 20030: `renderAddNapModal`
- 20079: `renderAddAwakeModal`
- 20121: `recentMedNames` — 過去に記録した薬名（よく使う候補）
- 20128: `renderAddMedModal`
- 20178: `renderTemptationModal` — 🚪 外に飲みに行きたくなったら押す「踏みとどまりボタン」
- 20312: `renderAddEjacModal`
- 20374: `renderEditSessionModal`
- 20425: `renderCustomTodoModal`
- 20711: `renderEditCheckTimeModal`

### 🕒 モードの時間を直すモーダル（20744行〜）

### 🕒 モードの時間を挿入するモーダル（20747行〜）

- 20749: `openModeInsert` — 記録し忘れた時間を後から埋めたり、長いモードの途中に別のモードを差し込む。
- 20762: `renderModeCheckModal` — 🩺 モードの記録の点検：見つかった問題をひとつずつ、どう直すか選ぶ
- 20833: `renderModeInsertModal`
- 20921: `openModeTimeEdit`
- 20930: `renderModeTimeModal`
- 21060: `renderEditTimerModal`

## 起動（21111行〜）

- 21200: `updateNowLine` — 現在時刻ラインだけを再描画なしで自動更新（30秒ごと）
