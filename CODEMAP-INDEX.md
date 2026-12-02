# CODEMAP-INDEX — health.html の関数・区切りの一覧（自動生成）

> **手で直さない。** `node tools/codemap-index.js` で作り直す（v15.107 時点・トップレベルの関数 1181 個）。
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
- 2021: `windLeadCommon`
- 2023: `windLeadForShift` — v15.107：直ごとの寝支度リード（sleepGoal.windLeadByShift={s1,s2,off,off2}・無い直は共通）
- 2024: `windLeadMin`
- 2026: `sleepGoalByShift` — 睡眠目標が直別か（byShift または 連動先の睡眠パターンがbyShift）
- 2028: `bedTimeForShiftKey` — 各直の就寝時刻 {H,M}（連動パターン→byShift設定→共通の順）
- 2033: `bedTimeCommon`
- 2035: `syncWindPattern` — 寝支度パターンの時刻を「就寝目標−リード」へ自動同期（直別なら各直で）
- 2049: `sleepNightDay` — 就寝の「夜」を所有する日：午前中（0〜11時）はまだ前夜の続きなので前日を指す
- 2050: `windTargetNightMin`
- 2051: `windCountdownMin`
- 2052: `toNightMin`
- 2053: `bedFloatToNightMin`
- 2054: `fmtHM`
- 2056: `sleepTargetForDate` — その日の就寝/起床目標（直別が有効ならその日のシフトで、無ければ共通）
- 2062: `bedTargetNightMin`
- 2064: `recentBedNights` — 直近days夜の実就寝（夜基準分＋その夜の目標とのズレdev）。昨夜(=昨日のbedTime)から過去へ
- 2066: `bedDrift` — ドリフト（目標より遅い方向のズレdevが増えている＝diffが正）
- 2072: `bedStreak` — 目標±許容内に寝た連続夜数（その夜の目標で判定）
- 2074: `bedCountdownMin` — 今夜の就寝までの分（負=超過）。今日のシフトの目標で
- 2075: `windDownAt`
- 2079: `startWindDown` — 新しく記録したときだけ true を返す。
- 2088: `saveWindDownTime` — 0〜11時の指定は「その夜の翌日」＝日付をまたいだ深夜として扱う。
- 2100: `openWindEdit` — 🛏 寝支度の時刻を編集するUIを開く（いまの記録値を初期値にする）
- 2104: `goToSleepSettings`
- 2106: `sleepRhythmSettingsCard` — 就寝リズムの設定カード（設定画面に配置）。目標の入力フォーム
- 2189: `sleepRhythmCard` — 就寝リズムカード（full=生活記録：推移まで／compact=ウィジェット）※設定は設定画面
- 2315: `backupDaysAgo` — 最終バックアップからの経過日数（未実施は null）

## 🌙 睡眠前モード（寝支度を始めると全画面で起動する専用画面）（2322行〜）

- 2327: `routineGroupItems` — 指定グループ（例 "night" / "morning"）に割り当てたルーティン項目を、ルーティンと同じ並び順で返す
- 2334: `itemModes` — 表示するモードは複数選べる（modes:[…]）。mode は先頭のモード（旧版との互換のため一緒に持つ）
- 2335: `setItemModes`
- 2336: `routineItemsForMode`
- 2342: `routineModeSections` — 未所属の項目は最後に「その他」としてまとめる。 -> [{key,title,color,items}]
- 2355: `windDownChecklistItems`
- 2357: `toggleTodoQuick` — 汎用の「完了/未完了」トグル（チェック式・タイマー式の両対応。睡眠前モード用の簡易版）
- 2375: `sleepModeTick` — 時計を1分ごとに更新（睡眠前モード起動中のみ）
- 2380: `exitSleepMode`
- 2382: `sleepModeEntryCard` — 睡眠前モードの入口カード（寝支度中〜就寝記録まで表示）
- 2395: `renderSleepMode`

## 🧭 セルフモード（気分・状態の切り替え支援）— 睡眠前モードの汎用版（2528行〜）

## 🕒 ライフモード（常に1つの生活モードに属し、時間を記録する）（2541行〜）

- 2572: `isCareMode` — ケアモード（時間は計測するが「いつもの生活」ではないモード）かどうか
- 2573: `getLifeModes`
- 2579: `migrateModeOrder`
- 2591: `migrateSeikatsuMode`
- 2619: `saveLifeModes`
- 2620: `lifeModeDef`
- 2622: `migrateLifeModes` — 既存の保存済みモード一覧に、新しい既定モード（朝/飲み/睡眠前など）を不足分だけ補完
- 2624: `getModeLog`
- 2628: `saveModeLog`
- 2629: `currentModeSession`
- 2630: `currentLifeModeKey`
- 2633: `dayCutoffH` — 就寝を記録し忘れた場合の安全弁として、フォールバック時刻（既定12:00＝正午）以降は当日にする。
- 2636: `activeDay` — 起床を記録しないままでも、dayCutoffH（既定12時）を過ぎたら当日にする
- 2643: `nightDayOf` — その時刻の「夜」の日（就寝・中途覚醒を持つ日）と「朝」の日（起床を持つ日）。正午より前は前の晩の続き
- 2644: `wakeDayOf`

### 🔊 Alexa連携（2645行〜）

### 名前付きトリガー（2655行〜）

- 2657: `getAlexaTriggers` — 「照明を落とす」のように名前を付けて1つ作っておき、モード・予定・就寝目標などから選ぶ。
- 2658: `getAlexaModes`
- 2659: `getAlexaSleep`
- 2660: `alexaTrigger`
- 2661: `alexaTriggerReady`
- 2662: `newAlexaTriggerId`
- 2663: `addAlexaTrigger`
- 2664: `setAlexaTrigger`
- 2665: `removeAlexaTrigger`
- 2671: `saveAlexa`
- 2676: `migrateAlexaHooks` — 旧い形（モードごとにURLを直接持っていた）を、名前付きトリガーへ移す
- 2692: `alexaRelayUrl`
- 2693: `alexaUsingRelay`
- 2695: `alexaCall` — 叩く。done({ok,msg,body,status,blind}) で結果を返す（そのまま叩くときは blind=true＝結果が分からない）
- 2718: `alexaFireMode` — モードに入ったとき。起動直後の自動復帰では鳴らさない（開くたびに鳴ってしまうため）
- 2728: `switchLifeMode`
- 2737: `noteWakeOnLeaveSleep` — 夜中に🏠生活などへ一時的に移っただけ（トイレ等）では起床にしない（そのあと睡眠へ戻ることがあるため）
- 2747: `recordSleepAwakening` — 夜中に目が覚めて落ち込み・さみしいモードを使った時間は、眠れていない時間だから。
- 2806: `awakeDayOf` — 中途覚醒は「その夜の日」（就寝と同じ日）に持つ（v15.34。以前は目が覚めた朝の日）
- 2809: `noteAwakeOnCareEnter` — 手で先に押してあればそちらを使う。睡眠へ戻ると上で締め、朝などへ出たら起床なので消す。
- 2823: `getModeGoals` — モード別の「1日の目標時間（分）」。0/未設定なら目標なし
- 2824: `saveModeGoals`
- 2827: `modeGoalOf` — 古い形（数値ひとつ＝これ以上）もそのまま読めるようにしておく。
- 2833: `modeGoalMin`
- 2834: `modeGoalMax`
- 2835: `setModeGoal`
- 2842: `modeGoalStatus` — 目標に対していまどうか。以上／以下のどちらを外しているかまで返す
- 2848: `modeGoalLabel`
- 2854: `nonCareModes` — 既定モードにできるのは「いつもの生活」側のモードだけ（ケアは除く）
- 2855: `getDefaultMode`
- 2859: `modeUsesTags`
- 2860: `getModeTags`
- 2865: `saveModeTags`
- 2866: `currentModeTag`
- 2869: `setCurrentModeTag` — そこまでの時間を前のタグのまま残すため、セッションをその場で区切って新しく始める。
- 2877: `modeTagTotalsForDay`
- 2883: `modeTagTotalsForRange`
- 2884: `setDefaultMode`
- 2885: `ensureActiveMode`
- 2887: `gohomeComplete` — 帰宅ルーティン（gohomeグループ）が全て完了しているか。項目が無ければ完了扱い
- 2888: `endLifeMode`

### 🕒 モードの時間を直す（2889行〜）

- 2896: `modeSessionBounds` — その境目を動かせる範囲と、一緒に動く隣のセッションを返す
- 2914: `setModeSessionTime` — 実際に動かす。範囲外なら理由を返して何も変えない

### 🛏 寝支度スタート ↔ 🌙睡眠前モードの開始 を同じ時刻に保つ（2922行〜）

- 2927: `nightDayOfTs` — その時刻が「どの夜のもの」か。正午より前は前日の夜（深夜＝その夜の続き）
- 2929: `sleepprepSessionForNight` — その夜の睡眠前モードのセッション（いちばん新しいもの）
- 2935: `syncWindDownFromMode` — モードの開始を直した → 寝支度スタートも同じ時刻にする
- 2945: `syncModeFromWindDown` — 前後のモードとぶつかって動かせなかったときは、その理由を返す（記録自体は残す）
- 2962: `insertModeSession` — 終わりが「いま」に届くときは、その挿入が進行中のモードになる。
- 2996: `mergeAdjacentModes` — 隣が同じモードになったらつなげ、1秒未満の切れ端は捨てる（無駄な切り替えを残さない）
- 3013: `deleteModeSession` — 消したのが進行中なら、前のモードが進行中に戻る。

### 🕒 モードの記録の点検（3026行〜）

- 3035: `modeFixDefault`
- 3037: `modeOverDays` — 1日の合計が24時間を超えている日
- 3046: `modeLogProblems`
- 3072: `applyModeLogFixes` — 選んだ直し方を当てる。choices={問題id:選択肢}（省略は既定）。返り値＝直した件数
- 3108: `zeroModeSessions` — 1分未満で終わっている記録（一覧で「0分」に見えるもの）をまとめて消す
- 3109: `cleanupZeroModes`
- 3128: `resolveModeTime` — 0時をまたぐモード（睡眠など）でも「前日にする」のような操作が要らない。
- 3141: `nextModeAfter` — このモードを終えたら次に入るモード（ボタンに行き先を出すために使う）
- 3151: `nextModeLabel`
- 3153: `prevNonCareSession` — 進行中セッションより前にいた「ケアでない」モード（ケアを終えたら元いた生活へ戻すために使う）
- 3159: `finishLifeMode` — モードを終了する。次モードが決まっていればそこへ自動で切り替える（決まっていなければ既定モードへ戻る）
- 3173: `isPeek` — 時間は記録されず、モードを終える/切り替える操作はプレビュー中は出さない。
- 3174: `closePeek`
- 3180: `peekDisabled`
- 3190: `careQuickRow` — ケアを終えると直前のモードへ自動で戻るので、押しても居場所は失われない。
- 3209: `peekBanner`
- 3223: `openLifeMode`

### 自動切替（勤務シフト起点。手動切替は次の境界まで優先）（3240行〜）

- 3241: `autoModeKey`
- 3248: `saveAutoState`
- 3250: `autoModeTick` — 実行：勤務境界をまたいだら自動でモードを切替。true を返したら再描画が必要

## 🔔 セルフスイッチ・ナッジ（今の状態に合わせて切り替えを提案）（3270行〜）

- 3273: `getWakeGoal`
- 3274: `saveWakeGoal`
- 3275: `wakeGoalMinsFor`
- 3276: `moodCheckMin`

### 🔔 通知（切り替え提案）の項目と設定（3277行〜）

