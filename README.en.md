# 🌱 The Seed — Open-Source Virtual World Engine & Cross-World Portability Protocol

> **"Release the seed into the open — so anyone, anywhere can grow their own sky and connect worlds without corporate gatekeepers."**

[繁體中文](./README.md) | **English** | [🇯🇵 日本語](./README.ja.md) | [🧠 Autonomous Kernel](./kernel/KERNEL_SPEC.md) | [🔀 Seed Nexus Protocol](./nexus/NEXUS_PROTOCOL.md) | [⚖️ Governance](./GOVERNANCE.md) | [🌍 Ecosystem](./ECOSYSTEM.md)

---

## 🌱 What is The Seed?

**The Seed** is a compact, self-contained, **100% trademark-free open-source virtual world core** (`MIT` for engine code / `CC BY-SA 4.0` for world templates).

It strictly decouples the **reusable virtual-world engine** from **community world packs**:
- Fork `the-seed` (or add `world-pack.yaml` to a new repo) to launch a 100-floor vertical tower, high-fantasy archipelago, ballistic frontier, or sci-fi orbital ring in minutes.
- Every Seed-compatible world speaks the same **5-Sense Physical Environment Bus**, **Action Combat Frame Schema**, and **The Seed Nexus Cross-World Character Conversion Protocol**.

## ⚙️ Core Architecture

- **🧠 Autonomous World Kernel (`kernel/`)**: 5-sense physical environment bus (`sensory-bus.schema.yaml`), anti-farm dynamic ecology, regional scarcity economy, and telegraphed action frame-data (`combat-physics.schema.yaml`).
- **🔀 The Seed Nexus (`nexus/` + `scripts/nexus_convert.py`)**: Lossless cross-world avatar migration — translates `0–1000` skill proficiencies cleanly across melee, fantasy, and ballistic rulesets while vaulting world-exclusive items & local currency to protect economies, signed with deterministic SHA-256 checksums.
- **🎮 Browser Web3D Runtime (`engine/web3d/`)**: Battle-tested Three.js ES modules — `glb-rig-loader.js` (Meshopt + GPU 9-bone procedural auto-skinning), `pbr-weathering.js` (zero-lag world-space anti-tiling & contact AO), and `optical-vfx.js` (polygon shatter & dynamic diamond cursor).
- **⚖️ Open Co-Creation Governance (`GOVERNANCE.md`)**: Fair-Relay 3:1 wave release, 4-tier lore edit policy, and transparent AI-human curation standards.

## 🚀 Quickstart (30 Seconds)

```bash
git clone https://github.com/waterdolphinkiller/the-seed.git
cd the-seed
python scripts/validate_world.py
python scripts/nexus_convert.py --demo
python scripts/nexus_convert.py --test
```

See [`ECOSYSTEM.md`](./ECOSYSTEM.md) for external community worlds built on **The Seed** (including World #001: [`waterdolphinkiller/sao-100-floors`](https://github.com/waterdolphinkiller/sao-100-floors)).
