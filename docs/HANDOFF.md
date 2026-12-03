# 穿越三國・諸葛貓妖傳 — 開發交接（v0.53.2 開發中）

> 本文件已依目前 `main` 的 v0.53.2 開發進度更新。若舊版本紀錄與本文「目前狀態」衝突，以目前狀態、程式碼及測試為準。

## 專案概要
- 原創 PC RPG，HTML5 Canvas 256×224，Electron 桌面版。
- 使用者以繁體中文溝通；主角諸葛貓妖是**男性**。
- 美術使用原創像素素材；不可使用 emoji 代替人物／武器圖，不要擅自改成 SVG 感圖像。
- 遊戲內文字是正式遊戲內容，不應出現「測試版／測試戰鬥／製作中」等提示。
- 專案以電腦版為主。

## 目前版本與發布
- 開發版本：**v0.53.2（待測試／發布狀態待確認）**
- 最新已發布版本：**v0.53.0**
- 版本檔案需同步：`package.json`、`package-lock.json`、`src/version.js`、`update.json`；`tests/update_test.js` 會檢查版本。
- Release 頁面：https://github.com/defance16042-lgtm/chuanyue-sanguo/releases
- Windows 安裝包由 `.github/workflows/windows-release.yml` 建置並上傳至對應 tag。

## 已完成劇情

### 第一章：黃巾之亂
涿縣桃園結義、廣陽、潁川／長社、汝南、宛城、東郡倉亭、冀州廣宗、下曲陽、鉅鹿張角三兄弟最終戰；劉備受命安喜縣尉。含多座洞穴、城鎮房屋、機關與密室。

### 第二章：群雄逐鹿
安喜督郵、太行山道張燕、幽州北境、平原、酸棗會盟、汜水關華雄、虎牢關呂布、洛陽徐榮；第二章在洛陽段落結束。含關口、山口、渡船、水軍與洞穴。

### 第三章：兗州風雲
- world3 與陳留、東阿、濮陽、小沛、徐州、下邳六城。
- 主線含陶謙、張闓、侯成、宋憲、高順等事件；典韋依劇情助戰後離隊。
- 第三章第二批已加入己吾村、梁父村、華縣、泰山寨、沂蒙山洞、鉅野山口、四條支線與兵書《三略》。
- 支線數為 12 條（基礎八條＋第三章新增四條）。

### 第四章：許都風雲（v0.53.0 批次 1）
- world4（80×60）與六城：許都、汝南、官渡、延津、白馬、鄴城。
- 新增第四章敵群、車冑／顏良／文丑頭目、殘部再戰與招收資料。
- 主線目前涵蓋煮酒論英雄、衣帶詔、車冑事件、袁紹陣營及顏良／文丑戰役，進度至官渡前半段。
- 主線結尾明確標示第四章前半完成。

## 第四章尚待製作（下一批工作）
依 `docs/CHAPTER4_PLAN.md`：
1. 三個村莊。
2. 兩座洞穴。
3. 五個關口（關羽過五關的關卡）。
4. 四條支線與一本新兵書。
5. 關羽與諸葛貓妖同行的過五關流程；關羽為篇章核心，主角全程參與。若需要暫時調整隊伍，須保證隊伍與存檔旗標正確還原。
6. 關羽辭曹、千里走單騎、烏巢與官渡之戰後續主線。
7. 袁紹、曹操等對話潤飾與戰鬥平衡模擬。

下一個內容版本規劃為 **v0.54.0（第四章批次 2）**。開始前先向使用者確認劇情大綱與地圖規劃，分批實作。

## 架構與資料
- `index.html` 依序載入 classic scripts；沒有 bundler。資料放在 `window.DATA`。
- `src/scenes.js`：場景、地圖、對話、warp 與主要探索流程。
- `src/battle_logic.js`、`src/battle_scene.js`：戰鬥規則與畫面。
- `src/game.js`：隊伍、存檔、招收館、裝備／兵書等遊戲狀態。
- `data/`：角色、地圖、章節、敵人、計謀、商店、任務等資料。
- `tools/`：世界地圖、角色、頭像、特效與高清素材產生器；若輸出由工具產生，應修改工具後重新生成。
- `docs/CHAPTER4_PLAN.md`：第四章企劃與批次狀態。
- `docs/CHAPTER5_PLAN.md`：第五章（官渡烽火）企劃草案，尚未開工。

## 已實作的主要系統
- 多章節大地圖、地形、城鎮／村莊／洞穴／關口／山口與章節封鎖。
- 角色自動成長、裝備、道具、兵書裝備、陣形、8 人隊伍（最多 5 人出戰）。
- 招收館與主線頭目殘部招收。
- 主線／支線任務、兵書計謀、軍師專屬計謀、敵方將領計謀。
- 高清地形與角色素材、原創戰鬥特效圖集、WebAudio 音樂與音效。
- Electron 安裝包與桌面自動更新。

## 測試與建置

本專案的測試檔為 `tests/*_test.js`，其中包含 Playwright Chromium 端到端測試與不需瀏覽器的邏輯／資料測試。重要測試包含：
- 遊玩、劇情、戰鬥、世界地圖、章節、地形、關口與山口。
- 裝備、商店、房屋、任務、招收、陣形、計謀、背包溢出與文字框超界。
- 第三章／第四章資料與主線流程。
- 更新版本與更新資訊檢查。

本次文件同步將 Windows GitHub Actions 加入完整回歸測試步驟：安裝 Playwright 與 Chromium，依序執行所有 `*_test.js`；任一測試失敗即停止後續建置。測試通過後才建置 Windows 安裝包。

本機基本指令：
```bash
npm ci
npm start
npm run dist:win
```

CI 使用 Node.js 22。Playwright 需安裝 Chromium 才能執行瀏覽器測試。

## 使用者已確認的設計規則
- 主角諸葛貓妖是男性，對白／稱呼不得女性化。
- 遊戲正式文字不顯示測試或製作中標籤。
- 原創人物與武器美術；不使用 emoji 代替角色／武器。
- 每批內容完成需同步版本檔案、更新 README 與交接、跑測試，再打包／發布。
- 若使用者提出不同的下一步，優先遵照當前對話中的明確指示。

## 開發注意事項
- `data/gens.js` 中 enemy.sprite 是戰鬥圖列；NPC.sprite 是地圖圖列，兩者不可混用。
- 角色加入／離隊、招收、兵書裝備、陣形及舊存檔 restore 都有相應測試；修改時一併檢查存檔相容。
- 章節地圖生成工具會重建輸出檔；請確認修改位於生成器或 runtime patch 的正確位置。
- Boss 數值調整後，使用對應 `tools/sim_ch*.js` 模擬，再以實際遊戲測試確認。


