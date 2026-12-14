---
quest_id: "q-001-belltower-echo"
title: "鐘樓的失落共鳴"
type: "side_story" # main_story | side_story | dynamic_ecology | hidden_chain
zone_id: "zone-001"
recommended_level: 5
repeatable: false
---

# 委託：鐘樓的失落共鳴

## 1. 觸發條件與發佈者

- **發佈 NPC**：老鐘錶匠馬可（Tier 3 `QUEST_GIVER`）
- **觸發時機**：玩家抵達起始廣場並於黃昏時段與鐘樓互動。

## 2. 故事核心與情感衝突

說明這個任務不只是「打 10 隻怪」，而是如何揭示本區歷史、人物秘密或世界觀暗線。

## 3. 任務階段（Multi-Stage Progression）

1. **調查線索**：在廢棄水車坊尋獲斷裂的青銅音叉（無標記提示，需觀察環境線索）。
2. **抉擇分歧（Player Choice）**：
   - **路線 A（修復共鳴）**：深入遺跡核心找回調音水晶，觸發精英守衛戰。
   - **路線 B（揭露真相）**：將破損銘文交給情報販鑑定，解鎖隱藏後續支線。
3. **結局回饋**：區域環境產生可見變化（例如黃昏鐘聲重新響起，廣場 NPC 對話更新）。

## 4. 報酬與世界狀態影響

- **經驗與貨幣**：依 `systems/progression-curve.yaml` 對應層級結算
- **專屬道具**：`青銅共鳴護符`（`UNCOMMON`）
- **世界編年史旗標**：`world_flag.zone001_bell_restored = true`
