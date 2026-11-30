# CODEMAP-INDEX — health.html の関数・区切りの一覧（自動生成）

> **手で直さない。** `node tools/codemap-index.js` で作り直す（v15.101 時点・トップレベルの関数 1161 個）。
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
- 1179: `migrateOldSchedule` — 旧「予定」タブ（v8.3）のデータを新モデルへ移行

### 保存の共通ヘルパー（失敗を検知してユーザーに通知）（1210行〜）

- 1215: `safeSet`
- 1239: `flushStorage`
- 1245: `saveStorage`
- 1253: `getDaily`
- 1256: `setDaily`
- 1263: `getLog`
- 1266: `setLog`

## HTML生成ヘルパー（1278行〜）

- 1280: `h`
- 1301: `div`
- 1302: `btn`
- 1303: `span`
- 1304: `txt`
- 1306: `clockField` — 時刻入力（時計タイプ <input type=time>）。h:m を表示し、変更時 onSet(H,M) を呼ぶ。
- 1315: `workEndAbsH` — 実際の勤務の退勤（その日の0時からの時間・h）。「退勤は翌日」か、退勤が出勤以前なら翌日（＋24h）（v15.91）
- 1316: `workTimeField`

## BACグラフ（Canvas）（1325行〜）

- 1328: `bacGraphCard` — 📊 血中アルコール推移のカード（アルコールタブと🍶飲みモードで共通）。opts.noCfg＝体重・性別の設定を出さない
- 1421: `renderBACChart`

## 画面描画（1585行〜）

- 1591: `innerScrollViewKey` — 箱は「content からの位置（子の番号の並び）」で見分ける。別の画面に移ったときは戻さない（一番上から）
- 1592: `keepInnerScroll`
- 1609: `followActiveDay` — 自分で別の日を開いているときは動かさない
- 1615: `render`
- 1769: `updateHeaderDynamic`

### ヘッダー（1805行〜）

- 1807: `headerModeStrip` — ヘッダーの「今のモード」帯（日付の上に常時表示）。タップでそのモードの画面、🔀で切替画面。
- 1842: `renderHeader`
- 1954: `prevDate`
- 1961: `nextDate`

### ウィジェットの表示項目（ユーザーが表示/非表示を選べる）（1969行〜）

- 1995: `getWidgetSections`
- 1996: `wSecOn`
- 1997: `saveWidgetSections`
- 1999: `widgetOrder` — 表示順（保存済みの順＋未登録の新項目は末尾）
- 2006: `saveWidgetOrder`
- 2007: `moveWidgetSection`
- 2008: `widgetSectionLabel`

## 就寝リズム（就寝ドリフト対策）（2010行〜）

- 2013: `getSleepGoal`
- 2014: `saveSleepGoal`
- 2015: `sleepTol`
- 2016: `cdLeadMin`
- 2017: `windLeadMin`
- 2019: `sleepGoalByShift` — 睡眠目標が直別か（byShift または 連動先の睡眠パターンがbyShift）
- 2021: `bedTimeForShiftKey` — 各直の就寝時刻 {H,M}（連動パターン→byShift設定→共通の順）
- 2026: `bedTimeCommon`
- 2028: `syncWindPattern` — 寝支度パターンの時刻を「就寝目標−リード」へ自動同期（直別なら各直で）
- 2043: `sleepNightDay` — 就寝の「夜」を所有する日：午前中（0〜11時）はまだ前夜の続きなので前日を指す
- 2044: `windTargetNightMin`
- 2045: `windCountdownMin`
- 2046: `toNightMin`
- 2047: `bedFloatToNightMin`
- 2048: `fmtHM`
- 2050: `sleepTargetForDate` — その日の就寝/起床目標（直別が有効ならその日のシフトで、無ければ共通）
- 2056: `bedTargetNightMin`
- 2058: `recentBedNights` — 直近days夜の実就寝（夜基準分＋その夜の目標とのズレdev）。昨夜(=昨日のbedTime)から過去へ
- 2060: `bedDrift` — ドリフト（目標より遅い方向のズレdevが増えている＝diffが正）
- 2066: `bedStreak` — 目標±許容内に寝た連続夜数（その夜の目標で判定）
- 2068: `bedCountdownMin` — 今夜の就寝までの分（負=超過）。今日のシフトの目標で
- 2069: `windDownAt`
- 2073: `startWindDown` — 新しく記録したときだけ true を返す。
- 2082: `saveWindDownTime` — 0〜11時の指定は「その夜の翌日」＝日付をまたいだ深夜として扱う。
- 2094: `openWindEdit` — 🛏 寝支度の時刻を編集するUIを開く（いまの記録値を初期値にする）
- 2098: `goToSleepSettings`
- 2100: `sleepRhythmSettingsCard` — 就寝リズムの設定カード（設定画面に配置）。目標の入力フォーム
- 2174: `sleepRhythmCard` — 就寝リズムカード（full=生活記録：推移まで／compact=ウィジェット）※設定は設定画面
- 2300: `backupDaysAgo` — 最終バックアップからの経過日数（未実施は null）

## 🌙 睡眠前モード（寝支度を始めると全画面で起動する専用画面）（2307行〜）

- 2312: `routineGroupItems` — 指定グループ（例 "night" / "morning"）に割り当てたルーティン項目を、ルーティンと同じ並び順で返す
- 2319: `itemModes` — 表示するモードは複数選べる（modes:[…]）。mode は先頭のモード（旧版との互換のため一緒に持つ）
- 2320: `setItemModes`
- 2321: `routineItemsForMode`
- 2327: `routineModeSections` — 未所属の項目は最後に「その他」としてまとめる。 -> [{key,title,color,items}]
- 2340: `windDownChecklistItems`
- 2342: `toggleTodoQuick` — 汎用の「完了/未完了」トグル（チェック式・タイマー式の両対応。睡眠前モード用の簡易版）
- 2360: `sleepModeTick` — 時計を1分ごとに更新（睡眠前モード起動中のみ）
- 2365: `exitSleepMode`
- 2367: `sleepModeEntryCard` — 睡眠前モードの入口カード（寝支度中〜就寝記録まで表示）
- 2380: `renderSleepMode`

## 🧭 セルフモード（気分・状態の切り替え支援）— 睡眠前モードの汎用版（2513行〜）

## 🕒 ライフモード（常に1つの生活モードに属し、時間を記録する）（2526行〜）

- 2557: `isCareMode` — ケアモード（時間は計測するが「いつもの生活」ではないモード）かどうか
- 2558: `getLifeModes`
- 2564: `migrateModeOrder`
- 2576: `migrateSeikatsuMode`
- 2604: `saveLifeModes`
- 2605: `lifeModeDef`
- 2607: `migrateLifeModes` — 既存の保存済みモード一覧に、新しい既定モード（朝/飲み/睡眠前など）を不足分だけ補完
- 2609: `getModeLog`
- 2613: `saveModeLog`
- 2614: `currentModeSession`
- 2615: `currentLifeModeKey`
- 2618: `dayCutoffH` — 就寝を記録し忘れた場合の安全弁として、フォールバック時刻（既定12:00＝正午）以降は当日にする。
- 2621: `activeDay` — 起床を記録しないままでも、dayCutoffH（既定12時）を過ぎたら当日にする
- 2628: `nightDayOf` — その時刻の「夜」の日（就寝・中途覚醒を持つ日）と「朝」の日（起床を持つ日）。正午より前は前の晩の続き
- 2629: `wakeDayOf`

### 🔊 Alexa連携（2630行〜）

### 名前付きトリガー（2640行〜）

- 2642: `getAlexaTriggers` — 「照明を落とす」のように名前を付けて1つ作っておき、モード・予定・就寝目標などから選ぶ。
- 2643: `getAlexaModes`
- 2644: `getAlexaSleep`
- 2645: `alexaTrigger`
- 2646: `alexaTriggerReady`
- 2647: `newAlexaTriggerId`
- 2648: `addAlexaTrigger`
- 2649: `setAlexaTrigger`
- 2650: `removeAlexaTrigger`
- 2656: `saveAlexa`
- 2661: `migrateAlexaHooks` — 旧い形（モードごとにURLを直接持っていた）を、名前付きトリガーへ移す
- 2677: `alexaRelayUrl`
- 2678: `alexaUsingRelay`
- 2680: `alexaCall` — 叩く。done({ok,msg,body,status,blind}) で結果を返す（そのまま叩くときは blind=true＝結果が分からない）
- 2703: `alexaFireMode` — モードに入ったとき。起動直後の自動復帰では鳴らさない（開くたびに鳴ってしまうため）
- 2713: `switchLifeMode`
- 2722: `noteWakeOnLeaveSleep` — 夜中に🏠生活などへ一時的に移っただけ（トイレ等）では起床にしない（そのあと睡眠へ戻ることがあるため）
- 2732: `recordSleepAwakening` — 夜中に目が覚めて落ち込み・さみしいモードを使った時間は、眠れていない時間だから。
- 2791: `awakeDayOf` — 中途覚醒は「その夜の日」（就寝と同じ日）に持つ（v15.34。以前は目が覚めた朝の日）
- 2794: `noteAwakeOnCareEnter` — 手で先に押してあればそちらを使う。睡眠へ戻ると上で締め、朝などへ出たら起床なので消す。
- 2808: `getModeGoals` — モード別の「1日の目標時間（分）」。0/未設定なら目標なし
- 2809: `saveModeGoals`
- 2812: `modeGoalOf` — 古い形（数値ひとつ＝これ以上）もそのまま読めるようにしておく。
- 2818: `modeGoalMin`
- 2819: `modeGoalMax`
- 2820: `setModeGoal`
- 2827: `modeGoalStatus` — 目標に対していまどうか。以上／以下のどちらを外しているかまで返す
- 2833: `modeGoalLabel`
- 2839: `nonCareModes` — 既定モードにできるのは「いつもの生活」側のモードだけ（ケアは除く）
- 2840: `getDefaultMode`
- 2844: `modeUsesTags`
- 2845: `getModeTags`
- 2850: `saveModeTags`
- 2851: `currentModeTag`
- 2854: `setCurrentModeTag` — そこまでの時間を前のタグのまま残すため、セッションをその場で区切って新しく始める。
- 2862: `modeTagTotalsForDay`
- 2868: `modeTagTotalsForRange`
- 2869: `setDefaultMode`
- 2870: `ensureActiveMode`
- 2872: `gohomeComplete` — 帰宅ルーティン（gohomeグループ）が全て完了しているか。項目が無ければ完了扱い
- 2873: `endLifeMode`

### 🕒 モードの時間を直す（2874行〜）

- 2881: `modeSessionBounds` — その境目を動かせる範囲と、一緒に動く隣のセッションを返す
- 2899: `setModeSessionTime` — 実際に動かす。範囲外なら理由を返して何も変えない

### 🛏 寝支度スタート ↔ 🌙睡眠前モードの開始 を同じ時刻に保つ（2907行〜）

- 2912: `nightDayOfTs` — その時刻が「どの夜のもの」か。正午より前は前日の夜（深夜＝その夜の続き）
- 2914: `sleepprepSessionForNight` — その夜の睡眠前モードのセッション（いちばん新しいもの）
- 2920: `syncWindDownFromMode` — モードの開始を直した → 寝支度スタートも同じ時刻にする
- 2930: `syncModeFromWindDown` — 前後のモードとぶつかって動かせなかったときは、その理由を返す（記録自体は残す）
- 2947: `insertModeSession` — 終わりが「いま」に届くときは、その挿入が進行中のモードになる。
- 2981: `mergeAdjacentModes` — 隣が同じモードになったらつなげ、1秒未満の切れ端は捨てる（無駄な切り替えを残さない）
- 2998: `deleteModeSession` — 消したのが進行中なら、前のモードが進行中に戻る。

### 🕒 モードの記録の点検（3011行〜）

