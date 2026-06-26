---
slug: /foundations/billing-platform
title: Chapter 2 — The billing platform model
sidebar_label: 2 · Billing platform model
description: How entitlement, meters, the budget engine, and the invoice fit together — the one diagram the rest of the workshop refers back to.
---

# Chapter 2 — The billing platform model

Five moving parts. Once you have these in your head, every other chapter slots in.

<figure class="ghd">
  <svg viewBox="0 0 1120 440" class="ghd__svg" role="img" aria-label="Five-stage billing platform: user action, entitlement, meter, aggregator, budget engine, and invoice">
    <defs>
      <marker id="ah-c2a" markerWidth="10" markerHeight="10" refX="9" refY="5" orient="auto"><path d="M0,0 L9,5 L0,10 z" class="ghd-arrow" /></marker>
      <marker id="ah-c2s" markerWidth="10" markerHeight="10" refX="9" refY="5" orient="auto"><path d="M0,0 L9,5 L0,10 z" class="ghd-arrow--success" /></marker>
      <marker id="ah-c2d" markerWidth="10" markerHeight="10" refX="9" refY="5" orient="auto"><path d="M0,0 L9,5 L0,10 z" class="ghd-arrow--danger" /></marker>
    </defs>

    <rect x="20"   y="190" width="140" height="70" rx="6" class="ghd-box ghd-box--success" />
    <text x="90"   y="218" text-anchor="middle" class="ghd-text ghd-text--title">User action</text>
    <text x="90"   y="238" text-anchor="middle" class="ghd-text ghd-text--muted">chat · job · scan</text>

    <rect x="190"  y="190" width="150" height="70" rx="6" class="ghd-box ghd-box--success" />
    <text x="265"  y="214" text-anchor="middle" class="ghd-text ghd-text--title">1. Entitlement</text>
    <text x="265"  y="232" text-anchor="middle" class="ghd-text ghd-text--muted">license?</text>
    <text x="265"  y="248" text-anchor="middle" class="ghd-text ghd-text--muted">policy?</text>

    <rect x="370"  y="190" width="150" height="70" rx="6" class="ghd-box ghd-box--attention" />
    <text x="445"  y="214" text-anchor="middle" class="ghd-text ghd-text--title">2. Meter</text>
    <text x="445"  y="232" text-anchor="middle" class="ghd-text ghd-text--muted">tokens · minutes</text>
    <text x="445"  y="248" text-anchor="middle" class="ghd-text ghd-text--muted">committers</text>

    <rect x="550"  y="190" width="170" height="70" rx="6" class="ghd-box ghd-box--accent" />
    <text x="635"  y="214" text-anchor="middle" class="ghd-text ghd-text--title">3. Aggregator</text>
    <text x="635"  y="232" text-anchor="middle" class="ghd-text ghd-text--muted">convert + attribute</text>
    <text x="635"  y="248" text-anchor="middle" class="ghd-text ghd-text--muted">to scope</text>

    <rect x="750"  y="190" width="170" height="70" rx="6" class="ghd-box ghd-box--danger" />
    <text x="835"  y="214" text-anchor="middle" class="ghd-text ghd-text--title">4. Budget engine</text>
    <text x="835"  y="232" text-anchor="middle" class="ghd-text ghd-text--muted">ULB → pool → CC</text>
    <text x="835"  y="248" text-anchor="middle" class="ghd-text ghd-text--muted">→ org → enterprise</text>

    <rect x="950"  y="190" width="150" height="70" rx="6" class="ghd-box ghd-box--neutral" />
    <text x="1025" y="218" text-anchor="middle" class="ghd-text ghd-text--title">5. Invoice</text>
    <text x="1025" y="238" text-anchor="middle" class="ghd-text ghd-text--muted">charge or pool draw</text>

    <rect x="200"  y="50"  width="130" height="60" rx="6" class="ghd-box ghd-box--danger" />
    <text x="265"  y="76"  text-anchor="middle" class="ghd-text ghd-text--title ghd-text--danger">Denied</text>
    <text x="265"  y="94"  text-anchor="middle" class="ghd-text ghd-text--muted">no license / policy off</text>

    <rect x="720"  y="50"  width="190" height="60" rx="6" class="ghd-box ghd-box--attention" />
    <text x="815"  y="76"  text-anchor="middle" class="ghd-text ghd-text--title">Banner + email</text>
    <text x="815"  y="94"  text-anchor="middle" class="ghd-text ghd-text--muted">75 / 90 / 100 %</text>

    <rect x="940"  y="50"  width="160" height="60" rx="6" class="ghd-box ghd-box--danger" />
    <text x="1020" y="76"  text-anchor="middle" class="ghd-text ghd-text--title ghd-text--danger">Hard stop</text>
    <text x="1020" y="94"  text-anchor="middle" class="ghd-text ghd-text--muted">exhausted budget</text>

    <rect x="550"  y="340" width="170" height="60" rx="6" class="ghd-box ghd-box--accent" />
    <text x="635"  y="366" text-anchor="middle" class="ghd-text ghd-text--title">Usage page + CSV</text>
    <text x="635"  y="384" text-anchor="middle" class="ghd-text ghd-text--muted">every event recorded</text>

    <path d="M 160 225 L 186 225" class="ghd-edge" marker-end="url(#ah-c2a)" />
    <path d="M 340 225 L 366 225" class="ghd-edge ghd-edge--success" marker-end="url(#ah-c2s)" />
    <path d="M 520 225 L 546 225" class="ghd-edge" marker-end="url(#ah-c2a)" />
    <path d="M 720 225 L 746 225" class="ghd-edge" marker-end="url(#ah-c2a)" />
    <path d="M 920 225 L 946 225" class="ghd-edge ghd-edge--success" marker-end="url(#ah-c2s)" />

    <path d="M 265 190 L 265 114" class="ghd-edge ghd-edge--danger" marker-end="url(#ah-c2d)" />
    <text x="275" y="155" class="ghd-text ghd-text--sm ghd-text--danger">denied</text>

    <text x="345" y="218" text-anchor="middle" class="ghd-text ghd-text--sm ghd-text--success">allowed</text>

    <path d="M 815 190 L 815 114" class="ghd-edge ghd-edge--accent" marker-end="url(#ah-c2a)" />
    <text x="825" y="155" class="ghd-text ghd-text--sm ghd-text--accent">75 / 90 / 100 %</text>

    <path d="M 900 200 C 950 160 990 130 1020 114" class="ghd-edge ghd-edge--danger" marker-end="url(#ah-c2d)" />
    <text x="935" y="165" class="ghd-text ghd-text--sm ghd-text--danger">exhausted</text>

    <path d="M 635 260 L 635 336" class="ghd-edge ghd-edge--dashed" marker-end="url(#ah-c2a)" />
    <text x="645" y="305" class="ghd-text ghd-text--sm ghd-text--muted">attributed event</text>

    <text x="945" y="218" text-anchor="middle" class="ghd-text ghd-text--sm ghd-text--success">under threshold</text>
  </svg>
  <figcaption class="ghd__cap">Every UBB-billable action passes through these five stages — and the same event can land in multiple budgets.</figcaption>
