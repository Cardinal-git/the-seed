# 🏅 貢獻者榮譽與 Seed Nexus 動態通行證（Rewards & Recognition）

在開源世界裡，每一位投入心力雕琢規範、程式碼與世界觀的開發者，都值得被世界清楚看見。`The Seed` 為所有貢獻者建立透明、自動化、永久銘刻的榮譽回饋閉環。

---

## 1. 四階種子建築師頭銜（Architect Tiers）

| 階級代碼 | 中文稱號 | 專屬徽章色系 | 晉升門檻 |
| :--- | :--- | :--- | :--- |
| `GENESIS` | **創始種子建築師** | 鎏金 × 翡翠光譜 | 專案創始人與初始核心內核設計者 |
| `KERNEL_MASTER` | **內核大建築師** | 量子翡翠 × 冰藍 | 合併 `>= 3` 份核心代碼/協議/Web3D PR，或主導一項通過的 RFC |
| `WORLD_FOUNDER` | **世界孵化者** | 曙光琥珀 × 銀白 | 以 `The Seed` 建立並登記一座通過驗證的獨立外部 World-Pack |
| `SEED_BUILDER` | **種子鍛造師** | 蒼翠青銅 × 鈦灰 | 合併首份 PR（包含系統規格、模板、腳本、測試或翻譯） |

---

## 2. 專屬動態 SVG 通行證（Seed Nexus Passport Card）

每位登錄在 [`docs/builders.json`](./builders.json) 的建築師，皆由 [`scripts/generate_nexus_card.py`](../scripts/generate_nexus_card.py) 自動生成高解析度純向量 SVG 通行證卡片。

### 預覽範例（創始種子建築師）

<p align="center">
  <img src="./cards/waterdolphinkiller.svg" alt="Seed Nexus Passport Card" width="640" />
</p>

### 嵌入到你的 GitHub 個人主頁（Profile README）

```markdown
[![My Seed Nexus Passport](https://raw.githubusercontent.com/waterdolphinkiller/the-seed/main/docs/cards/YOUR_GITHUB_HANDLE.svg)](https://github.com/waterdolphinkiller/the-seed/blob/main/ARCHITECTS_OF_THE_SEED.md)
```

---

## 3. 為什麼這套回饋設計能長期激勵開發者？

- **永久不滅的作品集證明**：你的名字不只出現在 Git Log，更刻在 [`ARCHITECTS_OF_THE_SEED.md`](../ARCHITECTS_OF_THE_SEED.md) 與生態名錄中。
- **跨世界身份延續**：未來所有支援 `Seed Nexus` 協議的 3D/網頁世界包，都能直接讀取你的建築師階級，在遊戲世界內給予專屬稱號或紀念銘牌。
- **零摩擦全自動**：透過 GitHub Actions 驗證，卡片隨你的新 PR 與世界包持續原地升級。