- 3301: `nudgeDef`
- 3303: `fmtMinLabel` — 分 → 「90分」「3時間」「1時間30分」
- 3304: `getNudgeRules`
- 3309: `nudgeOn`
- 3311: `nudgeNum` — その項目の時間設定（分）。未設定なら既定値
- 3316: `setNudgeNum`
- 3323: `setNudgeOn`
- 3325: `sleepNudgeLead` — 就寝の提案を出し始める「目標の何分前から」。未設定なら就寝リズムのカウントダウンに合わせる
- 3327: `quietHours` — 端末通知を鳴らさない時間帯（バナーは出る）。from==to なら無効
- 3328: `inQuietHours`
- 3333: `notifyRepeatMin`
- 3334: `nudgeCfgPayload`
- 3335: `applyNudgeCfg`
- 3336: `saveNudgeCfg`
- 3338: `canNotify` — 端末通知（ローカル通知）。サーバなしのためアプリ起動中/バックグラウンド中のみベストエフォート
- 3339: `requestNotify`
- 3343: `fireNudgeNotification`
- 3352: `nudgeNotifyTick` — 「通知を出さない時間帯」の間は鳴らさない（アプリ内のバナーは今までどおり出る）
- 3364: `getNudgeState` — 当日・トリガー別の snooze/dismiss/answered 状態
- 3365: `saveNudges`
- 3366: `nudgeR`
- 3367: `nudgeActive`
- 3368: `snoozeNudge`
- 3369: `dismissNudge`
- 3372: `mealKeyFromTitle`
- 3378: `mealRoutineDone`
- 3380: `scheduledMealsForDay` — その日の予定から食事の予定時刻を集める（同じ食事は最も早い予定を採用）。{key,startMin,label}[]
- 3388: `currentMealDue` — 予定時刻を過ぎて未記録の食事があれば返す（予定時刻〜+2時間の間だけ提案）
- 3395: `evalNudges` — 全ルールを評価して最優先の1件を返す（なければ null）
- 3422: `afterMoodRecorded` — （絵文字5択だった頃と同じしきい値。1〜10 のうち 4以下＝落ち込み、10＝たかぶり）
- 3428: `nudgeBanner`
- 3459: `modeTotalsForDay`
- 3461: `modeTotalsForRange` — 複数日のモード別時間を合算（キー→ミリ秒）
- 3465: `modeSessionsForRange` — 合計は modeTotalsForRange と一致する。
- 3480: `modeSegmentsForDay` — その日(0〜24時)を、選択していたモードで切り出したセグメント。予定タブの色帯と日別集計で共用。
- 3491: `routineItemSec` — ルーティン項目の当日の計測秒（タイマー式：セッション/開始終了の合計。実行中は現在まで加算）
- 3494: `openRoutineTimeEdit` — モード画面からルーティンの記録時刻を直す（タスクタブと同じ画面を開く。vd はモード画面の日＝state.rtEditVd）
- 3505: `rtTimeChip` — 「7:30 ✏️」のような小さい時刻ボタン（押すと時刻を直す画面）
- 3507: `routineItemRow`
- 3573: `lifeTick`
- 3575: `renderModeSwitcher` — フルスクリーン：モード切替画面（生活モード＋ケアモード＋編集）
- 3622: `renderModeEditor`
- 3677: `notifyNumField` — ①全体のON/OFF ②端末通知 ③通知を出さない時間帯・再通知の間隔 ④項目ごとのON/OFFと時刻・分
- 3685: `nudgeRuleCard` — 1項目ぶんのカード（ON/OFF＋その項目の時間設定）
- 3738: `renderNotifyPanel`
- 3746: `renderNudgeConfig`
- 3802: `addWaterGlass` — 💧 水を1杯（0.2L）足す。モード画面のボタンはどれもこれを使う
- 3804: `openAddDrink` — 🍺 飲み物の追加画面を開く（アルコールタブと同じ）。nextDay＝翌日扱いで記録する（深夜0時すぎの基準日ずれ）
- 3809: `openFoodFor` — ・品目名の一覧（foods）に無くても、食事ごとの記録（foodLog）にある品目は選んだ状態にする
- 3816: `openFoodRecord`
- 3818: `foodMerge3` — 自分の変更（開いた時点 base → 画面の draft・sel）を、いまの記録 cur に重ねる。返す {log, foods}
- 3832: `foodRebase` — 記録画面を開いている間に同期などで記録が変わったら、画面の中身を最新に合わせ直す（自分の変更は残す）

### 🧘 瞑想タイマー（🛋休息モード）（3840行〜）

- 3848: `timerVibrate`
- 3849: `medChime`
- 3856: `medStart`
- 3864: `medStop`
- 3865: `medFinish`
- 3871: `medEnsureTick`
- 3880: `drinkRecordList` — 🍺 その日に飲んだものの一覧（種類・量・度数・時刻＋飲み終わり／削除）。🍶飲みモードと🍻外飲モードで同じものを使う。無ければ null
- 3897: `meditationTimerCard`
- 3918: `lifeActionBtn`
- 3920: `lifeRoutineChecklist` — 指定した項目リストを1枚のチェックリストカードとして描画（見出し・達成数・合計時間つき）
- 3934: `customTodosForMode` — ・完了したものは非表示
- 3955: `modeCustomTodoRow` — 定期ルーティンの1行（チェック式＝✓トグル／時間計測式＝▶開始・⏹停止）。予定タブにあったものと同じ操作。
- 4015: `appendModeRoutines` — そのモードに割り当てられたルーティンを、まとめごとのカードにして inner に追加する
- 4029: `appendModeCustomTodos` — 🔁 定期ルーティン（このモードに割り当てた分）をカードにして追加
- 4040: `modeTagPicker` — 🏷 モードのタグを選ぶカード（交流モードなど）。その場で追加・改名・削除もできる。
- 4078: `renderLifeScreen` — 背景のグラデーションは上が半透明なので、下に #0b1120 を敷いて後ろのアプリ画面が透けないようにする
- 4230: `getSelfChecksCfg`
- 4235: `saveSelfChecksCfg`
- 4237: `selfChecklistCard` — モードのチェックリスト（表示＋その場編集）。チェック状態は state.selfChecks に添字で保持（モード起動ごとにリセット）
- 4274: `getSelfModeLog`
- 4275: `saveSelfModeLog`
- 4277: `enterSelfMode` — resume=true（既に進行中のモードを開き直した）のときは、経過時間・チェック・待ちタイマー・メモ・気分を引き継ぐ
- 4290: `selfModeStartAt` — 開き直しやアプリ再起動でもリセットされないようモードセッションの開始時刻を使う。
- 4296: `exitSelfMode` — opts.keepMode＝モードの時間は終わらせない（このあと自分で次のモードを選ぶとき。選んだ時点で朝の時間が終わる）
- 4323: `leaveSelfScreen` — ヘッダーの現在モードバーからいつでも戻ってこられる。
- 4327: `selfModeTick`
- 4331: `breathingGuide`
- 4342: `selfCondHour` — 記録先は基準日(activeDay)の「現在の時刻」。
- 4346: `selfCondDay` — 「前日の同じ時刻」（＝24時間前）に入ってしまうため、ここでは必ず実際の日付を使う。

### 💓 脈拍（任意）：数字を入れるか、15秒のタイマーで測る（4347行〜）

- 4352: `pulsePhaseAt`
- 4353: `pulseStart`
- 4354: `pulseStop`
- 4355: `pulseEnsureTick`
- 4367: `pulseValid`
- 4369: `pulseField` — cur＝いまの値（回/分 or null）、onSet(v)＝値を入れる、key＝どの入力欄か、pal＝色
- 4422: `selfCondRecorded` — その時間に体調の記録があるか（体調記録タブで入れた分も含む）
- 4428: `selfCondBuf` — 入力中の下書き（日付＋時刻が変わったら既存の記録から作り直す）
- 4443: `appendModeCondition` — どのモード画面でも同じ体調記録カードを出す。その時間に記録があれば1行の記録済み表示にする。
- 4449: `selfCondDoneRow` — 記録済みの時間は入力欄を出さず、1行の記録済み表示（✏️で修正できる）
- 4469: `selfConditionCard`
- 4543: `selfActionBtn`
- 4545: `ejacRows` — 💧 射精の記録：一覧の取得と、記録/編集モーダルの起動・削除。生活記録とエロモードで共用。
- 4551: `openEjacModal` — 0時を過ぎていると今の時刻は基準日の「翌日」にあたるので ON にして渡す（飲み物の追加と同じ扱い）。
- 4560: `deleteEjac`
- 4569: `ejacSectionForMode` — 🔥エロモード内の「射精の記録」セクション（記録画面を開く／一覧／編集・削除）
- 4597: `renderSelfMode`
- 4766: `bigExitBtn` — opts.pick＝記録して終えたら、決まったモードへは移らず「モードを選ぶ」画面を開く（☀️朝モード）

### ウィジェット（今日の予定＋ルーティンをまとめて素早く確認・チェック）（4773行〜）

- 4775: `renderWidgetView` — URLハッシュ #widget で直接起動でき、ホーム画面ショートカットから開ける。
- 5159: `exitWidget`

### 今日タブ（5161行〜）

- 5162: `renderToday`

### 🌙 中途覚醒を睡眠と同じ「時刻の欄＋今」で記録する（5174行〜）

- 5178: `newAwakeUid` — 同じ日の中で重ならない uid（同じミリ秒に自動と手入力が重なっても取り違えないように）
- 5179: `openAwake`
- 5180: `awakeSpanMins`
- 5181: `setAwakeStart`
- 5187: `setAwakeEnd`
- 5196: `awakeRange` — 夜の通し分（その朝の前日 0:00 起点。12時より前は朝の側）。中途覚醒の重なりを調べるのに使う
- 5197: `awakeFromRange`
- 5202: `mergeAwakeInto` — まとめた記録は先にあった方の uid を引き継ぎ、ケアから入った印（modeLabel）はどれかに付いていれば残す。

### 💤 昼寝も中途覚醒と同じ「時刻の欄＋今」（v15.105）：寝た時刻だけ入れると「記録中」（open:true・mins:0）、起きた時…（5213行〜）

- 5214: `openNap`
- 5215: `setNapStart`
- 5220: `setNapEnd`
- 5226: `cancelOpenNap`
- 5227: `cancelOpenAwake`
- 5228: `awakeTimeRow`
- 5249: `buildSleepSections` — 睡眠関係のセクション（睡眠・就寝リズム・中途覚醒・昼寝）。生活記録から【睡眠】サブタブへ分離

### 🛏 夜ごとの睡眠（分析→睡眠の履歴で使う）（5399行〜）

- 5404: `sleepLogNight`
- 5426: `sleepLogNights` — 直近n夜（今夜から過去へ）。今夜はまだ就寝前のことがあるので、記録があるときだけ含める
- 5432: `sleepLogSummary` — 平均などのまとめ（記録のある夜だけで計算）
- 5446: `sleepLogBand` — 1夜ぶんの帯（18:00〜翌12:00）。就寝→起床を塗り、中途覚醒は抜き、寝支度と就寝目標の印を出す
- 5472: `sleepNightJumpDS` — 行をタップしたときの行き先もその朝に合わせる。まだ朝が来ていない夜（今夜）は就寝日のまま。
- 5474: `sleepNightRow` — 夜ごとの1行（分析→睡眠の履歴）
- 5510: `sleepLogLegend`
- 5514: `goToSleepHistory`
- 5515: `renderSleepPanel`
- 5531: `renderDailyPanel`
- 5737: `renderSummaryCard`

### 目標タブ（5767行〜）

