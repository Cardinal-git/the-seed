# 動作戰鬥系統規範（`systems/combat/`）

本模組定義 `The Seed` 的**零鎖定、預判型動作戰鬥（Telegraphed Action Combat）**核心邏輯，嚴格對接 [`kernel/combat-physics.schema.yaml`](../../kernel/combat-physics.schema.yaml) 與 [`systems/CORE_MECHANICS_SPEC.md`](../CORE_MECHANICS_SPEC.md)。

---

## 1. 戰鬥五大支柱

1. **空間精準碰撞（Hitbox / Hurtbox）**：攻擊判定以武器幾何軌跡掃描（Swept Volume）為準，而非「站著互敲數值百分比」。側移、低姿、跳躍皆可真實閃過對應高度的斬擊。
2. **四段式招式生命週期**：`Pre-Motion（起手預兆）→ Active（系統輔助加速與光軌判定）→ Hit-Stop（45～75ms 頓幀）→ Post-Motion Delay（收招硬直）`。
3. **精準彈反（Just Parry）**：於命中前 `160 ms` 舉武器迎擊，抵銷 `100%` 傷害、爆出金屬火花並使敵人進入 `1.4 s` 失衡（`Stagger`）。
4. **戰術輪換（Switch / Relay）**：隊友在主力硬直或敵人失衡的 `1.2 s` 窗口內突進接手，瞬間轉移仇恨並獲得加速與共鳴增傷。
5. **部位與屬性弱點**：大型敵人可拆分為頭部、四肢、護甲與核心；武器依「斬擊（Slash）/ 突刺（Thrust）/ 打擊（Blunt）」三類物理傷害對不同裝甲產生 `0.75x ～ 1.35x` 補正。

---

## 2. 狀態異常矩陣（Status Effects）

| 狀態 | 觸發來源 | 持續時間 | 效果 | 解除方式 |
| :--- | :--- | :--- | :--- | :--- |
| `Stagger`（失衡） | 彈反成功、破盾、重擊累積 | `1.4 s` | 行動中斷、承受傷害 `1.5x` | 時間自然結束 |
| `Bleed`（流血） | 銳利斬擊暴擊、特定陷阱 | `8.0 s` | 每秒扣除 `1.5% MaxHP` | 止血藥水 / 淨化技 |
| `Paralysis`（麻痺） | 毒針、雷電網、魔物毒腺 | `6.0 s` | 無法移動與舉武，僅能緩慢轉動視角 | 解麻藥劑 / 隊友支援 |
| `Burn`（灼燒） | 熔岩區域、火焰吐息 | `6.0 s` | 持續傷害 + 防禦力 `-15%` | 水源翻滾 / 冷卻藥劑 |
| `Guard Break`（破防） | 格擋耐力歸零 | `1.1 s` | 雙臂大開、無法閃避與格擋 | 時間自然結束 |

---

## 3. 世界包覆寫權限（World-Pack Overrides）

不同題材的世界包可在不破壞核心框架下，於 `world-pack.yaml` 切換戰鬥模式：
- `melee_assisted`（預設）：近戰武器軌跡輔助與多段連擊光軌。
- `ballistic_hybrid`：啟用槍械彈道預測線（Bullet Prediction Line）、拋物線下墜與掩體穿甲運算（適用於科幻射擊世界）。
- `aerial_magic`：啟用三維浮空耐力槽與吟唱詠唱打斷判定（適用於奇幻飛行世界）。
