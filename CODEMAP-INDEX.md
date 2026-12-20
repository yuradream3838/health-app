# CODEMAP-INDEX — health.html の関数・区切りの一覧（自動生成）

> **手で直さない。** `node tools/codemap-index.js` で作り直す（v15.143 時点・トップレベルの関数 1280 個）。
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
- 1245: `migrateOldSchedule` — 旧「予定」タブ（v8.3）のデータを新モデルへ移行

### 保存の共通ヘルパー（失敗を検知してユーザーに通知）（1276行〜）

- 1281: `safeSet`
- 1305: `flushStorage`
- 1311: `saveStorage`
- 1319: `getDaily`
- 1322: `setDaily`
- 1329: `getLog`
- 1332: `setLog`

## HTML生成ヘルパー（1344行〜）

- 1346: `h`
- 1367: `div`
- 1368: `btn`
- 1369: `span`
- 1370: `txt`
- 1372: `clockField` — 時刻入力（時計タイプ <input type=time>）。h:m を表示し、変更時 onSet(H,M) を呼ぶ。
- 1381: `workEndAbsH` — 実際の勤務の退勤（その日の0時からの時間・h）。「退勤は翌日」か、退勤が出勤以前なら翌日（＋24h）（v15.91）
- 1382: `workTimeField`

## BACグラフ（Canvas）（1391行〜）

- 1394: `bacGraphCard` — 📊 血中アルコール推移のカード（アルコールタブと🍶飲みモードで共通）。opts.noCfg＝体重・性別の設定を出さない
- 1487: `renderBACChart`

## 画面描画（1651行〜）

- 1657: `innerScrollViewKey` — 箱は「content からの位置（子の番号の並び）」で見分ける。別の画面に移ったときは戻さない（一番上から）
- 1658: `keepInnerScroll`
- 1675: `followActiveDay` — 自分で別の日を開いているときは動かさない
- 1683: `overlayChecks` — #root の外に出す全画面のお知らせの見回り（描画の最後。モードの全画面のときも・v15.122）
- 1688: `render`
- 1847: `updateHeaderDynamic`

### ヘッダー（1883行〜）

- 1885: `headerModeStrip` — ヘッダーの「今のモード」帯（日付の上に常時表示）。タップでそのモードの画面、🔀で切替画面。
- 1920: `renderHeader`
- 2032: `prevDate`
- 2039: `nextDate`

### ウィジェットの表示項目（ユーザーが表示/非表示を選べる）（2047行〜）

- 2073: `getWidgetSections`
- 2074: `wSecOn`
- 2075: `saveWidgetSections`
- 2077: `widgetOrder` — 表示順（保存済みの順＋未登録の新項目は末尾）
- 2084: `saveWidgetOrder`
- 2085: `moveWidgetSection`
- 2086: `widgetSectionLabel`

## 就寝リズム（就寝ドリフト対策）（2088行〜）

- 2091: `getSleepGoal`
- 2092: `saveSleepGoal`
- 2093: `sleepTol`
- 2094: `cdLeadMin`
- 2095: `windLeadCommon`
- 2097: `windLeadForShift` — v15.107：直ごとの寝支度リード（sleepGoal.windLeadByShift={s1,s2,off,off2}・無い直は共通）
- 2098: `windLeadMin`
- 2100: `sleepGoalByShift` — 睡眠目標が直別か（byShift または 連動先の睡眠パターンがbyShift）
- 2102: `bedTimeForShiftKey` — 各直の就寝時刻 {H,M}（連動パターン→byShift設定→共通の順）
- 2107: `bedTimeCommon`
- 2109: `syncWindPattern` — 寝支度パターンの時刻を「就寝目標−リード」へ自動同期（直別なら各直で）
- 2123: `sleepNightDay` — 就寝の「夜」を所有する日：午前中（0〜11時）はまだ前夜の続きなので前日を指す
- 2124: `windTargetNightMin`
- 2125: `windCountdownMin`
- 2126: `toNightMin`
- 2127: `bedFloatToNightMin`
- 2128: `fmtHM`
- 2130: `sleepTargetForDate` — その日の就寝/起床目標（直別が有効ならその日のシフトで、無ければ共通）
- 2136: `bedTargetNightMin`
- 2138: `recentBedNights` — 直近days夜の実就寝（夜基準分＋その夜の目標とのズレdev）。昨夜(=昨日のbedTime)から過去へ
- 2140: `bedDrift` — ドリフト（目標より遅い方向のズレdevが増えている＝diffが正）
- 2146: `bedStreak` — 目標±許容内に寝た連続夜数（その夜の目標で判定）
- 2148: `bedCountdownMin` — 今夜の就寝までの分（負=超過）。今日のシフトの目標で
- 2149: `windDownAt`
- 2153: `startWindDown` — 新しく記録したときだけ true を返す。
- 2162: `saveWindDownTime` — 0〜11時の指定は「その夜の翌日」＝日付をまたいだ深夜として扱う。
- 2174: `openWindEdit` — 🛏 寝支度の時刻を編集するUIを開く（いまの記録値を初期値にする）
- 2178: `goToSleepSettings`
- 2180: `sleepRhythmSettingsCard` — 就寝リズムの設定カード（設定画面に配置）。目標の入力フォーム
- 2263: `sleepRhythmCard` — 就寝リズムカード（full=生活記録：推移まで／compact=ウィジェット）※設定は設定画面
- 2389: `backupDaysAgo` — 最終バックアップからの経過日数（未実施は null）

## 🌙 睡眠前モード（寝支度を始めると全画面で起動する専用画面）（2396行〜）

- 2401: `routineGroupItems` — 指定グループ（例 "night" / "morning"）に割り当てたルーティン項目を、ルーティンと同じ並び順で返す
- 2408: `itemModes` — 表示するモードは複数選べる（modes:[…]）。mode は先頭のモード（旧版との互換のため一緒に持つ）
- 2409: `setItemModes`
- 2410: `routineItemsForMode`
- 2416: `routineModeSections` — 未所属の項目は最後に「その他」としてまとめる。 -> [{key,title,color,items}]
- 2429: `windDownChecklistItems`
- 2431: `toggleTodoQuick` — 汎用の「完了/未完了」トグル（チェック式・タイマー式の両対応。睡眠前モード用の簡易版）
- 2449: `sleepModeTick` — 時計を1分ごとに更新（睡眠前モード起動中のみ）
- 2454: `exitSleepMode`
- 2456: `sleepModeEntryCard` — 睡眠前モードの入口カード（寝支度中〜就寝記録まで表示）
- 2469: `renderSleepMode`

## 🧭 セルフモード（気分・状態の切り替え支援）— 睡眠前モードの汎用版（2603行〜）

## 🕒 ライフモード（常に1つの生活モードに属し、時間を記録する）（2616行〜）

- 2647: `isCareMode` — ケアモード（時間は計測するが「いつもの生活」ではないモード）かどうか
- 2648: `getLifeModes`
- 2654: `migrateModeOrder`
- 2666: `migrateSeikatsuMode`
- 2694: `saveLifeModes`
- 2695: `lifeModeDef`
- 2697: `migrateLifeModes` — 既存の保存済みモード一覧に、新しい既定モード（朝/飲み/睡眠前など）を不足分だけ補完
- 2699: `getModeLog`
- 2703: `saveModeLog`
- 2704: `currentModeSession`
- 2705: `currentLifeModeKey`
- 2708: `dayCutoffH` — 就寝を記録し忘れた場合の安全弁として、フォールバック時刻（既定12:00＝正午）以降は当日にする。
- 2711: `activeDay` — 起床を記録しないままでも、dayCutoffH（既定12時）を過ぎたら当日にする
- 2718: `nightDayOf` — その時刻の「夜」の日（就寝・中途覚醒を持つ日）と「朝」の日（起床を持つ日）。正午より前は前の晩の続き
- 2719: `wakeDayOf`

### 🔊 Alexa連携（2720行〜）

### 名前付きトリガー（2730行〜）

- 2732: `getAlexaTriggers` — 「照明を落とす」のように名前を付けて1つ作っておき、モード・予定・就寝目標などから選ぶ。
- 2733: `getAlexaModes`
- 2734: `getAlexaSleep`
- 2735: `alexaTrigger`
- 2736: `alexaTriggerReady`
- 2737: `newAlexaTriggerId`
- 2738: `addAlexaTrigger`
- 2739: `setAlexaTrigger`
- 2740: `removeAlexaTrigger`
- 2746: `saveAlexa`
- 2751: `migrateAlexaHooks` — 旧い形（モードごとにURLを直接持っていた）を、名前付きトリガーへ移す
- 2767: `alexaRelayUrl`
- 2768: `alexaUsingRelay`
- 2770: `alexaCall` — 叩く。done({ok,msg,body,status,blind}) で結果を返す（そのまま叩くときは blind=true＝結果が分からない）
- 2793: `alexaFireMode` — モードに入ったとき。起動直後の自動復帰では鳴らさない（開くたびに鳴ってしまうため）
- 2803: `switchLifeMode`
- 2812: `noteWakeOnLeaveSleep` — 夜中に🏠生活などへ一時的に移っただけ（トイレ等）では起床にしない（そのあと睡眠へ戻ることがあるため）
- 2822: `recordSleepAwakening` — 夜中に目が覚めて落ち込み・さみしいモードを使った時間は、眠れていない時間だから。
- 2881: `awakeDayOf` — 中途覚醒は「その夜の日」（就寝と同じ日）に持つ（v15.34。以前は目が覚めた朝の日）
- 2884: `noteAwakeOnCareEnter` — 手で先に押してあればそちらを使う。睡眠へ戻ると上で締め、朝などへ出たら起床なので消す。
- 2898: `getModeGoals` — モード別の「1日の目標時間（分）」。0/未設定なら目標なし
- 2899: `saveModeGoals`
- 2902: `modeGoalOf` — 古い形（数値ひとつ＝これ以上）もそのまま読めるようにしておく。
- 2908: `modeGoalMin`
- 2909: `modeGoalMax`
- 2910: `setModeGoal`
- 2917: `modeGoalStatus` — 目標に対していまどうか。以上／以下のどちらを外しているかまで返す
- 2923: `modeGoalLabel`
- 2929: `nonCareModes` — 既定モードにできるのは「いつもの生活」側のモードだけ（ケアは除く）
- 2930: `getDefaultMode`
- 2934: `modeUsesTags`
- 2935: `getModeTags`
- 2940: `saveModeTags`
- 2941: `currentModeTag`
- 2944: `setCurrentModeTag` — そこまでの時間を前のタグのまま残すため、セッションをその場で区切って新しく始める。
- 2952: `modeTagTotalsForDay`
- 2958: `modeTagTotalsForRange`
- 2959: `setDefaultMode`
- 2960: `ensureActiveMode`
- 2962: `gohomeComplete` — 帰宅ルーティン（gohomeグループ）が全て完了しているか。項目が無ければ完了扱い
- 2963: `endLifeMode`

### 🕒 モードの時間を直す（2964行〜）

- 2971: `modeSessionBounds` — その境目を動かせる範囲と、一緒に動く隣のセッションを返す
- 2989: `setModeSessionTime` — 実際に動かす。範囲外なら理由を返して何も変えない

### 🛏 寝支度スタート ↔ 🌙睡眠前モードの開始 を同じ時刻に保つ（2997行〜）

- 3002: `nightDayOfTs` — その時刻が「どの夜のもの」か。正午より前は前日の夜（深夜＝その夜の続き）
- 3004: `sleepprepSessionForNight` — その夜の睡眠前モードのセッション（いちばん新しいもの）
- 3010: `syncWindDownFromMode` — モードの開始を直した → 寝支度スタートも同じ時刻にする
- 3020: `syncModeFromWindDown` — 前後のモードとぶつかって動かせなかったときは、その理由を返す（記録自体は残す）
- 3037: `insertModeSession` — 終わりが「いま」に届くときは、その挿入が進行中のモードになる。
- 3071: `mergeAdjacentModes` — 隣が同じモードになったらつなげ、1秒未満の切れ端は捨てる（無駄な切り替えを残さない）
- 3088: `deleteModeSession` — 消したのが進行中なら、前のモードが進行中に戻る。

### 🕒 モードの記録の点検（3101行〜）

- 3110: `modeFixDefault`
- 3112: `modeOverDays` — 1日の合計が24時間を超えている日
- 3121: `modeLogProblems`
- 3147: `applyModeLogFixes` — 選んだ直し方を当てる。choices={問題id:選択肢}（省略は既定）。返り値＝直した件数
- 3183: `zeroModeSessions` — 1分未満で終わっている記録（一覧で「0分」に見えるもの）をまとめて消す
- 3184: `cleanupZeroModes`
- 3203: `resolveModeTime` — 0時をまたぐモード（睡眠など）でも「前日にする」のような操作が要らない。
- 3216: `nextModeAfter` — このモードを終えたら次に入るモード（ボタンに行き先を出すために使う）
- 3226: `nextModeLabel`
- 3228: `prevNonCareSession` — 進行中セッションより前にいた「ケアでない」モード（ケアを終えたら元いた生活へ戻すために使う）
- 3234: `finishLifeMode` — モードを終了する。次モードが決まっていればそこへ自動で切り替える（決まっていなければ既定モードへ戻る）
- 3248: `isPeek` — 時間は記録されず、モードを終える/切り替える操作はプレビュー中は出さない。
- 3249: `closePeek`
- 3255: `peekDisabled`
- 3265: `careQuickRow` — ケアを終えると直前のモードへ自動で戻るので、押しても居場所は失われない。
- 3284: `peekBanner`
- 3298: `openLifeMode`