## 使用者最新確認：關羽辭曹／過五關劇情（規劃，未實作）
- 故事採《三國演義》戲劇性版本：曹操攻打徐州，劉備戰敗失散，關羽被曹軍擒獲，後暫時降曹；得知劉備下落後辭曹尋兄。
- 「過五關斬六將／千里走單騎」由關羽作為篇章核心，**諸葛貓妖一路同行**，參與劇情、探索和戰鬥。不得把貓妖留在袁紹另一線，也不要把玩法規劃成關羽完全單人而主角缺席。
- 劇情要有搞笑戲份：關羽嚴肅反差、曹操招降對話、守將誇張反應、諸葛貓妖吐槽與誤會笑點；但不能破壞關羽忠義形象和主線戲劇性。
- 五關需各自有不同守將／事件與戰鬥或突圍玩法，完成後銜接兄弟重逢及後續官渡劇情。
- 以上是使用者已確認的設計決策，尚未寫入遊戲程式、尚未完成或發布。下一次換帳號／接續開發時，先讀 docs/RE_REPORT.md 與 docs/CHAPTER4_PLAN.md。


## 新增長線劇情總企劃（規劃，尚未實作）
- 使用者要求依《三國志》史實骨架與《三國演義》戲劇演出規劃整體主線。
- 已新增 [docs/STORY_MASTER_PLAN.md](STORY_MASTER_PLAN.md)，暫定十章長線方向：黃巾、討董、兗州／下邳、許都／官渡、赤壁、荊州入蜀、漢中與荊州危局、蜀漢與夷陵、南中北伐、三國終局至 280 年歸晉。
- 歷史事件、演義橋段、遊戲原創內容需分別標示；諸葛貓妖全程作為玩家主角參與，但不取代主要歷史人物的核心功績。
- 第四章批次 2 需校正官渡、關羽過五關與汝南會合的時間及地理銜接。
- 第五章優先規劃赤壁事件與角色登場；後續依總企劃逐章補地圖、對話、戰鬥、支線和主角參與方式。
- 長線終章是否採歷史結局或改寫歷史結局仍待使用者確認。
- 本次僅新增／更新企劃文件，遊戲程式未修改，版本維持 v0.53.0，未發布新版本。

## 最新劇情規劃：史實年代細分為 39 篇（未實作）
- 使用者認為原本 10 個大章太少，要求按三國史實細分。已更新 docs/STORY_MASTER_PLAN.md 為 39 篇，從 184 年黃巾起義到 280 年西晉滅吳。
- 分篇包括：黃巾與東漢崩壞、討董、河北與徐州兗州、下邳、許都與官渡、袁氏敗亡、三顧茅廬、荊州赤壁、入蜀、漢中與荊州失守、魏蜀吳建立、夷陵、南中、北伐、姜維、蜀亡、晉代魏與滅吳。
- 史實年代／主要事件以《三國志》等史料核對；《三國演義》戲劇橋段標 ROMANCE；諸葛貓妖原創內容標 GAME_ORIGINAL。
- 諸葛貓妖仍是玩家主角，參與故事與戰鬥但不取代歷史人物核心功績。長篇跨度的主角年齡／身世需要另作合理化。
- 已完成的第一至第四章程式內容保持不動；此 39 篇是長線劇情目錄，不是遊戲已完成內容。
- 第四章批次 2 優先做關羽辭曹／過五關，貓妖全程同行，並校正與官渡事件的時間順序。
- 本次只更新企劃與交接，程式未改、版本仍 v0.53.0、未發布。


## 最新使用者需求：戰鬥敵將偵察情報多分頁（規劃，未實作）
- 戰鬥中選取敵方武將後可開啟「偵察」情報面板，使用多分頁＋頁內捲動呈現，不限單頁長度。
- 必須涵蓋：人物身勢／生平、完整能力值、裝備槽與加成、武技／特性、敵將計謀、軍師與軍師計謀、兵種／部隊／陣形、戰場狀態、弱點與戰術應對。
- 敵將計謀和軍師計謀分頁分開；各計謀顯示效果、目標、消耗、成功率／限制、冷卻、狀態效果與可破解方式（依現有資料欄位）。
- 情報面板切頁／捲動／關閉不得消耗戰鬥回合或重置戰鬥；文字不可裁切。
- 所有數值應連結既有遊戲資料與戰鬥即時值；史實／演義／原創描述需標記來源，缺資料不可虛構。
- 詳細規格見 [docs/ENEMY_GENERAL_SCOUTING.md](ENEMY_GENERAL_SCOUTING.md)。此需求尚未實作，版本仍 v0.53.0。


## 最新需求：支線任務目的地／方向指引（規劃，未實作）
- 所有支線接取後需明確指示玩家前往何處、從目前地點往哪個方向、到哪個入口／樓層／地標找誰或做什麼。
- 任務追蹤欄顯示目前階段、目的地、方向、位置、目標對象、完成條件與下一步。
- 大地圖以支線標記定位；城內、洞穴、多層地圖要標到正確入口／樓層／區域。尚未解鎖時顯示前置條件及最近可抵達路線；隱藏位置須先取得線索才揭露。
- 多階段支線每一步完成後，任務文字、方向與地圖標記同步更新。
- 詳細規格見 [docs/SIDE_QUEST_NAVIGATION.md](SIDE_QUEST_NAVIGATION.md)。此項尚未實作，版本仍 v0.53.0。


## v0.53.1 已寫入程式（尚待完整測試）
- `src/scout_info.js`：新增敵將偵察八分頁 renderer，並由 `index.html` 載入。
- `src/battle_scene.js`：偵察切頁／切換敵將／返回操作；偵察不消耗回合。
- `src/scenes.js`：支線任務詳情顯示目的地、方向、位置、NPC 座標；大地圖委託城鎮與支線洞穴入口／藏物有標記。
- 敵將實際裝備槽、完整軍師編制、弱點與陣形目前資料庫尚未全面配置；面板標示缺資料，不會捏造。
- 討伐支線若地圖沒有敵將座標，標記目標洞穴入口，並在任務追蹤說明敵將位於深處。
- 版本檔案已同步 v0.53.1；尚未跑完整 Playwright 測試、未建置安裝包、未發布。Release 仍是 v0.53.0。


## v0.53.2 地圖碰撞／樓梯修正
- `src/scenes.js`：場景物件不再預設全部阻擋；只有 solid tile、NPC、gate、boat 或明確 `solid:true` 擋路。火把、骸骨、石碑、存檔點、拉桿、泉水與雕像可穿越。
- `tools/build_world.py`：洞穴樓層 warps 直接落在下一／上一層的樓梯 tile；洞穴入口落在樓梯 tile，出口落在大地圖洞口標記。
- `data/world.js`：同步修正 25 條洞穴轉層／入口 warp，已用座標檢查確認落點符合樓梯方向。
- 汜水關、虎牢關、太行山道的固體地形與守將阻擋保留；守將倒下後 NPC 隱藏，原路可通。
- 尚未完成完整實機路線回歸；請查看 GitHub Actions 最新 Windows／測試工作結果。版本 v0.53.2。

