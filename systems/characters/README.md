# 角色、NPC 與玩家化身規範（`systems/characters/`）

本模組定義 `The Seed` 中的角色資料結構、3D 資產與骨骼標準、以及跨世界化身轉換（Avatar Conversion）的共通介面。

---

## 1. 角色 3D 資產與骨骼標準（Web3D Runtime Contract）

為讓所有基於 `The Seed` 的世界包共用 [`engine/web3d/glb-rig-loader.js`](../../engine/web3d/glb-rig-loader.js) 與動畫系統，所有角色 `.glb` 模型需遵守以下技術規範：

| 規範項目 | 強制標準 | 說明 |
| :--- | :--- | :--- |
| **標準比例** | `1 unit = 1 meter`，成人身高 `1.65 m ～ 1.85 m` | 腳底嚴格對齊世界原點 `Y = 0`，面向 `+Z` 或 `-Z` 一致化 |
| **幾何優化** | 主角/NPC `< 25k tris`，Boss `< 60k tris`，Meshopt 壓縮 | 確保中階筆電與瀏覽器穩定維持 `60 FPS` |
| **骨骼命名** | 標準人形骨架（Mixamo / Humanoid VRM 相容） | `Hips / Spine / Chest / Neck / Head / LeftHand / RightHand / LeftFoot / RightFoot` |
| **武器掛點** | `RightHand` 與 `Spine2`（背掛刀鞘） | 依戰鬥狀態自動於手部與背部掛點之間平滑切換 |
| **材質貼圖** | PBR `Metallic-Roughness`（WebP 壓縮，單張 `<= 2048px`） | 支援 HDRI 環境光反射與夜間微光發光貼圖（Emissive） |

---

## 2. 跨世界化身資料模型（Universal Avatar Schema）

每位玩家在 `The Seed` 網路中擁有標準 JSON 身分檔案（完整 Schema 見 [`nexus/character-conversion.schema.json`](../../nexus/character-conversion.schema.json)），包含：
- `avatar_id` 與 `display_name`
- `origin_world`（誕生世界包識別碼）
- `core_stats`（`level`、`str`、`agi`、`vit`）
- `proficiencies`（各類武器與生活技能熟練度鍵值對）
- `reputation_flags`（跨世界信用標記：如和平探索者、高階匠師、惡名警告等）

---

## 3. 原創 NPC 人格設計紅線

建立區域關鍵 NPC 時，請複製 [`templates/npc-persona.md`](../../templates/npc-persona.md) 並務必填寫：
- **三層動機**：表面職業、內在渴望、不願觸碰的禁忌。
- **語氣範本**：至少 3 句真實對白，嚴禁空洞 AI 模板腔。
- **與世界生態的連結**：該 NPC 如何隨區域解鎖進度或晝夜時段改變位置與態度。