### 自動切替（勤務シフト起点。手動切替は次の境界まで優先）（3318行〜）

- 3319: `autoModeKey`
- 3326: `saveAutoState`
- 3328: `autoModeTick` — 実行：勤務境界をまたいだら自動でモードを切替。true を返したら再描画が必要

## 🔔 セルフスイッチ・ナッジ（今の状態に合わせて切り替えを提案）（3348行〜）

- 3351: `getWakeGoal`
- 3352: `saveWakeGoal`
- 3353: `wakeGoalMinsFor`
- 3354: `moodCheckMin`

### 🔔 通知（切り替え提案）の項目と設定（3355行〜）

- 3379: `nudgeDef`
- 3381: `fmtMinLabel` — 分 → 「90分」「3時間」「1時間30分」
- 3382: `getNudgeRules`
- 3387: `nudgeOn`
- 3389: `nudgeNum` — その項目の時間設定（分）。未設定なら既定値
- 3394: `setNudgeNum`
- 3401: `setNudgeOn`
- 3403: `sleepNudgeLead` — 就寝の提案を出し始める「目標の何分前から」。未設定なら就寝リズムのカウントダウンに合わせる
- 3405: `quietHours` — 端末通知を鳴らさない時間帯（バナーは出る）。from==to なら無効
- 3406: `inQuietHours`
- 3411: `notifyRepeatMin`
- 3412: `nudgeCfgPayload`
- 3413: `applyNudgeCfg`
- 3414: `saveNudgeCfg`
- 3416: `canNotify` — 端末通知（ローカル通知）。サーバなしのためアプリ起動中/バックグラウンド中のみベストエフォート
- 3417: `requestNotify`
- 3421: `fireNudgeNotification`
- 3430: `nudgeNotifyTick` — 「通知を出さない時間帯」の間は鳴らさない（アプリ内のバナーは今までどおり出る）
- 3442: `getNudgeState` — 当日・トリガー別の snooze/dismiss/answered 状態
- 3443: `saveNudges`
- 3444: `nudgeR`
- 3445: `nudgeActive`
- 3446: `snoozeNudge`
- 3447: `dismissNudge`
- 3450: `mealKeyFromTitle`
- 3456: `mealRoutineDone`
- 3458: `scheduledMealsForDay` — その日の予定から食事の予定時刻を集める（同じ食事は最も早い予定を採用）。{key,startMin,label}[]
- 3466: `currentMealDue` — 予定時刻を過ぎて未記録の食事があれば返す（予定時刻〜+2時間の間だけ提案）
- 3473: `evalNudges` — 全ルールを評価して最優先の1件を返す（なければ null）
- 3500: `afterMoodRecorded` — （絵文字5択だった頃と同じしきい値。1〜10 のうち 4以下＝落ち込み、10＝たかぶり）
- 3506: `nudgeBanner`
- 3537: `modeTotalsForDay`
- 3539: `modeTotalsForRange` — 複数日のモード別時間を合算（キー→ミリ秒）
- 3543: `modeSessionsForRange` — 合計は modeTotalsForRange と一致する。
- 3558: `modeSegmentsForDay` — その日(0〜24時)を、選択していたモードで切り出したセグメント。予定タブの色帯と日別集計で共用。
- 3569: `routineItemSec` — ルーティン項目の当日の計測秒（タイマー式：セッション/開始終了の合計。実行中は現在まで加算）
- 3572: `openRoutineTimeEdit` — モード画面からルーティンの記録時刻を直す（タスクタブと同じ画面を開く。vd はモード画面の日＝state.rtEditVd）
- 3583: `rtTimeChip` — 「7:30 ✏️」のような小さい時刻ボタン（押すと時刻を直す画面）
- 3585: `routineItemRow`
- 3653: `lifeTick`
- 3655: `renderModeSwitcher` — フルスクリーン：モード切替画面（生活モード＋ケアモード＋編集）
- 3702: `renderModeEditor`
- 3757: `notifyNumField` — ①全体のON/OFF ②端末通知 ③通知を出さない時間帯・再通知の間隔 ④項目ごとのON/OFFと時刻・分
- 3765: `nudgeRuleCard` — 1項目ぶんのカード（ON/OFF＋その項目の時間設定）
- 3818: `renderNotifyPanel`
- 3826: `renderNudgeConfig`
- 3882: `addWaterGlass` — 💧 水を1杯（0.2L）足す。モード画面のボタンはどれもこれを使う
- 3886: `waterLogOf` — 合計（daily.water・L）は今まで通り持つ（日記・栄養・分析はそのまま）。明細の無い今までの分は「合計−明細の合計」として扱う
- 3887: `waterNowMin`
- 3888: `waterEffT`
- 3889: `waterTotMl`
- 3890: `waterSetTot`
- 3891: `waterAdd`
- 3895: `waterRemove`
- 3897: `waterMinus` — −：いちばん新しい「その場で押した」記録から減らす（明細が無ければ合計だけ減らす）
- 3903: `waterSetTime` — 飲んだ時刻を直す（v15.140）：その時刻の1件にする（あとで入れた分の時間帯も、直した時刻にそろえる）
- 3904: `waterFmtT`
- 3905: `waterL`
- 3907: `waterSummaryText` — 見出しに出す一言：最後に押した時刻・今日の回数・あとで入れた分
- 3911: `addWaterL`
- 3914: `waterWorkSpan` — 仕事の時間帯（その日の0時からの分）：勤務の実績があればそれ、無ければ予定の勤務
- 3918: `waterPrepOf` — 残りを入れると「飲んだ量＝準備した量−残り」を、あとで入れた分（back・prepUid つき）として明細に残す（入れ直すと、その1件を直す）
- 3919: `waterPrepAdd`
- 3920: `waterPrepRemove`
- 3922: `waterPrepDrank` — v15.141：残りは保存せず「準備した量 − つながる明細（prepUid）の合計」で出す。飲むたび・残りを入れるたびに1件ずつ明細に残す（上書きしない）
- 3923: `waterPrepRest`
- 3924: `waterTagPrep`
- 3926: `waterPrepDrink` — その場で準備した水から飲んだ（100ml）
- 3929: `waterPrepSetRest` — 残りを入れる：前の残りとの差を、今回飲んだ分として1件足す（減っていなければ、新しい分から減らす）
- 3938: `waterPrepText`
- 3940: `waterPrepRows` — 普通の飲水画面（モード画面・日記）に出す：準備した水ごとに残りと「🧴 100ml 飲んだ」
- 3952: `waterNavRow` — 3つのボタン：🕘 あとで ／ 🧴 準備した水 ／ 📋 明細
- 3956: `openWaterModal`
- 3957: `renderWaterModal`
- 4052: `waterWorkAskCard` — 仕事のあとの声かけ：仕事が終わってから6時間以内で、仕事中の水をまだ入れていなければ、ウィジェットに出す
- 4069: `appendModeWater` — 💧 飲水量（v15.110）：どのモード画面にも同じ行を出す（保存先は日記の飲水量 daily.water と同じ）
- 4084: `openAddDrink` — 🍺 飲み物の追加画面を開く（アルコールタブと同じ）。nextDay＝翌日扱いで記録する（深夜0時すぎの基準日ずれ）
- 4089: `openFoodFor` — ・品目名の一覧（foods）に無くても、食事ごとの記録（foodLog）にある品目は選んだ状態にする
- 4096: `openFoodRecord`
- 4098: `foodMerge3` — 自分の変更（開いた時点 base → 画面の draft・sel）を、いまの記録 cur に重ねる。返す {log, foods}
- 4112: `foodRebase` — 記録画面を開いている間に同期などで記録が変わったら、画面の中身を最新に合わせ直す（自分の変更は残す）

### 🧘 瞑想タイマー（🛋休息モード）（4120行〜）

- 4128: `timerVibrate`
- 4129: `medChime`
- 4136: `medStart`
- 4144: `medStop`
- 4145: `medFinish`
- 4151: `medEnsureTick`
- 4161: `openEditDrink` — 飲み物の記録を編集画面で開く（アルコールタブ・🍶飲み/🍻外飲モードの一覧で共通・v15.131）
- 4162: `drinkRecordList`
- 4181: `meditationTimerCard`
- 4202: `lifeActionBtn`
- 4204: `lifeRoutineChecklist` — 指定した項目リストを1枚のチェックリストカードとして描画（見出し・達成数・合計時間つき）
- 4219: `ctShowModes` — v15.108：「表示するモード」（ct.showModes）を選んだものは、そのモードに出す（選んでいなければ既定モード）
- 4220: `ctInMode`
- 4221: `customTodosForMode`
- 4242: `modeCustomTodoRow` — 定期ルーティンの1行（チェック式＝✓トグル／時間計測式＝▶開始・⏹停止）。予定タブにあったものと同じ操作。
- 4302: `appendModeRoutines` — そのモードに割り当てられたルーティンを、まとめごとのカードにして inner に追加する
- 4316: `appendModeCustomTodos` — 🔁 定期ルーティン（このモードに割り当てた分）をカードにして追加
- 4327: `modeTagPicker` — 🏷 モードのタグを選ぶカード（交流モードなど）。その場で追加・改名・削除もできる。
- 4365: `renderLifeScreen` — 背景のグラデーションは上が半透明なので、下に #0b1120 を敷いて後ろのアプリ画面が透けないようにする
- 4511: `getSelfChecksCfg`
- 4516: `saveSelfChecksCfg`
- 4518: `selfChecklistCard` — モードのチェックリスト（表示＋その場編集）。チェック状態は state.selfChecks に添字で保持（モード起動ごとにリセット）
- 4555: `getSelfModeLog`
- 4556: `saveSelfModeLog`
- 4558: `enterSelfMode` — resume=true（既に進行中のモードを開き直した）のときは、経過時間・チェック・待ちタイマー・メモ・気分を引き継ぐ
- 4571: `selfModeStartAt` — 開き直しやアプリ再起動でもリセットされないようモードセッションの開始時刻を使う。
- 4577: `exitSelfMode` — opts.keepMode＝モードの時間は終わらせない（このあと自分で次のモードを選ぶとき。選んだ時点で朝の時間が終わる）
- 4604: `leaveSelfScreen` — ヘッダーの現在モードバーからいつでも戻ってこられる。
- 4608: `selfModeTick`
- 4612: `breathingGuide`
- 4623: `selfCondHour` — 記録先は基準日(activeDay)の「現在の時刻」。
- 4627: `selfCondDay` — 「前日の同じ時刻」（＝24時間前）に入ってしまうため、ここでは必ず実際の日付を使う。

### 💓 脈拍（任意）：数字を入れるか、15秒のタイマーで測る（4628行〜）

- 4633: `pulsePhaseAt`
- 4634: `pulseStart`
- 4635: `pulseStop`
- 4636: `pulseEnsureTick`
- 4648: `pulseValid`
- 4650: `tempValid` — 🌡 体温（任意・v15.117）：34.0〜42.0℃、0.1刻み。体調記録（logs[].temp）に保存。脈拍と同じく時間ごとの記録画面とモード画面の体調カードの両方に出す
- 4651: `tempField`
- 4667: `pulseField` — cur＝いまの値（回/分 or null）、onSet(v)＝値を入れる、key＝どの入力欄か、pal＝色
- 4720: `selfCondRecorded` — その時間に体調の記録があるか（体調記録タブで入れた分も含む）
- 4726: `selfCondBuf` — 入力中の下書き（日付＋時刻が変わったら既存の記録から作り直す）
- 4741: `appendModeCondition` — どのモード画面でも同じ体調記録カードを出す。その時間に記録があれば1行の記録済み表示にする。
- 4747: `selfCondDoneRow` — 記録済みの時間は入力欄を出さず、1行の記録済み表示（✏️で修正できる）
- 4768: `selfConditionCard`
- 4843: `selfActionBtn`
- 4845: `ejacRows` — 💧 射精の記録：一覧の取得と、記録/編集モーダルの起動・削除。生活記録とエロモードで共用。
- 4851: `openEjacModal` — 0時を過ぎていると今の時刻は基準日の「翌日」にあたるので ON にして渡す（飲み物の追加と同じ扱い）。
- 4860: `deleteEjac`
- 4869: `ejacSectionForMode` — 🔥エロモード内の「射精の記録」セクション（記録画面を開く／一覧／編集・削除）
- 4897: `renderSelfMode`
- 5066: `bigExitBtn` — opts.pick＝記録して終えたら、決まったモードへは移らず「モードを選ぶ」画面を開く（☀️朝モード）