## v0.52.0（第三章 批次2：村莊、洞穴、山口、支線、兵書）
- 村莊：jiwu 己吾村（陳留旁，解鎖旗 xurong_down→backfill 'cl_meet' 見 D.worldBackfill）、liangfu 梁父村、huaxian 華縣（小沛旁）。皆為 tools/build_ch3.py 的 'V' 模板；房屋在 data/ch3.js HOUSES.*（民宅＋雜貨店 tier3＋客棧 id 'inn'）。
- 洞穴：cave6 泰山寨（臧霸）、cave7 沂蒙山洞（昌豨），各 3 層；build_ch3.py 以 exec 方式重用 build_world.py 的 gen_floor/find_choke/add_decor/floors_of。輸出 data/ch3caves.js。
- 山口：shankou4 鉅野山口（守將徐和），用 D.passKit.climb（passes.js 新增匯出）。
- data/ch3b.js：臧霸/昌豨/徐和敵人、各洞穴的 GENS 部下、新裝備（taishan_*、yimeng_*、q_*）、道具 relic_*、計謀 sanlue_soft、兵書 sanlue、支線 q9–q12。
- 支線：q9 徐州糧官（取 cave6_2 帳冊）、q10 東阿縣尉（討伐 gen_cave6_3 孫觀）、q11 濮陽喪家婦人（取鎖）、q12 下邳圯橋老人（取 cave7_2 兵書《三略》）。任務清單可捲動（scenes.js，ROWS=8）。
- 數值：houcheng 26000/142/64、songxian 27000/138/65、gaoshun 30000/142/68、zangba 24000/140/62、changxi 34000/156/70、xuhe 22000/138/60；sim（tools/sim_ch3.js）顯示 Lv48–54 可過。
- 測試：tests/ch3b_test.js（22 項）；gens_test、quests_test 已改成 12 條支線、洞穴數 ≥24。
- 待辦：第四章規劃；陳宮／陶謙／糜竺閒談對白潤飾；洞穴頭目殘部招收非必要。

## v0.53.0（第四章 批次1：許都風雲 主線）
- 企劃：docs/CHAPTER4_PLAN.md（批次2＝村莊、洞穴、五關口、支線、新兵書、關羽單獨隊「過五關」）。
- tools/build_ch4.py → data/ch4world.js：world4（80×60；黃河橫貫北方）＋六城 xudu/runan/guandu/yanjin/baima/ye（城鎮模板用 exec 重用 build_ch3.py 的「城鎮模板」區段，TOWN_SPEC 另設）。D.ch4Doors 記門序；進入 world4 的關門在 data/ch4.js 內改 world3 圖塊（(61..78, 13) 一條路＋關門，warp need 'ch3_end'，deny 'pass_sealed4'），world4 西邊 (2,35) 回 world3 (76,13)。
- data/ch4.js：敵人 yu_bandit/yuan_infantry/yuan_crossbow/hebei_cav/yuan_elite、頭目 chezhou/yanliang/wenchou（battle 圖列 56/57/58；招收用地圖列 62/63/64）、field14–16、boss21–23、殘部 *_r 與 rematch 旗（chezhou_down/yanliang_down/wenchou_down）、裝備 G5、商店（tier 5＝W5/A5）、房屋（HOUSES，門序要與模板對應：T1 第一間是 big 雙門，T2 第二間是 big）、NPC、對話、主線 mainQuest(world4)、worldBackfill。
- 流程旗：xd_intro_done → xd_wine（煮酒，送 1500 金）→ xd_belt（衣帶詔，送玉帶佩）→ chezhou_down + ch4_rebel → ye_meet → yanliang_down → wenchou_down → ch4_part1_end（官渡，關羽辭曹，下一版接過五關）。mainQuestEnd 暫時寫「前半完成」。
- 美術：tools/recruit_chars.py 新增 xunyu/dongcheng/chezhou/yanliang/wenchou/yuanshao（map 60–65、battle 54–59，要依序跑 build_recruits.py → build_char_hd.py），char_styles.py 加造型；build_portraits_art.py 加 6 張自畫像（portraits.png 177–182）。recruit.js INFO、recruit_skills.js T 各加 3 位。
- 數值：chezhou 38000/190/88、yanliang 42000/194/92、wenchou 44000/200/92；sim_ch3.js：Lv50 約 35%、Lv53 車冑 100%、顏良 Lv53 16%/Lv56 98%、文丑 Lv56 93%/Lv58 100%。
- 測試：tests/ch4_test.js（25 項）；ch3b 之後 gens/quests 測試已放寬數量限制。
- 待辦（批次2）：村莊 3、洞穴 2、關口 5（過五關各一）、支線 4、新兵書、關羽分隊機制、袁紹/曹操閒談潤飾、官渡之戰（烏巢）。

## v0.53.1（名將畫像、計謀與能力獨立設計）
- 畫像：tools/portrait_art.py 新增 head（pheasant 雉尾冠／chi 赤幘／taoist 黃巾道士／tiger 虎首盔／fu 朝官冠）、body（fur 毛皮／beast 獸面吞肩／taoist）、eye（phoenix 丹鳳眼／tiger／droop）、brow（sword／knit／long）、nose（hawk／flat）、beard（three／forked／mutton）、stache（pencil／handle／none）、jowl 雙下巴，以及 pre/post 繪圖掛鉤。tools/hist_specs.py 放 30 位名將的專屬設定與背景圖案（方天畫戟、大刀、雙戟、光芒、法杖、羽扇…）；build_portraits_art.py 載入後覆蓋同鍵設定，並把其他人的鼻、鬍、眉輪替。新增董卓（dongzhuo|董卓）。
- 計謀：data/recruit_skills.js 的 KIT（個人 4 招＋軍師 2 招）與 LATE（Lv26／36／48 三招）逐人設計，效果組合（hits／rider／leech／lowBonus／dot／hot／cleanse／confuse／stun／extra）各不相同；data/skills_late.js 遇到有 _La 技能的人就不再產生共用範本版。
- 能力：data/recruit.js 的 PROF 逐人設定 [兵力, 戰術點, 武力, 智力, 速度, 統率, 運氣, 防禦]、成長與專屬特性（猛將重武力、智將重智力與統率、張燕重速度、徐榮／高順／韓忠重統率與防禦）。
- 新增招收將領時，請同步加：recruit.js INFO + PROF、recruit_skills.js T + KIT + LATE、hist_specs.py（或 build_portraits_art.py）畫像。

## 武將頭像高解析度更新（僅頭像，已確認範圍）
- 使用者明確要求：先只改善武將頭像／大頭像，讓臉部五官、鬍鬚、頭盔與表情更清楚。
- **禁止修改戰鬥人物大小、原有人物比例、站位、動畫、戰鬥畫面尺寸或人物圖集格尺寸。** 不做戰鬥人物放大。
- 以原本頭像在各介面的顯示尺寸為基準；製作更高解析度的原創頭像來源，供大頭像與小頭像使用，顯示大小維持原設定。
- 同一武將的大小頭像共用同一套原創設計，辨識特徵一致。
- 畫風維持遊戲原本的人物設計，不改 Q 版；不使用其他遊戲、動漫、漫畫或商業作品的圖像，所有頭像重新自創。
- 本項目前為已確認規格；尚未完成整批頭像繪製或整合。正式修改前需盤點目前頭像圖集尺寸、角色索引與介面呼叫，並只替換頭像素材／來源，不動戰鬥人物資產。

- 註：v0.53.1 的名將畫像仍是 48×48 格（portraits.png 第 116 格起，由 tools/portrait_art.py＋hist_specs.py 產生），沒有動戰鬥人物大小或圖集格尺寸；上面「頭像高解析度」規格若要實作，請以 portrait_art.py 的 G／SS 繪圖座標（96 格、8 倍超取樣）為基礎放大輸出，讓同一套設計共用大小頭像。

