# CODEMAP-INDEX — health.html の関数・区切りの一覧（自動生成）

> **手で直さない。** `node tools/codemap-index.js` で作り直す（v15.102 時点・トップレベルの関数 1164 個）。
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
- 1616: `render`
- 1770: `updateHeaderDynamic`

### ヘッダー（1806行〜）

- 1808: `headerModeStrip` — ヘッダーの「今のモード」帯（日付の上に常時表示）。タップでそのモードの画面、🔀で切替画面。
- 1843: `renderHeader`
- 1955: `prevDate`
- 1962: `nextDate`

### ウィジェットの表示項目（ユーザーが表示/非表示を選べる）（1970行〜）

- 1996: `getWidgetSections`
- 1997: `wSecOn`
- 1998: `saveWidgetSections`
- 2000: `widgetOrder` — 表示順（保存済みの順＋未登録の新項目は末尾）
- 2007: `saveWidgetOrder`
- 2008: `moveWidgetSection`
- 2009: `widgetSectionLabel`

## 就寝リズム（就寝ドリフト対策）（2011行〜）

- 2014: `getSleepGoal`
- 2015: `saveSleepGoal`
- 2016: `sleepTol`
- 2017: `cdLeadMin`
- 2018: `windLeadMin`
- 2020: `sleepGoalByShift` — 睡眠目標が直別か（byShift または 連動先の睡眠パターンがbyShift）
- 2022: `bedTimeForShiftKey` — 各直の就寝時刻 {H,M}（連動パターン→byShift設定→共通の順）
- 2027: `bedTimeCommon`
- 2029: `syncWindPattern` — 寝支度パターンの時刻を「就寝目標−リード」へ自動同期（直別なら各直で）
- 2044: `sleepNightDay` — 就寝の「夜」を所有する日：午前中（0〜11時）はまだ前夜の続きなので前日を指す
- 2045: `windTargetNightMin`
- 2046: `windCountdownMin`
- 2047: `toNightMin`
- 2048: `bedFloatToNightMin`
- 2049: `fmtHM`
- 2051: `sleepTargetForDate` — その日の就寝/起床目標（直別が有効ならその日のシフトで、無ければ共通）
- 2057: `bedTargetNightMin`
- 2059: `recentBedNights` — 直近days夜の実就寝（夜基準分＋その夜の目標とのズレdev）。昨夜(=昨日のbedTime)から過去へ
- 2061: `bedDrift` — ドリフト（目標より遅い方向のズレdevが増えている＝diffが正）
- 2067: `bedStreak` — 目標±許容内に寝た連続夜数（その夜の目標で判定）
- 2069: `bedCountdownMin` — 今夜の就寝までの分（負=超過）。今日のシフトの目標で
- 2070: `windDownAt`
- 2074: `startWindDown` — 新しく記録したときだけ true を返す。
- 2083: `saveWindDownTime` — 0〜11時の指定は「その夜の翌日」＝日付をまたいだ深夜として扱う。
- 2095: `openWindEdit` — 🛏 寝支度の時刻を編集するUIを開く（いまの記録値を初期値にする）
- 2099: `goToSleepSettings`
- 2101: `sleepRhythmSettingsCard` — 就寝リズムの設定カード（設定画面に配置）。目標の入力フォーム
- 2175: `sleepRhythmCard` — 就寝リズムカード（full=生活記録：推移まで／compact=ウィジェット）※設定は設定画面
- 2301: `backupDaysAgo` — 最終バックアップからの経過日数（未実施は null）

## 🌙 睡眠前モード（寝支度を始めると全画面で起動する専用画面）（2308行〜）

- 2313: `routineGroupItems` — 指定グループ（例 "night" / "morning"）に割り当てたルーティン項目を、ルーティンと同じ並び順で返す
- 2320: `itemModes` — 表示するモードは複数選べる（modes:[…]）。mode は先頭のモード（旧版との互換のため一緒に持つ）
- 2321: `setItemModes`
- 2322: `routineItemsForMode`
- 2328: `routineModeSections` — 未所属の項目は最後に「その他」としてまとめる。 -> [{key,title,color,items}]
- 2341: `windDownChecklistItems`
- 2343: `toggleTodoQuick` — 汎用の「完了/未完了」トグル（チェック式・タイマー式の両対応。睡眠前モード用の簡易版）
- 2361: `sleepModeTick` — 時計を1分ごとに更新（睡眠前モード起動中のみ）
- 2366: `exitSleepMode`
- 2368: `sleepModeEntryCard` — 睡眠前モードの入口カード（寝支度中〜就寝記録まで表示）
- 2381: `renderSleepMode`

## 🧭 セルフモード（気分・状態の切り替え支援）— 睡眠前モードの汎用版（2514行〜）

## 🕒 ライフモード（常に1つの生活モードに属し、時間を記録する）（2527行〜）

- 2558: `isCareMode` — ケアモード（時間は計測するが「いつもの生活」ではないモード）かどうか
- 2559: `getLifeModes`
- 2565: `migrateModeOrder`
- 2577: `migrateSeikatsuMode`
- 2605: `saveLifeModes`
- 2606: `lifeModeDef`
- 2608: `migrateLifeModes` — 既存の保存済みモード一覧に、新しい既定モード（朝/飲み/睡眠前など）を不足分だけ補完
- 2610: `getModeLog`
- 2614: `saveModeLog`
- 2615: `currentModeSession`
- 2616: `currentLifeModeKey`
- 2619: `dayCutoffH` — 就寝を記録し忘れた場合の安全弁として、フォールバック時刻（既定12:00＝正午）以降は当日にする。
- 2622: `activeDay` — 起床を記録しないままでも、dayCutoffH（既定12時）を過ぎたら当日にする
- 2629: `nightDayOf` — その時刻の「夜」の日（就寝・中途覚醒を持つ日）と「朝」の日（起床を持つ日）。正午より前は前の晩の続き
- 2630: `wakeDayOf`

### 🔊 Alexa連携（2631行〜）

### 名前付きトリガー（2641行〜）

- 2643: `getAlexaTriggers` — 「照明を落とす」のように名前を付けて1つ作っておき、モード・予定・就寝目標などから選ぶ。
- 2644: `getAlexaModes`
- 2645: `getAlexaSleep`
- 2646: `alexaTrigger`
- 2647: `alexaTriggerReady`
- 2648: `newAlexaTriggerId`
- 2649: `addAlexaTrigger`
- 2650: `setAlexaTrigger`
- 2651: `removeAlexaTrigger`
- 2657: `saveAlexa`
- 2662: `migrateAlexaHooks` — 旧い形（モードごとにURLを直接持っていた）を、名前付きトリガーへ移す
- 2678: `alexaRelayUrl`
- 2679: `alexaUsingRelay`
- 2681: `alexaCall` — 叩く。done({ok,msg,body,status,blind}) で結果を返す（そのまま叩くときは blind=true＝結果が分からない）
- 2704: `alexaFireMode` — モードに入ったとき。起動直後の自動復帰では鳴らさない（開くたびに鳴ってしまうため）
- 2714: `switchLifeMode`
- 2723: `noteWakeOnLeaveSleep` — 夜中に🏠生活などへ一時的に移っただけ（トイレ等）では起床にしない（そのあと睡眠へ戻ることがあるため）
- 2733: `recordSleepAwakening` — 夜中に目が覚めて落ち込み・さみしいモードを使った時間は、眠れていない時間だから。
- 2792: `awakeDayOf` — 中途覚醒は「その夜の日」（就寝と同じ日）に持つ（v15.34。以前は目が覚めた朝の日）
- 2795: `noteAwakeOnCareEnter` — 手で先に押してあればそちらを使う。睡眠へ戻ると上で締め、朝などへ出たら起床なので消す。
- 2809: `getModeGoals` — モード別の「1日の目標時間（分）」。0/未設定なら目標なし
- 2810: `saveModeGoals`
- 2813: `modeGoalOf` — 古い形（数値ひとつ＝これ以上）もそのまま読めるようにしておく。
- 2819: `modeGoalMin`
- 2820: `modeGoalMax`
- 2821: `setModeGoal`
- 2828: `modeGoalStatus` — 目標に対していまどうか。以上／以下のどちらを外しているかまで返す
- 2834: `modeGoalLabel`
- 2840: `nonCareModes` — 既定モードにできるのは「いつもの生活」側のモードだけ（ケアは除く）
- 2841: `getDefaultMode`
- 2845: `modeUsesTags`
- 2846: `getModeTags`
- 2851: `saveModeTags`
- 2852: `currentModeTag`
- 2855: `setCurrentModeTag` — そこまでの時間を前のタグのまま残すため、セッションをその場で区切って新しく始める。
- 2863: `modeTagTotalsForDay`
- 2869: `modeTagTotalsForRange`
- 2870: `setDefaultMode`
- 2871: `ensureActiveMode`
- 2873: `gohomeComplete` — 帰宅ルーティン（gohomeグループ）が全て完了しているか。項目が無ければ完了扱い
- 2874: `endLifeMode`

### 🕒 モードの時間を直す（2875行〜）

- 2882: `modeSessionBounds` — その境目を動かせる範囲と、一緒に動く隣のセッションを返す
- 2900: `setModeSessionTime` — 実際に動かす。範囲外なら理由を返して何も変えない

### 🛏 寝支度スタート ↔ 🌙睡眠前モードの開始 を同じ時刻に保つ（2908行〜）

- 2913: `nightDayOfTs` — その時刻が「どの夜のもの」か。正午より前は前日の夜（深夜＝その夜の続き）
- 2915: `sleepprepSessionForNight` — その夜の睡眠前モードのセッション（いちばん新しいもの）
- 2921: `syncWindDownFromMode` — モードの開始を直した → 寝支度スタートも同じ時刻にする
- 2931: `syncModeFromWindDown` — 前後のモードとぶつかって動かせなかったときは、その理由を返す（記録自体は残す）
- 2948: `insertModeSession` — 終わりが「いま」に届くときは、その挿入が進行中のモードになる。
- 2982: `mergeAdjacentModes` — 隣が同じモードになったらつなげ、1秒未満の切れ端は捨てる（無駄な切り替えを残さない）
- 2999: `deleteModeSession` — 消したのが進行中なら、前のモードが進行中に戻る。

### 🕒 モードの記録の点検（3012行〜）

- 3021: `modeFixDefault`
- 3023: `modeOverDays` — 1日の合計が24時間を超えている日
- 3032: `modeLogProblems`
- 3058: `applyModeLogFixes` — 選んだ直し方を当てる。choices={問題id:選択肢}（省略は既定）。返り値＝直した件数
- 3094: `zeroModeSessions` — 1分未満で終わっている記録（一覧で「0分」に見えるもの）をまとめて消す
- 3095: `cleanupZeroModes`
- 3114: `resolveModeTime` — 0時をまたぐモード（睡眠など）でも「前日にする」のような操作が要らない。
- 3127: `nextModeAfter` — このモードを終えたら次に入るモード（ボタンに行き先を出すために使う）
- 3137: `nextModeLabel`
- 3139: `prevNonCareSession` — 進行中セッションより前にいた「ケアでない」モード（ケアを終えたら元いた生活へ戻すために使う）
- 3145: `finishLifeMode` — モードを終了する。次モードが決まっていればそこへ自動で切り替える（決まっていなければ既定モードへ戻る）
- 3159: `isPeek` — 時間は記録されず、モードを終える/切り替える操作はプレビュー中は出さない。
- 3160: `closePeek`
- 3166: `peekDisabled`
- 3176: `careQuickRow` — ケアを終えると直前のモードへ自動で戻るので、押しても居場所は失われない。
- 3195: `peekBanner`
- 3209: `openLifeMode`

