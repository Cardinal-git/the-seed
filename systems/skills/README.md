# 熟練度與技能系統規範（`systems/skills/`）

`The Seed` 採用**無職業限制（Classless Proficiency）**設計：角色沒有「戰士 / 法師 / 盜賊」硬性綁定，而是靠實際揮舞武器、鍛造、潛行或採集來提升對應熟練度（`0 ～ 1000`），自由拼裝屬於自己的戰術流派。

---

## 1. 武器與戰鬥技能大類（Weapon & Combat Categories）

| 類別代碼 | 名稱 | 主屬性 | 物理傷害型 | 戰術特色 |
| :--- | :--- | :--- | :--- | :--- |
| `one_handed_sword` | 單手直劍 | STR / AGI | Slash | 最均衡的攻守節奏，適合單挑與彈反 |
| `rapier` | 細劍 | AGI | Thrust | 極致突刺速度與超高段數連擊，擅長弱點精準貫穿 |
| `curved_blade` | 單手曲刀 / 太刀 | AGI / STR | Slash | 拔刀瞬間爆發與高速斬擊，防禦偏弱 |
| `two_handed_greatblade` | 雙手巨劍 | STR | Slash / Blunt | 大範圍重擊與高破防值，起手與收招硬直最長 |
| `polearm_spear` | 長槍 / 戟 | STR / AGI | Thrust / Slash | 遠距壓制與防突進，小隊陣型核心 |
| `mace_hammer` | 單手鎚 / 戰斧 | STR / VIT | Blunt | 對重甲與石質敵人特攻，具備高額失衡值 |
| `dagger_stealth` | 短劍與投擲 | AGI | Thrust / Slash | 潛行背刺、異常狀態施加與高機動拉扯 |
| `shield_arts` | 盾術 | VIT / STR | Blunt | 團隊防線、嘲諷吸仇恨與盾擊打斷 |
| `ranged_ballistic` | 弓箭 / 遠程投射 | AGI | Thrust | 需考量風阻、拋物線與視線預測線 |

> 各 World-Pack 可透過 `templates/skill.yaml` 自由擴充自創武器或超常技能（如飛行術、光劍、異能等），並於 `nexus_mapping` 欄位宣告跨世界熟練度轉換權重。

---

## 2. 生活與支援技能（Life & Support Skills）

冒險不只發生在戰場，世界內核同樣給予非戰鬥玩家完整成長路徑：

- **鍛造與鑄造（Blacksmithing）**：使用礦石打造高數值裝備，熟練度越高越容易出現「大師銘刻（Masterwork）」額外強化次數。
- **裁縫與防具修補（Tailoring）**：製作輕甲、抗寒/抗熱披風與背包擴容。
- **料理與藥劑（Cooking & Alchemy）**：提供長效增益餐點與即時解毒/止血藥劑。
- **索敵與潛行（Detection & Hiding）**：提前透視隱匿敵人、偵測地城陷阱與開鎖。
- **測繪與鑑定（Cartography & Appraisal）**：繪製可交易地圖拓本、鑑定未知遺物真實屬性。

---

## 3. 連擊技能資料契約（Skill YAML Schema）

所有技能檔案需遵循 [`templates/skill.yaml`](../../templates/skill.yaml)，核心欄位包含：
- `id`、`category`、`required_proficiency`（`0 ～ 1000`）
- `hit_count`（`1 ～ 27` 段）、`damage_multiplier`、`trail_color`（光軌色票）
- `frame_data`（`pre_motion_ms`、`active_ms`、`post_motion_ms`）
- `nexus_category`（供 Seed Nexus 跨世界保留相近熟練度）