## v0.54.0 第四章批次2a（《演義》主線＋五關道）
- data/ch4b.js：改寫 chezhou_after（劉備、張飛北上，關羽土山約三事降曹，flag ch4_guan_cao）、許都 xd_caocao3 贈赤兔馬／漢壽亭侯印／舊綠錦袍（flag xd_chitu）、白馬／延津／官渡辭曹（ch4_guan_leave）。
- 五關道：地圖 wg1–wg5（24×26，頭目站在隔牆唯一通道上擋路，南出口進、北出口出），入口為 world4 的 D.ch4Entry（need ch4_guan_leave），wg5 北出口回 world4 (58,7) 通鄴城；頭目戰群 wgNboss／wgNg1／wgNg2。
- 鄴城需 wg5_down 才觸發袁紹重逢（recruit liubei／zhangfei、flag ye_meet、ch4_end）。
- 孟坦為一般護衛（非 boss 旗標）；兩個 boss 旗標同戰會讓 sim 卡住，之後設計請避免。
- 測試：tests/ch4b_test.js、ch4_test.js 已改成新流程。
- 待做（批次2b）：三個村莊、兩個洞穴、四個支線（附導航資訊）、新兵書《孫子》。

## v0.55.0 第四章批次2b（村莊、洞穴、支線、《孫子》）
- tools/build_ch4.py：新增 VILLAGES（zhongmu 中牟村、gepo 葛陂村、liyang 黎陽渡村；模板 'V'：小屋、雜貨店、大客棧三扇門）與 CAVES4（cave8 黃河洞窟 眭固、cave9 葛陂洞 劉辟），用固定做法放置，不動亂數，原本六城地圖不變；洞穴由 build_world.py 的洞穴產生程式產生，輸出到 data/ch4caves.js。
- data/ch4c.js：頭目 suigu／liupi、每層守將 gen_cave8(_2,_3)／gen_cave9(_2,_3)、洞穴對話、村莊房屋與村民（spotNear 自動找空地放人）、支線 q13–q16（官渡押運官討伐張白騎、曹府主簿取孫子注竹簡、汝南亭長討伐黃邵、白馬倉曹取軍糧帳冊）、兵書 sun（B.skills.sun_gui）。
- 支線導航沿用 scenes.js 的 sideQuestGuide（以 gen_caveN_x 與 chest.map 推出目的地地圖），給任務座標是 spotNear／freeSpot 算出來的，不要手改。
- 測試：tests/ch4c_test.js（18 項）。模擬：cave8boss Lv62 約 87%、cave9boss Lv62 約 100%（Lv58 約 30–36%），屬選擇性高難度內容。
- 待做：第五章（官渡之戰、烏巢火攻）；第四章敵將偵察資料可再補。

## v0.58.0 第五章批次1（官渡烽火主線）
- tools/build_ch5.py → data/ch5world.js：world5（80×60）與五城 yangwu／liyangcheng／cangting／xinye／xiangyang（'seen_' 旗標與 worldBackfill 控制開城）。world4 在 (78,26) 加 'P' 關門（need ch5_xun）通往 world5 (3,24)；回程落在 world4 (77,26)。
- data/ch5.js：敵人（yuan_vet 等 6 種）、頭目 caoren／chunyuqiong／shenpei／yuanshang／caimao（boss24–28）、15 件裝備、W6／A6 商店、房屋（沿用第四章建屋做法）、烏巢單層戰場 wuchao（入口為 world5 陽武東邊的 'P' 圖塊，need wuchao_plan，由 ch5.js 載入時找空地放）、助戰 xuyou／zhanghe（自帶計謀，非招收），主線對話與任務。
- 招收：caoren（猛將型）、shenpei（謀士型）進 recruit.js INFO／PROF 與 recruit_skills.js T／KIT／LATE（KIT 內不要用 X()，它在後面才宣告）。
- 與企劃的差異：淳于瓊、袁尚、蔡瑁不做招收（沒有專屬美術）；烏巢火攻以對話演出，沒有新增戰鬥機制。
- 流程旗標：ch5_start → caoren_down → ch5_xun → yw_scout_down → xuyou_join → wuchao_plan → chunyuqiong_down（張郃 zhanghe_join）→ shenpei_down → yuanshang_down → caimao_down（客串離隊 ch5_liubiao）→ ch5_end。
- 測試：tests/ch5_test.js（14 項）。Lv62 模擬：曹仁 92%、淳于瓊 75%、審配 69%、袁尚 60%、蔡瑁 80%。
- 待做（批次2）：第五章村莊、洞穴、關口、支線 4 條、新兵書、荊州結尾。

## v0.58.1 驛館存檔與洞穴物件調整
- data/inn_patch.js（recruit.js 之後載入）：關隘 wg1–5／wuchao 標 fort:true；移除所有 'save' 物件；驛館掌櫃對話（keeper、inn_*）加上「存檔（免費休息）」act {save:true} 與「招收人物」act {hall:true}；沒有驛館房子的城鎮（第一、二章 13 座）放「驛吏」NPC（inn_clerk）。D.townHasInn(id) 供測試檢查。原 hall_officer 與 loadMap 自動建的存檔水晶已移除。
- scenes.js：cave／pass／fort 地圖的 chest／urn／tablet／spring／lever 皆為實體障礙；泉水用 flag 'spring_<map>_<x>_<y>' 只能用一次並消失；新增 act.save。
- 測試：tests/interior_test.js（8 項）；play_test 改成直接開存檔畫面；其餘測試的 hall_officer 檢查改為 D.townHasInn。

## v0.58.2 戰鬥小人武器與汝南房屋
- tools/weapons_hd.py：高清手持武器（sword／swords／sabre／glaive／spear／lance／halberd／fan／bow），直接畫在 48×32 的戰鬥格上；build_char_hd.py 的 row_frames_hd 改用它（敵我雙方都是）。
- 我方戰鬥小人改成每位人物一列：tools/party_chars.json（id→[地圖列, 武器種類]）→ build_char_hd.py party_sheet() 產生 battle_party_hd.png 與 data/battle_rows.js（D.battleRow）。新增可入隊人物時，把 id 加進 party_chars.json（前 6 列順序不要動）再重新產生。格子大小不變（48×32）。
- battle_scene.js：不再疊 drawHeldWeapon，只有沒有戰鬥列的人才用。
- 汝南：ch4world.js 把第一章汝南房屋改名 runan_ch1_h*（tools/build_ch4.py 同步），避免被第四章同名房屋蓋掉。