### 自動切替（勤務シフト起点。手動切替は次の境界まで優先）（3226行〜）

- 3227: `autoModeKey`
- 3234: `saveAutoState`
- 3236: `autoModeTick` — 実行：勤務境界をまたいだら自動でモードを切替。true を返したら再描画が必要

## 🔔 セルフスイッチ・ナッジ（今の状態に合わせて切り替えを提案）（3256行〜）

- 3259: `getWakeGoal`
- 3260: `saveWakeGoal`
- 3261: `wakeGoalMinsFor`
- 3262: `moodCheckMin`

### 🔔 通知（切り替え提案）の項目と設定（3263行〜）

- 3287: `nudgeDef`
- 3289: `fmtMinLabel` — 分 → 「90分」「3時間」「1時間30分」
- 3290: `getNudgeRules`
- 3295: `nudgeOn`
- 3297: `nudgeNum` — その項目の時間設定（分）。未設定なら既定値
- 3302: `setNudgeNum`
- 3309: `setNudgeOn`
- 3311: `sleepNudgeLead` — 就寝の提案を出し始める「目標の何分前から」。未設定なら就寝リズムのカウントダウンに合わせる
- 3313: `quietHours` — 端末通知を鳴らさない時間帯（バナーは出る）。from==to なら無効
- 3314: `inQuietHours`
- 3319: `notifyRepeatMin`
- 3320: `nudgeCfgPayload`
- 3321: `applyNudgeCfg`
- 3322: `saveNudgeCfg`
- 3324: `canNotify` — 端末通知（ローカル通知）。サーバなしのためアプリ起動中/バックグラウンド中のみベストエフォート
- 3325: `requestNotify`
- 3329: `fireNudgeNotification`
- 3338: `nudgeNotifyTick` — 「通知を出さない時間帯」の間は鳴らさない（アプリ内のバナーは今までどおり出る）
- 3350: `getNudgeState` — 当日・トリガー別の snooze/dismiss/answered 状態
- 3351: `saveNudges`
- 3352: `nudgeR`
- 3353: `nudgeActive`
- 3354: `snoozeNudge`
- 3355: `dismissNudge`
- 3358: `mealKeyFromTitle`
- 3364: `mealRoutineDone`
- 3366: `scheduledMealsForDay` — その日の予定から食事の予定時刻を集める（同じ食事は最も早い予定を採用）。{key,startMin,label}[]
- 3374: `currentMealDue` — 予定時刻を過ぎて未記録の食事があれば返す（予定時刻〜+2時間の間だけ提案）
- 3381: `evalNudges` — 全ルールを評価して最優先の1件を返す（なければ null）
- 3408: `afterMoodRecorded` — （絵文字5択だった頃と同じしきい値。1〜10 のうち 4以下＝落ち込み、10＝たかぶり）
- 3414: `nudgeBanner`
- 3445: `modeTotalsForDay`
- 3447: `modeTotalsForRange` — 複数日のモード別時間を合算（キー→ミリ秒）
- 3451: `modeSessionsForRange` — 合計は modeTotalsForRange と一致する。
- 3466: `modeSegmentsForDay` — その日(0〜24時)を、選択していたモードで切り出したセグメント。予定タブの色帯と日別集計で共用。
- 3477: `routineItemSec` — ルーティン項目の当日の計測秒（タイマー式：セッション/開始終了の合計。実行中は現在まで加算）
- 3480: `openRoutineTimeEdit` — モード画面からルーティンの記録時刻を直す（タスクタブと同じ画面を開く。vd はモード画面の日＝state.rtEditVd）
- 3491: `rtTimeChip` — 「7:30 ✏️」のような小さい時刻ボタン（押すと時刻を直す画面）
- 3493: `routineItemRow`
- 3559: `lifeTick`
- 3561: `renderModeSwitcher` — フルスクリーン：モード切替画面（生活モード＋ケアモード＋編集）
- 3608: `renderModeEditor`
- 3663: `notifyNumField` — ①全体のON/OFF ②端末通知 ③通知を出さない時間帯・再通知の間隔 ④項目ごとのON/OFFと時刻・分
- 3671: `nudgeRuleCard` — 1項目ぶんのカード（ON/OFF＋その項目の時間設定）
- 3724: `renderNotifyPanel`
- 3732: `renderNudgeConfig`
- 3788: `addWaterGlass` — 💧 水を1杯（0.2L）足す。モード画面のボタンはどれもこれを使う
- 3790: `openAddDrink` — 🍺 飲み物の追加画面を開く（アルコールタブと同じ）。nextDay＝翌日扱いで記録する（深夜0時すぎの基準日ずれ）
- 3795: `openFoodFor` — ・品目名の一覧（foods）に無くても、食事ごとの記録（foodLog）にある品目は選んだ状態にする
- 3802: `openFoodRecord`
- 3804: `foodMerge3` — 自分の変更（開いた時点 base → 画面の draft・sel）を、いまの記録 cur に重ねる。返す {log, foods}
- 3818: `foodRebase` — 記録画面を開いている間に同期などで記録が変わったら、画面の中身を最新に合わせ直す（自分の変更は残す）

### 🧘 瞑想タイマー（🛋休息モード）（3826行〜）

- 3834: `timerVibrate`
- 3835: `medChime`
- 3842: `medStart`
- 3850: `medStop`
- 3851: `medFinish`
- 3857: `medEnsureTick`
- 3866: `drinkRecordList` — 🍺 その日に飲んだものの一覧（種類・量・度数・時刻＋飲み終わり／削除）。🍶飲みモードと🍻外飲モードで同じものを使う。無ければ null
- 3883: `meditationTimerCard`
- 3904: `lifeActionBtn`
- 3906: `lifeRoutineChecklist` — 指定した項目リストを1枚のチェックリストカードとして描画（見出し・達成数・合計時間つき）
- 3920: `customTodosForMode` — ・完了したものは非表示
- 3941: `modeCustomTodoRow` — 定期ルーティンの1行（チェック式＝✓トグル／時間計測式＝▶開始・⏹停止）。予定タブにあったものと同じ操作。
- 4001: `appendModeRoutines` — そのモードに割り当てられたルーティンを、まとめごとのカードにして inner に追加する
- 4015: `appendModeCustomTodos` — 🔁 定期ルーティン（このモードに割り当てた分）をカードにして追加
- 4026: `modeTagPicker` — 🏷 モードのタグを選ぶカード（交流モードなど）。その場で追加・改名・削除もできる。
- 4064: `renderLifeScreen` — 背景のグラデーションは上が半透明なので、下に #0b1120 を敷いて後ろのアプリ画面が透けないようにする
- 4216: `getSelfChecksCfg`
- 4221: `saveSelfChecksCfg`
- 4223: `selfChecklistCard` — モードのチェックリスト（表示＋その場編集）。チェック状態は state.selfChecks に添字で保持（モード起動ごとにリセット）
- 4260: `getSelfModeLog`
- 4261: `saveSelfModeLog`
- 4263: `enterSelfMode` — resume=true（既に進行中のモードを開き直した）のときは、経過時間・チェック・待ちタイマー・メモ・気分を引き継ぐ
- 4276: `selfModeStartAt` — 開き直しやアプリ再起動でもリセットされないようモードセッションの開始時刻を使う。
- 4282: `exitSelfMode` — opts.keepMode＝モードの時間は終わらせない（このあと自分で次のモードを選ぶとき。選んだ時点で朝の時間が終わる）
- 4309: `leaveSelfScreen` — ヘッダーの現在モードバーからいつでも戻ってこられる。
- 4313: `selfModeTick`
- 4317: `breathingGuide`
- 4328: `selfCondHour` — 記録先は基準日(activeDay)の「現在の時刻」。
- 4332: `selfCondDay` — 「前日の同じ時刻」（＝24時間前）に入ってしまうため、ここでは必ず実際の日付を使う。

### 💓 脈拍（任意）：数字を入れるか、15秒のタイマーで測る（4333行〜）

- 4338: `pulsePhaseAt`
- 4339: `pulseStart`
- 4340: `pulseStop`
- 4341: `pulseEnsureTick`
- 4353: `pulseValid`
- 4355: `pulseField` — cur＝いまの値（回/分 or null）、onSet(v)＝値を入れる、key＝どの入力欄か、pal＝色
- 4408: `selfCondRecorded` — その時間に体調の記録があるか（体調記録タブで入れた分も含む）
- 4414: `selfCondBuf` — 入力中の下書き（日付＋時刻が変わったら既存の記録から作り直す）
- 4429: `appendModeCondition` — どのモード画面でも同じ体調記録カードを出す。その時間に記録があれば1行の記録済み表示にする。
- 4435: `selfCondDoneRow` — 記録済みの時間は入力欄を出さず、1行の記録済み表示（✏️で修正できる）
- 4455: `selfConditionCard`
- 4529: `selfActionBtn`
- 4531: `ejacRows` — 💧 射精の記録：一覧の取得と、記録/編集モーダルの起動・削除。生活記録とエロモードで共用。
- 4537: `openEjacModal` — 0時を過ぎていると今の時刻は基準日の「翌日」にあたるので ON にして渡す（飲み物の追加と同じ扱い）。
- 4546: `deleteEjac`
- 4555: `ejacSectionForMode` — 🔥エロモード内の「射精の記録」セクション（記録画面を開く／一覧／編集・削除）
- 4583: `renderSelfMode`
- 4752: `bigExitBtn` — opts.pick＝記録して終えたら、決まったモードへは移らず「モードを選ぶ」画面を開く（☀️朝モード）

### ウィジェット（今日の予定＋ルーティンをまとめて素早く確認・チェック）（4759行〜）

- 4761: `renderWidgetView` — URLハッシュ #widget で直接起動でき、ホーム画面ショートカットから開ける。
- 5145: `exitWidget`

### 今日タブ（5147行〜）

- 5148: `renderToday`

### 🌙 中途覚醒を睡眠と同じ「時刻の欄＋今」で記録する（5160行〜）

- 5164: `newAwakeUid` — 同じ日の中で重ならない uid（同じミリ秒に自動と手入力が重なっても取り違えないように）
- 5165: `openAwake`
- 5166: `awakeSpanMins`
- 5167: `setAwakeStart`
- 5173: `setAwakeEnd`
- 5182: `awakeRange` — 夜の通し分（その朝の前日 0:00 起点。12時より前は朝の側）。中途覚醒の重なりを調べるのに使う
- 5183: `awakeFromRange`
- 5188: `mergeAwakeInto` — まとめた記録は先にあった方の uid を引き継ぎ、ケアから入った印（modeLabel）はどれかに付いていれば残す。
- 5199: `cancelOpenAwake`
- 5200: `awakeTimeRow`
- 5221: `buildSleepSections` — 睡眠関係のセクション（睡眠・就寝リズム・中途覚醒・昼寝）。生活記録から【睡眠】サブタブへ分離

### 🛏 夜ごとの睡眠（分析→睡眠の履歴で使う）（5370行〜）

- 5375: `sleepLogNight`
- 5397: `sleepLogNights` — 直近n夜（今夜から過去へ）。今夜はまだ就寝前のことがあるので、記録があるときだけ含める
- 5403: `sleepLogSummary` — 平均などのまとめ（記録のある夜だけで計算）
- 5417: `sleepLogBand` — 1夜ぶんの帯（18:00〜翌12:00）。就寝→起床を塗り、中途覚醒は抜き、寝支度と就寝目標の印を出す
- 5443: `sleepNightJumpDS` — 行をタップしたときの行き先もその朝に合わせる。まだ朝が来ていない夜（今夜）は就寝日のまま。
- 5445: `sleepNightRow` — 夜ごとの1行（分析→睡眠の履歴）
- 5481: `sleepLogLegend`
- 5485: `goToSleepHistory`
- 5486: `renderSleepPanel`
- 5502: `renderDailyPanel`
- 5708: `renderSummaryCard`

