---
slug: /admin/finops
title: Chapter 13 — FinOps for GitHub
sidebar_label: 13 · FinOps for GitHub
description: Chargeback vs showback, monthly operations cadence, anomaly response runbook, and quarterly planning for a UBB enterprise.
---

# Chapter 13 — FinOps for GitHub

> **FinOps** = financial operations. The discipline of giving every team visibility into their cloud spend, and the authority to manage it. UBB is what made it possible on GitHub.

## Chargeback vs showback

Pick one. Both work; they're not the same.

| Dimension | Chargeback | Showback |
| --- | --- | --- |
| **Who pays** | Each team's own budget | Central engineering budget |
| **What teams see** | Their own spend, their own budget headroom | Same — both surface the same dashboards |
| **What pressure exists** | Direct financial — if you overspend, your other plans suffer | Social — your line item shows up next to your peers' |
| **Friction at month-end** | Higher — invoicing between cost centers | Lower — one invoice |
| **Required maturity** | Cost centers + per-CC budgets + chargeback workflow with finance | Cost centers + per-CC budgets only |
| **Good for** | Public companies with strict GL allocation, large multi-BU enterprises | Mid-size companies, single-BU companies starting their FinOps practice |

> Most enterprises **start with showback** and migrate to chargeback after 6–12 months when the model is proven and finance is comfortable with the chart of accounts.

## Tagging strategy (it's just cost centers)

Cost centers are GitHub's primary cost-attribution dimension. You don't have a separate tagging layer like AWS / Azure / GCP do. The strategy is:

1. **Pick one axis.** Department, product line, or environment — not all three. Cross-products of axes create matrix explosion.
2. **Name them after how finance talks.** `Engineering`, `Data Platform`, `Hardware` — not `cc-001`, `cc-002`.
3. **One cost center per cost owner.** If `marketing-site` belongs to the Marketing department and pays from Marketing's budget, it goes in the `Marketing` CC even though engineers from `web-platform` contribute to it.
4. **Re-evaluate quarterly.** Cost-center structure drifts as the org reorganizes.

## Monthly operations cadence

<figure class="ghd">
  <svg viewBox="0 0 1020 260" class="ghd__svg" role="img" aria-label="Monthly FinOps cadence: daily anomaly review plus milestones at day 1, 7, 15, 25, and 30">
    <defs>
      <marker id="ah-c13a" markerWidth="10" markerHeight="10" refX="9" refY="5" orient="auto"><path d="M0,0 L9,5 L0,10 z" class="ghd-arrow" /></marker>
    </defs>

    <text x="60"  y="36" class="ghd-text ghd-text--muted ghd-text--sm">Day:</text>
    <text x="86"  y="36" class="ghd-text ghd-text--sm">1</text>
    <text x="243" y="36" class="ghd-text ghd-text--sm">7</text>
    <text x="487" y="36" class="ghd-text ghd-text--sm">15</text>
    <text x="790" y="36" class="ghd-text ghd-text--sm">25</text>
    <text x="940" y="36" class="ghd-text ghd-text--sm">30</text>

    <line x1="60" y1="50" x2="940" y2="50" class="ghd-axis" />
    <line x1="86"  y1="45" x2="86"  y2="55" class="ghd-tick" />
    <line x1="243" y1="45" x2="243" y2="55" class="ghd-tick" />
    <line x1="487" y1="45" x2="487" y2="55" class="ghd-tick" />
    <line x1="790" y1="45" x2="790" y2="55" class="ghd-tick" />
    <line x1="940" y1="45" x2="940" y2="55" class="ghd-tick" />

    <rect x="60"  y="76"  width="880" height="32" rx="6" class="ghd-box ghd-box--success" />
    <text x="500" y="96"  text-anchor="middle" class="ghd-text ghd-text--title ghd-text--success">Daily · anomaly review (15 min)</text>

    <rect x="60"  y="126" width="152" height="42" rx="6" class="ghd-box ghd-box--accent" />
    <text x="136" y="148" text-anchor="middle" class="ghd-text ghd-text--title">Day 1</text>
    <text x="136" y="164" text-anchor="middle" class="ghd-text ghd-text--muted">counters reset</text>

    <rect x="218" y="126" width="206" height="42" rx="6" class="ghd-box ghd-box--attention" />
    <text x="321" y="148" text-anchor="middle" class="ghd-text ghd-text--title">Day 7</text>
    <text x="321" y="164" text-anchor="middle" class="ghd-text ghd-text--muted">first-week sanity check</text>

    <rect x="430" y="126" width="294" height="42" rx="6" class="ghd-box ghd-box--attention" />
    <text x="577" y="148" text-anchor="middle" class="ghd-text ghd-text--title">Day 15</text>
    <text x="577" y="164" text-anchor="middle" class="ghd-text ghd-text--muted">mid-month forecast update</text>

    <rect x="730" y="126" width="118" height="42" rx="6" class="ghd-box ghd-box--danger" />
    <text x="789" y="148" text-anchor="middle" class="ghd-text ghd-text--title">Day 25</text>
    <text x="789" y="164" text-anchor="middle" class="ghd-text ghd-text--muted">anomaly hunt</text>

    <rect x="854" y="126" width="126" height="42" rx="6" class="ghd-box ghd-box--accent" />
    <text x="917" y="148" text-anchor="middle" class="ghd-text ghd-text--title">Day 30</text>
    <text x="917" y="164" text-anchor="middle" class="ghd-text ghd-text--muted">monthly close</text>

    <line x1="86"  y1="55" x2="86"  y2="126" class="ghd-tick" stroke-dasharray="3 2" />
    <line x1="243" y1="55" x2="243" y2="126" class="ghd-tick" stroke-dasharray="3 2" />
    <line x1="487" y1="55" x2="487" y2="126" class="ghd-tick" stroke-dasharray="3 2" />
    <line x1="790" y1="55" x2="790" y2="126" class="ghd-tick" stroke-dasharray="3 2" />
    <line x1="940" y1="55" x2="940" y2="126" class="ghd-tick" stroke-dasharray="3 2" />

    <path d="M 940 200 C 980 230 60 230 60 200" class="ghd-edge ghd-edge--dashed" marker-end="url(#ah-c13a)" />
    <text x="500" y="238" text-anchor="middle" class="ghd-text ghd-text--muted" font-style="italic">New cycle  ·  repeat</text>
  </svg>
  <figcaption class="ghd__cap">A FinOps month — daily heartbeat plus 5 anchor milestones. Day 30 closes; Day 1 resets.</figcaption>
