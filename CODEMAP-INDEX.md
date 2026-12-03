# CODEMAP-INDEX — health.html の関数・区切りの一覧（自動生成）

> **手で直さない。** `node tools/codemap-index.js` で作り直す（v15.115 時点・トップレベルの関数 1215 個）。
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
- 215: `deleteArchivedYear` — ② 保存できたのを確かめてから消す
- 225: `isArchiveFile` — 書き出したファイル（kind:"archive"）を読み込む：その年の分を今のデータに足す。同じ日・同じ時間がすでにあれば今のデータを残す
- 226: `mergeArchive`
- 243: `renderStorageAlertModal`

### AIプロキシ設定（★キー変更はここ1箇所。公開配信のためキーは露出前提。（313行〜）

- 317: `aiHeaders`

### 取り消し（Undo）機構（319行〜）

- 371: `UNDO_FIELDS` — 戻す（元に戻す／最近の保存）で復元する state フィールド。
- 377: `snapshotData`
- 382: `persistAll`
- 389: `saveGoals`

### 🕘 保存の履歴（直前10件・設定画面から1つずつ戻せる）（390行〜）

- 397: `getSaveHist`
- 399: `recordSave` — key が同じ保存が短時間に続いたときは1件にまとめる（連打・微修正で履歴が埋まらないように）
- 416: `touchSnapBaseline`
- 427: `restoreSave` — 押すたびに1つずつさかのぼれる。
- 444: `dailySaveLabel`
- 449: `todoSaveLabel`
- 454: `pushUndo`
- 458: `doUndo`
- 471: `showUndoBar`
- 483: `hideUndoBar`
- 532: `getTodoItems` — 既定の項目（TODO_ITEMS）は「まだ一度も保存していないとき」だけ使う。自分の一覧が常に優先で、全部消しても初期の項目は戻さない
- 535: `saveTodoItems`
- 549: `cloneRoutines`
- 552: `migrateRoutines` — 既存の割り当ては変更せず、他グループに未割り当ての項目だけを新グループへ入れる。
- 564: `migrateRoutineModes` — 未設定の項目は、その項目が属するまとめの既定モードから引き継ぐ（従来の表示と同じになる）。
- 577: `saveRoutines`
- 579: `migrateToothbrush` — 既存ユーザーに「朝歯磨き（着替えの後）」「夜歯磨き（日記の後）」を一度だけ補完する移行。

### シフトパターン（勤務の週間繰り返し）（602行〜）

- 615: `saveShiftColors`
- 617: `getEjacColor` — 射精記録の表示色（変更可能）
- 618: `setEjacColor`
- 620: `getSleepColor` — 睡眠・飲酒の実績表示色（変更可能）
- 621: `setSleepColor`
- 622: `getAlcColor`
- 623: `setAlcColor`
- 625: `mondayStr` — 直近の月曜日(YYYY-MM-DD)
- 630: `defaultShiftPattern` — 既定パターン：2週交代（1週目=平日1直、2週目=平日2直、土日休み）
- 641: `saveShiftPattern`
- 645: `setShiftPatternConfirm` — （OK＝この日の変更を残す／キャンセル＝新しいパターンに合わせる＝その日の変更（時間を含む）を外す。名前・場所・メモは残す）
- 662: `getRecordStart` — （その日に直接入れた予定・実績・記録はそのまま）。state.recordStart="YYYY-MM-DD"｜null（_recordstart）
- 663: `setRecordStart`
- 664: `beforeRecordStart`
- 665: `getPatternShift`
- 680: `getPlanShiftKey` — planShift は "s1"/"s2"/"off" または カスタム時刻オブジェクト {startH,startM,endH,endM}
- 688: `basePlanShiftKey` — カスタム時刻を無視した「本来のシフト種別」（保存済みkey→plain上書き→パターンの順）
- 695: `getPlanShiftBlock` — 予定(左)に描くシフトブロック（キー or カスタム時刻に対応）。休み/なしは null
- 712: `shiftBlockSpan` — 勤務の絶対時間（その日の0時からの分）。「終了は翌日」か、終了が開始以前なら翌日まで（v15.89）
- 714: `currentShiftKey` — 週カレンダー等の表示用（＝予定シフト）
- 716: `setDayShift` — その日の予定シフトを上書き。key=null でパターンに戻す（※実績のworkStartには触れない）
- 723: `changeDayShift` — （OK＝時間はそのままでシフトの種類だけ変える／キャンセル＝新しいシフトの決まった時間。休みにするときは聞かずに時間を外す）

### パターン予定（睡眠など・毎週の計画ブロック。予定＝左列に表示）（733行〜）

- 734: `defaultPlanPatterns`
- 737: `savePlanPatterns`
- 783: `fe`

## ユーティリティ（787行〜）

- 789: `todayStr`
- 793: `scoreColor`
- 795: `textOn` — 背景色に対して読みやすい文字色（明るい背景→濃色 / 暗い背景→白）を返す
- 797: `mixHex` — 2色を重み t（=aの割合 0〜1）で混ぜて #rrggbb を返す
- 805: `outlineDarkText`
- 838: `tintSurfaces`
- 853: `scoreLabel`
- 855: `pressureLevel`
- 862: `wEmoji`
- 868: `wLabel`
- 902: `fetchWeatherAPI` — Open-Meteo 天気取得
- 924: `genForecast`

## アルコール計算（927行〜）

- 929: `pureAlcohol`
- 930: `resolveDT`
- 932: `calcBAC`
- 960: `bacWeightKg` — ユーザーの体重・性別を用いたBAC（未設定は 60kg・男性）
- 961: `bacSexV`
- 962: `userBAC`
- 963: `saveBacProfile`
- 964: `bacLevel`

## 状態管理（973行〜）

- 1059: `loadStorage`
- 1237: `migrateOldSchedule` — 旧「予定」タブ（v8.3）のデータを新モデルへ移行

### 保存の共通ヘルパー（失敗を検知してユーザーに通知）（1268行〜）

- 1273: `safeSet`
- 1297: `flushStorage`
- 1303: `saveStorage`
- 1311: `getDaily`
- 1314: `setDaily`
- 1321: `getLog`
- 1324: `setLog`

## HTML生成ヘルパー（1336行〜）

- 1338: `h`
- 1359: `div`
- 1360: `btn`
- 1361: `span`
- 1362: `txt`
- 1364: `clockField` — 時刻入力（時計タイプ <input type=time>）。h:m を表示し、変更時 onSet(H,M) を呼ぶ。
- 1373: `workEndAbsH` — 実際の勤務の退勤（その日の0時からの時間・h）。「退勤は翌日」か、退勤が出勤以前なら翌日（＋24h）（v15.91）
- 1374: `workTimeField`

## BACグラフ（Canvas）（1383行〜）

- 1386: `bacGraphCard` — 📊 血中アルコール推移のカード（アルコールタブと🍶飲みモードで共通）。opts.noCfg＝体重・性別の設定を出さない
- 1479: `renderBACChart`

## 画面描画（1643行〜）

- 1649: `innerScrollViewKey` — 箱は「content からの位置（子の番号の並び）」で見分ける。別の画面に移ったときは戻さない（一番上から）
- 1650: `keepInnerScroll`
- 1667: `followActiveDay` — 自分で別の日を開いているときは動かさない
- 1674: `render`
- 1830: `updateHeaderDynamic`

### ヘッダー（1866行〜）

- 1868: `headerModeStrip` — ヘッダーの「今のモード」帯（日付の上に常時表示）。タップでそのモードの画面、🔀で切替画面。
- 1903: `renderHeader`
- 2015: `prevDate`
- 2022: `nextDate`

### ウィジェットの表示項目（ユーザーが表示/非表示を選べる）（2030行〜）

- 2056: `getWidgetSections`
- 2057: `wSecOn`
- 2058: `saveWidgetSections`
- 2060: `widgetOrder` — 表示順（保存済みの順＋未登録の新項目は末尾）
- 2067: `saveWidgetOrder`
- 2068: `moveWidgetSection`
- 2069: `widgetSectionLabel`

## 就寝リズム（就寝ドリフト対策）（2071行〜）

- 2074: `getSleepGoal`
- 2075: `saveSleepGoal`
- 2076: `sleepTol`
- 2077: `cdLeadMin`
- 2078: `windLeadCommon`
- 2080: `windLeadForShift` — v15.107：直ごとの寝支度リード（sleepGoal.windLeadByShift={s1,s2,off,off2}・無い直は共通）
- 2081: `windLeadMin`
- 2083: `sleepGoalByShift` — 睡眠目標が直別か（byShift または 連動先の睡眠パターンがbyShift）
- 2085: `bedTimeForShiftKey` — 各直の就寝時刻 {H,M}（連動パターン→byShift設定→共通の順）
- 2090: `bedTimeCommon`
- 2092: `syncWindPattern` — 寝支度パターンの時刻を「就寝目標−リード」へ自動同期（直別なら各直で）
- 2106: `sleepNightDay` — 就寝の「夜」を所有する日：午前中（0〜11時）はまだ前夜の続きなので前日を指す
- 2107: `windTargetNightMin`
- 2108: `windCountdownMin`
- 2109: `toNightMin`
- 2110: `bedFloatToNightMin`
- 2111: `fmtHM`
- 2113: `sleepTargetForDate` — その日の就寝/起床目標（直別が有効ならその日のシフトで、無ければ共通）
- 2119: `bedTargetNightMin`
- 2121: `recentBedNights` — 直近days夜の実就寝（夜基準分＋その夜の目標とのズレdev）。昨夜(=昨日のbedTime)から過去へ
- 2123: `bedDrift` — ドリフト（目標より遅い方向のズレdevが増えている＝diffが正）
- 2129: `bedStreak` — 目標±許容内に寝た連続夜数（その夜の目標で判定）
- 2131: `bedCountdownMin` — 今夜の就寝までの分（負=超過）。今日のシフトの目標で
- 2132: `windDownAt`
- 2136: `startWindDown` — 新しく記録したときだけ true を返す。
- 2145: `saveWindDownTime` — 0〜11時の指定は「その夜の翌日」＝日付をまたいだ深夜として扱う。
- 2157: `openWindEdit` — 🛏 寝支度の時刻を編集するUIを開く（いまの記録値を初期値にする）
- 2161: `goToSleepSettings`
- 2163: `sleepRhythmSettingsCard` — 就寝リズムの設定カード（設定画面に配置）。目標の入力フォーム
- 2246: `sleepRhythmCard` — 就寝リズムカード（full=生活記録：推移まで／compact=ウィジェット）※設定は設定画面
- 2372: `backupDaysAgo` — 最終バックアップからの経過日数（未実施は null）

## 🌙 睡眠前モード（寝支度を始めると全画面で起動する専用画面）（2379行〜）

- 2384: `routineGroupItems` — 指定グループ（例 "night" / "morning"）に割り当てたルーティン項目を、ルーティンと同じ並び順で返す
- 2391: `itemModes` — 表示するモードは複数選べる（modes:[…]）。mode は先頭のモード（旧版との互換のため一緒に持つ）
- 2392: `setItemModes`
- 2393: `routineItemsForMode`
- 2399: `routineModeSections` — 未所属の項目は最後に「その他」としてまとめる。 -> [{key,title,color,items}]
- 2412: `windDownChecklistItems`
- 2414: `toggleTodoQuick` — 汎用の「完了/未完了」トグル（チェック式・タイマー式の両対応。睡眠前モード用の簡易版）
- 2432: `sleepModeTick` — 時計を1分ごとに更新（睡眠前モード起動中のみ）
- 2437: `exitSleepMode`
- 2439: `sleepModeEntryCard` — 睡眠前モードの入口カード（寝支度中〜就寝記録まで表示）
- 2452: `renderSleepMode`

## 🧭 セルフモード（気分・状態の切り替え支援）— 睡眠前モードの汎用版（2586行〜）

## 🕒 ライフモード（常に1つの生活モードに属し、時間を記録する）（2599行〜）

- 2630: `isCareMode` — ケアモード（時間は計測するが「いつもの生活」ではないモード）かどうか
- 2631: `getLifeModes`
- 2637: `migrateModeOrder`
- 2649: `migrateSeikatsuMode`
- 2677: `saveLifeModes`
- 2678: `lifeModeDef`
- 2680: `migrateLifeModes` — 既存の保存済みモード一覧に、新しい既定モード（朝/飲み/睡眠前など）を不足分だけ補完
- 2682: `getModeLog`
- 2686: `saveModeLog`
- 2687: `currentModeSession`
- 2688: `currentLifeModeKey`
- 2691: `dayCutoffH` — 就寝を記録し忘れた場合の安全弁として、フォールバック時刻（既定12:00＝正午）以降は当日にする。
- 2694: `activeDay` — 起床を記録しないままでも、dayCutoffH（既定12時）を過ぎたら当日にする
- 2701: `nightDayOf` — その時刻の「夜」の日（就寝・中途覚醒を持つ日）と「朝」の日（起床を持つ日）。正午より前は前の晩の続き
- 2702: `wakeDayOf`