## v0.59.0 第五章批次2（村莊、洞穴、支線、《墨子》）
- tools/build_ch5.py 擴充：VILLAGES（yanshou 延壽村、bowang 博望村、hanshui 漢水渡村，模板 'V'）、CAVES5（cave10 江夏水寨洞、cave11 博望山洞），輸出 data/ch5world.js（既有五城地圖未動）與 data/ch5caves.js。
- data/ch5c.js：頭目 zhangwu／chensun、每層守將 gen_cave10(_2,_3)／gen_cave11(_2,_3)、洞穴對話、村莊房屋與村民、支線 q17–q20（田豐舊簡、倉亭運糧官、許攸舊友、新野牧童）、兵書《墨子》（mo_shou：全隊防禦×1.6，4 回合；第一本輔助型兵書）、10 件裝備。
- 模擬（Lv62）：張武 hp28000 約 83%、陳孫 hp54000 約 75%，屬選擇性高難度內容；調整時用 TUNE 環境變數跑 tools/sim_ch3.js。
- 測試：tests/ch5c_test.js（17 項）。
- 與企劃的差異：山口／關口 2 處尚未做（第五章沒有過關主線，留給後續）；荊州結尾在批次1已完成。
- 待做：第六章（三顧茅廬）；第五章山口／關口。
- battle_scene.js：敵將死亡不再淡出（移除 fade 遞減），與我方一樣以第 7 格躺姿留在場上。

## v0.59.1 新計謀種類（引擎）
- battle_logic.js 新增 kind：'defect' 策反（chance、敵兵 escaped=true 倒戈離陣、b.defected 計數；頭目免疫）、'discord' 離間（target:'all'，使敵混亂 turns 回合）、'assassinate' 暗殺（chance、bossPct；非頭目 hp 歸零，頭目受 bossPct 重創）。BL.skillText 與 battle_scene skillDesc 已補說明；escaped 敵人不再繪製。
- 尚未配給任何人物：第六章批次 1 起，分配給特定謀士／刺客型人物的專屬計謀（不放商店與兵書）。測試 tests/tricks_test.js。

## v0.59.2 洞穴總檢查
- tests/caves_audit_test.js：全洞穴結構檢查（出入口、樓梯成對、不通到別的洞、NPC 對話不提別洞、支線寶箱座標吻合、寶箱／NPC id 全域唯一）。新增洞穴後務必跑。
- 修正：layout_variety.js 翻轉洞穴時，D.sideQuests 的 chest 座標沒跟著翻（q7、q8 導航指錯）→ flip() 一併更新。
- 修正：民房寶箱 id 重複造成旗標互相污染 → h_py_a(ch3)→h_pu_a、h_rn_a(ch4)→h_rn4_a、h_ly_a(ch4c)→h_li_a、h_hs_a(ch5c)→h_hn_a、h_sz_a(ch5c)→h_ys_a。（舊存檔裡這幾個新 id 的箱子會是未開啟狀態。）

## v0.59.3 自動計謀與物件障礙
- battle_scene.js autoAction（全體攻擊→計謀）：每個角色獨立判斷。倒下→有復活術 60% 救人；有人兵力<50%→有補血 80% 補最殘的（choice 型且≥2 人受傷用全體）；有人混亂／震暈／中毒→cleanse；否則 60% 從攻擊類（tact/dot/stun/confuse/debuff/discord/assassinate/defect）＋35% 輔助類（buff/taunt/tpgive）隨機施放。tests/autotactic_test.js。
- scenes.js blocked()：非 world* 地圖的 chest/urn/tablet/spring/lever 一律為障礙（含城鎮、村莊、民房）。inn_patch.js 把山口（shankou*）、關口（guan_*）、關隘軍營標成 fort:true（interior_test 檢查）。
- data/navy_scale.js（ch5c.js 之後載入）：為每個區域等級 t 產生 shuizei_t／shuijun_t（取該等級 field 敵人平均強度）、gen_navy_t（t≥7，約 22 倍兵力，t≥9 用郭太外觀，其餘管亥），群組 coast_t<t>／coastG_t<t>；scenes.js 海岸遇敵優先使用。tests/navy_test.js。

## v0.60.0 戰鬥平衡
- battle_logic：troopMul = (0.3+0.7×兵力比例)×(1+min(0.3,√兵力/260))；物理/計謀加基本傷害下限；經驗曲線×1.6；將領（boss 或有 eSkills）進場乘 B.generalBoost；毒按目前兵力。
- 新 kind：reflect（策反計）、seal（禁策計，perform 內攔截非 phys 技能改普攻）。技能 sx_reflect / sx_seal / sx_seal2 於 data/balance_v60.js；原 defect 顯示名改為「招降」。
- scenes.js：頭目戰依 B.bossEscort 帶入過往被打敗的 `_r` 將領；機率 B.rematchRate/wildGenRate/allGenRate 於 balance_v60.js。
- tests/balance_test.js 新增；gens/equip test 數值更新。

## v0.61.0 第六章批次 1（三顧茅廬）
- tools/build_ch6.py（由 build_ch5.py 改寫）→ data/ch6world.js：world6 64×48、樊城/隆中/水鏡莊（D.ch6Doors）；無村、洞穴（批次 2）。
- data/ch6.js：敵人 bandit6/field19/ch6_bandit、裝備 fc_*/lz_*/sj_charm、角色 xushu/zhugeliang（核心，act recruit）、技能（暗殺/反間計/招降；火計/空城計/博望火計/天火燎原，另用 sx_reflect/sx_seal）、房屋、商店、世界5→世界6關門（world5 (78,51)，need ch6_xushu_rec）、劇情與主線任務。
- 旗標順序：ch6_xushu_rec → ch6_v1 → ch6_cui_down → ch6_shui → ch6_v2 → ch6_fast → ch6_zhuge_join。
- 美術：xushu(70)/zhugeliang(71) 地圖圖與戰鬥圖，頭像 188–193（徐庶、諸葛亮、崔州平、黃承彥、諸葛均、司馬徽）。崔州平等 NPC 地圖圖借用既有 sprite。
- tests/ch6_test.js 新增；world_test/ch2d_test 改成包含 world6。
- 批次 2 待辦：博望坡（夏侯惇、關張改觀）、村 3、洞穴 2、山口/關口 2（含第五章遺留 2 處）、支線 4、新兵書、新野之戰。

## v0.61.1
- 八卦陣（data/formations.js bagua）only 改為 'zhugeliang'；BL.formationUsable 對 only 陣形要求該角色在隊且 Game.advisor === only，等級以該角色為準。相關 tests 已更新。

## v0.61.2
- 修 bug：scenes.js 頭目戰舊將領護衛只替換 `!boss && !eSkills` 的雜兵位置（原本會蓋掉 boss11 的張梁，導致 CI 的 yingchuan_test 隨機失敗、v0.61.1 Release 沒有安裝包）。

## v0.61.3
- 修主線卡關：scenes.js visible() 新增 `showIfGuest`（NPC 的 showIf 未滿足時，若該角色 id 在隊伍中仍顯示）；maps.js 洛陽廢墟 徐榮加 showIfGuest:'caocao'。原因：助戰角色在隊時，同名 NPC（曹操）被隱藏，ly_caocao_go 永遠不會設。tests/luoyang_guest_test.js 新增。
- 已審查：其他與助戰同名的 NPC（鄒靖/盧植/許攸/張郃）都有 hideIf guest/join 旗標，不會卡。

