---
slug: /money-mechanics/ghas-active-committers
title: Chapter 6 — GHAS active committers
sidebar_label: 6 · GHAS active committers
description: How GitHub Advanced Security bills by active committer, the Code Security vs Secret Protection SKUs, and the "Limit usage" budget mode designed for security teams.
---

# Chapter 6 — GHAS active committers

GitHub Advanced Security (GHAS) is the one product where the **unit isn't time, bytes, or tokens** — it's **people**. Specifically, the **active committers** to repos that have GHAS enabled.

## What is an active committer?

> An **active committer** for a GHAS SKU is any user who has pushed at least one commit to a repo with that SKU enabled, within the last **90 days**.

Mechanics that catch people out:

- It's a **rolling 90-day window**, not a calendar month. A committer who pushed once in March is "active" until ~early June.
- It is **per-SKU.** Same user could be active on Code Security but not on Secret Protection, if the protected repo sets differ.
- It counts the **commit author**, not the pusher. Squash-merging a PR with co-authors can light up multiple committers from a single push.
- Bots and machine accounts with their own GitHub identities count too. Move bot pushes to GitHub Apps with installation tokens to keep them out of the count.

## The two SKUs

| SKU | Covers |
| --- | --- |
| **GitHub Code Security** | CodeQL code scanning · dependency review · dependency vulnerability alerts · supply-chain features |
| **GitHub Secret Protection** | Secret scanning across the repo history · push protection · partner-program secret patterns |

The two SKUs are sold **separately**. Some security teams buy Secret Protection enterprise-wide (cheap, broad value) but enable Code Security on only the critical-tier repos.

| SKU | Illustrative rate / committer-month |
| --- | ---: |
| Code Security | `$30` |
| Secret Protection | `$19` |