### ウィジェット（今日の予定＋ルーティンをまとめて素早く確認・チェック）（5073行〜）

### 🌙 前日から続いている計測（v15.109）（5075行〜）

- 5078: `todoTimerOpen` — その日の分をまだ始めていない（除外もしていない）ときだけ、前日の「計測中」を引き継いで見せる。
- 5079: `todoTimerDay`
- 5087: `todoOpenStart`
- 5088: `stopTodoTimerOn`
- 5091: `ctTimerDay`
- 5099: `ctTimerRec` — 表示用の記録（前日から続いていれば前日の記録の写し＋_carryFrom）

### ⏱ 計測中のルーティン・定期ルーティン（v15.108）（5100行〜）

- 5102: `runningTimers` — 今日と前2日のうち、計測中のもの（ルーティンのタイマー式・定期ルーティンの時間計測式）。日をまたいで続いているものも拾う
- 5116: `stopRunningTimer`
- 5121: `runningTimersCard`
- 5137: `renderWidgetView`
- 5524: `exitWidget`

### 今日タブ（5526行〜）

- 5527: `renderToday`

### 🌙 中途覚醒を睡眠と同じ「時刻の欄＋今」で記録する（5539行〜）

- 5543: `newAwakeUid` — 同じ日の中で重ならない uid（同じミリ秒に自動と手入力が重なっても取り違えないように）
- 5544: `openAwake`
- 5545: `awakeSpanMins`
- 5546: `setAwakeStart`
- 5552: `setAwakeEnd`
- 5561: `awakeRange` — 夜の通し分（その朝の前日 0:00 起点。12時より前は朝の側）。中途覚醒の重なりを調べるのに使う
- 5562: `awakeFromRange`
- 5567: `mergeAwakeInto` — まとめた記録は先にあった方の uid を引き継ぎ、ケアから入った印（modeLabel）はどれかに付いていれば残す。

### 💤 昼寝も中途覚醒と同じ「時刻の欄＋今」（v15.105）：寝た時刻だけ入れると「記録中」（open:true・mins:0）、起きた時…（5578行〜）

- 5579: `openNap`
- 5580: `setNapStart`
- 5585: `setNapEnd`
- 5591: `cancelOpenNap`
- 5592: `cancelOpenAwake`
- 5593: `awakeTimeRow`
- 5614: `buildSleepSections` — 睡眠関係のセクション（睡眠・就寝リズム・中途覚醒・昼寝）。生活記録から【睡眠】サブタブへ分離

### 🛏 夜ごとの睡眠（分析→睡眠の履歴で使う）（5764行〜）

- 5769: `sleepLogNight`
- 5791: `sleepLogNights` — 直近n夜（今夜から過去へ）。今夜はまだ就寝前のことがあるので、記録があるときだけ含める
- 5797: `sleepLogSummary` — 平均などのまとめ（記録のある夜だけで計算）
- 5811: `sleepLogBand` — 1夜ぶんの帯（18:00〜翌12:00）。就寝→起床を塗り、中途覚醒は抜き、寝支度と就寝目標の印を出す
- 5837: `sleepNightJumpDS` — 行をタップしたときの行き先もその朝に合わせる。まだ朝が来ていない夜（今夜）は就寝日のまま。
- 5839: `sleepNightRow` — 夜ごとの1行（分析→睡眠の履歴）
- 5875: `sleepLogLegend`
- 5879: `goToSleepHistory`
- 5880: `renderSleepPanel`
- 5896: `renderDailyPanel`
- 6104: `renderSummaryCard`

### 目標タブ（6134行〜）

- 6136: `getGoalKey`
- 6155: `goalPeriodLabel`
- 6174: `saveGoalTree` — 目標ツリー（年間目標→下位目標へ掘り下げる階層構造）
- 6175: `gtNewId`
- 6177: `gtFind` — 再帰探索：id のノードと親配列を返す
- 6187: `gtCollectByPeriod`
- 6195: `dailyGoalStart` — 一日目標の複数日対応：dailyEnd があれば periodKey の日付〜dailyEnd の各日に表示。完了は日ごと(dailyDone)。
- 6196: `isRangeDaily`
- 6197: `gtDailyActive`
- 6198: `gtCollectDaily`
- 6201: `gtCollectPeriodlessActive` — 予定タブ・今日ヴィジェットに「今やるべき具体目標」として表示するため。{node, anc}（ancは連動元の期間目標）。
- 6212: `dailyGoalDone`
- 6213: `setDailyGoalDone`
- 6215: `setGoalDone` — 目標の達成状態を切替。達成時は達成時刻(doneAt)を記録し、予定の「実績」に達成マーカーとして表示できるようにする。
- 6219: `openGoalAsEvent` — fromGoal等の紐付けは一切しないため、予定を実績化しても目標は達成にならず、目標を達成しても予定は消化されない。
- 6237: `goalEvents` — 🎯 その目標から作った予定（単発＋繰り返し）。予定側の goalId で結びつく

### 🎯目標の期間 ↔ その目標から作った予定の日付 を連動させる（6246行〜）

- 6250: `daysBetweenDS`
- 6252: `shiftLinkedEvent` — 予定1件を delta 日ずらす（単発はscheduleの中で移動、繰り返しは開始日をずらす）
- 6270: `syncGoalFromEvent` — 日次＝その日に、週間〜年間＝その日を含む期間に。変えたときは新しい期間のラベルを返す
- 6289: `syncEventsFromGoal` — ② 目標の期間が変わった → その目標から作った予定も同じ日数だけずらす。動かした件数を返す
- 6305: `goalEventTimeLabel` — 予定1件の時間ラベル（終日／繰り返しも扱う）
- 6312: `goToGoalEvent` — その予定を予定タブで開く（日ビュー・その日付へ）
- 6317: `dailyRangeLabel`
- 6319: `goalScheduleTargetDate` — 目標を予定化する際の初期日付：期間目標はその期間内なら今日、未来の期間なら開始日
- 6330: `goalScheduleBtn` — 📅 予定に追加。すでにこの目標から予定を作ってあれば、ボタンではなく**その予定の日付**を出す（タップでその日へ）

### 🎯 目標の達成判定（アプリ内でここ1本に統一する）（6344行〜）

- 6353: `goalRule` — （やっていない日を「やった」ことにしないため）。
- 6362: `goalAchieved`
- 6373: `goalGauge` — 進捗ゲージ（直下の子で数える）。子が無ければ null
- 6385: `migrateGoalRules` — ルール自体は「自分で判定」に寄せる（勝手に未達成へ戻さない）。
- 6400: `goalIsRollup` — ゲージで表す目標か（子があり、かつ自分で判定するのでないもの）＝週次などの積み上げ型
- 6402: `goalRuleChooser` — 達成ルールの選択UI（下位目標を作るときと、目標の編集画面の両方で同じものを使う）
- 6419: `goalPeriodRange` — periodKey → 日付範囲 {start,end}
- 6430: `countLinkedRoutineDone` — 連結した習慣（ルーティン/定期ルーティン）の期間内の実施回数
- 6446: `linkedRoutineNames` — 連結習慣の名前一覧
- 6450: `buildGoalCoachContext` — AIコーチ用：目標ツリーを階層・期間・進捗・連結習慣つきで文字列化
- 6467: `gtCollectByPeriodCarry` — same-type の periodKey は同一プレフィックスなので文字列比較で前後判定できる。
- 6481: `pkParse` — periodKey（例 quarterly_2026-Q1）の解析・表示・生成
- 6490: `pkLabel`
- 6499: `pkShort`
- 6509: `pkDefault` — 期間タイプ選択時の既定 periodKey（親の年に合わせ、閲覧中の日付を基準に）
- 6523: `migrateGoalsToTree` — 旧・期間別の自由記入目標(state.goals)を目標ツリーへ一度だけ移行する
- 6542: `gtAddChild`
- 6548: `gtUpdate`
- 6549: `gtDelete`
- 6552: `goalSortDate` — 下位目標の並び替え用の日付キー（期間の開始日。期間なしは末尾）
- 6554: `sortedGoalChildren` — 子目標を日付順に並べる（同日は元の順序を維持＝安定ソート）
- 6555: `renderGoalTreeNode`
- 6613: `renderGoalTreeModal`
- 6852: `renderGoalTree`
- 6887: `renderGoals`
- 6996: `renderGoalPeriodModal` — 期間別カードのヘッダーをタップ → その期間の目標一覧（編集・追加）

### 目標履歴モーダル（7071行〜）

- 7072: `renderGoalHistory`

### 目標履歴編集モーダル（7145行〜）

- 7146: `renderGoalEditModal`
- 7209: `renderKondo`
- 7362: `renderCravingGraph` — 飲酒欲求（時間別）グラフ。閲覧のみ（入力は体調記録の各時間から）。アルコールタブに表示。
- 7389: `doFetchWeather`

### スコア記録モーダル（7442行〜）

- 7443: `openScoreModal`
- 7451: `renderScoreModal`

### 🍽 食べたものの一覧（自分で編集できる）（7529行〜）

- 7532: `defaultFoodCats` — 記録（daily.foods）は品目の「名前」の配列なので、一覧から消しても過去の記録はそのまま残る。
- 7534: `getFoodCats` — 既定の一覧は「まだ一度も保存していないとき」だけ使う。自分で変えた一覧が常に優先で、空にしても初期の内容は戻さない
- 7535: `saveFoodCats`
- 7536: `foodCatOf`
- 7537: `foodDaysWith`
- 7539: `addFoodItem` — 追加：空・同名（どのカテゴリでも）は受け付けない。戻り値はエラー文（""＝成功）
- 7546: `renameFoodItem` — 名前を変える。past=true なら過去の記録の名前も変える（同じ食べ物として続けて数えるため）
- 7563: `removeFoodItem`
- 7567: `setFoodEmoji`
- 7572: `moveFoodItem`
- 7576: `addFoodCat`
- 7581: `setFoodCat`
- 7582: `removeFoodCat`
- 7583: `moveFoodCat`

### 食材選択モーダル（7588行〜）

- 7589: `foodInput`
- 7595: `foodMiniBtn`
- 7601: `foodAddRow` — 編集モードの品目の追加欄

## 🍽 水分・栄養の「今の目安」（v15.44）（7614行〜）

- 7702: `foodRefKey`
- 7704: `foodNutriRefOf`
- 7716: `getFoodNutri`
- 7717: `saveFoodNutri`
- 7719: `foodNutriOf` — 1人前の値（自分で入れた値 → 最初からの目安 → 食品成分表の目安（名前で探す）→ なし＝未設定）
- 7720: `setFoodNutri`
- 7722: `nutriBody` — 体重（体組成の最新 → 飲酒の設定の体重 → 60kg）と基礎代謝
- 7725: `nutriTrainHours` — その日のトレーニングの時間（🏋️トレーニングモードの時間）
- 7727: `getNutriGoal` — 1日の目標を自分で決めた項目（state.nutriGoal＝{w,p,f,c,fib}。入れていない項目は体重からの自動）
- 7728: `saveNutriGoal`
- 7729: `setNutriGoal`
- 7730: `nutriAutoTargets`
- 7738: `nutriPctOf`
- 7739: `nutriTargets`
- 7751: `setNutriGoalPct`
- 7752: `setNutriGoalKcal`
- 7753: `setNutriGoalMode`
- 7756: `nutriIntake` — log を渡すと保存前の下書き（食べたものの記録画面）で数える
- 7771: `drinkCarbG`
- 7774: `nutriNowMin` — その日の「0時からの分」（0時を過ぎた夜は1440以上）
- 7776: `nutriDayFrame` — 起床・就寝目標（分）と食事の時刻
- 7786: `nutriPace` — 今の目安：水分（ml）と栄養（1日の何割か＋次の食事）
- 7796: `foodNotesOf` — 品目に付けたメモ（その日の foodLog の note。食事ごとに違えば「・」でつなぐ）と、メモつきの表示名（v15.106）
- 7797: `foodWithNote`
- 7798: `foodDraft`
- 7801: `newFoodLogUid`
- 7806: `foodMealTimes`
- 7811: `foodMealNearest`
- 7814: `foodMealOf`
- 7816: `foodMealT` — 記録に入れる t：区分の目安の時刻。ただし今日の記録で目安がまだ先なら今の時刻（食べたから記録する＝もう「とった」量に数える）
- 7818: `foodMealNextFree` — 同じ品目を別の食事でも食べた（2行目以降）ときの区分：いつもの区分がまだ使われていなければそれ、使われていれば次の食事から空いているもの
- 7821: `foodMealDefault` — 新しく選んだ品目の区分：🍺飲みモードの上から開いたら晩酌、ほかは今の時刻にいちばん近い食事（基準日が今日でなければ夕食）
- 7824: `foodDraftAdd` — meal を渡せばその区分で（渡さなければ foodMealDefault）
- 7825: `fmtFoodT`
- 7827: `foodNutriEditor` — 品目の栄養（1人前あたり）を直す欄
- 7845: `nutriRow` — 水分・栄養の1行（とった量／今の目安・バー・1日の量）。ウィジェットと日記の💧飲水量で共通
- 7862: `nutriCard`