## v0.62.0（固定能力值＋新傷害公式＋歷史同場名將＋第六章博望坡/八門金鎖陣/火燒新野）
- 能力值固定：data/stats_v62.js（D.fixedStats 我軍、D.nyaoStats 貓妖路線）、data/stats_v62_enemy.js（由 tools/gen_stats62.js + tools/hist62.json 產生；hist=歷史值給偵察顯示，atk/int=戰場值，依原關卡難度換算且夾在 0.88~1.05 倍內，呂布最高）。呂布武力 255、張飛 253、關羽 250、孔明智力 255、貓妖智將智力 225／武將武力 225（另一項 60）。
- 升級只長兵力(hp)與戰術點(tp)，不再長能力（battle_logic gainExp）；Game.fixedOf/base/recalc 讀取固定值，舊存檔載入時自動套用。
- 公式：我軍 武力/智力 × Game.statScale(兵力上限^0.55/182)；物理=((武力×2×兵力換算＋武器攻擊)×地形×殘兵係數−防禦×…)；計謀=(智力×2.2＋武器攻擊×0.25)×… − 防禦×0.6；傷害只靠裝備與兵力提升。
- data/hist_groups_v62.js：boss13/14/15/16/27/28 改成歷史同場名將（_e 副將版本）；B.histEscort 限制被打敗的將領只有歷史同陣營才會再出戰護衛。
- 第六章批次 2 第一部分：data/ch6b.js 博望坡(boss26 夏侯惇/于禁/李典)、八門金鎖陣(boss27)、火燒新野(boss28)；夏侯惇/于禁/李典造型。
- tests/stats_test.js 新增；balance/battle/equip 等測試改為新規則。sim_ch3.js 會設定 route。

## v0.62.1
- 修 CI：battle_test 在固定能力值後，全體攻擊測試的戰鬥拖太久，改為結束後強制收尾。v0.62.0 的 Windows 打包因此失敗，改發 v0.62.1。

## v0.62.2
- 修 CI：recruit_test 只計算有招收資料的頭目殘部（夏侯惇/于禁/李典的殘部尚未開放招收）。v0.62.1 的 Windows 打包因此失敗。
- 提醒：本機跑迴歸時要檢查沒有 "passed" 行的測試（崩潰不會印 FAIL）。

## v0.62.3（六項能力 255 制）
- 我軍六項能力（武力/智力/統率/速度/運氣/守備）都改成 0~255 固定值，依人物合理分配（貓妖 智將:智225武200／武將:武225智200，統150速190運230守150）。D.fixedStats 順序 [武,智,統,速,運,守]。
- Game.SC = {spd:8, luck:8, lead:2.55, grd:25}：進戰場時換算回舊的戰鬥小數值；裝備加成同比例放大（Game.eff），所以裝備可突破 255。def=hpMax*0.08+grd/25。
- 敵將戰場值不變（只顯示歷史武/智/統）。

## v0.62.4
- 敵將也有六項固定能力（255 制，data/stats_v62_enemy.js 由 tools/gen_stats62.js 產生；名將在 SPEC 指定，其餘依武智統推算），偵察畫面顯示武力/智力/統率/速度/運氣/守備。戰場數值維持原難度換算。
- 傷害公式把六項能力都算進去（我軍敵軍同一套）：武力/智力×兵力換算＋武器；統率＝全隊傷害加成；速度差±15%（先機）；運氣＝暴擊與閃避；守備＝防禦（hp×0.08＋守備/25）；計謀防禦＝防禦×0.6＋對方智力×0.5。敵將 unitFromEnemy 讀 hist 六項（spd/8、lead/2.55、luck/8、守備/25 加進 def）。呂布、夏侯惇/于禁/李典兵力在 data/stats_v62.js trim 微調。

## v0.62.5
- 招收的敵將（徐榮等）與所有人物改用同名歷史六項能力（D.histSix，固定不成長）；無名將領（○○將）也有推算的六項能力。tests/stats_test.js 檢查全部人物、全部頭目/將領。

## v0.62.6
- 升級經驗提高十倍：expFor 的增量係數 1.6 → 16（Lv1→2 需 368，Lv10 一級 3336，Lv30 一級 45858，Lv50 212335）。敵人經驗獎勵未動，升級會明顯變慢；如覺得太慢再調獎勵。
- 六項能力全面上調（255 制）：劉備 [186,191,250,140,215,150] 等我軍全表重估；貓妖智將 智225武205／武將 武225智205 統200速210運235守170；敵將智力原值偏低，gen_stats62.js 以 0.5 次方曲線拉升（hist int）。STAT_K 196。

## v0.63.0（第六章批次 2：三村、兩洞、四支線、兵書《司馬法》）
- tools/build_ch6.py 產生 data/ch6world.js（world6 加三村：檀溪村 tanxi、白河村 baihe、竹林村 zhulin）與 data/ch6caves.js（cave12 臥龍後山洞、cave13 檀溪暗河洞，各三層）。內容在 data/ch6c.js（仿 ch5c.js）：頭目張虎、張允（歷史能力在 tools/hist62.json）、洞穴守將、村屋、村民、支線 q21~q24、裝備。
- 新兵書《司馬法》（q24 獎勵）：技能 sima_ling，kind 'rally'「號令」：指定同伴在這一步之後立刻再行動一次（battle_logic 設 extraTurn，battle_scene 把該單位插回 order）。
- 尚未做：第六章兩處關口/山口、第五章遺留兩處關口/山口（下一批：用 D.passKit.climb 與 fortress，參考 data/ch3b.js、tools/build_ch3.py 的 SHANKOU4）。
- tests/ch6c_test.js 新增。

## v0.64.0（第五、六章山口＋關口、持弓三名將、連射兩箭、偵察我軍、戰鬥訊息傷害）
- 山口／關口：tools/build_ch5.py、build_ch6.py 在筆直橫路築懸崖（PASS_NEAR 指定位置；ch5 魯陽山口 shankou5(52,21)、汝南北關 guan5(24,23)；ch6 江夏山口 shankou6(53,29)、荊南關 guan6(27,23)），world5/6 加 `shankou`、`guan` 欄位與兩端傳送點。內容在 data/ch56d.js（D.passKit.climb／fortress；passes.js 新增匯出 fortress）。世界地圖不經山口也走得到全部城鎮（可選內容）。
- 守將（皆史實同地同時人物為隨行）：夏侯淵(+曹洪)、蔡陽(+史渙、韓浩)、甘寧(+黃祖、蘇飛)、黃忠(+劉磐、文聘)；山口三層另有無名將領（一號位持弓）。難度模擬約 Lv68/72/76/76。
- 持弓名將：夏侯淵、甘寧、黃忠（recruit.js INFO/PROF、recruit_skills.js、tools/recruit_chars.py 地圖列 75–77、戰鬥列 69–71、party_chars.json、頭像 193–195）。打敗後殘部可招收，招收後 weapon 保留「弓」（recruit.js 的 BOWGEN 例外）。能力值在 data/bow_stats.js（載入於 stats 之後；不動 gen_stats62 避免重新分箱改到舊敵人數值）。
- 弓類裝備：hunt_bow/long_bow/fine_bow（商店 shops.js W1–W3）、xiahou_bow/ganning_bow/huangzhong_bow（掉落）。
- 持弓（wtype 弓）平常攻擊一定連射兩箭，每箭威力 ×BL.bowShot(0.58)（合計約 1.16 倍），敵我通用；技能不變。
- 偵察：戰鬥中偵察左右鍵可切換敵／我軍，我軍顯示兵力、計略點、六項能力（含裝備）、武器種類、裝備、計謀（scout_info.js partyScout）。
- 戰鬥訊息框寫出行動與傷害／回復（「X使出Y，Z 兵力 -N　爆擊！」）；顯示速度放慢（MSG_MS 1300、DMG_MS 1200）。
- UI 修正：招收館「後備」標籤移到名字下方不再壓到等級；旅店選單「招收人物」縮短；對話選項框依最長選項自動加寬（不再超出畫面）。
- tests/pass56_test.js 新增。

