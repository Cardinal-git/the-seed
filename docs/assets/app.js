/**
 * The Seed — GitHub Pages Progressive Enhancement
 * All primary content, metrics, JSON-LD, RFCs, and commits are pre-rendered in static HTML
 * for Googlebot and AI search crawlers. This module adds:
 *   1. Real engine/web3d/dive-login.js Five-Sense Optical Entry overlay preview
 *   2. Real engine/web3d/optical-vfx.js click shatter burst (0% idle CPU/GPU)
 *   3. Interactive Seed Nexus cross-world avatar conversion preview (real protocol laws)
 *   4. Quickstart tabs + clipboard copy
 *   5. Non-blocking live refresh from telemetry.json
 */

const BASE_PREFIX = document.documentElement.dataset.basePrefix || './';
const PAGE_LANG = document.documentElement.dataset.lang || 'zh';

async function importFirstAvailable(candidates) {
  for (const url of candidates) {
    try {
      return await import(url);
    } catch {
      // Try next relative path (published _site vs local docs/ checkout)
    }
  }
  return null;
}

// Resolve Web3D modules relative to app.js (docs/assets/app.js -> ../engine/web3d/ on Pages, ../../engine/web3d/ locally)
const WEB3D_CANDIDATES = (file) => [
  new URL(`../engine/web3d/${file}`, import.meta.url).href,
  new URL(`../../engine/web3d/${file}`, import.meta.url).href
];

// 1. Progressive Web3D Optical VFX (polygon shatter click burst)
(async () => {
  const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  const touch = window.matchMedia?.('(pointer: coarse)').matches;
  if (reduced || touch) return;
  const mod = await importFirstAvailable(WEB3D_CANDIDATES('optical-vfx.js'));
  if (mod?.initOpticalVfx) mod.initOpticalVfx();
})();

// 2. Real Full-Dive Login & Five-Sense Calibration Overlay (dive-login.js)
document.querySelectorAll('[data-launch-dive]').forEach((btn) => {
  btn.addEventListener('click', async () => {
    const label = btn.textContent;
    btn.disabled = true;
    const mod = await importFirstAvailable(WEB3D_CANDIDATES('dive-login.js'));
    btn.disabled = false;
    btn.textContent = label;
    if (!mod?.launchSeedDiveLogin) {
      window.open('https://github.com/waterdolphinkiller/the-seed/blob/main/engine/web3d/dive-login.js', '_blank', 'noopener');
      return;
    }
    const worldTitles = {
      zh: 'The Seed Core',
      en: 'The Seed Core',
      ja: 'The Seed Core'
    };
    mod.launchSeedDiveLogin({
      zoneCode: 'NEXUS HUB // 1 UNIT = 1M',
      worldTitle: worldTitles[PAGE_LANG] || 'The Seed Core',
      allowCustomId: true
    });
  });
});

// 3. Quickstart Tabs & Copy
document.querySelectorAll('[data-tabs]').forEach((group) => {
  const buttons = group.querySelectorAll('[role="tab"]');
  const panels = group.querySelectorAll('[role="tabpanel"]');
  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('aria-controls');
      buttons.forEach((b) => b.setAttribute('aria-selected', String(b === btn)));
      panels.forEach((p) => { p.hidden = p.id !== target; });
    });
  });
});

document.querySelectorAll('[data-copy-target]').forEach((btn) => {
  btn.addEventListener('click', async () => {
    const target = document.getElementById(btn.dataset.copyTarget);
    if (!target) return;
    const orig = btn.textContent;
    try {
      await navigator.clipboard.writeText(target.textContent.trim());
      btn.textContent = btn.dataset.copiedLabel || 'COPIED';
      setTimeout(() => { btn.textContent = orig; }, 1600);
    } catch {
      btn.textContent = 'ERR';
      setTimeout(() => { btn.textContent = orig; }, 1200);
    }
  });
});