:::caution Rates are illustrative
Confirm against the [GHAS billing docs](https://docs.github.com/en/billing/concepts/product-billing/github-advanced-security) before quoting customers.
:::

## What you actually pay for

<figure class="ghd">
  <svg viewBox="0 0 1080 240" class="ghd__svg" role="img" aria-label="GHAS active-committer evaluation: push, repo enabled, 90-day window, new or existing committer">
    <defs>
      <marker id="ah-c6a" markerWidth="10" markerHeight="10" refX="9" refY="5" orient="auto"><path d="M0,0 L9,5 L0,10 z" class="ghd-arrow" /></marker>
      <marker id="ah-c6s" markerWidth="10" markerHeight="10" refX="9" refY="5" orient="auto"><path d="M0,0 L9,5 L0,10 z" class="ghd-arrow--success" /></marker>
      <marker id="ah-c6d" markerWidth="10" markerHeight="10" refX="9" refY="5" orient="auto"><path d="M0,0 L9,5 L0,10 z" class="ghd-arrow--danger" /></marker>
    </defs>

    <rect x="10"  y="90" width="140" height="70" rx="6" class="ghd-box ghd-box--accent" />
    <text x="80"  y="118" text-anchor="middle" class="ghd-text ghd-text--title">Developer pushes</text>
    <text x="80"  y="138" text-anchor="middle" class="ghd-text ghd-text--muted">a commit</text>

    <rect x="180" y="90" width="180" height="70" rx="6" class="ghd-box" />
    <text x="270" y="118" text-anchor="middle" class="ghd-text ghd-text--title">Repo has GHAS SKU?</text>
    <text x="270" y="138" text-anchor="middle" class="ghd-text ghd-text--muted">enabled at all?</text>

    <rect x="390" y="20"  width="200" height="60" rx="6" class="ghd-box ghd-box--neutral" />
    <text x="490" y="46"  text-anchor="middle" class="ghd-text ghd-text--title">Not counted</text>
    <text x="490" y="64"  text-anchor="middle" class="ghd-text ghd-text--muted">repo isn’t GHAS-protected</text>

    <rect x="390" y="170" width="200" height="60" rx="6" class="ghd-box" />
    <text x="490" y="196" text-anchor="middle" class="ghd-text ghd-text--title">Pushed to any</text>
    <text x="490" y="214" text-anchor="middle" class="ghd-text ghd-text--muted">GHAS repo in last 90 d?</text>

    <rect x="620" y="100" width="200" height="60" rx="6" class="ghd-box ghd-box--success" />
    <text x="720" y="126" text-anchor="middle" class="ghd-text ghd-text--title">Already counted</text>
    <text x="720" y="144" text-anchor="middle" class="ghd-text ghd-text--muted">this cycle</text>

    <rect x="620" y="180" width="200" height="60" rx="6" class="ghd-box ghd-box--danger" />
    <text x="720" y="206" text-anchor="middle" class="ghd-text ghd-text--title ghd-text--danger">NEW active committer</text>
    <text x="720" y="224" text-anchor="middle" class="ghd-text ghd-text--muted">for this SKU, this month</text>

    <rect x="860" y="180" width="210" height="60" rx="6" class="ghd-box ghd-box--danger" />
    <text x="965" y="206" text-anchor="middle" class="ghd-text ghd-text--title">+1 committer-month</text>
    <text x="965" y="224" text-anchor="middle" class="ghd-text ghd-text--muted">billed at SKU rate</text>

    <path d="M 150 125 L 176 125" class="ghd-edge" marker-end="url(#ah-c6a)" />
    <path d="M 360 115 C 375 90 385 60 386 50" class="ghd-edge" marker-end="url(#ah-c6a)" />
    <path d="M 360 135 C 375 160 385 190 386 200" class="ghd-edge" marker-end="url(#ah-c6a)" />
    <path d="M 590 195 C 605 175 610 145 616 135" class="ghd-edge ghd-edge--success" marker-end="url(#ah-c6s)" />
    <path d="M 590 205 C 605 210 610 210 616 210" class="ghd-edge ghd-edge--danger" marker-end="url(#ah-c6d)" />
    <path d="M 820 210 L 856 210" class="ghd-edge ghd-edge--danger" marker-end="url(#ah-c6d)" />

    <text x="372" y="75"  class="ghd-text ghd-text--sm ghd-text--muted">no</text>
    <text x="372" y="178" class="ghd-text ghd-text--sm">yes</text>
    <text x="598" y="160" class="ghd-text ghd-text--sm ghd-text--success">yes — dedup</text>
    <text x="598" y="230" class="ghd-text ghd-text--sm ghd-text--danger">no — first push</text>
  </svg>
  <figcaption class="ghd__cap">A committer is counted once per SKU per 90-day window, regardless of how many GHAS repos they push to.</figcaption>
</figure>

Three implications:

1. **Spikes happen when GHAS is newly enabled on a busy repo.** Every active contributor jumps onto the count at once.
2. **Onboarding a new team to a GHAS-enabled monorepo** can double your committer count overnight.
3. **Removing GHAS from a repo doesn't immediately drop the count** — the 90-day window has to age out.

## The unique "Limit usage" enforcement

GHAS budgets are the **only** budgets that support `Limit usage when budget limit is reached`. The mode is intentionally designed for security-team workflows:

| Mode | What happens at 100 % |
| --- | --- |
| **Monitor only** | Alert fires; usage continues; new repos can still enable GHAS; bill grows |
| **Stop usage** | *(Available for metered products, not GHAS — there's nothing to stop, the commits already happened)* |
| **Limit usage when budget limit is reached** | **Blocks new repos from enabling GHAS.** Existing GHAS-protected repos keep working, keep scanning, keep being billed. Security posture is preserved. |

This is the right default for security teams. The cap **fails closed for new spend** (no surprise growth) but **fails open for existing protection** (no silent disable on production-critical repos).

<figure class="ghd">
  <svg viewBox="0 0 980 320" class="ghd__svg" role="img" aria-label="Sequence: new repo enable blocked by Limit usage; already-protected repo keeps scanning">
    <defs>
      <marker id="ah-c6sq" markerWidth="10" markerHeight="10" refX="9" refY="5" orient="auto"><path d="M0,0 L9,5 L0,10 z" class="ghd-arrow" /></marker>
      <marker id="ah-c6sqd" markerWidth="10" markerHeight="10" refX="9" refY="5" orient="auto"><path d="M0,0 L9,5 L0,10 z" class="ghd-arrow--danger" /></marker>
      <marker id="ah-c6sqs" markerWidth="10" markerHeight="10" refX="9" refY="5" orient="auto"><path d="M0,0 L9,5 L0,10 z" class="ghd-arrow--success" /></marker>
    </defs>

    <rect x="20"  y="20" width="140" height="42" rx="6" class="ghd-box ghd-box--accent" />
    <text x="90"  y="46" text-anchor="middle" class="ghd-text ghd-text--title">Developer</text>

    <rect x="220" y="20" width="140" height="42" rx="6" class="ghd-box" />
    <text x="290" y="46" text-anchor="middle" class="ghd-text ghd-text--title">New repo</text>

    <rect x="420" y="20" width="180" height="42" rx="6" class="ghd-box ghd-box--danger" />
    <text x="510" y="46" text-anchor="middle" class="ghd-text ghd-text--title">GHAS budget (limit-usage)</text>

    <rect x="660" y="20" width="200" height="42" rx="6" class="ghd-box ghd-box--success" />
    <text x="760" y="46" text-anchor="middle" class="ghd-text ghd-text--title">Already-protected repo</text>

    <line x1="90"  y1="62" x2="90"  y2="310" class="ghd-axis" />
    <line x1="290" y1="62" x2="290" y2="310" class="ghd-axis" />
    <line x1="510" y1="62" x2="510" y2="310" class="ghd-axis" />
    <line x1="760" y1="62" x2="760" y2="310" class="ghd-axis" />

    <path d="M 92 92 L 286 92" class="ghd-edge" marker-end="url(#ah-c6sq)" />
    <text x="189" y="86" text-anchor="middle" class="ghd-text ghd-text--sm">1 · Enable Code Security</text>

    <path d="M 292 124 L 506 124" class="ghd-edge" marker-end="url(#ah-c6sq)" />
    <text x="399" y="118" text-anchor="middle" class="ghd-text ghd-text--sm">2 · Check headroom</text>

    <path d="M 506 156 L 294 156" class="ghd-edge ghd-edge--danger" marker-end="url(#ah-c6sqd)" stroke-dasharray="5 4" />
    <text x="399" y="150" text-anchor="middle" class="ghd-text ghd-text--sm ghd-text--danger">3 · Limit reached — denied</text>

    <line x1="100" y1="180" x2="950" y2="180" class="ghd-axis" stroke-dasharray="4 3" />
    <text x="500" y="196" text-anchor="middle" class="ghd-text ghd-text--muted" font-style="italic">existing-repo activity continues normally</text>

    <path d="M 758 220 C 700 220 700 220 762 220" class="ghd-edge ghd-edge--success" marker-end="url(#ah-c6sqs)" />
    <rect x="650" y="212" width="220" height="22" rx="4" class="ghd-box ghd-box--success" />
    <text x="760" y="227" text-anchor="middle" class="ghd-text ghd-text--sm ghd-text--success">4 · Push triggers scan — runs normally</text>

    <path d="M 758 256 L 514 256" class="ghd-edge" marker-end="url(#ah-c6sq)" />
    <text x="636" y="250" text-anchor="middle" class="ghd-text ghd-text--sm">5 · Bill committer-month</text>

    <rect x="425" y="276" width="170" height="22" rx="4" class="ghd-box" />
    <text x="510" y="291" text-anchor="middle" class="ghd-text ghd-text--sm">6 · Accrue cost (no block)</text>
  </svg>
  <figcaption class="ghd__cap">Limit-usage blocks <em>new</em> enablement only — existing GHAS-protected repos keep scanning and being billed.</figcaption>
</figure>

## A worked example

> The security team buys Code Security for 600 active committers across 4 orgs at `$30 / committer-month = $18,000 / month`. They want to prevent unplanned growth without ever disabling protection where it already runs.

The right budget shape:

```
SKU-level budget: ghas-code-security.committer
Scope:            enterprise
Amount:           $18,000
Enforcement:      Limit usage when budget limit is reached
Alerts:           75 / 90 / 100 to security@example, finance@example
```

What happens:

- **At $13,500 (75%):** alert email to both recipients; in-product banner on the Budgets page.
- **At $16,200 (90%):** escalation alert — usually the moment security + finance get on a call to plan.
- **At $18,000 (100%):** new repo enablements blocked. Existing protected repos keep scanning.
- **Next month:** counter resets, budget refills (if it's the start of a new billing cycle), new enablements resume.

The team should also enable the **separate Secret Protection budget** with similar shape but the lower rate.

## What about *Stop usage*?

GHAS budgets do not support *Stop usage*. The reason is subtle:

> Once a committer has pushed to a GHAS-enabled repo in the rolling window, **the charge is already incurred**. There is nothing to "stop". Disabling GHAS on the repo to free up committer slots would silently weaken security posture — which is why GitHub doesn't make that the default behavior of a budget hard stop.

If you absolutely need a hard cap on Code Security spend (perhaps for an end-of-fiscal-year scenario), the right pattern is:

1. Set **Limit usage** at the SKU level to prevent growth.
2. Use the GHAS administrative APIs to **manually disable** Code Security on the lowest-priority repos until the committer count drops below your target.
3. Don't pretend this is automatic.

## Reading time

~10 minutes.

## Coming next

You've finished **Part 2 · Money mechanics**. Now jump to:

- [Part 3 · Chapter 7 — Budgets 101](/budgets/budgets-101) to start wiring the controls.
- Or skip ahead to [Part 4 · Day-1 admin setup](/admin/day-1-setup) for the opinionated playbook.
