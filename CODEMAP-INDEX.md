# CODEMAP-INDEX — health.html の関数・区切りの一覧（自動生成）

> **手で直さない。** `node tools/codemap-index.js` で作り直す（v15.174 時点・トップレベルの関数 1331 個）。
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
- 1252: `migrateOldSchedule` — 旧「予定」タブ（v8.3）のデータを新モデルへ移行

### 保存の共通ヘルパー（失敗を検知してユーザーに通知）（1283行〜）

- 1288: `safeSet`
- 1312: `flushStorage`
- 1318: `saveStorage`
- 1326: `getDaily`
- 1329: `setDaily`
- 1336: `getLog`
- 1339: `setLog`

## HTML生成ヘルパー（1351行〜）

- 1353: `h`
- 1374: `div`
- 1375: `btn`
- 1376: `span`
- 1377: `txt`
- 1379: `clockField` — 時刻入力（時計タイプ <input type=time>）。h:m を表示し、変更時 onSet(H,M) を呼ぶ。
- 1388: `workEndAbsH` — 実際の勤務の退勤（その日の0時からの時間・h）。「退勤は翌日」か、退勤が出勤以前なら翌日（＋24h）（v15.91）
- 1389: `workTimeField`

## BACグラフ（Canvas）（1398行〜）

- 1401: `bacGraphCard` — 📊 血中アルコール推移のカード（アルコールタブと🍶飲みモードで共通）。opts.noCfg＝体重・性別の設定を出さない
- 1494: `renderBACChart`

## 画面描画（1658行〜）

- 1664: `innerScrollViewKey` — 箱は「content からの位置（子の番号の並び）」で見分ける。別の画面に移ったときは戻さない（一番上から）
- 1665: `keepInnerScroll`
- 1682: `followActiveDay` — 自分で別の日を開いているときは動かさない
- 1690: `overlayChecks` — #root の外に出す全画面のお知らせの見回り（描画の最後。モードの全画面のときも・v15.122）
- 1696: `render`
- 1855: `updateHeaderDynamic`
- 1895: `hdrSyncState`
- 1897: `updateHdrSync`
- 1903: `hdrSyncTap`
- 1918: `updateHdrProp` — 📨 ヘッダーの提案の印（v15.166）
- 1922: `hdrPropTap`

### ヘッダー（1924行〜）

- 1926: `headerModeStrip` — ヘッダーの「今のモード」帯（日付の上に常時表示）。タップでそのモードの画面、🔀で切替画面。
- 1966: `renderHeader`
- 2078: `prevDate`
- 2085: `nextDate`

### ウィジェットの表示項目（ユーザーが表示/非表示を選べる）（2093行〜）

- 2119: `getWidgetSections`
- 2120: `wSecOn`
- 2121: `saveWidgetSections`
- 2123: `widgetOrder` — 表示順（保存済みの順＋未登録の新項目は末尾）
- 2130: `saveWidgetOrder`
- 2131: `moveWidgetSection`
- 2132: `widgetSectionLabel`

## 就寝リズム（就寝ドリフト対策）（2134行〜）

- 2137: `getSleepGoal`
- 2138: `saveSleepGoal`
- 2139: `sleepTol`
- 2140: `cdLeadMin`
- 2141: `windLeadCommon`
- 2143: `windLeadForShift` — v15.107：直ごとの寝支度リード（sleepGoal.windLeadByShift={s1,s2,off,off2}・無い直は共通）
- 2144: `windLeadMin`
- 2146: `sleepGoalByShift` — 睡眠目標が直別か（byShift または 連動先の睡眠パターンがbyShift）
- 2148: `bedTimeForShiftKey` — 各直の就寝時刻 {H,M}（連動パターン→byShift設定→共通の順）
- 2153: `bedTimeCommon`
- 2155: `syncWindPattern` — 寝支度パターンの時刻を「就寝目標−リード」へ自動同期（直別なら各直で）
- 2169: `sleepNightDay` — 就寝の「夜」を所有する日：午前中（0〜11時）はまだ前夜の続きなので前日を指す
- 2170: `windTargetNightMin`
- 2171: `windCountdownMin`
- 2172: `toNightMin`
- 2173: `bedFloatToNightMin`
- 2174: `fmtHM`
- 2176: `sleepTargetForDate` — その日の就寝/起床目標（直別が有効ならその日のシフトで、無ければ共通）
- 2182: `bedTargetNightMin`
- 2184: `recentBedNights` — 直近days夜の実就寝（夜基準分＋その夜の目標とのズレdev）。昨夜(=昨日のbedTime)から過去へ
- 2186: `bedDrift` — ドリフト（目標より遅い方向のズレdevが増えている＝diffが正）
- 2192: `bedStreak` — 目標±許容内に寝た連続夜数（その夜の目標で判定）
- 2194: `bedCountdownMin` — 今夜の就寝までの分（負=超過）。今日のシフトの目標で
- 2195: `windDownAt`
- 2199: `startWindDown` — 新しく記録したときだけ true を返す。
- 2208: `saveWindDownTime` — 0〜11時の指定は「その夜の翌日」＝日付をまたいだ深夜として扱う。
- 2220: `openWindEdit` — 🛏 寝支度の時刻を編集するUIを開く（いまの記録値を初期値にする）
- 2224: `goToSleepSettings`
- 2226: `sleepRhythmSettingsCard` — 就寝リズムの設定カード（設定画面に配置）。目標の入力フォーム
- 2309: `sleepRhythmCard` — 就寝リズムカード（full=生活記録：推移まで／compact=ウィジェット）※設定は設定画面
- 2435: `backupDaysAgo` — 最終バックアップからの経過日数（未実施は null）

## 🌙 睡眠前モード（寝支度を始めると全画面で起動する専用画面）（2442行〜）

- 2447: `routineGroupItems` — 指定グループ（例 "night" / "morning"）に割り当てたルーティン項目を、ルーティンと同じ並び順で返す
- 2454: `itemModes` — 表示するモードは複数選べる（modes:[…]）。mode は先頭のモード（旧版との互換のため一緒に持つ）
- 2455: `setItemModes`
- 2456: `routineItemsForMode`
- 2462: `routineModeSections` — 未所属の項目は最後に「その他」としてまとめる。 -> [{key,title,color,items}]
- 2475: `windDownChecklistItems`
- 2477: `toggleTodoQuick` — 汎用の「完了/未完了」トグル（チェック式・タイマー式の両対応。睡眠前モード用の簡易版）
- 2495: `sleepModeTick` — 時計を1分ごとに更新（睡眠前モード起動中のみ）
- 2500: `exitSleepMode`
- 2502: `sleepModeEntryCard` — 睡眠前モードの入口カード（寝支度中〜就寝記録まで表示）
- 2515: `renderSleepMode`

## 🧭 セルフモード（気分・状態の切り替え支援）— 睡眠前モードの汎用版（2649行〜）

## 🕒 ライフモード（常に1つの生活モードに属し、時間を記録する）（2662行〜）

- 2693: `isCareMode` — ケアモード（時間は計測するが「いつもの生活」ではないモード）かどうか
- 2694: `getLifeModes`
- 2700: `migrateModeOrder`
- 2712: `migrateSeikatsuMode`
- 2740: `saveLifeModes`
- 2741: `lifeModeDef`
- 2743: `migrateLifeModes` — 既存の保存済みモード一覧に、新しい既定モード（朝/飲み/睡眠前など）を不足分だけ補完
- 2745: `getModeLog`
- 2749: `saveModeLog`
- 2750: `currentModeSession`
- 2751: `currentLifeModeKey`
- 2754: `dayCutoffH` — 就寝を記録し忘れた場合の安全弁として、フォールバック時刻（既定12:00＝正午）以降は当日にする。
- 2757: `activeDay` — 起床を記録しないままでも、dayCutoffH（既定12時）を過ぎたら当日にする
- 2764: `nightDayOf` — その時刻の「夜」の日（就寝・中途覚醒を持つ日）と「朝」の日（起床を持つ日）。正午より前は前の晩の続き
- 2765: `wakeDayOf`

### 🔊 Alexa連携（2766行〜）

### 名前付きトリガー（2776行〜）

- 2778: `getAlexaTriggers` — 「照明を落とす」のように名前を付けて1つ作っておき、モード・予定・就寝目標などから選ぶ。
- 2779: `getAlexaModes`
- 2780: `getAlexaSleep`
- 2781: `alexaTrigger`
- 2782: `alexaTriggerReady`
- 2783: `newAlexaTriggerId`
- 2784: `addAlexaTrigger`
- 2785: `setAlexaTrigger`
- 2786: `removeAlexaTrigger`
- 2792: `saveAlexa`
- 2797: `migrateAlexaHooks` — 旧い形（モードごとにURLを直接持っていた）を、名前付きトリガーへ移す
- 2813: `alexaRelayUrl`
- 2814: `alexaUsingRelay`
- 2816: `alexaCall` — 叩く。done({ok,msg,body,status,blind}) で結果を返す（そのまま叩くときは blind=true＝結果が分からない）
- 2839: `alexaFireMode` — モードに入ったとき。起動直後の自動復帰では鳴らさない（開くたびに鳴ってしまうため）
- 2849: `switchLifeMode`
- 2858: `noteWakeOnLeaveSleep` — 夜中に🏠生活などへ一時的に移っただけ（トイレ等）では起床にしない（そのあと睡眠へ戻ることがあるため）
- 2868: `recordSleepAwakening` — 夜中に目が覚めて落ち込み・さみしいモードを使った時間は、眠れていない時間だから。
- 2927: `awakeDayOf` — 中途覚醒は「その夜の日」（就寝と同じ日）に持つ（v15.34。以前は目が覚めた朝の日）
- 2930: `noteAwakeOnCareEnter` — 手で先に押してあればそちらを使う。睡眠へ戻ると上で締め、朝などへ出たら起床なので消す。
- 2944: `getModeGoals` — モード別の「1日の目標時間（分）」。0/未設定なら目標なし
- 2945: `saveModeGoals`
- 2948: `modeGoalOf` — 古い形（数値ひとつ＝これ以上）もそのまま読めるようにしておく。
- 2954: `modeGoalMin`
- 2955: `modeGoalMax`
- 2956: `setModeGoal`
- 2963: `modeGoalStatus` — 目標に対していまどうか。以上／以下のどちらを外しているかまで返す
- 2969: `modeGoalLabel`
- 2975: `nonCareModes` — 既定モードにできるのは「いつもの生活」側のモードだけ（ケアは除く）
- 2976: `getDefaultMode`
- 2980: `modeUsesTags`
- 2981: `getModeTags`
- 2986: `saveModeTags`
- 2987: `currentModeTag`
- 2990: `setCurrentModeTag` — そこまでの時間を前のタグのまま残すため、セッションをその場で区切って新しく始める。
- 2998: `modeTagTotalsForDay`
- 3004: `modeTagTotalsForRange`
- 3005: `setDefaultMode`
- 3006: `ensureActiveMode`
- 3008: `gohomeComplete` — 帰宅ルーティン（gohomeグループ）が全て完了しているか。項目が無ければ完了扱い
- 3009: `endLifeMode`

### 🕒 モードの時間を直す（3010行〜）

- 3017: `modeSessionBounds` — その境目を動かせる範囲と、一緒に動く隣のセッションを返す
- 3035: `setModeSessionTime` — 実際に動かす。範囲外なら理由を返して何も変えない

### 🛏 寝支度スタート ↔ 🌙睡眠前モードの開始 を同じ時刻に保つ（3043行〜）

- 3048: `nightDayOfTs` — その時刻が「どの夜のもの」か。正午より前は前日の夜（深夜＝その夜の続き）
- 3050: `sleepprepSessionForNight` — その夜の睡眠前モードのセッション（いちばん新しいもの）
- 3056: `syncWindDownFromMode` — モードの開始を直した → 寝支度スタートも同じ時刻にする
- 3066: `syncModeFromWindDown` — 前後のモードとぶつかって動かせなかったときは、その理由を返す（記録自体は残す）
- 3083: `insertModeSession` — 終わりが「いま」に届くときは、その挿入が進行中のモードになる。
- 3117: `mergeAdjacentModes` — 隣が同じモードになったらつなげ、1秒未満の切れ端は捨てる（無駄な切り替えを残さない）
- 3134: `deleteModeSession` — 消したのが進行中なら、前のモードが進行中に戻る。

### 🕒 モードの記録の点検（3147行〜）

- 3156: `modeFixDefault`
- 3158: `modeOverDays` — 1日の合計が24時間を超えている日
- 3167: `modeLogProblems`
- 3193: `applyModeLogFixes` — 選んだ直し方を当てる。choices={問題id:選択肢}（省略は既定）。返り値＝直した件数
- 3229: `zeroModeSessions` — 1分未満で終わっている記録（一覧で「0分」に見えるもの）をまとめて消す
- 3230: `cleanupZeroModes`
- 3249: `resolveModeTime` — 0時をまたぐモード（睡眠など）でも「前日にする」のような操作が要らない。
- 3262: `nextModeAfter` — このモードを終えたら次に入るモード（ボタンに行き先を出すために使う）
- 3272: `nextModeLabel`
- 3274: `prevNonCareSession` — 進行中セッションより前にいた「ケアでない」モード（ケアを終えたら元いた生活へ戻すために使う）
- 3280: `finishLifeMode` — モードを終了する。次モードが決まっていればそこへ自動で切り替える（決まっていなければ既定モードへ戻る）
- 3294: `isPeek` — 時間は記録されず、モードを終える/切り替える操作はプレビュー中は出さない。
- 3295: `closePeek`
- 3301: `peekDisabled`
- 3311: `careQuickRow` — ケアを終えると直前のモードへ自動で戻るので、押しても居場所は失われない。
- 3330: `peekBanner`
- 3344: `openLifeMode`