- 3020: `modeFixDefault`
- 3022: `modeOverDays` — 1日の合計が24時間を超えている日
- 3031: `modeLogProblems`
- 3057: `applyModeLogFixes` — 選んだ直し方を当てる。choices={問題id:選択肢}（省略は既定）。返り値＝直した件数
- 3093: `zeroModeSessions` — 1分未満で終わっている記録（一覧で「0分」に見えるもの）をまとめて消す
- 3094: `cleanupZeroModes`
- 3113: `resolveModeTime` — 0時をまたぐモード（睡眠など）でも「前日にする」のような操作が要らない。
- 3126: `nextModeAfter` — このモードを終えたら次に入るモード（ボタンに行き先を出すために使う）
- 3136: `nextModeLabel`
- 3138: `prevNonCareSession` — 進行中セッションより前にいた「ケアでない」モード（ケアを終えたら元いた生活へ戻すために使う）
- 3144: `finishLifeMode` — モードを終了する。次モードが決まっていればそこへ自動で切り替える（決まっていなければ既定モードへ戻る）
- 3158: `isPeek` — 時間は記録されず、モードを終える/切り替える操作はプレビュー中は出さない。
- 3159: `closePeek`
- 3165: `peekDisabled`
- 3175: `careQuickRow` — ケアを終えると直前のモードへ自動で戻るので、押しても居場所は失われない。
- 3194: `peekBanner`
- 3208: `openLifeMode`

### 自動切替（勤務シフト起点。手動切替は次の境界まで優先）（3225行〜）

- 3226: `autoModeKey`
- 3233: `saveAutoState`
- 3235: `autoModeTick` — 実行：勤務境界をまたいだら自動でモードを切替。true を返したら再描画が必要

## 🔔 セルフスイッチ・ナッジ（今の状態に合わせて切り替えを提案）（3255行〜）

- 3258: `getWakeGoal`
- 3259: `saveWakeGoal`
- 3260: `wakeGoalMinsFor`
- 3261: `moodCheckMin`

### 🔔 通知（切り替え提案）の項目と設定（3262行〜）

- 3286: `nudgeDef`
- 3288: `fmtMinLabel` — 分 → 「90分」「3時間」「1時間30分」
- 3289: `getNudgeRules`
- 3294: `nudgeOn`
- 3296: `nudgeNum` — その項目の時間設定（分）。未設定なら既定値
- 3301: `setNudgeNum`
- 3308: `setNudgeOn`
- 3310: `sleepNudgeLead` — 就寝の提案を出し始める「目標の何分前から」。未設定なら就寝リズムのカウントダウンに合わせる
- 3312: `quietHours` — 端末通知を鳴らさない時間帯（バナーは出る）。from==to なら無効
- 3313: `inQuietHours`
- 3318: `notifyRepeatMin`
- 3319: `nudgeCfgPayload`
- 3320: `applyNudgeCfg`
- 3321: `saveNudgeCfg`
- 3323: `canNotify` — 端末通知（ローカル通知）。サーバなしのためアプリ起動中/バックグラウンド中のみベストエフォート
- 3324: `requestNotify`
- 3328: `fireNudgeNotification`
- 3337: `nudgeNotifyTick` — 「通知を出さない時間帯」の間は鳴らさない（アプリ内のバナーは今までどおり出る）
- 3349: `getNudgeState` — 当日・トリガー別の snooze/dismiss/answered 状態
- 3350: `saveNudges`
- 3351: `nudgeR`
- 3352: `nudgeActive`
- 3353: `snoozeNudge`
- 3354: `dismissNudge`
- 3357: `mealKeyFromTitle`
- 3363: `mealRoutineDone`
- 3365: `scheduledMealsForDay` — その日の予定から食事の予定時刻を集める（同じ食事は最も早い予定を採用）。{key,startMin,label}[]
- 3373: `currentMealDue` — 予定時刻を過ぎて未記録の食事があれば返す（予定時刻〜+2時間の間だけ提案）
- 3380: `evalNudges` — 全ルールを評価して最優先の1件を返す（なければ null）
- 3407: `afterMoodRecorded` — （絵文字5択だった頃と同じしきい値。1〜10 のうち 4以下＝落ち込み、10＝たかぶり）
- 3413: `nudgeBanner`
- 3444: `modeTotalsForDay`
- 3446: `modeTotalsForRange` — 複数日のモード別時間を合算（キー→ミリ秒）
- 3450: `modeSessionsForRange` — 合計は modeTotalsForRange と一致する。
- 3465: `modeSegmentsForDay` — その日(0〜24時)を、選択していたモードで切り出したセグメント。予定タブの色帯と日別集計で共用。
- 3476: `routineItemSec` — ルーティン項目の当日の計測秒（タイマー式：セッション/開始終了の合計。実行中は現在まで加算）
- 3479: `openRoutineTimeEdit` — モード画面からルーティンの記録時刻を直す（タスクタブと同じ画面を開く。vd はモード画面の日＝state.rtEditVd）
- 3490: `rtTimeChip` — 「7:30 ✏️」のような小さい時刻ボタン（押すと時刻を直す画面）
- 3492: `routineItemRow`
- 3558: `lifeTick`
- 3560: `renderModeSwitcher` — フルスクリーン：モード切替画面（生活モード＋ケアモード＋編集）
- 3607: `renderModeEditor`
- 3662: `notifyNumField` — ①全体のON/OFF ②端末通知 ③通知を出さない時間帯・再通知の間隔 ④項目ごとのON/OFFと時刻・分
- 3670: `nudgeRuleCard` — 1項目ぶんのカード（ON/OFF＋その項目の時間設定）
- 3723: `renderNotifyPanel`
- 3731: `renderNudgeConfig`
- 3787: `addWaterGlass` — 💧 水を1杯（0.2L）足す。モード画面のボタンはどれもこれを使う
- 3789: `openAddDrink` — 🍺 飲み物の追加画面を開く（アルコールタブと同じ）。nextDay＝翌日扱いで記録する（深夜0時すぎの基準日ずれ）
- 3791: `openFoodRecord` — 🍽 食べたものの記録画面を開く（基準日の分）

### 🧘 瞑想タイマー（🛋休息モード）（3792行〜）

- 3800: `timerVibrate`
- 3801: `medChime`
- 3808: `medStart`
- 3816: `medStop`
- 3817: `medFinish`
- 3823: `medEnsureTick`
- 3832: `drinkRecordList` — 🍺 その日に飲んだものの一覧（種類・量・度数・時刻＋飲み終わり／削除）。🍶飲みモードと🍻外飲モードで同じものを使う。無ければ null
- 3849: `meditationTimerCard`
- 3870: `lifeActionBtn`
- 3872: `lifeRoutineChecklist` — 指定した項目リストを1枚のチェックリストカードとして描画（見出し・達成数・合計時間つき）
- 3886: `customTodosForMode` — ・完了したものは非表示
- 3907: `modeCustomTodoRow` — 定期ルーティンの1行（チェック式＝✓トグル／時間計測式＝▶開始・⏹停止）。予定タブにあったものと同じ操作。
- 3967: `appendModeRoutines` — そのモードに割り当てられたルーティンを、まとめごとのカードにして inner に追加する
- 3981: `appendModeCustomTodos` — 🔁 定期ルーティン（このモードに割り当てた分）をカードにして追加
- 3992: `modeTagPicker` — 🏷 モードのタグを選ぶカード（交流モードなど）。その場で追加・改名・削除もできる。
- 4030: `renderLifeScreen` — 背景のグラデーションは上が半透明なので、下に #0b1120 を敷いて後ろのアプリ画面が透けないようにする
- 4182: `getSelfChecksCfg`
- 4187: `saveSelfChecksCfg`
- 4189: `selfChecklistCard` — モードのチェックリスト（表示＋その場編集）。チェック状態は state.selfChecks に添字で保持（モード起動ごとにリセット）
- 4226: `getSelfModeLog`
- 4227: `saveSelfModeLog`
- 4229: `enterSelfMode` — resume=true（既に進行中のモードを開き直した）のときは、経過時間・チェック・待ちタイマー・メモ・気分を引き継ぐ
- 4242: `selfModeStartAt` — 開き直しやアプリ再起動でもリセットされないようモードセッションの開始時刻を使う。
- 4248: `exitSelfMode` — opts.keepMode＝モードの時間は終わらせない（このあと自分で次のモードを選ぶとき。選んだ時点で朝の時間が終わる）
- 4275: `leaveSelfScreen` — ヘッダーの現在モードバーからいつでも戻ってこられる。
- 4279: `selfModeTick`
- 4283: `breathingGuide`
- 4294: `selfCondHour` — 記録先は基準日(activeDay)の「現在の時刻」。
- 4298: `selfCondDay` — 「前日の同じ時刻」（＝24時間前）に入ってしまうため、ここでは必ず実際の日付を使う。

### 💓 脈拍（任意）：数字を入れるか、15秒のタイマーで測る（4299行〜）

- 4304: `pulsePhaseAt`
- 4305: `pulseStart`
- 4306: `pulseStop`
- 4307: `pulseEnsureTick`
- 4319: `pulseValid`
- 4321: `pulseField` — cur＝いまの値（回/分 or null）、onSet(v)＝値を入れる、key＝どの入力欄か、pal＝色
- 4374: `selfCondRecorded` — その時間に体調の記録があるか（体調記録タブで入れた分も含む）
- 4380: `selfCondBuf` — 入力中の下書き（日付＋時刻が変わったら既存の記録から作り直す）
- 4395: `appendModeCondition` — どのモード画面でも同じ体調記録カードを出す。その時間に記録があれば1行の記録済み表示にする。
- 4401: `selfCondDoneRow` — 記録済みの時間は入力欄を出さず、1行の記録済み表示（✏️で修正できる）
- 4421: `selfConditionCard`
- 4495: `selfActionBtn`
- 4497: `ejacRows` — 💧 射精の記録：一覧の取得と、記録/編集モーダルの起動・削除。生活記録とエロモードで共用。
- 4503: `openEjacModal` — 0時を過ぎていると今の時刻は基準日の「翌日」にあたるので ON にして渡す（飲み物の追加と同じ扱い）。
- 4512: `deleteEjac`
- 4521: `ejacSectionForMode` — 🔥エロモード内の「射精の記録」セクション（記録画面を開く／一覧／編集・削除）
- 4549: `renderSelfMode`
- 4718: `bigExitBtn` — opts.pick＝記録して終えたら、決まったモードへは移らず「モードを選ぶ」画面を開く（☀️朝モード）

### ウィジェット（今日の予定＋ルーティンをまとめて素早く確認・チェック）（4725行〜）

- 4727: `renderWidgetView` — URLハッシュ #widget で直接起動でき、ホーム画面ショートカットから開ける。
- 5111: `exitWidget`

### 今日タブ（5113行〜）

- 5114: `renderToday`

### 🌙 中途覚醒を睡眠と同じ「時刻の欄＋今」で記録する（5126行〜）

- 5130: `newAwakeUid` — 同じ日の中で重ならない uid（同じミリ秒に自動と手入力が重なっても取り違えないように）
- 5131: `openAwake`
- 5132: `awakeSpanMins`
- 5133: `setAwakeStart`
- 5139: `setAwakeEnd`
- 5148: `awakeRange` — 夜の通し分（その朝の前日 0:00 起点。12時より前は朝の側）。中途覚醒の重なりを調べるのに使う
- 5149: `awakeFromRange`
- 5154: `mergeAwakeInto` — まとめた記録は先にあった方の uid を引き継ぎ、ケアから入った印（modeLabel）はどれかに付いていれば残す。
- 5165: `cancelOpenAwake`
- 5166: `awakeTimeRow`
- 5187: `buildSleepSections` — 睡眠関係のセクション（睡眠・就寝リズム・中途覚醒・昼寝）。生活記録から【睡眠】サブタブへ分離