### 🕰 しばらく食べていないもの（7919行〜）

- 7922: `foodLastEatenMap`
- 7923: `foodStaleList`
- 7929: `foodDaysAgoLabel`
- 7931: `foodNutriFolded` — 食べたものの「今の栄養」（たんぱく質・脂質・炭水化物・食物繊維。ウィジェットと同じ1行ずつ）。log＝保存前の下書き
- 7932: `foodNutriNow`
- 7945: `foodStaleLine` — モード画面の1行：しばらく食べていないもの（上位5品）。タップで食べたものの記録を開く
- 7953: `scaleFoodUnit` — 1人前の単位を量に合わせて（例：「1パック(45g)」×1.5 →「1.5パック(68g)」・「1/2個(70g)」×2 →「1個(140g)」・「100g」×1.5 →「150…
- 7964: `foodCatFoldSet` — 食べたものの記録：分類ごとの畳み（畳んだ分類をこの端末に覚える）
- 7965: `foodCatFolded`
- 7966: `setFoodCatFolded`
- 7967: `renderFoodModal`
- 8138: `saveFoods`

## 予定タブ（日・週・月・やること・買物）（8151行〜）

- 8158: `getDefaultColor`
- 8159: `setDefaultColor`
- 8162: `colorNameOf`
- 8165: `getColorLabels` — 色に付ける意味（例：食事・運動）。{ "#hex(小文字)": "ラベル" }
- 8166: `setColorLabel`
- 8167: `colorPickerRow`
- 8184: `saveSchedule`
- 8187: `saveRepeatEvents`
- 8190: `saveTasks`
- 8195: `parseDS` — 日付ユーティリティ
- 8196: `fmtDS`
- 8197: `addDays`
- 8199: `mdLabel` — 共通の整形ヘルパー（各所でインライン定義していた重複を集約）
- 8200: `hhmm`
- 8203: `getNightAwakeMins` — ds の朝までの夜（＝前日の夜）の中途覚醒の合計分。中途覚醒は夜の日（前日）に持つ

### 🛌 眠りの質（主観・1〜5）とひとことメモ（8204行〜）

- 8208: `sleepQualOf`
- 8209: `sleepQualDef`
- 8210: `sleepQualColor`
- 8212: `setSleepQual` — 同じ評価をもう一度押したら取り消し（押し間違いをその場で消せるように）
- 8213: `sleepNoteOf`
- 8214: `setSleepNote`
- 8216: `dreamOf` — 💭 夢。起きた直後ほど覚えているので、睡眠モードの画面からも書けるようにする（保存先は質と同じ朝の日付）
- 8217: `setDream`
- 8220: `sleepNoteField` — 🛌 眠りの質の「ひとことメモ」（日記→睡眠と睡眠モードの画面で同じものを使う）
- 8228: `dreamField`
- 8237: `sleepQualPicker` — 評価を選ぶボタンの並び（睡眠タブでも睡眠の履歴でも同じものを使う）。sm=小さい版
- 8253: `getNightSleepHours` — その日の朝に起きた睡眠(＝前日の就寝→当日の起床)の時間数（中途覚醒を差し引いた実睡眠）。未記録は null
- 8260: `migrateFoods` — 旧食材「ヨーグルト・乳酸菌飲料」を「乳酸菌飲料」に置き換え
- 8271: `migrateSleepModel` — 旧睡眠(sleepStart=就寝/sleepEnd=起床、同日)を新モデル(bedTime=当夜就寝/wakeTime=当朝起床)へ移行
- 8289: `repeatMatches` — 繰り返し予定が指定日にマッチするか
- 8316: `daySpanInclusive` — 2つの日付（YYYY-MM-DD）間の日数（含む両端）：同日=1
- 8317: `getEventsForDate`
- 8341: `repeatLabel` — 繰り返しタイプのラベル
- 8354: `itemAbsSpan` — 日跨ぎ対応：予定/実績の絶対分スパン（endNextDay または 終了<開始 で翌日へ延長）
- 8363: `crossOwnerSeg` — 所有日(vd)に表示する部分：[start, min(1440,end)]
- 8365: `crossTailSeg` — 翌日にまたがった尾部：[max(0,start-1440), end-1440]（開始が翌日の実績は翌日側で正しい開始時刻に）
- 8369: `goalActualsForDate` — 通常目標は node.doneAt、範囲一日目標は dailyDone[vd] のタイムスタンプを達成時刻に使う。
- 8387: `getRoutineOverride` — ルーティン実績ブロックの「その日だけの表示名・メモ」上書き（所有日DD＋グループキーで管理）
- 8388: `setRoutineOverride`
- 8389: `clearRoutineOverride`
- 8390: `routineOverrideTitle`
- 8392: `actualNoteOf` — 実績（睡眠・飲酒など、専用の編集を持たないブロック）へのメモ。日付＋キーで管理
- 8393: `setActualNote`
- 8394: `openActualMemo`
- 8395: `renderActualMemoModal`
- 8413: `getActualActivities`
- 8638: `openAddEvent` — 予定の新規追加（時刻タップからも利用）
- 8652: `openRoutineActualEdit` — ルーティン実績ブロックの「その日だけ」表示名・メモを編集
- 8660: `renderRoutineActualEditModal`
- 8697: `openActualEdit` — 実績（予定外の突発的な行動を含む）の追加・編集
- 8720: `renderActualModal`
- 8809: `ctClipToVd` — 計測の区間 [開始, 終了（無ければ今）] のうち、日 vd にかかる分を、その日の0時からの分で返す。かからなければ null
- 8812: `getPlannedExtras` — 左（予定）列に出すパターン由来のブロック（シフト計画＋パターン予定）
- 8883: `dayOccupancy` — 予定追加モーダルで「その日の予定・空き時間」を確認するために使う。excludeUidの予定は除外（編集中の自分自身）。
- 8909: `effectivePattern` — 「この日以降で時間を変更」（過去はそのまま）: p.reschedules の中で from<=ds の最新セグメントを適用
- 8925: `patternTimesFor` — どの日に掛かっていたかを調べるために使う）
- 8956: `patternCoversDay` — 予定の描画とまったく同じ計算をして、0時をまたぐぶんだけを「前日分」として扱えるようにする。
- 8966: `openPatternEdit` — パターン予定ブロックのタップ → 編集モーダル
- 8972: `timeField` — 自由入力の時刻フィールド（HH:MM）
- 8980: `renderPatternEditModal`
- 9184: `renderPlanCustomTodoModal` — 予定に出ている定期ルーティンをタップ → この日のみ削除など
- 9416: `padBody` — 汎用サブタブハブ（サブバー＋本文）
- 9417: `renderSubHub`

### 日記ハブ（生活記録・体調記録・アルコール）（9435行〜）

## トレーニング：体組成記録（写真から自動入力・推移）＋ ルーティン連動（9437行〜）

- 9446: `getBodyComps`
- 9447: `saveBodyComps`
- 9448: `bodyCompsSorted`
- 9449: `latestBodyComp`
- 9450: `prevBodyComp`
- 9451: `upsertBodyComp`
- 9452: `removeBodyComp`
- 9454: `parseJSONLoose` — ゆるくJSONを取り出す
- 9455: `bcNum`
- 9457: `fileToDownscaledBase64` — 画像を縮小してbase64（data:接頭辞なし）に
- 9459: `extractBodyCompFromPhoto` — 写真から体組成をAIで読み取り→確認フォームへ
- 9473: `openBodyCompForm`
- 9474: `renderBodyCompModal`

### ルーティンのトレーニング（timer/multi）連動（9499行〜）

- 9500: `trainingRec`
- 9501: `trainingSessions`
- 9502: `trainingMinutes`
- 9503: `gymVisited`
- 9504: `gymCountThisWeek`
- 9505: `gymCountThisMonth`
- 9507: `bcTrendChart` — 体組成の推移ミニ折れ線（metric）

### ワークアウト（種目/マシン・重量・回数・セット）。日次に保存（9524行〜）

- 9525: `workoutsOn`
- 9526: `setWorkouts`
- 9527: `addWorkout`
- 9529: `allWorkouts` — 全履歴（日付つき・新しい順）
- 9531: `workoutNames` — 種目名の一覧（最近使った順）
- 9533: `lastWorkout` — その種目の直近記録（今日vd以外の最新、無ければ全体の最新）
- 9535: `bestWorkout` — 最高の負荷：重量がいちばん重い回（同じ重量なら回数×セットが多い回）
- 9537: `woTotalReps` — 回数×セット（セットが無ければ1セット）
- 9539: `bestVolumeWorkout` — 最高の回数：回数×セットがいちばん多い回（同じなら重い回）

### 有酸素（ランニングマシン等：速度km/h・時間min・距離km）。日次に保存（9541行〜）

- 9543: `cardioOn`
- 9544: `setCardio`
- 9545: `addCardio`
- 9546: `allCardio`
- 9547: `cardioNames`

### タイマー式有酸素：区間(segment)ごとに速度を保持し、距離は速度×時間から自動計算（9548行〜）

- 9549: `cardioRunning`
- 9550: `cardioSegSeconds`
- 9551: `cardioSegDistanceKm`
- 9552: `fmtSecMS`
- 9554: `cardioLive` — 進行中セッションの現在値（最終区間は開始時刻から現在までを加算）
- 9563: `startCardio`
- 9565: `_cardioCloseLastSeg` — 進行中セッションの最終区間を閉じる（経過秒を確定）
- 9566: `cardioChangeSpeed`
- 9567: `stopCardio`

## 🌙 寝支度の時間のポップアップ（v15.104）：寝支度の時刻（就寝目標 − 寝支度にかける分＝windTarget…（9569行〜）

- 9577: `nightGateToggle` — ポップアップの一覧の1行をタップ：済み ⇄ まだ（v15.119）。ルーティンは睡眠前モードと同じ toggleTodoQuick、定期ルーティンは完了／取り消し（計測中なら止め…
- 9587: `nightGateItemsBox` — ポップアップの「今夜のルーティン」（タップでチェック。押すたびにこの部分だけ作り直す）
- 9605: `nightGateItems` — ポップアップに出すルーティン（その夜の分）：毎日のルーティンはいつも、定期ルーティンはその夜に該当する（繰り越し含む）ときだけ
- 9617: `getNightGateCfg`
- 9619: `saveNightGateCfg`
- 9620: `nightGateRec`
- 9621: `setNightGateRec`
- 9623: `nightGateDue` — いま出すか：寝支度の時刻を過ぎて（5時間以内）、まだ始めていない・寝ていない・例外にしていない・延長中でない
- 9631: `nightGateCheck`
- 9640: `nightGateShow`
- 9666: `renderNightGatePanel` — ⚙設定のカード
- 9709: `windDownAtFor`

## 🔁 定期ルーティンのお知らせ（v15.120）：選んだ定期ルーティンは、その日の開始時刻になったら全画面のお知らせを…（9711行〜）

- 9717: `getCtGateCfg`
- 9719: `saveCtGateCfg`
- 9720: `ctGateItemCfg`
- 9721: `ctGateRec`
- 9722: `setCtGateRec`
- 9724: `ctGateDue` — いまお知らせを出す回（いちばん早く始まったもの）。無ければ null
- 9741: `ctGateCheck`
- 9752: `ctGateShow`
- 9781: `gateItemsPicker` — 📋 お知らせに一緒に出すルーティンを選ぶ（ルーティン＋定期ルーティン）。items＝[{t:"item",id}｜{t:"ct",uid}]、onSet(新しい items)、…
- 9801: `renderCtGatePanel` — ⚙設定のカード

## 🔒 体調ロック（v15.100）：体調が悪いとき（体調の点数が低い・睡眠が短い・ケアのモード中）は、（9833行〜）

- 9841: `getLockCfg`
- 9843: `saveLockCfg`
- 9844: `getLockLog`
- 9845: `addLockLog`
- 9846: `lockUnlockedUntil`
- 9848: `lockReasons` — いまロックがかかる理由（無ければ空）
- 9857: `lockActive`
- 9859: `lockGate` — 止めて考える画面（#root の外に出すので、どの画面の上でも出る）。opts={kind,label,proceed,hold?}
- 9885: `lockStatus` — いまの状態：off（設定でOFF）／clear（条件なし）／locked（停止中）／unlocked（理由を書いて解除中）。key は変わったかどうかを見るため
- 9890: `lockStatusPopup` — ヘッダーの「🔒 停止中」を押したとき：何が止まっているか・理由・解除の取り消し・設定へ
- 9909: `shopHoldLeft`
- 9911: `renderLockPanel` — ⚙設定のカード

## 🧘 ヨガ・ストレッチ（動画で運動・v15.98）：YouTube の動画を流しながら、その時間を記録する。（9937行〜）

