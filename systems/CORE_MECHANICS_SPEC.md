# The Seed — 核心數值與世界機制總規範（Core Mechanics Specification）

> **適用範圍**：所有掛載於 `The Seed` 核心引擎之外部世界包（World-Packs），包含垂直爬塔浮游城、無縫開放大陸、科幻邊境或地城探索世界。
> **核心設計原則**：**引擎提供純數學公式與物理約束，世界包決定題材與美術皮膚；無職業綁死、行動即成長、預判型動作戰鬥、嚴格物理連貫性與動態反通膨經濟。**

---

## 1. 等級與屬性成長公式（Progression & Attributes）

所有遵循 `The Seed` 標準協議的世界，預設採用 **技能驅動＋自由配點**（Classless Skill-Driven）體系，並透過 [Seed Nexus 轉換協議](../nexus/NEXUS_PROTOCOL.md) 保留跨世界數值映射基準。

### 1.1 經驗值與等級曲線（Lv.1 ～ Lv.100）

- 單級升級所需經驗值（`EXP_to_next`）採用平滑三次多項式，避免中後期出現無意義斷崖：
  $$\text{EXP\_to\_next}(L) = \lfloor 120 \cdot L^{2.15} + 80 \cdot L \rfloor$$
- 每提升 1 級，角色固定獲得 **`3` 點可自由分配屬性點**（Free Stat Points），僅分配至以下 3 項基礎肉體維度（或世界包自訂對映欄位）：
  - **STR（力量）**：提升物理攻擊係數、重型裝備負重上限與破防衝擊力。
  - **AGI（敏捷）**：提升移動加速度、閃避無敵幀起手效率、連擊動作收招速度與暴擊率。
  - **VIT（體力）**：提升最大生命值加成、異常狀態抗性與格擋耐力恢復。

### 1.2 生命值（HP）與防禦減傷公式

$$\text{MaxHP}(L, \text{VIT}) = 250 + 68 \cdot (L - 1) + 1.85 \cdot (L - 1)^2 + 14 \cdot \text{VIT}$$

- **三段視覺血量警戒色（Universal HUD Contract）**：
  - `> 50% HP`：安全翠綠（`#2EE6A6`）
  - `20% ～ 50% HP`：警戒琥珀黃（`#F5B841`）
  - `< 20% HP`：瀕危警紅（`#FF4D5A`），觸發心律低頻脈動與邊緣警戒光暈。
- **防禦減傷公式（邊際遞減，杜絕 100% 無敵數值崩壞）**：
  $$\text{Mitigation} = \frac{\text{DEF}}{\text{DEF} + 180 + 18 \cdot L_{\text{attacker}}}$$
- **最終傷害公式**：
  $$\text{Damage} = \max\Big(1,\; (\text{WeaponATK} + 2.4 \cdot \text{STR}) \times \text{SkillMult} \times (1 - \text{Mitigation}) \times \text{CritMult} \times \text{WeaknessMult}\Big)$$

> 完整 Lv.1 ～ Lv.100 / Zone 1 ～ 100 機器可讀基準數值表請見 [`systems/progression-curve.yaml`](./progression-curve.yaml)。

---

## 2. 預判型動作戰鬥與幀數協議（Telegraphed Action Combat）

`The Seed` 的戰鬥核心遵循「**起手預兆 → 系統輔助爆發 → 收招硬直（Post-Motion Delay）**」的經典高風險動作節奏：

| 階段 | 英文標識 | 標準時間窗 | 物理與操作約束 |
| :--- | :--- | :--- | :--- |
| **預備架勢** | `Pre-Motion` | `180 ～ 450 ms` | 武器點亮屬性光軌，玩家可被重擊打斷；敵人攻擊同理必須給足視覺/音效前搖 |
| **系統輔助爆發** | `Active Window` | `200 ～ 1200 ms` | 引擎鎖定運動軌跡並高速推進位移，依多段命中判定逐幀結算衝擊力與火花 |
| **命中頓幀** | `Hit-Stop` | `45 ～ 75 ms` | 重擊、彈反或破盾命中瞬間凍結雙方動畫微幀，強化真實金屬/肉體打擊感 |
| **收招硬直** | `Post-Motion Delay` | `300 ～ 950 ms` | 無法閃避也無法防禦，強制催生小隊「**輪換接手（Switch / Relay）**」戰術 |

### 2.1 輪換接手（Relay / Switch）機制

當主力輸出者進入 `Post-Motion Delay` 或敵人進入 `Stagger`（失衡）狀態時，隊友可在 **1.2 秒窗口內** 發動 `Switch`：
- 接手者獲得 `+25%` 衝刺初速度並強制接管仇恨（Aggro Transfer）。
- 前一位隊友獲得 `400 ms` 後撤無敵滑步，完美規避反擊。
- 連續完美輪換疊加團隊共鳴倍率（`1.0x → 1.15x → 1.30x` 上限）。

### 2.2 招架與彈反（Guard & Parry）

- **普通格擋（Guard）**：減少 `65%` 物理傷害，消耗耐力；耐力歸零觸發 `Guard Break`（1.1 秒硬直）。
- **精準彈反（Just Parry）**：於命中前 **`160 ms`** 內舉武器迎擊：
  - 傷害完全歸零（`0 DMG`）並反彈金屬火星粒子與清脆共鳴音效。
  - 迫使非霸體敵人進入 `1.4 秒` 失衡（`Stagger`），承受 `1.5x` 破防傷害。