### 🛏 夜ごとの睡眠（分析→睡眠の履歴で使う）（5336行〜）

- 5341: `sleepLogNight`
- 5363: `sleepLogNights` — 直近n夜（今夜から過去へ）。今夜はまだ就寝前のことがあるので、記録があるときだけ含める
- 5369: `sleepLogSummary` — 平均などのまとめ（記録のある夜だけで計算）
- 5383: `sleepLogBand` — 1夜ぶんの帯（18:00〜翌12:00）。就寝→起床を塗り、中途覚醒は抜き、寝支度と就寝目標の印を出す
- 5409: `sleepNightJumpDS` — 行をタップしたときの行き先もその朝に合わせる。まだ朝が来ていない夜（今夜）は就寝日のまま。
- 5411: `sleepNightRow` — 夜ごとの1行（分析→睡眠の履歴）
- 5447: `sleepLogLegend`
- 5451: `goToSleepHistory`
- 5452: `renderSleepPanel`
- 5468: `renderDailyPanel`
- 5674: `renderSummaryCard`

### 目標タブ（5704行〜）

- 5706: `getGoalKey`
- 5725: `goalPeriodLabel`
- 5744: `saveGoalTree` — 目標ツリー（年間目標→下位目標へ掘り下げる階層構造）
- 5745: `gtNewId`
- 5747: `gtFind` — 再帰探索：id のノードと親配列を返す
- 5757: `gtCollectByPeriod`
- 5765: `dailyGoalStart` — 一日目標の複数日対応：dailyEnd があれば periodKey の日付〜dailyEnd の各日に表示。完了は日ごと(dailyDone)。
- 5766: `isRangeDaily`
- 5767: `gtDailyActive`
- 5768: `gtCollectDaily`
- 5771: `gtCollectPeriodlessActive` — 予定タブ・今日ヴィジェットに「今やるべき具体目標」として表示するため。{node, anc}（ancは連動元の期間目標）。
- 5782: `dailyGoalDone`
- 5783: `setDailyGoalDone`
- 5785: `setGoalDone` — 目標の達成状態を切替。達成時は達成時刻(doneAt)を記録し、予定の「実績」に達成マーカーとして表示できるようにする。
- 5789: `openGoalAsEvent` — fromGoal等の紐付けは一切しないため、予定を実績化しても目標は達成にならず、目標を達成しても予定は消化されない。
- 5807: `goalEvents` — 🎯 その目標から作った予定（単発＋繰り返し）。予定側の goalId で結びつく

### 🎯目標の期間 ↔ その目標から作った予定の日付 を連動させる（5816行〜）

- 5820: `daysBetweenDS`
- 5822: `shiftLinkedEvent` — 予定1件を delta 日ずらす（単発はscheduleの中で移動、繰り返しは開始日をずらす）
- 5840: `syncGoalFromEvent` — 日次＝その日に、週間〜年間＝その日を含む期間に。変えたときは新しい期間のラベルを返す
- 5859: `syncEventsFromGoal` — ② 目標の期間が変わった → その目標から作った予定も同じ日数だけずらす。動かした件数を返す
- 5875: `goalEventTimeLabel` — 予定1件の時間ラベル（終日／繰り返しも扱う）
- 5882: `goToGoalEvent` — その予定を予定タブで開く（日ビュー・その日付へ）
- 5887: `dailyRangeLabel`
- 5889: `goalScheduleTargetDate` — 目標を予定化する際の初期日付：期間目標はその期間内なら今日、未来の期間なら開始日
- 5900: `goalScheduleBtn` — 📅 予定に追加。すでにこの目標から予定を作ってあれば、ボタンではなく**その予定の日付**を出す（タップでその日へ）

### 🎯 目標の達成判定（アプリ内でここ1本に統一する）（5914行〜）

- 5923: `goalRule` — （やっていない日を「やった」ことにしないため）。
- 5932: `goalAchieved`
- 5943: `goalGauge` — 進捗ゲージ（直下の子で数える）。子が無ければ null
- 5955: `migrateGoalRules` — ルール自体は「自分で判定」に寄せる（勝手に未達成へ戻さない）。
- 5970: `goalIsRollup` — ゲージで表す目標か（子があり、かつ自分で判定するのでないもの）＝週次などの積み上げ型
- 5972: `goalRuleChooser` — 達成ルールの選択UI（下位目標を作るときと、目標の編集画面の両方で同じものを使う）
- 5989: `goalPeriodRange` — periodKey → 日付範囲 {start,end}
- 6000: `countLinkedRoutineDone` — 連結した習慣（ルーティン/定期ルーティン）の期間内の実施回数
- 6016: `linkedRoutineNames` — 連結習慣の名前一覧
- 6020: `buildGoalCoachContext` — AIコーチ用：目標ツリーを階層・期間・進捗・連結習慣つきで文字列化
- 6037: `gtCollectByPeriodCarry` — same-type の periodKey は同一プレフィックスなので文字列比較で前後判定できる。
- 6051: `pkParse` — periodKey（例 quarterly_2026-Q1）の解析・表示・生成
- 6060: `pkLabel`
- 6069: `pkShort`
- 6079: `pkDefault` — 期間タイプ選択時の既定 periodKey（親の年に合わせ、閲覧中の日付を基準に）
- 6093: `migrateGoalsToTree` — 旧・期間別の自由記入目標(state.goals)を目標ツリーへ一度だけ移行する
- 6112: `gtAddChild`
- 6118: `gtUpdate`
- 6119: `gtDelete`
- 6122: `goalSortDate` — 下位目標の並び替え用の日付キー（期間の開始日。期間なしは末尾）
- 6124: `sortedGoalChildren` — 子目標を日付順に並べる（同日は元の順序を維持＝安定ソート）
- 6125: `renderGoalTreeNode`
- 6183: `renderGoalTreeModal`
- 6422: `renderGoalTree`
- 6457: `renderGoals`
- 6566: `renderGoalPeriodModal` — 期間別カードのヘッダーをタップ → その期間の目標一覧（編集・追加）

### 目標履歴モーダル（6641行〜）

- 6642: `renderGoalHistory`

### 目標履歴編集モーダル（6715行〜）

- 6716: `renderGoalEditModal`
- 6779: `renderKondo`
- 6931: `renderCravingGraph` — 飲酒欲求（時間別）グラフ。閲覧のみ（入力は体調記録の各時間から）。アルコールタブに表示。
- 6958: `doFetchWeather`

### スコア記録モーダル（7011行〜）

- 7012: `openScoreModal`
- 7020: `renderScoreModal`

### 🍽 食べたものの一覧（自分で編集できる）（7097行〜）

- 7100: `defaultFoodCats` — 記録（daily.foods）は品目の「名前」の配列なので、一覧から消しても過去の記録はそのまま残る。
- 7102: `getFoodCats` — 既定の一覧は「まだ一度も保存していないとき」だけ使う。自分で変えた一覧が常に優先で、空にしても初期の内容は戻さない
- 7103: `saveFoodCats`
- 7104: `foodCatOf`
- 7105: `foodDaysWith`
- 7107: `addFoodItem` — 追加：空・同名（どのカテゴリでも）は受け付けない。戻り値はエラー文（""＝成功）
- 7114: `renameFoodItem` — 名前を変える。past=true なら過去の記録の名前も変える（同じ食べ物として続けて数えるため）
- 7131: `removeFoodItem`
- 7135: `setFoodEmoji`
- 7140: `moveFoodItem`
- 7144: `addFoodCat`
- 7149: `setFoodCat`
- 7150: `removeFoodCat`
- 7151: `moveFoodCat`

### 食材選択モーダル（7156行〜）

- 7157: `foodInput`
- 7163: `foodMiniBtn`
- 7169: `foodAddRow` — 編集モードの品目の追加欄

## 🍽 水分・栄養の「今の目安」（v15.44）（7182行〜）

- 7269: `foodRefKey`
- 7271: `foodNutriRefOf`
- 7283: `getFoodNutri`
- 7284: `saveFoodNutri`
- 7286: `foodNutriOf` — 1人前の値（自分で入れた値 → 最初からの目安 → 食品成分表の目安（名前で探す）→ なし＝未設定）
- 7287: `setFoodNutri`
- 7289: `nutriBody` — 体重（体組成の最新 → 飲酒の設定の体重 → 60kg）と基礎代謝
- 7292: `nutriTrainHours` — その日のトレーニングの時間（🏋️トレーニングモードの時間）
- 7294: `getNutriGoal` — 1日の目標を自分で決めた項目（state.nutriGoal＝{w,p,f,c,fib}。入れていない項目は体重からの自動）
- 7295: `saveNutriGoal`
- 7296: `setNutriGoal`
- 7297: `nutriAutoTargets`
- 7305: `nutriPctOf`
- 7306: `nutriTargets`
- 7318: `setNutriGoalPct`
- 7319: `setNutriGoalKcal`
- 7320: `setNutriGoalMode`
- 7323: `nutriIntake` — log を渡すと保存前の下書き（食べたものの記録画面）で数える
- 7336: `drinkCarbG`
- 7339: `nutriNowMin` — その日の「0時からの分」（0時を過ぎた夜は1440以上）
- 7341: `nutriDayFrame` — 起床・就寝目標（分）と食事の時刻
- 7351: `nutriPace` — 今の目安：水分（ml）と栄養（1日の何割か＋次の食事）
- 7360: `foodDraft` — 記録画面の下書き（その日の foodLog の写し）。選んだ品目ごとに「何人前・何時」を持つ
- 7361: `newFoodLogUid`
- 7366: `foodMealTimes`
- 7369: `foodMealNearest`
- 7371: `foodMealOf`
- 7373: `foodMealT` — 記録に入れる t：区分の目安の時刻。ただし今日の記録で目安がまだ先なら今の時刻（食べたから記録する＝もう「とった」量に数える）
- 7375: `foodMealNextFree` — 同じ品目を別の食事でも食べた（2行目以降）ときの区分：いつもの区分がまだ使われていなければそれ、使われていれば次の食事から空いているもの
- 7378: `foodMealDefault` — 新しく選んだ品目の区分：🍺飲みモードの上から開いたら晩酌、ほかは今の時刻にいちばん近い食事（基準日が今日でなければ夕食）
- 7381: `foodDraftAdd` — meal を渡せばその区分で（渡さなければ foodMealDefault）
- 7382: `fmtFoodT`
- 7384: `foodNutriEditor` — 品目の栄養（1人前あたり）を直す欄
- 7402: `nutriRow` — 水分・栄養の1行（とった量／今の目安・バー・1日の量）。ウィジェットと日記の💧飲水量で共通
- 7419: `nutriCard`

### 🕰 しばらく食べていないもの（7476行〜）

- 7479: `foodLastEatenMap`
- 7480: `foodStaleList`
- 7486: `foodDaysAgoLabel`
- 7488: `foodNutriFolded` — 食べたものの「今の栄養」（たんぱく質・脂質・炭水化物・食物繊維。ウィジェットと同じ1行ずつ）。log＝保存前の下書き
- 7489: `foodNutriNow`
- 7502: `foodStaleLine` — モード画面の1行：しばらく食べていないもの（上位5品）。タップで食べたものの記録を開く
- 7510: `scaleFoodUnit` — 1人前の単位を量に合わせて（例：「1パック(45g)」×1.5 →「1.5パック(68g)」・「1/2個(70g)」×2 →「1個(140g)」・「100g」×1.5 →「150…
- 7521: `foodCatFoldSet` — 食べたものの記録：分類ごとの畳み（畳んだ分類をこの端末に覚える）
- 7522: `foodCatFolded`
- 7523: `setFoodCatFolded`
- 7524: `renderFoodModal`
- 7684: `saveFoods`

## 予定タブ（日・週・月・やること・買物）（7695行〜）

