---
slug: /admin/day-1-setup
title: Chapter 11 — Day-1 admin setup
sidebar_label: 11 · Day-1 setup
description: A decision-tree playbook for the first hour as a billing admin on a new (or newly UBB-enabled) GitHub enterprise.
---

# Chapter 11 — Day-1 admin setup

> **Time budget**: ~1 hour for a small enterprise (≤ 5 orgs), ~½ day for a large one.

This chapter is intentionally **opinionated**. Defaults that work for most customers, with notes on when to deviate.

## The decision tree

<figure class="ghd">
  <svg viewBox="0 0 1200 880" class="ghd__svg" role="img" aria-label="Day-1 decision tree: org count, chargeback model, ULB sizing, spending limit, alerts">
    <defs>
      <marker id="ah-c11" markerWidth="10" markerHeight="10" refX="9" refY="5" orient="auto"><path d="M0,0 L9,5 L0,10 z" class="ghd-arrow" /></marker>
    </defs>

    <ellipse cx="600" cy="40" rx="80" ry="22" class="ghd-box ghd-box--accent" />
    <text x="600" y="45" text-anchor="middle" class="ghd-text ghd-text--title">Start</text>

    <rect x="480" y="110" width="240" height="60" rx="6" class="ghd-box" />
    <text x="600" y="136" text-anchor="middle" class="ghd-text ghd-text--title">Q1 · Org count</text>
    <text x="600" y="154" text-anchor="middle" class="ghd-text ghd-text--muted">single org or multi-org?</text>

    <rect x="160" y="220" width="240" height="56" rx="6" class="ghd-box ghd-box--success" />
    <text x="280" y="245" text-anchor="middle" class="ghd-text ghd-text--title">Skip cost centers</text>
    <text x="280" y="263" text-anchor="middle" class="ghd-text ghd-text--muted">for now</text>

    <rect x="760" y="220" width="260" height="56" rx="6" class="ghd-box" />
    <text x="890" y="245" text-anchor="middle" class="ghd-text ghd-text--title">Q2 · Reporting model</text>
    <text x="890" y="263" text-anchor="middle" class="ghd-text ghd-text--muted">chargeback / showback / neither</text>

    <rect x="520" y="326" width="220" height="50" rx="6" class="ghd-box ghd-box--accent" />
    <text x="630" y="348" text-anchor="middle" class="ghd-text ghd-text--title">CCs by department</text>
    <text x="630" y="365" text-anchor="middle" class="ghd-text ghd-text--muted">GL-code aligned</text>

    <rect x="800" y="326" width="220" height="50" rx="6" class="ghd-box ghd-box--accent" />
    <text x="910" y="348" text-anchor="middle" class="ghd-text ghd-text--title">CCs by team / product</text>
    <text x="910" y="365" text-anchor="middle" class="ghd-text ghd-text--muted">cost-of-product view</text>

    <rect x="1040" y="326" width="150" height="50" rx="6" class="ghd-box ghd-box--accent" />
    <text x="1115" y="348" text-anchor="middle" class="ghd-text ghd-text--title">CCs by env</text>
    <text x="1115" y="365" text-anchor="middle" class="ghd-text ghd-text--muted">prod / dev / sandbox</text>

    <rect x="460" y="430" width="280" height="60" rx="6" class="ghd-box" />
    <text x="600" y="456" text-anchor="middle" class="ghd-text ghd-text--title">Q3 · Forecast available?</text>
    <text x="600" y="474" text-anchor="middle" class="ghd-text ghd-text--muted">headcount + AI-credit forecast</text>

    <rect x="260" y="540" width="260" height="60" rx="6" class="ghd-box ghd-box--success" />
    <text x="390" y="566" text-anchor="middle" class="ghd-text ghd-text--title">Sized ULB</text>
    <text x="390" y="584" text-anchor="middle" class="ghd-text ghd-text--muted">½ × forecast / user</text>

    <rect x="680" y="540" width="260" height="60" rx="6" class="ghd-box ghd-box--attention" />
    <text x="810" y="566" text-anchor="middle" class="ghd-text ghd-text--title">Safe ULB</text>
    <text x="810" y="584" text-anchor="middle" class="ghd-text ghd-text--muted">$20 / user (conservative)</text>

    <rect x="460" y="650" width="280" height="60" rx="6" class="ghd-box" />
    <text x="600" y="676" text-anchor="middle" class="ghd-text ghd-text--title">Enterprise spending limit?</text>
    <text x="600" y="694" text-anchor="middle" class="ghd-text ghd-text--muted">already set?</text>

    <rect x="180" y="760" width="260" height="50" rx="6" class="ghd-box ghd-box--attention" />
    <text x="310" y="782" text-anchor="middle" class="ghd-text ghd-text--title">Pick spending limit</text>
    <text x="310" y="799" text-anchor="middle" class="ghd-text ghd-text--muted">forecasted overage × 1.5</text>

    <rect x="600" y="760" width="360" height="50" rx="6" class="ghd-box ghd-box--accent" />
    <text x="780" y="782" text-anchor="middle" class="ghd-text ghd-text--title">Add 3 budgets</text>
    <text x="780" y="799" text-anchor="middle" class="ghd-text ghd-text--muted">enterprise AI monitor + Actions caps + GHAS limit-usage</text>

    <ellipse cx="600" cy="850" rx="160" ry="22" class="ghd-box ghd-box--success" />
    <text x="600" y="855" text-anchor="middle" class="ghd-text ghd-text--title">Done · schedule 7-day review</text>

    <path d="M 600 62  L 600 106" class="ghd-edge" marker-end="url(#ah-c11)" />
    <path d="M 540 170 L 320 216" class="ghd-edge" marker-end="url(#ah-c11)" />
    <path d="M 660 170 L 850 216" class="ghd-edge" marker-end="url(#ah-c11)" />
    <path d="M 830 276 L 660 322" class="ghd-edge" marker-end="url(#ah-c11)" />
    <path d="M 890 276 L 910 322" class="ghd-edge" marker-end="url(#ah-c11)" />
    <path d="M 970 276 L 1100 322" class="ghd-edge" marker-end="url(#ah-c11)" />
    <path d="M 280 276 L 530 426" class="ghd-edge" marker-end="url(#ah-c11)" />
    <path d="M 630 376 L 600 426" class="ghd-edge" marker-end="url(#ah-c11)" />
    <path d="M 910 376 L 660 426" class="ghd-edge" marker-end="url(#ah-c11)" />
    <path d="M 1100 376 L 720 426" class="ghd-edge" marker-end="url(#ah-c11)" />
    <path d="M 540 490 L 420 536" class="ghd-edge" marker-end="url(#ah-c11)" />
    <path d="M 660 490 L 790 536" class="ghd-edge" marker-end="url(#ah-c11)" />
    <path d="M 460 600 L 560 646" class="ghd-edge" marker-end="url(#ah-c11)" />
    <path d="M 820 600 L 660 646" class="ghd-edge" marker-end="url(#ah-c11)" />
    <path d="M 540 710 L 360 756" class="ghd-edge" marker-end="url(#ah-c11)" />
    <path d="M 660 710 L 720 756" class="ghd-edge" marker-end="url(#ah-c11)" />
    <path d="M 380 810 L 660 810" class="ghd-edge" marker-end="url(#ah-c11)" />
    <path d="M 780 810 L 670 830" class="ghd-edge" marker-end="url(#ah-c11)" />

    <text x="410" y="200" text-anchor="middle" class="ghd-text ghd-text--sm ghd-text--muted">single org</text>
    <text x="790" y="200" text-anchor="middle" class="ghd-text ghd-text--sm ghd-text--muted">multi-org</text>
    <text x="720" y="308" text-anchor="middle" class="ghd-text ghd-text--sm ghd-text--muted">chargeback</text>
    <text x="915" y="308" text-anchor="middle" class="ghd-text ghd-text--sm ghd-text--muted">showback</text>
    <text x="1075" y="308" text-anchor="middle" class="ghd-text ghd-text--sm ghd-text--muted">neither</text>
    <text x="480" y="520" text-anchor="middle" class="ghd-text ghd-text--sm ghd-text--success">yes</text>
    <text x="730" y="520" text-anchor="middle" class="ghd-text ghd-text--sm ghd-text--attention">no</text>
    <text x="500" y="636" text-anchor="middle" class="ghd-text ghd-text--sm ghd-text--attention">no</text>
    <text x="740" y="636" text-anchor="middle" class="ghd-text ghd-text--sm ghd-text--success">yes</text>
  </svg>
  <figcaption class="ghd__cap">A 30-minute decision walk — every leaf converges to “add 3 budgets and schedule a 7-day review”.</figcaption>