### 🔊 Alexa連携（2703行〜）

### 名前付きトリガー（2713行〜）

- 2715: `getAlexaTriggers` — 「照明を落とす」のように名前を付けて1つ作っておき、モード・予定・就寝目標などから選ぶ。
- 2716: `getAlexaModes`
- 2717: `getAlexaSleep`
- 2718: `alexaTrigger`
- 2719: `alexaTriggerReady`
- 2720: `newAlexaTriggerId`
- 2721: `addAlexaTrigger`
- 2722: `setAlexaTrigger`
- 2723: `removeAlexaTrigger`
- 2729: `saveAlexa`
- 2734: `migrateAlexaHooks` — 旧い形（モードごとにURLを直接持っていた）を、名前付きトリガーへ移す
- 2750: `alexaRelayUrl`
- 2751: `alexaUsingRelay`
- 2753: `alexaCall` — 叩く。done({ok,msg,body,status,blind}) で結果を返す（そのまま叩くときは blind=true＝結果が分からない）
- 2776: `alexaFireMode` — モードに入ったとき。起動直後の自動復帰では鳴らさない（開くたびに鳴ってしまうため）
- 2786: `switchLifeMode`
- 2795: `noteWakeOnLeaveSleep` — 夜中に🏠生活などへ一時的に移っただけ（トイレ等）では起床にしない（そのあと睡眠へ戻ることがあるため）
- 2805: `recordSleepAwakening` — 夜中に目が覚めて落ち込み・さみしいモードを使った時間は、眠れていない時間だから。
- 2864: `awakeDayOf` — 中途覚醒は「その夜の日」（就寝と同じ日）に持つ（v15.34。以前は目が覚めた朝の日）
- 2867: `noteAwakeOnCareEnter` — 手で先に押してあればそちらを使う。睡眠へ戻ると上で締め、朝などへ出たら起床なので消す。
- 2881: `getModeGoals` — モード別の「1日の目標時間（分）」。0/未設定なら目標なし
- 2882: `saveModeGoals`
- 2885: `modeGoalOf` — 古い形（数値ひとつ＝これ以上）もそのまま読めるようにしておく。
- 2891: `modeGoalMin`
- 2892: `modeGoalMax`
- 2893: `setModeGoal`
- 2900: `modeGoalStatus` — 目標に対していまどうか。以上／以下のどちらを外しているかまで返す
- 2906: `modeGoalLabel`
- 2912: `nonCareModes` — 既定モードにできるのは「いつもの生活」側のモードだけ（ケアは除く）
- 2913: `getDefaultMode`
- 2917: `modeUsesTags`
- 2918: `getModeTags`
- 2923: `saveModeTags`
- 2924: `currentModeTag`
- 2927: `setCurrentModeTag` — そこまでの時間を前のタグのまま残すため、セッションをその場で区切って新しく始める。
- 2935: `modeTagTotalsForDay`
- 2941: `modeTagTotalsForRange`
- 2942: `setDefaultMode`
- 2943: `ensureActiveMode`
- 2945: `gohomeComplete` — 帰宅ルーティン（gohomeグループ）が全て完了しているか。項目が無ければ完了扱い
- 2946: `endLifeMode`

### 🕒 モードの時間を直す（2947行〜）

- 2954: `modeSessionBounds` — その境目を動かせる範囲と、一緒に動く隣のセッションを返す
- 2972: `setModeSessionTime` — 実際に動かす。範囲外なら理由を返して何も変えない

### 🛏 寝支度スタート ↔ 🌙睡眠前モードの開始 を同じ時刻に保つ（2980行〜）

- 2985: `nightDayOfTs` — その時刻が「どの夜のもの」か。正午より前は前日の夜（深夜＝その夜の続き）
- 2987: `sleepprepSessionForNight` — その夜の睡眠前モードのセッション（いちばん新しいもの）
- 2993: `syncWindDownFromMode` — モードの開始を直した → 寝支度スタートも同じ時刻にする
- 3003: `syncModeFromWindDown` — 前後のモードとぶつかって動かせなかったときは、その理由を返す（記録自体は残す）
- 3020: `insertModeSession` — 終わりが「いま」に届くときは、その挿入が進行中のモードになる。
- 3054: `mergeAdjacentModes` — 隣が同じモードになったらつなげ、1秒未満の切れ端は捨てる（無駄な切り替えを残さない）
- 3071: `deleteModeSession` — 消したのが進行中なら、前のモードが進行中に戻る。

### 🕒 モードの記録の点検（3084行〜）

- 3093: `modeFixDefault`
- 3095: `modeOverDays` — 1日の合計が24時間を超えている日
- 3104: `modeLogProblems`
- 3130: `applyModeLogFixes` — 選んだ直し方を当てる。choices={問題id:選択肢}（省略は既定）。返り値＝直した件数
- 3166: `zeroModeSessions` — 1分未満で終わっている記録（一覧で「0分」に見えるもの）をまとめて消す
- 3167: `cleanupZeroModes`
- 3186: `resolveModeTime` — 0時をまたぐモード（睡眠など）でも「前日にする」のような操作が要らない。
- 3199: `nextModeAfter` — このモードを終えたら次に入るモード（ボタンに行き先を出すために使う）
- 3209: `nextModeLabel`
- 3211: `prevNonCareSession` — 進行中セッションより前にいた「ケアでない」モード（ケアを終えたら元いた生活へ戻すために使う）
- 3217: `finishLifeMode` — モードを終了する。次モードが決まっていればそこへ自動で切り替える（決まっていなければ既定モードへ戻る）
- 3231: `isPeek` — 時間は記録されず、モードを終える/切り替える操作はプレビュー中は出さない。
- 3232: `closePeek`
- 3238: `peekDisabled`
- 3248: `careQuickRow` — ケアを終えると直前のモードへ自動で戻るので、押しても居場所は失われない。
- 3267: `peekBanner`
- 3281: `openLifeMode`

### 自動切替（勤務シフト起点。手動切替は次の境界まで優先）（3298行〜）

- 3299: `autoModeKey`
- 3306: `saveAutoState`
- 3308: `autoModeTick` — 実行：勤務境界をまたいだら自動でモードを切替。true を返したら再描画が必要

## 🔔 セルフスイッチ・ナッジ（今の状態に合わせて切り替えを提案）（3328行〜）

- 3331: `getWakeGoal`
- 3332: `saveWakeGoal`
- 3333: `wakeGoalMinsFor`
- 3334: `moodCheckMin`

### 🔔 通知（切り替え提案）の項目と設定（3335行〜）

- 3359: `nudgeDef`
- 3361: `fmtMinLabel` — 分 → 「90分」「3時間」「1時間30分」
- 3362: `getNudgeRules`
- 3367: `nudgeOn`
- 3369: `nudgeNum` — その項目の時間設定（分）。未設定なら既定値
- 3374: `setNudgeNum`
- 3381: `setNudgeOn`
- 3383: `sleepNudgeLead` — 就寝の提案を出し始める「目標の何分前から」。未設定なら就寝リズムのカウントダウンに合わせる
- 3385: `quietHours` — 端末通知を鳴らさない時間帯（バナーは出る）。from==to なら無効
- 3386: `inQuietHours`
- 3391: `notifyRepeatMin`
- 3392: `nudgeCfgPayload`
- 3393: `applyNudgeCfg`
- 3394: `saveNudgeCfg`
- 3396: `canNotify` — 端末通知（ローカル通知）。サーバなしのためアプリ起動中/バックグラウンド中のみベストエフォート
- 3397: `requestNotify`
- 3401: `fireNudgeNotification`
- 3410: `nudgeNotifyTick` — 「通知を出さない時間帯」の間は鳴らさない（アプリ内のバナーは今までどおり出る）
- 3422: `getNudgeState` — 当日・トリガー別の snooze/dismiss/answered 状態
- 3423: `saveNudges`
- 3424: `nudgeR`
- 3425: `nudgeActive`
- 3426: `snoozeNudge`
- 3427: `dismissNudge`
- 3430: `mealKeyFromTitle`
- 3436: `mealRoutineDone`
- 3438: `scheduledMealsForDay` — その日の予定から食事の予定時刻を集める（同じ食事は最も早い予定を採用）。{key,startMin,label}[]
- 3446: `currentMealDue` — 予定時刻を過ぎて未記録の食事があれば返す（予定時刻〜+2時間の間だけ提案）
- 3453: `evalNudges` — 全ルールを評価して最優先の1件を返す（なければ null）
- 3480: `afterMoodRecorded` — （絵文字5択だった頃と同じしきい値。1〜10 のうち 4以下＝落ち込み、10＝たかぶり）
- 3486: `nudgeBanner`
- 3517: `modeTotalsForDay`
- 3519: `modeTotalsForRange` — 複数日のモード別時間を合算（キー→ミリ秒）
- 3523: `modeSessionsForRange` — 合計は modeTotalsForRange と一致する。
- 3538: `modeSegmentsForDay` — その日(0〜24時)を、選択していたモードで切り出したセグメント。予定タブの色帯と日別集計で共用。
- 3549: `routineItemSec` — ルーティン項目の当日の計測秒（タイマー式：セッション/開始終了の合計。実行中は現在まで加算）
- 3552: `openRoutineTimeEdit` — モード画面からルーティンの記録時刻を直す（タスクタブと同じ画面を開く。vd はモード画面の日＝state.rtEditVd）
- 3563: `rtTimeChip` — 「7:30 ✏️」のような小さい時刻ボタン（押すと時刻を直す画面）
- 3565: `routineItemRow`
- 3633: `lifeTick`
- 3635: `renderModeSwitcher` — フルスクリーン：モード切替画面（生活モード＋ケアモード＋編集）
- 3682: `renderModeEditor`
- 3737: `notifyNumField` — ①全体のON/OFF ②端末通知 ③通知を出さない時間帯・再通知の間隔 ④項目ごとのON/OFFと時刻・分
- 3745: `nudgeRuleCard` — 1項目ぶんのカード（ON/OFF＋その項目の時間設定）
- 3798: `renderNotifyPanel`
- 3806: `renderNudgeConfig`
- 3862: `addWaterGlass` — 💧 水を1杯（0.2L）足す。モード画面のボタンはどれもこれを使う
- 3863: `addWaterL`
- 3865: `appendModeWater` — 💧 飲水量（v15.110）：どのモード画面にも同じ行を出す（保存先は日記の飲水量 daily.water と同じ）
- 3879: `openAddDrink` — 🍺 飲み物の追加画面を開く（アルコールタブと同じ）。nextDay＝翌日扱いで記録する（深夜0時すぎの基準日ずれ）
- 3884: `openFoodFor` — ・品目名の一覧（foods）に無くても、食事ごとの記録（foodLog）にある品目は選んだ状態にする
- 3891: `openFoodRecord`
- 3893: `foodMerge3` — 自分の変更（開いた時点 base → 画面の draft・sel）を、いまの記録 cur に重ねる。返す {log, foods}
- 3907: `foodRebase` — 記録画面を開いている間に同期などで記録が変わったら、画面の中身を最新に合わせ直す（自分の変更は残す）

### 🧘 瞑想タイマー（🛋休息モード）（3915行〜）

- 3923: `timerVibrate`
- 3924: `medChime`
- 3931: `medStart`
- 3939: `medStop`
- 3940: `medFinish`
- 3946: `medEnsureTick`
- 3955: `drinkRecordList` — 🍺 その日に飲んだものの一覧（種類・量・度数・時刻＋飲み終わり／削除）。🍶飲みモードと🍻外飲モードで同じものを使う。無ければ null
- 3972: `meditationTimerCard`
- 3993: `lifeActionBtn`
- 3995: `lifeRoutineChecklist` — 指定した項目リストを1枚のチェックリストカードとして描画（見出し・達成数・合計時間つき）
- 4010: `ctShowModes` — v15.108：「表示するモード」（ct.showModes）を選んだものは、そのモードに出す（選んでいなければ既定モード）
- 4011: `ctInMode`
- 4012: `customTodosForMode`
- 4033: `modeCustomTodoRow` — 定期ルーティンの1行（チェック式＝✓トグル／時間計測式＝▶開始・⏹停止）。予定タブにあったものと同じ操作。
- 4093: `appendModeRoutines` — そのモードに割り当てられたルーティンを、まとめごとのカードにして inner に追加する
- 4107: `appendModeCustomTodos` — 🔁 定期ルーティン（このモードに割り当てた分）をカードにして追加
- 4118: `modeTagPicker` — 🏷 モードのタグを選ぶカード（交流モードなど）。その場で追加・改名・削除もできる。
- 4156: `renderLifeScreen` — 背景のグラデーションは上が半透明なので、下に #0b1120 を敷いて後ろのアプリ画面が透けないようにする
- 4304: `getSelfChecksCfg`
- 4309: `saveSelfChecksCfg`
- 4311: `selfChecklistCard` — モードのチェックリスト（表示＋その場編集）。チェック状態は state.selfChecks に添字で保持（モード起動ごとにリセット）
- 4348: `getSelfModeLog`
- 4349: `saveSelfModeLog`
- 4351: `enterSelfMode` — resume=true（既に進行中のモードを開き直した）のときは、経過時間・チェック・待ちタイマー・メモ・気分を引き継ぐ
- 4364: `selfModeStartAt` — 開き直しやアプリ再起動でもリセットされないようモードセッションの開始時刻を使う。
- 4370: `exitSelfMode` — opts.keepMode＝モードの時間は終わらせない（このあと自分で次のモードを選ぶとき。選んだ時点で朝の時間が終わる）
- 4397: `leaveSelfScreen` — ヘッダーの現在モードバーからいつでも戻ってこられる。
- 4401: `selfModeTick`
- 4405: `breathingGuide`
- 4416: `selfCondHour` — 記録先は基準日(activeDay)の「現在の時刻」。
- 4420: `selfCondDay` — 「前日の同じ時刻」（＝24時間前）に入ってしまうため、ここでは必ず実際の日付を使う。

