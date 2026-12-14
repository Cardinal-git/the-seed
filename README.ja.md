# 🌱 The Seed — オープンソース仮想世界コアエンジン＆クロスワールド移行プロトコル

> **「この種子をネットの海へ解き放とう——誰もが自分の手で新しい空と世界を育て、世界同士を自由に繋げるように。」**

[繁體中文](./README.md) | [English](./README.en.md) | **🇯🇵 日本語** | [🧠 自律ワールドカーネル](./kernel/KERNEL_SPEC.md) | [🔀 Seed Nexus 移行プロトコル](./nexus/NEXUS_PROTOCOL.md) | [⚖️ 共創ガバナンス](./GOVERNANCE.md) | [🌍 エコシステム](./ECOSYSTEM.md)

---

## 🌱 The Seed とは？

**The Seed** は、特定の企業や商業 IP に一切縛られない、**超軽量・完全独立型のオープンソース仮想世界コアパッケージ**（エンジンコード **MIT** ／テンプレート **CC BY-SA 4.0**）です。

**「純粋な基盤エンジン」と「コミュニティが創る個別の世界パック」を完全に分離**することで、法的に 100% クリーンな基盤の上で、世界中のクリエイターが自由に自分の仮想世界を立ち上げ、さらに世界間でキャラクターを行き来させられる未来を実現します。

## ⚙️ 5つのコア機能

1. **🧠 自律ワールドカーネル（[`kernel/`](./kernel/KERNEL_SPEC.md)）**：気温・風速・香り・床材触感・音響を記述する **五感物理バス（`sensory-bus.schema.yaml`）**、動的生態バランス、地域経済、前隙・硬直・パリィを定義するアクション戦闘スキーマ。
2. **🔀 クロスワールド移行プロトコル・The Seed Nexus（[`nexus/`](./nexus/NEXUS_PROTOCOL.md)）**：世界を超えてアバター ID と `0–1000` スキル熟練度を安全にコンバート（近接剣技 ↔ ファンタジー ↔ 銃撃フロンティア）。固有装備と通貨は出身世界の保管庫へ自動退避し、SHA-256 で改ざんを防止します。
3. **🎮 ブラウザ Web3D ランタイム（[`engine/web3d/`](./engine/web3d/)）**：Meshopt＋GPU 9 ボーン自動スキニング（`glb-rig-loader.js`）、ワールド座標ウェザリング＆接地 AO シェーダー（`pbr-weathering.js`）、ポリゴン飛散＆光学カーソル VFX（`optical-vfx.js`）。
4. **📦 5分で世界を立ち上げるスターターテンプレート（[`templates/`](./templates/)）**：`world-pack.yaml`、`environment.yaml`、知識境界付き AI NPC ペルソナカード。
5. **⚖️ 百人規模の共創ガバナンス（[`GOVERNANCE.md`](./GOVERNANCE.md)）**：公平リレー 3:1 波動ルール、4 段階編集ポリシー、AI 協業・人間監修の透明な基準。

## 🚀 30秒で試す

```bash
git clone https://github.com/waterdolphinkiller/the-seed.git
cd the-seed
python scripts/validate_world.py
python scripts/nexus_convert.py --demo
python scripts/nexus_convert.py --test
```

**The Seed** を基盤に稼働している外部コミュニティ世界の一覧は [`ECOSYSTEM.md`](./ECOSYSTEM.md) をご覧ください（World #001：[`waterdolphinkiller/sao-100-floors`](https://github.com/waterdolphinkiller/sao-100-floors)）。
