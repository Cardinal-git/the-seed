# 🌱 The Seed — 開源全感官虛擬世界核心引擎與跨世界轉移協議

> **「把這顆種子播撒到網路上——從今以後，任何人都可以在這顆核心之上，親手種出屬於自己的天空與世界。」**

**繁體中文** | [English](./README.en.md) | [🇯🇵 日本語](./README.ja.md) | [🧠 自主核心規格](./kernel/KERNEL_SPEC.md) | [🔀 跨世界角色轉移協議（Seed Nexus）](./nexus/NEXUS_PROTOCOL.md) | [⚖️ 共創治理法典](./GOVERNANCE.md) | [🌍 生態世界名錄](./ECOSYSTEM.md)

---

## 🌱 什麼是 The Seed？

**The Seed** 是一套**極簡、自洽、100% 無第三方版權束縛（MIT + CC BY-SA 4.0）的開源虛擬世界底層核心套件**。

它的設計初衷非常純粹：**把「底層世界引擎」與「具體世界觀內容」徹底解耦**——
- 任何個人創作者、獨立團隊或開源社群，都可以直接 **Fork 本倉庫** 或掛載一份 `world-pack.yaml`，快速孵化出百層浮游塔、奇幻空島、槍戰荒原、深淵迷宮或原創修仙世界；
- 所有基於 **The Seed** 誕生的獨立世界，天生講著同一套物理、五感與數據語言，可透過 **The Seed Nexus** 跨世界角色轉移協議自由互通！

---

## ⚙️ 核心五大模組（100% 還原「世界種子」經典架構）

| 模組 | 檔案路徑 | 核心能力 |
| :--- | :--- | :--- |
| 🧠 **自主動態世界核心（Autonomous Kernel）** | [`kernel/`](./kernel/KERNEL_SPEC.md) | 統一五感物理匯流排（溫濕風嗅觸聲）、動態生態防刷怪疲勞、區域稀缺經濟與無魔法／自訂動作幀數據規格 |
| 🔀 **跨世界角色轉移協議（The Seed Nexus）** | [`nexus/`](./nexus/NEXUS_PROTOCOL.md) & [`scripts/nexus_convert.py`](./scripts/nexus_convert.py) | 保留玩家身分、外觀與 `0–1000` 技能熟練度跨體裁自動換算（近戰劍技↔光刃↔飛行閃避），自動封存原世界貨幣與專屬神器防經濟崩壞，附 SHA-256 校驗碼！ |
| 🎮 **瀏覽器 Web3D 即時引擎（MIT）** | [`engine/web3d/`](./engine/web3d/) | 內建 **Meshopt + GPU 9 骨骼自動綁骨載入器**（`glb-rig-loader.js`）、零白屏世界座標風化與接觸陰影 Shader（`pbr-weathering.js`）、多邊形碎裂與光學游標特效（`optical-vfx.js`） |
| 📦 **5 分鐘世界包開箱模板** | [`templates/`](./templates/) | `world-pack.yaml`、`environment.yaml`（五感參數）、`npc-persona.md`（AI NPC 作息與知識邊界卡） |
| ⚖️ **百人共創治理法典與自動校驗** | [`GOVERNANCE.md`](./GOVERNANCE.md) & [`scripts/validate_world.py`](./scripts/validate_world.py) | 經過實戰驗證的「同時認領上限＋原層主深耕優先＋3:1 公平接力分波放行律」與四級設定衝突裁決制 |

---

## 🚀 30 秒實機體驗 The Seed Nexus 跨世界轉移 CLI

```bash
git clone https://github.com/waterdolphinkiller/the-seed.git
cd the-seed

# 1. 驗證核心 Schema 與模板
python scripts/validate_world.py

# 2. 跑一次完整的跨世界角色轉移測試（零魔法浮游塔 → 翼人奇幻大陸 → 槍戰荒原）
python scripts/nexus_convert.py --demo
python scripts/nexus_convert.py --test
```

---

## 🌍 基於 The Seed 運行的社群世界生態

**The Seed** 本身不包含任何第三方商業商標或特定作品專有名詞；所有社群創作的世界皆以獨立倉庫運行，歡迎在 [`ECOSYSTEM.md`](./ECOSYSTEM.md) 登記你的世界！

- **World #001（社群旗艦實例）**：百層浮游鋼鐵城共創計畫 — [`waterdolphinkiller/sao-100-floors`](https://github.com/waterdolphinkiller/sao-100-floors)（已點亮 28+ 層、含兩座瀏覽器 3D 實機世界）

---

## 📜 乾淨授權與引擎解耦聲明

- **引擎程式碼、Shader、CLI 工具、JSON/YAML Schema**：採用 [**MIT License**](./LICENSE)（完全自由商用／開源／Fork）。
- **世界建構模板與規格文檔**：採用 **CC BY-SA 4.0**。
- 本倉庫嚴格維持 **Engine / World-Pack 完全分離**，不含任何商業遊戲拆包資源、官方圖像或受保護商業商標。