- 9942: `stretchOn`
- 9943: `setStretch`
- 9944: `ytIdFromUrl`
- 9946: `getYtFavs`
- 9947: `saveYtFavs`
- 9948: `ytFavTouch`
- 9951: `stretchSeconds` — 区間の合計（秒）。開いている区間は「いま」まで
- 9953: `stretchRunning` — 計測中の記録（前日から続いていることもある）
- 9954: `stretchUpd`
- 9955: `stretchSegOpen`
- 9956: `stretchSegClose`
- 9957: `stretchIsOn`
- 9959: `startStretch` — 始める（videoId なし＝動画なしで、すぐ計測を始める）
- 9968: `finishStretch` — 終えて記録する（1分未満は残さない）

### プレイヤー（#root の外）（9976行〜）

- 9978: `ytLoadApi`
- 9983: `ytDockEl`
- 9986: `ytDockPad`
- 9990: `ytDockClose`
- 9992: `ytDockOpen`
- 10027: `cardioTickFn`
- 10028: `lastCardio`
- 10029: `bestCardioDist`

### 🏋️ トレーニング履歴（分析タブ）（10030行〜）

- 10032: `trainDay` — 1日ぶんのトレーニングを1つにまとめる。ボリューム＝重量×回数×セットの合計
- 10044: `trainDays` — 直近n日のうち、記録のある日だけ（新しい順）
- 10045: `trainHistSummary`
- 10052: `workoutsByName` — 期間内の種目別まとめ（回数の多い順）。items は新しい順
- 10067: `woLabel` — 1回ぶんの表示（40kg × 10回 × 3セット）
- 10069: `caLabel` — 有酸素1本ぶんの表示
- 10076: `renderTrainingPanel`
- 10371: `renderDiaryHub`

### タスクハブ（TODO・目標・やること・買物）（10385行〜）

- 10386: `renderTaskHub`

### 設定タブ：ルーティン設定パネル（10397行〜）

- 10398: `routineTypeOf`
- 10399: `renderRoutinePanel`

### 設定ハブ（ルーティン設定・出力・読込）（10511行〜）

- 10512: `renderShiftPanel`
- 10573: `renderPlanPatternPanel`

### 表示（文字サイズ）（10787行〜）

- 10789: `getFontScale` — インラインpx指定が多いため、アプリ全体を一律ズームして拡大する方式。
- 10790: `applyFontScale`
- 10791: `setFontScale`
- 10793: `renderColorLegendPanel` — 🎨 色の意味（凡例）：各色に「食事」などの意味を付ける。カラーピッカーに表示される。
- 10817: `renderDisplayPanel`

### 機能一覧（目次）（10832行〜）

- 10876: `renderFeatureIndexPanel`
- 10904: `renderModeSettingsPanel`
- 10930: `goToNotifySettings` — 設定画面の「🔔 通知」を開く

### 設定画面：各項目をたためるようにする（10931行〜）

- 10934: `getSettingsOpen` — 見出しをタップで開閉できるようにし、閉じているときは中身を外す。開閉状態は保存する。
- 10941: `saveSettingsOpen`
- 10942: `isSettingOpen`
- 10943: `openSetting`
- 10945: `renderRecordStartPanel` — 📅 記録の開始日の設定カード（v15.112）
- 10959: `collapsibleSetting`
- 10975: `alexaShareLinkWarn` — よくある貼り間違い：Alexaアプリの「共有リンク」はルーティンを起動しない（QRコードのページが出るだけ）
- 10982: `alexaStatusHint` — 宛先が返した番号から、次に見るところの見当をつける
- 10991: `alexaShareLinkBody`
- 10997: `alexaTestResultBox` — テストの結果。返事が長いので消えるトーストではなく、画面に残して全部読めるようにする
- 11034: `copyText` — 文字列をコピー（クリップボードが使えないときは選択してもらう）

### ⏰ 時刻で鳴らす（サーバに予約を預ける）（11042行〜）

- 11046: `alexaRefOf`
- 11049: `alexaPlanItem`

### 🔇 特定の日・特定の回だけ鳴らさない（11056行〜）

- 11059: `getAlexaMute` — 日ごとに止めた日は、モードに入ったときの呼び出しも止める。過ぎた日付は保存のときに捨てる。
- 11060: `pruneAlexaMute`
- 11061: `alexaDayMuted`
- 11062: `alexaItemMuted`
- 11063: `setAlexaDayMute`
- 11064: `setAlexaItemMute`
- 11066: `alexaReservations` — サーバに預けるのは、止めていないものだけ
- 11068: `alexaReservationsAll` — これから ALEXA_PLAN_DAYS 日ぶんの「鳴らす予定」を作る（古い順・止めたものも含む）
- 11103: `alexaPlanHash`
- 11105: `alexaSyncPlan` — サーバへ預ける。中身が前と同じなら送らない
- 11130: `alexaServerStatus` — 🩺 サーバーの状態（預かっている予約・最後に時報が動いた時刻・最近の記録）。URL や認証は返ってこない
- 11145: `alexaSrvOutdated`
- 11150: `alexaFmtMin`
- 11152: `alexaRecentInterval` — 最近の時報の間隔（直近3回の差の真ん中）。サーバーの interval は直近12回の真ん中なので、cron を直してもしばらく古い間隔のまま
- 11157: `alexaCronHealth`
- 11172: `alexaSrvBox`
- 11218: `alexaMuteSection` — 🔇 日ごと・1件ずつ止める画面（⏰ 時刻で鳴らす の中）
- 11270: `alexaMaybeSyncPlan` — 起動後と1分ごとの見回りから呼ぶ（変わっていなければ何も送らない）
- 11272: `alexaRefPicker` — トリガーを選ぶ小さな部品（予定・就寝・定期ルーティンで共用）。値は {t,lead} か null
- 11293: `renderAlexaPanel` — 🔊 Alexa連携の設定。トリガーを作り、モード・予定・就寝目標などから選ぶ
- 11482: `renderSaveHistoryPanel` — 🕘 最近の保存（直前10件）。いちばん新しいものから1つずつ戻せる。
- 11512: `renderSettingsHub`

### 予定・タスクの横断検索（11571行〜）

- 11574: `collectSearchItems` — パターン／目標／TODO）を示して、その設定画面へ直接ジャンプできる。
- 11646: `searchNorm` — 検索用に文字をそろえる（v15.115）：全角/半角・大文字/小文字・カタカナ/ひらがな・空白の違いを無視
- 11647: `searchMatch`
- 11648: `renderScheduleSearch`
- 11706: `renderScheduleHub`
- 11733: `routineSetAllDone` — パターン予定に連動したルーティン（セット/単体）が完了しているか（グレーアウト判定用）
- 11741: `normLinkName` — 絵文字・記号・空白は無視して、文字と数字だけで完全一致を見る。
- 11742: `autoLinkRoutine`

### パターン予定の「この日は非表示」↔ 連動ルーティンの「除外」を揃える（11750行〜）

- 11753: `patternLinkedItemIds` — 対応づけは連動ルーティン（明示・自動どちらでも）。起床・就寝・シフト連動は対象外。
- 11760: `patternsLinkedToItem`
- 11762: `patternRoutineDay` — 連動ルーティンが記録される日（planBlockDone と同じ決め方）。非表示中でも求められるようにする
- 11772: `syncPatternHideToRoutines` — パターンを非表示／戻したら、連動ルーティンの除外も合わせる
- 11785: `syncRoutineExcludeToPatterns` — まとめ連動は「全部の項目が除外されたら非表示」（1つでも戻れば表示に戻る）。
- 11801: `patternLinkDone`

### ✓ 実績に出さずに「やった」印だけ付ける（11811行〜）

- 11815: `planDoneKey` — 通常の予定＝uid、パターン予定＝所有日(ovDate)に patternUid を記録する。
- 11821: `planDoneDay`
- 11822: `isPlanMarkedDone`
- 11826: `setPlanMarkedDone`
- 11834: `eventReflected` — 通常の予定が実績に反映済みか（実績に fromEventUid=この予定 のレコードがあるか）
- 11840: `planBlockDone` — 定期ルーティン=所有日でチェック済み／シフト=勤務時間入力／パターン=連動ルーティン完了／通常の予定=実績に反映済み
- 11863: `planRefPassed` — endMin は表示上の終了（日跨ぎでクリップ済み）。終日は日付が変わるまで過ぎない扱い。

### 日スケジュール（予定 vs 実際・0〜24時）（11873行〜）

- 11874: `renderDaySchedule`
- 12372: `attachScheduleGestures` — 予定タブ「日」のジェスチャー：単一指の左右スワイプで前後日、2本指ピンチで1時間の高さ調整

### 週カレンダー（12420行〜）

- 12421: `renderWeekCalendar`

### 月カレンダー（12505行〜）

- 12506: `renderMonthCalendar`

### やることリスト（重要度×緊急度マトリクス）（12550行〜）

### ✅ TODO：「やること」と「やりたいこと」を分けて持つ（12551行〜）

- 12558: `todoKindOf`
- 12559: `todoKindDef`
- 12560: `todoListOf`
- 12562: `getTodoSecOpen` — 開閉状態（両方ともたためる。閉じても件数は見える）
- 12569: `saveTodoSecOpen`
- 12570: `toggleTodoSec`
- 12572: `todoDraft` — 追加欄の入力は「やること」「やりたいこと」で別々に持つ
- 12577: `renderTaskMatrix`
- 12584: `todoSectionCard`
- 12649: `todoItemBox` — TODO 1件ぶんの箱（やること・やりたいこと どちらも同じ中身）

### 買物リスト（食品／消耗品／欲しい物 でタグ分け・内容編集可）（12796行〜）

- 12798: `shopCatOf`
- 12799: `shopCatLabel`
- 12801: `renderTaskList` — opts.onlyCat＝選んでいる分類（上のタブ）のものだけ並べる（🛒買物モード）。タブには未購入の数を出す

### 予定追加・編集モーダル（12921行〜）