</figure>

| Day | What to do | Who |
| --- | --- | --- |
| **Daily** | Skim the in-product banner stream. Investigate any 90 % alert within 24 h. | On-call admin |
| **Day 1** | Confirm counters reset cleanly. Confirm last month's invoice matches forecasts. | Billing admin + finance |
| **Day 7** | First-week sanity check — is anyone burning faster than expected? Tweak budget sizes (not scopes). | Billing admin |
| **Day 15** | Mid-month forecast: extrapolate current spend to month-end. If forecast > budget, take action *now*, not at 90 %. | Billing admin + cost-center owners |
| **Day 25** | Pre-close anomaly hunt: anything unusual in the last week? | Billing admin |
| **Day 30** | Monthly close. Per-CC retro: actual vs forecast, top 3 line items, surprises. | Billing admin + cost-center owners + finance |

## Anomaly response runbook

A budget hits 90 %. Now what?

<figure class="ghd">
  <svg viewBox="0 0 1100 600" class="ghd__svg" role="img" aria-label="Anomaly response decision tree: single user vs organic, then value check or investigation, then update review notes">
    <defs>
      <marker id="ah-c13b" markerWidth="10" markerHeight="10" refX="9" refY="5" orient="auto"><path d="M0,0 L9,5 L0,10 z" class="ghd-arrow" /></marker>
    </defs>

    <ellipse cx="550" cy="36" rx="130" ry="22" class="ghd-box ghd-box--attention" />
    <text x="550" y="41" text-anchor="middle" class="ghd-text ghd-text--title ghd-text--attention">90 % alert fires</text>

    <rect x="410" y="100" width="280" height="60" rx="6" class="ghd-box" />
    <text x="550" y="126" text-anchor="middle" class="ghd-text ghd-text--title">Single user or organic growth?</text>
    <text x="550" y="144" text-anchor="middle" class="ghd-text ghd-text--muted">triage in &lt; 5 min</text>

    <rect x="60"  y="210" width="320" height="70" rx="6" class="ghd-box ghd-box--accent" />
    <text x="220" y="234" text-anchor="middle" class="ghd-text ghd-text--title">Talk to the user</text>
    <text x="220" y="252" text-anchor="middle" class="ghd-text ghd-text--muted">model choice? runaway agent?</text>
    <text x="220" y="270" text-anchor="middle" class="ghd-text ghd-text--muted">raise ULB or coach behavior</text>

    <rect x="720" y="210" width="320" height="70" rx="6" class="ghd-box" />
    <text x="880" y="234" text-anchor="middle" class="ghd-text ghd-text--title">Is the spend producing value?</text>
    <text x="880" y="252" text-anchor="middle" class="ghd-text ghd-text--muted">revenue impact? velocity?</text>
    <text x="880" y="270" text-anchor="middle" class="ghd-text ghd-text--muted">customer-visible feature?</text>

    <rect x="540" y="320" width="320" height="60" rx="6" class="ghd-box ghd-box--success" />
    <text x="700" y="346" text-anchor="middle" class="ghd-text ghd-text--title ghd-text--success">Raise the budget</text>
    <text x="700" y="364" text-anchor="middle" class="ghd-text ghd-text--muted">update next-month forecast</text>

    <rect x="880" y="320" width="200" height="60" rx="6" class="ghd-box ghd-box--danger" />
    <text x="980" y="346" text-anchor="middle" class="ghd-text ghd-text--title">Investigate</text>
    <text x="980" y="364" text-anchor="middle" class="ghd-text ghd-text--muted">stuck job / misconfig / abuse</text>

    <rect x="880" y="420" width="200" height="60" rx="6" class="ghd-box ghd-box--danger" />
    <text x="980" y="446" text-anchor="middle" class="ghd-text ghd-text--title ghd-text--danger">Fix root cause first</text>
    <text x="980" y="464" text-anchor="middle" class="ghd-text ghd-text--muted">then decide on raise</text>

    <ellipse cx="550" cy="560" rx="180" ry="22" class="ghd-box ghd-box--accent" />
    <text x="550" y="565" text-anchor="middle" class="ghd-text ghd-text--title">Update Day-7 / Day-15 review notes</text>

    <path d="M 550 58  L 550 96"  class="ghd-edge" marker-end="url(#ah-c13b)" />
    <path d="M 460 160 L 280 206" class="ghd-edge" marker-end="url(#ah-c13b)" />
    <path d="M 640 160 L 820 206" class="ghd-edge" marker-end="url(#ah-c13b)" />
    <path d="M 800 280 L 720 316" class="ghd-edge" marker-end="url(#ah-c13b)" />
    <path d="M 960 280 L 970 316" class="ghd-edge" marker-end="url(#ah-c13b)" />
    <path d="M 980 380 L 980 416" class="ghd-edge" marker-end="url(#ah-c13b)" />
    <path d="M 220 280 L 430 540" class="ghd-edge ghd-edge--dashed" marker-end="url(#ah-c13b)" />
    <path d="M 700 380 L 620 540" class="ghd-edge ghd-edge--dashed" marker-end="url(#ah-c13b)" />
    <path d="M 980 480 L 700 540" class="ghd-edge ghd-edge--dashed" marker-end="url(#ah-c13b)" />

    <text x="345" y="196" text-anchor="middle" class="ghd-text ghd-text--sm">single user</text>
    <text x="760" y="196" text-anchor="middle" class="ghd-text ghd-text--sm">organic growth</text>
    <text x="720" y="303" text-anchor="middle" class="ghd-text ghd-text--sm ghd-text--success">yes</text>
    <text x="990" y="303" text-anchor="middle" class="ghd-text ghd-text--sm ghd-text--danger">no</text>
  </svg>
  <figcaption class="ghd__cap">The most common mistake is raising the budget without investigating — you miss the runaway-workflow pattern.</figcaption>