- 5769: `getGoalKey`
- 5788: `goalPeriodLabel`
- 5807: `saveGoalTree` — 目標ツリー（年間目標→下位目標へ掘り下げる階層構造）
- 5808: `gtNewId`
- 5810: `gtFind` — 再帰探索：id のノードと親配列を返す
- 5820: `gtCollectByPeriod`
- 5828: `dailyGoalStart` — 一日目標の複数日対応：dailyEnd があれば periodKey の日付〜dailyEnd の各日に表示。完了は日ごと(dailyDone)。
- 5829: `isRangeDaily`
- 5830: `gtDailyActive`
- 5831: `gtCollectDaily`
- 5834: `gtCollectPeriodlessActive` — 予定タブ・今日ヴィジェットに「今やるべき具体目標」として表示するため。{node, anc}（ancは連動元の期間目標）。
- 5845: `dailyGoalDone`
- 5846: `setDailyGoalDone`
- 5848: `setGoalDone` — 目標の達成状態を切替。達成時は達成時刻(doneAt)を記録し、予定の「実績」に達成マーカーとして表示できるようにする。
- 5852: `openGoalAsEvent` — fromGoal等の紐付けは一切しないため、予定を実績化しても目標は達成にならず、目標を達成しても予定は消化されない。
- 5870: `goalEvents` — 🎯 その目標から作った予定（単発＋繰り返し）。予定側の goalId で結びつく

### 🎯目標の期間 ↔ その目標から作った予定の日付 を連動させる（5879行〜）

- 5883: `daysBetweenDS`
- 5885: `shiftLinkedEvent` — 予定1件を delta 日ずらす（単発はscheduleの中で移動、繰り返しは開始日をずらす）
- 5903: `syncGoalFromEvent` — 日次＝その日に、週間〜年間＝その日を含む期間に。変えたときは新しい期間のラベルを返す
- 5922: `syncEventsFromGoal` — ② 目標の期間が変わった → その目標から作った予定も同じ日数だけずらす。動かした件数を返す
- 5938: `goalEventTimeLabel` — 予定1件の時間ラベル（終日／繰り返しも扱う）
- 5945: `goToGoalEvent` — その予定を予定タブで開く（日ビュー・その日付へ）
- 5950: `dailyRangeLabel`
- 5952: `goalScheduleTargetDate` — 目標を予定化する際の初期日付：期間目標はその期間内なら今日、未来の期間なら開始日
- 5963: `goalScheduleBtn` — 📅 予定に追加。すでにこの目標から予定を作ってあれば、ボタンではなく**その予定の日付**を出す（タップでその日へ）

### 🎯 目標の達成判定（アプリ内でここ1本に統一する）（5977行〜）

- 5986: `goalRule` — （やっていない日を「やった」ことにしないため）。
- 5995: `goalAchieved`
- 6006: `goalGauge` — 進捗ゲージ（直下の子で数える）。子が無ければ null
- 6018: `migrateGoalRules` — ルール自体は「自分で判定」に寄せる（勝手に未達成へ戻さない）。
- 6033: `goalIsRollup` — ゲージで表す目標か（子があり、かつ自分で判定するのでないもの）＝週次などの積み上げ型
- 6035: `goalRuleChooser` — 達成ルールの選択UI（下位目標を作るときと、目標の編集画面の両方で同じものを使う）
- 6052: `goalPeriodRange` — periodKey → 日付範囲 {start,end}
- 6063: `countLinkedRoutineDone` — 連結した習慣（ルーティン/定期ルーティン）の期間内の実施回数
- 6079: `linkedRoutineNames` — 連結習慣の名前一覧
- 6083: `buildGoalCoachContext` — AIコーチ用：目標ツリーを階層・期間・進捗・連結習慣つきで文字列化
- 6100: `gtCollectByPeriodCarry` — same-type の periodKey は同一プレフィックスなので文字列比較で前後判定できる。
- 6114: `pkParse` — periodKey（例 quarterly_2026-Q1）の解析・表示・生成
- 6123: `pkLabel`
- 6132: `pkShort`
- 6142: `pkDefault` — 期間タイプ選択時の既定 periodKey（親の年に合わせ、閲覧中の日付を基準に）
- 6156: `migrateGoalsToTree` — 旧・期間別の自由記入目標(state.goals)を目標ツリーへ一度だけ移行する
- 6175: `gtAddChild`
- 6181: `gtUpdate`
- 6182: `gtDelete`
- 6185: `goalSortDate` — 下位目標の並び替え用の日付キー（期間の開始日。期間なしは末尾）
- 6187: `sortedGoalChildren` — 子目標を日付順に並べる（同日は元の順序を維持＝安定ソート）
- 6188: `renderGoalTreeNode`
- 6246: `renderGoalTreeModal`
- 6485: `renderGoalTree`
- 6520: `renderGoals`
- 6629: `renderGoalPeriodModal` — 期間別カードのヘッダーをタップ → その期間の目標一覧（編集・追加）

### 目標履歴モーダル（6704行〜）

- 6705: `renderGoalHistory`

### 目標履歴編集モーダル（6778行〜）

- 6779: `renderGoalEditModal`
- 6842: `renderKondo`
- 6994: `renderCravingGraph` — 飲酒欲求（時間別）グラフ。閲覧のみ（入力は体調記録の各時間から）。アルコールタブに表示。
- 7021: `doFetchWeather`

### スコア記録モーダル（7074行〜）

- 7075: `openScoreModal`
- 7083: `renderScoreModal`

### 🍽 食べたものの一覧（自分で編集できる）（7160行〜）

- 7163: `defaultFoodCats` — 記録（daily.foods）は品目の「名前」の配列なので、一覧から消しても過去の記録はそのまま残る。
- 7165: `getFoodCats` — 既定の一覧は「まだ一度も保存していないとき」だけ使う。自分で変えた一覧が常に優先で、空にしても初期の内容は戻さない
- 7166: `saveFoodCats`
- 7167: `foodCatOf`
- 7168: `foodDaysWith`
- 7170: `addFoodItem` — 追加：空・同名（どのカテゴリでも）は受け付けない。戻り値はエラー文（""＝成功）
- 7177: `renameFoodItem` — 名前を変える。past=true なら過去の記録の名前も変える（同じ食べ物として続けて数えるため）
- 7194: `removeFoodItem`
- 7198: `setFoodEmoji`
- 7203: `moveFoodItem`
- 7207: `addFoodCat`
- 7212: `setFoodCat`
- 7213: `removeFoodCat`
- 7214: `moveFoodCat`

### 食材選択モーダル（7219行〜）

- 7220: `foodInput`
- 7226: `foodMiniBtn`
- 7232: `foodAddRow` — 編集モードの品目の追加欄

## 🍽 水分・栄養の「今の目安」（v15.44）（7245行〜）

- 7332: `foodRefKey`
- 7334: `foodNutriRefOf`
- 7346: `getFoodNutri`
- 7347: `saveFoodNutri`
- 7349: `foodNutriOf` — 1人前の値（自分で入れた値 → 最初からの目安 → 食品成分表の目安（名前で探す）→ なし＝未設定）
- 7350: `setFoodNutri`
- 7352: `nutriBody` — 体重（体組成の最新 → 飲酒の設定の体重 → 60kg）と基礎代謝
- 7355: `nutriTrainHours` — その日のトレーニングの時間（🏋️トレーニングモードの時間）
- 7357: `getNutriGoal` — 1日の目標を自分で決めた項目（state.nutriGoal＝{w,p,f,c,fib}。入れていない項目は体重からの自動）
- 7358: `saveNutriGoal`
- 7359: `setNutriGoal`
- 7360: `nutriAutoTargets`
- 7368: `nutriPctOf`
- 7369: `nutriTargets`
- 7381: `setNutriGoalPct`
- 7382: `setNutriGoalKcal`
- 7383: `setNutriGoalMode`
- 7386: `nutriIntake` — log を渡すと保存前の下書き（食べたものの記録画面）で数える
- 7399: `drinkCarbG`
- 7402: `nutriNowMin` — その日の「0時からの分」（0時を過ぎた夜は1440以上）
- 7404: `nutriDayFrame` — 起床・就寝目標（分）と食事の時刻
- 7414: `nutriPace` — 今の目安：水分（ml）と栄養（1日の何割か＋次の食事）
- 7424: `foodNotesOf` — 品目に付けたメモ（その日の foodLog の note。食事ごとに違えば「・」でつなぐ）と、メモつきの表示名（v15.106）
- 7425: `foodWithNote`
- 7426: `foodDraft`
- 7429: `newFoodLogUid`
- 7434: `foodMealTimes`
- 7437: `foodMealNearest`
- 7439: `foodMealOf`
- 7441: `foodMealT` — 記録に入れる t：区分の目安の時刻。ただし今日の記録で目安がまだ先なら今の時刻（食べたから記録する＝もう「とった」量に数える）
- 7443: `foodMealNextFree` — 同じ品目を別の食事でも食べた（2行目以降）ときの区分：いつもの区分がまだ使われていなければそれ、使われていれば次の食事から空いているもの
- 7446: `foodMealDefault` — 新しく選んだ品目の区分：🍺飲みモードの上から開いたら晩酌、ほかは今の時刻にいちばん近い食事（基準日が今日でなければ夕食）
- 7449: `foodDraftAdd` — meal を渡せばその区分で（渡さなければ foodMealDefault）
- 7450: `fmtFoodT`
- 7452: `foodNutriEditor` — 品目の栄養（1人前あたり）を直す欄
- 7470: `nutriRow` — 水分・栄養の1行（とった量／今の目安・バー・1日の量）。ウィジェットと日記の💧飲水量で共通
- 7487: `nutriCard`

### 🕰 しばらく食べていないもの（7544行〜）

- 7547: `foodLastEatenMap`
- 7548: `foodStaleList`
- 7554: `foodDaysAgoLabel`
- 7556: `foodNutriFolded` — 食べたものの「今の栄養」（たんぱく質・脂質・炭水化物・食物繊維。ウィジェットと同じ1行ずつ）。log＝保存前の下書き
- 7557: `foodNutriNow`
- 7570: `foodStaleLine` — モード画面の1行：しばらく食べていないもの（上位5品）。タップで食べたものの記録を開く
- 7578: `scaleFoodUnit` — 1人前の単位を量に合わせて（例：「1パック(45g)」×1.5 →「1.5パック(68g)」・「1/2個(70g)」×2 →「1個(140g)」・「100g」×1.5 →「150…
- 7589: `foodCatFoldSet` — 食べたものの記録：分類ごとの畳み（畳んだ分類をこの端末に覚える）
- 7590: `foodCatFolded`
- 7591: `setFoodCatFolded`
- 7592: `renderFoodModal`
- 7763: `saveFoods`

## 予定タブ（日・週・月・やること・買物）（7776行〜）

- 7783: `getDefaultColor`
- 7784: `setDefaultColor`
- 7787: `colorNameOf`
- 7790: `getColorLabels` — 色に付ける意味（例：食事・運動）。{ "#hex(小文字)": "ラベル" }
- 7791: `setColorLabel`
- 7792: `colorPickerRow`
- 7809: `saveSchedule`
- 7812: `saveRepeatEvents`
- 7815: `saveTasks`
- 7820: `parseDS` — 日付ユーティリティ
- 7821: `fmtDS`
- 7822: `addDays`
- 7824: `mdLabel` — 共通の整形ヘルパー（各所でインライン定義していた重複を集約）
- 7825: `hhmm`
- 7828: `getNightAwakeMins` — ds の朝までの夜（＝前日の夜）の中途覚醒の合計分。中途覚醒は夜の日（前日）に持つ

### 🛌 眠りの質（主観・1〜5）とひとことメモ（7829行〜）