### 目標タブ（5738行〜）

- 5740: `getGoalKey`
- 5759: `goalPeriodLabel`
- 5778: `saveGoalTree` — 目標ツリー（年間目標→下位目標へ掘り下げる階層構造）
- 5779: `gtNewId`
- 5781: `gtFind` — 再帰探索：id のノードと親配列を返す
- 5791: `gtCollectByPeriod`
- 5799: `dailyGoalStart` — 一日目標の複数日対応：dailyEnd があれば periodKey の日付〜dailyEnd の各日に表示。完了は日ごと(dailyDone)。
- 5800: `isRangeDaily`
- 5801: `gtDailyActive`
- 5802: `gtCollectDaily`
- 5805: `gtCollectPeriodlessActive` — 予定タブ・今日ヴィジェットに「今やるべき具体目標」として表示するため。{node, anc}（ancは連動元の期間目標）。
- 5816: `dailyGoalDone`
- 5817: `setDailyGoalDone`
- 5819: `setGoalDone` — 目標の達成状態を切替。達成時は達成時刻(doneAt)を記録し、予定の「実績」に達成マーカーとして表示できるようにする。
- 5823: `openGoalAsEvent` — fromGoal等の紐付けは一切しないため、予定を実績化しても目標は達成にならず、目標を達成しても予定は消化されない。
- 5841: `goalEvents` — 🎯 その目標から作った予定（単発＋繰り返し）。予定側の goalId で結びつく

### 🎯目標の期間 ↔ その目標から作った予定の日付 を連動させる（5850行〜）

- 5854: `daysBetweenDS`
- 5856: `shiftLinkedEvent` — 予定1件を delta 日ずらす（単発はscheduleの中で移動、繰り返しは開始日をずらす）
- 5874: `syncGoalFromEvent` — 日次＝その日に、週間〜年間＝その日を含む期間に。変えたときは新しい期間のラベルを返す
- 5893: `syncEventsFromGoal` — ② 目標の期間が変わった → その目標から作った予定も同じ日数だけずらす。動かした件数を返す
- 5909: `goalEventTimeLabel` — 予定1件の時間ラベル（終日／繰り返しも扱う）
- 5916: `goToGoalEvent` — その予定を予定タブで開く（日ビュー・その日付へ）
- 5921: `dailyRangeLabel`
- 5923: `goalScheduleTargetDate` — 目標を予定化する際の初期日付：期間目標はその期間内なら今日、未来の期間なら開始日
- 5934: `goalScheduleBtn` — 📅 予定に追加。すでにこの目標から予定を作ってあれば、ボタンではなく**その予定の日付**を出す（タップでその日へ）

### 🎯 目標の達成判定（アプリ内でここ1本に統一する）（5948行〜）

- 5957: `goalRule` — （やっていない日を「やった」ことにしないため）。
- 5966: `goalAchieved`
- 5977: `goalGauge` — 進捗ゲージ（直下の子で数える）。子が無ければ null
- 5989: `migrateGoalRules` — ルール自体は「自分で判定」に寄せる（勝手に未達成へ戻さない）。
- 6004: `goalIsRollup` — ゲージで表す目標か（子があり、かつ自分で判定するのでないもの）＝週次などの積み上げ型
- 6006: `goalRuleChooser` — 達成ルールの選択UI（下位目標を作るときと、目標の編集画面の両方で同じものを使う）
- 6023: `goalPeriodRange` — periodKey → 日付範囲 {start,end}
- 6034: `countLinkedRoutineDone` — 連結した習慣（ルーティン/定期ルーティン）の期間内の実施回数
- 6050: `linkedRoutineNames` — 連結習慣の名前一覧
- 6054: `buildGoalCoachContext` — AIコーチ用：目標ツリーを階層・期間・進捗・連結習慣つきで文字列化
- 6071: `gtCollectByPeriodCarry` — same-type の periodKey は同一プレフィックスなので文字列比較で前後判定できる。
- 6085: `pkParse` — periodKey（例 quarterly_2026-Q1）の解析・表示・生成
- 6094: `pkLabel`
- 6103: `pkShort`
- 6113: `pkDefault` — 期間タイプ選択時の既定 periodKey（親の年に合わせ、閲覧中の日付を基準に）
- 6127: `migrateGoalsToTree` — 旧・期間別の自由記入目標(state.goals)を目標ツリーへ一度だけ移行する
- 6146: `gtAddChild`
- 6152: `gtUpdate`
- 6153: `gtDelete`
- 6156: `goalSortDate` — 下位目標の並び替え用の日付キー（期間の開始日。期間なしは末尾）
- 6158: `sortedGoalChildren` — 子目標を日付順に並べる（同日は元の順序を維持＝安定ソート）
- 6159: `renderGoalTreeNode`
- 6217: `renderGoalTreeModal`
- 6456: `renderGoalTree`
- 6491: `renderGoals`
- 6600: `renderGoalPeriodModal` — 期間別カードのヘッダーをタップ → その期間の目標一覧（編集・追加）

### 目標履歴モーダル（6675行〜）

- 6676: `renderGoalHistory`

### 目標履歴編集モーダル（6749行〜）

- 6750: `renderGoalEditModal`
- 6813: `renderKondo`
- 6965: `renderCravingGraph` — 飲酒欲求（時間別）グラフ。閲覧のみ（入力は体調記録の各時間から）。アルコールタブに表示。
- 6992: `doFetchWeather`

### スコア記録モーダル（7045行〜）

- 7046: `openScoreModal`
- 7054: `renderScoreModal`

### 🍽 食べたものの一覧（自分で編集できる）（7131行〜）

- 7134: `defaultFoodCats` — 記録（daily.foods）は品目の「名前」の配列なので、一覧から消しても過去の記録はそのまま残る。
- 7136: `getFoodCats` — 既定の一覧は「まだ一度も保存していないとき」だけ使う。自分で変えた一覧が常に優先で、空にしても初期の内容は戻さない
- 7137: `saveFoodCats`
- 7138: `foodCatOf`
- 7139: `foodDaysWith`
- 7141: `addFoodItem` — 追加：空・同名（どのカテゴリでも）は受け付けない。戻り値はエラー文（""＝成功）
- 7148: `renameFoodItem` — 名前を変える。past=true なら過去の記録の名前も変える（同じ食べ物として続けて数えるため）
- 7165: `removeFoodItem`
- 7169: `setFoodEmoji`
- 7174: `moveFoodItem`
- 7178: `addFoodCat`
- 7183: `setFoodCat`
- 7184: `removeFoodCat`
- 7185: `moveFoodCat`

### 食材選択モーダル（7190行〜）

- 7191: `foodInput`
- 7197: `foodMiniBtn`
- 7203: `foodAddRow` — 編集モードの品目の追加欄

## 🍽 水分・栄養の「今の目安」（v15.44）（7216行〜）

- 7303: `foodRefKey`
- 7305: `foodNutriRefOf`
- 7317: `getFoodNutri`
- 7318: `saveFoodNutri`
- 7320: `foodNutriOf` — 1人前の値（自分で入れた値 → 最初からの目安 → 食品成分表の目安（名前で探す）→ なし＝未設定）
- 7321: `setFoodNutri`
- 7323: `nutriBody` — 体重（体組成の最新 → 飲酒の設定の体重 → 60kg）と基礎代謝
- 7326: `nutriTrainHours` — その日のトレーニングの時間（🏋️トレーニングモードの時間）
- 7328: `getNutriGoal` — 1日の目標を自分で決めた項目（state.nutriGoal＝{w,p,f,c,fib}。入れていない項目は体重からの自動）
- 7329: `saveNutriGoal`
- 7330: `setNutriGoal`
- 7331: `nutriAutoTargets`
- 7339: `nutriPctOf`
- 7340: `nutriTargets`
- 7352: `setNutriGoalPct`
- 7353: `setNutriGoalKcal`
- 7354: `setNutriGoalMode`
- 7357: `nutriIntake` — log を渡すと保存前の下書き（食べたものの記録画面）で数える
- 7370: `drinkCarbG`
- 7373: `nutriNowMin` — その日の「0時からの分」（0時を過ぎた夜は1440以上）
- 7375: `nutriDayFrame` — 起床・就寝目標（分）と食事の時刻
- 7385: `nutriPace` — 今の目安：水分（ml）と栄養（1日の何割か＋次の食事）
- 7394: `foodDraft` — 記録画面の下書き（その日の foodLog の写し）。選んだ品目ごとに「何人前・何時」を持つ
- 7397: `newFoodLogUid`
- 7402: `foodMealTimes`
- 7405: `foodMealNearest`
- 7407: `foodMealOf`
- 7409: `foodMealT` — 記録に入れる t：区分の目安の時刻。ただし今日の記録で目安がまだ先なら今の時刻（食べたから記録する＝もう「とった」量に数える）
- 7411: `foodMealNextFree` — 同じ品目を別の食事でも食べた（2行目以降）ときの区分：いつもの区分がまだ使われていなければそれ、使われていれば次の食事から空いているもの
- 7414: `foodMealDefault` — 新しく選んだ品目の区分：🍺飲みモードの上から開いたら晩酌、ほかは今の時刻にいちばん近い食事（基準日が今日でなければ夕食）
- 7417: `foodDraftAdd` — meal を渡せばその区分で（渡さなければ foodMealDefault）
- 7418: `fmtFoodT`
- 7420: `foodNutriEditor` — 品目の栄養（1人前あたり）を直す欄
- 7438: `nutriRow` — 水分・栄養の1行（とった量／今の目安・バー・1日の量）。ウィジェットと日記の💧飲水量で共通
- 7455: `nutriCard`

### 🕰 しばらく食べていないもの（7512行〜）

- 7515: `foodLastEatenMap`
- 7516: `foodStaleList`
- 7522: `foodDaysAgoLabel`
- 7524: `foodNutriFolded` — 食べたものの「今の栄養」（たんぱく質・脂質・炭水化物・食物繊維。ウィジェットと同じ1行ずつ）。log＝保存前の下書き
- 7525: `foodNutriNow`
- 7538: `foodStaleLine` — モード画面の1行：しばらく食べていないもの（上位5品）。タップで食べたものの記録を開く
- 7546: `scaleFoodUnit` — 1人前の単位を量に合わせて（例：「1パック(45g)」×1.5 →「1.5パック(68g)」・「1/2個(70g)」×2 →「1個(140g)」・「100g」×1.5 →「150…
- 7557: `foodCatFoldSet` — 食べたものの記録：分類ごとの畳み（畳んだ分類をこの端末に覚える）
- 7558: `foodCatFolded`
- 7559: `setFoodCatFolded`
- 7560: `renderFoodModal`
- 7721: `saveFoods`

## 予定タブ（日・週・月・やること・買物）（7734行〜）

- 7741: `getDefaultColor`
- 7742: `setDefaultColor`
- 7745: `colorNameOf`
- 7748: `getColorLabels` — 色に付ける意味（例：食事・運動）。{ "#hex(小文字)": "ラベル" }
- 7749: `setColorLabel`
- 7750: `colorPickerRow`
- 7767: `saveSchedule`
- 7770: `saveRepeatEvents`
- 7773: `saveTasks`
- 7778: `parseDS` — 日付ユーティリティ
- 7779: `fmtDS`
- 7780: `addDays`
- 7782: `mdLabel` — 共通の整形ヘルパー（各所でインライン定義していた重複を集約）
- 7783: `hhmm`
- 7786: `getNightAwakeMins` — ds の朝までの夜（＝前日の夜）の中途覚醒の合計分。中途覚醒は夜の日（前日）に持つ

