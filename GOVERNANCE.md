# ⚖️ Open Co-Creation Governance Charter (`GOVERNANCE.md`)

Large-scale open-source virtual worlds succeed or fail on **community governance**, not code alone. **The Seed** ships with a battle-tested governance framework designed for 100+ parallel builders:

---

## 1. Fair-Relay Co-Creation Rules (Preventing Monopoly, Rewarding Craft)
- **Concurrent Claim Cap**: Each builder claims up to **3 unfinished zones/floors** concurrently so new contributors always have iconic zones to adopt.
- **Original Keeper Deepening Priority**: Upgrading a zone you already own (adding bilingual docs, 3D demos, original audio, spatial maps, or v0.2 → v1.0 polish) **never counts against your claim cap** and is fast-tracked once CI passes.
- **3:1 Fair-Relay Wave Queue**: When a prolific contributor submits additional verified new zones beyond the cap, PRs are **never rejected** — they wait in a verified open queue, and **1 queued zone unlocks automatically for every 3 merged PRs from other builders**.
- **Community Milestone Zones**: Flagship finale zones (e.g., Floor 100 / World Core) are reserved for multi-author RFC co-creation rather than solo ownership.

## 2. Four-Tier Lore & Spec Edit Policy
| Tier | Scope | Approval Rule |
| :---: | :--- | :--- |
| **Tier 1** | Typos, formatting, broken links, translations | Maintainer merges directly + notifies `@author` |
| **Tier 2** | Compatible expansions (side quests, NPCs, deeper specs) | `@zone_keeper` reviews; 7-day non-blocking fallback if respectful & compatible |
| **Tier 3** | Core rewrites of another author's zone | Original author holds default veto unless charter violated, 30-day inactivity RFC, or parallel `rumors/` canon |
| **Tier 4** | Core engine/charter architecture changes | Public `rfcs/` proposal with 72h community consensus |

## 3. Transparent AI Collaboration & Licensing
- **AI Disclosure**: Contributors may use AI for drafting, translation, coding, or 3D/audio tooling, **provided they honestly disclose AI usage and perform human curation review** before merge.
- **Clean Copyright Red Line**: Zero ripped commercial game assets, zero copyrighted screenshots/OSTs, zero paywalls. All engine code is **MIT**, all world templates are **CC BY-SA 4.0**, and third-party PBR/HDRI textures must be **CC0 / Public Domain**.
