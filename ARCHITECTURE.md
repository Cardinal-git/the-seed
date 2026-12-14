# 🌐 The Seed 完整架構總圖：底層引擎 vs 獨立世界包（Architecture & Ownership Map）

> 本文件明確劃分 **「The Seed 核心引擎（本倉庫負責）」** 與 **「社群獨立世界包（由各外部倉庫或 Fork 負責）」** 的邊界，讓數百位工程師、劇本家、3D 美術與世界創作者各司其職、互不踩線，並能透過 **The Seed Nexus** 實現跨世界無縫互通。

---

## 🏗️ 雙層解耦總架構（Engine / World-Pack Decoupling）

```text
┌─────────────────────────────────────────────────────────────────────────┐
│                    🌱 THE SEED CORE (本倉庫 · MIT)                        │
│  100% 無第三方商標・純淨開源虛擬世界底層引擎・跨世界協議・自動化工具               │
├──────────────────────┬───────────────────────┬──────────────────────────┤
│ 🧠 Autonomous Kernel │ 🔀 Seed Nexus Protocol│ 🎮 Web3D / VFX Runtime   │
│ ・五感物理匯流排       │ ・跨世界角色轉移協議    │ ・GLB Meshopt + 自動綁骨   │
│ ・動態生態與防刷怪     │ ・技能熟練度換算矩陣    │ ・去重複風化 + 接觸AO      │
│ ・動作幀與硬直法則     │ ・專屬裝備封存＋SHA256  │ ・多邊形碎裂＋光學游標     │
└──────────┬───────────┴───────────┬───────────┴────────────┬─────────────┘
           │                       │                        │
           ▼                       ▼                        ▼
┌──────────────────────┐ ┌───────────────────────┐ ┌──────────────────────┐
│ ⚔️ World-Pack #001   │ │ 🪽 World-Pack #002    │ │ 🔫 World-Pack #003   │
│ 百層浮游鋼鐵城（無魔法）│ │ 翼人空島奇幻大陸（魔法）│ │ 荒原彈道前線（槍械）   │
│ 獨立倉庫・社群自治      │ │ 獨立倉庫・社群自治      │ │ 獨立倉庫・社群自治      │
└──────────────────────┘ └───────────────────────┘ └──────────────────────┘
```

---

## 📦 清楚分工表：哪些放 `the-seed` 核心？哪些放各世界包？

| 層級 | 歸屬倉庫 | 負責內容 | 授權協議 |
| :--- | :--- | :--- | :---: |
| **底層物理與五感 Schema** | `the-seed/kernel/` | `sensory-bus.schema.yaml`、`combat-physics.schema.yaml`、`world-pack.schema.yaml` | MIT / CC BY-SA 4.0 |
| **跨世界角色轉移協議** | `the-seed/nexus/` | `character-conversion.schema.json`、跨體裁技能對照表、`scripts/nexus_convert.py` | MIT |
| **全服通用遊戲系統規格** | `the-seed/systems/` | 成長曲線公式、動作硬直與 Switch 法則、技能槽位、裝備強化、Boss 設計門檻、AI NPC 知識邊界規範 | MIT / CC BY-SA 4.0 |
| **瀏覽器 Web3D 與特效引擎** | `the-seed/engine/web3d/` | `glb-rig-loader.js`、`pbr-weathering.js`、`optical-vfx.js`（未來擴充 WebGPU/TSL、Rapier3D WASM、SparkJS） | MIT |
| **開箱模板與治理法典** | `the-seed/templates/` & `GOVERNANCE.md` | 10 套標準模板、公平接力 3:1 分波法典、四級設定衝突裁決、AI 協作規範 | CC BY-SA 4.0 |
| **自動化校驗與榮譽工具** | `the-seed/scripts/` | `validate_world.py`、`nexus_convert.py`、`generate_nexus_card.py` | MIT |
| **具體世界觀／劇情／專屬模型** | **各獨立 World-Pack 倉庫** | 特定世界的樓層/區域、劇情任務、NPC、原創音樂、專屬 3D 場景與品牌美術（透過 `world-pack.yaml` 宣告相容） | 由各世界倉庫自訂 |

---

## 📏 跨世界統一硬性工程基準（所有 Seed 相容世界共用）

1. **空間尺規統一**：嚴格 `1.0 unit = 1.0 meter`（人類角色 `1.55–1.85 m`、門洞 `≥ 2.4 m`、主通道 `≥ 3.6 m`），確保角色透過 Seed Nexus 跨世界移動時身高比例永不走樣。
2. **資料結構化優先**：所有環境、數值、NPC 與技能皆以 YAML / JSON 儲存，同時對人類可讀、對 AI Agent 可解析、對 Three.js / Godot / Unreal 引擎可直接載入。
3. **極致輕量化（Git 友好）**：Web3D 模型統一採 `gltf-transform`（1K WebP PBR + `EXT_meshopt_compression`），確保任何世界都能在瀏覽器秒開 60fps。
4. **版權防火牆**：`the-seed` 核心嚴禁寫入任何第三方商業 IP 專有名詞或拆包資產，確保核心引擎永久合法安全。