### 🛌 眠りの質（主観・1〜5）とひとことメモ（7787行〜）

- 7791: `sleepQualOf`
- 7792: `sleepQualDef`
- 7793: `sleepQualColor`
- 7795: `setSleepQual` — 同じ評価をもう一度押したら取り消し（押し間違いをその場で消せるように）
- 7796: `sleepNoteOf`
- 7797: `setSleepNote`
- 7799: `dreamOf` — 💭 夢。起きた直後ほど覚えているので、睡眠モードの画面からも書けるようにする（保存先は質と同じ朝の日付）
- 7800: `setDream`
- 7803: `sleepNoteField` — 🛌 眠りの質の「ひとことメモ」（日記→睡眠と睡眠モードの画面で同じものを使う）
- 7811: `dreamField`
- 7820: `sleepQualPicker` — 評価を選ぶボタンの並び（睡眠タブでも睡眠の履歴でも同じものを使う）。sm=小さい版
- 7836: `getNightSleepHours` — その日の朝に起きた睡眠(＝前日の就寝→当日の起床)の時間数（中途覚醒を差し引いた実睡眠）。未記録は null
- 7843: `migrateFoods` — 旧食材「ヨーグルト・乳酸菌飲料」を「乳酸菌飲料」に置き換え
- 7854: `migrateSleepModel` — 旧睡眠(sleepStart=就寝/sleepEnd=起床、同日)を新モデル(bedTime=当夜就寝/wakeTime=当朝起床)へ移行
- 7872: `repeatMatches` — 繰り返し予定が指定日にマッチするか
- 7899: `daySpanInclusive` — 2つの日付（YYYY-MM-DD）間の日数（含む両端）：同日=1
- 7900: `getEventsForDate`
- 7924: `repeatLabel` — 繰り返しタイプのラベル
- 7937: `itemAbsSpan` — 日跨ぎ対応：予定/実績の絶対分スパン（endNextDay または 終了<開始 で翌日へ延長）
- 7946: `crossOwnerSeg` — 所有日(vd)に表示する部分：[start, min(1440,end)]
- 7948: `crossTailSeg` — 翌日にまたがった尾部：[max(0,start-1440), end-1440]（開始が翌日の実績は翌日側で正しい開始時刻に）
- 7952: `goalActualsForDate` — 通常目標は node.doneAt、範囲一日目標は dailyDone[vd] のタイムスタンプを達成時刻に使う。
- 7970: `getRoutineOverride` — ルーティン実績ブロックの「その日だけの表示名・メモ」上書き（所有日DD＋グループキーで管理）
- 7971: `setRoutineOverride`
- 7972: `clearRoutineOverride`
- 7973: `routineOverrideTitle`
- 7975: `actualNoteOf` — 実績（睡眠・飲酒など、専用の編集を持たないブロック）へのメモ。日付＋キーで管理
- 7976: `setActualNote`
- 7977: `openActualMemo`
- 7978: `renderActualMemoModal`
- 7996: `getActualActivities`
- 8210: `openAddEvent` — 予定の新規追加（時刻タップからも利用）
- 8224: `openRoutineActualEdit` — ルーティン実績ブロックの「その日だけ」表示名・メモを編集
- 8232: `renderRoutineActualEditModal`
- 8269: `openActualEdit` — 実績（予定外の突発的な行動を含む）の追加・編集
- 8292: `renderActualModal`
- 8381: `getPlannedExtras` — 左（予定）列に出すパターン由来のブロック（シフト計画＋パターン予定）
- 8446: `dayOccupancy` — 予定追加モーダルで「その日の予定・空き時間」を確認するために使う。excludeUidの予定は除外（編集中の自分自身）。
- 8472: `effectivePattern` — 「この日以降で時間を変更」（過去はそのまま）: p.reschedules の中で from<=ds の最新セグメントを適用
- 8488: `patternTimesFor` — どの日に掛かっていたかを調べるために使う）
- 8518: `patternCoversDay` — 予定の描画とまったく同じ計算をして、0時をまたぐぶんだけを「前日分」として扱えるようにする。
- 8528: `openPatternEdit` — パターン予定ブロックのタップ → 編集モーダル
- 8534: `timeField` — 自由入力の時刻フィールド（HH:MM）
- 8542: `renderPatternEditModal`
- 8746: `renderPlanCustomTodoModal` — 予定に出ている定期ルーティンをタップ → この日のみ削除など
- 8960: `padBody` — 汎用サブタブハブ（サブバー＋本文）
- 8961: `renderSubHub`

### 日記ハブ（生活記録・体調記録・アルコール）（8979行〜）

## トレーニング：体組成記録（写真から自動入力・推移）＋ ルーティン連動（8981行〜）

- 8990: `getBodyComps`
- 8991: `saveBodyComps`
- 8992: `bodyCompsSorted`
- 8993: `latestBodyComp`
- 8994: `prevBodyComp`
- 8995: `upsertBodyComp`
- 8996: `removeBodyComp`
- 8998: `parseJSONLoose` — ゆるくJSONを取り出す
- 8999: `bcNum`
- 9001: `fileToDownscaledBase64` — 画像を縮小してbase64（data:接頭辞なし）に
- 9003: `extractBodyCompFromPhoto` — 写真から体組成をAIで読み取り→確認フォームへ
- 9017: `openBodyCompForm`
- 9018: `renderBodyCompModal`

### ルーティンのトレーニング（timer/multi）連動（9043行〜）

- 9044: `trainingRec`
- 9045: `trainingSessions`
- 9046: `trainingMinutes`
- 9047: `gymVisited`
- 9048: `gymCountThisWeek`
- 9049: `gymCountThisMonth`
- 9051: `bcTrendChart` — 体組成の推移ミニ折れ線（metric）

### ワークアウト（種目/マシン・重量・回数・セット）。日次に保存（9068行〜）

- 9069: `workoutsOn`
- 9070: `setWorkouts`
- 9071: `addWorkout`
- 9073: `allWorkouts` — 全履歴（日付つき・新しい順）
- 9075: `workoutNames` — 種目名の一覧（最近使った順）
- 9077: `lastWorkout` — その種目の直近記録（今日vd以外の最新、無ければ全体の最新）
- 9079: `bestWorkout` — 最高の負荷：重量がいちばん重い回（同じ重量なら回数×セットが多い回）
- 9081: `woTotalReps` — 回数×セット（セットが無ければ1セット）
- 9083: `bestVolumeWorkout` — 最高の回数：回数×セットがいちばん多い回（同じなら重い回）

### 有酸素（ランニングマシン等：速度km/h・時間min・距離km）。日次に保存（9085行〜）

- 9087: `cardioOn`
- 9088: `setCardio`
- 9089: `addCardio`
- 9090: `allCardio`
- 9091: `cardioNames`

### タイマー式有酸素：区間(segment)ごとに速度を保持し、距離は速度×時間から自動計算（9092行〜）

- 9093: `cardioRunning`
- 9094: `cardioSegSeconds`
- 9095: `cardioSegDistanceKm`
- 9096: `fmtSecMS`
- 9098: `cardioLive` — 進行中セッションの現在値（最終区間は開始時刻から現在までを加算）
- 9107: `startCardio`
- 9109: `_cardioCloseLastSeg` — 進行中セッションの最終区間を閉じる（経過秒を確定）
- 9110: `cardioChangeSpeed`
- 9111: `stopCardio`

## 🔒 体調ロック（v15.100）：体調が悪いとき（体調の点数が低い・睡眠が短い・ケアのモード中）は、（9113行〜）

- 9121: `getLockCfg`
- 9123: `saveLockCfg`
- 9124: `getLockLog`
- 9125: `addLockLog`
- 9126: `lockUnlockedUntil`
- 9128: `lockReasons` — いまロックがかかる理由（無ければ空）
- 9137: `lockActive`
- 9139: `lockGate` — 止めて考える画面（#root の外に出すので、どの画面の上でも出る）。opts={kind,label,proceed,hold?}
- 9165: `lockStatus` — いまの状態：off（設定でOFF）／clear（条件なし）／locked（停止中）／unlocked（理由を書いて解除中）。key は変わったかどうかを見るため
- 9170: `lockStatusPopup` — ヘッダーの「🔒 停止中」を押したとき：何が止まっているか・理由・解除の取り消し・設定へ
- 9189: `shopHoldLeft`
- 9191: `renderLockPanel` — ⚙設定のカード

## 🧘 ヨガ・ストレッチ（動画で運動・v15.98）：YouTube の動画を流しながら、その時間を記録する。（9217行〜）

- 9222: `stretchOn`
- 9223: `setStretch`
- 9224: `ytIdFromUrl`
- 9226: `getYtFavs`
- 9227: `saveYtFavs`
- 9228: `ytFavTouch`
- 9231: `stretchSeconds` — 区間の合計（秒）。開いている区間は「いま」まで
- 9233: `stretchRunning` — 計測中の記録（前日から続いていることもある）
- 9234: `stretchUpd`
- 9235: `stretchSegOpen`
- 9236: `stretchSegClose`
- 9237: `stretchIsOn`
- 9239: `startStretch` — 始める（videoId なし＝動画なしで、すぐ計測を始める）
- 9248: `finishStretch` — 終えて記録する（1分未満は残さない）

### プレイヤー（#root の外）（9256行〜）

- 9258: `ytLoadApi`
- 9263: `ytDockEl`
- 9266: `ytDockPad`
- 9270: `ytDockClose`
- 9272: `ytDockOpen`
- 9307: `cardioTickFn`
- 9308: `lastCardio`
- 9309: `bestCardioDist`

### 🏋️ トレーニング履歴（分析タブ）（9310行〜）

- 9312: `trainDay` — 1日ぶんのトレーニングを1つにまとめる。ボリューム＝重量×回数×セットの合計
- 9324: `trainDays` — 直近n日のうち、記録のある日だけ（新しい順）
- 9325: `trainHistSummary`
- 9332: `workoutsByName` — 期間内の種目別まとめ（回数の多い順）。items は新しい順
- 9347: `woLabel` — 1回ぶんの表示（40kg × 10回 × 3セット）
- 9349: `caLabel` — 有酸素1本ぶんの表示
- 9356: `renderTrainingPanel`
- 9651: `renderDiaryHub`

### タスクハブ（TODO・目標・やること・買物）（9665行〜）

- 9666: `renderTaskHub`

### 設定タブ：ルーティン設定パネル（9677行〜）

- 9678: `routineTypeOf`
- 9679: `renderRoutinePanel`

### 設定ハブ（ルーティン設定・出力・読込）（9791行〜）

- 9792: `renderShiftPanel`
- 9853: `renderPlanPatternPanel`

### 表示（文字サイズ）（10067行〜）

- 10069: `getFontScale` — インラインpx指定が多いため、アプリ全体を一律ズームして拡大する方式。
- 10070: `applyFontScale`
- 10071: `setFontScale`
- 10073: `renderColorLegendPanel` — 🎨 色の意味（凡例）：各色に「食事」などの意味を付ける。カラーピッカーに表示される。
- 10097: `renderDisplayPanel`

### 機能一覧（目次）（10112行〜）

- 10157: `renderFeatureIndexPanel`
- 10185: `renderModeSettingsPanel`
- 10211: `goToNotifySettings` — 設定画面の「🔔 通知」を開く

### 設定画面：各項目をたためるようにする（10212行〜）

