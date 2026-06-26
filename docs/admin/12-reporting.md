---
slug: /admin/reporting
title: Chapter 12 — Reporting & exports
sidebar_label: 12 · Reporting & exports
description: The Usage page tour, CSV exports, and the REST / GraphQL endpoints for pulling usage into your own dashboards.
---

# Chapter 12 — Reporting & exports

You have three ways to look at usage data: the **Usage page** in GitHub's UI, **CSV exports** from that page, and the **REST / GraphQL APIs** for programmatic access. Pick the one that matches how often you need the answer.

## The Usage page tour

Navigate to **Settings → Billing → Usage** at the entity level you care about. The same page layout appears at three scopes:

| Scope | URL pattern | Who sees it |
| --- | --- | --- |
| Enterprise | `github.com/enterprises/<ent>/billing/usage` | Enterprise owners + billing managers |
| Organization | `github.com/organizations/<org>/billing/usage` | Org owners + billing managers |
| Personal | `github.com/settings/billing/usage` | Each user — their own consumption only |

At every scope you get the same three blocks:

<figure class="ghd">
  <svg viewBox="0 0 1020 200" class="ghd__svg" role="img" aria-label="Three blocks of the Usage page: headline metrics, by product, by cost center or org or user">
    <defs>
      <marker id="ah-c12a" markerWidth="10" markerHeight="10" refX="9" refY="5" orient="auto"><path d="M0,0 L9,5 L0,10 z" class="ghd-arrow" /></marker>
    </defs>

    <rect x="20"  y="40"  width="300" height="120" rx="8" class="ghd-box ghd-box--accent" />
    <text x="170" y="70"  text-anchor="middle" class="ghd-text ghd-text--title ghd-text--accent">Headline metrics</text>
    <text x="170" y="96"  text-anchor="middle" class="ghd-text ghd-text--muted">included vs billed</text>
    <text x="170" y="116" text-anchor="middle" class="ghd-text ghd-text--muted">total $ this period</text>
    <text x="170" y="136" text-anchor="middle" class="ghd-text ghd-text--muted">vs last-period delta</text>

    <rect x="360" y="40"  width="300" height="120" rx="8" class="ghd-box ghd-box--success" />
    <text x="510" y="70"  text-anchor="middle" class="ghd-text ghd-text--title ghd-text--success">By product</text>
    <text x="510" y="96"  text-anchor="middle" class="ghd-text ghd-text--muted">per-SKU table</text>
    <text x="510" y="116" text-anchor="middle" class="ghd-text ghd-text--muted">sparkline per row</text>
    <text x="510" y="136" text-anchor="middle" class="ghd-text ghd-text--muted">filter by date range</text>

    <rect x="700" y="40"  width="300" height="120" rx="8" class="ghd-box ghd-box--attention" />
    <text x="850" y="70"  text-anchor="middle" class="ghd-text ghd-text--title ghd-text--attention">By cost center / org / user</text>
    <text x="850" y="96"  text-anchor="middle" class="ghd-text ghd-text--muted">chargeback breakdown</text>
    <text x="850" y="116" text-anchor="middle" class="ghd-text ghd-text--muted">top-N spenders</text>
    <text x="850" y="136" text-anchor="middle" class="ghd-text ghd-text--muted">drill-down to repo</text>

    <path d="M 320 100 L 356 100" class="ghd-edge" marker-end="url(#ah-c12a)" />
    <path d="M 660 100 L 696 100" class="ghd-edge" marker-end="url(#ah-c12a)" />
  </svg>
  <figcaption class="ghd__cap">Every Usage view at every scope shares this three-block shape — headline, by product, by entity.</figcaption>
</figure>

### Reading the "included vs billed" split

Every row shows two numbers:

- **Included usage** — the portion consumed from your plan-included quota (Actions free minutes, AI credit pool, etc.). You don't pay for this.
- **Billed usage** — the portion that went over included and counted as metered overage. **This is what budgets cap.**

If a row shows `0` billed, you're inside the included quota — budgets on that product won't fire alerts even if your usage is high.