</figure>

## Q1 — Single org or multi-org?

If you have **one org**, you don't need cost centers on day 1. Set budgets at the org scope. Revisit when a second org appears (chargeback questions surface immediately at that point).

If you have **two or more orgs**, you almost certainly want cost centers from day 1. The cost of setting them up later (re-attributing historical spend, retraining finance) is much higher than the cost of setting them up now.

## Q2 — Chargeback, showback, or neither?

| Mode | What it means | Cost center axis |
| --- | --- | --- |
| **Chargeback** | Each team pays for their own GitHub spend out of their own budget | **Department / GL code** — finance needs the line item to map back to a chart-of-accounts entry |
| **Showback** | Each team sees their own GitHub spend, but it's all paid from one central budget | **Team / product line** — what the engineering org cares about |
| **Neither** | One central budget, no team-level visibility needed | **Environment** (Prod / Pre-prod / Sandbox) — cheap insurance against runaway non-prod |

## Q3 — Universal ULB sizing

Two equally valid approaches:

**Forecast-based** (if you have a Copilot adoption forecast): `Universal ULB = forecasted monthly $/user × 0.5`. The half-factor is the safety margin — bumps are cheap, blocks are expensive.

**Conservative** (if you don't): `Universal ULB = $20/user`. Captures the average developer comfortably while catching the 95th-percentile runaway agent. Bump it up after the first month of actual data.

**Bump up by exception**, not by complaint. When a developer hits the cap, get the *reason* before increasing — sometimes the right fix is "use a cheaper model", not "raise the ULB".

## Your first five budgets

These five budgets cover the 80 % case for most enterprises:

| # | Budget | Type | Scope | Enforcement | Why |
| --- | --- | --- | --- | --- | --- |
| 1 | **Enterprise AI visibility** | Bundled AI credits | Enterprise | Monitor only | Early warning system — finance gets the 75 % alert before anyone else |
| 2 | **Universal ULB** | Bundled AI credits | All users | (Always hard-stops) | Per-user safety net — your single highest-leverage control |
| 3 | **Actions per-cost-center** *(repeat per CC)* | Product (`actions`) | Cost center | Stop usage | Stop one team's runaway CI from blocking the others |
| 4 | **Codespaces per-cost-center** *(repeat per CC)* | Product (`codespaces`) | Cost center | Stop usage | Codespaces left running overnight is the #2 cost leak |
| 5 | **GHAS Code Security growth cap** | SKU (`ghas-code-security.committer`) | Enterprise | **Limit usage** | Caps growth without disabling existing protection |

## What to do after day 1

| When | What |
| --- | --- |
| Day 7 | Review the first week's Usage data. Anything surprise you? Adjust budget sizes (don't change scopes yet). |
| Day 30 | First monthly close. Compare actual vs forecast per cost center. Update the universal ULB based on real data. |
| Day 90 | Quarterly retro with FinOps. Are cost centers correctly modeled? Are GHAS limit-usage caps still sized right? Plan next quarter's budgets. |

## Reading time

~15 minutes.

## Coming next

[Chapter 12 · Reporting & exports](/admin/reporting) — the Usage page tour, CSV exports, and pulling data into your BI tool.