- 12922: `renderAddEventModal`
- 13335: `parseAIJson` — AI応答からJSONを頑健に取り出す（```フェンス除去＋最初の{…}を抽出）

### AIスケジュール提案（13342行〜）

### AI呼び出し共通（api.php・テキスト応答）（13343行〜）

- 13344: `callAIText`

### AI呼び出し（画像つき・api.phpへimage/base64を送る）（13358行〜）

- 13359: `callAIVision`
- 13374: `chatHistoryText` — 会話履歴を1つのテキストにまとめる
- 13378: `runAICoach` — AIコーチ：朝の一手 / 夜の振り返り（タップ時のみ生成・その日分をキャッシュ）
- 13412: `saveRewards`
- 13414: `customTodoDoneCount` — 定期ルーティンの累計達成回数（全日でチェックされた回数）
- 13416: `fmtDur` — 所要時間の表示（ミリ秒 → 「1時間5分」等）
- 13420: `ctTimerState` — 計測中＝startTime あり・endTime なし／一時停止中＝paused:true（startTime なし・segs あり）／完了＝checked（segs があれば …
- 13421: `ctSegsMs`
- 13422: `ctElapsedMs`
- 13429: `startCustomTodoTimer`
- 13433: `pauseCustomTodoTimer`
- 13436: `stopCustomTodoTimer`
- 13442: `cancelCustomTodoTimer` — 計測をなかったことにする（一時停止中・計測中から）
- 13444: `ctTimerStatus` — 計測中・一時停止中の1行（経過・ここまで）。それ以外は null
- 13448: `ctTimerColor`

### ⏸ 中断の記録と編集（13449行〜）

- 13451: `ctRecSegs` — 中断＝区間と区間のあいだ（前の区間の終わり〜次の区間の始まり）。別に保存はせず、区間から出す。
- 13455: `ctPauses`
- 13459: `ctSegDraftOf` — 編集用の下書き。最初の開始が vd の翌日なら nd（翌日）を付ける
- 13461: `ctHm`
- 13462: `ctHmDiff`
- 13463: `ctSegSplit`
- 13466: `ctDraftTotals`
- 13470: `ctSaveSegDraft` — 下書きを保存する：時刻を順に並べ（前より早ければ翌日）、区間・中断・完了の状態を組み直す。エラーなら文を返す
- 13498: `ctSegListBox` — 計測と中断の並び（詳細画面の表示用）。中断が無ければ何も出さない

### ✏️ 計測中のまま開始時刻を直す（始め忘れ・押し遅れ）（13511行〜）

- 13514: `ctAdjustStart` — hm＝"HH:MM"。いまより後になる時刻は前日とみなす。エラーなら文を返す
- 13526: `openCtStartEdit`
- 13529: `ctStartChip` — 計測中の行に出す「HH:MM 開始 ✏️」。計測中でなければ null
- 13539: `appendModeOverlayModals` — モード画面（生活モード・セルフモード・睡眠前）の上に重ねるモーダル。定期ルーティンの行をタップしたときの詳細・編集と、開始時刻の修正
- 13551: `renderCtStartModal`
- 13581: `ctTimerControls` — ▶ 開始／⏸ 中断＋⏹ 終了／▶ 再開＋⏹ 終了 のボタン（定期ルーティンタブ・モード画面・ウィジェット・詳細で共用）
- 13600: `dayHasAlcohol` — その日にアルコールを摂取したか（翌日開始の飲酒は翌日側にカウント）
- 13606: `alcoholFreeStreak` — 休肝日の連続日数（今日から遡って、飲酒のない日が連続する数）。記録開始日より前は数えない。
- 13614: `anyAlcoholHistory` — 「昨日は飲まなかった」朝の振り返りカード（飲む人向け・午前〜昼に表示）
- 13615: `soberMorningCard`

### 🚱 休肝日の計画（家飲み・会社帰りの買物対策）（13641行〜）

- 13645: `getSoberCfg`
- 13646: `setSoberCfg`
- 13647: `saveSoberCfg`
- 13648: `soberPlanned`
- 13649: `setSoberPlanned`
- 13651: `soberRemindMin` — 声をかける時刻（その日の0時からの分）：勤務がある日は勤務の終わり（＝会社を出る時刻）、休みの日は設定の時刻
- 13656: `soberMsg`
- 13658: `soberWeekStats` — 今週（月〜日）の状況
- 13665: `soberMonthSaved` — 浮いたお金（今月：飲まなかった日×1日あたりの金額）
- 13669: `soberWeekCard`
- 13723: `soberBadge` — 休肝日◯日達成のバッジ（ヴィジェット・予定用）

### 未来投資（短期の衝動を我慢＝未来の自分への投資として記録。回数＋節約額を蓄積）（13728行〜）

- 13741: `getInvestActions`
- 13742: `saveInvestActions`

### 💰 モード画面の未来投資（13743行〜）

- 13745: `getModeInvestCats` — モードごとに「どの分類の行動を出すか」を選び、その画面から1タップで記録する（記録先は達成→未来投資と同じ）
- 13746: `saveModeInvestCats`
- 13747: `investCatList`
- 13748: `modeInvestCatsOf`
- 13749: `toggleModeInvestCat`
- 13751: `renameModeInvestCat` — 分類の名前を変えたら、モードの選択も新しい名前に付け替える（その名前の行動がもう残っていなければ）
- 13753: `appendModeInvest`
- 13785: `logInvest`
- 13788: `moveInvestLog` — 記録の日付/時刻を修正（別の日への移動にも対応）。oldT で対象を特定し、newDsへ移す。
- 13798: `investListOn`
- 13799: `investCountOn`
- 13800: `investCountRange`
- 13801: `investTotal`
- 13802: `investAmountOn`
- 13803: `investAmountRange`
- 13804: `investAmountTotal`
- 13806: `allInvestLogs` — これまでの未来投資すべて（新しい順）。各要素 {ds, t, label, cat, amount}
- 13813: `removeInvestLog` — 未来投資エントリを削除（日付＋タイムスタンプで特定・最初の一致を1件）

### 未来投資の「貯金」：累計投資額 − ご褒美で使った額（13818行〜）

- 13819: `getInvestSpends`
- 13820: `saveInvestSpends`
- 13821: `investSpentTotal`
- 13822: `investBalance`
- 13823: `addInvestSpend`
- 13825: `migrateResistsToInvest` — 旧「我慢(resists)」データを investments（🍺飲酒・¥0）へ一度だけ移行

### if-thenプラン（実行意図：「〜のとき→〜する」）（13838行〜）

- 13839: `getIfThenPlans`
- 13840: `saveIfThenPlans`
- 13841: `ifThenActiveNow`
- 13848: `ifThenCondLabel`
- 13855: `ifThenPlanCard` — if-thenプランの管理カード（動機づけ面談タブに設置）

### 飲みすぎ防止：飲酒の影響の可視化（13924行〜）

- 13926: `alcoholImpactStats` — 飲酒日の翌日 vs 休肝日の翌日の平均スコア・睡眠を集計
- 13941: `alcoholKcalRange` — 直近days日の「アルコール由来カロリー」（純アルコール7.1kcal/g）

### 純アルコール量(g)の集計＋上限設定（13942行〜）

- 13943: `pureAlcoholG`
- 13944: `pureAlcoholRangeG`
- 13946: `alcGaugeMiniCard` — 純アルコール量の簡易ゲージ（ウィジェット用・閲覧のみ）

### 次に飲みに行く予定（計画飲酒：次の飲酒日を先に決めて、それまでの目標にする）（13966行〜）

### 🩹 次にケアをする日（v15.83）：同じ仕組みを「種類」で分けて使う（drink＝飲みに行く／care＝ケア）（13967行〜）

- 13999: `npDayLabel` — 日付＋曜日（例：11/28(土)）。外飲み・ケア・温泉のカードで使う（v15.95）
- 14004: `npCycleDate` — 起点の種類 k の日付 ds から見た、種類 o のサイクル上の日（k→o が順に何個先か × 2週間）
- 14006: `npNextCycle` — 過ぎた日から6週間ずつ進めて、今日以降で最初の日
- 14008: `npSetDate` — 日付だけ入れ替える（別の機会なので予定との結びつきは切る。前の予定は残る）
- 14011: `npCycleAligned` — （6週間ずれた分は同じ並びとみなす。例：ケア11/20・温泉12/4・外飲み12/18 は、どのカードから見てもそろっている）
- 14013: `npAlignCycle`
- 14022: `npCycleRow` — カードの下に出すサイクルの行：3つの日付を日付順に並べ、そろっていなければ「そろえる」ボタン
- 14034: `npGet`
- 14035: `npSave`
- 14036: `getNextDrinkPlan`
- 14037: `saveNextDrinkPlan`
- 14038: `getNextCarePlan`
- 14039: `saveNextCarePlan`
- 14040: `getNextOnsenPlan`
- 14041: `saveNextOnsenPlan`

### 🍺🩹 予定 ↔ 予定タブ（14042行〜）

- 14045: `npEnsureId` — 時刻だけだと同じミリ秒に作り直した予定が前の予定と同じidになってしまうので、乱数を足す
- 14047: `npEvents` — この予定から作った予定（単発＋繰り返し）。予定側の ndId で結びつく
- 14056: `nextDrinkEvents`
- 14058: `npOpenAsEvent` — 「📅 予定に追加」：予定タブの追加画面を、その日・夜の時間で開く
- 14075: `openNextDrinkAsEvent`

### 🔗 すでに入れてある予定を、この予定に結びつける（14076行〜）

- 14078: `ndCandidateEvents` — 候補＝今日以降の単発の予定（繰り返しは1回ぶんを指せないので出さない）
- 14090: `npLinkEvent` — 結びつける：予定に ndId を付け、こちらの日付もその予定の日に合わせる
- 14098: `linkNextDrinkEvent`
- 14100: `unlinkNextDrinkEvent` — 結びつきだけ外す（予定そのものは消さない）
- 14105: `renderNdPickModal`
- 14131: `goToNextDrinkEvent` — その予定を予定タブで開く
- 14135: `syncNextDrinkFromEvent` — ① 予定を動かした → 結びついている飲み予定／ケアの日の日付も合わせる。変えたときは「どれを・何日に」を返す
- 14146: `nextDrinkCard` — ウィジェットでもアルコールタブでも同じものを出す（作った予定もそのまま見える）
- 14147: `nextCareCard`
- 14148: `nextOnsenCard`
- 14149: `nextPlanCard`
- 14254: `drinkNeedLabel`
- 14255: `drinkWhyList`
- 14256: `addDrinkWhy`
- 14257: `setDrinkWhy`
- 14259: `drinkWhyGate` — 入る前の画面（#drinkwhy-gate）
- 14298: `drinkWhyReflectDue` — モードを終えたあとの振り返り（#drinkwhy-reflect）：飲みに入った記録で答えがまだのもの（24時間以内）を、いまが🍶/🍻モードでないときに1つ聞く
- 14304: `drinkWhyReflectCheck`
- 14329: `drinkWhyCard` — 📊 アルコールタブ：飲む理由と、得られた割合（理由ごと）

### 気持ち（外飲みの引き金）の記録と集計（14348行〜）

- 14350: `moodLabel`
- 14351: `logUrge`
- 14352: `urgeMoodCounts`
- 14354: `urgeTriggerCard` — 🔎 飲みに行きたくなる引き金カード（気持ちの集計）。データが無ければnull。アルコールタブに設置
- 14374: `alcLimitDay`
- 14375: `alcLimitWeek`
- 14376: `saveAlcLimit`

### クーリングオフ・タイマー（外飲みの衝動を◯分待つ）（14377行〜）

- 14378: `coolOffRemainMin`
- 14379: `startCoolOff`
- 14380: `clearCoolOff`
- 14382: `coolOffCard` — クーリングオフ状態カード（進行中／経過後）。飲酒タブ・ヴィジェットで使用

## 根本解決の習慣機能（誤魔化さず・我慢に頼らず、普段から習慣づける）（14405行〜）

- 14408: `getLifeVision` — ① なりたい自分／減酒する理由（常に見える動機づけ）
- 14414: `saveLifeVision`
- 14415: `hasLifeVision`
- 14431: `getNightRitual`
- 14435: `saveNightRitual`
- 14436: `ritualDoneOn`
- 14437: `toggleRitualStep`
- 14438: `ritualCompleteOn`
- 14439: `ritualDoneCountOn`
- 14440: `ritualStreak`
- 14443: `getConnectGoal`
- 14450: `getConnectTags`
- 14451: `saveConnectGoal`
- 14452: `isConnectInvest`
- 14455: `upcomingEvents` — 日をまたぐ予定は最初の1回だけ（継続表示ぶんは重複させない）
- 14467: `moveConnectPlanRef` — （予定側は編集してもuidを変えないので、日付だけ追いかければ結びつきは切れない）
- 14476: `dropConnectPlanRef` — 予定を消したとき、その予定を指している🫂つながる予定の参照も片付ける
- 14485: `resolveConnectPlan` — 保存済みつながり予定の参照 {ds,uid} から実際の予定を解決（削除済みならnull）。旧形式(text)はそのまま
- 14486: `connectPlanLabel`
- 14487: `connectCountOn`
- 14488: `connectCountRange`
- 14490: `allConnectLogs` — これまで記録した全つながり（新しい順）。各要素 {ds, t, label}
- 14496: `mondayOfDS`
- 14498: `connectCountThisWeek` — 今週（月曜起点）のつながり回数
- 14500: `connectWeeklyStreak` — つながり目標を「週◯回」達成した連続週数
- 14509: `weeklyReviewStats` — 週次ふりかえり用：直近7日の心の調子（メンタル）平均・引き金トップ・つながり回数

## 動機づけ面談（MI）ベースの機能（14518行〜）

- 14522: `getMotivation` — ① 動機のものさし（重要度・自信度ルーラー）— 日ごとに記録
- 14523: `setMotivation`
- 14525: `motivationTrend` — 直近days日で記録のある重要度・自信度の推移
- 14547: `getCTJournal`
- 14548: `saveCTJournal`
- 14549: `addCTEntry`

### カード：動機のものさし（重要度・自信度ルーラー）（14550行〜）

- 14551: `motivationRulerCard`

### カード：チェンジトーク・ジャーナル（14609行〜）

- 14610: `changeTalkJournalCard`
- 14657: `recentChangeTalk` — 飲みたくなった時に出す“自分の言葉”を数件返す（最近＋ランダム）

### ④ 心の天秤（両価性の整理：飲み続ける/減らす の 良い点・コスト）（14658行〜）

- 14659: `getDecisBalance`
- 14660: `saveDecisBalance`
- 14661: `decisBalanceCard`

### ⑤ 大切にしたい価値（価値と現状のズレ＝MIの中核）（14695行〜）

- 14697: `getMIValues`
- 14698: `saveMIValues`
- 14699: `valuesCard`

### ⑥ 変化の計画書（Change Plan：準備が整ったら1枚に）（14731行〜）

- 14732: `getChangePlan`
- 14733: `saveChangePlan`
- 14735: `changePlanDeclaration` — 変化の計画書から「わたしの宣言」文を生成（未記入ならnull）
- 14737: `declarationCard` — 「わたしの宣言」カード（今日ヴィジェット用）。宣言があれば表示、なければ書くよう促す
- 14765: `applySoberChangePlan`
- 14777: `restorePrevChangePlan`
- 14782: `changePlanCard`

### カード②：飲まない夜のルーティン（毎晩チェック。飲酒という夜の習慣を別の流れに置き換える）（14829行〜）

- 14830: `nightRitualCard`

### カード③：つながり習慣＋週次ふりかえり（孤独＝外飲みの根っこ、を人とのつながりで満たす）（14883行〜）

- 14885: `connectHabitCard` — opts.onOpen：「週次ふりかえりを開く」を押したときの移り方（モード画面から開くときは画面を閉じてから）／opts.peek：プレビュー中は記録のボタンを押せない
- 15120: `goalNodeDone` — 目標ノードが達成済みか（範囲一日目標は当日のdailyDoneで判定）
- 15126: `goalPeriodAchievedCount` — 例：daily → 今日の目標を全部達成した日数、weekly → 週間目標を全部達成した週数。
- 15135: `goalRewardOf` — 🎁 目標に付けたご褒美（trigger {type:'goal', id}）。目標の設定画面から付け外しする
- 15136: `setGoalReward`
- 15142: `removeGoalRewards`
- 15144: `gtSubtreeIds`
- 15147: `rewardStatus` — 旧データ（trigger無し・daysのみ）は連続日数として扱う。
- 15192: `buildScheduleContext` — スケジュール提案の入力コンテキスト（データ部分）を組み立てる
- 15225: `schedColorCtx` — 🎨 予定の色の意味（設定で名前を付けた色だけ）。AI が提案に色を付けるときに使う（v15.93）
- 15227: `schedNormColors` — 提案の色をそろえる：一覧にない色は外す。前の提案で自分で選んだ色は、同じ名前の予定に引き継ぐ
- 15233: `runAISchedule`
- 15248: `aiScheduleChatSend` — スケジュール提案の対話（要望を反映して提案を更新）

### TODOデータ管理（15265行〜）

- 15266: `getTodo`
- 15269: `setTodo`
- 15276: `toggleExclude`

### TODO並び順管理（15285行〜）

- 15286: `getOrderedTodoItems`
- 15296: `moveTodoItem`

### たまにやること（N日/N週/Nヶ月ごとのカスタムTODO）（15306行〜）

- 15307: `saveCustomTodos`
- 15312: `pastVerFor` — 各要素 {until:'YYYY-MM-DD', snap:{...変更前の全フィールド}}。ds<=until の最も内側(=until最小)を採用。
- 15321: `freezePastVersion` — 本日すでに凍結済みなら何もしない（過去は最初の変更前を保つ）。
- 15329: `customTodoCfgFor`

### ⏸ 定期ルーティンの休止（15352行〜）

- 15355: `ctPauseOn` — 期間で持つので、再開しても休止前の記録や間隔の数え方（開始日からの周期）は変わらない。
- 15356: `ctPausedNow`
- 15358: `applyCustomTodoPauses` — まとめて休止・再開（休止の選択→確定から）。保存とAlexaの予約の送り直しは1回だけ
- 15368: `customTodoDue`
- 15410: `bulkShiftItems` — 定期ルーティン＝その日だけの時刻（todos[ds][uid].timeOverride）／パターン予定＝その日だけの時刻（daily.patternOv）。勤務・終日の予定は対…
- 15423: `openBulkShift`
- 15426: `bulkShiftOne` — 1件ずらす。ずらせなければ理由の文字列を返す
- 15450: `renderBulkShiftModal`
- 15491: `ctExplainDay` — 返り値 {shown:予定表のその日の列に出るか, lines:[{ok,t}]}（ok=true は出る理由・情報、false は出ない理由）
- 15535: `renderCtWhyModal`
- 15555: `dueCustomTodos`
- 15562: `ctRecountOk` — 数え直しができる間隔（N日ごと・N週ごと〔曜日つきも〕）。毎月・直ごとはできない
- 15563: `recountCustomTodoFrom`
- 15587: `ctTakeRunFields`
- 15588: `moveCustomTodoDay`
- 15611: `customTodoOccurrence` — 完了/除外済みの過去回は繰り越さない（最新回のみ対象）。
- 15646: `dismissPastUnchecked` — **この完了で除外した日の一覧を返す**（完了を取り消したときに元へ戻すため）。
- 15662: `restorePastSkipped` — 完了を取り消したとき：その完了でまとめて除外した過去回を元に戻す（自分で「除外」した回は触らない）
- 15674: `ctFromDoneOk` — 曜日指定（毎週◯曜）と毎月◯日は日付そのものに意味があるので、カレンダー固定のまま。
- 15682: `reanchorCustomTodo` — 実施した日を新しい起点にする（reschedules に auto セグメントを積む）。直近12件だけ残す
- 15696: `unanchorCustomTodo` — 実施を取り消したら、その日を起点にしたぶんも取り消す（ひとつ前の起点に戻る）
- 15705: `completeCustomTodo` — 実施を記録する（すべての完了はここを通す）。fromDone の項目はこの日を新しい起点にする
- 15712: `completeCustomTodoCarry` — 繰り越しを実施した記録（今日ぶん）を作る。除外した過去回を skipped に残す
- 15717: `uncheckCustomTodo` — 完了の取り消し（チェック式・時間計測式の共通処理）。まとめて除外した過去回も戻す
- 15728: `customTodoTimeFor` — 曜日別の時間（さらに直で分けられる）があれば優先、なければ基本の timeH/timeM。
- 15760: `customTodoSpan` — tt(customTodoTimeForの戻り値)から [startMin, endMin] を得る。終了未設定は既定12分。
- 15769: `customTodoIntervalLabel`
- 15791: `nextCustomTodoDate`

### TODOタブ（15802行〜）

- 15805: `prevDay` — 日付を1日前に戻す
- 15813: `isTodoDone` — 指定アイテムが指定日に完了しているか
- 15829: `calcStreak` — 指定アイテムの連続達成日数（vdの日まで何日連続か）
- 15842: `renderTodo`

### たまにやること（N日/N週/Nヶ月ごと・曜日/シフト連動）タブ（16168行〜）

- 16169: `renderOccasional`

### アルコールタブ（16318行〜）

- 16320: `tastingDetailBox` — お酒の記録の中身（1日の一覧でも、まとめの一覧でも同じ見た目で出す）

### 🍶 お酒の記録の一覧（日をまたいで全部見返す）（16337行〜）

- 16339: `allTastingNotes` — 記録のある1杯だけを集める。{ds, drink, t}
- 16344: `tastingSearchText`
- 16348: `sortTastingNotes`
- 16356: `renderTastingLogCard`
- 16398: `tastingLogBody` — 一覧の中身だけを描き直す（検索を打つたびに画面全体を作り直さないため）
- 16440: `renderAlcohol`
- 16642: `getSoberTime`
- 16656: `removeDrink`
- 16666: `adjustDrinkWater` — 飲酒項目ごとの水分（1単位=100ml=0.1L）を増減し、飲水量(d.water)にも反映
- 16679: `recordEnd`
- 16680: `clearEnd`

### 追加・編集モーダル（16682行〜）

### 🍶 お酒の記録（テイスティングノート）（16683行〜）

- 16696: `tastingOf`
- 16697: `hasTasting`
- 16699: `roundHalf` — 星の値は0.5刻み（0.5〜5.0の10段階）。範囲外・半端な数はここでそろえる
- 16702: `cleanTasting` — 「お酒との近さ」はノンアル（度数0%）のときだけの項目なので、度数が入っていれば落とす。
- 16711: `starsLabel` — 文字で書くときは「★4.5」。0.5刻みなので星の数だけでは半分を表せないため数で添える
- 16712: `nearLabel`
- 16715: `starPicker` — 同じ値をもう一度押すと消す。onPick を渡さなければ表示だけ（読むだけの場所で使う）
- 16734: `renderAddDrinkModal`
- 16890: `renderEditEndModal`

### ログタブ（16909行〜）

### 分析ハブ（サブタブ：日次・週次／睡眠／トレーニング／総合分析／AI分析）（16910行〜）

- 16912: `dayRoutineStats` — その日のルーティン達成状況（除外を除いた実達成率）
- 16923: `heatColor`
- 16932: `overallDoneOnDay` — その日、除外を除く全ルーティンを達成したか
- 16939: `overallSkipDay` — その日のルーティンが全部「除外」だった日（連続には数えない・途切れさせもしない）（v15.108）

### ストリーク（連続達成）＋保護（月1回まで未達成を許容）（16940行〜）

- 16944: `computeStreakProtected` — あれば1回だけ許容して継続（保護日は日数に加算しない）。
- 16961: `currentOverallStreak` — 現在の連続達成（今日が未完了でも「まだ失敗ではない」ので昨日から数える）
- 16967: `bestOverallStreak` — 直近days日での最長連続（保護ルール込み・振り返り用）
- 16979: `maybeCelebrateStreak` — マイルストーン到達をお祝い（達成時に一度だけ）

### 達成ハブ（達成・未来投資）（16988行〜）

- 16989: `renderAchieveHub`

### if-thenプランニングハブ（実行意図：つまずく場面の先手を決めておく）（16999行〜）

- 17000: `renderIfThenHub`

### つながりハブ：つながり習慣＋週次ふりかえり（17009行〜）

- 17010: `renderConnectHub`

### 動機づけ面談（MI）ハブ：動機のものさし＋チェンジトーク・ジャーナル（17020行〜）

- 17021: `renderMotivationHub`

### 未来投資パネル（我慢／未来につながる行動を回数・金額で集計）（17037行〜）

- 17038: `renderInvestPanel`
- 17239: `investSpendCard` — 🎁 貯金を使う（ご褒美で使った額を残高から引く）カード。達成サブタブに設置
- 17280: `renderAchievement`

## 📈 履歴（分析タブ）：睡眠とトレーニングを過去にさかのぼって見る（17481行〜）

- 17484: `miniBars` — 小さな棒グラフ。arr=[{ds,v,t}] を古い順に。zero:true で0起点、false なら最小値の少し下を底にする
- 17507: `histPeriodRow` — 期間の切り替え（7日/30日…）
- 17519: `histStatCells` — まとめの数字を横並びに。cells=[[値,ラベル,色],…]
- 17527: `histChips` — 指標の切り替えチップ

### 🛏 睡眠履歴（17538行〜）

- 17540: `sleepHistBars`
- 17548: `renderSleepHistory`

### 🏋️ トレーニング履歴（17590行〜）

- 17592: `trainHistBars`
- 17599: `goToTrainingDay`
- 17600: `renderTrainHistory`
- 17697: `renderAnalysisHub`
- 17730: `modeStatPeriod` — 未来の日は含めない（1日あたり平均が薄まらないようにするため）。
- 17761: `periodRangeTabs` — 期間の切替タブ（1日／1週間／1ヶ月）と ‹ › のナビ。分析カードで共用する。
- 17768: `periodNavRow`
- 17783: `modeSessionListBox` — 期間の端で切れたセッションは（前から）／（先へ）を添えて、途中で切れていることが分かるようにする。
- 17812: `modeCheckBox` — 🩺 記録の点検：重なりが見つかったら知らせる（直し方は点検画面でひとつずつ選ぶ）。無ければ null
- 17829: `renderModeStatCard`
- 17951: `modeDayMetrics`
- 17962: `modeConditionInsights`
- 17986: `renderModeInsightCard`
- 18015: `renderModeDaySection` — 日別セクション：1日1行の24時間帯（いつどのモードだったか）。タップでその日の内訳を展開。
- 18066: `renderSelfLogCard` — 回数・合計/平均の所要時間・心の調子の before→after・直近のメモを表示する。
- 18122: `renderLog`

### 分析タブ（18225行〜）

### 週次レポート（18226行〜）

- 18228: `renderWeekly` — 週の推移（元・週次分析）。日次ログに統合したので、外枠の余白は持たせない。
- 18401: `renderScoreTrend` — 体調スコアの推移（時系列）カード。30日/12週/12ヶ月で平均スコアの変化を表示
- 18498: `anaBlockOf`
- 18500: `anaScoreModel`
- 18514: `anaDayScore`
- 18515: `anaLogAdj`
- 18517: `anaTCrit` — t分布の両側95%点（表を直線で補間）
- 18523: `anaDesc`
- 18531: `anaLevel`
- 18533: `anaCompare` — 2グループの平均の差（a−b）。ばらつきが0でも割れるよう、分散の下限を 0.25（標準偏差0.5点）に置く
- 18540: `anaLevelChip`
- 18544: `anaSigned`
- 18546: `anaVerdictRow` — 比べた結果の1行（「AはBより +0.8点」＋信頼度）
- 18556: `anaGroupRows` — グループごとの平均（棒）と95%の範囲（細い線）。3件未満の行は薄くして「少ない」と出す。
- 18573: `anaGroupCard`
- 18588: `anaPrevDs`
- 18589: `anaHasDay`
- 18590: `anaShiftOf`
- 18591: `anaModeHoursFirst`
- 18618: `anaFactorDef`
- 18620: `anaInv` — 小さな行列の逆行列（ガウス・ジョルダン）。p は十数個まで
- 18632: `anaDayTable` — 日ごとの表（y＝その日の体調、x＝各要因）。days を指定すると直近その日数だけ
- 18645: `anaModel` — リッジ回帰。戻り値 {n, effects:[{k,label,icon,how,unit,beta,se,t,level,eff,effSe,nObs,impact}], re…
- 18699: `anaBestModel`
- 18725: `anaThreshold` — 差がいちばんはっきりする値を探す。たくさんの値を試すぶん偶然の差が出やすいので、t を 1.25 で割って厳しめに判定する。
- 18741: `anaThresholdText`
- 18747: `anaEffectText` — 1行の説明（「1時間多く眠ると +0.8点」）
- 18752: `anaFoods` — 品目が多いほど偶然大きな差が出るので、両側4日以上ある品目だけ・差は日数に応じて小さめに見積もる（×n/(n+6)）。
- 18770: `anaFoodCard`
- 18800: `saveAnaChanges`
- 18801: `addAnaChange`
- 18806: `removeAnaChange`
- 18807: `anaChangeResult`
- 18825: `anaSummaryText` — AI に渡す「アプリで計算した分析結果」（AI には解釈と提案だけを頼み、傾向の読み取りはこちらの計算に揃える）
- 18860: `anaChangesCard`
- 18906: `anaNightModeMins` — 夜の時間帯（ds-1 の 18:00〜ds の 6:00）に重なったモードの分数
- 18911: `anaDayModeMins`
- 18913: `anaModesFrom`
- 18914: `anaWdAt`
- 18915: `anaCraveMax`
- 18946: `anaRecentDays`
- 18948: `anaDrivers` — 手前の原因：結果を「〇〇」にして同じ仕組み（リッジ回帰・信頼度）で調べる
- 18955: `anaChangePoint` — 変わり目：直近180日の〇〇の推移で、前後の平均の差がいちばんはっきりする日を探す（前後14日以上・t を2で割って厳しめに）
- 18986: `anaDriverValText`
- 18994: `anaFit` — 汎用の当てはめ（結果 y を列 X で説明）。列は標準化してリッジ（λ=1）。戻り値は列ごとの係数（元の単位あたり）と標準誤差
- 19011: `anaMediators` — 途中の変化（経路）の候補：その日の気分・飲酒欲求・体調状態（その日の記録のうち、その状態が付いた割合）
- 19027: `anaMediation` — a＝〇〇が途中の変化に与える影響、b＝途中の変化が体調に与える影響（〇〇もそろえる）、間接効果＝a×b（Sobel の標準誤差で信頼度）
- 19051: `anaByBlock` — 効く時間帯：時間帯ごとの体調（補正済み）を結果にして同じ要因で当てはめ、〇〇の効果を比べる
- 19063: `anaWhy` — なぜ？の中身を1回分まとめて計算（行を開いたときだけ・キャッシュ）
- 19072: `anaAskWhyAI` — 🤖 一般的な仕組み（AI）：記録で確かめたことはアプリが出し、AI には「一般に知られている仕組み」だけを書いてもらう
- 19087: `anaWhyBox` — 行を開いたときの「なぜ？」の表示
- 19154: `anaFactorDetail` — 行をタップすると、その要因のグループ別の平均（詳しい内容）が開く。
- 19168: `anaRankingCard`
- 19236: `renderAnalysis`
- 19574: `aiTagChip`
- 19575: `renderAIAnalysisCard`
- 19627: `buildAnalysisContext` — 総合分析の入力コンテキスト（データ部分）を組み立てる（初回分析・対話で共有）
- 19652: `buildModeContext` — AIに渡す「生活モード（時間の使い方）」の要約。1日平均・構成比・目標達成・日別内訳。
- 19676: `runAI`
- 19712: `aiAnalysisChatSend` — 総合分析の対話（データを踏まえた自由な質問応答）

### AIに質問（単体チャット）：アプリ内データを幅広く参照して事実ベースで答える（19726行〜）

- 19736: `qaNorm` — ④ 質問に期間（先月・9月・先週の土曜…）があれば、その期間の1日ごとの記録を詳しく渡す（qaRange）。
- 19739: `qaDsOf`
- 19743: `evRemindOf` — 時刻の無いもの（終日の予定・TODO・目標・時刻なしの定期ルーティン）は今までどおり時刻：remind={t:"HH:MM", note?}
- 19747: `fmtRemindBefore`
- 19749: `remindNorm` — 形をそろえる：relative＝「◯分前」の形（時刻だけの古い印は、予定の開始時刻 startMin との差にする）／そうでなければ時刻の形
- 19758: `remindBox` — o.defT()＝時刻の形で印を付けたときに入れる時刻・o.key＝どの欄か（data-remindkey）
- 19802: `ctRemindStarts` — 1つでもあれば「予定の時間／◯分前」で選べる。全部同じ時刻ならその時刻を返す（違えば null＝日によって変わる）
- 19809: `ctRemindRelative`
- 19810: `ctRemindStart`
- 19812: `remindStored` — 保存する形（メモが空なら note を持たない）。印なしは undefined（項目ごと消える）。relative＝◯分前の形で持つ
- 19814: `evRemindLabel`
- 19816: `qaEvText`
- 19820: `qaRecordDays`
- 19828: `qaRecords`
- 19867: `qaKeywords` — それが無いときだけ、ひらがなのかたまりを助詞で区切って使う
- 19880: `qaSearch`
- 19899: `qaRange` — 質問の期間：今日・昨日・今週・先週・今月・先月・今年・去年・M月・M月D日・M/D・N日前・N週間前・Nヶ月前
- 19923: `qaHitLine`
- 19925: `qaHitsBox` — 根拠の一覧（回答の下）：タップでその日へ。予定はその日の予定、ほかは日記
- 19945: `qaDateLine`
- 19975: `buildQAContext`
- 20001: `aiQAChatSend`
- 20023: `renderAIHub` — ✨は蓄積データからの総括、💬は個別の疑問。順に並べると「まず全体、次に深掘り」で読める。
- 20029: `renderAIQACard`
- 20042: `renderAIChat` — AIチャットUI（分析・スケジュール共用）

## エクスポート・インポート（全データ対応）（20070行〜）

- 20075: `downloadJSON` — iPhone の Safari は、押した直後に URL を消すと保存されないことがあるので、少し待ってから消す
- 20081: `exportData`
- 20085: `exportDataInner`
- 20093: `buildBackupPayload` — バックアップの中身（手動の書き出しと ☁️ConoHa 同期で共通）

## ☁️ ConoHa 同期（v15.69）：第1段階＝自動でサーバに預ける／第2段階＝別の端末（PCなど）で読み込む（20176行〜）

- 20183: `getSyncCfg`
- 20184: `setSyncCfg`
- 20185: `syncReady`
- 20186: `syncDefaultDevice`
- 20188: `syncMarkDirty`

### 双方向の同期（v15.70）：項目ごとの「最後に変えた時刻」を持ち、両方の端末で変えたときは新しいほうを残して混ぜる（20195行〜）

- 20200: `syncUnits` — 時刻は端末ごとに _syncstamps（{ユニット:変えた時刻}）。消したユニットも消した時刻を残す（消したことも新しいほうが勝つ）。
- 20219: `syncElKey` — 一覧の1件を見分ける鍵：uid → t（記録した時刻）→ 中身そのもの（食べたものの名前など）
- 20221: `syncElTime` — 一覧の並び：時刻のあるものは時刻順（翌日のものは後ろ）、ないものは入れた順
- 20226: `syncBuild` — ユニットから中身を組み立て直す（syncUnits の逆）
- 20245: `getSyncStamps`
- 20249: `saveSyncStamps`
- 20257: `syncStampNow` — 前に見たときと比べて、変わった・消えたユニットに今の時刻を付ける（はじめては基準を覚えるだけ）
- 20267: `syncStampSoon`
- 20269: `syncDupSig` — 重複を見分けるしるし：種類・名前と時刻（時刻のない記録は重複を見ない）
- 20277: `syncArchKey` — 年ごとに ConoHa に置いている年の記録のユニットか（logs / dailies / todos / modeLog の日付から）
- 20278: `syncMerge`
- 20301: `_hex`
- 20303: `syncDeriveKeys` — 合言葉 → 暗号の鍵（端末の中だけ）とサーバに見せる値。どの端末でも同じ合言葉なら同じ値になる
- 20309: `syncAesKey`
- 20311: `syncStreamBytes`
- 20313: `syncEncode` — 形式："HS1"＋圧縮(1)/なし(0)＋IV(12)＋暗号文
- 20320: `syncDecode`
- 20327: `syncFetch`
- 20332: `syncErrMsg`
- 20334: `syncUpload` — 今のデータを送る。force＝別の端末の新しいデータがあっても、この端末の内容で上書きする（前の版はサーバに残る）
- 20361: `syncMeta`
- 20363: `syncDownload` — サーバのデータ（id があればその版）を取ってきて、中身を返す
- 20371: `syncMergeFromServer`
- 20388: `syncApply` — asChange＝この端末の変更として扱う（過去の版に戻したとき：戻した所に今の時刻を付けて、次に送ると他の端末でも勝つ）
- 20406: `syncPullInteractive`
- 20420: `syncPutArchive` — 年ごとに書き出した記録（アーカイブ）を ConoHa にも預ける（版とは別の、消えない場所。暗号化は同じ）
- 20430: `syncListArchives`
- 20431: `syncGetArchive`
- 20437: `syncViewRemote` — ConoHa の過去の版・年ごとの記録を「見るだけ」で開く
- 20443: `syncMergeArchiveInteractive`
- 20451: `fmtSyncTime`
- 20453: `syncAutoTick` — 毎分：変更があってから2分たったら送る（失敗が続くときは5分あける）
- 20462: `syncCheckRemote` — 開いたとき・画面に戻ったとき：サーバの方が新しければ読み込む（この端末に送っていない変更があれば聞く）
- 20478: `syncPeriodicCheck`

## 📨 Claude からの提案（限定書き込み・v15.78）：Muse が propose.php に置いた暗号化され…（20495行〜）

- 20503: `propUrl`
- 20504: `propFetch`
- 20508: `propLoad`
- 20509: `propSave`
- 20510: `getPropCache`
- 20511: `getPropDone`
- 20512: `markPropDone`
- 20514: `propPeriodKeyOk` — 期間キーがアプリの形か（pkParse で読めて、中身も正しい）
- 20525: `_propStr`
- 20526: `_propInt`
- 20528: `propCheckOp` — 1つの op を確かめて、受け付ける項目だけにした形を返す（だめなら {err}）。dup＝もうあるので反映しない
- 20574: `propShopDup` — 買物リストに同じ文面の、まだ買っていない項目があるか
- 20576: `propValidate` — 提案全体を確かめる → {ok, ops:[{op,dup}], reason, err}
- 20589: `propRefresh` — サーバの保留中の一覧を見て、新しい提案を取ってくる（同期のついで）
- 20613: `propItems` — 表示用：今のデータで確かめ直した提案の一覧（反映待ち）と、読めない・形が違うもの
- 20619: `propPickedColor` — 🎨 提案の予定に自分で選んだ色（提案ID→操作の番号→色。端末の中だけ・決めたら消す）（v15.94）
- 20620: `propDecide`
- 20662: `propDeleteBad`
- 20669: `propOpText` — 提案の1つの操作を読みやすく
- 20679: `proposalsCard` — ホームの「📨 Claude からの提案」カード（反映待ちがあるときだけ）
- 20720: `renderSyncPanel` — ⚙設定のカード
- 20839: `importData`
- 20862: `backupSummary`
- 20875: `applyBackupPayload` — バックアップの中身を今のデータに反映する（手動の読込と ☁️ConoHa から読み込むで共通。今のデータは上書き）

### バックアップの閲覧（読み取り専用・現在のデータは上書きしない）（20958行〜）

- 20960: `viewBackupFile`
- 20970: `viewBackupPayload` — バックアップの中身を「見るだけ」で開く（今のデータは保存も上書きもしない）。ファイルからと ☁️ConoHa から（過去の版・年ごとの記録）で共通
- 21025: `exitBackupView`
- 21034: `renderAddNapModal`
- 21083: `renderAddAwakeModal`
- 21125: `recentMedNames` — 過去に記録した薬名（よく使う候補）
- 21132: `renderAddMedModal`
- 21182: `renderTemptationModal` — 🚪 外に飲みに行きたくなったら押す「踏みとどまりボタン」
- 21316: `renderAddEjacModal`
- 21378: `renderEditSessionModal`
- 21429: `renderCustomTodoModal`
- 21737: `renderEditCheckTimeModal`

### 🕒 モードの時間を直すモーダル（21770行〜）

### 🕒 モードの時間を挿入するモーダル（21773行〜）

- 21775: `openModeInsert` — 記録し忘れた時間を後から埋めたり、長いモードの途中に別のモードを差し込む。
- 21788: `renderModeCheckModal` — 🩺 モードの記録の点検：見つかった問題をひとつずつ、どう直すか選ぶ
- 21859: `renderModeInsertModal`
- 21947: `openModeTimeEdit`
- 21956: `renderModeTimeModal`
- 22086: `renderEditTimerModal`

## 起動（22137行〜）

### 入力画面（モーダル）の外側を押したとき（v15.129）（22170行〜）

- 22175: `isTypingEl`

### 入力中は、同期などの裏の描き直しを待つ（v15.129）（22182行〜）

- 22185: `isEditingNow`
- 22186: `bgRender`
- 22244: `updateNowLine` — 現在時刻ラインだけを再描画なしで自動更新（30秒ごと）