- 7833: `sleepQualOf`
- 7834: `sleepQualDef`
- 7835: `sleepQualColor`
- 7837: `setSleepQual` — 同じ評価をもう一度押したら取り消し（押し間違いをその場で消せるように）
- 7838: `sleepNoteOf`
- 7839: `setSleepNote`
- 7841: `dreamOf` — 💭 夢。起きた直後ほど覚えているので、睡眠モードの画面からも書けるようにする（保存先は質と同じ朝の日付）
- 7842: `setDream`
- 7845: `sleepNoteField` — 🛌 眠りの質の「ひとことメモ」（日記→睡眠と睡眠モードの画面で同じものを使う）
- 7853: `dreamField`
- 7862: `sleepQualPicker` — 評価を選ぶボタンの並び（睡眠タブでも睡眠の履歴でも同じものを使う）。sm=小さい版
- 7878: `getNightSleepHours` — その日の朝に起きた睡眠(＝前日の就寝→当日の起床)の時間数（中途覚醒を差し引いた実睡眠）。未記録は null
- 7885: `migrateFoods` — 旧食材「ヨーグルト・乳酸菌飲料」を「乳酸菌飲料」に置き換え
- 7896: `migrateSleepModel` — 旧睡眠(sleepStart=就寝/sleepEnd=起床、同日)を新モデル(bedTime=当夜就寝/wakeTime=当朝起床)へ移行
- 7914: `repeatMatches` — 繰り返し予定が指定日にマッチするか
- 7941: `daySpanInclusive` — 2つの日付（YYYY-MM-DD）間の日数（含む両端）：同日=1
- 7942: `getEventsForDate`
- 7966: `repeatLabel` — 繰り返しタイプのラベル
- 7979: `itemAbsSpan` — 日跨ぎ対応：予定/実績の絶対分スパン（endNextDay または 終了<開始 で翌日へ延長）
- 7988: `crossOwnerSeg` — 所有日(vd)に表示する部分：[start, min(1440,end)]
- 7990: `crossTailSeg` — 翌日にまたがった尾部：[max(0,start-1440), end-1440]（開始が翌日の実績は翌日側で正しい開始時刻に）
- 7994: `goalActualsForDate` — 通常目標は node.doneAt、範囲一日目標は dailyDone[vd] のタイムスタンプを達成時刻に使う。
- 8012: `getRoutineOverride` — ルーティン実績ブロックの「その日だけの表示名・メモ」上書き（所有日DD＋グループキーで管理）
- 8013: `setRoutineOverride`
- 8014: `clearRoutineOverride`
- 8015: `routineOverrideTitle`
- 8017: `actualNoteOf` — 実績（睡眠・飲酒など、専用の編集を持たないブロック）へのメモ。日付＋キーで管理
- 8018: `setActualNote`
- 8019: `openActualMemo`
- 8020: `renderActualMemoModal`
- 8038: `getActualActivities`
- 8253: `openAddEvent` — 予定の新規追加（時刻タップからも利用）
- 8267: `openRoutineActualEdit` — ルーティン実績ブロックの「その日だけ」表示名・メモを編集
- 8275: `renderRoutineActualEditModal`
- 8312: `openActualEdit` — 実績（予定外の突発的な行動を含む）の追加・編集
- 8335: `renderActualModal`
- 8424: `getPlannedExtras` — 左（予定）列に出すパターン由来のブロック（シフト計画＋パターン予定）
- 8489: `dayOccupancy` — 予定追加モーダルで「その日の予定・空き時間」を確認するために使う。excludeUidの予定は除外（編集中の自分自身）。
- 8515: `effectivePattern` — 「この日以降で時間を変更」（過去はそのまま）: p.reschedules の中で from<=ds の最新セグメントを適用
- 8531: `patternTimesFor` — どの日に掛かっていたかを調べるために使う）
- 8561: `patternCoversDay` — 予定の描画とまったく同じ計算をして、0時をまたぐぶんだけを「前日分」として扱えるようにする。
- 8571: `openPatternEdit` — パターン予定ブロックのタップ → 編集モーダル
- 8577: `timeField` — 自由入力の時刻フィールド（HH:MM）
- 8585: `renderPatternEditModal`
- 8789: `renderPlanCustomTodoModal` — 予定に出ている定期ルーティンをタップ → この日のみ削除など
- 9003: `padBody` — 汎用サブタブハブ（サブバー＋本文）
- 9004: `renderSubHub`

### 日記ハブ（生活記録・体調記録・アルコール）（9022行〜）

## トレーニング：体組成記録（写真から自動入力・推移）＋ ルーティン連動（9024行〜）

- 9033: `getBodyComps`
- 9034: `saveBodyComps`
- 9035: `bodyCompsSorted`
- 9036: `latestBodyComp`
- 9037: `prevBodyComp`
- 9038: `upsertBodyComp`
- 9039: `removeBodyComp`
- 9041: `parseJSONLoose` — ゆるくJSONを取り出す
- 9042: `bcNum`
- 9044: `fileToDownscaledBase64` — 画像を縮小してbase64（data:接頭辞なし）に
- 9046: `extractBodyCompFromPhoto` — 写真から体組成をAIで読み取り→確認フォームへ
- 9060: `openBodyCompForm`
- 9061: `renderBodyCompModal`

### ルーティンのトレーニング（timer/multi）連動（9086行〜）

- 9087: `trainingRec`
- 9088: `trainingSessions`
- 9089: `trainingMinutes`
- 9090: `gymVisited`
- 9091: `gymCountThisWeek`
- 9092: `gymCountThisMonth`
- 9094: `bcTrendChart` — 体組成の推移ミニ折れ線（metric）

### ワークアウト（種目/マシン・重量・回数・セット）。日次に保存（9111行〜）

- 9112: `workoutsOn`
- 9113: `setWorkouts`
- 9114: `addWorkout`
- 9116: `allWorkouts` — 全履歴（日付つき・新しい順）
- 9118: `workoutNames` — 種目名の一覧（最近使った順）
- 9120: `lastWorkout` — その種目の直近記録（今日vd以外の最新、無ければ全体の最新）
- 9122: `bestWorkout` — 最高の負荷：重量がいちばん重い回（同じ重量なら回数×セットが多い回）
- 9124: `woTotalReps` — 回数×セット（セットが無ければ1セット）
- 9126: `bestVolumeWorkout` — 最高の回数：回数×セットがいちばん多い回（同じなら重い回）

### 有酸素（ランニングマシン等：速度km/h・時間min・距離km）。日次に保存（9128行〜）

- 9130: `cardioOn`
- 9131: `setCardio`
- 9132: `addCardio`
- 9133: `allCardio`
- 9134: `cardioNames`

### タイマー式有酸素：区間(segment)ごとに速度を保持し、距離は速度×時間から自動計算（9135行〜）

- 9136: `cardioRunning`
- 9137: `cardioSegSeconds`
- 9138: `cardioSegDistanceKm`
- 9139: `fmtSecMS`
- 9141: `cardioLive` — 進行中セッションの現在値（最終区間は開始時刻から現在までを加算）
- 9150: `startCardio`
- 9152: `_cardioCloseLastSeg` — 進行中セッションの最終区間を閉じる（経過秒を確定）
- 9153: `cardioChangeSpeed`
- 9154: `stopCardio`

## 🌙 寝支度の時間のポップアップ（v15.104）：寝支度の時刻（就寝目標 − 寝支度にかける分＝windTarget…（9156行〜）

- 9163: `getNightGateCfg`
- 9165: `saveNightGateCfg`
- 9166: `nightGateRec`
- 9167: `setNightGateRec`
- 9169: `nightGateDue` — いま出すか：寝支度の時刻を過ぎて（5時間以内）、まだ始めていない・寝ていない・例外にしていない・延長中でない
- 9177: `nightGateCheck`
- 9186: `nightGateShow`
- 9211: `renderNightGatePanel` — ⚙設定のカード
- 9237: `windDownAtFor`

## 🔒 体調ロック（v15.100）：体調が悪いとき（体調の点数が低い・睡眠が短い・ケアのモード中）は、（9239行〜）

- 9247: `getLockCfg`
- 9249: `saveLockCfg`
- 9250: `getLockLog`
- 9251: `addLockLog`
- 9252: `lockUnlockedUntil`
- 9254: `lockReasons` — いまロックがかかる理由（無ければ空）
- 9263: `lockActive`
- 9265: `lockGate` — 止めて考える画面（#root の外に出すので、どの画面の上でも出る）。opts={kind,label,proceed,hold?}
- 9291: `lockStatus` — いまの状態：off（設定でOFF）／clear（条件なし）／locked（停止中）／unlocked（理由を書いて解除中）。key は変わったかどうかを見るため
- 9296: `lockStatusPopup` — ヘッダーの「🔒 停止中」を押したとき：何が止まっているか・理由・解除の取り消し・設定へ
- 9315: `shopHoldLeft`
- 9317: `renderLockPanel` — ⚙設定のカード

## 🧘 ヨガ・ストレッチ（動画で運動・v15.98）：YouTube の動画を流しながら、その時間を記録する。（9343行〜）

- 9348: `stretchOn`
- 9349: `setStretch`
- 9350: `ytIdFromUrl`
- 9352: `getYtFavs`
- 9353: `saveYtFavs`
- 9354: `ytFavTouch`
- 9357: `stretchSeconds` — 区間の合計（秒）。開いている区間は「いま」まで
- 9359: `stretchRunning` — 計測中の記録（前日から続いていることもある）
- 9360: `stretchUpd`
- 9361: `stretchSegOpen`
- 9362: `stretchSegClose`
- 9363: `stretchIsOn`
- 9365: `startStretch` — 始める（videoId なし＝動画なしで、すぐ計測を始める）
- 9374: `finishStretch` — 終えて記録する（1分未満は残さない）

### プレイヤー（#root の外）（9382行〜）

- 9384: `ytLoadApi`
- 9389: `ytDockEl`
- 9392: `ytDockPad`
- 9396: `ytDockClose`
- 9398: `ytDockOpen`
- 9433: `cardioTickFn`
- 9434: `lastCardio`
- 9435: `bestCardioDist`

### 🏋️ トレーニング履歴（分析タブ）（9436行〜）

- 9438: `trainDay` — 1日ぶんのトレーニングを1つにまとめる。ボリューム＝重量×回数×セットの合計
- 9450: `trainDays` — 直近n日のうち、記録のある日だけ（新しい順）
- 9451: `trainHistSummary`
- 9458: `workoutsByName` — 期間内の種目別まとめ（回数の多い順）。items は新しい順
- 9473: `woLabel` — 1回ぶんの表示（40kg × 10回 × 3セット）
- 9475: `caLabel` — 有酸素1本ぶんの表示
- 9482: `renderTrainingPanel`
- 9777: `renderDiaryHub`

### タスクハブ（TODO・目標・やること・買物）（9791行〜）

- 9792: `renderTaskHub`

### 設定タブ：ルーティン設定パネル（9803行〜）

- 9804: `routineTypeOf`
- 9805: `renderRoutinePanel`

### 設定ハブ（ルーティン設定・出力・読込）（9917行〜）

- 9918: `renderShiftPanel`
- 9979: `renderPlanPatternPanel`

### 表示（文字サイズ）（10193行〜）

- 10195: `getFontScale` — インラインpx指定が多いため、アプリ全体を一律ズームして拡大する方式。
- 10196: `applyFontScale`
- 10197: `setFontScale`
- 10199: `renderColorLegendPanel` — 🎨 色の意味（凡例）：各色に「食事」などの意味を付ける。カラーピッカーに表示される。
- 10223: `renderDisplayPanel`

### 機能一覧（目次）（10238行〜）

- 10283: `renderFeatureIndexPanel`
- 10311: `renderModeSettingsPanel`
- 10337: `goToNotifySettings` — 設定画面の「🔔 通知」を開く

### 設定画面：各項目をたためるようにする（10338行〜）