### 💓 脈拍（任意）：数字を入れるか、15秒のタイマーで測る（4421行〜）

- 4426: `pulsePhaseAt`
- 4427: `pulseStart`
- 4428: `pulseStop`
- 4429: `pulseEnsureTick`
- 4441: `pulseValid`
- 4443: `pulseField` — cur＝いまの値（回/分 or null）、onSet(v)＝値を入れる、key＝どの入力欄か、pal＝色
- 4496: `selfCondRecorded` — その時間に体調の記録があるか（体調記録タブで入れた分も含む）
- 4502: `selfCondBuf` — 入力中の下書き（日付＋時刻が変わったら既存の記録から作り直す）
- 4517: `appendModeCondition` — どのモード画面でも同じ体調記録カードを出す。その時間に記録があれば1行の記録済み表示にする。
- 4523: `selfCondDoneRow` — 記録済みの時間は入力欄を出さず、1行の記録済み表示（✏️で修正できる）
- 4543: `selfConditionCard`
- 4617: `selfActionBtn`
- 4619: `ejacRows` — 💧 射精の記録：一覧の取得と、記録/編集モーダルの起動・削除。生活記録とエロモードで共用。
- 4625: `openEjacModal` — 0時を過ぎていると今の時刻は基準日の「翌日」にあたるので ON にして渡す（飲み物の追加と同じ扱い）。
- 4634: `deleteEjac`
- 4643: `ejacSectionForMode` — 🔥エロモード内の「射精の記録」セクション（記録画面を開く／一覧／編集・削除）
- 4671: `renderSelfMode`
- 4840: `bigExitBtn` — opts.pick＝記録して終えたら、決まったモードへは移らず「モードを選ぶ」画面を開く（☀️朝モード）

### ウィジェット（今日の予定＋ルーティンをまとめて素早く確認・チェック）（4847行〜）

### 🌙 前日から続いている計測（v15.109）（4849行〜）

- 4852: `todoTimerOpen` — その日の分をまだ始めていない（除外もしていない）ときだけ、前日の「計測中」を引き継いで見せる。
- 4853: `todoTimerDay`
- 4861: `todoOpenStart`
- 4862: `stopTodoTimerOn`
- 4865: `ctTimerDay`
- 4873: `ctTimerRec` — 表示用の記録（前日から続いていれば前日の記録の写し＋_carryFrom）

### ⏱ 計測中のルーティン・定期ルーティン（v15.108）（4874行〜）

- 4876: `runningTimers` — 今日と前2日のうち、計測中のもの（ルーティンのタイマー式・定期ルーティンの時間計測式）。日をまたいで続いているものも拾う
- 4886: `stopRunningTimer`
- 4890: `runningTimersCard`
- 4906: `renderWidgetView`
- 5292: `exitWidget`

### 今日タブ（5294行〜）

- 5295: `renderToday`

### 🌙 中途覚醒を睡眠と同じ「時刻の欄＋今」で記録する（5307行〜）

- 5311: `newAwakeUid` — 同じ日の中で重ならない uid（同じミリ秒に自動と手入力が重なっても取り違えないように）
- 5312: `openAwake`
- 5313: `awakeSpanMins`
- 5314: `setAwakeStart`
- 5320: `setAwakeEnd`
- 5329: `awakeRange` — 夜の通し分（その朝の前日 0:00 起点。12時より前は朝の側）。中途覚醒の重なりを調べるのに使う
- 5330: `awakeFromRange`
- 5335: `mergeAwakeInto` — まとめた記録は先にあった方の uid を引き継ぎ、ケアから入った印（modeLabel）はどれかに付いていれば残す。

### 💤 昼寝も中途覚醒と同じ「時刻の欄＋今」（v15.105）：寝た時刻だけ入れると「記録中」（open:true・mins:0）、起きた時…（5346行〜）

- 5347: `openNap`
- 5348: `setNapStart`
- 5353: `setNapEnd`
- 5359: `cancelOpenNap`
- 5360: `cancelOpenAwake`
- 5361: `awakeTimeRow`
- 5382: `buildSleepSections` — 睡眠関係のセクション（睡眠・就寝リズム・中途覚醒・昼寝）。生活記録から【睡眠】サブタブへ分離

### 🛏 夜ごとの睡眠（分析→睡眠の履歴で使う）（5532行〜）

- 5537: `sleepLogNight`
- 5559: `sleepLogNights` — 直近n夜（今夜から過去へ）。今夜はまだ就寝前のことがあるので、記録があるときだけ含める
- 5565: `sleepLogSummary` — 平均などのまとめ（記録のある夜だけで計算）
- 5579: `sleepLogBand` — 1夜ぶんの帯（18:00〜翌12:00）。就寝→起床を塗り、中途覚醒は抜き、寝支度と就寝目標の印を出す
- 5605: `sleepNightJumpDS` — 行をタップしたときの行き先もその朝に合わせる。まだ朝が来ていない夜（今夜）は就寝日のまま。
- 5607: `sleepNightRow` — 夜ごとの1行（分析→睡眠の履歴）
- 5643: `sleepLogLegend`
- 5647: `goToSleepHistory`
- 5648: `renderSleepPanel`
- 5664: `renderDailyPanel`
- 5870: `renderSummaryCard`

### 目標タブ（5900行〜）

- 5902: `getGoalKey`
- 5921: `goalPeriodLabel`
- 5940: `saveGoalTree` — 目標ツリー（年間目標→下位目標へ掘り下げる階層構造）
- 5941: `gtNewId`
- 5943: `gtFind` — 再帰探索：id のノードと親配列を返す
- 5953: `gtCollectByPeriod`
- 5961: `dailyGoalStart` — 一日目標の複数日対応：dailyEnd があれば periodKey の日付〜dailyEnd の各日に表示。完了は日ごと(dailyDone)。
- 5962: `isRangeDaily`
- 5963: `gtDailyActive`
- 5964: `gtCollectDaily`
- 5967: `gtCollectPeriodlessActive` — 予定タブ・今日ヴィジェットに「今やるべき具体目標」として表示するため。{node, anc}（ancは連動元の期間目標）。
- 5978: `dailyGoalDone`
- 5979: `setDailyGoalDone`
- 5981: `setGoalDone` — 目標の達成状態を切替。達成時は達成時刻(doneAt)を記録し、予定の「実績」に達成マーカーとして表示できるようにする。
- 5985: `openGoalAsEvent` — fromGoal等の紐付けは一切しないため、予定を実績化しても目標は達成にならず、目標を達成しても予定は消化されない。
- 6003: `goalEvents` — 🎯 その目標から作った予定（単発＋繰り返し）。予定側の goalId で結びつく

### 🎯目標の期間 ↔ その目標から作った予定の日付 を連動させる（6012行〜）

- 6016: `daysBetweenDS`
- 6018: `shiftLinkedEvent` — 予定1件を delta 日ずらす（単発はscheduleの中で移動、繰り返しは開始日をずらす）
- 6036: `syncGoalFromEvent` — 日次＝その日に、週間〜年間＝その日を含む期間に。変えたときは新しい期間のラベルを返す
- 6055: `syncEventsFromGoal` — ② 目標の期間が変わった → その目標から作った予定も同じ日数だけずらす。動かした件数を返す
- 6071: `goalEventTimeLabel` — 予定1件の時間ラベル（終日／繰り返しも扱う）
- 6078: `goToGoalEvent` — その予定を予定タブで開く（日ビュー・その日付へ）
- 6083: `dailyRangeLabel`
- 6085: `goalScheduleTargetDate` — 目標を予定化する際の初期日付：期間目標はその期間内なら今日、未来の期間なら開始日
- 6096: `goalScheduleBtn` — 📅 予定に追加。すでにこの目標から予定を作ってあれば、ボタンではなく**その予定の日付**を出す（タップでその日へ）

### 🎯 目標の達成判定（アプリ内でここ1本に統一する）（6110行〜）

- 6119: `goalRule` — （やっていない日を「やった」ことにしないため）。
- 6128: `goalAchieved`
- 6139: `goalGauge` — 進捗ゲージ（直下の子で数える）。子が無ければ null
- 6151: `migrateGoalRules` — ルール自体は「自分で判定」に寄せる（勝手に未達成へ戻さない）。
- 6166: `goalIsRollup` — ゲージで表す目標か（子があり、かつ自分で判定するのでないもの）＝週次などの積み上げ型
- 6168: `goalRuleChooser` — 達成ルールの選択UI（下位目標を作るときと、目標の編集画面の両方で同じものを使う）
- 6185: `goalPeriodRange` — periodKey → 日付範囲 {start,end}
- 6196: `countLinkedRoutineDone` — 連結した習慣（ルーティン/定期ルーティン）の期間内の実施回数
- 6212: `linkedRoutineNames` — 連結習慣の名前一覧
- 6216: `buildGoalCoachContext` — AIコーチ用：目標ツリーを階層・期間・進捗・連結習慣つきで文字列化
- 6233: `gtCollectByPeriodCarry` — same-type の periodKey は同一プレフィックスなので文字列比較で前後判定できる。
- 6247: `pkParse` — periodKey（例 quarterly_2026-Q1）の解析・表示・生成
- 6256: `pkLabel`
- 6265: `pkShort`
- 6275: `pkDefault` — 期間タイプ選択時の既定 periodKey（親の年に合わせ、閲覧中の日付を基準に）
- 6289: `migrateGoalsToTree` — 旧・期間別の自由記入目標(state.goals)を目標ツリーへ一度だけ移行する
- 6308: `gtAddChild`
- 6314: `gtUpdate`
- 6315: `gtDelete`
- 6318: `goalSortDate` — 下位目標の並び替え用の日付キー（期間の開始日。期間なしは末尾）
- 6320: `sortedGoalChildren` — 子目標を日付順に並べる（同日は元の順序を維持＝安定ソート）
- 6321: `renderGoalTreeNode`
- 6379: `renderGoalTreeModal`
- 6618: `renderGoalTree`
- 6653: `renderGoals`
- 6762: `renderGoalPeriodModal` — 期間別カードのヘッダーをタップ → その期間の目標一覧（編集・追加）

### 目標履歴モーダル（6837行〜）

- 6838: `renderGoalHistory`

### 目標履歴編集モーダル（6911行〜）

- 6912: `renderGoalEditModal`
- 6975: `renderKondo`
- 7127: `renderCravingGraph` — 飲酒欲求（時間別）グラフ。閲覧のみ（入力は体調記録の各時間から）。アルコールタブに表示。
- 7154: `doFetchWeather`

### スコア記録モーダル（7207行〜）

- 7208: `openScoreModal`
- 7216: `renderScoreModal`

### 🍽 食べたものの一覧（自分で編集できる）（7293行〜）

- 7296: `defaultFoodCats` — 記録（daily.foods）は品目の「名前」の配列なので、一覧から消しても過去の記録はそのまま残る。
- 7298: `getFoodCats` — 既定の一覧は「まだ一度も保存していないとき」だけ使う。自分で変えた一覧が常に優先で、空にしても初期の内容は戻さない
- 7299: `saveFoodCats`
- 7300: `foodCatOf`
- 7301: `foodDaysWith`
- 7303: `addFoodItem` — 追加：空・同名（どのカテゴリでも）は受け付けない。戻り値はエラー文（""＝成功）
- 7310: `renameFoodItem` — 名前を変える。past=true なら過去の記録の名前も変える（同じ食べ物として続けて数えるため）
- 7327: `removeFoodItem`
- 7331: `setFoodEmoji`
- 7336: `moveFoodItem`
- 7340: `addFoodCat`
- 7345: `setFoodCat`
- 7346: `removeFoodCat`
- 7347: `moveFoodCat`

### 食材選択モーダル（7352行〜）