- 7702: `getDefaultColor`
- 7703: `setDefaultColor`
- 7706: `colorNameOf`
- 7709: `getColorLabels` — 色に付ける意味（例：食事・運動）。{ "#hex(小文字)": "ラベル" }
- 7710: `setColorLabel`
- 7711: `colorPickerRow`
- 7728: `saveSchedule`
- 7731: `saveRepeatEvents`
- 7734: `saveTasks`
- 7739: `parseDS` — 日付ユーティリティ
- 7740: `fmtDS`
- 7741: `addDays`
- 7743: `mdLabel` — 共通の整形ヘルパー（各所でインライン定義していた重複を集約）
- 7744: `hhmm`
- 7747: `getNightAwakeMins` — ds の朝までの夜（＝前日の夜）の中途覚醒の合計分。中途覚醒は夜の日（前日）に持つ

### 🛌 眠りの質（主観・1〜5）とひとことメモ（7748行〜）

- 7752: `sleepQualOf`
- 7753: `sleepQualDef`
- 7754: `sleepQualColor`
- 7756: `setSleepQual` — 同じ評価をもう一度押したら取り消し（押し間違いをその場で消せるように）
- 7757: `sleepNoteOf`
- 7758: `setSleepNote`
- 7760: `dreamOf` — 💭 夢。起きた直後ほど覚えているので、睡眠モードの画面からも書けるようにする（保存先は質と同じ朝の日付）
- 7761: `setDream`
- 7764: `sleepNoteField` — 🛌 眠りの質の「ひとことメモ」（日記→睡眠と睡眠モードの画面で同じものを使う）
- 7772: `dreamField`
- 7781: `sleepQualPicker` — 評価を選ぶボタンの並び（睡眠タブでも睡眠の履歴でも同じものを使う）。sm=小さい版
- 7797: `getNightSleepHours` — その日の朝に起きた睡眠(＝前日の就寝→当日の起床)の時間数（中途覚醒を差し引いた実睡眠）。未記録は null
- 7804: `migrateFoods` — 旧食材「ヨーグルト・乳酸菌飲料」を「乳酸菌飲料」に置き換え
- 7815: `migrateSleepModel` — 旧睡眠(sleepStart=就寝/sleepEnd=起床、同日)を新モデル(bedTime=当夜就寝/wakeTime=当朝起床)へ移行
- 7833: `repeatMatches` — 繰り返し予定が指定日にマッチするか
- 7860: `daySpanInclusive` — 2つの日付（YYYY-MM-DD）間の日数（含む両端）：同日=1
- 7861: `getEventsForDate`
- 7885: `repeatLabel` — 繰り返しタイプのラベル
- 7898: `itemAbsSpan` — 日跨ぎ対応：予定/実績の絶対分スパン（endNextDay または 終了<開始 で翌日へ延長）
- 7907: `crossOwnerSeg` — 所有日(vd)に表示する部分：[start, min(1440,end)]
- 7909: `crossTailSeg` — 翌日にまたがった尾部：[max(0,start-1440), end-1440]（開始が翌日の実績は翌日側で正しい開始時刻に）
- 7913: `goalActualsForDate` — 通常目標は node.doneAt、範囲一日目標は dailyDone[vd] のタイムスタンプを達成時刻に使う。
- 7931: `getRoutineOverride` — ルーティン実績ブロックの「その日だけの表示名・メモ」上書き（所有日DD＋グループキーで管理）
- 7932: `setRoutineOverride`
- 7933: `clearRoutineOverride`
- 7934: `routineOverrideTitle`
- 7936: `actualNoteOf` — 実績（睡眠・飲酒など、専用の編集を持たないブロック）へのメモ。日付＋キーで管理
- 7937: `setActualNote`
- 7938: `openActualMemo`
- 7939: `renderActualMemoModal`
- 7957: `getActualActivities`
- 8171: `openAddEvent` — 予定の新規追加（時刻タップからも利用）
- 8185: `openRoutineActualEdit` — ルーティン実績ブロックの「その日だけ」表示名・メモを編集
- 8193: `renderRoutineActualEditModal`
- 8230: `openActualEdit` — 実績（予定外の突発的な行動を含む）の追加・編集
- 8253: `renderActualModal`
- 8342: `getPlannedExtras` — 左（予定）列に出すパターン由来のブロック（シフト計画＋パターン予定）
- 8407: `dayOccupancy` — 予定追加モーダルで「その日の予定・空き時間」を確認するために使う。excludeUidの予定は除外（編集中の自分自身）。
- 8433: `effectivePattern` — 「この日以降で時間を変更」（過去はそのまま）: p.reschedules の中で from<=ds の最新セグメントを適用
- 8449: `patternTimesFor` — どの日に掛かっていたかを調べるために使う）
- 8479: `patternCoversDay` — 予定の描画とまったく同じ計算をして、0時をまたぐぶんだけを「前日分」として扱えるようにする。
- 8489: `openPatternEdit` — パターン予定ブロックのタップ → 編集モーダル
- 8495: `timeField` — 自由入力の時刻フィールド（HH:MM）
- 8503: `renderPatternEditModal`
- 8707: `renderPlanCustomTodoModal` — 予定に出ている定期ルーティンをタップ → この日のみ削除など
- 8921: `padBody` — 汎用サブタブハブ（サブバー＋本文）
- 8922: `renderSubHub`

### 日記ハブ（生活記録・体調記録・アルコール）（8940行〜）

## トレーニング：体組成記録（写真から自動入力・推移）＋ ルーティン連動（8942行〜）

- 8951: `getBodyComps`
- 8952: `saveBodyComps`
- 8953: `bodyCompsSorted`
- 8954: `latestBodyComp`
- 8955: `prevBodyComp`
- 8956: `upsertBodyComp`
- 8957: `removeBodyComp`
- 8959: `parseJSONLoose` — ゆるくJSONを取り出す
- 8960: `bcNum`
- 8962: `fileToDownscaledBase64` — 画像を縮小してbase64（data:接頭辞なし）に
- 8964: `extractBodyCompFromPhoto` — 写真から体組成をAIで読み取り→確認フォームへ
- 8978: `openBodyCompForm`
- 8979: `renderBodyCompModal`

### ルーティンのトレーニング（timer/multi）連動（9004行〜）

- 9005: `trainingRec`
- 9006: `trainingSessions`
- 9007: `trainingMinutes`
- 9008: `gymVisited`
- 9009: `gymCountThisWeek`
- 9010: `gymCountThisMonth`
- 9012: `bcTrendChart` — 体組成の推移ミニ折れ線（metric）

### ワークアウト（種目/マシン・重量・回数・セット）。日次に保存（9029行〜）

- 9030: `workoutsOn`
- 9031: `setWorkouts`
- 9032: `addWorkout`
- 9034: `allWorkouts` — 全履歴（日付つき・新しい順）
- 9036: `workoutNames` — 種目名の一覧（最近使った順）
- 9038: `lastWorkout` — その種目の直近記録（今日vd以外の最新、無ければ全体の最新）
- 9040: `bestWorkout` — 最高の負荷：重量がいちばん重い回（同じ重量なら回数×セットが多い回）
- 9042: `woTotalReps` — 回数×セット（セットが無ければ1セット）
- 9044: `bestVolumeWorkout` — 最高の回数：回数×セットがいちばん多い回（同じなら重い回）

### 有酸素（ランニングマシン等：速度km/h・時間min・距離km）。日次に保存（9046行〜）

- 9048: `cardioOn`
- 9049: `setCardio`
- 9050: `addCardio`
- 9051: `allCardio`
- 9052: `cardioNames`

### タイマー式有酸素：区間(segment)ごとに速度を保持し、距離は速度×時間から自動計算（9053行〜）

- 9054: `cardioRunning`
- 9055: `cardioSegSeconds`
- 9056: `cardioSegDistanceKm`
- 9057: `fmtSecMS`
- 9059: `cardioLive` — 進行中セッションの現在値（最終区間は開始時刻から現在までを加算）
- 9068: `startCardio`
- 9070: `_cardioCloseLastSeg` — 進行中セッションの最終区間を閉じる（経過秒を確定）
- 9071: `cardioChangeSpeed`
- 9072: `stopCardio`

## 🔒 体調ロック（v15.100）：体調が悪いとき（体調の点数が低い・睡眠が短い・ケアのモード中）は、（9074行〜）

- 9082: `getLockCfg`
- 9084: `saveLockCfg`
- 9085: `getLockLog`
- 9086: `addLockLog`
- 9087: `lockUnlockedUntil`
- 9089: `lockReasons` — いまロックがかかる理由（無ければ空）
- 9098: `lockActive`
- 9100: `lockGate` — 止めて考える画面（#root の外に出すので、どの画面の上でも出る）。opts={kind,label,proceed,hold?}
- 9126: `lockStatus` — いまの状態：off（設定でOFF）／clear（条件なし）／locked（停止中）／unlocked（理由を書いて解除中）。key は変わったかどうかを見るため
- 9131: `lockStatusPopup` — ヘッダーの「🔒 停止中」を押したとき：何が止まっているか・理由・解除の取り消し・設定へ
- 9150: `shopHoldLeft`
- 9152: `renderLockPanel` — ⚙設定のカード

## 🧘 ヨガ・ストレッチ（動画で運動・v15.98）：YouTube の動画を流しながら、その時間を記録する。（9178行〜）

- 9183: `stretchOn`
- 9184: `setStretch`
- 9185: `ytIdFromUrl`
- 9187: `getYtFavs`
- 9188: `saveYtFavs`
- 9189: `ytFavTouch`
- 9192: `stretchSeconds` — 区間の合計（秒）。開いている区間は「いま」まで
- 9194: `stretchRunning` — 計測中の記録（前日から続いていることもある）
- 9195: `stretchUpd`
- 9196: `stretchSegOpen`
- 9197: `stretchSegClose`
- 9198: `stretchIsOn`
- 9200: `startStretch` — 始める（videoId なし＝動画なしで、すぐ計測を始める）
- 9209: `finishStretch` — 終えて記録する（1分未満は残さない）

### プレイヤー（#root の外）（9217行〜）

- 9219: `ytLoadApi`
- 9224: `ytDockEl`
- 9227: `ytDockPad`
- 9231: `ytDockClose`
- 9233: `ytDockOpen`
- 9268: `cardioTickFn`
- 9269: `lastCardio`
- 9270: `bestCardioDist`

### 🏋️ トレーニング履歴（分析タブ）（9271行〜）

- 9273: `trainDay` — 1日ぶんのトレーニングを1つにまとめる。ボリューム＝重量×回数×セットの合計
- 9285: `trainDays` — 直近n日のうち、記録のある日だけ（新しい順）
- 9286: `trainHistSummary`
- 9293: `workoutsByName` — 期間内の種目別まとめ（回数の多い順）。items は新しい順
- 9308: `woLabel` — 1回ぶんの表示（40kg × 10回 × 3セット）
- 9310: `caLabel` — 有酸素1本ぶんの表示
- 9317: `renderTrainingPanel`
- 9612: `renderDiaryHub`

### タスクハブ（TODO・目標・やること・買物）（9626行〜）

- 9627: `renderTaskHub`

### 設定タブ：ルーティン設定パネル（9638行〜）

- 9639: `routineTypeOf`
- 9640: `renderRoutinePanel`

### 設定ハブ（ルーティン設定・出力・読込）（9752行〜）

- 9753: `renderShiftPanel`
- 9814: `renderPlanPatternPanel`

### 表示（文字サイズ）（10028行〜）

- 10030: `getFontScale` — インラインpx指定が多いため、アプリ全体を一律ズームして拡大する方式。
- 10031: `applyFontScale`
- 10032: `setFontScale`
- 10034: `renderColorLegendPanel` — 🎨 色の意味（凡例）：各色に「食事」などの意味を付ける。カラーピッカーに表示される。
- 10058: `renderDisplayPanel`