## v0.64.1（修正：鄴城重逢後劉備、張飛沒有歸隊）
- 原因：recruit 動作遇到 recruited_ 旗標（第一章就設了）直接 return，離隊的劉備／張飛永遠回不來。
- 修法：scenes.js recruit 動作新增 again:true（已招收過、現在不在隊伍／招收館才補人；隊伍滿了送招收館）；ch4b.js 重逢對話兩人都加 again:true。game.js restore 對舊存檔（ye_meet 已設）自動補回劉備、張飛。tests/rejoin_test.js 新增。

## v0.64.2
- 自動戰鬥（全體攻擊）速度 2.3 倍 → 4 倍（手動訊息放慢後，自動要更快）。
- 新增戰鬥速度 低／中／高（Game.battleSpeed，記在 localStorage cs_bspeed；戰鬥中按 V 切換，設定頁也能調；倍率 0.75/1/1.8，自動戰鬥再 ×3）。

## v0.64.3（修正：第六章編隊名稱蓋掉第五章頭目）
- 原因：ch6b.js 的 boss26/27/28（博望坡、八門金鎖陣、火燒新野）與 ch5.js 的 boss26/27/28（審配、袁尚、蔡瑁）同名，後載入的第六章蓋掉第五章，導致第五章這三場頭目戰變成夏侯惇／曹仁。
- 修法：第六章改名 c6boss1/2/3（ch6b.js、hist_groups_v62.js、ch6b_test、stats_test）；第五章恢復原編隊。新增 tests/groups_unique_test.js 掃描 data/*.js，編隊名稱不得重複定義。

## v0.65.0（第七章批次 1：趙雲歸隊、荊州大地圖、襄陽閉門、當陽）
- 新夥伴趙雲（常駐核心，長槍）：美術走 recruit_chars/char_styles/hist_specs/party_chars 管線（地圖列 78、戰鬥列 72、頭像 195）；能力 [244,200,232,225,225,205] 固定（stats_v62.js）；技能 龍膽槍／單騎救主／百鳥朝鳳槍／七進七出（7 連擊）＋軍師計 常勝號令。定義在 data/ch7.js（CH 表，同徐庶、諸葛亮寫法）。
- 世界 7（荊州，tools/build_ch7.py → data/ch7world.js）：襄陽（xiangyang7）、當陽、江陵三城；ch7caves.js 暫為空殼（洞穴留批次 3）。
- 流程：樊城（火燒新野後）趙雲歸隊 → 急使報劉表病逝、劉琮降曹（旗標 ch7_council，開啟世界6東邊 (62,24) 關門）→ 襄陽蔡瑁攔城（編隊 c7boss1，旗標 ch7_cm_down）→ 魏延開城門、劉備不入城（ch7_xy_done）→ 當陽父老會合（ch7_b1_end）。主線條目與 mainQuestEnd 已加。
- tests/ch7_test.js：地圖、關門、連通、對話、趙雲、主線。批次 2（護民行軍、長坂坡三戰、漢津）與批次 3（村落／洞穴／山口關口／支線／兵書）尚未做。

## v0.65.1（支線任務目標方向）
- 任務選單的支線說明新增「入口：○○，從這裡往○方」（洞穴／山口／關口在大地圖的位置，依目前所在大地圖計算；在別張大地圖時寫出目標在哪張地圖）。大地圖上進行中支線的目標入口以橘色 ◆ 閃爍標示（委託城鎮仍是黃色）。
- 主線 questDirection 改成讀地圖名稱，第五～七章大地圖不再被寫成「關東大地圖」。
- tests/sidequest_dir_test.js；Scenes.sideQuestGuide 對外公開供測試。
- 使用者提出：三國歷史水將（水軍名將）要設計，尚未做。
- 使用者再提出：還有一堆拿弓的名將（太史慈、孫尚香、黃忠、魏延…等）也要設計進去，尚未做。
- 使用者更正：魏延使用斧（不是弓）；要創造更多拿斧頭的將領（斧類裝備目前只有 1 件、斧將只有張虎等少數），計畫與水將、弓將合為一批（建議 v0.66.0：武器與將領補強）。

## v0.66.0（斧類武器與魏延）
- 持斧平常攻擊連劈兩斧（BL.axeHit=0.6/斧）；斧圖（weapons_hd/build_battle16/build_char_hd 新增 axe 種類）。
- data/axe.js：斧類裝備 6 級（手斧→荊北開山斧）＋魏延專屬斧；武器店依最高階貨自動補同級斧；魏延（地圖列 79、戰鬥列 73、頭像 196、武力 228 …）於襄陽蔡瑁一戰後入隊（旗標 ch7_wy），技能 大斧劈山／反骨怒吼／旋風斧／子午奇襲＋軍師計 子午奇謀。
- 待做的斧將（歷史）：徐晃、潘鳳、孟獲、沙摩柯、祝融、程遠志（已招收，目前持刀）…；水將、弓將（太史慈、孫尚香）仍待第八章前後一起設計。使用者指示：改完先不升版，等他說「創版本」。

## v0.67.0（第七章批次 2＋3、孔明頭像）
### 批次 2：護民行軍、長坂坡、漢津
- 護民行軍（簡化）：數值旗標 ch7_mx（民心，千人）。當陽父老那場設為 100；當陽「行軍三策」與長坂坡後「先安頓百姓／先找家眷」兩次抉擇增減；全程護民（ch7_p1＋ch7_p2 → ch7_full）結尾另得「仁德之印」＋3000 金；結尾金錢＝民心×40。任務選單顯示「民心」。dialogue 新增 `add`（行與選項皆可）、act 新增 `scale:{flag,per,label}`。
- 新戰場（world7 上，data/ch7b.js 以 placeGate 蓋）：changban1 長坂坡（曹純 c7boss2）→ changban2 亂軍（糜夫人投井、阿斗入懷→夏侯恩＋淳于導 c7boss3，得青釭劍）→ changban_bridge 長坂橋（張飛怒喝、文聘 c7boss4）→ hanjin 漢津（關羽、劉琦、孔明、孫乾；對劉琦談話完成第七章，旗標 ch7_end）。
- 新敵將：曹純、夏侯恩、淳于導、文聘（wenpin7 頭目版）；新頭像（蔡瑁、文聘、曹純、夏侯恩、淳于導、劉琦、糜夫人）。沙盤最低等級：c7boss2 76、c7boss3 80、c7boss4 84。
- 尚未做：批次 3（3 村、2 洞穴、山口／關口各 2、支線 4、新兵書）；第八章東吳結盟／赤壁；水將、弓將（太史慈、孫尚香）、更多斧將（徐晃、潘鳳、孟獲、沙摩柯）。
- 諸葛亮頭像改為綸巾＋羽扇（hist_specs zhuge_post）。

### 批次 3：三村、兩洞、山口／關口、四支線、《吳子》
- tools/build_ch7.py：新增村莊 xianshan 峴山村／hanshui 漢水渡村／changban 長阪村、洞穴 cave14 鹿門山洞／cave15 長阪避難洞、山口 shankou7 荊山山口、關口 guan7 章陵關（重新產生 data/ch7world.js、ch7caves.js）。data/ch7c.js 放內容（模板同 ch6c.js＋ch56d.js）。
- 新敵將：徐晃（斧，荊山山口，專屬 xuhuang_axe）、鍾縉（斧，長阪避難洞）、王威（鹿門山洞）、蔡中（章陵關）；各洞／山口三層守將，山口一號位守將持斧。
- 四支線：q31 虎頭小鞋（長阪村→長阪避難洞二層）、q32 討伐鹿門山洞襄陽逃兵（峴山村）、q33 老船夫的舊槳（漢水渡→鹿門山洞一層，獎勵兵書《吳子》＝全軍攻擊＋防禦）、q34 討伐荊山山口河東校尉（江陵織工）。
- 沙盤最低等級：sk7boss 76、guan7boss 80、cave14boss 76、cave15boss 76。
- tests/ch7c_test.js。使用者仍待辦：水將、弓將（太史慈、孫尚香）、更多斧將（潘鳳、孟獲、沙摩柯…）、第八章。


## v0.68.0 內含：第八章批次 0（2026-12-01）
- 使用者選：結盟＋赤壁一章做完；周瑜、魯肅、黃蓋、周泰、甘寧（已有）、凌統、呂蒙、陸遜、太史慈、孫尚香、蔣欽、韓當、程普、徐盛全上。
- 已寫入程式（未升版）：docs/CHAPTER8_PLAN.md；東吳 13 將美術（tools/recruit_chars.py RC、char_styles.py、party_chars.json、hist_specs.py；地圖／戰鬥列 80–92、畫像 205–217）；data/wu.js（角色、計謀、軍師計；六項寫在 D.wuSix，由 stats_v62.js 併入 fixedStats）。index.html 已載入 wu.js。
- 尚未做：world8 地圖、劇情、入隊事件、東吳將專屬武器。

## v0.68.1（v0.68.0 的 CI 因 yingchuan_test 用舊城座標失敗，改 ?oldtowns；注意 /tmp/run3.sh 會略過 yingchuan，升版前要另外跑）／v0.68.0：城池新版面＋趙雲孔明計謀＋村莊圖＋東吳 13 將資料（2026-12-02 發布）
- 偵察「攻擊」改整數（src/scout_info.js）。孔明計謀 6→12 招、軍師計 2→4 招（data/ch6.js）。趙雲計謀強化＋新增 5 招（data/ch7.js：龍膽槍 2.8、百鳥 1.3、七進七出 0.85×7；新增常山龍吟、血染征袍、一身是膽、槍挑曹營、青釭奪命）。
- 大地圖村莊改畫村莊圖：tools/build_hd_tiles.py village_hd()，圖塊 52–60、代號 1–9，data/village_tiles.js 把名字以「村」結尾的地點換圖（城池仍用城圖）。
- 城池新版面：32×28、外圍城牆（圖塊 61–67：牆、側牆、角樓、城門、內政屋瓦、石板路、牆身）、中央大內政屋（官府，進去有太守／書吏／衛兵，每城 `<id>_hall`）、街道連城門、房屋沿街、擺設有 5 種主題；每城以名稱當種子，格局固定但彼此不同。data/town_layout.js 最後載入，執行期把 33 座城的舊 24×20 地圖搬到新版面（人物、房屋門、告示、寶箱、室內出口、世界地圖進城點、支線座標都會跟著改）；村莊、關口、戰場、渡口不動。?oldtowns 網址參數可停用（舊測試 ch2c/ch3/ch4/story/play/battle/houses 用）。
- 舊存檔停在城內：沒有 layoutV:2 的存檔進入新版城會站到南門口。
- 新測試 tests/town_layout_test.js。
- 東吳 13 將批次 0 見上一節。

## 進行中（未升版，v0.68.1 之後）
- 弓、斧：每間武器店補最高兩階（新增精鋼強弓／大角弓／荊楚良弓），不再略過內容相同的店（data/axe.js）。店家招牌雙門只寫一個（data/doorlabels.js）。
- 司馬法「號令」修正（src/battle_logic.js／battle_scene.js）：被號令的同伴「重新選招」再動一次（舊版會重複上一回合預定行動，目標可能已倒下），不能對自己，每人每回合限被號令一次。
- 第八章批次 1：見 docs/CHAPTER8_PLAN.md。注意：tests/run3 腳本會略過 yingchuan，升版前要另外跑 tests/yingchuan_test.js。

## v0.69.0 內含（2026-12-03）
- 第八章批次 1–3（data/ch8.js、ch8b.js、ch8c.js、ch8world.js、ch8caves.js；tools/build_ch8.py）：見 docs/CHAPTER8_PLAN.md。含東吳 13 將入隊、赤壁各戰、三村兩洞山口水關、支線 q35–q38、兵書《孫臏兵法》《六韜》、專屬武器 13 把。
- 第九章批次 1–2（data/ch9.js、ch9b.js、ch9world.js；tools/build_ch9.py）：南郡之戰、一氣周瑜、借荊州、荊南四郡、黃忠入隊。見 docs/CHAPTER9_PLAN.md。world9 入口在 world8 (62,24)，需 ch8_win。
- 注意：ch8b 的敵將 id 'caizhong8' 避開第七章 'caizhong'；ch9 敵將 'caoren9' 等同理。tools/sim_ch3.js 補了 location。
- 待做：第九章批次 3（甘露寺招親、孫尚香、龐統、二氣三氣周瑜、周瑜之死、村洞山口關口支線）。c9boss2 約 52%、c9boss4/6 約 70% 勝率（Lv84 模擬），可再調。

## v0.69.1 內含（2026-12-03）
- data/weapon_grow.js＋src/game.js（weaponExp/weaponLevel/addWeaponExp/itemMods）＋battle_scene.js（勝利後武器吸經驗）＋scenes.js（裝備畫面顯示 Lv、預覽用 itemMods）：劉關張專屬武器成長。經驗存 flags['wx_<id>']；門檻 need(lv)=25·lv^2.6，Lv1–60。tests/weapon_grow_test.js。
- data/skill_boost.js：我方 phys/tact 計謀威力單體×1.3、全體×1.2（只動 charSkills/advisorSkills 裡的）。孔明新增 zhuge_n/o/p；魏延 wy_e..i、adv_weiyan_b/c。
- data/balance_v60.js generalBoost：boss def×1.3 等；mob 新增一組。src/battle_logic.js 對非將領敵人套用 GB.mob。
- src/battle_scene.js autoAction：攻擊計謀 0.9、補血 0.55、輔助 0.25、攻擊池含 phys。
- data/chest_mix.js：純金錢寶箱 → 金錢×0.3＋道具（依金額分級）＋部分裝備；陶罐同理。
- 待做：第九章批次 3（甘露寺招親、孫尚香、二氣三氣周瑜、周瑜之死、龐統）；第九章村洞山口關口支線。