- 10215: `getSettingsOpen` — 見出しをタップで開閉できるようにし、閉じているときは中身を外す。開閉状態は保存する。
- 10222: `saveSettingsOpen`
- 10223: `isSettingOpen`
- 10224: `openSetting`
- 10225: `collapsibleSetting`
- 10241: `alexaShareLinkWarn` — よくある貼り間違い：Alexaアプリの「共有リンク」はルーティンを起動しない（QRコードのページが出るだけ）
- 10248: `alexaStatusHint` — 宛先が返した番号から、次に見るところの見当をつける
- 10257: `alexaShareLinkBody`
- 10263: `alexaTestResultBox` — テストの結果。返事が長いので消えるトーストではなく、画面に残して全部読めるようにする
- 10300: `copyText` — 文字列をコピー（クリップボードが使えないときは選択してもらう）

### ⏰ 時刻で鳴らす（サーバに予約を預ける）（10308行〜）

- 10312: `alexaRefOf`
- 10315: `alexaPlanItem`

### 🔇 特定の日・特定の回だけ鳴らさない（10322行〜）

- 10325: `getAlexaMute` — 日ごとに止めた日は、モードに入ったときの呼び出しも止める。過ぎた日付は保存のときに捨てる。
- 10326: `pruneAlexaMute`
- 10327: `alexaDayMuted`
- 10328: `alexaItemMuted`
- 10329: `setAlexaDayMute`
- 10330: `setAlexaItemMute`
- 10332: `alexaReservations` — サーバに預けるのは、止めていないものだけ
- 10334: `alexaReservationsAll` — これから ALEXA_PLAN_DAYS 日ぶんの「鳴らす予定」を作る（古い順・止めたものも含む）
- 10369: `alexaPlanHash`
- 10371: `alexaSyncPlan` — サーバへ預ける。中身が前と同じなら送らない
- 10396: `alexaServerStatus` — 🩺 サーバーの状態（預かっている予約・最後に時報が動いた時刻・最近の記録）。URL や認証は返ってこない
- 10411: `alexaSrvOutdated`
- 10416: `alexaFmtMin`
- 10418: `alexaRecentInterval` — 最近の時報の間隔（直近3回の差の真ん中）。サーバーの interval は直近12回の真ん中なので、cron を直してもしばらく古い間隔のまま
- 10423: `alexaCronHealth`
- 10438: `alexaSrvBox`
- 10484: `alexaMuteSection` — 🔇 日ごと・1件ずつ止める画面（⏰ 時刻で鳴らす の中）
- 10536: `alexaMaybeSyncPlan` — 起動後と1分ごとの見回りから呼ぶ（変わっていなければ何も送らない）
- 10538: `alexaRefPicker` — トリガーを選ぶ小さな部品（予定・就寝・定期ルーティンで共用）。値は {t,lead} か null
- 10559: `renderAlexaPanel` — 🔊 Alexa連携の設定。トリガーを作り、モード・予定・就寝目標などから選ぶ
- 10748: `renderSaveHistoryPanel` — 🕘 最近の保存（直前10件）。いちばん新しいものから1つずつ戻せる。
- 10778: `renderSettingsHub`

### 予定・タスクの横断検索（10834行〜）

- 10837: `collectSearchItems` — パターン／目標／TODO）を示して、その設定画面へ直接ジャンプできる。
- 10903: `renderScheduleSearch`
- 10955: `renderScheduleHub`
- 10982: `routineSetAllDone` — パターン予定に連動したルーティン（セット/単体）が完了しているか（グレーアウト判定用）
- 10990: `normLinkName` — 絵文字・記号・空白は無視して、文字と数字だけで完全一致を見る。
- 10991: `autoLinkRoutine`

### パターン予定の「この日は非表示」↔ 連動ルーティンの「除外」を揃える（10999行〜）

- 11002: `patternLinkedItemIds` — 対応づけは連動ルーティン（明示・自動どちらでも）。起床・就寝・シフト連動は対象外。
- 11009: `patternsLinkedToItem`
- 11011: `patternRoutineDay` — 連動ルーティンが記録される日（planBlockDone と同じ決め方）。非表示中でも求められるようにする
- 11021: `syncPatternHideToRoutines` — パターンを非表示／戻したら、連動ルーティンの除外も合わせる
- 11034: `syncRoutineExcludeToPatterns` — まとめ連動は「全部の項目が除外されたら非表示」（1つでも戻れば表示に戻る）。
- 11050: `patternLinkDone`

### ✓ 実績に出さずに「やった」印だけ付ける（11060行〜）

- 11064: `planDoneKey` — 通常の予定＝uid、パターン予定＝所有日(ovDate)に patternUid を記録する。
- 11070: `planDoneDay`
- 11071: `isPlanMarkedDone`
- 11075: `setPlanMarkedDone`
- 11083: `eventReflected` — 通常の予定が実績に反映済みか（実績に fromEventUid=この予定 のレコードがあるか）
- 11089: `planBlockDone` — 定期ルーティン=所有日でチェック済み／シフト=勤務時間入力／パターン=連動ルーティン完了／通常の予定=実績に反映済み
- 11109: `planRefPassed` — endMin は表示上の終了（日跨ぎでクリップ済み）。終日は日付が変わるまで過ぎない扱い。

### 日スケジュール（予定 vs 実際・0〜24時）（11119行〜）

- 11120: `renderDaySchedule`
- 11609: `attachScheduleGestures` — 予定タブ「日」のジェスチャー：単一指の左右スワイプで前後日、2本指ピンチで1時間の高さ調整

### 週カレンダー（11657行〜）

- 11658: `renderWeekCalendar`

### 月カレンダー（11742行〜）

- 11743: `renderMonthCalendar`

### やることリスト（重要度×緊急度マトリクス）（11787行〜）

### ✅ TODO：「やること」と「やりたいこと」を分けて持つ（11788行〜）

- 11795: `todoKindOf`
- 11796: `todoKindDef`
- 11797: `todoListOf`
- 11799: `getTodoSecOpen` — 開閉状態（両方ともたためる。閉じても件数は見える）
- 11806: `saveTodoSecOpen`
- 11807: `toggleTodoSec`
- 11809: `todoDraft` — 追加欄の入力は「やること」「やりたいこと」で別々に持つ
- 11814: `renderTaskMatrix`
- 11821: `todoSectionCard`
- 11886: `todoItemBox` — TODO 1件ぶんの箱（やること・やりたいこと どちらも同じ中身）

### 買物リスト（食品／消耗品／欲しい物 でタグ分け・内容編集可）（12033行〜）

- 12035: `shopCatOf`
- 12036: `shopCatLabel`
- 12038: `renderTaskList` — opts.onlyCat＝選んでいる分類（上のタブ）のものだけ並べる（🛒買物モード）。タブには未購入の数を出す

### 予定追加・編集モーダル（12158行〜）