// 4. Interactive Seed Nexus Converter Preview (real rules from NEXUS_PROTOCOL.md & social_crafting_v1.yaml)
const NEXUS_PROFILES = {
  winged_fantasy: {
    world_id: 'sky-continent-demo',
    ruleset: 'hybrid_fantasy',
    magic_system: 'arcane_enabled',
    currency_action: 'vaulted_in_origin (origin_vault_ref)',
    skills: [
      ['one_handed_sword', 'melee_blade', 820, 1.0],
      ['parry_deflection', 'parry_deflection', 640, 1.0],
      ['blacksmithing', 'runic_forging', 500, 1.0],
      ['tracking_scouting', 'recon_navigation', 420, 1.0]
    ]
  },
  ballistic_frontier: {
    world_id: 'orbital-frontier-demo',
    ruleset: 'ballistic_scifi',
    magic_system: 'none',
    currency_action: 'vaulted_in_origin (origin_vault_ref)',
    skills: [
      ['one_handed_sword', 'energy_blade', 820, 0.85],
      ['parry_deflection', 'reflex_evasion', 640, 0.90],
      ['blacksmithing', 'gear_engineering', 500, 0.85],
      ['tracking_scouting', 'recon_navigation', 420, 1.0]
    ]
  },
  social_crafting_v1: {
    world_id: 'townplace-archipelago',
    ruleset: 'social_crafting_v1',
    magic_system: 'none',
    currency_action: 'settlement_tokens (receiving_world_rate)',
    skills: [
      ['one_handed_sword', 'reputation_tier_only', 820, 0.85],
      ['parry_deflection', 'proficiency_scaled', 640, 0.85],
      ['blacksmithing', 'crafting_mastery', 500, 0.85],
      ['tracking_scouting', 'exploration_survey', 420, 0.85]
    ]
  }
};

async function sha256Hex(str) {
  if (!crypto?.subtle) return 'preview-unavailable-offline';
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(str));
  return Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, '0')).join('');
}

const simSelect = document.getElementById('nexus-target-select');
const simRows = document.getElementById('nexus-skill-rows');
const simJson = document.getElementById('nexus-packet-json');

async function renderNexusSim() {
  if (!simSelect || !simRows || !simJson) return;
  const profile = NEXUS_PROFILES[simSelect.value] || NEXUS_PROFILES.ballistic_frontier;
  const translated = profile.skills.map(([src, dst, raw, ratio]) => ({
    from: src,
    to: dst,
    proficiency: Math.min(1000, Math.round(raw * ratio)),
    ratio
  }));

  simRows.innerHTML = translated
    .map((s) => `<div class="sim-row"><code>${s.from} → ${s.to}</code><strong>${s.proficiency} (${Math.round(s.ratio * 100)}%)</strong></div>`)
    .join('');

  const payload = {
    schema: 'the-seed/character-conversion/v1',
    source_world: 'vertical-tower-zero-magic',
    destination_world: profile.world_id,
    ruleset: profile.ruleset,
    magic_system: profile.magic_system,
    avatar_id: 'architect-demo-01',
    local_currency: profile.currency_action,
    world_exclusive_items: 'stripped_and_vaulted',
    proficiencies: translated.reduce((acc, s) => { acc[s.to] = s.proficiency; return acc; }, {})
  };
  const digest = await sha256Hex(JSON.stringify(payload));
  simJson.textContent = JSON.stringify({ ...payload, integrity_hash: `sha256:${digest.slice(0, 24)}…` }, null, 2);
}

if (simSelect) {
  simSelect.addEventListener('change', renderNexusSim);
  renderNexusSim();
}

// 5. Progressive telemetry refresh (never blocks rendering)
(async () => {
  try {
    const res = await fetch(`${BASE_PREFIX}data/telemetry.json`, { cache: 'no-store' });
    if (!res.ok) return;
    const data = await res.json();
    if (!data?.repo) return;
    document.querySelectorAll('[data-metric="stars"]').forEach((el) => { el.textContent = String(data.repo.stars); });
    document.querySelectorAll('[data-metric="forks"]').forEach((el) => { el.textContent = String(data.repo.forks); });
    document.querySelectorAll('[data-metric="open_prs"]').forEach((el) => { el.textContent = String(data.open_prs.length); });
    document.querySelectorAll('[data-metric="head_sha"]').forEach((el) => { el.textContent = data.repo.head_sha; });
  } catch {
    // Keep pre-rendered static HTML values
  }
})();