### 自動切替（勤務シフト起点。手動切替は次の境界まで優先）（3364行〜）

- 3365: `autoModeKey`
- 3372: `saveAutoState`
- 3374: `autoModeTick` — 実行：勤務境界をまたいだら自動でモードを切替。true を返したら再描画が必要

## 🔔 セルフスイッチ・ナッジ（今の状態に合わせて切り替えを提案）（3394行〜）

- 3397: `getWakeGoal`
- 3398: `saveWakeGoal`
- 3399: `wakeGoalMinsFor`
- 3400: `moodCheckMin`

### 🔔 通知（切り替え提案）の項目と設定（3401行〜）

- 3425: `nudgeDef`
- 3427: `fmtMinLabel` — 分 → 「90分」「3時間」「1時間30分」
- 3428: `getNudgeRules`
- 3433: `nudgeOn`
- 3435: `nudgeNum` — その項目の時間設定（分）。未設定なら既定値
- 3440: `setNudgeNum`
- 3447: `setNudgeOn`
- 3449: `sleepNudgeLead` — 就寝の提案を出し始める「目標の何分前から」。未設定なら就寝リズムのカウントダウンに合わせる
- 3451: `quietHours` — 端末通知を鳴らさない時間帯（バナーは出る）。from==to なら無効
- 3452: `inQuietHours`
- 3457: `notifyRepeatMin`
- 3458: `nudgeCfgPayload`
- 3459: `applyNudgeCfg`
- 3460: `saveNudgeCfg`
- 3462: `canNotify` — 端末通知（ローカル通知）。サーバなしのためアプリ起動中/バックグラウンド中のみベストエフォート
- 3463: `requestNotify`
- 3467: `fireNudgeNotification`
- 3476: `nudgeNotifyTick` — 「通知を出さない時間帯」の間は鳴らさない（アプリ内のバナーは今までどおり出る）
- 3488: `getNudgeState` — 当日・トリガー別の snooze/dismiss/answered 状態
- 3489: `saveNudges`
- 3490: `nudgeR`
- 3491: `nudgeActive`
- 3492: `snoozeNudge`
- 3493: `dismissNudge`
- 3496: `mealKeyFromTitle`
- 3502: `mealRoutineDone`
- 3504: `scheduledMealsForDay` — その日の予定から食事の予定時刻を集める（同じ食事は最も早い予定を採用）。{key,startMin,label}[]
- 3512: `currentMealDue` — 予定時刻を過ぎて未記録の食事があれば返す（予定時刻〜+2時間の間だけ提案）
- 3519: `evalNudges` — 全ルールを評価して最優先の1件を返す（なければ null）
- 3546: `afterMoodRecorded` — （絵文字5択だった頃と同じしきい値。1〜10 のうち 4以下＝落ち込み、10＝たかぶり）
- 3552: `nudgeBanner`
- 3583: `modeTotalsForDay`
- 3585: `modeTotalsForRange` — 複数日のモード別時間を合算（キー→ミリ秒）
- 3589: `modeSessionsForRange` — 合計は modeTotalsForRange と一致する。
- 3604: `modeSegmentsForDay` — その日(0〜24時)を、選択していたモードで切り出したセグメント。予定タブの色帯と日別集計で共用。
- 3615: `routineItemSec` — ルーティン項目の当日の計測秒（タイマー式：セッション/開始終了の合計。実行中は現在まで加算）
- 3618: `openRoutineTimeEdit` — モード画面からルーティンの記録時刻を直す（タスクタブと同じ画面を開く。vd はモード画面の日＝state.rtEditVd）
- 3629: `rtTimeChip` — 「7:30 ✏️」のような小さい時刻ボタン（押すと時刻を直す画面）
- 3631: `routineItemRow`
- 3699: `lifeTick`
- 3701: `renderModeSwitcher` — フルスクリーン：モード切替画面（生活モード＋ケアモード＋編集）
- 3748: `renderModeEditor`
- 3803: `notifyNumField` — ①全体のON/OFF ②端末通知 ③通知を出さない時間帯・再通知の間隔 ④項目ごとのON/OFFと時刻・分
- 3811: `nudgeRuleCard` — 1項目ぶんのカード（ON/OFF＋その項目の時間設定）
- 3864: `renderNotifyPanel`
- 3872: `renderNudgeConfig`
- 3928: `addWaterGlass` — 💧 水を1杯（0.2L）足す。モード画面のボタンはどれもこれを使う
- 3932: `waterLogOf` — 合計（daily.water・L）は今まで通り持つ（日記・栄養・分析はそのまま）。明細の無い今までの分は「合計−明細の合計」として扱う
- 3933: `waterNowMin`
- 3934: `waterEffT`
- 3935: `waterTotMl`
- 3936: `waterSetTot`
- 3937: `waterAdd`
- 3941: `waterRemove`
- 3944: `waterMinus` — −：いちばん新しい「その場で押した」記録から減らす（明細が無ければ合計だけ減らす）
- 3950: `waterSetTime` — 飲んだ時刻を直す（v15.140）：その時刻の1件にする（あとで入れた分の時間帯も、直した時刻にそろえる）
- 3951: `waterFmtT`
- 3952: `waterL`
- 3954: `waterSummaryText` — 見出しに出す一言：最後に押した時刻・今日の回数・あとで入れた分
- 3958: `addWaterL`
- 3961: `waterWorkSpan` — 仕事の時間帯（その日の0時からの分）：勤務の実績があればそれ、無ければ予定の勤務
- 3965: `waterPrepOf` — 残りを入れると「飲んだ量＝準備した量−残り」を、あとで入れた分（back・prepUid つき）として明細に残す（入れ直すと、その1件を直す）
- 3966: `waterPrepAdd`
- 3970: `waterPrepDrinkChoices` — 🧴 準備した飲み物の中身にできる品目（v15.162）：食べたものの一覧のうち、1人前の水分（w）がある品目
- 3972: `waterPrepDrinkTotals` — 準備した飲み物から飲んだ分（明細）の、中身ごとの合計：[{name,ml}]。uptoMin を渡すとその時刻まで
- 3975: `waterPrepRemove`
- 3977: `waterPrepDrank` — v15.141：残りは保存せず「準備した量 − つながる明細（prepUid）の合計」で出す。飲むたび・残りを入れるたびに1件ずつ明細に残す（上書きしない）
- 3978: `waterPrepRest`
- 3979: `waterTagPrep`
- 3981: `waterPrepDrink` — その場で準備した水から飲んだ（100ml）
- 3984: `waterPrepSetRest` — 残りを入れる：前の残りとの差を、今回飲んだ分として1件足す（減っていなければ、新しい分から減らす）
- 3994: `waterPrepOpen` — 🏁 途中で終了・🌅 翌日へ持ち越し（v15.144）：pp.ended＝{at, reason:'stop'｜'carry', rest:そのときの残り, to?:持ち越した…
- 3995: `waterPrepEnd`
- 3996: `waterPrepReopen`
- 3998: `waterPrepCarry` — 起きて新しい日になったら、前の日に飲みきっていない準備した水を、残りの量でその日に持ち越す（1回だけ）
- 4006: `waterPrepAutoEnd`
- 4009: `waterPrepCarryCheck`
- 4010: `waterPrepStatus`
- 4011: `waterPrepText`
- 4013: `waterPrepRows` — 普通の飲水画面（モード画面・日記）に出す：準備した水ごとに残りと「🧴 100ml 飲んだ」
- 4031: `waterNavRow` — 3つのボタン：🕘 あとで ／ 🧴 準備した水 ／ 📋 明細
- 4035: `openWaterModal`
- 4036: `renderWaterModal`
- 4147: `waterWorkAskCard` — 仕事のあとの声かけ：仕事が終わってから6時間以内で、仕事中の水をまだ入れていなければ、ウィジェットに出す
- 4164: `appendModeWater` — 💧 飲水量（v15.110）：どのモード画面にも同じ行を出す（保存先は日記の飲水量 daily.water と同じ）
- 4179: `openAddDrink` — 🍺 飲み物の追加画面を開く（アルコールタブと同じ）。nextDay＝翌日扱いで記録する（深夜0時すぎの基準日ずれ）
- 4184: `openFoodFor` — ・品目名の一覧（foods）に無くても、食事ごとの記録（foodLog）にある品目は選んだ状態にする
- 4191: `openFoodRecord`
- 4193: `foodMerge3` — 自分の変更（開いた時点 base → 画面の draft・sel）を、いまの記録 cur に重ねる。返す {log, foods}
- 4207: `foodRebase` — 記録画面を開いている間に同期などで記録が変わったら、画面の中身を最新に合わせ直す（自分の変更は残す）

### 🧘 瞑想タイマー（🛋休息モード）（4215行〜）

- 4223: `timerVibrate`
- 4224: `medChime`
- 4231: `medStart`
- 4239: `medStop`
- 4240: `medFinish`
- 4246: `medEnsureTick`
- 4256: `openEditDrink` — 飲み物の記録を編集画面で開く（アルコールタブ・🍶飲み/🍻外飲モードの一覧で共通・v15.131）
- 4257: `drinkRecordList`
- 4276: `meditationTimerCard`
- 4297: `lifeActionBtn`
- 4299: `lifeRoutineChecklist` — 指定した項目リストを1枚のチェックリストカードとして描画（見出し・達成数・合計時間つき）
- 4314: `ctShowModes` — v15.108：「表示するモード」（ct.showModes）を選んだものは、そのモードに出す（選んでいなければ既定モード）
- 4315: `ctInMode`
- 4316: `customTodosForMode`
- 4337: `modeCustomTodoRow` — 定期ルーティンの1行（チェック式＝✓トグル／時間計測式＝▶開始・⏹停止）。予定タブにあったものと同じ操作。
- 4397: `appendModeRoutines` — そのモードに割り当てられたルーティンを、まとめごとのカードにして inner に追加する
- 4411: `appendModeCustomTodos` — 🔁 定期ルーティン（このモードに割り当てた分）をカードにして追加
- 4422: `modeTagPicker` — 🏷 モードのタグを選ぶカード（交流モードなど）。その場で追加・改名・削除もできる。
- 4460: `renderLifeScreen` — 背景のグラデーションは上が半透明なので、下に #0b1120 を敷いて後ろのアプリ画面が透けないようにする
- 4606: `getSelfChecksCfg`
- 4611: `saveSelfChecksCfg`
- 4613: `selfChecklistCard` — モードのチェックリスト（表示＋その場編集）。チェック状態は state.selfChecks に添字で保持（モード起動ごとにリセット）
- 4650: `getSelfModeLog`
- 4651: `saveSelfModeLog`
- 4653: `enterSelfMode` — resume=true（既に進行中のモードを開き直した）のときは、経過時間・チェック・待ちタイマー・メモ・気分を引き継ぐ
- 4666: `selfModeStartAt` — 開き直しやアプリ再起動でもリセットされないようモードセッションの開始時刻を使う。
- 4672: `exitSelfMode` — opts.keepMode＝モードの時間は終わらせない（このあと自分で次のモードを選ぶとき。選んだ時点で朝の時間が終わる）
- 4699: `leaveSelfScreen` — ヘッダーの現在モードバーからいつでも戻ってこられる。
- 4703: `selfModeTick`
- 4707: `breathingGuide`
- 4718: `selfCondHour` — 記録先は基準日(activeDay)の「現在の時刻」。
- 4722: `selfCondDay` — 「前日の同じ時刻」（＝24時間前）に入ってしまうため、ここでは必ず実際の日付を使う。

### 💓 脈拍（任意）：数字を入れるか、15秒のタイマーで測る（4723行〜）

- 4728: `pulsePhaseAt`
- 4729: `pulseStart`
- 4730: `pulseStop`
- 4731: `pulseEnsureTick`
- 4743: `pulseValid`
- 4745: `tempValid` — 🌡 体温（任意・v15.117）：34.0〜42.0℃、0.1刻み。体調記録（logs[].temp）に保存。脈拍と同じく時間ごとの記録画面とモード画面の体調カードの両方に出す
- 4746: `tempField`
- 4762: `pulseField` — cur＝いまの値（回/分 or null）、onSet(v)＝値を入れる、key＝どの入力欄か、pal＝色
- 4815: `selfCondRecorded` — その時間に体調の記録があるか（体調記録タブで入れた分も含む）
- 4821: `selfCondBuf` — 入力中の下書き（日付＋時刻が変わったら既存の記録から作り直す）
- 4836: `appendModeCondition` — どのモード画面でも同じ体調記録カードを出す。その時間に記録があれば1行の記録済み表示にする。
- 4842: `selfCondDoneRow` — 記録済みの時間は入力欄を出さず、1行の記録済み表示（✏️で修正できる）
- 4863: `selfConditionCard`
- 4938: `selfActionBtn`
- 4940: `ejacRows` — 💧 射精の記録：一覧の取得と、記録/編集モーダルの起動・削除。生活記録とエロモードで共用。
- 4946: `openEjacModal` — 0時を過ぎていると今の時刻は基準日の「翌日」にあたるので ON にして渡す（飲み物の追加と同じ扱い）。
- 4955: `deleteEjac`
- 4964: `ejacSectionForMode` — 🔥エロモード内の「射精の記録」セクション（記録画面を開く／一覧／編集・削除）
- 4992: `renderSelfMode`
- 5161: `bigExitBtn` — opts.pick＝記録して終えたら、決まったモードへは移らず「モードを選ぶ」画面を開く（☀️朝モード）

### ウィジェット（今日の予定＋ルーティンをまとめて素早く確認・チェック）（5168行〜）

### 🌙 前日から続いている計測（v15.109）（5170行〜）

- 5173: `todoTimerOpen` — その日の分をまだ始めていない（除外もしていない）ときだけ、前日の「計測中」を引き継いで見せる。
- 5174: `todoTimerDay`
- 5182: `todoOpenStart`
- 5183: `stopTodoTimerOn`
- 5186: `ctTimerDay`
- 5194: `ctTimerRec` — 表示用の記録（前日から続いていれば前日の記録の写し＋_carryFrom）

### ⏱ 計測中のルーティン・定期ルーティン（v15.108）（5195行〜）

- 5201: `autoSwitchHold` — 😴 睡眠前・睡眠のあいだは、画面を閉じていても自動では切り替えない（v15.174）
- 5202: `autoSwitchModeFor`
- 5209: `autoSwitchModeAmong` — 紐づくモードが複数あるときは、どれにするか選ぶ（v15.172）。1つなら今までどおりすぐ切り替える
- 5225: `actStartsOf`
- 5226: `actStartFor`
- 5227: `actStartBegin`
- 5230: `actStartCancel`
- 5232: `actStartHM` — その日の0時から数えた分 → 時・分・翌日か（0未満は0時、2日目より先は翌日の23:59 にとどめる）
- 5233: `actStartFinish`
- 5239: `actStartControls` — 予定の画面に出す：▶ 今から開始 ／ 実施中（⏹ 終了して実績に記録・取り消す）
- 5255: `runningTimers`
- 5272: `stopRunningTimer`
- 5278: `runningTimersCard`
- 5294: `renderWidgetView`
- 5681: `exitWidget`

### 今日タブ（5683行〜）

- 5684: `renderToday`

### 🌙 中途覚醒を睡眠と同じ「時刻の欄＋今」で記録する（5696行〜）

- 5700: `newAwakeUid` — 同じ日の中で重ならない uid（同じミリ秒に自動と手入力が重なっても取り違えないように）
- 5701: `openAwake`
- 5702: `awakeSpanMins`
- 5703: `setAwakeStart`
- 5709: `setAwakeEnd`
- 5718: `awakeRange` — 夜の通し分（その朝の前日 0:00 起点。12時より前は朝の側）。中途覚醒の重なりを調べるのに使う
- 5719: `awakeFromRange`
- 5724: `mergeAwakeInto` — まとめた記録は先にあった方の uid を引き継ぎ、ケアから入った印（modeLabel）はどれかに付いていれば残す。

### 💤 昼寝も中途覚醒と同じ「時刻の欄＋今」（v15.105）：寝た時刻だけ入れると「記録中」（open:true・mins:0）、起きた時…（5735行〜）

- 5736: `openNap`
- 5737: `setNapStart`
- 5742: `setNapEnd`
- 5748: `cancelOpenNap`
- 5749: `cancelOpenAwake`
- 5750: `awakeTimeRow`
- 5771: `buildSleepSections` — 睡眠関係のセクション（睡眠・就寝リズム・中途覚醒・昼寝）。生活記録から【睡眠】サブタブへ分離

### 🛏 夜ごとの睡眠（分析→睡眠の履歴で使う）（5921行〜）

- 5926: `sleepLogNight`
- 5948: `sleepLogNights` — 直近n夜（今夜から過去へ）。今夜はまだ就寝前のことがあるので、記録があるときだけ含める
- 5954: `sleepLogSummary` — 平均などのまとめ（記録のある夜だけで計算）
- 5968: `sleepLogBand` — 1夜ぶんの帯（18:00〜翌12:00）。就寝→起床を塗り、中途覚醒は抜き、寝支度と就寝目標の印を出す
- 5994: `sleepNightJumpDS` — 行をタップしたときの行き先もその朝に合わせる。まだ朝が来ていない夜（今夜）は就寝日のまま。
- 5996: `sleepNightRow` — 夜ごとの1行（分析→睡眠の履歴）
- 6032: `sleepLogLegend`
- 6036: `goToSleepHistory`
- 6037: `renderSleepPanel`
- 6053: `renderDailyPanel`
- 6263: `renderSummaryCard`

### 目標タブ（6293行〜）

- 6295: `getGoalKey`
- 6314: `goalPeriodLabel`
- 6333: `saveGoalTree` — 目標ツリー（年間目標→下位目標へ掘り下げる階層構造）
- 6334: `gtNewId`
- 6336: `gtFind` — 再帰探索：id のノードと親配列を返す
- 6346: `gtCollectByPeriod`
- 6354: `dailyGoalStart` — 一日目標の複数日対応：dailyEnd があれば periodKey の日付〜dailyEnd の各日に表示。完了は日ごと(dailyDone)。
- 6355: `isRangeDaily`
- 6356: `gtDailyActive`
- 6357: `gtCollectDaily`
- 6360: `gtCollectPeriodlessActive` — 予定タブ・今日ヴィジェットに「今やるべき具体目標」として表示するため。{node, anc}（ancは連動元の期間目標）。
- 6371: `dailyGoalDone`
- 6372: `setDailyGoalDone`
- 6374: `setGoalDone` — 目標の達成状態を切替。達成時は達成時刻(doneAt)を記録し、予定の「実績」に達成マーカーとして表示できるようにする。
- 6378: `openGoalAsEvent` — fromGoal等の紐付けは一切しないため、予定を実績化しても目標は達成にならず、目標を達成しても予定は消化されない。
- 6396: `goalEvents` — 🎯 その目標から作った予定（単発＋繰り返し）。予定側の goalId で結びつく

### 🎯目標の期間 ↔ その目標から作った予定の日付 を連動させる（6405行〜）

- 6409: `daysBetweenDS`
- 6411: `shiftLinkedEvent` — 予定1件を delta 日ずらす（単発はscheduleの中で移動、繰り返しは開始日をずらす）
- 6429: `syncGoalFromEvent` — 日次＝その日に、週間〜年間＝その日を含む期間に。変えたときは新しい期間のラベルを返す
- 6448: `syncEventsFromGoal` — ② 目標の期間が変わった → その目標から作った予定も同じ日数だけずらす。動かした件数を返す
- 6464: `goalEventTimeLabel` — 予定1件の時間ラベル（終日／繰り返しも扱う）
- 6471: `goToGoalEvent` — その予定を予定タブで開く（日ビュー・その日付へ）
- 6476: `dailyRangeLabel`
- 6478: `goalScheduleTargetDate` — 目標を予定化する際の初期日付：期間目標はその期間内なら今日、未来の期間なら開始日
- 6489: `goalScheduleBtn` — 📅 予定に追加。すでにこの目標から予定を作ってあれば、ボタンではなく**その予定の日付**を出す（タップでその日へ）

### 🎯 目標の達成判定（アプリ内でここ1本に統一する）（6503行〜）

- 6512: `goalRule` — （やっていない日を「やった」ことにしないため）。
- 6521: `goalAchieved`
- 6532: `goalGauge` — 進捗ゲージ（直下の子で数える）。子が無ければ null
- 6544: `migrateGoalRules` — ルール自体は「自分で判定」に寄せる（勝手に未達成へ戻さない）。
- 6559: `goalIsRollup` — ゲージで表す目標か（子があり、かつ自分で判定するのでないもの）＝週次などの積み上げ型
- 6561: `goalRuleChooser` — 達成ルールの選択UI（下位目標を作るときと、目標の編集画面の両方で同じものを使う）
- 6578: `goalPeriodRange` — periodKey → 日付範囲 {start,end}
- 6589: `countLinkedRoutineDone` — 連結した習慣（ルーティン/定期ルーティン）の期間内の実施回数
- 6605: `linkedRoutineNames` — 連結習慣の名前一覧
- 6609: `buildGoalCoachContext` — AIコーチ用：目標ツリーを階層・期間・進捗・連結習慣つきで文字列化
- 6626: `gtCollectByPeriodCarry` — same-type の periodKey は同一プレフィックスなので文字列比較で前後判定できる。
- 6640: `pkParse` — periodKey（例 quarterly_2026-Q1）の解析・表示・生成
- 6649: `pkLabel`
- 6658: `pkShort`
- 6668: `pkDefault` — 期間タイプ選択時の既定 periodKey（親の年に合わせ、閲覧中の日付を基準に）
- 6682: `migrateGoalsToTree` — 旧・期間別の自由記入目標(state.goals)を目標ツリーへ一度だけ移行する
- 6701: `gtAddChild`
- 6707: `gtUpdate`
- 6708: `gtDelete`
- 6711: `goalSortDate` — 下位目標の並び替え用の日付キー（期間の開始日。期間なしは末尾）
- 6713: `sortedGoalChildren` — 子目標を日付順に並べる（同日は元の順序を維持＝安定ソート）
- 6714: `renderGoalTreeNode`
- 6772: `renderGoalTreeModal`
- 7011: `renderGoalTree`
- 7046: `renderGoals`
- 7155: `renderGoalPeriodModal` — 期間別カードのヘッダーをタップ → その期間の目標一覧（編集・追加）

### 目標履歴モーダル（7230行〜）

- 7231: `renderGoalHistory`

### 目標履歴編集モーダル（7304行〜）

- 7305: `renderGoalEditModal`
- 7368: `renderKondo`
- 7521: `renderCravingGraph` — 飲酒欲求（時間別）グラフ。閲覧のみ（入力は体調記録の各時間から）。アルコールタブに表示。
- 7548: `doFetchWeather`

### スコア記録モーダル（7601行〜）

- 7602: `openScoreModal`
- 7610: `renderScoreModal`

### 🍽 食べたものの一覧（自分で編集できる）（7688行〜）

- 7691: `defaultFoodCats` — 記録（daily.foods）は品目の「名前」の配列なので、一覧から消しても過去の記録はそのまま残る。
- 7693: `getFoodCats` — 既定の一覧は「まだ一度も保存していないとき」だけ使う。自分で変えた一覧が常に優先で、空にしても初期の内容は戻さない
- 7694: `saveFoodCats`
- 7695: `foodCatOf`
- 7696: `foodDaysWith`
- 7698: `addFoodItem` — 追加：空・同名（どのカテゴリでも）は受け付けない。戻り値はエラー文（""＝成功）
- 7705: `renameFoodItem` — 名前を変える。past=true なら過去の記録の名前も変える（同じ食べ物として続けて数えるため）
- 7722: `removeFoodItem`
- 7726: `setFoodEmoji`
- 7731: `moveFoodItem`
- 7735: `addFoodCat`
- 7740: `setFoodCat`
- 7741: `removeFoodCat`
- 7742: `moveFoodCat`

### 食材選択モーダル（7747行〜）

- 7748: `foodInput`
- 7754: `foodMiniBtn`
- 7760: `foodAddRow` — 編集モードの品目の追加欄

## 🍽 水分・栄養の「今の目安」（v15.44）（7773行〜）

- 7862: `foodRefKey`
- 7864: `foodNutriRefOf`
- 7876: `getFoodNutri`
- 7877: `saveFoodNutri`
- 7879: `foodNutriOf` — 1人前の値（自分で入れた値 → 最初からの目安 → 食品成分表の目安（名前で探す）→ なし＝未設定）
- 7880: `setFoodNutri`
- 7882: `nutriBody` — 体重（体組成の最新 → 飲酒の設定の体重 → 60kg）と基礎代謝
- 7885: `nutriTrainHours` — その日のトレーニングの時間（🏋️トレーニングモードの時間）
- 7887: `getNutriGoal` — 1日の目標を自分で決めた項目（state.nutriGoal＝{w,p,f,c,fib}。入れていない項目は体重からの自動）
- 7888: `saveNutriGoal`
- 7889: `setNutriGoal`
- 7890: `nutriAutoTargets`
- 7898: `nutriPctOf`
- 7899: `nutriTargets`
- 7911: `setNutriGoalPct`
- 7912: `setNutriGoalKcal`
- 7913: `setNutriGoalMode`
- 7916: `nutriIntake` — log を渡すと保存前の下書き（食べたものの記録画面）で数える
- 7933: `drinkCarbG`
- 7936: `nutriNowMin` — その日の「0時からの分」（0時を過ぎた夜は1440以上）
- 7938: `nutriDayFrame` — 起床・就寝目標（分）と食事の時刻
- 7948: `nutriPace` — 今の目安：水分（ml）と栄養（1日の何割か＋次の食事）
- 7958: `foodNotesOf` — 品目に付けたメモ（その日の foodLog の note。食事ごとに違えば「・」でつなぐ）と、メモつきの表示名（v15.106）
- 7959: `foodWithNote`
- 7960: `foodDraft`
- 7963: `newFoodLogUid`
- 7968: `foodMealTimes`
- 7973: `foodMealNearest`
- 7976: `foodMealOf`
- 7978: `foodMealT` — 記録に入れる t：区分の目安の時刻。ただし今日の記録で目安がまだ先なら今の時刻（食べたから記録する＝もう「とった」量に数える）
- 7980: `foodMealNextFree` — 同じ品目を別の食事でも食べた（2行目以降）ときの区分：いつもの区分がまだ使われていなければそれ、使われていれば次の食事から空いているもの
- 7983: `foodMealDefault` — 新しく選んだ品目の区分：🍺飲みモードの上から開いたら晩酌、ほかは今の時刻にいちばん近い食事（基準日が今日でなければ夕食）
- 7986: `foodDraftAdd` — meal を渡せばその区分で（渡さなければ foodMealDefault）
- 7987: `fmtFoodT`
- 7989: `foodNutriEditor` — 品目の栄養（1人前あたり）を直す欄
- 8007: `nutriRow` — 水分・栄養の1行（とった量／今の目安・バー・1日の量）。ウィジェットと日記の💧飲水量で共通
- 8024: `nutriCard`

### 🕰 しばらく食べていないもの（8081行〜）

- 8084: `foodLastEatenMap`
- 8085: `foodStaleList`
- 8091: `foodDaysAgoLabel`
- 8093: `foodNutriFolded` — 食べたものの「今の栄養」（たんぱく質・脂質・炭水化物・食物繊維。ウィジェットと同じ1行ずつ）。log＝保存前の下書き
- 8094: `foodNutriNow`
- 8107: `foodStaleLine` — モード画面の1行：しばらく食べていないもの（上位5品）。タップで食べたものの記録を開く
- 8115: `scaleFoodUnit` — 1人前の単位を量に合わせて（例：「1パック(45g)」×1.5 →「1.5パック(68g)」・「1/2個(70g)」×2 →「1個(140g)」・「100g」×1.5 →「150…
- 8126: `foodCatFoldSet` — 食べたものの記録：分類ごとの畳み（畳んだ分類をこの端末に覚える）
- 8127: `foodCatFolded`
- 8128: `setFoodCatFolded`
- 8129: `renderFoodModal`
- 8300: `saveFoods`

## 予定タブ（日・週・月・やること・買物）（8313行〜）

- 8320: `getDefaultColor`
- 8321: `setDefaultColor`
- 8324: `colorNameOf`
- 8327: `getColorLabels` — 色に付ける意味（例：食事・運動）。{ "#hex(小文字)": "ラベル" }
- 8328: `setColorLabel`
- 8329: `colorPickerRow`
- 8346: `saveSchedule`
- 8349: `saveRepeatEvents`
- 8352: `saveTasks`
- 8357: `parseDS` — 日付ユーティリティ
- 8358: `fmtDS`
- 8359: `addDays`
- 8361: `mdLabel` — 共通の整形ヘルパー（各所でインライン定義していた重複を集約）
- 8362: `hhmm`
- 8365: `getNightAwakeMins` — ds の朝までの夜（＝前日の夜）の中途覚醒の合計分。中途覚醒は夜の日（前日）に持つ

### 🛌 眠りの質（主観・1〜5）とひとことメモ（8366行〜）

- 8370: `sleepQualOf`
- 8371: `sleepQualDef`
- 8372: `sleepQualColor`
- 8374: `setSleepQual` — 同じ評価をもう一度押したら取り消し（押し間違いをその場で消せるように）
- 8375: `sleepNoteOf`
- 8376: `setSleepNote`
- 8378: `dreamOf` — 💭 夢。起きた直後ほど覚えているので、睡眠モードの画面からも書けるようにする（保存先は質と同じ朝の日付）
- 8379: `setDream`
- 8382: `sleepNoteField` — 🛌 眠りの質の「ひとことメモ」（日記→睡眠と睡眠モードの画面で同じものを使う）
- 8390: `dreamField`
- 8399: `sleepQualPicker` — 評価を選ぶボタンの並び（睡眠タブでも睡眠の履歴でも同じものを使う）。sm=小さい版
- 8415: `getNightSleepHours` — その日の朝に起きた睡眠(＝前日の就寝→当日の起床)の時間数（中途覚醒を差し引いた実睡眠）。未記録は null
- 8422: `migrateFoods` — 旧食材「ヨーグルト・乳酸菌飲料」を「乳酸菌飲料」に置き換え
- 8433: `migrateSleepModel` — 旧睡眠(sleepStart=就寝/sleepEnd=起床、同日)を新モデル(bedTime=当夜就寝/wakeTime=当朝起床)へ移行
- 8451: `repeatMatches` — 繰り返し予定が指定日にマッチするか
- 8478: `daySpanInclusive` — 2つの日付（YYYY-MM-DD）間の日数（含む両端）：同日=1
- 8479: `getEventsForDate`
- 8503: `repeatLabel` — 繰り返しタイプのラベル
- 8516: `itemAbsSpan` — 日跨ぎ対応：予定/実績の絶対分スパン（endNextDay または 終了<開始 で翌日へ延長）
- 8525: `crossOwnerSeg` — 所有日(vd)に表示する部分：[start, min(1440,end)]
- 8527: `crossTailSeg` — 翌日にまたがった尾部：[max(0,start-1440), end-1440]（開始が翌日の実績は翌日側で正しい開始時刻に）
- 8531: `goalActualsForDate` — 通常目標は node.doneAt、範囲一日目標は dailyDone[vd] のタイムスタンプを達成時刻に使う。
- 8549: `getRoutineOverride` — ルーティン実績ブロックの「その日だけの表示名・メモ」上書き（所有日DD＋グループキーで管理）
- 8550: `setRoutineOverride`
- 8551: `clearRoutineOverride`
- 8552: `routineOverrideTitle`
- 8554: `actualNoteOf` — 実績（睡眠・飲酒など、専用の編集を持たないブロック）へのメモ。日付＋キーで管理
- 8555: `setActualNote`
- 8556: `openActualMemo`
- 8557: `renderActualMemoModal`
- 8575: `getActualActivities`
- 8804: `openAddEvent` — 予定の新規追加（時刻タップからも利用）
- 8818: `openRoutineActualEdit` — ルーティン実績ブロックの「その日だけ」表示名・メモを編集
- 8826: `renderRoutineActualEditModal`
- 8863: `openActualEdit` — 実績（予定外の突発的な行動を含む）の追加・編集
- 8886: `renderActualModal`
- 8976: `ctClipToVd` — 計測の区間 [開始, 終了（無ければ今）] のうち、日 vd にかかる分を、その日の0時からの分で返す。かからなければ null
- 8979: `getPlannedExtras` — 左（予定）列に出すパターン由来のブロック（シフト計画＋パターン予定）
- 9050: `dayOccupancy` — 予定追加モーダルで「その日の予定・空き時間」を確認するために使う。excludeUidの予定は除外（編集中の自分自身）。
- 9076: `effectivePattern` — 「この日以降で時間を変更」（過去はそのまま）: p.reschedules の中で from<=ds の最新セグメントを適用
- 9092: `patternTimesFor` — どの日に掛かっていたかを調べるために使う）
- 9123: `patternCoversDay` — 予定の描画とまったく同じ計算をして、0時をまたぐぶんだけを「前日分」として扱えるようにする。
- 9133: `openPatternEdit` — パターン予定ブロックのタップ → 編集モーダル
- 9139: `timeField` — 自由入力の時刻フィールド（HH:MM）
- 9147: `renderPatternEditModal`
- 9351: `renderPlanCustomTodoModal` — 予定に出ている定期ルーティンをタップ → この日のみ削除など
- 9598: `padBody` — 汎用サブタブハブ（サブバー＋本文）
- 9599: `renderSubHub`

### 日記ハブ（生活記録・体調記録・アルコール）（9617行〜）

## トレーニング：体組成記録（写真から自動入力・推移）＋ ルーティン連動（9619行〜）

- 9628: `getBodyComps`
- 9629: `saveBodyComps`
- 9630: `bodyCompsSorted`
- 9631: `latestBodyComp`
- 9632: `prevBodyComp`
- 9633: `upsertBodyComp`
- 9634: `removeBodyComp`
- 9636: `parseJSONLoose` — ゆるくJSONを取り出す
- 9637: `bcNum`
- 9639: `fileToDownscaledBase64` — 画像を縮小してbase64（data:接頭辞なし）に
- 9641: `extractBodyCompFromPhoto` — 写真から体組成をAIで読み取り→確認フォームへ
- 9655: `openBodyCompForm`
- 9656: `renderBodyCompModal`

### ルーティンのトレーニング（timer/multi）連動（9681行〜）

- 9682: `trainingRec`
- 9683: `trainingSessions`
- 9684: `trainingMinutes`
- 9685: `gymVisited`
- 9686: `gymCountThisWeek`
- 9687: `gymCountThisMonth`
- 9689: `bcTrendChart` — 体組成の推移ミニ折れ線（metric）

### ワークアウト（種目/マシン・重量・回数・セット）。日次に保存（9706行〜）

- 9707: `workoutsOn`
- 9708: `setWorkouts`
- 9709: `addWorkout`
- 9711: `allWorkouts` — 全履歴（日付つき・新しい順）
- 9713: `workoutNames` — 種目名の一覧（最近使った順）
- 9715: `lastWorkout` — その種目の直近記録（今日vd以外の最新、無ければ全体の最新）
- 9717: `bestWorkout` — 最高の負荷：重量がいちばん重い回（同じ重量なら回数×セットが多い回）
- 9719: `woTotalReps` — 回数×セット（セットが無ければ1セット）
- 9721: `bestVolumeWorkout` — 最高の回数：回数×セットがいちばん多い回（同じなら重い回）

### 有酸素（ランニングマシン等：速度km/h・時間min・距離km）。日次に保存（9723行〜）

- 9725: `cardioOn`
- 9726: `setCardio`
- 9727: `addCardio`
- 9728: `allCardio`
- 9729: `cardioNames`

### タイマー式有酸素：区間(segment)ごとに速度を保持し、距離は速度×時間から自動計算（9730行〜）

- 9731: `cardioRunning`
- 9732: `cardioSegSeconds`
- 9733: `cardioSegDistanceKm`
- 9734: `fmtSecMS`
- 9736: `cardioLive` — 進行中セッションの現在値（最終区間は開始時刻から現在までを加算）
- 9745: `startCardio`
- 9747: `_cardioCloseLastSeg` — 進行中セッションの最終区間を閉じる（経過秒を確定）
- 9748: `cardioChangeSpeed`
- 9749: `stopCardio`

## 🌙 寝支度の時間のポップアップ（v15.104）：寝支度の時刻（就寝目標 − 寝支度にかける分＝windTarget…（9751行〜）

- 9759: `nightGateToggle` — ポップアップの一覧の1行をタップ：済み ⇄ まだ（v15.119）。ルーティンは睡眠前モードと同じ toggleTodoQuick、定期ルーティンは完了／取り消し（計測中なら止め…
- 9769: `nightGateItemsBox` — ポップアップの「今夜のルーティン」（タップでチェック。押すたびにこの部分だけ作り直す）
- 9787: `nightGateItems` — ポップアップに出すルーティン（その夜の分）：毎日のルーティンはいつも、定期ルーティンはその夜に該当する（繰り越し含む）ときだけ
- 9799: `getNightGateCfg`
- 9801: `saveNightGateCfg`
- 9802: `nightGateRec`
- 9803: `setNightGateRec`
- 9805: `nightGateDue` — いま出すか：寝支度の時刻を過ぎて（5時間以内）、まだ始めていない・寝ていない・例外にしていない・延長中でない
- 9817: `gateSyncOn`
- 9818: `gateHoldFor`
- 9819: `gateReleaseHold`
- 9820: `gateFreshOk`
- 9829: `nightGateCheck`
- 9839: `nightGateShow`
- 9865: `renderNightGatePanel` — ⚙設定のカード
- 9908: `windDownAtFor`

## 🔁 定期ルーティンのお知らせ（v15.120）：選んだ定期ルーティンは、その日の開始時刻になったら全画面のお知らせを…（9910行〜）

- 9916: `getCtGateCfg`
- 9918: `saveCtGateCfg`
- 9919: `ctGateItemCfg`
- 9920: `ctGateRec`
- 9921: `setCtGateRec`
- 9923: `ctGateDue` — いまお知らせを出す回（いちばん早く始まったもの）。無ければ null
- 9940: `ctGateCheck`
- 9952: `ctGateShow`
- 9981: `gateItemsPicker` — 📋 お知らせに一緒に出すルーティンを選ぶ（ルーティン＋定期ルーティン）。items＝[{t:"item",id}｜{t:"ct",uid}]、onSet(新しい items)、…
- 10001: `renderCtGatePanel` — ⚙設定のカード

## 🔒 体調ロック（v15.100）：体調が悪いとき（体調の点数が低い・睡眠が短い・ケアのモード中）は、（10033行〜）

- 10041: `getLockCfg`
- 10043: `saveLockCfg`
- 10044: `getLockLog`
- 10045: `addLockLog`
- 10046: `lockUnlockedUntil`
- 10048: `lockSleepHours` — 体調ロックで見る睡眠（v15.156）：前の夜の睡眠＋その日の昼寝（寝ている途中の昼寝は、いままでの分）。前の夜が未記録なら null
- 10055: `lockReasons` — いまロックがかかる理由（無ければ空）
- 10064: `lockActive`
- 10066: `lockGate` — 止めて考える画面（#root の外に出すので、どの画面の上でも出る）。opts={kind,label,proceed,hold?}
- 10092: `lockStatus` — いまの状態：off（設定でOFF）／clear（条件なし）／locked（停止中）／unlocked（理由を書いて解除中）。key は変わったかどうかを見るため
- 10097: `lockStatusPopup` — ヘッダーの「🔒 停止中」を押したとき：何が止まっているか・理由・解除の取り消し・設定へ
- 10116: `shopHoldLeft`
- 10118: `renderLockPanel` — ⚙設定のカード

## 🧘 ヨガ・ストレッチ（動画で運動・v15.98）：YouTube の動画を流しながら、その時間を記録する。（10144行〜）

- 10149: `stretchOn`
- 10150: `setStretch`
- 10151: `ytIdFromUrl`
- 10153: `getYtFavs`
- 10154: `saveYtFavs`
- 10155: `ytFavTouch`
- 10158: `stretchSeconds` — 区間の合計（秒）。開いている区間は「いま」まで
- 10160: `stretchRunning` — 計測中の記録（前日から続いていることもある）
- 10161: `stretchUpd`
- 10162: `stretchSegOpen`
- 10163: `stretchSegClose`
- 10164: `stretchIsOn`
- 10166: `startStretch` — 始める（videoId なし＝動画なしで、すぐ計測を始める）
- 10175: `finishStretch` — 終えて記録する（1分未満は残さない）

### プレイヤー（#root の外）（10183行〜）

- 10185: `ytLoadApi`
- 10190: `ytDockEl`
- 10193: `ytDockPad`
- 10197: `ytDockClose`
- 10199: `ytDockOpen`
- 10234: `cardioTickFn`
- 10235: `lastCardio`
- 10236: `bestCardioDist`

### 🏋️ トレーニング履歴（分析タブ）（10237行〜）

- 10239: `trainDay` — 1日ぶんのトレーニングを1つにまとめる。ボリューム＝重量×回数×セットの合計
- 10251: `trainDays` — 直近n日のうち、記録のある日だけ（新しい順）
- 10252: `trainHistSummary`
- 10259: `workoutsByName` — 期間内の種目別まとめ（回数の多い順）。items は新しい順
- 10274: `woLabel` — 1回ぶんの表示（40kg × 10回 × 3セット）
- 10276: `caLabel` — 有酸素1本ぶんの表示
- 10283: `renderTrainingPanel`
- 10578: `renderDiaryHub`

### タスクハブ（TODO・目標・やること・買物）（10592行〜）

- 10593: `renderTaskHub`

### 設定タブ：ルーティン設定パネル（10604行〜）

- 10605: `routineTypeOf`
- 10606: `renderRoutinePanel`

### 設定ハブ（ルーティン設定・出力・読込）（10718行〜）

- 10719: `renderShiftPanel`
- 10780: `renderPlanPatternPanel`

### 表示（文字サイズ）（10994行〜）

- 10996: `getFontScale` — インラインpx指定が多いため、アプリ全体を一律ズームして拡大する方式。
- 10997: `applyFontScale`
- 10998: `setFontScale`
- 11000: `renderColorLegendPanel` — 🎨 色の意味（凡例）：各色に「食事」などの意味を付ける。カラーピッカーに表示される。
- 11024: `renderDisplayPanel`

### 機能一覧（目次）（11039行〜）

- 11083: `renderFeatureIndexPanel`
- 11111: `renderModeSettingsPanel`
- 11137: `goToNotifySettings` — 設定画面の「🔔 通知」を開く

### 設定画面：各項目をたためるようにする（11138行〜）

- 11141: `getSettingsOpen` — 見出しをタップで開閉できるようにし、閉じているときは中身を外す。開閉状態は保存する。
- 11148: `saveSettingsOpen`
- 11149: `isSettingOpen`
- 11150: `openSetting`
- 11152: `renderRecordStartPanel` — 📅 記録の開始日の設定カード（v15.112）
- 11166: `collapsibleSetting`
- 11182: `alexaShareLinkWarn` — よくある貼り間違い：Alexaアプリの「共有リンク」はルーティンを起動しない（QRコードのページが出るだけ）
- 11189: `alexaStatusHint` — 宛先が返した番号から、次に見るところの見当をつける
- 11198: `alexaShareLinkBody`
- 11204: `alexaTestResultBox` — テストの結果。返事が長いので消えるトーストではなく、画面に残して全部読めるようにする
- 11241: `copyText` — 文字列をコピー（クリップボードが使えないときは選択してもらう）

### ⏰ 時刻で鳴らす（サーバに予約を預ける）（11249行〜）

- 11253: `alexaRefOf`
- 11256: `alexaPlanItem`

### 🔇 特定の日・特定の回だけ鳴らさない（11263行〜）

- 11266: `getAlexaMute` — 日ごとに止めた日は、モードに入ったときの呼び出しも止める。過ぎた日付は保存のときに捨てる。
- 11267: `pruneAlexaMute`
- 11268: `alexaDayMuted`
- 11269: `alexaItemMuted`
- 11270: `setAlexaDayMute`
- 11271: `setAlexaItemMute`
- 11273: `alexaReservations` — サーバに預けるのは、止めていないものだけ
- 11275: `alexaReservationsAll` — これから ALEXA_PLAN_DAYS 日ぶんの「鳴らす予定」を作る（古い順・止めたものも含む）
- 11310: `alexaPlanHash`
- 11312: `alexaSyncPlan` — サーバへ預ける。中身が前と同じなら送らない
- 11337: `alexaServerStatus` — 🩺 サーバーの状態（預かっている予約・最後に時報が動いた時刻・最近の記録）。URL や認証は返ってこない
- 11352: `alexaSrvOutdated`
- 11357: `alexaFmtMin`
- 11359: `alexaRecentInterval` — 最近の時報の間隔（直近3回の差の真ん中）。サーバーの interval は直近12回の真ん中なので、cron を直してもしばらく古い間隔のまま
- 11364: `alexaCronHealth`
- 11379: `alexaSrvBox`
- 11425: `alexaMuteSection` — 🔇 日ごと・1件ずつ止める画面（⏰ 時刻で鳴らす の中）
- 11477: `alexaMaybeSyncPlan` — 起動後と1分ごとの見回りから呼ぶ（変わっていなければ何も送らない）
- 11479: `alexaRefPicker` — トリガーを選ぶ小さな部品（予定・就寝・定期ルーティンで共用）。値は {t,lead} か null
- 11500: `renderAlexaPanel` — 🔊 Alexa連携の設定。トリガーを作り、モード・予定・就寝目標などから選ぶ
- 11689: `renderSaveHistoryPanel` — 🕘 最近の保存（直前10件）。いちばん新しいものから1つずつ戻せる。
- 11719: `renderSettingsHub`

### 予定・タスクの横断検索（11778行〜）

- 11781: `collectSearchItems` — パターン／目標／TODO）を示して、その設定画面へ直接ジャンプできる。
- 11853: `searchNorm` — 検索用に文字をそろえる（v15.115）：全角/半角・大文字/小文字・カタカナ/ひらがな・空白の違いを無視
- 11854: `searchMatch`
- 11855: `renderScheduleSearch`
- 11913: `renderScheduleHub`
- 11940: `routineSetAllDone` — パターン予定に連動したルーティン（セット/単体）が完了しているか（グレーアウト判定用）
- 11948: `normLinkName` — 絵文字・記号・空白は無視して、文字と数字だけで完全一致を見る。
- 11949: `autoLinkRoutine`

### パターン予定の「この日は非表示」↔ 連動ルーティンの「除外」を揃える（11957行〜）

- 11960: `patternLinkedItemIds` — 対応づけは連動ルーティン（明示・自動どちらでも）。起床・就寝・シフト連動は対象外。
- 11967: `patternsLinkedToItem`
- 11969: `patternRoutineDay` — 連動ルーティンが記録される日（planBlockDone と同じ決め方）。非表示中でも求められるようにする
- 11979: `syncPatternHideToRoutines` — パターンを非表示／戻したら、連動ルーティンの除外も合わせる
- 11992: `syncRoutineExcludeToPatterns` — まとめ連動は「全部の項目が除外されたら非表示」（1つでも戻れば表示に戻る）。
- 12008: `patternLinkDone`

### ✓ 実績に出さずに「やった」印だけ付ける（12018行〜）

- 12022: `planDoneKey` — 通常の予定＝uid、パターン予定＝所有日(ovDate)に patternUid を記録する。
- 12028: `planDoneDay`
- 12029: `isPlanMarkedDone`
- 12033: `setPlanMarkedDone`
- 12041: `eventReflected` — 通常の予定が実績に反映済みか（実績に fromEventUid=この予定 のレコードがあるか）
- 12047: `planBlockDone` — 定期ルーティン=所有日でチェック済み／シフト=勤務時間入力／パターン=連動ルーティン完了／通常の予定=実績に反映済み
- 12070: `planRefPassed` — endMin は表示上の終了（日跨ぎでクリップ済み）。終日は日付が変わるまで過ぎない扱い。

### 日スケジュール（予定 vs 実際・0〜24時）（12080行〜）

- 12081: `renderDaySchedule`
- 12579: `attachScheduleGestures` — 予定タブ「日」のジェスチャー：単一指の左右スワイプで前後日、2本指ピンチで1時間の高さ調整

### 週カレンダー（12627行〜）

- 12628: `renderWeekCalendar`

### 月カレンダー（12712行〜）

- 12713: `renderMonthCalendar`

### やることリスト（重要度×緊急度マトリクス）（12757行〜）

### ✅ TODO：「やること」と「やりたいこと」を分けて持つ（12758行〜）

- 12765: `todoKindOf`
- 12766: `todoKindDef`
- 12767: `todoListOf`
- 12769: `getTodoSecOpen` — 開閉状態（両方ともたためる。閉じても件数は見える）
- 12776: `saveTodoSecOpen`
- 12777: `toggleTodoSec`
- 12779: `todoDraft` — 追加欄の入力は「やること」「やりたいこと」で別々に持つ
- 12784: `renderTaskMatrix`
- 12791: `todoSectionCard`
- 12856: `todoItemBox` — TODO 1件ぶんの箱（やること・やりたいこと どちらも同じ中身）

### 買物リスト（食品／消耗品／欲しい物 でタグ分け・内容編集可）（13003行〜）

- 13005: `shopCatOf`
- 13006: `shopCatLabel`
- 13008: `renderTaskList` — opts.onlyCat＝選んでいる分類（上のタブ）のものだけ並べる（🛒買物モード）。タブには未購入の数を出す

### 予定追加・編集モーダル（13128行〜）

- 13132: `duplicateEventDraft` — 🎯目標・🍺飲み予定・タスクとの結びつきは写さない（保存で元の目標や飲み予定の日付が動かないように）。
- 13142: `deleteEventFromModal` — 繰り返しは scope：this＝この日だけ／future＝この日以降／all＝すべて
- 13162: `renderAddEventModal`
- 13587: `parseAIJson` — AI応答からJSONを頑健に取り出す（```フェンス除去＋最初の{…}を抽出）

### AIスケジュール提案（13594行〜）

### AI呼び出し共通（api.php・テキスト応答）（13595行〜）

- 13596: `callAIText`

### AI呼び出し（画像つき・api.phpへimage/base64を送る）（13610行〜）

- 13611: `callAIVision`
- 13626: `chatHistoryText` — 会話履歴を1つのテキストにまとめる
- 13630: `runAICoach` — AIコーチ：朝の一手 / 夜の振り返り（タップ時のみ生成・その日分をキャッシュ）
- 13664: `saveRewards`
- 13666: `customTodoDoneCount` — 定期ルーティンの累計達成回数（全日でチェックされた回数）
- 13668: `fmtDur` — 所要時間の表示（ミリ秒 → 「1時間5分」等）
- 13672: `ctTimerState` — 計測中＝startTime あり・endTime なし／一時停止中＝paused:true（startTime なし・segs あり）／完了＝checked（segs があれば …
- 13673: `ctSegsMs`
- 13674: `ctElapsedMs`
- 13681: `startCustomTodoTimer`
- 13687: `pauseCustomTodoTimer`
- 13690: `stopCustomTodoTimer`
- 13696: `cancelCustomTodoTimer` — 計測をなかったことにする（一時停止中・計測中から）
- 13698: `ctTimerStatus` — 計測中・一時停止中の1行（経過・ここまで）。それ以外は null
- 13702: `ctTimerColor`

### ⏸ 中断の記録と編集（13703行〜）

- 13705: `ctRecSegs` — 中断＝区間と区間のあいだ（前の区間の終わり〜次の区間の始まり）。別に保存はせず、区間から出す。
- 13709: `ctPauses`
- 13713: `ctSegDraftOf` — 編集用の下書き。最初の開始が vd の翌日なら nd（翌日）を付ける
- 13715: `ctHm`
- 13716: `ctHmDiff`
- 13717: `ctSegSplit`
- 13720: `ctDraftTotals`
- 13724: `ctSaveSegDraft` — 下書きを保存する：時刻を順に並べ（前より早ければ翌日）、区間・中断・完了の状態を組み直す。エラーなら文を返す
- 13752: `ctSegListBox` — 計測と中断の並び（詳細画面の表示用）。中断が無ければ何も出さない

### ✏️ 計測中のまま開始時刻を直す（始め忘れ・押し遅れ）（13765行〜）

- 13768: `ctAdjustStart` — hm＝"HH:MM"。いまより後になる時刻は前日とみなす。エラーなら文を返す
- 13780: `openCtStartEdit`
- 13783: `ctStartChip` — 計測中の行に出す「HH:MM 開始 ✏️」。計測中でなければ null
- 13793: `appendModeOverlayModals` — モード画面（生活モード・セルフモード・睡眠前）の上に重ねるモーダル。定期ルーティンの行をタップしたときの詳細・編集と、開始時刻の修正
- 13805: `renderCtStartModal`
- 13835: `ctTimerControls` — ▶ 開始／⏸ 中断＋⏹ 終了／▶ 再開＋⏹ 終了 のボタン（定期ルーティンタブ・モード画面・ウィジェット・詳細で共用）
- 13854: `dayHasAlcohol` — その日にアルコールを摂取したか（翌日開始の飲酒は翌日側にカウント）
- 13860: `alcoholFreeStreak` — 休肝日の連続日数（今日から遡って、飲酒のない日が連続する数）。記録開始日より前は数えない。
- 13868: `anyAlcoholHistory` — 「昨日は飲まなかった」朝の振り返りカード（飲む人向け・午前〜昼に表示）
- 13869: `soberMorningCard`

### 🚱 休肝日の計画（家飲み・会社帰りの買物対策）（13895行〜）

- 13899: `getSoberCfg`
- 13900: `setSoberCfg`
- 13901: `saveSoberCfg`
- 13902: `soberPlanned`
- 13903: `setSoberPlanned`
- 13905: `soberRemindMin` — 声をかける時刻（その日の0時からの分）：勤務がある日は勤務の終わり（＝会社を出る時刻）、休みの日は設定の時刻
- 13910: `soberMsg`
- 13912: `soberWeekStats` — 今週（月〜日）の状況
- 13919: `soberMonthSaved` — 浮いたお金（今月：飲まなかった日×1日あたりの金額）
- 13923: `soberWeekCard`
- 13977: `soberBadge` — 休肝日◯日達成のバッジ（ヴィジェット・予定用）

### 未来投資（短期の衝動を我慢＝未来の自分への投資として記録。回数＋節約額を蓄積）（13982行〜）

- 13995: `getInvestActions`
- 13996: `saveInvestActions`

### 💰 モード画面の未来投資（13997行〜）

- 13999: `getModeInvestCats` — モードごとに「どの分類の行動を出すか」を選び、その画面から1タップで記録する（記録先は達成→未来投資と同じ）
- 14000: `saveModeInvestCats`
- 14001: `investCatList`
- 14002: `modeInvestCatsOf`
- 14003: `toggleModeInvestCat`
- 14005: `renameModeInvestCat` — 分類の名前を変えたら、モードの選択も新しい名前に付け替える（その名前の行動がもう残っていなければ）
- 14007: `appendModeInvest`
- 14039: `logInvest`
- 14042: `moveInvestLog` — 記録の日付/時刻を修正（別の日への移動にも対応）。oldT で対象を特定し、newDsへ移す。
- 14052: `investListOn`
- 14053: `investCountOn`
- 14054: `investCountRange`
- 14055: `investTotal`
- 14056: `investAmountOn`
- 14057: `investAmountRange`
- 14058: `investAmountTotal`
- 14060: `allInvestLogs` — これまでの未来投資すべて（新しい順）。各要素 {ds, t, label, cat, amount}
- 14067: `removeInvestLog` — 未来投資エントリを削除（日付＋タイムスタンプで特定・最初の一致を1件）

### 未来投資の「貯金」：累計投資額 − ご褒美で使った額（14072行〜）

- 14073: `getInvestSpends`
- 14074: `saveInvestSpends`
- 14075: `investSpentTotal`
- 14076: `investBalance`
- 14077: `addInvestSpend`
- 14079: `migrateResistsToInvest` — 旧「我慢(resists)」データを investments（🍺飲酒・¥0）へ一度だけ移行

### if-thenプラン（実行意図：「〜のとき→〜する」）（14092行〜）

- 14093: `getIfThenPlans`
- 14094: `saveIfThenPlans`
- 14095: `ifThenActiveNow`
- 14102: `ifThenCondLabel`
- 14109: `ifThenPlanCard` — if-thenプランの管理カード（動機づけ面談タブに設置）

### 飲みすぎ防止：飲酒の影響の可視化（14178行〜）

- 14180: `alcoholImpactStats` — 飲酒日の翌日 vs 休肝日の翌日の平均スコア・睡眠を集計
- 14195: `alcoholKcalRange` — 直近days日の「アルコール由来カロリー」（純アルコール7.1kcal/g）

### 純アルコール量(g)の集計＋上限設定（14196行〜）

- 14197: `pureAlcoholG`
- 14198: `pureAlcoholRangeG`
- 14200: `alcGaugeMiniCard` — 純アルコール量の簡易ゲージ（ウィジェット用・閲覧のみ）

### 次に飲みに行く予定（計画飲酒：次の飲酒日を先に決めて、それまでの目標にする）（14220行〜）

### 🩹 次にケアをする日（v15.83）：同じ仕組みを「種類」で分けて使う（drink＝飲みに行く／care＝ケア）（14221行〜）

- 14253: `npDayLabel` — 日付＋曜日（例：11/28(土)）。外飲み・ケア・温泉のカードで使う（v15.95）
- 14258: `npCycleDate` — 起点の種類 k の日付 ds から見た、種類 o のサイクル上の日（k→o が順に何個先か × 2週間）
- 14260: `npNextCycle` — 過ぎた日から6週間ずつ進めて、今日以降で最初の日
- 14262: `npSetDate` — 日付だけ入れ替える（別の機会なので予定との結びつきは切る。前の予定は残る）
- 14265: `npCycleAligned` — （6週間ずれた分は同じ並びとみなす。例：ケア11/20・温泉12/4・外飲み12/18 は、どのカードから見てもそろっている）
- 14267: `npAlignCycle`
- 14276: `npCycleRow` — カードの下に出すサイクルの行：3つの日付を日付順に並べ、そろっていなければ「そろえる」ボタン
- 14288: `npGet`
- 14289: `npSave`
- 14290: `getNextDrinkPlan`
- 14291: `saveNextDrinkPlan`
- 14292: `getNextCarePlan`
- 14293: `saveNextCarePlan`
- 14294: `getNextOnsenPlan`
- 14295: `saveNextOnsenPlan`

### 🍺🩹 予定 ↔ 予定タブ（14296行〜）

- 14299: `npEnsureId` — 時刻だけだと同じミリ秒に作り直した予定が前の予定と同じidになってしまうので、乱数を足す
- 14301: `npEvents` — この予定から作った予定（単発＋繰り返し）。予定側の ndId で結びつく
- 14310: `nextDrinkEvents`
- 14312: `npOpenAsEvent` — 「📅 予定に追加」：予定タブの追加画面を、その日・夜の時間で開く
- 14329: `openNextDrinkAsEvent`

### 🔗 すでに入れてある予定を、この予定に結びつける（14330行〜）

- 14332: `ndCandidateEvents` — 候補＝今日以降の単発の予定（繰り返しは1回ぶんを指せないので出さない）
- 14344: `npLinkEvent` — 結びつける：予定に ndId を付け、こちらの日付もその予定の日に合わせる
- 14352: `linkNextDrinkEvent`
- 14354: `unlinkNextDrinkEvent` — 結びつきだけ外す（予定そのものは消さない）
- 14359: `renderNdPickModal`
- 14385: `goToNextDrinkEvent` — その予定を予定タブで開く
- 14389: `syncNextDrinkFromEvent` — ① 予定を動かした → 結びついている飲み予定／ケアの日の日付も合わせる。変えたときは「どれを・何日に」を返す
- 14400: `nextDrinkCard` — ウィジェットでもアルコールタブでも同じものを出す（作った予定もそのまま見える）
- 14401: `nextCareCard`
- 14402: `nextOnsenCard`
- 14403: `nextPlanCard`
- 14508: `drinkNeedLabel`
- 14509: `drinkWhyList`
- 14510: `addDrinkWhy`
- 14511: `setDrinkWhy`
- 14514: `nextMorningItems` — 勤務・予定・繰り返し・定期ルーティン・パターンのうち、明日の 0:00〜12:00 に始まるもの（今日の「翌」に始まるものも）と、明日の終日の予定
- 14522: `drinkNextMorningPopup`
- 14548: `drinkWhyGate` — 入る前の画面（#drinkwhy-gate）
- 14591: `drinkWhyReflectDue` — モードを終えたあとの振り返り（#drinkwhy-reflect）：飲みに入った記録で答えがまだのもの（24時間以内）を、いまが🍶/🍻モードでないときに1つ聞く
- 14597: `drinkWhyReflectCheck`
- 14622: `drinkWhyCard` — 📊 アルコールタブ：飲む理由と、得られた割合（理由ごと）

### 気持ち（外飲みの引き金）の記録と集計（14641行〜）

- 14643: `moodLabel`
- 14644: `logUrge`
- 14645: `urgeMoodCounts`
- 14647: `urgeTriggerCard` — 🔎 飲みに行きたくなる引き金カード（気持ちの集計）。データが無ければnull。アルコールタブに設置
- 14667: `alcLimitDay`
- 14668: `alcLimitWeek`
- 14669: `saveAlcLimit`

### クーリングオフ・タイマー（外飲みの衝動を◯分待つ）（14670行〜）

- 14671: `coolOffRemainMin`
- 14672: `startCoolOff`
- 14673: `clearCoolOff`
- 14675: `coolOffCard` — クーリングオフ状態カード（進行中／経過後）。飲酒タブ・ヴィジェットで使用

## 根本解決の習慣機能（誤魔化さず・我慢に頼らず、普段から習慣づける）（14698行〜）

- 14701: `getLifeVision` — ① なりたい自分／減酒する理由（常に見える動機づけ）
- 14707: `saveLifeVision`
- 14708: `hasLifeVision`
- 14724: `getNightRitual`
- 14728: `saveNightRitual`
- 14729: `ritualDoneOn`
- 14730: `toggleRitualStep`
- 14731: `ritualCompleteOn`
- 14732: `ritualDoneCountOn`
- 14733: `ritualStreak`
- 14736: `getConnectGoal`
- 14743: `getConnectTags`
- 14744: `saveConnectGoal`
- 14745: `isConnectInvest`
- 14748: `upcomingEvents` — 日をまたぐ予定は最初の1回だけ（継続表示ぶんは重複させない）
- 14760: `moveConnectPlanRef` — （予定側は編集してもuidを変えないので、日付だけ追いかければ結びつきは切れない）
- 14769: `dropConnectPlanRef` — 予定を消したとき、その予定を指している🫂つながる予定の参照も片付ける
- 14778: `resolveConnectPlan` — 保存済みつながり予定の参照 {ds,uid} から実際の予定を解決（削除済みならnull）。旧形式(text)はそのまま
- 14779: `connectPlanLabel`
- 14780: `connectCountOn`
- 14781: `connectCountRange`
- 14783: `allConnectLogs` — これまで記録した全つながり（新しい順）。各要素 {ds, t, label}
- 14789: `mondayOfDS`
- 14791: `connectCountThisWeek` — 今週（月曜起点）のつながり回数
- 14793: `connectWeeklyStreak` — つながり目標を「週◯回」達成した連続週数
- 14802: `weeklyReviewStats` — 週次ふりかえり用：直近7日の心の調子（メンタル）平均・引き金トップ・つながり回数

## 動機づけ面談（MI）ベースの機能（14811行〜）

- 14815: `getMotivation` — ① 動機のものさし（重要度・自信度ルーラー）— 日ごとに記録
- 14816: `setMotivation`
- 14818: `motivationTrend` — 直近days日で記録のある重要度・自信度の推移
- 14840: `getCTJournal`
- 14841: `saveCTJournal`
- 14842: `addCTEntry`

### カード：動機のものさし（重要度・自信度ルーラー）（14843行〜）

- 14844: `motivationRulerCard`

### カード：チェンジトーク・ジャーナル（14902行〜）

- 14903: `changeTalkJournalCard`
- 14950: `recentChangeTalk` — 飲みたくなった時に出す“自分の言葉”を数件返す（最近＋ランダム）

### ④ 心の天秤（両価性の整理：飲み続ける/減らす の 良い点・コスト）（14951行〜）

- 14952: `getDecisBalance`
- 14953: `saveDecisBalance`
- 14954: `decisBalanceCard`

### ⑤ 大切にしたい価値（価値と現状のズレ＝MIの中核）（14988行〜）

- 14990: `getMIValues`
- 14991: `saveMIValues`
- 14992: `valuesCard`

### ⑥ 変化の計画書（Change Plan：準備が整ったら1枚に）（15024行〜）

- 15025: `getChangePlan`
- 15026: `saveChangePlan`
- 15028: `changePlanDeclaration` — 変化の計画書から「わたしの宣言」文を生成（未記入ならnull）
- 15030: `declarationCard` — 「わたしの宣言」カード（今日ヴィジェット用）。宣言があれば表示、なければ書くよう促す
- 15058: `applySoberChangePlan`
- 15070: `restorePrevChangePlan`
- 15075: `changePlanCard`

### カード②：飲まない夜のルーティン（毎晩チェック。飲酒という夜の習慣を別の流れに置き換える）（15122行〜）

- 15123: `nightRitualCard`

### カード③：つながり習慣＋週次ふりかえり（孤独＝外飲みの根っこ、を人とのつながりで満たす）（15176行〜）

- 15178: `connectHabitCard` — opts.onOpen：「週次ふりかえりを開く」を押したときの移り方（モード画面から開くときは画面を閉じてから）／opts.peek：プレビュー中は記録のボタンを押せない
- 15413: `goalNodeDone` — 目標ノードが達成済みか（範囲一日目標は当日のdailyDoneで判定）
- 15419: `goalPeriodAchievedCount` — 例：daily → 今日の目標を全部達成した日数、weekly → 週間目標を全部達成した週数。
- 15428: `goalRewardOf` — 🎁 目標に付けたご褒美（trigger {type:'goal', id}）。目標の設定画面から付け外しする
- 15429: `setGoalReward`
- 15435: `removeGoalRewards`
- 15437: `gtSubtreeIds`
- 15440: `rewardStatus` — 旧データ（trigger無し・daysのみ）は連続日数として扱う。
- 15485: `buildScheduleContext` — スケジュール提案の入力コンテキスト（データ部分）を組み立てる
- 15518: `schedColorCtx` — 🎨 予定の色の意味（設定で名前を付けた色だけ）。AI が提案に色を付けるときに使う（v15.93）
- 15520: `schedNormColors` — 提案の色をそろえる：一覧にない色は外す。前の提案で自分で選んだ色は、同じ名前の予定に引き継ぐ
- 15526: `runAISchedule`
- 15541: `aiScheduleChatSend` — スケジュール提案の対話（要望を反映して提案を更新）

### TODOデータ管理（15558行〜）

- 15559: `getTodo`
- 15563: `todoRecRunning` — ルーティン（タイマー）が動いているか（1回だけの開始〜終了・複数回の開いている回）
- 15564: `setTodo`
- 15574: `toggleExclude`

### TODO並び順管理（15586行〜）

- 15587: `getOrderedTodoItems`
- 15597: `moveTodoItem`

### たまにやること（N日/N週/Nヶ月ごとのカスタムTODO）（15607行〜）

- 15608: `saveCustomTodos`
- 15613: `pastVerFor` — 各要素 {until:'YYYY-MM-DD', snap:{...変更前の全フィールド}}。ds<=until の最も内側(=until最小)を採用。
- 15622: `freezePastVersion` — 本日すでに凍結済みなら何もしない（過去は最初の変更前を保つ）。
- 15630: `customTodoCfgFor`

### ⏸ 定期ルーティンの休止（15653行〜）

- 15656: `ctPauseOn` — 期間で持つので、再開しても休止前の記録や間隔の数え方（開始日からの周期）は変わらない。
- 15657: `ctPausedNow`
- 15659: `applyCustomTodoPauses` — まとめて休止・再開（休止の選択→確定から）。保存とAlexaの予約の送り直しは1回だけ
- 15669: `customTodoDue`
- 15711: `bulkShiftItems` — 定期ルーティン＝その日だけの時刻（todos[ds][uid].timeOverride）／パターン予定＝その日だけの時刻（daily.patternOv）。勤務・終日の予定は対…
- 15724: `openBulkShift`
- 15727: `bulkShiftOne` — 1件ずらす。ずらせなければ理由の文字列を返す
- 15751: `renderBulkShiftModal`
- 15792: `ctExplainDay` — 返り値 {shown:予定表のその日の列に出るか, lines:[{ok,t}]}（ok=true は出る理由・情報、false は出ない理由）
- 15836: `renderCtWhyModal`
- 15856: `dueCustomTodos`
- 15863: `ctRecountOk` — 数え直しができる間隔（N日ごと・N週ごと〔曜日つきも〕）。毎月・直ごとはできない
- 15869: `ctIsShiftSched` — 月曜が元の回の日以前になるときは、元の回の次の日から
- 15870: `ctRecountFrom`
- 15876: `ctRecountPreview` — 数え直したあとの回の見込み（保存の前に見せる）：[{ds,t:{h,m}｜null}]
- 15883: `recountCustomTodoFrom`
- 15909: `ctTakeRunFields`
- 15910: `moveCustomTodoDay`
- 15933: `customTodoOccurrence` — 完了/除外済みの過去回は繰り越さない（最新回のみ対象）。
- 15968: `dismissPastUnchecked` — **この完了で除外した日の一覧を返す**（完了を取り消したときに元へ戻すため）。
- 15984: `restorePastSkipped` — 完了を取り消したとき：その完了でまとめて除外した過去回を元に戻す（自分で「除外」した回は触らない）
- 15996: `ctFromDoneOk` — 曜日指定（毎週◯曜）と毎月◯日は日付そのものに意味があるので、カレンダー固定のまま。
- 16004: `reanchorCustomTodo` — 実施した日を新しい起点にする（reschedules に auto セグメントを積む）。直近12件だけ残す
- 16018: `unanchorCustomTodo` — 実施を取り消したら、その日を起点にしたぶんも取り消す（ひとつ前の起点に戻る）
- 16027: `completeCustomTodo` — 実施を記録する（すべての完了はここを通す）。fromDone の項目はこの日を新しい起点にする
- 16034: `completeCustomTodoCarry` — 繰り越しを実施した記録（今日ぶん）を作る。除外した過去回を skipped に残す
- 16039: `uncheckCustomTodo` — 完了の取り消し（チェック式・時間計測式の共通処理）。まとめて除外した過去回も戻す
- 16051: `customTodoTimeFor` — 動かしてきた回（moved）で、動かした先の日に時刻が決まっていない（曜日・直ごとの時刻が無い）ときは、元の日の時刻を使う（v15.146）
- 16057: `customTodoTimeForBase`
- 16089: `customTodoSpan` — tt(customTodoTimeForの戻り値)から [startMin, endMin] を得る。終了未設定は既定12分。
- 16098: `customTodoIntervalLabel`
- 16120: `nextCustomTodoDate`

### TODOタブ（16131行〜）

- 16134: `prevDay` — 日付を1日前に戻す
- 16142: `isTodoDone` — 指定アイテムが指定日に完了しているか
- 16158: `calcStreak` — 指定アイテムの連続達成日数（vdの日まで何日連続か）
- 16171: `renderTodo`

### たまにやること（N日/N週/Nヶ月ごと・曜日/シフト連動）タブ（16497行〜）

- 16498: `renderOccasional`

### アルコールタブ（16650行〜）

- 16652: `tastingDetailBox` — お酒の記録の中身（1日の一覧でも、まとめの一覧でも同じ見た目で出す）

### 🍶 お酒の記録の一覧（日をまたいで全部見返す）（16669行〜）

- 16671: `allTastingNotes` — 記録のある1杯だけを集める。{ds, drink, t}
- 16676: `tastingSearchText`
- 16680: `sortTastingNotes`
- 16688: `renderTastingLogCard`
- 16730: `tastingLogBody` — 一覧の中身だけを描き直す（検索を打つたびに画面全体を作り直さないため）
- 16772: `renderAlcohol`
- 16974: `getSoberTime`
- 16988: `removeDrink`
- 16998: `adjustDrinkWater` — 飲酒項目ごとの水分（1単位=100ml=0.1L）を増減し、飲水量(d.water)にも反映
- 17011: `recordEnd`
- 17012: `clearEnd`

### 追加・編集モーダル（17014行〜）

### 🍶 お酒の記録（テイスティングノート）（17015行〜）

- 17028: `tastingOf`
- 17029: `hasTasting`
- 17031: `roundHalf` — 星の値は0.5刻み（0.5〜5.0の10段階）。範囲外・半端な数はここでそろえる
- 17034: `cleanTasting` — 「お酒との近さ」はノンアル（度数0%）のときだけの項目なので、度数が入っていれば落とす。
- 17043: `starsLabel` — 文字で書くときは「★4.5」。0.5刻みなので星の数だけでは半分を表せないため数で添える
- 17044: `nearLabel`
- 17047: `starPicker` — 同じ値をもう一度押すと消す。onPick を渡さなければ表示だけ（読むだけの場所で使う）
- 17066: `renderAddDrinkModal`
- 17222: `renderEditEndModal`

### ログタブ（17241行〜）

### 分析ハブ（サブタブ：日次・週次／睡眠／トレーニング／総合分析／AI分析）（17242行〜）

- 17244: `dayRoutineStats` — その日のルーティン達成状況（除外を除いた実達成率）
- 17255: `heatColor`
- 17264: `overallDoneOnDay` — その日、除外を除く全ルーティンを達成したか
- 17271: `overallSkipDay` — その日のルーティンが全部「除外」だった日（連続には数えない・途切れさせもしない）（v15.108）

### ストリーク（連続達成）＋保護（月1回まで未達成を許容）（17272行〜）

- 17276: `computeStreakProtected` — あれば1回だけ許容して継続（保護日は日数に加算しない）。
- 17293: `currentOverallStreak` — 現在の連続達成（今日が未完了でも「まだ失敗ではない」ので昨日から数える）
- 17299: `bestOverallStreak` — 直近days日での最長連続（保護ルール込み・振り返り用）
- 17311: `maybeCelebrateStreak` — マイルストーン到達をお祝い（達成時に一度だけ）

### 達成ハブ（達成・未来投資）（17320行〜）

- 17321: `renderAchieveHub`

### if-thenプランニングハブ（実行意図：つまずく場面の先手を決めておく）（17331行〜）

- 17332: `renderIfThenHub`

### つながりハブ：つながり習慣＋週次ふりかえり（17341行〜）

- 17342: `renderConnectHub`

### 動機づけ面談（MI）ハブ：動機のものさし＋チェンジトーク・ジャーナル（17352行〜）

- 17353: `renderMotivationHub`

### 未来投資パネル（我慢／未来につながる行動を回数・金額で集計）（17369行〜）

- 17370: `renderInvestPanel`
- 17571: `investSpendCard` — 🎁 貯金を使う（ご褒美で使った額を残高から引く）カード。達成サブタブに設置
- 17612: `renderAchievement`

## 📈 履歴（分析タブ）：睡眠とトレーニングを過去にさかのぼって見る（17813行〜）

- 17816: `miniBars` — 小さな棒グラフ。arr=[{ds,v,t}] を古い順に。zero:true で0起点、false なら最小値の少し下を底にする
- 17839: `histPeriodRow` — 期間の切り替え（7日/30日…）
- 17851: `histStatCells` — まとめの数字を横並びに。cells=[[値,ラベル,色],…]
- 17859: `histChips` — 指標の切り替えチップ

### 🛏 睡眠履歴（17870行〜）

- 17872: `sleepHistBars`
- 17880: `renderSleepHistory`

### 🏋️ トレーニング履歴（17922行〜）

- 17924: `trainHistBars`
- 17931: `goToTrainingDay`
- 17932: `renderTrainHistory`
- 18029: `renderAnalysisHub`
- 18062: `modeStatPeriod` — 未来の日は含めない（1日あたり平均が薄まらないようにするため）。
- 18093: `periodRangeTabs` — 期間の切替タブ（1日／1週間／1ヶ月）と ‹ › のナビ。分析カードで共用する。
- 18100: `periodNavRow`
- 18115: `modeSessionListBox` — 期間の端で切れたセッションは（前から）／（先へ）を添えて、途中で切れていることが分かるようにする。
- 18144: `modeCheckBox` — 🩺 記録の点検：重なりが見つかったら知らせる（直し方は点検画面でひとつずつ選ぶ）。無ければ null
- 18161: `renderModeStatCard`
- 18283: `modeDayMetrics`
- 18294: `modeConditionInsights`
- 18318: `renderModeInsightCard`
- 18347: `renderModeDaySection` — 日別セクション：1日1行の24時間帯（いつどのモードだったか）。タップでその日の内訳を展開。
- 18398: `renderSelfLogCard` — 回数・合計/平均の所要時間・心の調子の before→after・直近のメモを表示する。
- 18454: `renderLog`

### 分析タブ（18557行〜）

### 週次レポート（18558行〜）

- 18560: `renderWeekly` — 週の推移（元・週次分析）。日次ログに統合したので、外枠の余白は持たせない。
- 18733: `renderScoreTrend` — 体調スコアの推移（時系列）カード。30日/12週/12ヶ月で平均スコアの変化を表示
- 18830: `anaBlockOf`
- 18832: `anaScoreModel`
- 18846: `anaDayScore`
- 18847: `anaLogAdj`
- 18849: `anaTCrit` — t分布の両側95%点（表を直線で補間）
- 18855: `anaDesc`
- 18863: `anaLevel`
- 18865: `anaCompare` — 2グループの平均の差（a−b）。ばらつきが0でも割れるよう、分散の下限を 0.25（標準偏差0.5点）に置く
- 18872: `anaLevelChip`
- 18876: `anaSigned`
- 18878: `anaVerdictRow` — 比べた結果の1行（「AはBより +0.8点」＋信頼度）
- 18888: `anaGroupRows` — グループごとの平均（棒）と95%の範囲（細い線）。3件未満の行は薄くして「少ない」と出す。
- 18905: `anaGroupCard`
- 18920: `anaPrevDs`
- 18921: `anaHasDay`
- 18922: `anaShiftOf`
- 18923: `anaModeHoursFirst`
- 18950: `anaFactorDef`
- 18952: `anaInv` — 小さな行列の逆行列（ガウス・ジョルダン）。p は十数個まで
- 18964: `anaDayTable` — 日ごとの表（y＝その日の体調、x＝各要因）。days を指定すると直近その日数だけ
- 18977: `anaModel` — リッジ回帰。戻り値 {n, effects:[{k,label,icon,how,unit,beta,se,t,level,eff,effSe,nObs,impact}], re…
- 19031: `anaBestModel`
- 19057: `anaThreshold` — 差がいちばんはっきりする値を探す。たくさんの値を試すぶん偶然の差が出やすいので、t を 1.25 で割って厳しめに判定する。
- 19073: `anaThresholdText`
- 19079: `anaEffectText` — 1行の説明（「1時間多く眠ると +0.8点」）
- 19084: `anaFoods` — 品目が多いほど偶然大きな差が出るので、両側4日以上ある品目だけ・差は日数に応じて小さめに見積もる（×n/(n+6)）。
- 19102: `anaFoodCard`
- 19132: `saveAnaChanges`
- 19133: `addAnaChange`
- 19138: `removeAnaChange`
- 19139: `anaChangeResult`
- 19157: `anaSummaryText` — AI に渡す「アプリで計算した分析結果」（AI には解釈と提案だけを頼み、傾向の読み取りはこちらの計算に揃える）
- 19192: `anaChangesCard`
- 19238: `anaNightModeMins` — 夜の時間帯（ds-1 の 18:00〜ds の 6:00）に重なったモードの分数
- 19243: `anaDayModeMins`
- 19245: `anaModesFrom`
- 19246: `anaWdAt`
- 19247: `anaCraveMax`
- 19278: `anaRecentDays`
- 19280: `anaDrivers` — 手前の原因：結果を「〇〇」にして同じ仕組み（リッジ回帰・信頼度）で調べる
- 19287: `anaChangePoint` — 変わり目：直近180日の〇〇の推移で、前後の平均の差がいちばんはっきりする日を探す（前後14日以上・t を2で割って厳しめに）
- 19318: `anaDriverValText`
- 19326: `anaFit` — 汎用の当てはめ（結果 y を列 X で説明）。列は標準化してリッジ（λ=1）。戻り値は列ごとの係数（元の単位あたり）と標準誤差
- 19343: `anaMediators` — 途中の変化（経路）の候補：その日の気分・飲酒欲求・体調状態（その日の記録のうち、その状態が付いた割合）
- 19359: `anaMediation` — a＝〇〇が途中の変化に与える影響、b＝途中の変化が体調に与える影響（〇〇もそろえる）、間接効果＝a×b（Sobel の標準誤差で信頼度）
- 19383: `anaByBlock` — 効く時間帯：時間帯ごとの体調（補正済み）を結果にして同じ要因で当てはめ、〇〇の効果を比べる
- 19395: `anaWhy` — なぜ？の中身を1回分まとめて計算（行を開いたときだけ・キャッシュ）
- 19404: `anaAskWhyAI` — 🤖 一般的な仕組み（AI）：記録で確かめたことはアプリが出し、AI には「一般に知られている仕組み」だけを書いてもらう
- 19419: `anaWhyBox` — 行を開いたときの「なぜ？」の表示
- 19486: `anaFactorDetail` — 行をタップすると、その要因のグループ別の平均（詳しい内容）が開く。
- 19500: `anaRankingCard`
- 19568: `renderAnalysis`
- 19906: `aiTagChip`
- 19907: `renderAIAnalysisCard`
- 19959: `buildAnalysisContext` — 総合分析の入力コンテキスト（データ部分）を組み立てる（初回分析・対話で共有）
- 19984: `buildModeContext` — AIに渡す「生活モード（時間の使い方）」の要約。1日平均・構成比・目標達成・日別内訳。
- 20008: `runAI`
- 20044: `aiAnalysisChatSend` — 総合分析の対話（データを踏まえた自由な質問応答）

### AIに質問（単体チャット）：アプリ内データを幅広く参照して事実ベースで答える（20058行〜）

- 20068: `qaNorm` — ④ 質問に期間（先月・9月・先週の土曜…）があれば、その期間の1日ごとの記録を詳しく渡す（qaRange）。
- 20071: `qaDsOf`
- 20075: `evRemindOf` — 時刻の無いもの（終日の予定・TODO・目標・時刻なしの定期ルーティン）は今までどおり時刻：remind={t:"HH:MM", note?}
- 20079: `fmtRemindBefore`
- 20081: `remindNorm` — 形をそろえる：relative＝「◯分前」の形（時刻だけの古い印は、予定の開始時刻 startMin との差にする）／そうでなければ時刻の形
- 20090: `remindBox` — o.defT()＝時刻の形で印を付けたときに入れる時刻・o.key＝どの欄か（data-remindkey）
- 20134: `ctRemindStarts` — 1つでもあれば「予定の時間／◯分前」で選べる。全部同じ時刻ならその時刻を返す（違えば null＝日によって変わる）
- 20141: `ctRemindRelative`
- 20142: `ctRemindStart`
- 20144: `remindStored` — 保存する形（メモが空なら note を持たない）。印なしは undefined（項目ごと消える）。relative＝◯分前の形で持つ
- 20146: `evRemindLabel`
- 20148: `qaEvText`
- 20152: `qaRecordDays`
- 20160: `qaRecords`
- 20199: `qaKeywords` — それが無いときだけ、ひらがなのかたまりを助詞で区切って使う
- 20212: `qaSearch`
- 20231: `qaRange` — 質問の期間：今日・昨日・今週・先週・今月・先月・今年・去年・M月・M月D日・M/D・N日前・N週間前・Nヶ月前
- 20255: `qaHitLine`
- 20257: `qaHitsBox` — 根拠の一覧（回答の下）：タップでその日へ。予定はその日の予定、ほかは日記
- 20277: `qaDateLine`
- 20307: `buildQAContext`
- 20333: `aiQAChatSend`
- 20355: `renderAIHub` — ✨は蓄積データからの総括、💬は個別の疑問。順に並べると「まず全体、次に深掘り」で読める。
- 20361: `renderAIQACard`
- 20374: `renderAIChat` — AIチャットUI（分析・スケジュール共用）

## エクスポート・インポート（全データ対応）（20402行〜）

- 20407: `downloadJSON` — iPhone の Safari は、押した直後に URL を消すと保存されないことがあるので、少し待ってから消す
- 20413: `exportData`
- 20417: `exportDataInner`
- 20425: `buildBackupPayload` — バックアップの中身（手動の書き出しと ☁️ConoHa 同期で共通）

## ☁️ ConoHa 同期（v15.69）：第1段階＝自動でサーバに預ける／第2段階＝別の端末（PCなど）で読み込む（20508行〜）

- 20515: `getSyncCfg`
- 20516: `setSyncCfg`
- 20517: `syncReady`
- 20518: `syncDefaultDevice`
- 20520: `syncMarkDirty`

### 双方向の同期（v15.70）：項目ごとの「最後に変えた時刻」を持ち、両方の端末で変えたときは新しいほうを残して混ぜる（20527行〜）

- 20532: `syncUnits` — 時刻は端末ごとに _syncstamps（{ユニット:変えた時刻}）。消したユニットも消した時刻を残す（消したことも新しいほうが勝つ）。
- 20551: `syncElKey` — 一覧の1件を見分ける鍵：uid → t（記録した時刻）→ 中身そのもの（食べたものの名前など）
- 20553: `syncElTime` — 一覧の並び：時刻のあるものは時刻順（翌日のものは後ろ）、ないものは入れた順
- 20558: `syncBuild` — ユニットから中身を組み立て直す（syncUnits の逆）
- 20577: `getSyncStamps`
- 20581: `saveSyncStamps`
- 20589: `syncStampNow` — 前に見たときと比べて、変わった・消えたユニットに今の時刻を付ける（はじめては基準を覚えるだけ）
- 20599: `syncStampSoon`
- 20601: `syncDupSig` — 重複を見分けるしるし：種類・名前と時刻（時刻のない記録は重複を見ない）
- 20609: `syncArchKey` — 年ごとに ConoHa に置いている年の記録のユニットか（logs / dailies / todos / modeLog の日付から）
- 20614: `syncGateRecUnion`
- 20622: `syncGateUnion`
- 20628: `syncMerge`
- 20654: `_hex`
- 20656: `syncDeriveKeys` — 合言葉 → 暗号の鍵（端末の中だけ）とサーバに見せる値。どの端末でも同じ合言葉なら同じ値になる
- 20662: `syncAesKey`
- 20664: `syncStreamBytes`
- 20666: `syncEncode` — 形式："HS1"＋圧縮(1)/なし(0)＋IV(12)＋暗号文
- 20673: `syncDecode`
- 20680: `syncFetch`
- 20685: `syncErrMsg`
- 20687: `syncUpload` — 今のデータを送る。force＝別の端末の新しいデータがあっても、この端末の内容で上書きする（前の版はサーバに残る）
- 20715: `syncMeta`
- 20717: `syncDownload` — サーバのデータ（id があればその版）を取ってきて、中身を返す
- 20725: `syncMergeFromServer`
- 20742: `syncApply` — asChange＝この端末の変更として扱う（過去の版に戻したとき：戻した所に今の時刻を付けて、次に送ると他の端末でも勝つ）
- 20760: `syncPullInteractive`
- 20774: `syncPutArchive` — 年ごとに書き出した記録（アーカイブ）を ConoHa にも預ける（版とは別の、消えない場所。暗号化は同じ）
- 20785: `syncListArchives`
- 20786: `syncGetArchive`
- 20792: `syncViewRemote` — ConoHa の過去の版・年ごとの記録を「見るだけ」で開く
- 20798: `syncMergeArchiveInteractive`
- 20806: `fmtSyncTime`

### 🏠 控えのサーバ（自宅など・v15.163）（20807行〜）

- 20813: `mirrorCfg`
- 20814: `setMirrorCfg`
- 20815: `mirrorReady`
- 20817: `mirrorUrlOk` — https のページからは http:// に送れない（ブラウザが止める）。試験用に 127.0.0.1 / localhost だけは http も通す
- 20818: `mirrorFetch`
- 20819: `mirrorPut`
- 20831: `mirrorSendNow`
- 20832: `mirrorPutArchive`
- 20839: `mirrorTick` — この端末に ConoHa へ送っていない変更があるときは待つ（ConoHa に送れたときに一緒に送られる）
- 20846: `renderMirrorBox`
- 20877: `syncAutoTick` — 毎分：変更があってから2分たったら送る（失敗が続くときは5分あける）
- 20887: `syncCheckRemote` — 開いたとき・画面に戻ったとき：サーバの方が新しければ読み込む（この端末に送っていない変更があれば聞く）
- 20905: `propPeriodicCheck`
- 20911: `syncPeriodicCheck`

## 📨 Claude からの提案（限定書き込み・v15.78）：Muse が propose.php に置いた暗号化され…（20929行〜）

- 20937: `propUrl`
- 20938: `propFetch`
- 20942: `propLoad`
- 20943: `propSave`
- 20944: `getPropCache`
- 20945: `getPropDone`
- 20946: `markPropDone`
- 20948: `propPeriodKeyOk` — 期間キーがアプリの形か（pkParse で読めて、中身も正しい）
- 20959: `_propStr`
- 20960: `_propInt`
- 20962: `propCheckOp` — 1つの op を確かめて、受け付ける項目だけにした形を返す（だめなら {err}）。dup＝もうあるので反映しない
- 21008: `propShopDup` — 買物リストに同じ文面の、まだ買っていない項目があるか
- 21010: `propValidate` — 提案全体を確かめる → {ok, ops:[{op,dup}], reason, err}
- 21023: `propRefresh` — サーバの保留中の一覧を見て、新しい提案を取ってくる（同期のついで）
- 21052: `propItems` — 表示用：今のデータで確かめ直した提案の一覧（反映待ち）と、読めない・形が違うもの
- 21058: `propPickedColor` — 🎨 提案の予定に自分で選んだ色（提案ID→操作の番号→色。端末の中だけ・決めたら消す）（v15.94）
- 21059: `propDecide`
- 21106: `propDeleteBad`
- 21113: `propOpText` — 提案の1つの操作を読みやすく
- 21123: `proposalsCard` — ホームの「📨 Claude からの提案」カード（反映待ちがあるときだけ）
- 21164: `renderSyncPanel` — ⚙設定のカード
- 21284: `importData`
- 21307: `backupSummary`
- 21320: `applyBackupPayload` — バックアップの中身を今のデータに反映する（手動の読込と ☁️ConoHa から読み込むで共通。今のデータは上書き）

### バックアップの閲覧（読み取り専用・現在のデータは上書きしない）（21403行〜）

- 21405: `viewBackupFile`
- 21415: `viewBackupPayload` — バックアップの中身を「見るだけ」で開く（今のデータは保存も上書きもしない）。ファイルからと ☁️ConoHa から（過去の版・年ごとの記録）で共通
- 21470: `exitBackupView`
- 21479: `renderAddNapModal`
- 21528: `renderAddAwakeModal`
- 21570: `recentMedNames` — 過去に記録した薬名（よく使う候補）
- 21577: `renderAddMedModal`
- 21627: `renderTemptationModal` — 🚪 外に飲みに行きたくなったら押す「踏みとどまりボタン」
- 21761: `renderAddEjacModal`
- 21823: `renderEditSessionModal`
- 21874: `renderCustomTodoModal`
- 22182: `renderEditCheckTimeModal`

### 🕒 モードの時間を直すモーダル（22215行〜）

### 🕒 モードの時間を挿入するモーダル（22218行〜）

- 22220: `openModeInsert` — 記録し忘れた時間を後から埋めたり、長いモードの途中に別のモードを差し込む。
- 22233: `renderModeCheckModal` — 🩺 モードの記録の点検：見つかった問題をひとつずつ、どう直すか選ぶ
- 22304: `renderModeInsertModal`
- 22392: `openModeTimeEdit`
- 22401: `renderModeTimeModal`
- 22531: `renderEditTimerModal`

## 起動（22582行〜）

### 入力画面（モーダル）の外側を押したとき（v15.129）（22615行〜）

- 22620: `isTypingEl`

### 入力中は、同期などの裏の描き直しを待つ（v15.129）（22627行〜）

- 22630: `isEditingNow`
- 22631: `bgRender`
- 22689: `updateNowLine` — 現在時刻ラインだけを再描画なしで自動更新（30秒ごと）