- 7353: `foodInput`
- 7359: `foodMiniBtn`
- 7365: `foodAddRow` — 編集モードの品目の追加欄

## 🍽 水分・栄養の「今の目安」（v15.44）（7378行〜）

- 7465: `foodRefKey`
- 7467: `foodNutriRefOf`
- 7479: `getFoodNutri`
- 7480: `saveFoodNutri`
- 7482: `foodNutriOf` — 1人前の値（自分で入れた値 → 最初からの目安 → 食品成分表の目安（名前で探す）→ なし＝未設定）
- 7483: `setFoodNutri`
- 7485: `nutriBody` — 体重（体組成の最新 → 飲酒の設定の体重 → 60kg）と基礎代謝
- 7488: `nutriTrainHours` — その日のトレーニングの時間（🏋️トレーニングモードの時間）
- 7490: `getNutriGoal` — 1日の目標を自分で決めた項目（state.nutriGoal＝{w,p,f,c,fib}。入れていない項目は体重からの自動）
- 7491: `saveNutriGoal`
- 7492: `setNutriGoal`
- 7493: `nutriAutoTargets`
- 7501: `nutriPctOf`
- 7502: `nutriTargets`
- 7514: `setNutriGoalPct`
- 7515: `setNutriGoalKcal`
- 7516: `setNutriGoalMode`
- 7519: `nutriIntake` — log を渡すと保存前の下書き（食べたものの記録画面）で数える
- 7532: `drinkCarbG`
- 7535: `nutriNowMin` — その日の「0時からの分」（0時を過ぎた夜は1440以上）
- 7537: `nutriDayFrame` — 起床・就寝目標（分）と食事の時刻
- 7547: `nutriPace` — 今の目安：水分（ml）と栄養（1日の何割か＋次の食事）
- 7557: `foodNotesOf` — 品目に付けたメモ（その日の foodLog の note。食事ごとに違えば「・」でつなぐ）と、メモつきの表示名（v15.106）
- 7558: `foodWithNote`
- 7559: `foodDraft`
- 7562: `newFoodLogUid`
- 7567: `foodMealTimes`
- 7570: `foodMealNearest`
- 7572: `foodMealOf`
- 7574: `foodMealT` — 記録に入れる t：区分の目安の時刻。ただし今日の記録で目安がまだ先なら今の時刻（食べたから記録する＝もう「とった」量に数える）
- 7576: `foodMealNextFree` — 同じ品目を別の食事でも食べた（2行目以降）ときの区分：いつもの区分がまだ使われていなければそれ、使われていれば次の食事から空いているもの
- 7579: `foodMealDefault` — 新しく選んだ品目の区分：🍺飲みモードの上から開いたら晩酌、ほかは今の時刻にいちばん近い食事（基準日が今日でなければ夕食）
- 7582: `foodDraftAdd` — meal を渡せばその区分で（渡さなければ foodMealDefault）
- 7583: `fmtFoodT`
- 7585: `foodNutriEditor` — 品目の栄養（1人前あたり）を直す欄
- 7603: `nutriRow` — 水分・栄養の1行（とった量／今の目安・バー・1日の量）。ウィジェットと日記の💧飲水量で共通
- 7620: `nutriCard`

### 🕰 しばらく食べていないもの（7677行〜）

- 7680: `foodLastEatenMap`
- 7681: `foodStaleList`
- 7687: `foodDaysAgoLabel`
- 7689: `foodNutriFolded` — 食べたものの「今の栄養」（たんぱく質・脂質・炭水化物・食物繊維。ウィジェットと同じ1行ずつ）。log＝保存前の下書き
- 7690: `foodNutriNow`
- 7703: `foodStaleLine` — モード画面の1行：しばらく食べていないもの（上位5品）。タップで食べたものの記録を開く
- 7711: `scaleFoodUnit` — 1人前の単位を量に合わせて（例：「1パック(45g)」×1.5 →「1.5パック(68g)」・「1/2個(70g)」×2 →「1個(140g)」・「100g」×1.5 →「150…
- 7722: `foodCatFoldSet` — 食べたものの記録：分類ごとの畳み（畳んだ分類をこの端末に覚える）
- 7723: `foodCatFolded`
- 7724: `setFoodCatFolded`
- 7725: `renderFoodModal`
- 7896: `saveFoods`

## 予定タブ（日・週・月・やること・買物）（7909行〜）

- 7916: `getDefaultColor`
- 7917: `setDefaultColor`
- 7920: `colorNameOf`
- 7923: `getColorLabels` — 色に付ける意味（例：食事・運動）。{ "#hex(小文字)": "ラベル" }
- 7924: `setColorLabel`
- 7925: `colorPickerRow`
- 7942: `saveSchedule`
- 7945: `saveRepeatEvents`
- 7948: `saveTasks`
- 7953: `parseDS` — 日付ユーティリティ
- 7954: `fmtDS`
- 7955: `addDays`
- 7957: `mdLabel` — 共通の整形ヘルパー（各所でインライン定義していた重複を集約）
- 7958: `hhmm`
- 7961: `getNightAwakeMins` — ds の朝までの夜（＝前日の夜）の中途覚醒の合計分。中途覚醒は夜の日（前日）に持つ

### 🛌 眠りの質（主観・1〜5）とひとことメモ（7962行〜）

- 7966: `sleepQualOf`
- 7967: `sleepQualDef`
- 7968: `sleepQualColor`
- 7970: `setSleepQual` — 同じ評価をもう一度押したら取り消し（押し間違いをその場で消せるように）
- 7971: `sleepNoteOf`
- 7972: `setSleepNote`
- 7974: `dreamOf` — 💭 夢。起きた直後ほど覚えているので、睡眠モードの画面からも書けるようにする（保存先は質と同じ朝の日付）
- 7975: `setDream`
- 7978: `sleepNoteField` — 🛌 眠りの質の「ひとことメモ」（日記→睡眠と睡眠モードの画面で同じものを使う）
- 7986: `dreamField`
- 7995: `sleepQualPicker` — 評価を選ぶボタンの並び（睡眠タブでも睡眠の履歴でも同じものを使う）。sm=小さい版
- 8011: `getNightSleepHours` — その日の朝に起きた睡眠(＝前日の就寝→当日の起床)の時間数（中途覚醒を差し引いた実睡眠）。未記録は null
- 8018: `migrateFoods` — 旧食材「ヨーグルト・乳酸菌飲料」を「乳酸菌飲料」に置き換え
- 8029: `migrateSleepModel` — 旧睡眠(sleepStart=就寝/sleepEnd=起床、同日)を新モデル(bedTime=当夜就寝/wakeTime=当朝起床)へ移行
- 8047: `repeatMatches` — 繰り返し予定が指定日にマッチするか
- 8074: `daySpanInclusive` — 2つの日付（YYYY-MM-DD）間の日数（含む両端）：同日=1
- 8075: `getEventsForDate`
- 8099: `repeatLabel` — 繰り返しタイプのラベル
- 8112: `itemAbsSpan` — 日跨ぎ対応：予定/実績の絶対分スパン（endNextDay または 終了<開始 で翌日へ延長）
- 8121: `crossOwnerSeg` — 所有日(vd)に表示する部分：[start, min(1440,end)]
- 8123: `crossTailSeg` — 翌日にまたがった尾部：[max(0,start-1440), end-1440]（開始が翌日の実績は翌日側で正しい開始時刻に）
- 8127: `goalActualsForDate` — 通常目標は node.doneAt、範囲一日目標は dailyDone[vd] のタイムスタンプを達成時刻に使う。
- 8145: `getRoutineOverride` — ルーティン実績ブロックの「その日だけの表示名・メモ」上書き（所有日DD＋グループキーで管理）
- 8146: `setRoutineOverride`
- 8147: `clearRoutineOverride`
- 8148: `routineOverrideTitle`
- 8150: `actualNoteOf` — 実績（睡眠・飲酒など、専用の編集を持たないブロック）へのメモ。日付＋キーで管理
- 8151: `setActualNote`
- 8152: `openActualMemo`
- 8153: `renderActualMemoModal`
- 8171: `getActualActivities`
- 8386: `openAddEvent` — 予定の新規追加（時刻タップからも利用）
- 8400: `openRoutineActualEdit` — ルーティン実績ブロックの「その日だけ」表示名・メモを編集
- 8408: `renderRoutineActualEditModal`
- 8445: `openActualEdit` — 実績（予定外の突発的な行動を含む）の追加・編集
- 8468: `renderActualModal`
- 8557: `getPlannedExtras` — 左（予定）列に出すパターン由来のブロック（シフト計画＋パターン予定）
- 8622: `dayOccupancy` — 予定追加モーダルで「その日の予定・空き時間」を確認するために使う。excludeUidの予定は除外（編集中の自分自身）。
- 8648: `effectivePattern` — 「この日以降で時間を変更」（過去はそのまま）: p.reschedules の中で from<=ds の最新セグメントを適用
- 8664: `patternTimesFor` — どの日に掛かっていたかを調べるために使う）
- 8695: `patternCoversDay` — 予定の描画とまったく同じ計算をして、0時をまたぐぶんだけを「前日分」として扱えるようにする。
- 8705: `openPatternEdit` — パターン予定ブロックのタップ → 編集モーダル
- 8711: `timeField` — 自由入力の時刻フィールド（HH:MM）
- 8719: `renderPatternEditModal`
- 8923: `renderPlanCustomTodoModal` — 予定に出ている定期ルーティンをタップ → この日のみ削除など
- 9137: `padBody` — 汎用サブタブハブ（サブバー＋本文）
- 9138: `renderSubHub`

### 日記ハブ（生活記録・体調記録・アルコール）（9156行〜）

## トレーニング：体組成記録（写真から自動入力・推移）＋ ルーティン連動（9158行〜）

- 9167: `getBodyComps`
- 9168: `saveBodyComps`
- 9169: `bodyCompsSorted`
- 9170: `latestBodyComp`
- 9171: `prevBodyComp`
- 9172: `upsertBodyComp`
- 9173: `removeBodyComp`
- 9175: `parseJSONLoose` — ゆるくJSONを取り出す
- 9176: `bcNum`
- 9178: `fileToDownscaledBase64` — 画像を縮小してbase64（data:接頭辞なし）に
- 9180: `extractBodyCompFromPhoto` — 写真から体組成をAIで読み取り→確認フォームへ
- 9194: `openBodyCompForm`
- 9195: `renderBodyCompModal`

### ルーティンのトレーニング（timer/multi）連動（9220行〜）

- 9221: `trainingRec`
- 9222: `trainingSessions`
- 9223: `trainingMinutes`
- 9224: `gymVisited`
- 9225: `gymCountThisWeek`
- 9226: `gymCountThisMonth`
- 9228: `bcTrendChart` — 体組成の推移ミニ折れ線（metric）

### ワークアウト（種目/マシン・重量・回数・セット）。日次に保存（9245行〜）

- 9246: `workoutsOn`
- 9247: `setWorkouts`
- 9248: `addWorkout`
- 9250: `allWorkouts` — 全履歴（日付つき・新しい順）
- 9252: `workoutNames` — 種目名の一覧（最近使った順）
- 9254: `lastWorkout` — その種目の直近記録（今日vd以外の最新、無ければ全体の最新）
- 9256: `bestWorkout` — 最高の負荷：重量がいちばん重い回（同じ重量なら回数×セットが多い回）
- 9258: `woTotalReps` — 回数×セット（セットが無ければ1セット）
- 9260: `bestVolumeWorkout` — 最高の回数：回数×セットがいちばん多い回（同じなら重い回）

### 有酸素（ランニングマシン等：速度km/h・時間min・距離km）。日次に保存（9262行〜）

- 9264: `cardioOn`
- 9265: `setCardio`
- 9266: `addCardio`
- 9267: `allCardio`
- 9268: `cardioNames`

### タイマー式有酸素：区間(segment)ごとに速度を保持し、距離は速度×時間から自動計算（9269行〜）

- 9270: `cardioRunning`
- 9271: `cardioSegSeconds`
- 9272: `cardioSegDistanceKm`
- 9273: `fmtSecMS`
- 9275: `cardioLive` — 進行中セッションの現在値（最終区間は開始時刻から現在までを加算）
- 9284: `startCardio`
- 9286: `_cardioCloseLastSeg` — 進行中セッションの最終区間を閉じる（経過秒を確定）
- 9287: `cardioChangeSpeed`
- 9288: `stopCardio`

## 🌙 寝支度の時間のポップアップ（v15.104）：寝支度の時刻（就寝目標 − 寝支度にかける分＝windTarget…（9290行〜）

- 9297: `getNightGateCfg`
- 9299: `saveNightGateCfg`
- 9300: `nightGateRec`
- 9301: `setNightGateRec`
- 9303: `nightGateDue` — いま出すか：寝支度の時刻を過ぎて（5時間以内）、まだ始めていない・寝ていない・例外にしていない・延長中でない
- 9311: `nightGateCheck`
- 9320: `nightGateShow`
- 9345: `renderNightGatePanel` — ⚙設定のカード
- 9371: `windDownAtFor`