</figure>

The most common mistakes:

- **Raising the budget without investigating.** You miss the runaway-workflow or stuck-job pattern.
- **Blocking everyone to investigate one user.** A user-level budget bump is almost always less disruptive than waiting for root cause.
- **Not telling the team.** If you raise the budget without telling the cost-center owner, the cycle just repeats next month.

## Quarterly planning

Each quarter, look at the *previous* quarter to set the *next* quarter:

| Question | How to answer |
| --- | --- |
| What were the top 5 cost line items by SKU? | Pivot the CSV by `SKU` × `Sum(Net amount)` |
| What was the per-engineer AI credit consumption — p50, p95, p99? | Pivot by `Username` × `Sum(net) where product = copilot-premium` |
| Did any cost center come within 10 % of its budget? | Pull budget history + actual; flag CCs > 90 % usage |
| Did any GHAS *Limit usage* cap actually block new onboarding? | Search audit log for `GHAS enablement blocked` events |
| What was the actual vs forecast variance? | Per-CC variance, weighted average across all CCs |

Bring the answers + a one-page recommendation to your quarterly business review. Adjust budgets, ULBs, cost-center structure, and forecast for the next quarter accordingly.

## Reading time

~14 minutes.

## Coming next

You've finished **Part 4 · Admin track**. Either head to:

- [Part 5 · Chapter 14 — What developers see](/developer/what-devs-see) — to understand the experience from the other side.
- [Part 6 · Labs](/labs/lab-a-build-org-budgets) — to practice with the simulator.
- [Part 7 · Reference appendices](/reference/appendix-a-rest-quickref) — for the REST / GraphQL endpoint reference, FAQ, legacy migration, and full glossary.
