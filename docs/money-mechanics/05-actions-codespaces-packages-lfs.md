---
slug: /money-mechanics/actions-codespaces-packages-lfs
title: Chapter 5 — Actions, Codespaces, Packages, LFS
sidebar_label: 5 · Actions / Codespaces / Packages / LFS
description: Per-product metering for the compute and bandwidth SKUs — included quotas, illustrative overage rates, and the one place each one tends to leak money.
---

# Chapter 5 — Actions, Codespaces, Packages, LFS

These four products share a simple shape:

<figure class="ghd">
  <svg viewBox="0 0 1080 220" class="ghd__svg" role="img" aria-label="Quota then budget flow for Actions, Codespaces, Packages, LFS">
    <defs>
      <marker id="ah-c5a" markerWidth="10" markerHeight="10" refX="9" refY="5" orient="auto"><path d="M0,0 L9,5 L0,10 z" class="ghd-arrow" /></marker>
      <marker id="ah-c5s" markerWidth="10" markerHeight="10" refX="9" refY="5" orient="auto"><path d="M0,0 L9,5 L0,10 z" class="ghd-arrow--success" /></marker>
      <marker id="ah-c5d" markerWidth="10" markerHeight="10" refX="9" refY="5" orient="auto"><path d="M0,0 L9,5 L0,10 z" class="ghd-arrow--danger" /></marker>
    </defs>

    <rect x="20"  y="80" width="140" height="70" rx="6" class="ghd-box ghd-box--attention" />
    <text x="90"  y="108" text-anchor="middle" class="ghd-text ghd-text--title">Usage event</text>
    <text x="90"  y="128" text-anchor="middle" class="ghd-text ghd-text--muted">job run / hour / GB</text>

    <rect x="190" y="80" width="180" height="70" rx="6" class="ghd-box" />
    <text x="280" y="108" text-anchor="middle" class="ghd-text ghd-text--title">Included quota?</text>
    <text x="280" y="128" text-anchor="middle" class="ghd-text ghd-text--muted">per plan</text>

    <rect x="400" y="20"  width="200" height="60" rx="6" class="ghd-box ghd-box--success" />
    <text x="500" y="46"  text-anchor="middle" class="ghd-text ghd-text--title ghd-text--success">Served from quota</text>
    <text x="500" y="64"  text-anchor="middle" class="ghd-text ghd-text--muted">no charge</text>

    <rect x="400" y="150" width="200" height="70" rx="6" class="ghd-box" />
    <text x="500" y="178" text-anchor="middle" class="ghd-text ghd-text--title">Product / SKU budget?</text>
    <text x="500" y="198" text-anchor="middle" class="ghd-text ghd-text--muted">at this scope</text>

    <rect x="640" y="100" width="200" height="60" rx="6" class="ghd-box ghd-box--attention" />
    <text x="740" y="126" text-anchor="middle" class="ghd-text ghd-text--title ghd-text--attention">Charged · alerts</text>
    <text x="740" y="144" text-anchor="middle" class="ghd-text ghd-text--muted">75 / 90 / 100 %</text>

    <rect x="640" y="170" width="200" height="50" rx="6" class="ghd-box ghd-box--danger" />
    <text x="740" y="193" text-anchor="middle" class="ghd-text ghd-text--title ghd-text--danger">Blocked at 100 %</text>
    <text x="740" y="209" text-anchor="middle" class="ghd-text ghd-text--muted">stop-usage mode</text>

    <rect x="880" y="170" width="180" height="50" rx="6" class="ghd-box ghd-box--neutral" />
    <text x="970" y="193" text-anchor="middle" class="ghd-text ghd-text--title">Enterprise limit</text>
    <text x="970" y="209" text-anchor="middle" class="ghd-text ghd-text--muted">applies</text>

    <path d="M 160 115 L 186 115" class="ghd-edge" marker-end="url(#ah-c5a)" />
    <path d="M 370 105 C 385 80 390 60 396 50" class="ghd-edge ghd-edge--success" marker-end="url(#ah-c5s)" />
    <path d="M 370 130 C 385 155 390 175 396 185" class="ghd-edge" marker-end="url(#ah-c5a)" />
    <path d="M 600 175 C 615 155 620 140 636 130" class="ghd-edge" marker-end="url(#ah-c5a)" />
    <path d="M 600 195 L 636 195" class="ghd-edge ghd-edge--danger" marker-end="url(#ah-c5d)" />
    <path d="M 600 200 C 700 220 800 220 876 200" class="ghd-edge ghd-edge--dashed" marker-end="url(#ah-c5a)" />

    <text x="380" y="66" class="ghd-text ghd-text--sm ghd-text--success">yes</text>
    <text x="380" y="178" class="ghd-text ghd-text--sm ghd-text--muted">no</text>
    <text x="608" y="148" class="ghd-text ghd-text--sm ghd-text--attention">monitor</text>
    <text x="608" y="188" class="ghd-text ghd-text--sm ghd-text--danger">stop usage</text>
    <text x="700" y="232" text-anchor="middle" class="ghd-text ghd-text--sm ghd-text--muted">no product budget</text>
  </svg>
  <figcaption class="ghd__cap">Included quota first; product or SKU budget governs overage. No shared pool, no model multipliers.</figcaption>
</figure>

No shared pool, no model multipliers — just *included quota → metered overage*, capped by whichever product or SKU budget you set.