### 機能一覧（目次）（10073行〜）

- 10118: `renderFeatureIndexPanel`
- 10146: `renderModeSettingsPanel`
- 10172: `goToNotifySettings` — 設定画面の「🔔 通知」を開く

### 設定画面：各項目をたためるようにする（10173行〜）

- 10176: `getSettingsOpen` — 見出しをタップで開閉できるようにし、閉じているときは中身を外す。開閉状態は保存する。
- 10183: `saveSettingsOpen`
- 10184: `isSettingOpen`
- 10185: `openSetting`
- 10186: `collapsibleSetting`
- 10202: `alexaShareLinkWarn` — よくある貼り間違い：Alexaアプリの「共有リンク」はルーティンを起動しない（QRコードのページが出るだけ）
- 10209: `alexaStatusHint` — 宛先が返した番号から、次に見るところの見当をつける
- 10218: `alexaShareLinkBody`
- 10224: `alexaTestResultBox` — テストの結果。返事が長いので消えるトーストではなく、画面に残して全部読めるようにする
- 10261: `copyText` — 文字列をコピー（クリップボードが使えないときは選択してもらう）

### ⏰ 時刻で鳴らす（サーバに予約を預ける）（10269行〜）

- 10273: `alexaRefOf`
- 10276: `alexaPlanItem`

### 🔇 特定の日・特定の回だけ鳴らさない（10283行〜）

- 10286: `getAlexaMute` — 日ごとに止めた日は、モードに入ったときの呼び出しも止める。過ぎた日付は保存のときに捨てる。
- 10287: `pruneAlexaMute`
- 10288: `alexaDayMuted`
- 10289: `alexaItemMuted`
- 10290: `setAlexaDayMute`
- 10291: `setAlexaItemMute`
- 10293: `alexaReservations` — サーバに預けるのは、止めていないものだけ
- 10295: `alexaReservationsAll` — これから ALEXA_PLAN_DAYS 日ぶんの「鳴らす予定」を作る（古い順・止めたものも含む）
- 10330: `alexaPlanHash`
- 10332: `alexaSyncPlan` — サーバへ預ける。中身が前と同じなら送らない
- 10357: `alexaServerStatus` — 🩺 サーバーの状態（預かっている予約・最後に時報が動いた時刻・最近の記録）。URL や認証は返ってこない
- 10372: `alexaSrvOutdated`
- 10377: `alexaFmtMin`
- 10379: `alexaRecentInterval` — 最近の時報の間隔（直近3回の差の真ん中）。サーバーの interval は直近12回の真ん中なので、cron を直してもしばらく古い間隔のまま
- 10384: `alexaCronHealth`
- 10399: `alexaSrvBox`
- 10445: `alexaMuteSection` — 🔇 日ごと・1件ずつ止める画面（⏰ 時刻で鳴らす の中）
- 10497: `alexaMaybeSyncPlan` — 起動後と1分ごとの見回りから呼ぶ（変わっていなければ何も送らない）
- 10499: `alexaRefPicker` — トリガーを選ぶ小さな部品（予定・就寝・定期ルーティンで共用）。値は {t,lead} か null
- 10520: `renderAlexaPanel` — 🔊 Alexa連携の設定。トリガーを作り、モード・予定・就寝目標などから選ぶ
- 10709: `renderSaveHistoryPanel` — 🕘 最近の保存（直前10件）。いちばん新しいものから1つずつ戻せる。
- 10739: `renderSettingsHub`

### 予定・タスクの横断検索（10795行〜）

- 10798: `collectSearchItems` — パターン／目標／TODO）を示して、その設定画面へ直接ジャンプできる。
- 10864: `renderScheduleSearch`
- 10916: `renderScheduleHub`
- 10943: `routineSetAllDone` — パターン予定に連動したルーティン（セット/単体）が完了しているか（グレーアウト判定用）
- 10951: `normLinkName` — 絵文字・記号・空白は無視して、文字と数字だけで完全一致を見る。
- 10952: `autoLinkRoutine`

### パターン予定の「この日は非表示」↔ 連動ルーティンの「除外」を揃える（10960行〜）

- 10963: `patternLinkedItemIds` — 対応づけは連動ルーティン（明示・自動どちらでも）。起床・就寝・シフト連動は対象外。
- 10970: `patternsLinkedToItem`
- 10972: `patternRoutineDay` — 連動ルーティンが記録される日（planBlockDone と同じ決め方）。非表示中でも求められるようにする
- 10982: `syncPatternHideToRoutines` — パターンを非表示／戻したら、連動ルーティンの除外も合わせる
- 10995: `syncRoutineExcludeToPatterns` — まとめ連動は「全部の項目が除外されたら非表示」（1つでも戻れば表示に戻る）。
- 11011: `patternLinkDone`

### ✓ 実績に出さずに「やった」印だけ付ける（11021行〜）

- 11025: `planDoneKey` — 通常の予定＝uid、パターン予定＝所有日(ovDate)に patternUid を記録する。
- 11031: `planDoneDay`
- 11032: `isPlanMarkedDone`
- 11036: `setPlanMarkedDone`
- 11044: `eventReflected` — 通常の予定が実績に反映済みか（実績に fromEventUid=この予定 のレコードがあるか）
- 11050: `planBlockDone` — 定期ルーティン=所有日でチェック済み／シフト=勤務時間入力／パターン=連動ルーティン完了／通常の予定=実績に反映済み
- 11070: `planRefPassed` — endMin は表示上の終了（日跨ぎでクリップ済み）。終日は日付が変わるまで過ぎない扱い。

### 日スケジュール（予定 vs 実際・0〜24時）（11080行〜）

- 11081: `renderDaySchedule`
- 11570: `attachScheduleGestures` — 予定タブ「日」のジェスチャー：単一指の左右スワイプで前後日、2本指ピンチで1時間の高さ調整

### 週カレンダー（11618行〜）

- 11619: `renderWeekCalendar`

### 月カレンダー（11703行〜）

- 11704: `renderMonthCalendar`

### やることリスト（重要度×緊急度マトリクス）（11748行〜）

### ✅ TODO：「やること」と「やりたいこと」を分けて持つ（11749行〜）

- 11756: `todoKindOf`
- 11757: `todoKindDef`
- 11758: `todoListOf`
- 11760: `getTodoSecOpen` — 開閉状態（両方ともたためる。閉じても件数は見える）
- 11767: `saveTodoSecOpen`
- 11768: `toggleTodoSec`
- 11770: `todoDraft` — 追加欄の入力は「やること」「やりたいこと」で別々に持つ
- 11775: `renderTaskMatrix`
- 11782: `todoSectionCard`
- 11847: `todoItemBox` — TODO 1件ぶんの箱（やること・やりたいこと どちらも同じ中身）

### 買物リスト（食品／消耗品／欲しい物 でタグ分け・内容編集可）（11994行〜）

- 11996: `shopCatOf`
- 11997: `shopCatLabel`
- 11999: `renderTaskList` — opts.onlyCat＝選んでいる分類（上のタブ）のものだけ並べる（🛒買物モード）。タブには未購入の数を出す

### 予定追加・編集モーダル（12119行〜）