- 10341: `getSettingsOpen` — 見出しをタップで開閉できるようにし、閉じているときは中身を外す。開閉状態は保存する。
- 10348: `saveSettingsOpen`
- 10349: `isSettingOpen`
- 10350: `openSetting`
- 10351: `collapsibleSetting`
- 10367: `alexaShareLinkWarn` — よくある貼り間違い：Alexaアプリの「共有リンク」はルーティンを起動しない（QRコードのページが出るだけ）
- 10374: `alexaStatusHint` — 宛先が返した番号から、次に見るところの見当をつける
- 10383: `alexaShareLinkBody`
- 10389: `alexaTestResultBox` — テストの結果。返事が長いので消えるトーストではなく、画面に残して全部読めるようにする
- 10426: `copyText` — 文字列をコピー（クリップボードが使えないときは選択してもらう）

### ⏰ 時刻で鳴らす（サーバに予約を預ける）（10434行〜）

- 10438: `alexaRefOf`
- 10441: `alexaPlanItem`

### 🔇 特定の日・特定の回だけ鳴らさない（10448行〜）

- 10451: `getAlexaMute` — 日ごとに止めた日は、モードに入ったときの呼び出しも止める。過ぎた日付は保存のときに捨てる。
- 10452: `pruneAlexaMute`
- 10453: `alexaDayMuted`
- 10454: `alexaItemMuted`
- 10455: `setAlexaDayMute`
- 10456: `setAlexaItemMute`
- 10458: `alexaReservations` — サーバに預けるのは、止めていないものだけ
- 10460: `alexaReservationsAll` — これから ALEXA_PLAN_DAYS 日ぶんの「鳴らす予定」を作る（古い順・止めたものも含む）
- 10495: `alexaPlanHash`
- 10497: `alexaSyncPlan` — サーバへ預ける。中身が前と同じなら送らない
- 10522: `alexaServerStatus` — 🩺 サーバーの状態（預かっている予約・最後に時報が動いた時刻・最近の記録）。URL や認証は返ってこない
- 10537: `alexaSrvOutdated`
- 10542: `alexaFmtMin`
- 10544: `alexaRecentInterval` — 最近の時報の間隔（直近3回の差の真ん中）。サーバーの interval は直近12回の真ん中なので、cron を直してもしばらく古い間隔のまま
- 10549: `alexaCronHealth`
- 10564: `alexaSrvBox`
- 10610: `alexaMuteSection` — 🔇 日ごと・1件ずつ止める画面（⏰ 時刻で鳴らす の中）
- 10662: `alexaMaybeSyncPlan` — 起動後と1分ごとの見回りから呼ぶ（変わっていなければ何も送らない）
- 10664: `alexaRefPicker` — トリガーを選ぶ小さな部品（予定・就寝・定期ルーティンで共用）。値は {t,lead} か null
- 10685: `renderAlexaPanel` — 🔊 Alexa連携の設定。トリガーを作り、モード・予定・就寝目標などから選ぶ
- 10874: `renderSaveHistoryPanel` — 🕘 最近の保存（直前10件）。いちばん新しいものから1つずつ戻せる。
- 10904: `renderSettingsHub`

### 予定・タスクの横断検索（10961行〜）

- 10964: `collectSearchItems` — パターン／目標／TODO）を示して、その設定画面へ直接ジャンプできる。
- 11030: `renderScheduleSearch`
- 11082: `renderScheduleHub`
- 11109: `routineSetAllDone` — パターン予定に連動したルーティン（セット/単体）が完了しているか（グレーアウト判定用）
- 11117: `normLinkName` — 絵文字・記号・空白は無視して、文字と数字だけで完全一致を見る。
- 11118: `autoLinkRoutine`

### パターン予定の「この日は非表示」↔ 連動ルーティンの「除外」を揃える（11126行〜）

- 11129: `patternLinkedItemIds` — 対応づけは連動ルーティン（明示・自動どちらでも）。起床・就寝・シフト連動は対象外。
- 11136: `patternsLinkedToItem`
- 11138: `patternRoutineDay` — 連動ルーティンが記録される日（planBlockDone と同じ決め方）。非表示中でも求められるようにする
- 11148: `syncPatternHideToRoutines` — パターンを非表示／戻したら、連動ルーティンの除外も合わせる
- 11161: `syncRoutineExcludeToPatterns` — まとめ連動は「全部の項目が除外されたら非表示」（1つでも戻れば表示に戻る）。
- 11177: `patternLinkDone`

### ✓ 実績に出さずに「やった」印だけ付ける（11187行〜）

- 11191: `planDoneKey` — 通常の予定＝uid、パターン予定＝所有日(ovDate)に patternUid を記録する。
- 11197: `planDoneDay`
- 11198: `isPlanMarkedDone`
- 11202: `setPlanMarkedDone`
- 11210: `eventReflected` — 通常の予定が実績に反映済みか（実績に fromEventUid=この予定 のレコードがあるか）
- 11216: `planBlockDone` — 定期ルーティン=所有日でチェック済み／シフト=勤務時間入力／パターン=連動ルーティン完了／通常の予定=実績に反映済み
- 11236: `planRefPassed` — endMin は表示上の終了（日跨ぎでクリップ済み）。終日は日付が変わるまで過ぎない扱い。

### 日スケジュール（予定 vs 実際・0〜24時）（11246行〜）

- 11247: `renderDaySchedule`
- 11736: `attachScheduleGestures` — 予定タブ「日」のジェスチャー：単一指の左右スワイプで前後日、2本指ピンチで1時間の高さ調整

### 週カレンダー（11784行〜）

- 11785: `renderWeekCalendar`

### 月カレンダー（11869行〜）

- 11870: `renderMonthCalendar`

### やることリスト（重要度×緊急度マトリクス）（11914行〜）

### ✅ TODO：「やること」と「やりたいこと」を分けて持つ（11915行〜）

- 11922: `todoKindOf`
- 11923: `todoKindDef`
- 11924: `todoListOf`
- 11926: `getTodoSecOpen` — 開閉状態（両方ともたためる。閉じても件数は見える）
- 11933: `saveTodoSecOpen`
- 11934: `toggleTodoSec`
- 11936: `todoDraft` — 追加欄の入力は「やること」「やりたいこと」で別々に持つ
- 11941: `renderTaskMatrix`
- 11948: `todoSectionCard`
- 12013: `todoItemBox` — TODO 1件ぶんの箱（やること・やりたいこと どちらも同じ中身）

### 買物リスト（食品／消耗品／欲しい物 でタグ分け・内容編集可）（12160行〜）

- 12162: `shopCatOf`
- 12163: `shopCatLabel`
- 12165: `renderTaskList` — opts.onlyCat＝選んでいる分類（上のタブ）のものだけ並べる（🛒買物モード）。タブには未購入の数を出す

### 予定追加・編集モーダル（12285行〜）