## 🔒 体調ロック（v15.100）：体調が悪いとき（体調の点数が低い・睡眠が短い・ケアのモード中）は、（9373行〜）

- 9381: `getLockCfg`
- 9383: `saveLockCfg`
- 9384: `getLockLog`
- 9385: `addLockLog`
- 9386: `lockUnlockedUntil`
- 9388: `lockReasons` — いまロックがかかる理由（無ければ空）
- 9397: `lockActive`
- 9399: `lockGate` — 止めて考える画面（#root の外に出すので、どの画面の上でも出る）。opts={kind,label,proceed,hold?}
- 9425: `lockStatus` — いまの状態：off（設定でOFF）／clear（条件なし）／locked（停止中）／unlocked（理由を書いて解除中）。key は変わったかどうかを見るため
- 9430: `lockStatusPopup` — ヘッダーの「🔒 停止中」を押したとき：何が止まっているか・理由・解除の取り消し・設定へ
- 9449: `shopHoldLeft`
- 9451: `renderLockPanel` — ⚙設定のカード

## 🧘 ヨガ・ストレッチ（動画で運動・v15.98）：YouTube の動画を流しながら、その時間を記録する。（9477行〜）

- 9482: `stretchOn`
- 9483: `setStretch`
- 9484: `ytIdFromUrl`
- 9486: `getYtFavs`
- 9487: `saveYtFavs`
- 9488: `ytFavTouch`
- 9491: `stretchSeconds` — 区間の合計（秒）。開いている区間は「いま」まで
- 9493: `stretchRunning` — 計測中の記録（前日から続いていることもある）
- 9494: `stretchUpd`
- 9495: `stretchSegOpen`
- 9496: `stretchSegClose`
- 9497: `stretchIsOn`
- 9499: `startStretch` — 始める（videoId なし＝動画なしで、すぐ計測を始める）
- 9508: `finishStretch` — 終えて記録する（1分未満は残さない）

### プレイヤー（#root の外）（9516行〜）

- 9518: `ytLoadApi`
- 9523: `ytDockEl`
- 9526: `ytDockPad`
- 9530: `ytDockClose`
- 9532: `ytDockOpen`
- 9567: `cardioTickFn`
- 9568: `lastCardio`
- 9569: `bestCardioDist`

### 🏋️ トレーニング履歴（分析タブ）（9570行〜）

- 9572: `trainDay` — 1日ぶんのトレーニングを1つにまとめる。ボリューム＝重量×回数×セットの合計
- 9584: `trainDays` — 直近n日のうち、記録のある日だけ（新しい順）
- 9585: `trainHistSummary`
- 9592: `workoutsByName` — 期間内の種目別まとめ（回数の多い順）。items は新しい順
- 9607: `woLabel` — 1回ぶんの表示（40kg × 10回 × 3セット）
- 9609: `caLabel` — 有酸素1本ぶんの表示
- 9616: `renderTrainingPanel`
- 9911: `renderDiaryHub`

### タスクハブ（TODO・目標・やること・買物）（9925行〜）

- 9926: `renderTaskHub`

### 設定タブ：ルーティン設定パネル（9937行〜）

- 9938: `routineTypeOf`
- 9939: `renderRoutinePanel`

### 設定ハブ（ルーティン設定・出力・読込）（10051行〜）

- 10052: `renderShiftPanel`
- 10113: `renderPlanPatternPanel`

### 表示（文字サイズ）（10327行〜）

- 10329: `getFontScale` — インラインpx指定が多いため、アプリ全体を一律ズームして拡大する方式。
- 10330: `applyFontScale`
- 10331: `setFontScale`
- 10333: `renderColorLegendPanel` — 🎨 色の意味（凡例）：各色に「食事」などの意味を付ける。カラーピッカーに表示される。
- 10357: `renderDisplayPanel`

### 機能一覧（目次）（10372行〜）

- 10417: `renderFeatureIndexPanel`
- 10445: `renderModeSettingsPanel`
- 10471: `goToNotifySettings` — 設定画面の「🔔 通知」を開く

### 設定画面：各項目をたためるようにする（10472行〜）

- 10475: `getSettingsOpen` — 見出しをタップで開閉できるようにし、閉じているときは中身を外す。開閉状態は保存する。
- 10482: `saveSettingsOpen`
- 10483: `isSettingOpen`
- 10484: `openSetting`
- 10486: `renderRecordStartPanel` — 📅 記録の開始日の設定カード（v15.112）
- 10500: `collapsibleSetting`
- 10516: `alexaShareLinkWarn` — よくある貼り間違い：Alexaアプリの「共有リンク」はルーティンを起動しない（QRコードのページが出るだけ）
- 10523: `alexaStatusHint` — 宛先が返した番号から、次に見るところの見当をつける
- 10532: `alexaShareLinkBody`
- 10538: `alexaTestResultBox` — テストの結果。返事が長いので消えるトーストではなく、画面に残して全部読めるようにする
- 10575: `copyText` — 文字列をコピー（クリップボードが使えないときは選択してもらう）

### ⏰ 時刻で鳴らす（サーバに予約を預ける）（10583行〜）

- 10587: `alexaRefOf`
- 10590: `alexaPlanItem`

### 🔇 特定の日・特定の回だけ鳴らさない（10597行〜）

- 10600: `getAlexaMute` — 日ごとに止めた日は、モードに入ったときの呼び出しも止める。過ぎた日付は保存のときに捨てる。
- 10601: `pruneAlexaMute`
- 10602: `alexaDayMuted`
- 10603: `alexaItemMuted`
- 10604: `setAlexaDayMute`
- 10605: `setAlexaItemMute`
- 10607: `alexaReservations` — サーバに預けるのは、止めていないものだけ
- 10609: `alexaReservationsAll` — これから ALEXA_PLAN_DAYS 日ぶんの「鳴らす予定」を作る（古い順・止めたものも含む）
- 10644: `alexaPlanHash`
- 10646: `alexaSyncPlan` — サーバへ預ける。中身が前と同じなら送らない
- 10671: `alexaServerStatus` — 🩺 サーバーの状態（預かっている予約・最後に時報が動いた時刻・最近の記録）。URL や認証は返ってこない
- 10686: `alexaSrvOutdated`
- 10691: `alexaFmtMin`
- 10693: `alexaRecentInterval` — 最近の時報の間隔（直近3回の差の真ん中）。サーバーの interval は直近12回の真ん中なので、cron を直してもしばらく古い間隔のまま
- 10698: `alexaCronHealth`
- 10713: `alexaSrvBox`
- 10759: `alexaMuteSection` — 🔇 日ごと・1件ずつ止める画面（⏰ 時刻で鳴らす の中）
- 10811: `alexaMaybeSyncPlan` — 起動後と1分ごとの見回りから呼ぶ（変わっていなければ何も送らない）
- 10813: `alexaRefPicker` — トリガーを選ぶ小さな部品（予定・就寝・定期ルーティンで共用）。値は {t,lead} か null
- 10834: `renderAlexaPanel` — 🔊 Alexa連携の設定。トリガーを作り、モード・予定・就寝目標などから選ぶ
- 11023: `renderSaveHistoryPanel` — 🕘 最近の保存（直前10件）。いちばん新しいものから1つずつ戻せる。
- 11053: `renderSettingsHub`

### 予定・タスクの横断検索（11111行〜）

- 11114: `collectSearchItems` — パターン／目標／TODO）を示して、その設定画面へ直接ジャンプできる。
- 11186: `searchNorm` — 検索用に文字をそろえる（v15.115）：全角/半角・大文字/小文字・カタカナ/ひらがな・空白の違いを無視
- 11187: `searchMatch`
- 11188: `renderScheduleSearch`
- 11246: `renderScheduleHub`
- 11273: `routineSetAllDone` — パターン予定に連動したルーティン（セット/単体）が完了しているか（グレーアウト判定用）
- 11281: `normLinkName` — 絵文字・記号・空白は無視して、文字と数字だけで完全一致を見る。
- 11282: `autoLinkRoutine`

### パターン予定の「この日は非表示」↔ 連動ルーティンの「除外」を揃える（11290行〜）

- 11293: `patternLinkedItemIds` — 対応づけは連動ルーティン（明示・自動どちらでも）。起床・就寝・シフト連動は対象外。
- 11300: `patternsLinkedToItem`
- 11302: `patternRoutineDay` — 連動ルーティンが記録される日（planBlockDone と同じ決め方）。非表示中でも求められるようにする
- 11312: `syncPatternHideToRoutines` — パターンを非表示／戻したら、連動ルーティンの除外も合わせる
- 11325: `syncRoutineExcludeToPatterns` — まとめ連動は「全部の項目が除外されたら非表示」（1つでも戻れば表示に戻る）。
- 11341: `patternLinkDone`

### ✓ 実績に出さずに「やった」印だけ付ける（11351行〜）

- 11355: `planDoneKey` — 通常の予定＝uid、パターン予定＝所有日(ovDate)に patternUid を記録する。
- 11361: `planDoneDay`
- 11362: `isPlanMarkedDone`
- 11366: `setPlanMarkedDone`
- 11374: `eventReflected` — 通常の予定が実績に反映済みか（実績に fromEventUid=この予定 のレコードがあるか）
- 11380: `planBlockDone` — 定期ルーティン=所有日でチェック済み／シフト=勤務時間入力／パターン=連動ルーティン完了／通常の予定=実績に反映済み
- 11400: `planRefPassed` — endMin は表示上の終了（日跨ぎでクリップ済み）。終日は日付が変わるまで過ぎない扱い。

### 日スケジュール（予定 vs 実際・0〜24時）（11410行〜）

- 11411: `renderDaySchedule`
- 11900: `attachScheduleGestures` — 予定タブ「日」のジェスチャー：単一指の左右スワイプで前後日、2本指ピンチで1時間の高さ調整

### 週カレンダー（11948行〜）

- 11949: `renderWeekCalendar`

### 月カレンダー（12033行〜）

- 12034: `renderMonthCalendar`

### やることリスト（重要度×緊急度マトリクス）（12078行〜）

### ✅ TODO：「やること」と「やりたいこと」を分けて持つ（12079行〜）

- 12086: `todoKindOf`
- 12087: `todoKindDef`
- 12088: `todoListOf`
- 12090: `getTodoSecOpen` — 開閉状態（両方ともたためる。閉じても件数は見える）
- 12097: `saveTodoSecOpen`
- 12098: `toggleTodoSec`
- 12100: `todoDraft` — 追加欄の入力は「やること」「やりたいこと」で別々に持つ
- 12105: `renderTaskMatrix`
- 12112: `todoSectionCard`
- 12177: `todoItemBox` — TODO 1件ぶんの箱（やること・やりたいこと どちらも同じ中身）

### 買物リスト（食品／消耗品／欲しい物 でタグ分け・内容編集可）（12324行〜）

- 12326: `shopCatOf`
- 12327: `shopCatLabel`
- 12329: `renderTaskList` — opts.onlyCat＝選んでいる分類（上のタブ）のものだけ並べる（🛒買物モード）。タブには未購入の数を出す

### 予定追加・編集モーダル（12449行〜）

