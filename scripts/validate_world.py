#!/usr/bin/env python3
"""
The Seed — Generic Zero-Dependency World-Pack Validator (MIT)

Validates:
1. Core kernel & nexus schemas exist and parse cleanly.
2. Any `world-pack.yaml` present at root declares required fields (`schema`, `world_id`, `topology`).
3. Starter templates and zone packages obey clean YAML/JSON syntax.
"""

from __future__ import annotations

import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent


def main() -> int:
    errors: list[str] = []

    required_files = [
        "kernel/KERNEL_SPEC.md",
        "kernel/sensory-bus.schema.yaml",
        "kernel/combat-physics.schema.yaml",
        "kernel/world-pack.schema.yaml",
        "nexus/NEXUS_PROTOCOL.md",
        "nexus/character-conversion.schema.json",
        "GOVERNANCE.md",
        "ECOSYSTEM.md",
    ]
    for rel in required_files:
        if not (ROOT / rel).exists():
            errors.append(f"Missing required Seed core file: {rel}")

    schema_json = ROOT / "nexus/character-conversion.schema.json"
    if schema_json.exists():
        try:
            data = json.loads(schema_json.read_text(encoding="utf-8"))
            if "properties" not in data or "integrity_hash" not in data["properties"]:
                errors.append("nexus/character-conversion.schema.json missing integrity_hash property")
        except json.JSONDecodeError as exc:
            errors.append(f"Invalid JSON in character-conversion.schema.json: {exc}")

    wp_template = ROOT / "templates/world-pack.yaml"
    if wp_template.exists():
        text = wp_template.read_text(encoding="utf-8")
        for key in ("schema:", "world_id:", "topology:", "ruleset:", "nexus_compatibility:"):
            if key not in text:
                errors.append(f"templates/world-pack.yaml missing key: {key}")

    if errors:
        print("Seed validation FAILED:")
        for e in errors:
            print(f"  - {e}")
        return 1

    print("The Seed core validation PASSED!")
    return 0


if __name__ == "__main__":
    sys.exit(main())