- 12286: `renderAddEventModal`
- 12699: `parseAIJson` — AI応答からJSONを頑健に取り出す（```フェンス除去＋最初の{…}を抽出）

### AIスケジュール提案（12706行〜）

### AI呼び出し共通（api.php・テキスト応答）（12707行〜）

- 12708: `callAIText`

### AI呼び出し（画像つき・api.phpへimage/base64を送る）（12722行〜）

- 12723: `callAIVision`
- 12738: `chatHistoryText` — 会話履歴を1つのテキストにまとめる
- 12742: `runAICoach` — AIコーチ：朝の一手 / 夜の振り返り（タップ時のみ生成・その日分をキャッシュ）
- 12776: `saveRewards`
- 12778: `customTodoDoneCount` — 定期ルーティンの累計達成回数（全日でチェックされた回数）
- 12780: `fmtDur` — 所要時間の表示（ミリ秒 → 「1時間5分」等）
- 12784: `ctTimerState` — 計測中＝startTime あり・endTime なし／中断中＝paused:true（startTime なし・segs あり）／完了＝checked（segs があれば du…
- 12785: `ctSegsMs`
- 12786: `ctElapsedMs`
- 12793: `startCustomTodoTimer`
- 12797: `pauseCustomTodoTimer`
- 12800: `stopCustomTodoTimer`
- 12806: `cancelCustomTodoTimer` — 計測をなかったことにする（中断中・計測中から）
- 12808: `ctTimerStatus` — 計測中・中断中の1行（経過・ここまで）。それ以外は null
- 12812: `ctTimerColor`

### ⏸ 中断の記録と編集（12813行〜）

- 12815: `ctRecSegs` — 中断＝区間と区間のあいだ（前の区間の終わり〜次の区間の始まり）。別に保存はせず、区間から出す。
- 12819: `ctPauses`
- 12823: `ctSegDraftOf` — 編集用の下書き。最初の開始が vd の翌日なら nd（翌日）を付ける
- 12825: `ctHm`
- 12826: `ctHmDiff`
- 12827: `ctSegSplit`
- 12830: `ctDraftTotals`
- 12834: `ctSaveSegDraft` — 下書きを保存する：時刻を順に並べ（前より早ければ翌日）、区間・中断・完了の状態を組み直す。エラーなら文を返す
- 12862: `ctSegListBox` — 計測と中断の並び（詳細画面の表示用）。中断が無ければ何も出さない

### ✏️ 計測中のまま開始時刻を直す（始め忘れ・押し遅れ）（12875行〜）

- 12878: `ctAdjustStart` — hm＝"HH:MM"。いまより後になる時刻は前日とみなす。エラーなら文を返す
- 12890: `openCtStartEdit`
- 12893: `ctStartChip` — 計測中の行に出す「HH:MM 開始 ✏️」。計測中でなければ null
- 12903: `appendModeOverlayModals` — モード画面（生活モード・セルフモード・睡眠前）の上に重ねるモーダル。定期ルーティンの行をタップしたときの詳細・編集と、開始時刻の修正
- 12914: `renderCtStartModal`
- 12944: `ctTimerControls` — ▶ 開始／⏸ 中断＋⏹ 終了／▶ 再開＋⏹ 終了 のボタン（定期ルーティンタブ・モード画面・ウィジェット・詳細で共用）
- 12960: `dayHasAlcohol` — その日にアルコールを摂取したか（翌日開始の飲酒は翌日側にカウント）
- 12966: `alcoholFreeStreak` — 休肝日の連続日数（今日から遡って、飲酒のない日が連続する数）。記録開始日より前は数えない。
- 12974: `anyAlcoholHistory` — 「昨日は飲まなかった」朝の振り返りカード（飲む人向け・午前〜昼に表示）
- 12975: `soberMorningCard`

### 🚱 休肝日の計画（家飲み・会社帰りの買物対策）（13001行〜）

- 13005: `getSoberCfg`
- 13006: `setSoberCfg`
- 13007: `saveSoberCfg`
- 13008: `soberPlanned`
- 13009: `setSoberPlanned`
- 13011: `soberRemindMin` — 声をかける時刻（その日の0時からの分）：勤務がある日は勤務の終わり（＝会社を出る時刻）、休みの日は設定の時刻
- 13016: `soberMsg`
- 13018: `soberWeekStats` — 今週（月〜日）の状況
- 13025: `soberMonthSaved` — 浮いたお金（今月：飲まなかった日×1日あたりの金額）
- 13029: `soberWeekCard`
- 13083: `soberBadge` — 休肝日◯日達成のバッジ（ヴィジェット・予定用）

### 未来投資（短期の衝動を我慢＝未来の自分への投資として記録。回数＋節約額を蓄積）（13088行〜）

- 13101: `getInvestActions`
- 13102: `saveInvestActions`

### 💰 モード画面の未来投資（13103行〜）

- 13105: `getModeInvestCats` — モードごとに「どの分類の行動を出すか」を選び、その画面から1タップで記録する（記録先は達成→未来投資と同じ）
- 13106: `saveModeInvestCats`
- 13107: `investCatList`
- 13108: `modeInvestCatsOf`
- 13109: `toggleModeInvestCat`
- 13111: `renameModeInvestCat` — 分類の名前を変えたら、モードの選択も新しい名前に付け替える（その名前の行動がもう残っていなければ）
- 13113: `appendModeInvest`
- 13145: `logInvest`
- 13148: `moveInvestLog` — 記録の日付/時刻を修正（別の日への移動にも対応）。oldT で対象を特定し、newDsへ移す。
- 13158: `investListOn`
- 13159: `investCountOn`
- 13160: `investCountRange`
- 13161: `investTotal`
- 13162: `investAmountOn`
- 13163: `investAmountRange`
- 13164: `investAmountTotal`
- 13166: `allInvestLogs` — これまでの未来投資すべて（新しい順）。各要素 {ds, t, label, cat, amount}
- 13173: `removeInvestLog` — 未来投資エントリを削除（日付＋タイムスタンプで特定・最初の一致を1件）

### 未来投資の「貯金」：累計投資額 − ご褒美で使った額（13178行〜）

- 13179: `getInvestSpends`
- 13180: `saveInvestSpends`
- 13181: `investSpentTotal`
- 13182: `investBalance`
- 13183: `addInvestSpend`
- 13185: `migrateResistsToInvest` — 旧「我慢(resists)」データを investments（🍺飲酒・¥0）へ一度だけ移行

### if-thenプラン（実行意図：「〜のとき→〜する」）（13198行〜）

- 13199: `getIfThenPlans`
- 13200: `saveIfThenPlans`
- 13201: `ifThenActiveNow`
- 13208: `ifThenCondLabel`
- 13215: `ifThenPlanCard` — if-thenプランの管理カード（動機づけ面談タブに設置）

### 飲みすぎ防止：飲酒の影響の可視化（13284行〜）

- 13286: `alcoholImpactStats` — 飲酒日の翌日 vs 休肝日の翌日の平均スコア・睡眠を集計
- 13301: `alcoholKcalRange` — 直近days日の「アルコール由来カロリー」（純アルコール7.1kcal/g）

### 純アルコール量(g)の集計＋上限設定（13302行〜）

- 13303: `pureAlcoholG`
- 13304: `pureAlcoholRangeG`
- 13306: `alcGaugeMiniCard` — 純アルコール量の簡易ゲージ（ウィジェット用・閲覧のみ）

### 次に飲みに行く予定（計画飲酒：次の飲酒日を先に決めて、それまでの目標にする）（13326行〜）

### 🩹 次にケアをする日（v15.83）：同じ仕組みを「種類」で分けて使う（drink＝飲みに行く／care＝ケア）（13327行〜）

- 13359: `npDayLabel` — 日付＋曜日（例：11/28(土)）。外飲み・ケア・温泉のカードで使う（v15.95）
- 13364: `npCycleDate` — 起点の種類 k の日付 ds から見た、種類 o のサイクル上の日（k→o が順に何個先か × 2週間）
- 13366: `npNextCycle` — 過ぎた日から6週間ずつ進めて、今日以降で最初の日
- 13368: `npSetDate` — 日付だけ入れ替える（別の機会なので予定との結びつきは切る。前の予定は残る）
- 13371: `npCycleAligned` — （6週間ずれた分は同じ並びとみなす。例：ケア11/20・温泉12/4・外飲み12/18 は、どのカードから見てもそろっている）
- 13373: `npAlignCycle`
- 13382: `npCycleRow` — カードの下に出すサイクルの行：3つの日付を日付順に並べ、そろっていなければ「そろえる」ボタン
- 13394: `npGet`
- 13395: `npSave`
- 13396: `getNextDrinkPlan`
- 13397: `saveNextDrinkPlan`
- 13398: `getNextCarePlan`
- 13399: `saveNextCarePlan`
- 13400: `getNextOnsenPlan`
- 13401: `saveNextOnsenPlan`

### 🍺🩹 予定 ↔ 予定タブ（13402行〜）

- 13405: `npEnsureId` — 時刻だけだと同じミリ秒に作り直した予定が前の予定と同じidになってしまうので、乱数を足す
- 13407: `npEvents` — この予定から作った予定（単発＋繰り返し）。予定側の ndId で結びつく
- 13416: `nextDrinkEvents`
- 13418: `npOpenAsEvent` — 「📅 予定に追加」：予定タブの追加画面を、その日・夜の時間で開く
- 13435: `openNextDrinkAsEvent`

### 🔗 すでに入れてある予定を、この予定に結びつける（13436行〜）

- 13438: `ndCandidateEvents` — 候補＝今日以降の単発の予定（繰り返しは1回ぶんを指せないので出さない）
- 13450: `npLinkEvent` — 結びつける：予定に ndId を付け、こちらの日付もその予定の日に合わせる
- 13458: `linkNextDrinkEvent`
- 13460: `unlinkNextDrinkEvent` — 結びつきだけ外す（予定そのものは消さない）
- 13465: `renderNdPickModal`
- 13491: `goToNextDrinkEvent` — その予定を予定タブで開く
- 13495: `syncNextDrinkFromEvent` — ① 予定を動かした → 結びついている飲み予定／ケアの日の日付も合わせる。変えたときは「どれを・何日に」を返す
- 13506: `nextDrinkCard` — ウィジェットでもアルコールタブでも同じものを出す（作った予定もそのまま見える）
- 13507: `nextCareCard`
- 13508: `nextOnsenCard`
- 13509: `nextPlanCard`

### 気持ち（外飲みの引き金）の記録と集計（13607行〜）

- 13609: `moodLabel`
- 13610: `logUrge`
- 13611: `urgeMoodCounts`
- 13613: `urgeTriggerCard` — 🔎 飲みに行きたくなる引き金カード（気持ちの集計）。データが無ければnull。アルコールタブに設置
- 13633: `alcLimitDay`
- 13634: `alcLimitWeek`
- 13635: `saveAlcLimit`

### クーリングオフ・タイマー（外飲みの衝動を◯分待つ）（13636行〜）

- 13637: `coolOffRemainMin`
- 13638: `startCoolOff`
- 13639: `clearCoolOff`
- 13641: `coolOffCard` — クーリングオフ状態カード（進行中／経過後）。飲酒タブ・ヴィジェットで使用

## 根本解決の習慣機能（誤魔化さず・我慢に頼らず、普段から習慣づける）（13664行〜）

- 13667: `getLifeVision` — ① なりたい自分／減酒する理由（常に見える動機づけ）
- 13673: `saveLifeVision`
- 13674: `hasLifeVision`
- 13690: `getNightRitual`
- 13694: `saveNightRitual`
- 13695: `ritualDoneOn`
- 13696: `toggleRitualStep`
- 13697: `ritualCompleteOn`
- 13698: `ritualDoneCountOn`
- 13699: `ritualStreak`
- 13702: `getConnectGoal`
- 13709: `getConnectTags`
- 13710: `saveConnectGoal`
- 13711: `isConnectInvest`
- 13714: `upcomingEvents` — 日をまたぐ予定は最初の1回だけ（継続表示ぶんは重複させない）
- 13726: `moveConnectPlanRef` — （予定側は編集してもuidを変えないので、日付だけ追いかければ結びつきは切れない）
- 13735: `dropConnectPlanRef` — 予定を消したとき、その予定を指している🫂つながる予定の参照も片付ける
- 13744: `resolveConnectPlan` — 保存済みつながり予定の参照 {ds,uid} から実際の予定を解決（削除済みならnull）。旧形式(text)はそのまま
- 13745: `connectPlanLabel`
- 13746: `connectCountOn`
- 13747: `connectCountRange`
- 13749: `allConnectLogs` — これまで記録した全つながり（新しい順）。各要素 {ds, t, label}
- 13755: `mondayOfDS`
- 13757: `connectCountThisWeek` — 今週（月曜起点）のつながり回数
- 13759: `connectWeeklyStreak` — つながり目標を「週◯回」達成した連続週数
- 13768: `weeklyReviewStats` — 週次ふりかえり用：直近7日の心の調子（メンタル）平均・引き金トップ・つながり回数

## 動機づけ面談（MI）ベースの機能（13777行〜）

- 13781: `getMotivation` — ① 動機のものさし（重要度・自信度ルーラー）— 日ごとに記録
- 13782: `setMotivation`
- 13784: `motivationTrend` — 直近days日で記録のある重要度・自信度の推移
- 13806: `getCTJournal`
- 13807: `saveCTJournal`
- 13808: `addCTEntry`

### カード：動機のものさし（重要度・自信度ルーラー）（13809行〜）

- 13810: `motivationRulerCard`

### カード：チェンジトーク・ジャーナル（13868行〜）

- 13869: `changeTalkJournalCard`
- 13916: `recentChangeTalk` — 飲みたくなった時に出す“自分の言葉”を数件返す（最近＋ランダム）

### ④ 心の天秤（両価性の整理：飲み続ける/減らす の 良い点・コスト）（13917行〜）

- 13918: `getDecisBalance`
- 13919: `saveDecisBalance`
- 13920: `decisBalanceCard`

### ⑤ 大切にしたい価値（価値と現状のズレ＝MIの中核）（13954行〜）

- 13956: `getMIValues`
- 13957: `saveMIValues`
- 13958: `valuesCard`

### ⑥ 変化の計画書（Change Plan：準備が整ったら1枚に）（13990行〜）

- 13991: `getChangePlan`
- 13992: `saveChangePlan`
- 13994: `changePlanDeclaration` — 変化の計画書から「わたしの宣言」文を生成（未記入ならnull）
- 13996: `declarationCard` — 「わたしの宣言」カード（今日ヴィジェット用）。宣言があれば表示、なければ書くよう促す
- 14024: `applySoberChangePlan`
- 14036: `restorePrevChangePlan`
- 14041: `changePlanCard`

### カード②：飲まない夜のルーティン（毎晩チェック。飲酒という夜の習慣を別の流れに置き換える）（14088行〜）

- 14089: `nightRitualCard`

### カード③：つながり習慣＋週次ふりかえり（孤独＝外飲みの根っこ、を人とのつながりで満たす）（14142行〜）

- 14144: `connectHabitCard` — opts.onOpen：「週次ふりかえりを開く」を押したときの移り方（モード画面から開くときは画面を閉じてから）／opts.peek：プレビュー中は記録のボタンを押せない
- 14379: `goalNodeDone` — 目標ノードが達成済みか（範囲一日目標は当日のdailyDoneで判定）
- 14385: `goalPeriodAchievedCount` — 例：daily → 今日の目標を全部達成した日数、weekly → 週間目標を全部達成した週数。
- 14394: `goalRewardOf` — 🎁 目標に付けたご褒美（trigger {type:'goal', id}）。目標の設定画面から付け外しする
- 14395: `setGoalReward`
- 14401: `removeGoalRewards`
- 14403: `gtSubtreeIds`
- 14406: `rewardStatus` — 旧データ（trigger無し・daysのみ）は連続日数として扱う。
- 14451: `buildScheduleContext` — スケジュール提案の入力コンテキスト（データ部分）を組み立てる
- 14484: `schedColorCtx` — 🎨 予定の色の意味（設定で名前を付けた色だけ）。AI が提案に色を付けるときに使う（v15.93）
- 14486: `schedNormColors` — 提案の色をそろえる：一覧にない色は外す。前の提案で自分で選んだ色は、同じ名前の予定に引き継ぐ
- 14492: `runAISchedule`
- 14507: `aiScheduleChatSend` — スケジュール提案の対話（要望を反映して提案を更新）

### TODOデータ管理（14524行〜）

- 14525: `getTodo`
- 14528: `setTodo`
- 14535: `toggleExclude`

### TODO並び順管理（14544行〜）

- 14545: `getOrderedTodoItems`
- 14555: `moveTodoItem`

### たまにやること（N日/N週/Nヶ月ごとのカスタムTODO）（14565行〜）

- 14566: `saveCustomTodos`
- 14571: `pastVerFor` — 各要素 {until:'YYYY-MM-DD', snap:{...変更前の全フィールド}}。ds<=until の最も内側(=until最小)を採用。
- 14580: `freezePastVersion` — 本日すでに凍結済みなら何もしない（過去は最初の変更前を保つ）。
- 14588: `customTodoCfgFor`

### ⏸ 定期ルーティンの休止（14611行〜）

- 14614: `ctPauseOn` — 期間で持つので、再開しても休止前の記録や間隔の数え方（開始日からの周期）は変わらない。
- 14615: `ctPausedNow`
- 14617: `applyCustomTodoPauses` — まとめて休止・再開（休止の選択→確定から）。保存とAlexaの予約の送り直しは1回だけ
- 14627: `customTodoDue`
- 14664: `dueCustomTodos`
- 14667: `moveCustomTodoDay` — 内容の上書き（時刻・名前・メモ）は引き継ぐ。完了状態は引き継がない（未実施で移動）。
- 14687: `customTodoOccurrence` — 完了/除外済みの過去回は繰り越さない（最新回のみ対象）。
- 14722: `dismissPastUnchecked` — **この完了で除外した日の一覧を返す**（完了を取り消したときに元へ戻すため）。
- 14738: `restorePastSkipped` — 完了を取り消したとき：その完了でまとめて除外した過去回を元に戻す（自分で「除外」した回は触らない）
- 14750: `ctFromDoneOk` — 曜日指定（毎週◯曜）と毎月◯日は日付そのものに意味があるので、カレンダー固定のまま。
- 14758: `reanchorCustomTodo` — 実施した日を新しい起点にする（reschedules に auto セグメントを積む）。直近12件だけ残す
- 14772: `unanchorCustomTodo` — 実施を取り消したら、その日を起点にしたぶんも取り消す（ひとつ前の起点に戻る）
- 14781: `completeCustomTodo` — 実施を記録する（すべての完了はここを通す）。fromDone の項目はこの日を新しい起点にする
- 14788: `completeCustomTodoCarry` — 繰り越しを実施した記録（今日ぶん）を作る。除外した過去回を skipped に残す
- 14793: `uncheckCustomTodo` — 完了の取り消し（チェック式・時間計測式の共通処理）。まとめて除外した過去回も戻す
- 14804: `customTodoTimeFor` — 曜日別の時間（さらに直で分けられる）があれば優先、なければ基本の timeH/timeM。
- 14836: `customTodoSpan` — tt(customTodoTimeForの戻り値)から [startMin, endMin] を得る。終了未設定は既定12分。
- 14845: `customTodoIntervalLabel`
- 14867: `nextCustomTodoDate`

### TODOタブ（14878行〜）

- 14881: `prevDay` — 日付を1日前に戻す
- 14889: `isTodoDone` — 指定アイテムが指定日に完了しているか
- 14905: `calcStreak` — 指定アイテムの連続達成日数（vdの日まで何日連続か）
- 14916: `renderTodo`

### たまにやること（N日/N週/Nヶ月ごと・曜日/シフト連動）タブ（15230行〜）

- 15231: `renderOccasional`

### アルコールタブ（15379行〜）

- 15381: `tastingDetailBox` — お酒の記録の中身（1日の一覧でも、まとめの一覧でも同じ見た目で出す）

### 🍶 お酒の記録の一覧（日をまたいで全部見返す）（15398行〜）

- 15400: `allTastingNotes` — 記録のある1杯だけを集める。{ds, drink, t}
- 15405: `tastingSearchText`
- 15409: `sortTastingNotes`
- 15417: `renderTastingLogCard`
- 15459: `tastingLogBody` — 一覧の中身だけを描き直す（検索を打つたびに画面全体を作り直さないため）
- 15501: `renderAlcohol`
- 15702: `getSoberTime`
- 15716: `removeDrink`
- 15726: `adjustDrinkWater` — 飲酒項目ごとの水分（1単位=100ml=0.1L）を増減し、飲水量(d.water)にも反映
- 15739: `recordEnd`
- 15740: `clearEnd`

### 追加・編集モーダル（15742行〜）

### 🍶 お酒の記録（テイスティングノート）（15743行〜）

- 15756: `tastingOf`
- 15757: `hasTasting`
- 15759: `roundHalf` — 星の値は0.5刻み（0.5〜5.0の10段階）。範囲外・半端な数はここでそろえる
- 15762: `cleanTasting` — 「お酒との近さ」はノンアル（度数0%）のときだけの項目なので、度数が入っていれば落とす。
- 15771: `starsLabel` — 文字で書くときは「★4.5」。0.5刻みなので星の数だけでは半分を表せないため数で添える
- 15772: `nearLabel`
- 15775: `starPicker` — 同じ値をもう一度押すと消す。onPick を渡さなければ表示だけ（読むだけの場所で使う）
- 15794: `renderAddDrinkModal`
- 15950: `renderEditEndModal`

### ログタブ（15969行〜）

### 分析ハブ（サブタブ：日次・週次／睡眠／トレーニング／総合分析／AI分析）（15970行〜）

- 15972: `dayRoutineStats` — その日のルーティン達成状況（除外を除いた実達成率）
- 15983: `heatColor`
- 15992: `overallDoneOnDay` — その日、除外を除く全ルーティンを達成したか

### ストリーク（連続達成）＋保護（月1回まで未達成を許容）（15998行〜）

- 16002: `computeStreakProtected` — あれば1回だけ許容して継続（保護日は日数に加算しない）。
- 16018: `currentOverallStreak` — 現在の連続達成（今日が未完了でも「まだ失敗ではない」ので昨日から数える）
- 16024: `bestOverallStreak` — 直近days日での最長連続（保護ルール込み・振り返り用）
- 16035: `maybeCelebrateStreak` — マイルストーン到達をお祝い（達成時に一度だけ）

### 達成ハブ（達成・未来投資）（16044行〜）

- 16045: `renderAchieveHub`

### if-thenプランニングハブ（実行意図：つまずく場面の先手を決めておく）（16055行〜）

- 16056: `renderIfThenHub`

### つながりハブ：つながり習慣＋週次ふりかえり（16065行〜）

- 16066: `renderConnectHub`

### 動機づけ面談（MI）ハブ：動機のものさし＋チェンジトーク・ジャーナル（16076行〜）

- 16077: `renderMotivationHub`

### 未来投資パネル（我慢／未来につながる行動を回数・金額で集計）（16093行〜）

- 16094: `renderInvestPanel`
- 16295: `investSpendCard` — 🎁 貯金を使う（ご褒美で使った額を残高から引く）カード。達成サブタブに設置
- 16336: `renderAchievement`

## 📈 履歴（分析タブ）：睡眠とトレーニングを過去にさかのぼって見る（16537行〜）

- 16540: `miniBars` — 小さな棒グラフ。arr=[{ds,v,t}] を古い順に。zero:true で0起点、false なら最小値の少し下を底にする
- 16563: `histPeriodRow` — 期間の切り替え（7日/30日…）
- 16575: `histStatCells` — まとめの数字を横並びに。cells=[[値,ラベル,色],…]
- 16583: `histChips` — 指標の切り替えチップ

### 🛏 睡眠履歴（16594行〜）

- 16596: `sleepHistBars`
- 16604: `renderSleepHistory`

### 🏋️ トレーニング履歴（16646行〜）

- 16648: `trainHistBars`
- 16655: `goToTrainingDay`
- 16656: `renderTrainHistory`
- 16753: `renderAnalysisHub`
- 16786: `modeStatPeriod` — 未来の日は含めない（1日あたり平均が薄まらないようにするため）。
- 16817: `periodRangeTabs` — 期間の切替タブ（1日／1週間／1ヶ月）と ‹ › のナビ。分析カードで共用する。
- 16824: `periodNavRow`
- 16839: `modeSessionListBox` — 期間の端で切れたセッションは（前から）／（先へ）を添えて、途中で切れていることが分かるようにする。
- 16868: `modeCheckBox` — 🩺 記録の点検：重なりが見つかったら知らせる（直し方は点検画面でひとつずつ選ぶ）。無ければ null
- 16885: `renderModeStatCard`
- 17007: `modeDayMetrics`
- 17018: `modeConditionInsights`
- 17042: `renderModeInsightCard`
- 17071: `renderModeDaySection` — 日別セクション：1日1行の24時間帯（いつどのモードだったか）。タップでその日の内訳を展開。
- 17122: `renderSelfLogCard` — 回数・合計/平均の所要時間・心の調子の before→after・直近のメモを表示する。
- 17178: `renderLog`

### 分析タブ（17281行〜）

### 週次レポート（17282行〜）

- 17284: `renderWeekly` — 週の推移（元・週次分析）。日次ログに統合したので、外枠の余白は持たせない。
- 17457: `renderScoreTrend` — 体調スコアの推移（時系列）カード。30日/12週/12ヶ月で平均スコアの変化を表示
- 17554: `anaBlockOf`
- 17556: `anaScoreModel`
- 17570: `anaDayScore`
- 17571: `anaLogAdj`
- 17573: `anaTCrit` — t分布の両側95%点（表を直線で補間）
- 17579: `anaDesc`
- 17587: `anaLevel`
- 17589: `anaCompare` — 2グループの平均の差（a−b）。ばらつきが0でも割れるよう、分散の下限を 0.25（標準偏差0.5点）に置く
- 17596: `anaLevelChip`
- 17600: `anaSigned`
- 17602: `anaVerdictRow` — 比べた結果の1行（「AはBより +0.8点」＋信頼度）
- 17612: `anaGroupRows` — グループごとの平均（棒）と95%の範囲（細い線）。3件未満の行は薄くして「少ない」と出す。
- 17629: `anaGroupCard`
- 17644: `anaPrevDs`
- 17645: `anaHasDay`
- 17646: `anaShiftOf`
- 17647: `anaModeHoursFirst`
- 17674: `anaFactorDef`
- 17676: `anaInv` — 小さな行列の逆行列（ガウス・ジョルダン）。p は十数個まで
- 17688: `anaDayTable` — 日ごとの表（y＝その日の体調、x＝各要因）。days を指定すると直近その日数だけ
- 17701: `anaModel` — リッジ回帰。戻り値 {n, effects:[{k,label,icon,how,unit,beta,se,t,level,eff,effSe,nObs,impact}], re…
- 17755: `anaBestModel`
- 17781: `anaThreshold` — 差がいちばんはっきりする値を探す。たくさんの値を試すぶん偶然の差が出やすいので、t を 1.25 で割って厳しめに判定する。
- 17797: `anaThresholdText`
- 17803: `anaEffectText` — 1行の説明（「1時間多く眠ると +0.8点」）
- 17808: `anaFoods` — 品目が多いほど偶然大きな差が出るので、両側4日以上ある品目だけ・差は日数に応じて小さめに見積もる（×n/(n+6)）。
- 17826: `anaFoodCard`
- 17856: `saveAnaChanges`
- 17857: `addAnaChange`
- 17862: `removeAnaChange`
- 17863: `anaChangeResult`
- 17881: `anaSummaryText` — AI に渡す「アプリで計算した分析結果」（AI には解釈と提案だけを頼み、傾向の読み取りはこちらの計算に揃える）
- 17916: `anaChangesCard`
- 17962: `anaNightModeMins` — 夜の時間帯（ds-1 の 18:00〜ds の 6:00）に重なったモードの分数
- 17967: `anaDayModeMins`
- 17969: `anaModesFrom`
- 17970: `anaWdAt`
- 17971: `anaCraveMax`
- 18002: `anaRecentDays`
- 18004: `anaDrivers` — 手前の原因：結果を「〇〇」にして同じ仕組み（リッジ回帰・信頼度）で調べる
- 18011: `anaChangePoint` — 変わり目：直近180日の〇〇の推移で、前後の平均の差がいちばんはっきりする日を探す（前後14日以上・t を2で割って厳しめに）
- 18042: `anaDriverValText`
- 18050: `anaFit` — 汎用の当てはめ（結果 y を列 X で説明）。列は標準化してリッジ（λ=1）。戻り値は列ごとの係数（元の単位あたり）と標準誤差
- 18067: `anaMediators` — 途中の変化（経路）の候補：その日の気分・飲酒欲求・体調状態（その日の記録のうち、その状態が付いた割合）
- 18083: `anaMediation` — a＝〇〇が途中の変化に与える影響、b＝途中の変化が体調に与える影響（〇〇もそろえる）、間接効果＝a×b（Sobel の標準誤差で信頼度）
- 18107: `anaByBlock` — 効く時間帯：時間帯ごとの体調（補正済み）を結果にして同じ要因で当てはめ、〇〇の効果を比べる
- 18119: `anaWhy` — なぜ？の中身を1回分まとめて計算（行を開いたときだけ・キャッシュ）
- 18128: `anaAskWhyAI` — 🤖 一般的な仕組み（AI）：記録で確かめたことはアプリが出し、AI には「一般に知られている仕組み」だけを書いてもらう
- 18143: `anaWhyBox` — 行を開いたときの「なぜ？」の表示
- 18210: `anaFactorDetail` — 行をタップすると、その要因のグループ別の平均（詳しい内容）が開く。
- 18224: `anaRankingCard`
- 18292: `renderAnalysis`
- 18630: `aiTagChip`
- 18631: `renderAIAnalysisCard`
- 18683: `buildAnalysisContext` — 総合分析の入力コンテキスト（データ部分）を組み立てる（初回分析・対話で共有）
- 18708: `buildModeContext` — AIに渡す「生活モード（時間の使い方）」の要約。1日平均・構成比・目標達成・日別内訳。
- 18732: `runAI`
- 18768: `aiAnalysisChatSend` — 総合分析の対話（データを踏まえた自由な質問応答）

### AIに質問（単体チャット）：アプリ内データを幅広く参照して事実ベースで答える（18782行〜）

- 18792: `qaNorm` — ④ 質問に期間（先月・9月・先週の土曜…）があれば、その期間の1日ごとの記録を詳しく渡す（qaRange）。
- 18795: `qaDsOf`
- 18799: `evRemindOf` — 時刻の無いもの（終日の予定・TODO・目標・時刻なしの定期ルーティン）は今までどおり時刻：remind={t:"HH:MM", note?}
- 18803: `fmtRemindBefore`
- 18805: `remindNorm` — 形をそろえる：relative＝「◯分前」の形（時刻だけの古い印は、予定の開始時刻 startMin との差にする）／そうでなければ時刻の形
- 18814: `remindBox` — o.defT()＝時刻の形で印を付けたときに入れる時刻・o.key＝どの欄か（data-remindkey）
- 18858: `ctRemindStarts` — 1つでもあれば「予定の時間／◯分前」で選べる。全部同じ時刻ならその時刻を返す（違えば null＝日によって変わる）
- 18865: `ctRemindRelative`
- 18866: `ctRemindStart`
- 18868: `remindStored` — 保存する形（メモが空なら note を持たない）。印なしは undefined（項目ごと消える）。relative＝◯分前の形で持つ
- 18870: `evRemindLabel`
- 18872: `qaEvText`
- 18876: `qaRecordDays`
- 18884: `qaRecords`
- 18923: `qaKeywords` — それが無いときだけ、ひらがなのかたまりを助詞で区切って使う
- 18936: `qaSearch`
- 18955: `qaRange` — 質問の期間：今日・昨日・今週・先週・今月・先月・今年・去年・M月・M月D日・M/D・N日前・N週間前・Nヶ月前
- 18979: `qaHitLine`
- 18981: `qaHitsBox` — 根拠の一覧（回答の下）：タップでその日へ。予定はその日の予定、ほかは日記
- 19001: `qaDateLine`
- 19031: `buildQAContext`
- 19057: `aiQAChatSend`
- 19079: `renderAIHub` — ✨は蓄積データからの総括、💬は個別の疑問。順に並べると「まず全体、次に深掘り」で読める。
- 19085: `renderAIQACard`
- 19098: `renderAIChat` — AIチャットUI（分析・スケジュール共用）

## エクスポート・インポート（全データ対応）（19126行〜）

- 19131: `downloadJSON` — iPhone の Safari は、押した直後に URL を消すと保存されないことがあるので、少し待ってから消す
- 19137: `exportData`
- 19141: `exportDataInner`
- 19149: `buildBackupPayload` — バックアップの中身（手動の書き出しと ☁️ConoHa 同期で共通）

## ☁️ ConoHa 同期（v15.69）：第1段階＝自動でサーバに預ける／第2段階＝別の端末（PCなど）で読み込む（19229行〜）

- 19236: `getSyncCfg`
- 19237: `setSyncCfg`
- 19238: `syncReady`
- 19239: `syncDefaultDevice`
- 19241: `syncMarkDirty`

### 双方向の同期（v15.70）：項目ごとの「最後に変えた時刻」を持ち、両方の端末で変えたときは新しいほうを残して混ぜる（19248行〜）

- 19253: `syncUnits` — 時刻は端末ごとに _syncstamps（{ユニット:変えた時刻}）。消したユニットも消した時刻を残す（消したことも新しいほうが勝つ）。
- 19272: `syncElKey` — 一覧の1件を見分ける鍵：uid → t（記録した時刻）→ 中身そのもの（食べたものの名前など）
- 19274: `syncElTime` — 一覧の並び：時刻のあるものは時刻順（翌日のものは後ろ）、ないものは入れた順
- 19279: `syncBuild` — ユニットから中身を組み立て直す（syncUnits の逆）
- 19298: `getSyncStamps`
- 19299: `saveSyncStamps`
- 19302: `syncStampNow` — 前に見たときと比べて、変わった・消えたユニットに今の時刻を付ける（はじめては基準を覚えるだけ）
- 19312: `syncStampSoon`
- 19314: `syncDupSig` — 重複を見分けるしるし：種類・名前と時刻（時刻のない記録は重複を見ない）
- 19321: `syncMerge` — 両方にあって違えば、新しく書き出したほうを残す。返す {p, stamps, fromL(この端末から採った数), fromS(サーバから採った数)}
- 19342: `_hex`
- 19344: `syncDeriveKeys` — 合言葉 → 暗号の鍵（端末の中だけ）とサーバに見せる値。どの端末でも同じ合言葉なら同じ値になる
- 19350: `syncAesKey`
- 19352: `syncStreamBytes`
- 19354: `syncEncode` — 形式："HS1"＋圧縮(1)/なし(0)＋IV(12)＋暗号文
- 19361: `syncDecode`
- 19368: `syncFetch`
- 19373: `syncErrMsg`
- 19375: `syncUpload` — 今のデータを送る。force＝別の端末の新しいデータがあっても、この端末の内容で上書きする（前の版はサーバに残る）
- 19402: `syncMeta`
- 19404: `syncDownload` — サーバのデータ（id があればその版）を取ってきて、中身を返す
- 19412: `syncMergeFromServer`
- 19429: `syncApply` — asChange＝この端末の変更として扱う（過去の版に戻したとき：戻した所に今の時刻を付けて、次に送ると他の端末でも勝つ）
- 19447: `syncPullInteractive`
- 19461: `syncPutArchive` — 年ごとに書き出した記録（アーカイブ）を ConoHa にも預ける（版とは別の、消えない場所。暗号化は同じ）
- 19471: `syncListArchives`
- 19472: `syncGetArchive`
- 19478: `syncViewRemote` — ConoHa の過去の版・年ごとの記録を「見るだけ」で開く
- 19484: `syncMergeArchiveInteractive`
- 19492: `fmtSyncTime`
- 19494: `syncAutoTick` — 毎分：変更があってから2分たったら送る（失敗が続くときは5分あける）
- 19503: `syncCheckRemote` — 開いたとき・画面に戻ったとき：サーバの方が新しければ読み込む（この端末に送っていない変更があれば聞く）
- 19519: `syncPeriodicCheck`

## 📨 Claude からの提案（限定書き込み・v15.78）：Muse が propose.php に置いた暗号化され…（19536行〜）

- 19544: `propUrl`
- 19545: `propFetch`
- 19549: `propLoad`
- 19550: `propSave`
- 19551: `getPropCache`
- 19552: `getPropDone`
- 19553: `markPropDone`
- 19555: `propPeriodKeyOk` — 期間キーがアプリの形か（pkParse で読めて、中身も正しい）
- 19566: `_propStr`
- 19567: `_propInt`
- 19569: `propCheckOp` — 1つの op を確かめて、受け付ける項目だけにした形を返す（だめなら {err}）。dup＝もうあるので反映しない
- 19619: `propShopDup` — 買物リストに同じ文面の、まだ買っていない項目があるか
- 19621: `propValidate` — 提案全体を確かめる → {ok, ops:[{op,dup}], reason, err}
- 19631: `propRefresh` — サーバの保留中の一覧を見て、新しい提案を取ってくる（同期のついで）
- 19655: `propItems` — 表示用：今のデータで確かめ直した提案の一覧（反映待ち）と、読めない・形が違うもの
- 19660: `propPickedColor` — 🎨 提案の予定に自分で選んだ色（提案ID→操作の番号→色。端末の中だけ・決めたら消す）（v15.94）
- 19661: `propDecide`
- 19700: `propDeleteBad`
- 19707: `propOpText` — 提案の1つの操作を読みやすく
- 19717: `proposalsCard` — ホームの「📨 Claude からの提案」カード（反映待ちがあるときだけ）
- 19747: `renderSyncPanel` — ⚙設定のカード
- 19866: `importData`
- 19889: `backupSummary`
- 19902: `applyBackupPayload` — バックアップの中身を今のデータに反映する（手動の読込と ☁️ConoHa から読み込むで共通。今のデータは上書き）

### バックアップの閲覧（読み取り専用・現在のデータは上書きしない）（19982行〜）

- 19984: `viewBackupFile`
- 19994: `viewBackupPayload` — バックアップの中身を「見るだけ」で開く（今のデータは保存も上書きもしない）。ファイルからと ☁️ConoHa から（過去の版・年ごとの記録）で共通
- 20032: `exitBackupView`
- 20041: `renderAddNapModal`
- 20090: `renderAddAwakeModal`
- 20132: `recentMedNames` — 過去に記録した薬名（よく使う候補）
- 20139: `renderAddMedModal`
- 20189: `renderTemptationModal` — 🚪 外に飲みに行きたくなったら押す「踏みとどまりボタン」
- 20323: `renderAddEjacModal`
- 20385: `renderEditSessionModal`
- 20436: `renderCustomTodoModal`
- 20722: `renderEditCheckTimeModal`

### 🕒 モードの時間を直すモーダル（20755行〜）

### 🕒 モードの時間を挿入するモーダル（20758行〜）

- 20760: `openModeInsert` — 記録し忘れた時間を後から埋めたり、長いモードの途中に別のモードを差し込む。
- 20773: `renderModeCheckModal` — 🩺 モードの記録の点検：見つかった問題をひとつずつ、どう直すか選ぶ
- 20844: `renderModeInsertModal`
- 20932: `openModeTimeEdit`
- 20941: `renderModeTimeModal`
- 21071: `renderEditTimerModal`

## 起動（21122行〜）

- 21211: `updateNowLine` — 現在時刻ラインだけを再描画なしで自動更新（30秒ごと）
