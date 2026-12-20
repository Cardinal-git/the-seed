# The Seed — オープンソース仮想世界コアエンジン

> 汎用コアエンジン仕様・11パッケージ構成の Python SDK（`theseed`）・MCP/Docker サーバー・Web3D PBR ランタイム・Seed Nexus クロスワールド変換プロトコルを、独立したコミュニティ World-Pack から分離した商標クリーンなオープンソース仮想世界基盤。

- **サイト**: https://waterdolphinkiller.github.io/the-seed/ja/
- **リポジトリ**: https://github.com/waterdolphinkiller/the-seed
- **ライセンス**: MIT（コード・SDK・サーバー・スキーマ・テスト）。`templates/`・`kernel/*.md`・`nexus/*.md` は CC BY-SA 4.0 でも利用可能
- **スナップショット**: `95209e8` (2026-12-20) · 1 stars · SDK 11 パッケージ · 認定ワールド 2 件

## 主要テクノロジー
1. **11パッケージ Python SDK（`theseed`）**: Python 3.11+、標準ライブラリ＋PyYAML のみ、`O_NOFOLLOW` / Windows ハンドル固定の安全な I/O、重複キー拒否 JSON デコーダ、`INVARIANTS.md` で全不変量をテスト保証。
2. **MCP & Docker サーバー**: オフライン JSON-RPC 2.0 stdio `seed-mcp`、`validate_zone_files` サンドボックス検証、HTTP 対応 Docker イメージ `seed-server`。
3. **Web3D PBR ランタイム**: Meshopt `.glb` GPU 9ボーン自動スキニング、ワールド空間 PBR 風化シェーダー、アイドル負荷0%の光学破片エフェクト、依存ゼロの五感ダイブログイン（`dive-login.js`）。
4. **五感物理バス＆予兆戦闘**: 視覚・聴覚・温冷触覚・嗅覚・味覚の `sensory-bus.schema.yaml` と `180–450 ms` 予兆アクション戦闘フレーム。
5. **Seed Nexus Protocol v1.0**: 熟練度（0–1000）マッピング、通貨・固有装備の隔離保管、SHA-256 `integrity_hash` による往復整合性。

## 公開中の RFC
- [PR #10: RFC-0004｜玩家 API（seed-server /play）](https://github.com/waterdolphinkiller/the-seed/pull/10)
- [PR #9: RFC-0003｜多人共用世界](https://github.com/waterdolphinkiller/the-seed/pull/9)
- [PR #8: RFC-0002｜跨區存檔與共用旗標](https://github.com/waterdolphinkiller/the-seed/pull/8)
- [PR #6: RFC-0001｜角色骨架與動畫格式（Humanoid / VRMA）](https://github.com/waterdolphinkiller/the-seed/pull/6)

## 最新コミット
- `95209e8` (2026-12-20) style(pages): refine typography, seamless chamfer frames, button physics & motion consistency
- `a3bd005` (2026-12-20) chore(pages): auto-sync live telemetry, RFCs, llms.txt & sitemap [skip ci]
- `bc78d4a` (2026-12-20) fix(pages): resolve Web3D ES module paths via import.meta.url to avoid 404 fallback
- `e48501c` (2026-12-20) chore(pages): auto-sync live telemetry, RFCs, llms.txt & sitemap [skip ci]
- `1e3778e` (2026-12-20) feat(pages): launch trilingual GitHub Pages, 2026 SEO/GEO/AEO & live telemetry bot