- 12120: `renderAddEventModal`
- 12533: `parseAIJson` — AI応答からJSONを頑健に取り出す（```フェンス除去＋最初の{…}を抽出）

### AIスケジュール提案（12540行〜）

### AI呼び出し共通（api.php・テキスト応答）（12541行〜）

- 12542: `callAIText`

### AI呼び出し（画像つき・api.phpへimage/base64を送る）（12556行〜）

- 12557: `callAIVision`
- 12572: `chatHistoryText` — 会話履歴を1つのテキストにまとめる
- 12576: `runAICoach` — AIコーチ：朝の一手 / 夜の振り返り（タップ時のみ生成・その日分をキャッシュ）
- 12610: `saveRewards`
- 12612: `customTodoDoneCount` — 定期ルーティンの累計達成回数（全日でチェックされた回数）
- 12614: `fmtDur` — 所要時間の表示（ミリ秒 → 「1時間5分」等）
- 12618: `ctTimerState` — 計測中＝startTime あり・endTime なし／中断中＝paused:true（startTime なし・segs あり）／完了＝checked（segs があれば du…
- 12619: `ctSegsMs`
- 12620: `ctElapsedMs`
- 12627: `startCustomTodoTimer`
- 12631: `pauseCustomTodoTimer`
- 12634: `stopCustomTodoTimer`
- 12640: `cancelCustomTodoTimer` — 計測をなかったことにする（中断中・計測中から）
- 12642: `ctTimerStatus` — 計測中・中断中の1行（経過・ここまで）。それ以外は null
- 12646: `ctTimerColor`

### ⏸ 中断の記録と編集（12647行〜）

- 12649: `ctRecSegs` — 中断＝区間と区間のあいだ（前の区間の終わり〜次の区間の始まり）。別に保存はせず、区間から出す。
- 12653: `ctPauses`
- 12657: `ctSegDraftOf` — 編集用の下書き。最初の開始が vd の翌日なら nd（翌日）を付ける
- 12659: `ctHm`
- 12660: `ctHmDiff`
- 12661: `ctSegSplit`
- 12664: `ctDraftTotals`
- 12668: `ctSaveSegDraft` — 下書きを保存する：時刻を順に並べ（前より早ければ翌日）、区間・中断・完了の状態を組み直す。エラーなら文を返す
- 12696: `ctSegListBox` — 計測と中断の並び（詳細画面の表示用）。中断が無ければ何も出さない

### ✏️ 計測中のまま開始時刻を直す（始め忘れ・押し遅れ）（12709行〜）

- 12712: `ctAdjustStart` — hm＝"HH:MM"。いまより後になる時刻は前日とみなす。エラーなら文を返す
- 12724: `openCtStartEdit`
- 12727: `ctStartChip` — 計測中の行に出す「HH:MM 開始 ✏️」。計測中でなければ null
- 12737: `appendModeOverlayModals` — モード画面（生活モード・セルフモード・睡眠前）の上に重ねるモーダル。定期ルーティンの行をタップしたときの詳細・編集と、開始時刻の修正
- 12748: `renderCtStartModal`
- 12778: `ctTimerControls` — ▶ 開始／⏸ 中断＋⏹ 終了／▶ 再開＋⏹ 終了 のボタン（定期ルーティンタブ・モード画面・ウィジェット・詳細で共用）
- 12794: `dayHasAlcohol` — その日にアルコールを摂取したか（翌日開始の飲酒は翌日側にカウント）
- 12800: `alcoholFreeStreak` — 休肝日の連続日数（今日から遡って、飲酒のない日が連続する数）。記録開始日より前は数えない。
- 12808: `anyAlcoholHistory` — 「昨日は飲まなかった」朝の振り返りカード（飲む人向け・午前〜昼に表示）
- 12809: `soberMorningCard`

### 🚱 休肝日の計画（家飲み・会社帰りの買物対策）（12835行〜）

- 12839: `getSoberCfg`
- 12840: `setSoberCfg`
- 12841: `saveSoberCfg`
- 12842: `soberPlanned`
- 12843: `setSoberPlanned`
- 12845: `soberRemindMin` — 声をかける時刻（その日の0時からの分）：勤務がある日は勤務の終わり（＝会社を出る時刻）、休みの日は設定の時刻
- 12850: `soberMsg`
- 12852: `soberWeekStats` — 今週（月〜日）の状況
- 12859: `soberMonthSaved` — 浮いたお金（今月：飲まなかった日×1日あたりの金額）
- 12863: `soberWeekCard`
- 12917: `soberBadge` — 休肝日◯日達成のバッジ（ヴィジェット・予定用）

### 未来投資（短期の衝動を我慢＝未来の自分への投資として記録。回数＋節約額を蓄積）（12922行〜）

- 12935: `getInvestActions`
- 12936: `saveInvestActions`

### 💰 モード画面の未来投資（12937行〜）

- 12939: `getModeInvestCats` — モードごとに「どの分類の行動を出すか」を選び、その画面から1タップで記録する（記録先は達成→未来投資と同じ）
- 12940: `saveModeInvestCats`
- 12941: `investCatList`
- 12942: `modeInvestCatsOf`
- 12943: `toggleModeInvestCat`
- 12945: `renameModeInvestCat` — 分類の名前を変えたら、モードの選択も新しい名前に付け替える（その名前の行動がもう残っていなければ）
- 12947: `appendModeInvest`
- 12979: `logInvest`
- 12982: `moveInvestLog` — 記録の日付/時刻を修正（別の日への移動にも対応）。oldT で対象を特定し、newDsへ移す。
- 12992: `investListOn`
- 12993: `investCountOn`
- 12994: `investCountRange`
- 12995: `investTotal`
- 12996: `investAmountOn`
- 12997: `investAmountRange`
- 12998: `investAmountTotal`
- 13000: `allInvestLogs` — これまでの未来投資すべて（新しい順）。各要素 {ds, t, label, cat, amount}
- 13007: `removeInvestLog` — 未来投資エントリを削除（日付＋タイムスタンプで特定・最初の一致を1件）

### 未来投資の「貯金」：累計投資額 − ご褒美で使った額（13012行〜）

- 13013: `getInvestSpends`
- 13014: `saveInvestSpends`
- 13015: `investSpentTotal`
- 13016: `investBalance`
- 13017: `addInvestSpend`
- 13019: `migrateResistsToInvest` — 旧「我慢(resists)」データを investments（🍺飲酒・¥0）へ一度だけ移行

### if-thenプラン（実行意図：「〜のとき→〜する」）（13032行〜）

- 13033: `getIfThenPlans`
- 13034: `saveIfThenPlans`
- 13035: `ifThenActiveNow`
- 13042: `ifThenCondLabel`
- 13049: `ifThenPlanCard` — if-thenプランの管理カード（動機づけ面談タブに設置）

### 飲みすぎ防止：飲酒の影響の可視化（13118行〜）

- 13120: `alcoholImpactStats` — 飲酒日の翌日 vs 休肝日の翌日の平均スコア・睡眠を集計
- 13135: `alcoholKcalRange` — 直近days日の「アルコール由来カロリー」（純アルコール7.1kcal/g）

### 純アルコール量(g)の集計＋上限設定（13136行〜）

- 13137: `pureAlcoholG`
- 13138: `pureAlcoholRangeG`
- 13140: `alcGaugeMiniCard` — 純アルコール量の簡易ゲージ（ウィジェット用・閲覧のみ）

### 次に飲みに行く予定（計画飲酒：次の飲酒日を先に決めて、それまでの目標にする）（13160行〜）

### 🩹 次にケアをする日（v15.83）：同じ仕組みを「種類」で分けて使う（drink＝飲みに行く／care＝ケア）（13161行〜）

- 13193: `npDayLabel` — 日付＋曜日（例：11/28(土)）。外飲み・ケア・温泉のカードで使う（v15.95）
- 13198: `npCycleDate` — 起点の種類 k の日付 ds から見た、種類 o のサイクル上の日（k→o が順に何個先か × 2週間）
- 13200: `npNextCycle` — 過ぎた日から6週間ずつ進めて、今日以降で最初の日
- 13202: `npSetDate` — 日付だけ入れ替える（別の機会なので予定との結びつきは切る。前の予定は残る）
- 13205: `npCycleAligned` — （6週間ずれた分は同じ並びとみなす。例：ケア11/20・温泉12/4・外飲み12/18 は、どのカードから見てもそろっている）
- 13207: `npAlignCycle`
- 13216: `npCycleRow` — カードの下に出すサイクルの行：3つの日付を日付順に並べ、そろっていなければ「そろえる」ボタン
- 13228: `npGet`
- 13229: `npSave`
- 13230: `getNextDrinkPlan`
- 13231: `saveNextDrinkPlan`
- 13232: `getNextCarePlan`
- 13233: `saveNextCarePlan`
- 13234: `getNextOnsenPlan`
- 13235: `saveNextOnsenPlan`

### 🍺🩹 予定 ↔ 予定タブ（13236行〜）

- 13239: `npEnsureId` — 時刻だけだと同じミリ秒に作り直した予定が前の予定と同じidになってしまうので、乱数を足す
- 13241: `npEvents` — この予定から作った予定（単発＋繰り返し）。予定側の ndId で結びつく
- 13250: `nextDrinkEvents`
- 13252: `npOpenAsEvent` — 「📅 予定に追加」：予定タブの追加画面を、その日・夜の時間で開く
- 13269: `openNextDrinkAsEvent`

### 🔗 すでに入れてある予定を、この予定に結びつける（13270行〜）

- 13272: `ndCandidateEvents` — 候補＝今日以降の単発の予定（繰り返しは1回ぶんを指せないので出さない）
- 13284: `npLinkEvent` — 結びつける：予定に ndId を付け、こちらの日付もその予定の日に合わせる
- 13292: `linkNextDrinkEvent`
- 13294: `unlinkNextDrinkEvent` — 結びつきだけ外す（予定そのものは消さない）
- 13299: `renderNdPickModal`
- 13325: `goToNextDrinkEvent` — その予定を予定タブで開く
- 13329: `syncNextDrinkFromEvent` — ① 予定を動かした → 結びついている飲み予定／ケアの日の日付も合わせる。変えたときは「どれを・何日に」を返す
- 13340: `nextDrinkCard` — ウィジェットでもアルコールタブでも同じものを出す（作った予定もそのまま見える）
- 13341: `nextCareCard`
- 13342: `nextOnsenCard`
- 13343: `nextPlanCard`

### 気持ち（外飲みの引き金）の記録と集計（13441行〜）

- 13443: `moodLabel`
- 13444: `logUrge`
- 13445: `urgeMoodCounts`
- 13447: `urgeTriggerCard` — 🔎 飲みに行きたくなる引き金カード（気持ちの集計）。データが無ければnull。アルコールタブに設置
- 13467: `alcLimitDay`
- 13468: `alcLimitWeek`
- 13469: `saveAlcLimit`

### クーリングオフ・タイマー（外飲みの衝動を◯分待つ）（13470行〜）

- 13471: `coolOffRemainMin`
- 13472: `startCoolOff`
- 13473: `clearCoolOff`
- 13475: `coolOffCard` — クーリングオフ状態カード（進行中／経過後）。飲酒タブ・ヴィジェットで使用

## 根本解決の習慣機能（誤魔化さず・我慢に頼らず、普段から習慣づける）（13498行〜）

- 13501: `getLifeVision` — ① なりたい自分／減酒する理由（常に見える動機づけ）
- 13507: `saveLifeVision`
- 13508: `hasLifeVision`
- 13524: `getNightRitual`
- 13528: `saveNightRitual`
- 13529: `ritualDoneOn`
- 13530: `toggleRitualStep`
- 13531: `ritualCompleteOn`
- 13532: `ritualDoneCountOn`
- 13533: `ritualStreak`
- 13536: `getConnectGoal`
- 13543: `getConnectTags`
- 13544: `saveConnectGoal`
- 13545: `isConnectInvest`
- 13548: `upcomingEvents` — 日をまたぐ予定は最初の1回だけ（継続表示ぶんは重複させない）
- 13560: `moveConnectPlanRef` — （予定側は編集してもuidを変えないので、日付だけ追いかければ結びつきは切れない）
- 13569: `dropConnectPlanRef` — 予定を消したとき、その予定を指している🫂つながる予定の参照も片付ける
- 13578: `resolveConnectPlan` — 保存済みつながり予定の参照 {ds,uid} から実際の予定を解決（削除済みならnull）。旧形式(text)はそのまま
- 13579: `connectPlanLabel`
- 13580: `connectCountOn`
- 13581: `connectCountRange`
- 13583: `allConnectLogs` — これまで記録した全つながり（新しい順）。各要素 {ds, t, label}
- 13589: `mondayOfDS`
- 13591: `connectCountThisWeek` — 今週（月曜起点）のつながり回数
- 13593: `connectWeeklyStreak` — つながり目標を「週◯回」達成した連続週数
- 13602: `weeklyReviewStats` — 週次ふりかえり用：直近7日の心の調子（メンタル）平均・引き金トップ・つながり回数

## 動機づけ面談（MI）ベースの機能（13611行〜）

- 13615: `getMotivation` — ① 動機のものさし（重要度・自信度ルーラー）— 日ごとに記録
- 13616: `setMotivation`
- 13618: `motivationTrend` — 直近days日で記録のある重要度・自信度の推移
- 13640: `getCTJournal`
- 13641: `saveCTJournal`
- 13642: `addCTEntry`

### カード：動機のものさし（重要度・自信度ルーラー）（13643行〜）

- 13644: `motivationRulerCard`

### カード：チェンジトーク・ジャーナル（13702行〜）

- 13703: `changeTalkJournalCard`
- 13750: `recentChangeTalk` — 飲みたくなった時に出す“自分の言葉”を数件返す（最近＋ランダム）

### ④ 心の天秤（両価性の整理：飲み続ける/減らす の 良い点・コスト）（13751行〜）

- 13752: `getDecisBalance`
- 13753: `saveDecisBalance`
- 13754: `decisBalanceCard`

### ⑤ 大切にしたい価値（価値と現状のズレ＝MIの中核）（13788行〜）

- 13790: `getMIValues`
- 13791: `saveMIValues`
- 13792: `valuesCard`

### ⑥ 変化の計画書（Change Plan：準備が整ったら1枚に）（13824行〜）

- 13825: `getChangePlan`
- 13826: `saveChangePlan`
- 13828: `changePlanDeclaration` — 変化の計画書から「わたしの宣言」文を生成（未記入ならnull）
- 13830: `declarationCard` — 「わたしの宣言」カード（今日ヴィジェット用）。宣言があれば表示、なければ書くよう促す
- 13858: `applySoberChangePlan`
- 13870: `restorePrevChangePlan`
- 13875: `changePlanCard`

### カード②：飲まない夜のルーティン（毎晩チェック。飲酒という夜の習慣を別の流れに置き換える）（13922行〜）

- 13923: `nightRitualCard`

### カード③：つながり習慣＋週次ふりかえり（孤独＝外飲みの根っこ、を人とのつながりで満たす）（13976行〜）

- 13978: `connectHabitCard` — opts.onOpen：「週次ふりかえりを開く」を押したときの移り方（モード画面から開くときは画面を閉じてから）／opts.peek：プレビュー中は記録のボタンを押せない
- 14213: `goalNodeDone` — 目標ノードが達成済みか（範囲一日目標は当日のdailyDoneで判定）
- 14219: `goalPeriodAchievedCount` — 例：daily → 今日の目標を全部達成した日数、weekly → 週間目標を全部達成した週数。
- 14228: `goalRewardOf` — 🎁 目標に付けたご褒美（trigger {type:'goal', id}）。目標の設定画面から付け外しする
- 14229: `setGoalReward`
- 14235: `removeGoalRewards`
- 14237: `gtSubtreeIds`
- 14240: `rewardStatus` — 旧データ（trigger無し・daysのみ）は連続日数として扱う。
- 14285: `buildScheduleContext` — スケジュール提案の入力コンテキスト（データ部分）を組み立てる
- 14318: `schedColorCtx` — 🎨 予定の色の意味（設定で名前を付けた色だけ）。AI が提案に色を付けるときに使う（v15.93）
- 14320: `schedNormColors` — 提案の色をそろえる：一覧にない色は外す。前の提案で自分で選んだ色は、同じ名前の予定に引き継ぐ
- 14326: `runAISchedule`
- 14341: `aiScheduleChatSend` — スケジュール提案の対話（要望を反映して提案を更新）

### TODOデータ管理（14358行〜）

- 14359: `getTodo`
- 14362: `setTodo`
- 14369: `toggleExclude`

### TODO並び順管理（14378行〜）

- 14379: `getOrderedTodoItems`
- 14389: `moveTodoItem`

### たまにやること（N日/N週/Nヶ月ごとのカスタムTODO）（14399行〜）

- 14400: `saveCustomTodos`
- 14405: `pastVerFor` — 各要素 {until:'YYYY-MM-DD', snap:{...変更前の全フィールド}}。ds<=until の最も内側(=until最小)を採用。
- 14414: `freezePastVersion` — 本日すでに凍結済みなら何もしない（過去は最初の変更前を保つ）。
- 14422: `customTodoCfgFor`

### ⏸ 定期ルーティンの休止（14445行〜）

- 14448: `ctPauseOn` — 期間で持つので、再開しても休止前の記録や間隔の数え方（開始日からの周期）は変わらない。
- 14449: `ctPausedNow`
- 14451: `applyCustomTodoPauses` — まとめて休止・再開（休止の選択→確定から）。保存とAlexaの予約の送り直しは1回だけ
- 14461: `customTodoDue`
- 14498: `dueCustomTodos`
- 14501: `moveCustomTodoDay` — 内容の上書き（時刻・名前・メモ）は引き継ぐ。完了状態は引き継がない（未実施で移動）。
- 14521: `customTodoOccurrence` — 完了/除外済みの過去回は繰り越さない（最新回のみ対象）。
- 14556: `dismissPastUnchecked` — **この完了で除外した日の一覧を返す**（完了を取り消したときに元へ戻すため）。
- 14572: `restorePastSkipped` — 完了を取り消したとき：その完了でまとめて除外した過去回を元に戻す（自分で「除外」した回は触らない）
- 14584: `ctFromDoneOk` — 曜日指定（毎週◯曜）と毎月◯日は日付そのものに意味があるので、カレンダー固定のまま。
- 14592: `reanchorCustomTodo` — 実施した日を新しい起点にする（reschedules に auto セグメントを積む）。直近12件だけ残す
- 14606: `unanchorCustomTodo` — 実施を取り消したら、その日を起点にしたぶんも取り消す（ひとつ前の起点に戻る）
- 14615: `completeCustomTodo` — 実施を記録する（すべての完了はここを通す）。fromDone の項目はこの日を新しい起点にする
- 14622: `completeCustomTodoCarry` — 繰り越しを実施した記録（今日ぶん）を作る。除外した過去回を skipped に残す
- 14627: `uncheckCustomTodo` — 完了の取り消し（チェック式・時間計測式の共通処理）。まとめて除外した過去回も戻す
- 14638: `customTodoTimeFor` — 曜日別の時間（さらに直で分けられる）があれば優先、なければ基本の timeH/timeM。
- 14670: `customTodoSpan` — tt(customTodoTimeForの戻り値)から [startMin, endMin] を得る。終了未設定は既定12分。
- 14679: `customTodoIntervalLabel`
- 14701: `nextCustomTodoDate`

### TODOタブ（14712行〜）

- 14715: `prevDay` — 日付を1日前に戻す
- 14723: `isTodoDone` — 指定アイテムが指定日に完了しているか
- 14739: `calcStreak` — 指定アイテムの連続達成日数（vdの日まで何日連続か）
- 14750: `renderTodo`

### たまにやること（N日/N週/Nヶ月ごと・曜日/シフト連動）タブ（15064行〜）

- 15065: `renderOccasional`

### アルコールタブ（15213行〜）

- 15215: `tastingDetailBox` — お酒の記録の中身（1日の一覧でも、まとめの一覧でも同じ見た目で出す）

### 🍶 お酒の記録の一覧（日をまたいで全部見返す）（15232行〜）

- 15234: `allTastingNotes` — 記録のある1杯だけを集める。{ds, drink, t}
- 15239: `tastingSearchText`
- 15243: `sortTastingNotes`
- 15251: `renderTastingLogCard`
- 15293: `tastingLogBody` — 一覧の中身だけを描き直す（検索を打つたびに画面全体を作り直さないため）
- 15335: `renderAlcohol`
- 15536: `getSoberTime`
- 15550: `removeDrink`
- 15560: `adjustDrinkWater` — 飲酒項目ごとの水分（1単位=100ml=0.1L）を増減し、飲水量(d.water)にも反映
- 15573: `recordEnd`
- 15574: `clearEnd`

### 追加・編集モーダル（15576行〜）

### 🍶 お酒の記録（テイスティングノート）（15577行〜）

- 15590: `tastingOf`
- 15591: `hasTasting`
- 15593: `roundHalf` — 星の値は0.5刻み（0.5〜5.0の10段階）。範囲外・半端な数はここでそろえる
- 15596: `cleanTasting` — 「お酒との近さ」はノンアル（度数0%）のときだけの項目なので、度数が入っていれば落とす。
- 15605: `starsLabel` — 文字で書くときは「★4.5」。0.5刻みなので星の数だけでは半分を表せないため数で添える
- 15606: `nearLabel`
- 15609: `starPicker` — 同じ値をもう一度押すと消す。onPick を渡さなければ表示だけ（読むだけの場所で使う）
- 15628: `renderAddDrinkModal`
- 15784: `renderEditEndModal`

### ログタブ（15803行〜）

### 分析ハブ（サブタブ：日次・週次／睡眠／トレーニング／総合分析／AI分析）（15804行〜）

- 15806: `dayRoutineStats` — その日のルーティン達成状況（除外を除いた実達成率）
- 15817: `heatColor`
- 15826: `overallDoneOnDay` — その日、除外を除く全ルーティンを達成したか

### ストリーク（連続達成）＋保護（月1回まで未達成を許容）（15832行〜）

- 15836: `computeStreakProtected` — あれば1回だけ許容して継続（保護日は日数に加算しない）。
- 15852: `currentOverallStreak` — 現在の連続達成（今日が未完了でも「まだ失敗ではない」ので昨日から数える）
- 15858: `bestOverallStreak` — 直近days日での最長連続（保護ルール込み・振り返り用）
- 15869: `maybeCelebrateStreak` — マイルストーン到達をお祝い（達成時に一度だけ）

### 達成ハブ（達成・未来投資）（15878行〜）

- 15879: `renderAchieveHub`

### if-thenプランニングハブ（実行意図：つまずく場面の先手を決めておく）（15889行〜）

- 15890: `renderIfThenHub`

### つながりハブ：つながり習慣＋週次ふりかえり（15899行〜）

- 15900: `renderConnectHub`

### 動機づけ面談（MI）ハブ：動機のものさし＋チェンジトーク・ジャーナル（15910行〜）

- 15911: `renderMotivationHub`

### 未来投資パネル（我慢／未来につながる行動を回数・金額で集計）（15927行〜）

- 15928: `renderInvestPanel`
- 16129: `investSpendCard` — 🎁 貯金を使う（ご褒美で使った額を残高から引く）カード。達成サブタブに設置
- 16170: `renderAchievement`

## 📈 履歴（分析タブ）：睡眠とトレーニングを過去にさかのぼって見る（16371行〜）

- 16374: `miniBars` — 小さな棒グラフ。arr=[{ds,v,t}] を古い順に。zero:true で0起点、false なら最小値の少し下を底にする
- 16397: `histPeriodRow` — 期間の切り替え（7日/30日…）
- 16409: `histStatCells` — まとめの数字を横並びに。cells=[[値,ラベル,色],…]
- 16417: `histChips` — 指標の切り替えチップ

### 🛏 睡眠履歴（16428行〜）

- 16430: `sleepHistBars`
- 16438: `renderSleepHistory`

### 🏋️ トレーニング履歴（16480行〜）

- 16482: `trainHistBars`
- 16489: `goToTrainingDay`
- 16490: `renderTrainHistory`
- 16587: `renderAnalysisHub`
- 16620: `modeStatPeriod` — 未来の日は含めない（1日あたり平均が薄まらないようにするため）。
- 16651: `periodRangeTabs` — 期間の切替タブ（1日／1週間／1ヶ月）と ‹ › のナビ。分析カードで共用する。
- 16658: `periodNavRow`
- 16673: `modeSessionListBox` — 期間の端で切れたセッションは（前から）／（先へ）を添えて、途中で切れていることが分かるようにする。
- 16702: `modeCheckBox` — 🩺 記録の点検：重なりが見つかったら知らせる（直し方は点検画面でひとつずつ選ぶ）。無ければ null
- 16719: `renderModeStatCard`
- 16841: `modeDayMetrics`
- 16852: `modeConditionInsights`
- 16876: `renderModeInsightCard`
- 16905: `renderModeDaySection` — 日別セクション：1日1行の24時間帯（いつどのモードだったか）。タップでその日の内訳を展開。
- 16956: `renderSelfLogCard` — 回数・合計/平均の所要時間・心の調子の before→after・直近のメモを表示する。
- 17012: `renderLog`

### 分析タブ（17115行〜）

### 週次レポート（17116行〜）

- 17118: `renderWeekly` — 週の推移（元・週次分析）。日次ログに統合したので、外枠の余白は持たせない。
- 17291: `renderScoreTrend` — 体調スコアの推移（時系列）カード。30日/12週/12ヶ月で平均スコアの変化を表示
- 17388: `anaBlockOf`
- 17390: `anaScoreModel`
- 17404: `anaDayScore`
- 17405: `anaLogAdj`
- 17407: `anaTCrit` — t分布の両側95%点（表を直線で補間）
- 17413: `anaDesc`
- 17421: `anaLevel`
- 17423: `anaCompare` — 2グループの平均の差（a−b）。ばらつきが0でも割れるよう、分散の下限を 0.25（標準偏差0.5点）に置く
- 17430: `anaLevelChip`
- 17434: `anaSigned`
- 17436: `anaVerdictRow` — 比べた結果の1行（「AはBより +0.8点」＋信頼度）
- 17446: `anaGroupRows` — グループごとの平均（棒）と95%の範囲（細い線）。3件未満の行は薄くして「少ない」と出す。
- 17463: `anaGroupCard`
- 17478: `anaPrevDs`
- 17479: `anaHasDay`
- 17480: `anaShiftOf`
- 17481: `anaModeHoursFirst`
- 17508: `anaFactorDef`
- 17510: `anaInv` — 小さな行列の逆行列（ガウス・ジョルダン）。p は十数個まで
- 17522: `anaDayTable` — 日ごとの表（y＝その日の体調、x＝各要因）。days を指定すると直近その日数だけ
- 17535: `anaModel` — リッジ回帰。戻り値 {n, effects:[{k,label,icon,how,unit,beta,se,t,level,eff,effSe,nObs,impact}], re…
- 17589: `anaBestModel`
- 17615: `anaThreshold` — 差がいちばんはっきりする値を探す。たくさんの値を試すぶん偶然の差が出やすいので、t を 1.25 で割って厳しめに判定する。
- 17631: `anaThresholdText`
- 17637: `anaEffectText` — 1行の説明（「1時間多く眠ると +0.8点」）
- 17642: `anaFoods` — 品目が多いほど偶然大きな差が出るので、両側4日以上ある品目だけ・差は日数に応じて小さめに見積もる（×n/(n+6)）。
- 17660: `anaFoodCard`
- 17690: `saveAnaChanges`
- 17691: `addAnaChange`
- 17696: `removeAnaChange`
- 17697: `anaChangeResult`
- 17715: `anaSummaryText` — AI に渡す「アプリで計算した分析結果」（AI には解釈と提案だけを頼み、傾向の読み取りはこちらの計算に揃える）
- 17750: `anaChangesCard`
- 17796: `anaNightModeMins` — 夜の時間帯（ds-1 の 18:00〜ds の 6:00）に重なったモードの分数
- 17801: `anaDayModeMins`
- 17803: `anaModesFrom`
- 17804: `anaWdAt`
- 17805: `anaCraveMax`
- 17836: `anaRecentDays`
- 17838: `anaDrivers` — 手前の原因：結果を「〇〇」にして同じ仕組み（リッジ回帰・信頼度）で調べる
- 17845: `anaChangePoint` — 変わり目：直近180日の〇〇の推移で、前後の平均の差がいちばんはっきりする日を探す（前後14日以上・t を2で割って厳しめに）
- 17876: `anaDriverValText`
- 17884: `anaFit` — 汎用の当てはめ（結果 y を列 X で説明）。列は標準化してリッジ（λ=1）。戻り値は列ごとの係数（元の単位あたり）と標準誤差
- 17901: `anaMediators` — 途中の変化（経路）の候補：その日の気分・飲酒欲求・体調状態（その日の記録のうち、その状態が付いた割合）
- 17917: `anaMediation` — a＝〇〇が途中の変化に与える影響、b＝途中の変化が体調に与える影響（〇〇もそろえる）、間接効果＝a×b（Sobel の標準誤差で信頼度）
- 17941: `anaByBlock` — 効く時間帯：時間帯ごとの体調（補正済み）を結果にして同じ要因で当てはめ、〇〇の効果を比べる
- 17953: `anaWhy` — なぜ？の中身を1回分まとめて計算（行を開いたときだけ・キャッシュ）
- 17962: `anaAskWhyAI` — 🤖 一般的な仕組み（AI）：記録で確かめたことはアプリが出し、AI には「一般に知られている仕組み」だけを書いてもらう
- 17977: `anaWhyBox` — 行を開いたときの「なぜ？」の表示
- 18044: `anaFactorDetail` — 行をタップすると、その要因のグループ別の平均（詳しい内容）が開く。
- 18058: `anaRankingCard`
- 18126: `renderAnalysis`
- 18464: `aiTagChip`
- 18465: `renderAIAnalysisCard`
- 18517: `buildAnalysisContext` — 総合分析の入力コンテキスト（データ部分）を組み立てる（初回分析・対話で共有）
- 18542: `buildModeContext` — AIに渡す「生活モード（時間の使い方）」の要約。1日平均・構成比・目標達成・日別内訳。
- 18566: `runAI`
- 18602: `aiAnalysisChatSend` — 総合分析の対話（データを踏まえた自由な質問応答）

### AIに質問（単体チャット）：アプリ内データを幅広く参照して事実ベースで答える（18616行〜）

- 18626: `qaNorm` — ④ 質問に期間（先月・9月・先週の土曜…）があれば、その期間の1日ごとの記録を詳しく渡す（qaRange）。
- 18629: `qaDsOf`
- 18633: `evRemindOf` — 時刻の無いもの（終日の予定・TODO・目標・時刻なしの定期ルーティン）は今までどおり時刻：remind={t:"HH:MM", note?}
- 18637: `fmtRemindBefore`
- 18639: `remindNorm` — 形をそろえる：relative＝「◯分前」の形（時刻だけの古い印は、予定の開始時刻 startMin との差にする）／そうでなければ時刻の形
- 18648: `remindBox` — o.defT()＝時刻の形で印を付けたときに入れる時刻・o.key＝どの欄か（data-remindkey）
- 18692: `ctRemindStarts` — 1つでもあれば「予定の時間／◯分前」で選べる。全部同じ時刻ならその時刻を返す（違えば null＝日によって変わる）
- 18699: `ctRemindRelative`
- 18700: `ctRemindStart`
- 18702: `remindStored` — 保存する形（メモが空なら note を持たない）。印なしは undefined（項目ごと消える）。relative＝◯分前の形で持つ
- 18704: `evRemindLabel`
- 18706: `qaEvText`
- 18710: `qaRecordDays`
- 18718: `qaRecords`
- 18757: `qaKeywords` — それが無いときだけ、ひらがなのかたまりを助詞で区切って使う
- 18770: `qaSearch`
- 18789: `qaRange` — 質問の期間：今日・昨日・今週・先週・今月・先月・今年・去年・M月・M月D日・M/D・N日前・N週間前・Nヶ月前
- 18813: `qaHitLine`
- 18815: `qaHitsBox` — 根拠の一覧（回答の下）：タップでその日へ。予定はその日の予定、ほかは日記
- 18835: `qaDateLine`
- 18865: `buildQAContext`
- 18891: `aiQAChatSend`
- 18913: `renderAIHub` — ✨は蓄積データからの総括、💬は個別の疑問。順に並べると「まず全体、次に深掘り」で読める。
- 18919: `renderAIQACard`
- 18932: `renderAIChat` — AIチャットUI（分析・スケジュール共用）

## エクスポート・インポート（全データ対応）（18960行〜）

- 18965: `downloadJSON` — iPhone の Safari は、押した直後に URL を消すと保存されないことがあるので、少し待ってから消す
- 18971: `exportData`
- 18975: `exportDataInner`
- 18983: `buildBackupPayload` — バックアップの中身（手動の書き出しと ☁️ConoHa 同期で共通）

## ☁️ ConoHa 同期（v15.69）：第1段階＝自動でサーバに預ける／第2段階＝別の端末（PCなど）で読み込む（19062行〜）

- 19069: `getSyncCfg`
- 19070: `setSyncCfg`
- 19071: `syncReady`
- 19072: `syncDefaultDevice`
- 19074: `syncMarkDirty`

### 双方向の同期（v15.70）：項目ごとの「最後に変えた時刻」を持ち、両方の端末で変えたときは新しいほうを残して混ぜる（19081行〜）

- 19086: `syncUnits` — 時刻は端末ごとに _syncstamps（{ユニット:変えた時刻}）。消したユニットも消した時刻を残す（消したことも新しいほうが勝つ）。
- 19105: `syncElKey` — 一覧の1件を見分ける鍵：uid → t（記録した時刻）→ 中身そのもの（食べたものの名前など）
- 19107: `syncElTime` — 一覧の並び：時刻のあるものは時刻順（翌日のものは後ろ）、ないものは入れた順
- 19112: `syncBuild` — ユニットから中身を組み立て直す（syncUnits の逆）
- 19131: `getSyncStamps`
- 19132: `saveSyncStamps`
- 19135: `syncStampNow` — 前に見たときと比べて、変わった・消えたユニットに今の時刻を付ける（はじめては基準を覚えるだけ）
- 19145: `syncStampSoon`
- 19147: `syncDupSig` — 重複を見分けるしるし：種類・名前と時刻（時刻のない記録は重複を見ない）
- 19151: `syncMerge` — 両方にあって違えば、新しく書き出したほうを残す。返す {p, stamps, fromL(この端末から採った数), fromS(サーバから採った数)}
- 19172: `_hex`
- 19174: `syncDeriveKeys` — 合言葉 → 暗号の鍵（端末の中だけ）とサーバに見せる値。どの端末でも同じ合言葉なら同じ値になる
- 19180: `syncAesKey`
- 19182: `syncStreamBytes`
- 19184: `syncEncode` — 形式："HS1"＋圧縮(1)/なし(0)＋IV(12)＋暗号文
- 19191: `syncDecode`
- 19198: `syncFetch`
- 19203: `syncErrMsg`
- 19205: `syncUpload` — 今のデータを送る。force＝別の端末の新しいデータがあっても、この端末の内容で上書きする（前の版はサーバに残る）
- 19232: `syncMeta`
- 19234: `syncDownload` — サーバのデータ（id があればその版）を取ってきて、中身を返す
- 19242: `syncMergeFromServer`
- 19258: `syncApply` — asChange＝この端末の変更として扱う（過去の版に戻したとき：戻した所に今の時刻を付けて、次に送ると他の端末でも勝つ）
- 19275: `syncPullInteractive`
- 19289: `syncPutArchive` — 年ごとに書き出した記録（アーカイブ）を ConoHa にも預ける（版とは別の、消えない場所。暗号化は同じ）
- 19299: `syncListArchives`
- 19300: `syncGetArchive`
- 19306: `syncViewRemote` — ConoHa の過去の版・年ごとの記録を「見るだけ」で開く
- 19312: `syncMergeArchiveInteractive`
- 19320: `fmtSyncTime`
- 19322: `syncAutoTick` — 毎分：変更があってから2分たったら送る（失敗が続くときは5分あける）
- 19331: `syncCheckRemote` — 開いたとき・画面に戻ったとき：サーバの方が新しければ読み込む（この端末に送っていない変更があれば聞く）
- 19347: `syncPeriodicCheck`

## 📨 Claude からの提案（限定書き込み・v15.78）：Muse が propose.php に置いた暗号化され…（19364行〜）

- 19372: `propUrl`
- 19373: `propFetch`
- 19377: `propLoad`
- 19378: `propSave`
- 19379: `getPropCache`
- 19380: `getPropDone`
- 19381: `markPropDone`
- 19383: `propPeriodKeyOk` — 期間キーがアプリの形か（pkParse で読めて、中身も正しい）
- 19394: `_propStr`
- 19395: `_propInt`
- 19397: `propCheckOp` — 1つの op を確かめて、受け付ける項目だけにした形を返す（だめなら {err}）。dup＝もうあるので反映しない
- 19447: `propShopDup` — 買物リストに同じ文面の、まだ買っていない項目があるか
- 19449: `propValidate` — 提案全体を確かめる → {ok, ops:[{op,dup}], reason, err}
- 19459: `propRefresh` — サーバの保留中の一覧を見て、新しい提案を取ってくる（同期のついで）
- 19483: `propItems` — 表示用：今のデータで確かめ直した提案の一覧（反映待ち）と、読めない・形が違うもの
- 19488: `propPickedColor` — 🎨 提案の予定に自分で選んだ色（提案ID→操作の番号→色。端末の中だけ・決めたら消す）（v15.94）
- 19489: `propDecide`
- 19528: `propDeleteBad`
- 19535: `propOpText` — 提案の1つの操作を読みやすく
- 19545: `proposalsCard` — ホームの「📨 Claude からの提案」カード（反映待ちがあるときだけ）
- 19575: `renderSyncPanel` — ⚙設定のカード
- 19694: `importData`
- 19717: `backupSummary`
- 19730: `applyBackupPayload` — バックアップの中身を今のデータに反映する（手動の読込と ☁️ConoHa から読み込むで共通。今のデータは上書き）

### バックアップの閲覧（読み取り専用・現在のデータは上書きしない）（19809行〜）

- 19811: `viewBackupFile`
- 19821: `viewBackupPayload` — バックアップの中身を「見るだけ」で開く（今のデータは保存も上書きもしない）。ファイルからと ☁️ConoHa から（過去の版・年ごとの記録）で共通
- 19859: `exitBackupView`
- 19868: `renderAddNapModal`
- 19917: `renderAddAwakeModal`
- 19959: `recentMedNames` — 過去に記録した薬名（よく使う候補）
- 19966: `renderAddMedModal`
- 20016: `renderTemptationModal` — 🚪 外に飲みに行きたくなったら押す「踏みとどまりボタン」
- 20150: `renderAddEjacModal`
- 20212: `renderEditSessionModal`
- 20261: `renderCustomTodoModal`
- 20544: `renderEditCheckTimeModal`

### 🕒 モードの時間を直すモーダル（20577行〜）

### 🕒 モードの時間を挿入するモーダル（20580行〜）

- 20582: `openModeInsert` — 記録し忘れた時間を後から埋めたり、長いモードの途中に別のモードを差し込む。
- 20595: `renderModeCheckModal` — 🩺 モードの記録の点検：見つかった問題をひとつずつ、どう直すか選ぶ
- 20666: `renderModeInsertModal`
- 20754: `openModeTimeEdit`
- 20763: `renderModeTimeModal`
- 20893: `renderEditTimerModal`

## 起動（20944行〜）

- 21031: `updateNowLine` — 現在時刻ラインだけを再描画なしで自動更新（30秒ごと）