- 12450: `renderAddEventModal`
- 12863: `parseAIJson` — AI応答からJSONを頑健に取り出す（```フェンス除去＋最初の{…}を抽出）

### AIスケジュール提案（12870行〜）

### AI呼び出し共通（api.php・テキスト応答）（12871行〜）

- 12872: `callAIText`

### AI呼び出し（画像つき・api.phpへimage/base64を送る）（12886行〜）

- 12887: `callAIVision`
- 12902: `chatHistoryText` — 会話履歴を1つのテキストにまとめる
- 12906: `runAICoach` — AIコーチ：朝の一手 / 夜の振り返り（タップ時のみ生成・その日分をキャッシュ）
- 12940: `saveRewards`
- 12942: `customTodoDoneCount` — 定期ルーティンの累計達成回数（全日でチェックされた回数）
- 12944: `fmtDur` — 所要時間の表示（ミリ秒 → 「1時間5分」等）
- 12948: `ctTimerState` — 計測中＝startTime あり・endTime なし／中断中＝paused:true（startTime なし・segs あり）／完了＝checked（segs があれば du…
- 12949: `ctSegsMs`
- 12950: `ctElapsedMs`
- 12957: `startCustomTodoTimer`
- 12961: `pauseCustomTodoTimer`
- 12964: `stopCustomTodoTimer`
- 12970: `cancelCustomTodoTimer` — 計測をなかったことにする（中断中・計測中から）
- 12972: `ctTimerStatus` — 計測中・中断中の1行（経過・ここまで）。それ以外は null
- 12976: `ctTimerColor`

### ⏸ 中断の記録と編集（12977行〜）

- 12979: `ctRecSegs` — 中断＝区間と区間のあいだ（前の区間の終わり〜次の区間の始まり）。別に保存はせず、区間から出す。
- 12983: `ctPauses`
- 12987: `ctSegDraftOf` — 編集用の下書き。最初の開始が vd の翌日なら nd（翌日）を付ける
- 12989: `ctHm`
- 12990: `ctHmDiff`
- 12991: `ctSegSplit`
- 12994: `ctDraftTotals`
- 12998: `ctSaveSegDraft` — 下書きを保存する：時刻を順に並べ（前より早ければ翌日）、区間・中断・完了の状態を組み直す。エラーなら文を返す
- 13026: `ctSegListBox` — 計測と中断の並び（詳細画面の表示用）。中断が無ければ何も出さない

### ✏️ 計測中のまま開始時刻を直す（始め忘れ・押し遅れ）（13039行〜）

- 13042: `ctAdjustStart` — hm＝"HH:MM"。いまより後になる時刻は前日とみなす。エラーなら文を返す
- 13054: `openCtStartEdit`
- 13057: `ctStartChip` — 計測中の行に出す「HH:MM 開始 ✏️」。計測中でなければ null
- 13067: `appendModeOverlayModals` — モード画面（生活モード・セルフモード・睡眠前）の上に重ねるモーダル。定期ルーティンの行をタップしたときの詳細・編集と、開始時刻の修正
- 13078: `renderCtStartModal`
- 13108: `ctTimerControls` — ▶ 開始／⏸ 中断＋⏹ 終了／▶ 再開＋⏹ 終了 のボタン（定期ルーティンタブ・モード画面・ウィジェット・詳細で共用）
- 13125: `dayHasAlcohol` — その日にアルコールを摂取したか（翌日開始の飲酒は翌日側にカウント）
- 13131: `alcoholFreeStreak` — 休肝日の連続日数（今日から遡って、飲酒のない日が連続する数）。記録開始日より前は数えない。
- 13139: `anyAlcoholHistory` — 「昨日は飲まなかった」朝の振り返りカード（飲む人向け・午前〜昼に表示）
- 13140: `soberMorningCard`

### 🚱 休肝日の計画（家飲み・会社帰りの買物対策）（13166行〜）

- 13170: `getSoberCfg`
- 13171: `setSoberCfg`
- 13172: `saveSoberCfg`
- 13173: `soberPlanned`
- 13174: `setSoberPlanned`
- 13176: `soberRemindMin` — 声をかける時刻（その日の0時からの分）：勤務がある日は勤務の終わり（＝会社を出る時刻）、休みの日は設定の時刻
- 13181: `soberMsg`
- 13183: `soberWeekStats` — 今週（月〜日）の状況
- 13190: `soberMonthSaved` — 浮いたお金（今月：飲まなかった日×1日あたりの金額）
- 13194: `soberWeekCard`
- 13248: `soberBadge` — 休肝日◯日達成のバッジ（ヴィジェット・予定用）

### 未来投資（短期の衝動を我慢＝未来の自分への投資として記録。回数＋節約額を蓄積）（13253行〜）

- 13266: `getInvestActions`
- 13267: `saveInvestActions`

### 💰 モード画面の未来投資（13268行〜）

- 13270: `getModeInvestCats` — モードごとに「どの分類の行動を出すか」を選び、その画面から1タップで記録する（記録先は達成→未来投資と同じ）
- 13271: `saveModeInvestCats`
- 13272: `investCatList`
- 13273: `modeInvestCatsOf`
- 13274: `toggleModeInvestCat`
- 13276: `renameModeInvestCat` — 分類の名前を変えたら、モードの選択も新しい名前に付け替える（その名前の行動がもう残っていなければ）
- 13278: `appendModeInvest`
- 13310: `logInvest`
- 13313: `moveInvestLog` — 記録の日付/時刻を修正（別の日への移動にも対応）。oldT で対象を特定し、newDsへ移す。
- 13323: `investListOn`
- 13324: `investCountOn`
- 13325: `investCountRange`
- 13326: `investTotal`
- 13327: `investAmountOn`
- 13328: `investAmountRange`
- 13329: `investAmountTotal`
- 13331: `allInvestLogs` — これまでの未来投資すべて（新しい順）。各要素 {ds, t, label, cat, amount}
- 13338: `removeInvestLog` — 未来投資エントリを削除（日付＋タイムスタンプで特定・最初の一致を1件）

### 未来投資の「貯金」：累計投資額 − ご褒美で使った額（13343行〜）

- 13344: `getInvestSpends`
- 13345: `saveInvestSpends`
- 13346: `investSpentTotal`
- 13347: `investBalance`
- 13348: `addInvestSpend`
- 13350: `migrateResistsToInvest` — 旧「我慢(resists)」データを investments（🍺飲酒・¥0）へ一度だけ移行

### if-thenプラン（実行意図：「〜のとき→〜する」）（13363行〜）

- 13364: `getIfThenPlans`
- 13365: `saveIfThenPlans`
- 13366: `ifThenActiveNow`
- 13373: `ifThenCondLabel`
- 13380: `ifThenPlanCard` — if-thenプランの管理カード（動機づけ面談タブに設置）

### 飲みすぎ防止：飲酒の影響の可視化（13449行〜）

- 13451: `alcoholImpactStats` — 飲酒日の翌日 vs 休肝日の翌日の平均スコア・睡眠を集計
- 13466: `alcoholKcalRange` — 直近days日の「アルコール由来カロリー」（純アルコール7.1kcal/g）

### 純アルコール量(g)の集計＋上限設定（13467行〜）

- 13468: `pureAlcoholG`
- 13469: `pureAlcoholRangeG`
- 13471: `alcGaugeMiniCard` — 純アルコール量の簡易ゲージ（ウィジェット用・閲覧のみ）

### 次に飲みに行く予定（計画飲酒：次の飲酒日を先に決めて、それまでの目標にする）（13491行〜）

### 🩹 次にケアをする日（v15.83）：同じ仕組みを「種類」で分けて使う（drink＝飲みに行く／care＝ケア）（13492行〜）

- 13524: `npDayLabel` — 日付＋曜日（例：11/28(土)）。外飲み・ケア・温泉のカードで使う（v15.95）
- 13529: `npCycleDate` — 起点の種類 k の日付 ds から見た、種類 o のサイクル上の日（k→o が順に何個先か × 2週間）
- 13531: `npNextCycle` — 過ぎた日から6週間ずつ進めて、今日以降で最初の日
- 13533: `npSetDate` — 日付だけ入れ替える（別の機会なので予定との結びつきは切る。前の予定は残る）
- 13536: `npCycleAligned` — （6週間ずれた分は同じ並びとみなす。例：ケア11/20・温泉12/4・外飲み12/18 は、どのカードから見てもそろっている）
- 13538: `npAlignCycle`
- 13547: `npCycleRow` — カードの下に出すサイクルの行：3つの日付を日付順に並べ、そろっていなければ「そろえる」ボタン
- 13559: `npGet`
- 13560: `npSave`
- 13561: `getNextDrinkPlan`
- 13562: `saveNextDrinkPlan`
- 13563: `getNextCarePlan`
- 13564: `saveNextCarePlan`
- 13565: `getNextOnsenPlan`
- 13566: `saveNextOnsenPlan`

### 🍺🩹 予定 ↔ 予定タブ（13567行〜）

- 13570: `npEnsureId` — 時刻だけだと同じミリ秒に作り直した予定が前の予定と同じidになってしまうので、乱数を足す
- 13572: `npEvents` — この予定から作った予定（単発＋繰り返し）。予定側の ndId で結びつく
- 13581: `nextDrinkEvents`
- 13583: `npOpenAsEvent` — 「📅 予定に追加」：予定タブの追加画面を、その日・夜の時間で開く
- 13600: `openNextDrinkAsEvent`

### 🔗 すでに入れてある予定を、この予定に結びつける（13601行〜）

- 13603: `ndCandidateEvents` — 候補＝今日以降の単発の予定（繰り返しは1回ぶんを指せないので出さない）
- 13615: `npLinkEvent` — 結びつける：予定に ndId を付け、こちらの日付もその予定の日に合わせる
- 13623: `linkNextDrinkEvent`
- 13625: `unlinkNextDrinkEvent` — 結びつきだけ外す（予定そのものは消さない）
- 13630: `renderNdPickModal`
- 13656: `goToNextDrinkEvent` — その予定を予定タブで開く
- 13660: `syncNextDrinkFromEvent` — ① 予定を動かした → 結びついている飲み予定／ケアの日の日付も合わせる。変えたときは「どれを・何日に」を返す
- 13671: `nextDrinkCard` — ウィジェットでもアルコールタブでも同じものを出す（作った予定もそのまま見える）
- 13672: `nextCareCard`
- 13673: `nextOnsenCard`
- 13674: `nextPlanCard`

### 気持ち（外飲みの引き金）の記録と集計（13772行〜）

- 13774: `moodLabel`
- 13775: `logUrge`
- 13776: `urgeMoodCounts`
- 13778: `urgeTriggerCard` — 🔎 飲みに行きたくなる引き金カード（気持ちの集計）。データが無ければnull。アルコールタブに設置
- 13798: `alcLimitDay`
- 13799: `alcLimitWeek`
- 13800: `saveAlcLimit`

### クーリングオフ・タイマー（外飲みの衝動を◯分待つ）（13801行〜）

- 13802: `coolOffRemainMin`
- 13803: `startCoolOff`
- 13804: `clearCoolOff`
- 13806: `coolOffCard` — クーリングオフ状態カード（進行中／経過後）。飲酒タブ・ヴィジェットで使用

## 根本解決の習慣機能（誤魔化さず・我慢に頼らず、普段から習慣づける）（13829行〜）

- 13832: `getLifeVision` — ① なりたい自分／減酒する理由（常に見える動機づけ）
- 13838: `saveLifeVision`
- 13839: `hasLifeVision`
- 13855: `getNightRitual`
- 13859: `saveNightRitual`
- 13860: `ritualDoneOn`
- 13861: `toggleRitualStep`
- 13862: `ritualCompleteOn`
- 13863: `ritualDoneCountOn`
- 13864: `ritualStreak`
- 13867: `getConnectGoal`
- 13874: `getConnectTags`
- 13875: `saveConnectGoal`
- 13876: `isConnectInvest`
- 13879: `upcomingEvents` — 日をまたぐ予定は最初の1回だけ（継続表示ぶんは重複させない）
- 13891: `moveConnectPlanRef` — （予定側は編集してもuidを変えないので、日付だけ追いかければ結びつきは切れない）
- 13900: `dropConnectPlanRef` — 予定を消したとき、その予定を指している🫂つながる予定の参照も片付ける
- 13909: `resolveConnectPlan` — 保存済みつながり予定の参照 {ds,uid} から実際の予定を解決（削除済みならnull）。旧形式(text)はそのまま
- 13910: `connectPlanLabel`
- 13911: `connectCountOn`
- 13912: `connectCountRange`
- 13914: `allConnectLogs` — これまで記録した全つながり（新しい順）。各要素 {ds, t, label}
- 13920: `mondayOfDS`
- 13922: `connectCountThisWeek` — 今週（月曜起点）のつながり回数
- 13924: `connectWeeklyStreak` — つながり目標を「週◯回」達成した連続週数
- 13933: `weeklyReviewStats` — 週次ふりかえり用：直近7日の心の調子（メンタル）平均・引き金トップ・つながり回数

## 動機づけ面談（MI）ベースの機能（13942行〜）

- 13946: `getMotivation` — ① 動機のものさし（重要度・自信度ルーラー）— 日ごとに記録
- 13947: `setMotivation`
- 13949: `motivationTrend` — 直近days日で記録のある重要度・自信度の推移
- 13971: `getCTJournal`
- 13972: `saveCTJournal`
- 13973: `addCTEntry`

### カード：動機のものさし（重要度・自信度ルーラー）（13974行〜）

- 13975: `motivationRulerCard`

### カード：チェンジトーク・ジャーナル（14033行〜）

- 14034: `changeTalkJournalCard`
- 14081: `recentChangeTalk` — 飲みたくなった時に出す“自分の言葉”を数件返す（最近＋ランダム）

### ④ 心の天秤（両価性の整理：飲み続ける/減らす の 良い点・コスト）（14082行〜）

- 14083: `getDecisBalance`
- 14084: `saveDecisBalance`
- 14085: `decisBalanceCard`

### ⑤ 大切にしたい価値（価値と現状のズレ＝MIの中核）（14119行〜）

- 14121: `getMIValues`
- 14122: `saveMIValues`
- 14123: `valuesCard`

### ⑥ 変化の計画書（Change Plan：準備が整ったら1枚に）（14155行〜）

- 14156: `getChangePlan`
- 14157: `saveChangePlan`
- 14159: `changePlanDeclaration` — 変化の計画書から「わたしの宣言」文を生成（未記入ならnull）
- 14161: `declarationCard` — 「わたしの宣言」カード（今日ヴィジェット用）。宣言があれば表示、なければ書くよう促す
- 14189: `applySoberChangePlan`
- 14201: `restorePrevChangePlan`
- 14206: `changePlanCard`

### カード②：飲まない夜のルーティン（毎晩チェック。飲酒という夜の習慣を別の流れに置き換える）（14253行〜）

- 14254: `nightRitualCard`

### カード③：つながり習慣＋週次ふりかえり（孤独＝外飲みの根っこ、を人とのつながりで満たす）（14307行〜）

- 14309: `connectHabitCard` — opts.onOpen：「週次ふりかえりを開く」を押したときの移り方（モード画面から開くときは画面を閉じてから）／opts.peek：プレビュー中は記録のボタンを押せない
- 14544: `goalNodeDone` — 目標ノードが達成済みか（範囲一日目標は当日のdailyDoneで判定）
- 14550: `goalPeriodAchievedCount` — 例：daily → 今日の目標を全部達成した日数、weekly → 週間目標を全部達成した週数。
- 14559: `goalRewardOf` — 🎁 目標に付けたご褒美（trigger {type:'goal', id}）。目標の設定画面から付け外しする
- 14560: `setGoalReward`
- 14566: `removeGoalRewards`
- 14568: `gtSubtreeIds`
- 14571: `rewardStatus` — 旧データ（trigger無し・daysのみ）は連続日数として扱う。
- 14616: `buildScheduleContext` — スケジュール提案の入力コンテキスト（データ部分）を組み立てる
- 14649: `schedColorCtx` — 🎨 予定の色の意味（設定で名前を付けた色だけ）。AI が提案に色を付けるときに使う（v15.93）
- 14651: `schedNormColors` — 提案の色をそろえる：一覧にない色は外す。前の提案で自分で選んだ色は、同じ名前の予定に引き継ぐ
- 14657: `runAISchedule`
- 14672: `aiScheduleChatSend` — スケジュール提案の対話（要望を反映して提案を更新）

### TODOデータ管理（14689行〜）

- 14690: `getTodo`
- 14693: `setTodo`
- 14700: `toggleExclude`

### TODO並び順管理（14709行〜）

- 14710: `getOrderedTodoItems`
- 14720: `moveTodoItem`

### たまにやること（N日/N週/Nヶ月ごとのカスタムTODO）（14730行〜）

- 14731: `saveCustomTodos`
- 14736: `pastVerFor` — 各要素 {until:'YYYY-MM-DD', snap:{...変更前の全フィールド}}。ds<=until の最も内側(=until最小)を採用。
- 14745: `freezePastVersion` — 本日すでに凍結済みなら何もしない（過去は最初の変更前を保つ）。
- 14753: `customTodoCfgFor`

### ⏸ 定期ルーティンの休止（14776行〜）

- 14779: `ctPauseOn` — 期間で持つので、再開しても休止前の記録や間隔の数え方（開始日からの周期）は変わらない。
- 14780: `ctPausedNow`
- 14782: `applyCustomTodoPauses` — まとめて休止・再開（休止の選択→確定から）。保存とAlexaの予約の送り直しは1回だけ
- 14792: `customTodoDue`
- 14830: `dueCustomTodos`
- 14833: `moveCustomTodoDay` — 内容の上書き（時刻・名前・メモ）は引き継ぐ。完了状態は引き継がない（未実施で移動）。
- 14853: `customTodoOccurrence` — 完了/除外済みの過去回は繰り越さない（最新回のみ対象）。
- 14888: `dismissPastUnchecked` — **この完了で除外した日の一覧を返す**（完了を取り消したときに元へ戻すため）。
- 14904: `restorePastSkipped` — 完了を取り消したとき：その完了でまとめて除外した過去回を元に戻す（自分で「除外」した回は触らない）
- 14916: `ctFromDoneOk` — 曜日指定（毎週◯曜）と毎月◯日は日付そのものに意味があるので、カレンダー固定のまま。
- 14924: `reanchorCustomTodo` — 実施した日を新しい起点にする（reschedules に auto セグメントを積む）。直近12件だけ残す
- 14938: `unanchorCustomTodo` — 実施を取り消したら、その日を起点にしたぶんも取り消す（ひとつ前の起点に戻る）
- 14947: `completeCustomTodo` — 実施を記録する（すべての完了はここを通す）。fromDone の項目はこの日を新しい起点にする
- 14954: `completeCustomTodoCarry` — 繰り越しを実施した記録（今日ぶん）を作る。除外した過去回を skipped に残す
- 14959: `uncheckCustomTodo` — 完了の取り消し（チェック式・時間計測式の共通処理）。まとめて除外した過去回も戻す
- 14970: `customTodoTimeFor` — 曜日別の時間（さらに直で分けられる）があれば優先、なければ基本の timeH/timeM。
- 15002: `customTodoSpan` — tt(customTodoTimeForの戻り値)から [startMin, endMin] を得る。終了未設定は既定12分。
- 15011: `customTodoIntervalLabel`
- 15033: `nextCustomTodoDate`

### TODOタブ（15044行〜）

- 15047: `prevDay` — 日付を1日前に戻す
- 15055: `isTodoDone` — 指定アイテムが指定日に完了しているか
- 15071: `calcStreak` — 指定アイテムの連続達成日数（vdの日まで何日連続か）
- 15084: `renderTodo`

### たまにやること（N日/N週/Nヶ月ごと・曜日/シフト連動）タブ（15410行〜）

- 15411: `renderOccasional`

### アルコールタブ（15559行〜）

- 15561: `tastingDetailBox` — お酒の記録の中身（1日の一覧でも、まとめの一覧でも同じ見た目で出す）

### 🍶 お酒の記録の一覧（日をまたいで全部見返す）（15578行〜）

- 15580: `allTastingNotes` — 記録のある1杯だけを集める。{ds, drink, t}
- 15585: `tastingSearchText`
- 15589: `sortTastingNotes`
- 15597: `renderTastingLogCard`
- 15639: `tastingLogBody` — 一覧の中身だけを描き直す（検索を打つたびに画面全体を作り直さないため）
- 15681: `renderAlcohol`
- 15882: `getSoberTime`
- 15896: `removeDrink`
- 15906: `adjustDrinkWater` — 飲酒項目ごとの水分（1単位=100ml=0.1L）を増減し、飲水量(d.water)にも反映
- 15919: `recordEnd`
- 15920: `clearEnd`

### 追加・編集モーダル（15922行〜）

### 🍶 お酒の記録（テイスティングノート）（15923行〜）

- 15936: `tastingOf`
- 15937: `hasTasting`
- 15939: `roundHalf` — 星の値は0.5刻み（0.5〜5.0の10段階）。範囲外・半端な数はここでそろえる
- 15942: `cleanTasting` — 「お酒との近さ」はノンアル（度数0%）のときだけの項目なので、度数が入っていれば落とす。
- 15951: `starsLabel` — 文字で書くときは「★4.5」。0.5刻みなので星の数だけでは半分を表せないため数で添える
- 15952: `nearLabel`
- 15955: `starPicker` — 同じ値をもう一度押すと消す。onPick を渡さなければ表示だけ（読むだけの場所で使う）
- 15974: `renderAddDrinkModal`
- 16130: `renderEditEndModal`

### ログタブ（16149行〜）

### 分析ハブ（サブタブ：日次・週次／睡眠／トレーニング／総合分析／AI分析）（16150行〜）

- 16152: `dayRoutineStats` — その日のルーティン達成状況（除外を除いた実達成率）
- 16163: `heatColor`
- 16172: `overallDoneOnDay` — その日、除外を除く全ルーティンを達成したか
- 16179: `overallSkipDay` — その日のルーティンが全部「除外」だった日（連続には数えない・途切れさせもしない）（v15.108）

### ストリーク（連続達成）＋保護（月1回まで未達成を許容）（16180行〜）

- 16184: `computeStreakProtected` — あれば1回だけ許容して継続（保護日は日数に加算しない）。
- 16201: `currentOverallStreak` — 現在の連続達成（今日が未完了でも「まだ失敗ではない」ので昨日から数える）
- 16207: `bestOverallStreak` — 直近days日での最長連続（保護ルール込み・振り返り用）
- 16219: `maybeCelebrateStreak` — マイルストーン到達をお祝い（達成時に一度だけ）

### 達成ハブ（達成・未来投資）（16228行〜）

- 16229: `renderAchieveHub`

### if-thenプランニングハブ（実行意図：つまずく場面の先手を決めておく）（16239行〜）

- 16240: `renderIfThenHub`

### つながりハブ：つながり習慣＋週次ふりかえり（16249行〜）

- 16250: `renderConnectHub`

### 動機づけ面談（MI）ハブ：動機のものさし＋チェンジトーク・ジャーナル（16260行〜）

- 16261: `renderMotivationHub`

### 未来投資パネル（我慢／未来につながる行動を回数・金額で集計）（16277行〜）

- 16278: `renderInvestPanel`
- 16479: `investSpendCard` — 🎁 貯金を使う（ご褒美で使った額を残高から引く）カード。達成サブタブに設置
- 16520: `renderAchievement`

## 📈 履歴（分析タブ）：睡眠とトレーニングを過去にさかのぼって見る（16721行〜）

- 16724: `miniBars` — 小さな棒グラフ。arr=[{ds,v,t}] を古い順に。zero:true で0起点、false なら最小値の少し下を底にする
- 16747: `histPeriodRow` — 期間の切り替え（7日/30日…）
- 16759: `histStatCells` — まとめの数字を横並びに。cells=[[値,ラベル,色],…]
- 16767: `histChips` — 指標の切り替えチップ

### 🛏 睡眠履歴（16778行〜）

- 16780: `sleepHistBars`
- 16788: `renderSleepHistory`

### 🏋️ トレーニング履歴（16830行〜）

- 16832: `trainHistBars`
- 16839: `goToTrainingDay`
- 16840: `renderTrainHistory`
- 16937: `renderAnalysisHub`
- 16970: `modeStatPeriod` — 未来の日は含めない（1日あたり平均が薄まらないようにするため）。
- 17001: `periodRangeTabs` — 期間の切替タブ（1日／1週間／1ヶ月）と ‹ › のナビ。分析カードで共用する。
- 17008: `periodNavRow`
- 17023: `modeSessionListBox` — 期間の端で切れたセッションは（前から）／（先へ）を添えて、途中で切れていることが分かるようにする。
- 17052: `modeCheckBox` — 🩺 記録の点検：重なりが見つかったら知らせる（直し方は点検画面でひとつずつ選ぶ）。無ければ null
- 17069: `renderModeStatCard`
- 17191: `modeDayMetrics`
- 17202: `modeConditionInsights`
- 17226: `renderModeInsightCard`
- 17255: `renderModeDaySection` — 日別セクション：1日1行の24時間帯（いつどのモードだったか）。タップでその日の内訳を展開。
- 17306: `renderSelfLogCard` — 回数・合計/平均の所要時間・心の調子の before→after・直近のメモを表示する。
- 17362: `renderLog`

### 分析タブ（17465行〜）

### 週次レポート（17466行〜）

- 17468: `renderWeekly` — 週の推移（元・週次分析）。日次ログに統合したので、外枠の余白は持たせない。
- 17641: `renderScoreTrend` — 体調スコアの推移（時系列）カード。30日/12週/12ヶ月で平均スコアの変化を表示
- 17738: `anaBlockOf`
- 17740: `anaScoreModel`
- 17754: `anaDayScore`
- 17755: `anaLogAdj`
- 17757: `anaTCrit` — t分布の両側95%点（表を直線で補間）
- 17763: `anaDesc`
- 17771: `anaLevel`
- 17773: `anaCompare` — 2グループの平均の差（a−b）。ばらつきが0でも割れるよう、分散の下限を 0.25（標準偏差0.5点）に置く
- 17780: `anaLevelChip`
- 17784: `anaSigned`
- 17786: `anaVerdictRow` — 比べた結果の1行（「AはBより +0.8点」＋信頼度）
- 17796: `anaGroupRows` — グループごとの平均（棒）と95%の範囲（細い線）。3件未満の行は薄くして「少ない」と出す。
- 17813: `anaGroupCard`
- 17828: `anaPrevDs`
- 17829: `anaHasDay`
- 17830: `anaShiftOf`
- 17831: `anaModeHoursFirst`
- 17858: `anaFactorDef`
- 17860: `anaInv` — 小さな行列の逆行列（ガウス・ジョルダン）。p は十数個まで
- 17872: `anaDayTable` — 日ごとの表（y＝その日の体調、x＝各要因）。days を指定すると直近その日数だけ
- 17885: `anaModel` — リッジ回帰。戻り値 {n, effects:[{k,label,icon,how,unit,beta,se,t,level,eff,effSe,nObs,impact}], re…
- 17939: `anaBestModel`
- 17965: `anaThreshold` — 差がいちばんはっきりする値を探す。たくさんの値を試すぶん偶然の差が出やすいので、t を 1.25 で割って厳しめに判定する。
- 17981: `anaThresholdText`
- 17987: `anaEffectText` — 1行の説明（「1時間多く眠ると +0.8点」）
- 17992: `anaFoods` — 品目が多いほど偶然大きな差が出るので、両側4日以上ある品目だけ・差は日数に応じて小さめに見積もる（×n/(n+6)）。
- 18010: `anaFoodCard`
- 18040: `saveAnaChanges`
- 18041: `addAnaChange`
- 18046: `removeAnaChange`
- 18047: `anaChangeResult`
- 18065: `anaSummaryText` — AI に渡す「アプリで計算した分析結果」（AI には解釈と提案だけを頼み、傾向の読み取りはこちらの計算に揃える）
- 18100: `anaChangesCard`
- 18146: `anaNightModeMins` — 夜の時間帯（ds-1 の 18:00〜ds の 6:00）に重なったモードの分数
- 18151: `anaDayModeMins`
- 18153: `anaModesFrom`
- 18154: `anaWdAt`
- 18155: `anaCraveMax`
- 18186: `anaRecentDays`
- 18188: `anaDrivers` — 手前の原因：結果を「〇〇」にして同じ仕組み（リッジ回帰・信頼度）で調べる
- 18195: `anaChangePoint` — 変わり目：直近180日の〇〇の推移で、前後の平均の差がいちばんはっきりする日を探す（前後14日以上・t を2で割って厳しめに）
- 18226: `anaDriverValText`
- 18234: `anaFit` — 汎用の当てはめ（結果 y を列 X で説明）。列は標準化してリッジ（λ=1）。戻り値は列ごとの係数（元の単位あたり）と標準誤差
- 18251: `anaMediators` — 途中の変化（経路）の候補：その日の気分・飲酒欲求・体調状態（その日の記録のうち、その状態が付いた割合）
- 18267: `anaMediation` — a＝〇〇が途中の変化に与える影響、b＝途中の変化が体調に与える影響（〇〇もそろえる）、間接効果＝a×b（Sobel の標準誤差で信頼度）
- 18291: `anaByBlock` — 効く時間帯：時間帯ごとの体調（補正済み）を結果にして同じ要因で当てはめ、〇〇の効果を比べる
- 18303: `anaWhy` — なぜ？の中身を1回分まとめて計算（行を開いたときだけ・キャッシュ）
- 18312: `anaAskWhyAI` — 🤖 一般的な仕組み（AI）：記録で確かめたことはアプリが出し、AI には「一般に知られている仕組み」だけを書いてもらう
- 18327: `anaWhyBox` — 行を開いたときの「なぜ？」の表示
- 18394: `anaFactorDetail` — 行をタップすると、その要因のグループ別の平均（詳しい内容）が開く。
- 18408: `anaRankingCard`
- 18476: `renderAnalysis`
- 18814: `aiTagChip`
- 18815: `renderAIAnalysisCard`
- 18867: `buildAnalysisContext` — 総合分析の入力コンテキスト（データ部分）を組み立てる（初回分析・対話で共有）
- 18892: `buildModeContext` — AIに渡す「生活モード（時間の使い方）」の要約。1日平均・構成比・目標達成・日別内訳。
- 18916: `runAI`
- 18952: `aiAnalysisChatSend` — 総合分析の対話（データを踏まえた自由な質問応答）

### AIに質問（単体チャット）：アプリ内データを幅広く参照して事実ベースで答える（18966行〜）

- 18976: `qaNorm` — ④ 質問に期間（先月・9月・先週の土曜…）があれば、その期間の1日ごとの記録を詳しく渡す（qaRange）。
- 18979: `qaDsOf`
- 18983: `evRemindOf` — 時刻の無いもの（終日の予定・TODO・目標・時刻なしの定期ルーティン）は今までどおり時刻：remind={t:"HH:MM", note?}
- 18987: `fmtRemindBefore`
- 18989: `remindNorm` — 形をそろえる：relative＝「◯分前」の形（時刻だけの古い印は、予定の開始時刻 startMin との差にする）／そうでなければ時刻の形
- 18998: `remindBox` — o.defT()＝時刻の形で印を付けたときに入れる時刻・o.key＝どの欄か（data-remindkey）
- 19042: `ctRemindStarts` — 1つでもあれば「予定の時間／◯分前」で選べる。全部同じ時刻ならその時刻を返す（違えば null＝日によって変わる）
- 19049: `ctRemindRelative`
- 19050: `ctRemindStart`
- 19052: `remindStored` — 保存する形（メモが空なら note を持たない）。印なしは undefined（項目ごと消える）。relative＝◯分前の形で持つ
- 19054: `evRemindLabel`
- 19056: `qaEvText`
- 19060: `qaRecordDays`
- 19068: `qaRecords`
- 19107: `qaKeywords` — それが無いときだけ、ひらがなのかたまりを助詞で区切って使う
- 19120: `qaSearch`
- 19139: `qaRange` — 質問の期間：今日・昨日・今週・先週・今月・先月・今年・去年・M月・M月D日・M/D・N日前・N週間前・Nヶ月前
- 19163: `qaHitLine`
- 19165: `qaHitsBox` — 根拠の一覧（回答の下）：タップでその日へ。予定はその日の予定、ほかは日記
- 19185: `qaDateLine`
- 19215: `buildQAContext`
- 19241: `aiQAChatSend`
- 19263: `renderAIHub` — ✨は蓄積データからの総括、💬は個別の疑問。順に並べると「まず全体、次に深掘り」で読める。
- 19269: `renderAIQACard`
- 19282: `renderAIChat` — AIチャットUI（分析・スケジュール共用）

## エクスポート・インポート（全データ対応）（19310行〜）

- 19315: `downloadJSON` — iPhone の Safari は、押した直後に URL を消すと保存されないことがあるので、少し待ってから消す
- 19321: `exportData`
- 19325: `exportDataInner`
- 19333: `buildBackupPayload` — バックアップの中身（手動の書き出しと ☁️ConoHa 同期で共通）

## ☁️ ConoHa 同期（v15.69）：第1段階＝自動でサーバに預ける／第2段階＝別の端末（PCなど）で読み込む（19415行〜）

- 19422: `getSyncCfg`
- 19423: `setSyncCfg`
- 19424: `syncReady`
- 19425: `syncDefaultDevice`
- 19427: `syncMarkDirty`

### 双方向の同期（v15.70）：項目ごとの「最後に変えた時刻」を持ち、両方の端末で変えたときは新しいほうを残して混ぜる（19434行〜）

- 19439: `syncUnits` — 時刻は端末ごとに _syncstamps（{ユニット:変えた時刻}）。消したユニットも消した時刻を残す（消したことも新しいほうが勝つ）。
- 19458: `syncElKey` — 一覧の1件を見分ける鍵：uid → t（記録した時刻）→ 中身そのもの（食べたものの名前など）
- 19460: `syncElTime` — 一覧の並び：時刻のあるものは時刻順（翌日のものは後ろ）、ないものは入れた順
- 19465: `syncBuild` — ユニットから中身を組み立て直す（syncUnits の逆）
- 19484: `getSyncStamps`
- 19485: `saveSyncStamps`
- 19488: `syncStampNow` — 前に見たときと比べて、変わった・消えたユニットに今の時刻を付ける（はじめては基準を覚えるだけ）
- 19498: `syncStampSoon`
- 19500: `syncDupSig` — 重複を見分けるしるし：種類・名前と時刻（時刻のない記録は重複を見ない）
- 19508: `syncArchKey` — 年ごとに ConoHa に置いている年の記録のユニットか（logs / dailies / todos / modeLog の日付から）
- 19509: `syncMerge`
- 19531: `_hex`
- 19533: `syncDeriveKeys` — 合言葉 → 暗号の鍵（端末の中だけ）とサーバに見せる値。どの端末でも同じ合言葉なら同じ値になる
- 19539: `syncAesKey`
- 19541: `syncStreamBytes`
- 19543: `syncEncode` — 形式："HS1"＋圧縮(1)/なし(0)＋IV(12)＋暗号文
- 19550: `syncDecode`
- 19557: `syncFetch`
- 19562: `syncErrMsg`
- 19564: `syncUpload` — 今のデータを送る。force＝別の端末の新しいデータがあっても、この端末の内容で上書きする（前の版はサーバに残る）
- 19591: `syncMeta`
- 19593: `syncDownload` — サーバのデータ（id があればその版）を取ってきて、中身を返す
- 19601: `syncMergeFromServer`
- 19618: `syncApply` — asChange＝この端末の変更として扱う（過去の版に戻したとき：戻した所に今の時刻を付けて、次に送ると他の端末でも勝つ）
- 19636: `syncPullInteractive`
- 19650: `syncPutArchive` — 年ごとに書き出した記録（アーカイブ）を ConoHa にも預ける（版とは別の、消えない場所。暗号化は同じ）
- 19660: `syncListArchives`
- 19661: `syncGetArchive`
- 19667: `syncViewRemote` — ConoHa の過去の版・年ごとの記録を「見るだけ」で開く
- 19673: `syncMergeArchiveInteractive`
- 19681: `fmtSyncTime`
- 19683: `syncAutoTick` — 毎分：変更があってから2分たったら送る（失敗が続くときは5分あける）
- 19692: `syncCheckRemote` — 開いたとき・画面に戻ったとき：サーバの方が新しければ読み込む（この端末に送っていない変更があれば聞く）
- 19708: `syncPeriodicCheck`

## 📨 Claude からの提案（限定書き込み・v15.78）：Muse が propose.php に置いた暗号化され…（19725行〜）

- 19733: `propUrl`
- 19734: `propFetch`
- 19738: `propLoad`
- 19739: `propSave`
- 19740: `getPropCache`
- 19741: `getPropDone`
- 19742: `markPropDone`
- 19744: `propPeriodKeyOk` — 期間キーがアプリの形か（pkParse で読めて、中身も正しい）
- 19755: `_propStr`
- 19756: `_propInt`
- 19758: `propCheckOp` — 1つの op を確かめて、受け付ける項目だけにした形を返す（だめなら {err}）。dup＝もうあるので反映しない
- 19808: `propShopDup` — 買物リストに同じ文面の、まだ買っていない項目があるか
- 19810: `propValidate` — 提案全体を確かめる → {ok, ops:[{op,dup}], reason, err}
- 19823: `propRefresh` — サーバの保留中の一覧を見て、新しい提案を取ってくる（同期のついで）
- 19847: `propItems` — 表示用：今のデータで確かめ直した提案の一覧（反映待ち）と、読めない・形が違うもの
- 19853: `propPickedColor` — 🎨 提案の予定に自分で選んだ色（提案ID→操作の番号→色。端末の中だけ・決めたら消す）（v15.94）
- 19854: `propDecide`
- 19896: `propDeleteBad`
- 19903: `propOpText` — 提案の1つの操作を読みやすく
- 19913: `proposalsCard` — ホームの「📨 Claude からの提案」カード（反映待ちがあるときだけ）
- 19954: `renderSyncPanel` — ⚙設定のカード
- 20073: `importData`
- 20096: `backupSummary`
- 20109: `applyBackupPayload` — バックアップの中身を今のデータに反映する（手動の読込と ☁️ConoHa から読み込むで共通。今のデータは上書き）

### バックアップの閲覧（読み取り専用・現在のデータは上書きしない）（20191行〜）

- 20193: `viewBackupFile`
- 20203: `viewBackupPayload` — バックアップの中身を「見るだけ」で開く（今のデータは保存も上書きもしない）。ファイルからと ☁️ConoHa から（過去の版・年ごとの記録）で共通
- 20258: `exitBackupView`
- 20267: `renderAddNapModal`
- 20316: `renderAddAwakeModal`
- 20358: `recentMedNames` — 過去に記録した薬名（よく使う候補）
- 20365: `renderAddMedModal`
- 20415: `renderTemptationModal` — 🚪 外に飲みに行きたくなったら押す「踏みとどまりボタン」
- 20549: `renderAddEjacModal`
- 20611: `renderEditSessionModal`
- 20662: `renderCustomTodoModal`
- 20960: `renderEditCheckTimeModal`

### 🕒 モードの時間を直すモーダル（20993行〜）

### 🕒 モードの時間を挿入するモーダル（20996行〜）

- 20998: `openModeInsert` — 記録し忘れた時間を後から埋めたり、長いモードの途中に別のモードを差し込む。
- 21011: `renderModeCheckModal` — 🩺 モードの記録の点検：見つかった問題をひとつずつ、どう直すか選ぶ
- 21082: `renderModeInsertModal`
- 21170: `openModeTimeEdit`
- 21179: `renderModeTimeModal`
- 21309: `renderEditTimerModal`

## 起動（21360行〜）

- 21449: `updateNowLine` — 現在時刻ラインだけを再描画なしで自動更新（30秒ごと）