</figure>

## The five parts

### 1. Entitlement check

> **Question:** *Is this user even allowed to do this?*

Before any meter ticks, GitHub checks:

- Does the user have a **Copilot license**? (Free / Pro / Business / Enterprise)
- Is the **feature enabled** in their org? (e.g. Copilot Chat policy = enabled)
- Is the **AI credit paid usage** policy on or off? (Determines whether metered AI spend is even allowed once the pool runs dry)

If any check fails, the request is denied here. No meter event, no budget impact, no usage record.

### 2. Meter

> **Question:** *How much did the action cost?*

Each feature has its own meter that converts a real-world action into a billable unit:

| Feature | What it counts | Unit |
| --- | --- | --- |
| Copilot Chat / IDE / CLI | Input + output + cached tokens, priced per-token by model | **AI credits** (1 credit = $0.01) |
| Copilot cloud agent | Tokens per agent prompt | AI credits |
| Spark | Tokens per prompt | AI credits |
| Actions | Real wall-clock minutes × runner factor | **Minutes** |
| Codespaces | Wall-clock hours × machine size, GB-months for volume | **Hours / GB-months** |
| Packages | Bytes egressed | **GB** |
| Git LFS | Bytes stored + bytes egressed | **GB-month + GB** |
| GHAS | Committers active in 90-day window | **Committer-months** |