## CSV exports

From any Usage view, click **Get usage report** at the top right. GitHub emails you (and any other recipients you add) a CSV link within a few minutes.

CSV columns at a glance:

| Column | What it is |
| --- | --- |
| `Date` | Day the usage was recorded (UTC) |
| `Product` | `actions`, `codespaces`, `copilot-premium`, etc. |
| `SKU` | `actions.linux-2core`, `copilot-premium.code-review`, etc. |
| `Quantity` | Units consumed (minutes / hours / credits / GB-months / committer-months) |
| `Unit type` | What the quantity is measured in |
| `Price per unit (USD)` | The per-unit rate at the time of consumption |
| `Multiplier` | For AI credits — the model multiplier applied (legacy) |
| `Owner type` | `Repository`, `User`, `Organization`, `CostCenter` |
| `Owner` | The specific resource ID |
| `Repository` | Repo slug if applicable |
| `Username` | User login if applicable |
| `Cost center` | Cost-center ID if the owner belongs to one |
| `Discount amount` | Volume / negotiated discounts applied to this row |
| `Gross amount (USD)` | Pre-discount cost |
| `Net amount (USD)` | What hits your invoice |

:::tip Reconciling against the invoice
Watch the `Discount amount` column — gross + discounts = net.
:::

## REST and GraphQL

The full endpoint reference is in [Appendix A · REST quick reference](/reference/appendix-a-rest-quickref). For a reporting pipeline the most-used endpoints are:

| Operation | Method · path |
| --- | --- |
| Org usage (events) | `GET /organizations/{org}/settings/billing/usage` |
| Org usage summary *(public preview)* | `GET /organizations/{org}/settings/billing/usage/summary` |
| Org AI-credit usage breakdown | `GET /organizations/{org}/settings/billing/ai_credit/usage` |
| Org premium-request usage *(legacy)* | `GET /organizations/{org}/settings/billing/premium_request/usage` |
| List budgets | `GET /organizations/{org}/settings/billing/budgets` |
| GHAS active committers | `GET /orgs/{org}/settings/billing/advanced-security` |

Required credentials: a **fine-grained PAT** scoped to *Organization → Administration (read)*, or a GitHub App with equivalent installation permission. Always send `X-GitHub-Api-Version: 2026-03-10`.

:::info Enterprise-scope endpoints
Enterprise-level usage and budget management is currently UI-only in the public REST surface — see [Appendix A](/reference/appendix-a-rest-quickref) for what is and isn't covered.
:::

## A worked BI pipeline

Daily-pull pattern that scales to hundreds of cost centers:

