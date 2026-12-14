# 🔀 The Seed Nexus — Cross-World Character Conversion Protocol v1.0

> **"If the seed is planted in the open, every world born from it can speak the same language — and players can walk freely between skies."**

One of the defining architectural principles of **The Seed** is that worlds created by independent communities are **never walled gardens**. Any two World-Packs implementing `the-seed/world-pack/v1` can connect through **The Seed Nexus**, enabling players to migrate their avatar identity and earned mastery across completely different genres (e.g., from a zero-magic floating steel tower to a winged high-fantasy continent, a ballistic wasteland, or a sci-fi orbital ring) **without breaking game balance or local economies**.

---

## ⚙️ The Five Canon Conversion Laws

1. **Identity & Appearance Continuity**
   - `avatar_id`, `display_name`, physical proportions (`height_m`), visual seed, and earned **Honor Titles / Builder Badges** transfer intact across every Seed world.
2. **Skill Proficiency Translation (Not Raw Stat Inflation)**
   - Earned muscle-memory proficiencies (`0–1000` scale) map cleanly across compatible skill domains using the destination world's conversion matrix:
     - `one_handed_sword` ↔ `melee_blade` (100% direct) or `energy_blade` (85% in sci-fi/ballistic worlds)
     - `parry_deflection` ↔ `reflex_evasion` (90% in non-melee worlds)
     - `blacksmithing` ↔ `gear_engineering` (85% across tech eras)
     - `tracking_scouting` ↔ `recon_navigation` (100% universal)
3. **Strict Stripping of World-Exclusive Items & Currency**
   - To prevent hyperinflation and powercreep, **local currency (`Col`, `Gold`, `Credits`) and world-exclusive legendary artifacts DO NOT transfer** — they are safely vaulted in the origin world's archive (`origin_vault_ref`) and restored whenever the player returns home.
   - Upon arrival in a new world, the player receives that world's standard **Starter Arrival Kit** matched to their converted skill bracket.
4. **Magic & Physics Ruleset Compliance**
   - Moving from a magic-enabled world into a `magic_system: none` physical blade-craft world **automatically suspends arcane skills** (vaulted safely, never deleted).
   - Moving from a `magic_system: none` world into a magic-enabled world preserves full melee mastery while unlocking arcane slots at `proficiency: 0`.
5. **Reversible Round-Trip Integrity**
   - Every exported character packet conforms to [`character-conversion.schema.json`](./character-conversion.schema.json) and carries a deterministic SHA-256 `integrity_hash`, ensuring lossless return trips.

---

## 💻 Try the Working Converter CLI (`scripts/nexus_convert.py`)

```bash
python scripts/nexus_convert.py --demo
```

This converts a sample Tier-A swordsman avatar from a **Zero-Magic Vertical Tower** into both a **Winged Fantasy Realm** and a **Ballistic Frontier World**, printing the normalized skill table, vaulted items, and SHA-256 verification packet!