---

## 3. 五級 NPC 智能與生態分層（5-Class NPC Taxonomy）

為了防止世界包把所有 NPC 都寫成「無腦站樁對話機」，引擎定義五級標準 NPC 行為樹與 AI 預算：

| 等級 | 代碼 | 職責定位 | 記憶持久化 | AI 決策模式 |
| :--- | :--- | :--- | :--- | :--- |
| **Tier 1** | `AMBIENT` | 市集路人、巡邏衛兵、酒館客人 | 無（區域重置） | 輕量時段排程（白天營業、夜間歸家、遇雨避雨） |
| **Tier 2** | `VENDOR` | 鐵匠、藥師、情報販、旅館老闆 | 區域好感與庫存 | 動態供需定價 + 交易與修補服務 |
| **Tier 3** | `QUEST_GIVER` | 支線發佈者、公會代表、區域嚮導 | 玩家任務旗標 | 有限狀態機 + 條件對話樹 |
| **Tier 4** | `COMPANION` | 可組隊戰鬥 NPC、僱傭兵、嚮導夥伴 | 跨區好感與戰術記憶 | 協同戰鬥 AI（懂 Switch、補血、提醒 Boss 階段） |
| **Tier 5** | `WORLD_UNIQUE` | 傳說匠師、守關賢者、世界事件關鍵人物 | 全服永久歷史狀態 | 嚴格受控人格檔案（`templates/npc-persona.md`）+ 自治內核仲裁 |

---

## 4. 戰爭迷霧測繪與空間導航（Fog-of-War Cartography）

- **未踏足即不可見**：玩家剛進入新區域或新樓層時，地圖預設為空白迷霧，僅靠親身步行開圖或向情報販購買「已測繪拓本（Map Fragment）」解鎖。
- **地標共鳴**：抵達安全區中心傳送門（Teleport Gate）後，自動點亮該區跨層快速移動節點。
- **安全區與危險區邊界（Safe / Frontier Boundary）**：
  - `Safe Zone`：反犯罪物理屏障啟用，所有玩家間攻擊自動彈開並觸發系統警告，自然回復生命值。
  - `Frontier / Dungeon Zone`：允許全額戰鬥判定、地形陷阱、動態天氣減益與死亡懲罰（依各 World-Pack 規則決定是否啟用掉落或重試）。

---

## 5. 反刷怪疲勞與生態平衡原則（Anti-Farm & Autonomous Economy）

為了落實 `The Seed` 自治世界內核（Autonomous World Kernel）的「活生態」靈魂，引擎內建防經濟崩壞規則：

1. **區域狩獵疲勞（Hunting Fatigue）**：同一支小隊或玩家在 30 分鐘內連續刷同一塊重生點超過 `15` 波後，該區生態自動觸發「獵物警覺」：刷新間隔拉長至 `1.8x`，稀有素材掉率線性衰減至 `40%`，引導玩家探索更深區域或切換任務線。
2. **稀有素材全服動態配額**：高階鍛造礦石與唯一掉落物受世界內核總量監控，防止腳本無限複製導致經濟通膨。
3. **資源消耗閉環（Sink Design）**：裝備耐久磨損、鍛造強化損耗、消耗品（回復藥水、解毒劑、傳送水晶）、公會據點維護與跨區手續費構成穩定貨幣回收迴路。

---

## 6. 沉浸式世界感官與細節規範（Immersion Standards）

所有高完成度世界包應至少實踐以下細節：

- **無縫晝夜與微氣候**：支援日出、正午、黃昏、午夜四段光影，雨雪影響地面粗糙度（Roughness 下降產生鏡面反光）與足跡音效。
- **真實物理體積與碰撞**：角色身高預設 `1.70 m` 基準，武器長度、門洞高度（`>= 2.6 m`）、樓梯級距統一遵守現實公制 `1 unit = 1 meter`。
- **多邊形消散視覺語言（Digital Dissolution）**：當怪物或物件歸零時，於 `0.9 秒` 內解離為發光多邊形碎片並伴隨高頻玻璃晶體破裂音效，避免過度寫實血腥同時維持極致數位幻想質感。
- **零侵入式極簡介面（Diegetic & Minimal HUD）**：探索時自動淡出多餘面板，僅保留左上角狀態條與關鍵互動提示；選單以懸浮半透明空間面板呈現。

---

## 相關規格文件

- [`systems/progression-curve.yaml`](./progression-curve.yaml) — Zone 1 ～ 100 機器可讀數值基準表
- [`systems/combat/README.md`](./combat/README.md) — 動作戰鬥與招架系統詳規
- [`systems/skills/README.md`](./skills/README.md) — 武器熟練度與多段技樹
- [`systems/items/README.md`](./items/README.md) — 裝備、鍛造、耐久與消耗品
- [`systems/bosses/README.md`](./bosses/README.md) — 多血條守關首領設計與破防機制
- [`kernel/KERNEL_SPEC.md`](../kernel/KERNEL_SPEC.md) — 自治世界內核與安全守護規範