<figure class="ghd">
  <svg viewBox="0 0 1100 460" class="ghd__svg" role="img" aria-label="Daily BI pipeline: GitHub Actions cron pulls REST usage, normalizes, writes to blob storage parquet, BI refreshes">
    <defs>
      <marker id="ah-c12s" markerWidth="10" markerHeight="10" refX="9" refY="5" orient="auto"><path d="M0,0 L9,5 L0,10 z" class="ghd-arrow" /></marker>
    </defs>

    <rect x="20"   y="20" width="200" height="54" rx="6" class="ghd-box ghd-box--accent" />
    <text x="120"  y="45" text-anchor="middle" class="ghd-text ghd-text--title">GitHub Actions cron</text>
    <text x="120"  y="63" text-anchor="middle" class="ghd-text ghd-text--muted">daily 06:00 UTC</text>

    <rect x="280"  y="20" width="200" height="54" rx="6" class="ghd-box ghd-box--success" />
    <text x="380"  y="45" text-anchor="middle" class="ghd-text ghd-text--title">GitHub REST</text>
    <text x="380"  y="63" text-anchor="middle" class="ghd-text ghd-text--muted">/billing/usage</text>

    <rect x="540"  y="20" width="220" height="54" rx="6" class="ghd-box ghd-box--attention" />
    <text x="650"  y="45" text-anchor="middle" class="ghd-text ghd-text--title">Blob storage</text>
    <text x="650"  y="63" text-anchor="middle" class="ghd-text ghd-text--muted">parquet by date</text>

    <rect x="820"  y="20" width="240" height="54" rx="6" class="ghd-box ghd-box--danger" />
    <text x="940"  y="45" text-anchor="middle" class="ghd-text ghd-text--title">BI tool</text>
    <text x="940"  y="63" text-anchor="middle" class="ghd-text ghd-text--muted">Power BI / Tableau / Looker</text>

    <line x1="120" y1="74" x2="120" y2="440" class="ghd-axis" />
    <line x1="380" y1="74" x2="380" y2="440" class="ghd-axis" />
    <line x1="650" y1="74" x2="650" y2="440" class="ghd-axis" />
    <line x1="940" y1="74" x2="940" y2="440" class="ghd-axis" />

    <path d="M 124 110 L 376 110" class="ghd-edge" marker-end="url(#ah-c12s)" />
    <text x="250" y="102" text-anchor="middle" class="ghd-text ghd-text--sm">1 · Pull yesterday’s usage CSV</text>

    <path d="M 376 142 L 124 142" class="ghd-edge ghd-edge--dashed" marker-end="url(#ah-c12s)" />
    <text x="250" y="134" text-anchor="middle" class="ghd-text ghd-text--sm ghd-text--muted">2 · CSV response (MB–GBs)</text>

    <path d="M 140 180 C 200 180 200 210 140 210" class="ghd-edge" marker-end="url(#ah-c12s)" />
    <text x="220" y="198" class="ghd-text ghd-text--sm">3 · Normalize · dedupe by event_id</text>

    <path d="M 124 246 L 646 246" class="ghd-edge" marker-end="url(#ah-c12s)" />
    <text x="385" y="238" text-anchor="middle" class="ghd-text ghd-text--sm">4 · Write parquet · partition by date + cost_center</text>

    <path d="M 654 286 L 936 286" class="ghd-edge ghd-edge--dashed" marker-end="url(#ah-c12s)" />
    <text x="795" y="278" text-anchor="middle" class="ghd-text ghd-text--sm ghd-text--muted">5 · Refresh datasource</text>

    <path d="M 960 320 C 1020 320 1020 350 960 350" class="ghd-edge" marker-end="url(#ah-c12s)" />
    <text x="760" y="338" class="ghd-text ghd-text--sm">6 · Dashboards refresh</text>

    <rect x="60" y="390" width="980" height="50" rx="6" class="ghd-box ghd-box--ghost" />
    <text x="550" y="413" text-anchor="middle" class="ghd-text ghd-text--sm ghd-text--muted">Re-pull the last 3 days each run — cloud-agent meter events can arrive late</text>
    <text x="550" y="430" text-anchor="middle" class="ghd-text ghd-text--sm ghd-text--muted">Pin column whitelist · add a <tspan font-family="ui-monospace, monospace">pulled_at</tspan> column for debugging</text>
  </svg>
  <figcaption class="ghd__cap">Idempotent daily pull → normalize → partitioned parquet → BI refresh. Scales to hundreds of cost centers.</figcaption>
</figure>

Implementation tips:

- **Idempotency** — re-pull the last 3 days each run. Late-arriving meter events do happen for cloud-agent sessions.
- **Schema lock** — pin a column whitelist; GitHub adds new columns occasionally and an unanchored ingest will explode.
- **Compress to parquet** with `date + cost_center` partitions — a year of usage for a 500-developer enterprise compresses to under a GB.
- **Add a `pulled_at` column** for your own debugging.

## Try it in the simulator

The simulator's **Usage** tab in any chapter (e.g. [Ch 7 · Budgets 101](/budgets/budgets-101)) mirrors the same shape. Click any control-panel action and switch to Usage to see the row appear.

## Reading time

~12 minutes.

## Coming next

[Chapter 13 · FinOps for GitHub](/admin/finops) — chargeback vs showback, monthly operations cadence, and an anomaly-response runbook.