### 3. Aggregator

> **Question:** *Whose meter event is this and where does it count?*

The aggregator does three things:

1. **Attribution** — tags the event with `userId`, `orgId`, `repoId`, and resolves the `costCenterId` from the org's CC assignment.
2. **Conversion** — turns native units into both **USD** (for budgets) and **credits** (for AI usage).
3. **Persistence** — writes the event to the usage store that feeds the **Usage page** and **CSV exports** (Ch 12).

A single event can attribute to **multiple budgets** at once. A Copilot chat prompt from `@mona` in `org-storefront` (cost center `Engineering`) counts toward:

- `@mona`'s **ULB**
- Any **Engineering cost-center** budget
- Any **org-storefront org-level** budget
- The **enterprise spending limit**

### 4. Budget engine

> **Question:** *Is this allowed, alert-worthy, or blocked?*

The budget engine is the **only** part of the platform that can deny an already-allowed request — and only after the meter has computed cost. The logic follows two rules:

1. **AI credits flow through the pool first.** ULBs are always active; cost-center / org / enterprise budgets only matter in the metered phase after the pool is exhausted. (Chapter 7 has the full flowchart.)
2. **Lowest remaining headroom wins.** If three budgets could apply, the one with the least dollar headroom blocks first. A user can be blocked by an enterprise budget before their own ULB.

Two side-effects:

- **Alerts** — at 75 / 90 / 100 % the engine emits email + in-product banners to the budget's recipient list.
- **Hard stops** — at 100 % with *Stop usage* enabled (or always for ULBs), the engine flips the next request to "blocked".

### 5. Invoice

> **Question:** *What do I pay?*

At month-end, all the charged events roll up into one invoice that combines:

- License fees (Copilot Business / Enterprise seats, etc.)
- AI credit **metered overage** (over and above the pool)
- Other product overages (Actions, Codespaces, Packages, LFS, GHAS)

The **enterprise spending limit** caps metered overage only — it does not cap license fees. A `$5,000` enterprise spending limit on top of `$7,600` of Copilot Business licenses means your maximum bill is `$12,600`, not `$5,000`.

## Where you plug in as an admin

| You touch this | At this stage |
| --- | --- |
| Copilot policies, GHAS enablement | **Entitlement** |
| AI credit paid usage policy | **Entitlement** |
| Model selection guardrails | Indirectly via **meter** (token-based cost shape) |
| Cost center membership | **Aggregator** |
| Budgets and alerts | **Budget engine** |
| Usage page, CSV exports, REST API | **Aggregator** output |
| Spending limit | **Invoice** ceiling |

The whole rest of the workshop is just zooming in on one of these five parts.

## What this means in practice

- **You cannot recover** from a missing entitlement check after the fact — set policies before you set budgets.
- **You cannot meter what you cannot attribute** — get your cost-center model right (Ch 8) or your chargeback story falls apart.
- **You cannot prevent overspend** without the right budget + enforcement combo (Ch 9).

## Reading time

~10 minutes.

## Coming next

[Chapter 3 · Glossary & cheat sheet](/foundations/glossary) — quick-reference cards for the words you'll keep seeing.