- 12159: `renderAddEventModal`
- 12572: `parseAIJson` — AI応答からJSONを頑健に取り出す（```フェンス除去＋最初の{…}を抽出）

### AIスケジュール提案（12579行〜）

### AI呼び出し共通（api.php・テキスト応答）（12580行〜）

- 12581: `callAIText`

### AI呼び出し（画像つき・api.phpへimage/base64を送る）（12595行〜）

- 12596: `callAIVision`
- 12611: `chatHistoryText` — 会話履歴を1つのテキストにまとめる
- 12615: `runAICoach` — AIコーチ：朝の一手 / 夜の振り返り（タップ時のみ生成・その日分をキャッシュ）
- 12649: `saveRewards`
- 12651: `customTodoDoneCount` — 定期ルーティンの累計達成回数（全日でチェックされた回数）
- 12653: `fmtDur` — 所要時間の表示（ミリ秒 → 「1時間5分」等）
- 12657: `ctTimerState` — 計測中＝startTime あり・endTime なし／中断中＝paused:true（startTime なし・segs あり）／完了＝checked（segs があれば du…
- 12658: `ctSegsMs`
- 12659: `ctElapsedMs`
- 12666: `startCustomTodoTimer`
- 12670: `pauseCustomTodoTimer`
- 12673: `stopCustomTodoTimer`
- 12679: `cancelCustomTodoTimer` — 計測をなかったことにする（中断中・計測中から）
- 12681: `ctTimerStatus` — 計測中・中断中の1行（経過・ここまで）。それ以外は null
- 12685: `ctTimerColor`

### ⏸ 中断の記録と編集（12686行〜）

- 12688: `ctRecSegs` — 中断＝区間と区間のあいだ（前の区間の終わり〜次の区間の始まり）。別に保存はせず、区間から出す。
- 12692: `ctPauses`
- 12696: `ctSegDraftOf` — 編集用の下書き。最初の開始が vd の翌日なら nd（翌日）を付ける
- 12698: `ctHm`
- 12699: `ctHmDiff`
- 12700: `ctSegSplit`
- 12703: `ctDraftTotals`
- 12707: `ctSaveSegDraft` — 下書きを保存する：時刻を順に並べ（前より早ければ翌日）、区間・中断・完了の状態を組み直す。エラーなら文を返す
- 12735: `ctSegListBox` — 計測と中断の並び（詳細画面の表示用）。中断が無ければ何も出さない

### ✏️ 計測中のまま開始時刻を直す（始め忘れ・押し遅れ）（12748行〜）

- 12751: `ctAdjustStart` — hm＝"HH:MM"。いまより後になる時刻は前日とみなす。エラーなら文を返す
- 12763: `openCtStartEdit`
- 12766: `ctStartChip` — 計測中の行に出す「HH:MM 開始 ✏️」。計測中でなければ null
- 12776: `appendModeOverlayModals` — モード画面（生活モード・セルフモード・睡眠前）の上に重ねるモーダル。定期ルーティンの行をタップしたときの詳細・編集と、開始時刻の修正
- 12787: `renderCtStartModal`
- 12817: `ctTimerControls` — ▶ 開始／⏸ 中断＋⏹ 終了／▶ 再開＋⏹ 終了 のボタン（定期ルーティンタブ・モード画面・ウィジェット・詳細で共用）
- 12833: `dayHasAlcohol` — その日にアルコールを摂取したか（翌日開始の飲酒は翌日側にカウント）
- 12839: `alcoholFreeStreak` — 休肝日の連続日数（今日から遡って、飲酒のない日が連続する数）。記録開始日より前は数えない。
- 12847: `anyAlcoholHistory` — 「昨日は飲まなかった」朝の振り返りカード（飲む人向け・午前〜昼に表示）
- 12848: `soberMorningCard`

### 🚱 休肝日の計画（家飲み・会社帰りの買物対策）（12874行〜）

- 12878: `getSoberCfg`
- 12879: `setSoberCfg`
- 12880: `saveSoberCfg`
- 12881: `soberPlanned`
- 12882: `setSoberPlanned`
- 12884: `soberRemindMin` — 声をかける時刻（その日の0時からの分）：勤務がある日は勤務の終わり（＝会社を出る時刻）、休みの日は設定の時刻
- 12889: `soberMsg`
- 12891: `soberWeekStats` — 今週（月〜日）の状況
- 12898: `soberMonthSaved` — 浮いたお金（今月：飲まなかった日×1日あたりの金額）
- 12902: `soberWeekCard`
- 12956: `soberBadge` — 休肝日◯日達成のバッジ（ヴィジェット・予定用）

### 未来投資（短期の衝動を我慢＝未来の自分への投資として記録。回数＋節約額を蓄積）（12961行〜）

- 12974: `getInvestActions`
- 12975: `saveInvestActions`

### 💰 モード画面の未来投資（12976行〜）

- 12978: `getModeInvestCats` — モードごとに「どの分類の行動を出すか」を選び、その画面から1タップで記録する（記録先は達成→未来投資と同じ）
- 12979: `saveModeInvestCats`
- 12980: `investCatList`
- 12981: `modeInvestCatsOf`
- 12982: `toggleModeInvestCat`
- 12984: `renameModeInvestCat` — 分類の名前を変えたら、モードの選択も新しい名前に付け替える（その名前の行動がもう残っていなければ）
- 12986: `appendModeInvest`
- 13018: `logInvest`
- 13021: `moveInvestLog` — 記録の日付/時刻を修正（別の日への移動にも対応）。oldT で対象を特定し、newDsへ移す。
- 13031: `investListOn`
- 13032: `investCountOn`
- 13033: `investCountRange`
- 13034: `investTotal`
- 13035: `investAmountOn`
- 13036: `investAmountRange`
- 13037: `investAmountTotal`
- 13039: `allInvestLogs` — これまでの未来投資すべて（新しい順）。各要素 {ds, t, label, cat, amount}
- 13046: `removeInvestLog` — 未来投資エントリを削除（日付＋タイムスタンプで特定・最初の一致を1件）

### 未来投資の「貯金」：累計投資額 − ご褒美で使った額（13051行〜）

- 13052: `getInvestSpends`
- 13053: `saveInvestSpends`
- 13054: `investSpentTotal`
- 13055: `investBalance`
- 13056: `addInvestSpend`
- 13058: `migrateResistsToInvest` — 旧「我慢(resists)」データを investments（🍺飲酒・¥0）へ一度だけ移行

### if-thenプラン（実行意図：「〜のとき→〜する」）（13071行〜）

- 13072: `getIfThenPlans`
- 13073: `saveIfThenPlans`
- 13074: `ifThenActiveNow`
- 13081: `ifThenCondLabel`
- 13088: `ifThenPlanCard` — if-thenプランの管理カード（動機づけ面談タブに設置）

### 飲みすぎ防止：飲酒の影響の可視化（13157行〜）

- 13159: `alcoholImpactStats` — 飲酒日の翌日 vs 休肝日の翌日の平均スコア・睡眠を集計
- 13174: `alcoholKcalRange` — 直近days日の「アルコール由来カロリー」（純アルコール7.1kcal/g）

### 純アルコール量(g)の集計＋上限設定（13175行〜）

- 13176: `pureAlcoholG`
- 13177: `pureAlcoholRangeG`
- 13179: `alcGaugeMiniCard` — 純アルコール量の簡易ゲージ（ウィジェット用・閲覧のみ）

### 次に飲みに行く予定（計画飲酒：次の飲酒日を先に決めて、それまでの目標にする）（13199行〜）

### 🩹 次にケアをする日（v15.83）：同じ仕組みを「種類」で分けて使う（drink＝飲みに行く／care＝ケア）（13200行〜）

- 13232: `npDayLabel` — 日付＋曜日（例：11/28(土)）。外飲み・ケア・温泉のカードで使う（v15.95）
- 13237: `npCycleDate` — 起点の種類 k の日付 ds から見た、種類 o のサイクル上の日（k→o が順に何個先か × 2週間）
- 13239: `npNextCycle` — 過ぎた日から6週間ずつ進めて、今日以降で最初の日
- 13241: `npSetDate` — 日付だけ入れ替える（別の機会なので予定との結びつきは切る。前の予定は残る）
- 13244: `npCycleAligned` — （6週間ずれた分は同じ並びとみなす。例：ケア11/20・温泉12/4・外飲み12/18 は、どのカードから見てもそろっている）
- 13246: `npAlignCycle`
- 13255: `npCycleRow` — カードの下に出すサイクルの行：3つの日付を日付順に並べ、そろっていなければ「そろえる」ボタン
- 13267: `npGet`
- 13268: `npSave`
- 13269: `getNextDrinkPlan`
- 13270: `saveNextDrinkPlan`
- 13271: `getNextCarePlan`
- 13272: `saveNextCarePlan`
- 13273: `getNextOnsenPlan`
- 13274: `saveNextOnsenPlan`

### 🍺🩹 予定 ↔ 予定タブ（13275行〜）

- 13278: `npEnsureId` — 時刻だけだと同じミリ秒に作り直した予定が前の予定と同じidになってしまうので、乱数を足す
- 13280: `npEvents` — この予定から作った予定（単発＋繰り返し）。予定側の ndId で結びつく
- 13289: `nextDrinkEvents`
- 13291: `npOpenAsEvent` — 「📅 予定に追加」：予定タブの追加画面を、その日・夜の時間で開く
- 13308: `openNextDrinkAsEvent`

### 🔗 すでに入れてある予定を、この予定に結びつける（13309行〜）

- 13311: `ndCandidateEvents` — 候補＝今日以降の単発の予定（繰り返しは1回ぶんを指せないので出さない）
- 13323: `npLinkEvent` — 結びつける：予定に ndId を付け、こちらの日付もその予定の日に合わせる
- 13331: `linkNextDrinkEvent`
- 13333: `unlinkNextDrinkEvent` — 結びつきだけ外す（予定そのものは消さない）
- 13338: `renderNdPickModal`
- 13364: `goToNextDrinkEvent` — その予定を予定タブで開く
- 13368: `syncNextDrinkFromEvent` — ① 予定を動かした → 結びついている飲み予定／ケアの日の日付も合わせる。変えたときは「どれを・何日に」を返す
- 13379: `nextDrinkCard` — ウィジェットでもアルコールタブでも同じものを出す（作った予定もそのまま見える）
- 13380: `nextCareCard`
- 13381: `nextOnsenCard`
- 13382: `nextPlanCard`

### 気持ち（外飲みの引き金）の記録と集計（13480行〜）

- 13482: `moodLabel`
- 13483: `logUrge`
- 13484: `urgeMoodCounts`
- 13486: `urgeTriggerCard` — 🔎 飲みに行きたくなる引き金カード（気持ちの集計）。データが無ければnull。アルコールタブに設置
- 13506: `alcLimitDay`
- 13507: `alcLimitWeek`
- 13508: `saveAlcLimit`

### クーリングオフ・タイマー（外飲みの衝動を◯分待つ）（13509行〜）

- 13510: `coolOffRemainMin`
- 13511: `startCoolOff`
- 13512: `clearCoolOff`
- 13514: `coolOffCard` — クーリングオフ状態カード（進行中／経過後）。飲酒タブ・ヴィジェットで使用

## 根本解決の習慣機能（誤魔化さず・我慢に頼らず、普段から習慣づける）（13537行〜）

- 13540: `getLifeVision` — ① なりたい自分／減酒する理由（常に見える動機づけ）
- 13546: `saveLifeVision`
- 13547: `hasLifeVision`
- 13563: `getNightRitual`
- 13567: `saveNightRitual`
- 13568: `ritualDoneOn`
- 13569: `toggleRitualStep`
- 13570: `ritualCompleteOn`
- 13571: `ritualDoneCountOn`
- 13572: `ritualStreak`
- 13575: `getConnectGoal`
- 13582: `getConnectTags`
- 13583: `saveConnectGoal`
- 13584: `isConnectInvest`
- 13587: `upcomingEvents` — 日をまたぐ予定は最初の1回だけ（継続表示ぶんは重複させない）
- 13599: `moveConnectPlanRef` — （予定側は編集してもuidを変えないので、日付だけ追いかければ結びつきは切れない）
- 13608: `dropConnectPlanRef` — 予定を消したとき、その予定を指している🫂つながる予定の参照も片付ける
- 13617: `resolveConnectPlan` — 保存済みつながり予定の参照 {ds,uid} から実際の予定を解決（削除済みならnull）。旧形式(text)はそのまま
- 13618: `connectPlanLabel`
- 13619: `connectCountOn`
- 13620: `connectCountRange`
- 13622: `allConnectLogs` — これまで記録した全つながり（新しい順）。各要素 {ds, t, label}
- 13628: `mondayOfDS`
- 13630: `connectCountThisWeek` — 今週（月曜起点）のつながり回数
- 13632: `connectWeeklyStreak` — つながり目標を「週◯回」達成した連続週数
- 13641: `weeklyReviewStats` — 週次ふりかえり用：直近7日の心の調子（メンタル）平均・引き金トップ・つながり回数

## 動機づけ面談（MI）ベースの機能（13650行〜）

- 13654: `getMotivation` — ① 動機のものさし（重要度・自信度ルーラー）— 日ごとに記録
- 13655: `setMotivation`
- 13657: `motivationTrend` — 直近days日で記録のある重要度・自信度の推移
- 13679: `getCTJournal`
- 13680: `saveCTJournal`
- 13681: `addCTEntry`

### カード：動機のものさし（重要度・自信度ルーラー）（13682行〜）

- 13683: `motivationRulerCard`

### カード：チェンジトーク・ジャーナル（13741行〜）

- 13742: `changeTalkJournalCard`
- 13789: `recentChangeTalk` — 飲みたくなった時に出す“自分の言葉”を数件返す（最近＋ランダム）

### ④ 心の天秤（両価性の整理：飲み続ける/減らす の 良い点・コスト）（13790行〜）

- 13791: `getDecisBalance`
- 13792: `saveDecisBalance`
- 13793: `decisBalanceCard`

### ⑤ 大切にしたい価値（価値と現状のズレ＝MIの中核）（13827行〜）

- 13829: `getMIValues`
- 13830: `saveMIValues`
- 13831: `valuesCard`

### ⑥ 変化の計画書（Change Plan：準備が整ったら1枚に）（13863行〜）

- 13864: `getChangePlan`
- 13865: `saveChangePlan`
- 13867: `changePlanDeclaration` — 変化の計画書から「わたしの宣言」文を生成（未記入ならnull）
- 13869: `declarationCard` — 「わたしの宣言」カード（今日ヴィジェット用）。宣言があれば表示、なければ書くよう促す
- 13897: `applySoberChangePlan`
- 13909: `restorePrevChangePlan`
- 13914: `changePlanCard`

### カード②：飲まない夜のルーティン（毎晩チェック。飲酒という夜の習慣を別の流れに置き換える）（13961行〜）

- 13962: `nightRitualCard`

### カード③：つながり習慣＋週次ふりかえり（孤独＝外飲みの根っこ、を人とのつながりで満たす）（14015行〜）

- 14017: `connectHabitCard` — opts.onOpen：「週次ふりかえりを開く」を押したときの移り方（モード画面から開くときは画面を閉じてから）／opts.peek：プレビュー中は記録のボタンを押せない
- 14252: `goalNodeDone` — 目標ノードが達成済みか（範囲一日目標は当日のdailyDoneで判定）
- 14258: `goalPeriodAchievedCount` — 例：daily → 今日の目標を全部達成した日数、weekly → 週間目標を全部達成した週数。
- 14267: `goalRewardOf` — 🎁 目標に付けたご褒美（trigger {type:'goal', id}）。目標の設定画面から付け外しする
- 14268: `setGoalReward`
- 14274: `removeGoalRewards`
- 14276: `gtSubtreeIds`
- 14279: `rewardStatus` — 旧データ（trigger無し・daysのみ）は連続日数として扱う。
- 14324: `buildScheduleContext` — スケジュール提案の入力コンテキスト（データ部分）を組み立てる
- 14357: `schedColorCtx` — 🎨 予定の色の意味（設定で名前を付けた色だけ）。AI が提案に色を付けるときに使う（v15.93）
- 14359: `schedNormColors` — 提案の色をそろえる：一覧にない色は外す。前の提案で自分で選んだ色は、同じ名前の予定に引き継ぐ
- 14365: `runAISchedule`
- 14380: `aiScheduleChatSend` — スケジュール提案の対話（要望を反映して提案を更新）

### TODOデータ管理（14397行〜）

- 14398: `getTodo`
- 14401: `setTodo`
- 14408: `toggleExclude`

### TODO並び順管理（14417行〜）

- 14418: `getOrderedTodoItems`
- 14428: `moveTodoItem`

### たまにやること（N日/N週/Nヶ月ごとのカスタムTODO）（14438行〜）

- 14439: `saveCustomTodos`
- 14444: `pastVerFor` — 各要素 {until:'YYYY-MM-DD', snap:{...変更前の全フィールド}}。ds<=until の最も内側(=until最小)を採用。
- 14453: `freezePastVersion` — 本日すでに凍結済みなら何もしない（過去は最初の変更前を保つ）。
- 14461: `customTodoCfgFor`

### ⏸ 定期ルーティンの休止（14484行〜）

- 14487: `ctPauseOn` — 期間で持つので、再開しても休止前の記録や間隔の数え方（開始日からの周期）は変わらない。
- 14488: `ctPausedNow`
- 14490: `applyCustomTodoPauses` — まとめて休止・再開（休止の選択→確定から）。保存とAlexaの予約の送り直しは1回だけ
- 14500: `customTodoDue`
- 14537: `dueCustomTodos`
- 14540: `moveCustomTodoDay` — 内容の上書き（時刻・名前・メモ）は引き継ぐ。完了状態は引き継がない（未実施で移動）。
- 14560: `customTodoOccurrence` — 完了/除外済みの過去回は繰り越さない（最新回のみ対象）。
- 14595: `dismissPastUnchecked` — **この完了で除外した日の一覧を返す**（完了を取り消したときに元へ戻すため）。
- 14611: `restorePastSkipped` — 完了を取り消したとき：その完了でまとめて除外した過去回を元に戻す（自分で「除外」した回は触らない）
- 14623: `ctFromDoneOk` — 曜日指定（毎週◯曜）と毎月◯日は日付そのものに意味があるので、カレンダー固定のまま。
- 14631: `reanchorCustomTodo` — 実施した日を新しい起点にする（reschedules に auto セグメントを積む）。直近12件だけ残す
- 14645: `unanchorCustomTodo` — 実施を取り消したら、その日を起点にしたぶんも取り消す（ひとつ前の起点に戻る）
- 14654: `completeCustomTodo` — 実施を記録する（すべての完了はここを通す）。fromDone の項目はこの日を新しい起点にする
- 14661: `completeCustomTodoCarry` — 繰り越しを実施した記録（今日ぶん）を作る。除外した過去回を skipped に残す
- 14666: `uncheckCustomTodo` — 完了の取り消し（チェック式・時間計測式の共通処理）。まとめて除外した過去回も戻す
- 14677: `customTodoTimeFor` — 曜日別の時間（さらに直で分けられる）があれば優先、なければ基本の timeH/timeM。
- 14709: `customTodoSpan` — tt(customTodoTimeForの戻り値)から [startMin, endMin] を得る。終了未設定は既定12分。
- 14718: `customTodoIntervalLabel`
- 14740: `nextCustomTodoDate`

### TODOタブ（14751行〜）

- 14754: `prevDay` — 日付を1日前に戻す
- 14762: `isTodoDone` — 指定アイテムが指定日に完了しているか
- 14778: `calcStreak` — 指定アイテムの連続達成日数（vdの日まで何日連続か）
- 14789: `renderTodo`

### たまにやること（N日/N週/Nヶ月ごと・曜日/シフト連動）タブ（15103行〜）

- 15104: `renderOccasional`

### アルコールタブ（15252行〜）

- 15254: `tastingDetailBox` — お酒の記録の中身（1日の一覧でも、まとめの一覧でも同じ見た目で出す）

### 🍶 お酒の記録の一覧（日をまたいで全部見返す）（15271行〜）

- 15273: `allTastingNotes` — 記録のある1杯だけを集める。{ds, drink, t}
- 15278: `tastingSearchText`
- 15282: `sortTastingNotes`
- 15290: `renderTastingLogCard`
- 15332: `tastingLogBody` — 一覧の中身だけを描き直す（検索を打つたびに画面全体を作り直さないため）
- 15374: `renderAlcohol`
- 15575: `getSoberTime`
- 15589: `removeDrink`
- 15599: `adjustDrinkWater` — 飲酒項目ごとの水分（1単位=100ml=0.1L）を増減し、飲水量(d.water)にも反映
- 15612: `recordEnd`
- 15613: `clearEnd`

### 追加・編集モーダル（15615行〜）

### 🍶 お酒の記録（テイスティングノート）（15616行〜）

- 15629: `tastingOf`
- 15630: `hasTasting`
- 15632: `roundHalf` — 星の値は0.5刻み（0.5〜5.0の10段階）。範囲外・半端な数はここでそろえる
- 15635: `cleanTasting` — 「お酒との近さ」はノンアル（度数0%）のときだけの項目なので、度数が入っていれば落とす。
- 15644: `starsLabel` — 文字で書くときは「★4.5」。0.5刻みなので星の数だけでは半分を表せないため数で添える
- 15645: `nearLabel`
- 15648: `starPicker` — 同じ値をもう一度押すと消す。onPick を渡さなければ表示だけ（読むだけの場所で使う）
- 15667: `renderAddDrinkModal`
- 15823: `renderEditEndModal`

### ログタブ（15842行〜）

### 分析ハブ（サブタブ：日次・週次／睡眠／トレーニング／総合分析／AI分析）（15843行〜）

- 15845: `dayRoutineStats` — その日のルーティン達成状況（除外を除いた実達成率）
- 15856: `heatColor`
- 15865: `overallDoneOnDay` — その日、除外を除く全ルーティンを達成したか

### ストリーク（連続達成）＋保護（月1回まで未達成を許容）（15871行〜）

- 15875: `computeStreakProtected` — あれば1回だけ許容して継続（保護日は日数に加算しない）。
- 15891: `currentOverallStreak` — 現在の連続達成（今日が未完了でも「まだ失敗ではない」ので昨日から数える）
- 15897: `bestOverallStreak` — 直近days日での最長連続（保護ルール込み・振り返り用）
- 15908: `maybeCelebrateStreak` — マイルストーン到達をお祝い（達成時に一度だけ）

### 達成ハブ（達成・未来投資）（15917行〜）

- 15918: `renderAchieveHub`

### if-thenプランニングハブ（実行意図：つまずく場面の先手を決めておく）（15928行〜）

- 15929: `renderIfThenHub`

### つながりハブ：つながり習慣＋週次ふりかえり（15938行〜）

- 15939: `renderConnectHub`

### 動機づけ面談（MI）ハブ：動機のものさし＋チェンジトーク・ジャーナル（15949行〜）

- 15950: `renderMotivationHub`

### 未来投資パネル（我慢／未来につながる行動を回数・金額で集計）（15966行〜）

- 15967: `renderInvestPanel`
- 16168: `investSpendCard` — 🎁 貯金を使う（ご褒美で使った額を残高から引く）カード。達成サブタブに設置
- 16209: `renderAchievement`

## 📈 履歴（分析タブ）：睡眠とトレーニングを過去にさかのぼって見る（16410行〜）

- 16413: `miniBars` — 小さな棒グラフ。arr=[{ds,v,t}] を古い順に。zero:true で0起点、false なら最小値の少し下を底にする
- 16436: `histPeriodRow` — 期間の切り替え（7日/30日…）
- 16448: `histStatCells` — まとめの数字を横並びに。cells=[[値,ラベル,色],…]
- 16456: `histChips` — 指標の切り替えチップ

### 🛏 睡眠履歴（16467行〜）

- 16469: `sleepHistBars`
- 16477: `renderSleepHistory`

### 🏋️ トレーニング履歴（16519行〜）

- 16521: `trainHistBars`
- 16528: `goToTrainingDay`
- 16529: `renderTrainHistory`
- 16626: `renderAnalysisHub`
- 16659: `modeStatPeriod` — 未来の日は含めない（1日あたり平均が薄まらないようにするため）。
- 16690: `periodRangeTabs` — 期間の切替タブ（1日／1週間／1ヶ月）と ‹ › のナビ。分析カードで共用する。
- 16697: `periodNavRow`
- 16712: `modeSessionListBox` — 期間の端で切れたセッションは（前から）／（先へ）を添えて、途中で切れていることが分かるようにする。
- 16741: `modeCheckBox` — 🩺 記録の点検：重なりが見つかったら知らせる（直し方は点検画面でひとつずつ選ぶ）。無ければ null
- 16758: `renderModeStatCard`
- 16880: `modeDayMetrics`
- 16891: `modeConditionInsights`
- 16915: `renderModeInsightCard`
- 16944: `renderModeDaySection` — 日別セクション：1日1行の24時間帯（いつどのモードだったか）。タップでその日の内訳を展開。
- 16995: `renderSelfLogCard` — 回数・合計/平均の所要時間・心の調子の before→after・直近のメモを表示する。
- 17051: `renderLog`

### 分析タブ（17154行〜）

### 週次レポート（17155行〜）

- 17157: `renderWeekly` — 週の推移（元・週次分析）。日次ログに統合したので、外枠の余白は持たせない。
- 17330: `renderScoreTrend` — 体調スコアの推移（時系列）カード。30日/12週/12ヶ月で平均スコアの変化を表示
- 17427: `anaBlockOf`
- 17429: `anaScoreModel`
- 17443: `anaDayScore`
- 17444: `anaLogAdj`
- 17446: `anaTCrit` — t分布の両側95%点（表を直線で補間）
- 17452: `anaDesc`
- 17460: `anaLevel`
- 17462: `anaCompare` — 2グループの平均の差（a−b）。ばらつきが0でも割れるよう、分散の下限を 0.25（標準偏差0.5点）に置く
- 17469: `anaLevelChip`
- 17473: `anaSigned`
- 17475: `anaVerdictRow` — 比べた結果の1行（「AはBより +0.8点」＋信頼度）
- 17485: `anaGroupRows` — グループごとの平均（棒）と95%の範囲（細い線）。3件未満の行は薄くして「少ない」と出す。
- 17502: `anaGroupCard`
- 17517: `anaPrevDs`
- 17518: `anaHasDay`
- 17519: `anaShiftOf`
- 17520: `anaModeHoursFirst`
- 17547: `anaFactorDef`
- 17549: `anaInv` — 小さな行列の逆行列（ガウス・ジョルダン）。p は十数個まで
- 17561: `anaDayTable` — 日ごとの表（y＝その日の体調、x＝各要因）。days を指定すると直近その日数だけ
- 17574: `anaModel` — リッジ回帰。戻り値 {n, effects:[{k,label,icon,how,unit,beta,se,t,level,eff,effSe,nObs,impact}], re…
- 17628: `anaBestModel`
- 17654: `anaThreshold` — 差がいちばんはっきりする値を探す。たくさんの値を試すぶん偶然の差が出やすいので、t を 1.25 で割って厳しめに判定する。
- 17670: `anaThresholdText`
- 17676: `anaEffectText` — 1行の説明（「1時間多く眠ると +0.8点」）
- 17681: `anaFoods` — 品目が多いほど偶然大きな差が出るので、両側4日以上ある品目だけ・差は日数に応じて小さめに見積もる（×n/(n+6)）。
- 17699: `anaFoodCard`
- 17729: `saveAnaChanges`
- 17730: `addAnaChange`
- 17735: `removeAnaChange`
- 17736: `anaChangeResult`
- 17754: `anaSummaryText` — AI に渡す「アプリで計算した分析結果」（AI には解釈と提案だけを頼み、傾向の読み取りはこちらの計算に揃える）
- 17789: `anaChangesCard`
- 17835: `anaNightModeMins` — 夜の時間帯（ds-1 の 18:00〜ds の 6:00）に重なったモードの分数
- 17840: `anaDayModeMins`
- 17842: `anaModesFrom`
- 17843: `anaWdAt`
- 17844: `anaCraveMax`
- 17875: `anaRecentDays`
- 17877: `anaDrivers` — 手前の原因：結果を「〇〇」にして同じ仕組み（リッジ回帰・信頼度）で調べる
- 17884: `anaChangePoint` — 変わり目：直近180日の〇〇の推移で、前後の平均の差がいちばんはっきりする日を探す（前後14日以上・t を2で割って厳しめに）
- 17915: `anaDriverValText`
- 17923: `anaFit` — 汎用の当てはめ（結果 y を列 X で説明）。列は標準化してリッジ（λ=1）。戻り値は列ごとの係数（元の単位あたり）と標準誤差
- 17940: `anaMediators` — 途中の変化（経路）の候補：その日の気分・飲酒欲求・体調状態（その日の記録のうち、その状態が付いた割合）
- 17956: `anaMediation` — a＝〇〇が途中の変化に与える影響、b＝途中の変化が体調に与える影響（〇〇もそろえる）、間接効果＝a×b（Sobel の標準誤差で信頼度）
- 17980: `anaByBlock` — 効く時間帯：時間帯ごとの体調（補正済み）を結果にして同じ要因で当てはめ、〇〇の効果を比べる
- 17992: `anaWhy` — なぜ？の中身を1回分まとめて計算（行を開いたときだけ・キャッシュ）
- 18001: `anaAskWhyAI` — 🤖 一般的な仕組み（AI）：記録で確かめたことはアプリが出し、AI には「一般に知られている仕組み」だけを書いてもらう
- 18016: `anaWhyBox` — 行を開いたときの「なぜ？」の表示
- 18083: `anaFactorDetail` — 行をタップすると、その要因のグループ別の平均（詳しい内容）が開く。
- 18097: `anaRankingCard`
- 18165: `renderAnalysis`
- 18503: `aiTagChip`
- 18504: `renderAIAnalysisCard`
- 18556: `buildAnalysisContext` — 総合分析の入力コンテキスト（データ部分）を組み立てる（初回分析・対話で共有）
- 18581: `buildModeContext` — AIに渡す「生活モード（時間の使い方）」の要約。1日平均・構成比・目標達成・日別内訳。
- 18605: `runAI`
- 18641: `aiAnalysisChatSend` — 総合分析の対話（データを踏まえた自由な質問応答）

### AIに質問（単体チャット）：アプリ内データを幅広く参照して事実ベースで答える（18655行〜）

- 18665: `qaNorm` — ④ 質問に期間（先月・9月・先週の土曜…）があれば、その期間の1日ごとの記録を詳しく渡す（qaRange）。
- 18668: `qaDsOf`
- 18672: `evRemindOf` — 時刻の無いもの（終日の予定・TODO・目標・時刻なしの定期ルーティン）は今までどおり時刻：remind={t:"HH:MM", note?}
- 18676: `fmtRemindBefore`
- 18678: `remindNorm` — 形をそろえる：relative＝「◯分前」の形（時刻だけの古い印は、予定の開始時刻 startMin との差にする）／そうでなければ時刻の形
- 18687: `remindBox` — o.defT()＝時刻の形で印を付けたときに入れる時刻・o.key＝どの欄か（data-remindkey）
- 18731: `ctRemindStarts` — 1つでもあれば「予定の時間／◯分前」で選べる。全部同じ時刻ならその時刻を返す（違えば null＝日によって変わる）
- 18738: `ctRemindRelative`
- 18739: `ctRemindStart`
- 18741: `remindStored` — 保存する形（メモが空なら note を持たない）。印なしは undefined（項目ごと消える）。relative＝◯分前の形で持つ
- 18743: `evRemindLabel`
- 18745: `qaEvText`
- 18749: `qaRecordDays`
- 18757: `qaRecords`
- 18796: `qaKeywords` — それが無いときだけ、ひらがなのかたまりを助詞で区切って使う
- 18809: `qaSearch`
- 18828: `qaRange` — 質問の期間：今日・昨日・今週・先週・今月・先月・今年・去年・M月・M月D日・M/D・N日前・N週間前・Nヶ月前
- 18852: `qaHitLine`
- 18854: `qaHitsBox` — 根拠の一覧（回答の下）：タップでその日へ。予定はその日の予定、ほかは日記
- 18874: `qaDateLine`
- 18904: `buildQAContext`
- 18930: `aiQAChatSend`
- 18952: `renderAIHub` — ✨は蓄積データからの総括、💬は個別の疑問。順に並べると「まず全体、次に深掘り」で読める。
- 18958: `renderAIQACard`
- 18971: `renderAIChat` — AIチャットUI（分析・スケジュール共用）

## エクスポート・インポート（全データ対応）（18999行〜）

- 19004: `downloadJSON` — iPhone の Safari は、押した直後に URL を消すと保存されないことがあるので、少し待ってから消す
- 19010: `exportData`
- 19014: `exportDataInner`
- 19022: `buildBackupPayload` — バックアップの中身（手動の書き出しと ☁️ConoHa 同期で共通）

## ☁️ ConoHa 同期（v15.69）：第1段階＝自動でサーバに預ける／第2段階＝別の端末（PCなど）で読み込む（19101行〜）

- 19108: `getSyncCfg`
- 19109: `setSyncCfg`
- 19110: `syncReady`
- 19111: `syncDefaultDevice`
- 19113: `syncMarkDirty`

### 双方向の同期（v15.70）：項目ごとの「最後に変えた時刻」を持ち、両方の端末で変えたときは新しいほうを残して混ぜる（19120行〜）

- 19125: `syncUnits` — 時刻は端末ごとに _syncstamps（{ユニット:変えた時刻}）。消したユニットも消した時刻を残す（消したことも新しいほうが勝つ）。
- 19144: `syncElKey` — 一覧の1件を見分ける鍵：uid → t（記録した時刻）→ 中身そのもの（食べたものの名前など）
- 19146: `syncElTime` — 一覧の並び：時刻のあるものは時刻順（翌日のものは後ろ）、ないものは入れた順
- 19151: `syncBuild` — ユニットから中身を組み立て直す（syncUnits の逆）
- 19170: `getSyncStamps`
- 19171: `saveSyncStamps`
- 19174: `syncStampNow` — 前に見たときと比べて、変わった・消えたユニットに今の時刻を付ける（はじめては基準を覚えるだけ）
- 19184: `syncStampSoon`
- 19186: `syncDupSig` — 重複を見分けるしるし：種類・名前と時刻（時刻のない記録は重複を見ない）
- 19193: `syncMerge` — 両方にあって違えば、新しく書き出したほうを残す。返す {p, stamps, fromL(この端末から採った数), fromS(サーバから採った数)}
- 19214: `_hex`
- 19216: `syncDeriveKeys` — 合言葉 → 暗号の鍵（端末の中だけ）とサーバに見せる値。どの端末でも同じ合言葉なら同じ値になる
- 19222: `syncAesKey`
- 19224: `syncStreamBytes`
- 19226: `syncEncode` — 形式："HS1"＋圧縮(1)/なし(0)＋IV(12)＋暗号文
- 19233: `syncDecode`
- 19240: `syncFetch`
- 19245: `syncErrMsg`
- 19247: `syncUpload` — 今のデータを送る。force＝別の端末の新しいデータがあっても、この端末の内容で上書きする（前の版はサーバに残る）
- 19274: `syncMeta`
- 19276: `syncDownload` — サーバのデータ（id があればその版）を取ってきて、中身を返す
- 19284: `syncMergeFromServer`
- 19301: `syncApply` — asChange＝この端末の変更として扱う（過去の版に戻したとき：戻した所に今の時刻を付けて、次に送ると他の端末でも勝つ）
- 19319: `syncPullInteractive`
- 19333: `syncPutArchive` — 年ごとに書き出した記録（アーカイブ）を ConoHa にも預ける（版とは別の、消えない場所。暗号化は同じ）
- 19343: `syncListArchives`
- 19344: `syncGetArchive`
- 19350: `syncViewRemote` — ConoHa の過去の版・年ごとの記録を「見るだけ」で開く
- 19356: `syncMergeArchiveInteractive`
- 19364: `fmtSyncTime`
- 19366: `syncAutoTick` — 毎分：変更があってから2分たったら送る（失敗が続くときは5分あける）
- 19375: `syncCheckRemote` — 開いたとき・画面に戻ったとき：サーバの方が新しければ読み込む（この端末に送っていない変更があれば聞く）
- 19391: `syncPeriodicCheck`

## 📨 Claude からの提案（限定書き込み・v15.78）：Muse が propose.php に置いた暗号化され…（19408行〜）

- 19416: `propUrl`
- 19417: `propFetch`
- 19421: `propLoad`
- 19422: `propSave`
- 19423: `getPropCache`
- 19424: `getPropDone`
- 19425: `markPropDone`
- 19427: `propPeriodKeyOk` — 期間キーがアプリの形か（pkParse で読めて、中身も正しい）
- 19438: `_propStr`
- 19439: `_propInt`
- 19441: `propCheckOp` — 1つの op を確かめて、受け付ける項目だけにした形を返す（だめなら {err}）。dup＝もうあるので反映しない
- 19491: `propShopDup` — 買物リストに同じ文面の、まだ買っていない項目があるか
- 19493: `propValidate` — 提案全体を確かめる → {ok, ops:[{op,dup}], reason, err}
- 19503: `propRefresh` — サーバの保留中の一覧を見て、新しい提案を取ってくる（同期のついで）
- 19527: `propItems` — 表示用：今のデータで確かめ直した提案の一覧（反映待ち）と、読めない・形が違うもの
- 19532: `propPickedColor` — 🎨 提案の予定に自分で選んだ色（提案ID→操作の番号→色。端末の中だけ・決めたら消す）（v15.94）
- 19533: `propDecide`
- 19572: `propDeleteBad`
- 19579: `propOpText` — 提案の1つの操作を読みやすく
- 19589: `proposalsCard` — ホームの「📨 Claude からの提案」カード（反映待ちがあるときだけ）
- 19619: `renderSyncPanel` — ⚙設定のカード
- 19738: `importData`
- 19761: `backupSummary`
- 19774: `applyBackupPayload` — バックアップの中身を今のデータに反映する（手動の読込と ☁️ConoHa から読み込むで共通。今のデータは上書き）

### バックアップの閲覧（読み取り専用・現在のデータは上書きしない）（19853行〜）

- 19855: `viewBackupFile`
- 19865: `viewBackupPayload` — バックアップの中身を「見るだけ」で開く（今のデータは保存も上書きもしない）。ファイルからと ☁️ConoHa から（過去の版・年ごとの記録）で共通
- 19903: `exitBackupView`
- 19912: `renderAddNapModal`
- 19961: `renderAddAwakeModal`
- 20003: `recentMedNames` — 過去に記録した薬名（よく使う候補）
- 20010: `renderAddMedModal`
- 20060: `renderTemptationModal` — 🚪 外に飲みに行きたくなったら押す「踏みとどまりボタン」
- 20194: `renderAddEjacModal`
- 20256: `renderEditSessionModal`
- 20305: `renderCustomTodoModal`
- 20588: `renderEditCheckTimeModal`

### 🕒 モードの時間を直すモーダル（20621行〜）

### 🕒 モードの時間を挿入するモーダル（20624行〜）

- 20626: `openModeInsert` — 記録し忘れた時間を後から埋めたり、長いモードの途中に別のモードを差し込む。
- 20639: `renderModeCheckModal` — 🩺 モードの記録の点検：見つかった問題をひとつずつ、どう直すか選ぶ
- 20710: `renderModeInsertModal`
- 20798: `openModeTimeEdit`
- 20807: `renderModeTimeModal`
- 20937: `renderEditTimerModal`

## 起動（20988行〜）

- 21075: `updateNowLine` — 現在時刻ラインだけを再描画なしで自動更新（30秒ごと）
