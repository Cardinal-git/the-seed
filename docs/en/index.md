# The Seed — Open-Source Virtual World Kernel

> A free, trademark-free open-source virtual world kernel separating reusable core engine specs, a 11-package Python SDK (`theseed`), MCP/Docker tooling, Web3D PBR runtime, and Seed Nexus cross-world conversion from independent community World-Packs.

- **Website**: https://waterdolphinkiller.github.io/the-seed/en/
- **Repository**: https://github.com/waterdolphinkiller/the-seed
- **License**: MIT (code, SDK, server, schemas, scripts, tests); CC BY-SA 4.0 additionally available for `templates/`, `kernel/*.md`, `nexus/*.md`
- **Snapshot**: `95209e8` (2026-12-20) · 1 stars · 11 SDK packages · 2 ecosystem worlds

## Core Technologies
1. **11-Package Python SDK (`theseed`)**: Python 3.11+, stdlib + PyYAML only, descriptor-pinned anti-symlink I/O (`O_NOFOLLOW` / Windows handle pinning), strict anti-duplicate-key JSON decoder, enforced invariants (`sdk/python/INVARIANTS.md`).
2. **MCP & Docker Server**: Offline `seed-mcp` JSON-RPC 2.0 stdio server with sandboxed `validate_zone_files`, plus `seed-server` MCP over HTTP Docker image (`server/run_linux.sh`, `run_mac.sh`, `run_windows.ps1`).
3. **Web3D PBR Runtime**: Meshopt `.glb` loader with real-time GPU 9-bone procedural auto-skinning, world-space anti-tiling weathering + contact AO shaders, 0%-idle-CPU optical shatter VFX, and zero-dependency Five-Sense Full-Dive login overlay (`engine/web3d/dive-login.js`).
4. **Five-Sense Physics Bus & Combat**: `sensory-bus.schema.yaml` (sight, hearing, touch/thermoception, smell, taste), `180–450 ms` telegraphed action combat frames, Just Parry, Switch relay.
5. **Seed Nexus Protocol v1.0**: Cross-world avatar conversion with `0–1000` proficiency scaling, currency/artifact vaulting, and SHA-256 `integrity_hash` verification.
6. **IP Firewall & Multi-OS CI**: Automated trademark scan across 9 core directories + Linux/macOS/Windows CI matrix.

## Open RFCs
- [PR #10: RFC-0004｜玩家 API（seed-server /play）](https://github.com/waterdolphinkiller/the-seed/pull/10)
- [PR #9: RFC-0003｜多人共用世界](https://github.com/waterdolphinkiller/the-seed/pull/9)
- [PR #8: RFC-0002｜跨區存檔與共用旗標](https://github.com/waterdolphinkiller/the-seed/pull/8)
- [PR #6: RFC-0001｜角色骨架與動畫格式（Humanoid / VRMA）](https://github.com/waterdolphinkiller/the-seed/pull/6)

## Recent Commits
- `95209e8` (2026-12-20) style(pages): refine typography, seamless chamfer frames, button physics & motion consistency
- `a3bd005` (2026-12-20) chore(pages): auto-sync live telemetry, RFCs, llms.txt & sitemap [skip ci]
- `bc78d4a` (2026-12-20) fix(pages): resolve Web3D ES module paths via import.meta.url to avoid 404 fallback
- `e48501c` (2026-12-20) chore(pages): auto-sync live telemetry, RFCs, llms.txt & sitemap [skip ci]
- `1e3778e` (2026-12-20) feat(pages): launch trilingual GitHub Pages, 2026 SEO/GEO/AEO & live telemetry bot