:::caution Rates are illustrative
Real per-minute / per-GB pricing changes periodically. Always confirm in the [GitHub Pricing](https://github.com/pricing) page before quoting numbers to a customer.
:::

:::info Simulator catalog is a representative subset
The embedded simulator focuses on the most-budgeted SKUs (Actions Linux 2-core / 96-core / Windows 2-core / storage, Codespaces 4-core / storage, GHAS committers). The full SKU tables below are accurate for the real product — only the simulator's Quick action buttons are a curated subset.
:::

## GitHub Actions

**Unit:** runner-minute (per OS, per core count). **Storage** is a separate SKU billed per GB-month for artifacts, caches, and packages.

| SKU | Illustrative rate | Notes |
| --- | ---: | --- |
| `actions.linux-2core` | `$0.008 / min` | Default runner — cheapest |
| `actions.windows-2core` | `$0.016 / min` | 2× Linux |
| `actions.macos-3core` | `$0.08 / min` | 10× Linux — macOS runners are the most expensive |
| `actions.linux-96core` | `$0.384 / min` | Large runner — 48× Linux 2-core |
| `actions.storage` | `$0.25 / GB-month` | Artifacts, caches, log retention |

### Where Actions money tends to go

- **macOS in CI for iOS pipelines.** A 30-minute build twice per PR × 50 PRs/day = `3,000 min/day × $0.08 = $240/day` per runner type.
- **Large runners with idle setup overhead.** A 96-core runner that spends 70% of wall time installing dependencies is `$0.27 / min × 70%` of waste — much of it cacheable.
- **Long-retained artifacts.** Default is 90 days; production artifacts often only need 7.

### Optimization checklist

| Win | Effort |
| --- | --- |
| Cache `~/.npm`, `~/.cargo`, `~/.gradle/caches`, Docker layers | Low |
| Reduce artifact retention from 90 → 7 days | Low |
| Use `concurrency:` to cancel superseded runs | Low |
| Migrate cheap jobs from large runners to default Linux | Medium |
| Replace macOS jobs with cross-compilation where possible | High |

## Codespaces

**Units:** compute hours by machine size, storage GB-months for the persistent volume.

| SKU | Illustrative rate | Notes |
| --- | ---: | --- |
| `codespaces.4core` | `$0.18 / hour` | Default machine |
| `codespaces.8core` | `$0.36 / hour` | 2× |
| `codespaces.16core` | `$0.72 / hour` | 4× |
| `codespaces.32core` | `$1.44 / hour` | 8× |
| `codespaces.storage` | `$0.07 / GB-month` | Per active codespace + prebuilds |

### Where Codespaces money tends to go

- **Codespaces left running overnight.** Default auto-stop is 30 minutes idle, but anyone can change it — and `tmux` keeps shells "active". A 16-core machine running for `8h × 5 days = $28.80/week` if forgotten.
- **Prebuilds for repos with many branches.** Each branch's prebuild keeps a separate volume.
- **Multiple codespaces per user.** Default limit is 2 per user, but high contributors often raise this.

### Optimization checklist

| Win | Effort |
| --- | --- |
| Cap auto-stop at **15 minutes** org-wide | Low |
| Prune unused codespaces with a scheduled Actions workflow | Low |
| Right-size default machine to 4-core | Low — high friction |
| Limit prebuilds to `main` only on multi-branch repos | Medium |

## GitHub Packages

**Unit:** bytes egressed (downloads from outside the org). Inside-org downloads are free.

| SKU | Illustrative rate |
| --- | ---: |
| `packages.bandwidth` | `$0.50 / GB egress` |
| Storage | Included up to plan ceiling |

### Where Packages money tends to go

- **CI-from-outside-the-org pulls** for shared libraries published in this org and consumed by sister orgs (a frequent monorepo migration pattern).
- **Container images downloaded by ephemeral Actions runners** that haven't been migrated to GitHub Container Registry caching.

### Optimization

- Mirror frequently-pulled packages to a closer registry or to runner-local cache.
- Push consumers into the **same org** as the publisher where possible.

## Git LFS

**Units:** storage GB-month + bandwidth GB.

| SKU | Illustrative rate |
| --- | ---: |
| `lfs.storage` | `$0.07 / GB-month` |
| `lfs.bandwidth` | `$0.07 / GB egress` |

### Where LFS money tends to go

- **Game and ML repos** with multi-GB assets that all clones download by default.
- **`.git/lfs` history bloat** — large files never pruned even after being deleted from `HEAD`.

### Optimization

- **Partial clones** + **sparse checkouts** for downstream consumers.
- `git lfs prune` on retired branches.
- Move very-large historical assets to S3 / Azure Blob with a thin LFS pointer.

## Putting it together

If your enterprise's biggest line item is Copilot AI credits, **focus on Chapter 4 + 9** (budgets and alerts) — that's the elastic spend.

If your biggest line items are Actions and Codespaces — common for product orgs with heavy CI and remote dev workflows — focus on this chapter's optimization checklists *first*, then layer budgets per-org or per-cost-center as the safety net.

A simulator scenario for Actions/Codespaces specifically would help; for now use the **Octo Industries** scenario in Ch 7's simulator and click `Actions · 96-core × 10 min` to feel the spend velocity.

## Reading time

~14 minutes.

## Coming next

[Chapter 6 · GHAS active committers](/money-mechanics/ghas-active-committers) — the last UBB product, with a metering model unlike anything else and a unique enforcement mode designed for security teams.
