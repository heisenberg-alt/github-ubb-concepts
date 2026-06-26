---
slug: /foundations/why-ubb
title: Chapter 1 — Why UBB?
sidebar_label: 1 · Why UBB?
description: Why GitHub moved from volume licensing to usage-based billing, what changed on June 1 2026, who is affected, and how the new billing cycle works.
---

# Chapter 1 — Why UBB?

> **TL;DR.** Before UBB your bill was a surprise. After UBB, the bill is a knob you control with **budgets** and **alerts**.

## The shift

For most of GitHub's history, billing was **volume-based**: you bought *N* seats, you paid for *N* seats, and the metered products (Actions minutes, Codespaces hours, Git LFS bandwidth, etc.) lived as silent overage line items at the bottom of the invoice.

That model worked when AI was a sidecar. Once Copilot premium models, the cloud agent, and Spark started moving real dollars per developer per day, the silent-overage approach broke down. You couldn't see the spike until the invoice arrived.

**Usage-based billing (UBB)** flips that around:

| Concern | Before UBB | After UBB |
| --- | --- | --- |
| What you pay for | Seats + opaque overage | Seats + **metered usage** with visible per-unit pricing |
| Cost visibility | Monthly invoice | Real-time **Usage page**, per-product, per-cost-center, per-user |
| Cost control | "Buy more seats" or "remove access" | **Budgets** at 5 scopes, **alerts** at 75 / 90 / 100 %, **hard stops** when you want them |
| Surprise bills | Common | Avoidable — budgets fail closed when you ask them to |

## What's metered under UBB

<figure class="ghd">
  <svg viewBox="0 0 960 300" class="ghd__svg" role="img" aria-label="UBB metered product families: AI credits, compute, storage and bandwidth, and GHAS">
    <rect x="10" y="10" width="220" height="280" rx="8" class="ghd-group" />
    <text x="120" y="34" text-anchor="middle" class="ghd-text ghd-text--title ghd-text--accent">AI credits</text>
    <text x="120" y="52" text-anchor="middle" class="ghd-text ghd-text--muted">1 credit = $0.01 USD</text>
    <rect x="30" y="78" width="180" height="36" rx="6" class="ghd-box ghd-box--accent" />
    <text x="120" y="101" text-anchor="middle" class="ghd-text">Copilot premium requests</text>
    <rect x="30" y="122" width="180" height="36" rx="6" class="ghd-box ghd-box--accent" />
    <text x="120" y="145" text-anchor="middle" class="ghd-text">Copilot cloud agent</text>
    <rect x="30" y="166" width="180" height="36" rx="6" class="ghd-box ghd-box--accent" />
    <text x="120" y="189" text-anchor="middle" class="ghd-text">Spark</text>

    <rect x="250" y="10" width="220" height="280" rx="8" class="ghd-group" />
    <text x="360" y="34" text-anchor="middle" class="ghd-text ghd-text--title ghd-text--attention">Compute</text>
    <text x="360" y="52" text-anchor="middle" class="ghd-text ghd-text--muted">metered minutes / hours</text>
    <rect x="270" y="78" width="180" height="36" rx="6" class="ghd-box ghd-box--attention" />
    <text x="360" y="101" text-anchor="middle" class="ghd-text">GitHub Actions minutes</text>
    <rect x="270" y="122" width="180" height="36" rx="6" class="ghd-box ghd-box--attention" />
    <text x="360" y="145" text-anchor="middle" class="ghd-text">Codespaces compute hours</text>

    <rect x="490" y="10" width="220" height="280" rx="8" class="ghd-group" />
    <text x="600" y="34" text-anchor="middle" class="ghd-text ghd-text--title ghd-text--success">Storage &amp; bandwidth</text>
    <text x="600" y="52" text-anchor="middle" class="ghd-text ghd-text--muted">GB-month / GB egress</text>
    <rect x="510" y="78" width="180" height="36" rx="6" class="ghd-box ghd-box--success" />
    <text x="600" y="101" text-anchor="middle" class="ghd-text">Actions storage</text>
    <rect x="510" y="122" width="180" height="36" rx="6" class="ghd-box ghd-box--success" />
    <text x="600" y="145" text-anchor="middle" class="ghd-text">Codespaces storage</text>
    <rect x="510" y="166" width="180" height="36" rx="6" class="ghd-box ghd-box--success" />
    <text x="600" y="189" text-anchor="middle" class="ghd-text">Packages bandwidth</text>
    <rect x="510" y="210" width="180" height="36" rx="6" class="ghd-box ghd-box--success" />
    <text x="600" y="233" text-anchor="middle" class="ghd-text">Git LFS storage + bandwidth</text>

    <rect x="730" y="10" width="220" height="280" rx="8" class="ghd-group" />
    <text x="840" y="34" text-anchor="middle" class="ghd-text ghd-text--title ghd-text--danger">GHAS</text>
    <text x="840" y="52" text-anchor="middle" class="ghd-text ghd-text--muted">per active committer</text>
    <rect x="750" y="78" width="180" height="36" rx="6" class="ghd-box ghd-box--danger" />
    <text x="840" y="101" text-anchor="middle" class="ghd-text">Code Security</text>
    <rect x="750" y="122" width="180" height="36" rx="6" class="ghd-box ghd-box--danger" />
    <text x="840" y="145" text-anchor="middle" class="ghd-text">Secret Protection</text>
  </svg>
  <figcaption class="ghd__cap">The four product families that flow through UBB metering.</figcaption>
</figure>

| Family | Unit | Pool model | Hard-stop budget |
| --- | --- | --- | --- |
| AI credits (Copilot / cloud agent / Spark) | 1 credit = $0.01 USD | Shared enterprise pool (1,900 / 3,900 per user/month) | Per user, cost center, org, or enterprise |
| Actions minutes & storage | per minute / per GB-month | Per-plan included quota only | Product or SKU budget |
| Codespaces compute & storage | per hour / per GB-month | Per-plan included quota only | Product or SKU budget |
| Packages, Git LFS | per GB egress / per GB-month | Per-plan included quota only | Product or SKU budget |
| GHAS (Code Security, Secret Protection) | per active committer-month | License model — no pool | SKU budget, with the unique **Limit usage** mode |

## When this happened

<figure class="ghd">
  <svg viewBox="0 0 1000 260" class="ghd__svg" role="img" aria-label="UBB rollout timeline from Jun 2025 to Sep 2026">
    <line x1="60" y1="130" x2="940" y2="130" class="ghd-axis--strong" />
    <polygon points="940,130 932,126 932,134" class="ghd-arrow" />

    <line x1="148" y1="98" x2="148" y2="130" class="ghd-tick" />
    <circle cx="148" cy="130" r="7" class="ghd-box ghd-box--accent" />
    <text x="148" y="48" text-anchor="middle" class="ghd-text ghd-text--title ghd-text--accent">Jun 18, 2025</text>
    <text x="148" y="68" text-anchor="middle" class="ghd-text ghd-text--sm"><tspan x="148" dy="0">Premium-request billing</tspan><tspan x="148" dy="14">begins on github.com</tspan></text>

    <line x1="324" y1="130" x2="324" y2="162" class="ghd-tick" />
    <circle cx="324" cy="130" r="7" class="ghd-box ghd-box--accent" />
    <text x="324" y="180" text-anchor="middle" class="ghd-text ghd-text--title ghd-text--accent">Aug 1, 2025</text>
    <text x="324" y="200" text-anchor="middle" class="ghd-text ghd-text--sm"><tspan x="324" dy="0">Same billing extends</tspan><tspan x="324" dy="14">to GHE.com</tspan></text>

    <line x1="500" y1="98" x2="500" y2="130" class="ghd-tick" />
    <circle cx="500" cy="130" r="7" class="ghd-box ghd-box--accent" />
    <text x="500" y="48" text-anchor="middle" class="ghd-text ghd-text--title ghd-text--accent">Nov 1, 2025</text>
    <text x="500" y="68" text-anchor="middle" class="ghd-text ghd-text--sm"><tspan x="500" dy="0">Spark + cloud agent</tspan><tspan x="500" dy="14">get dedicated SKUs</tspan></text>

    <line x1="676" y1="130" x2="676" y2="162" class="ghd-tick" />
    <circle cx="676" cy="130" r="10" class="ghd-box ghd-box--danger" />
    <text x="676" y="180" text-anchor="middle" class="ghd-text ghd-text--title ghd-text--danger">Jun 1, 2026</text>
    <text x="676" y="200" text-anchor="middle" class="ghd-text ghd-text--sm"><tspan x="676" dy="0">UBB launches  ·  code</tspan><tspan x="676" dy="14">review fixed at 13×</tspan></text>

    <line x1="852" y1="98" x2="852" y2="130" class="ghd-tick" />
    <circle cx="852" cy="130" r="7" class="ghd-box ghd-box--accent" />
    <text x="852" y="48" text-anchor="middle" class="ghd-text ghd-text--title ghd-text--accent">Sep 1, 2026</text>
    <text x="852" y="68" text-anchor="middle" class="ghd-text ghd-text--sm"><tspan x="852" dy="0">Promotional AI</tspan><tspan x="852" dy="14">allowances end</tspan></text>
  </svg>
  <figcaption class="ghd__cap">UBB rollout milestones — Jun 1, 2026 is the cutover.</figcaption>
</figure>

## Who is affected

- **Enterprise / billing admins.** You have new dials (budgets, cost centers, **user-level budgets** — *ULBs* throughout this workshop) and new responsibilities (set them up correctly, communicate them downstream).
- **FinOps leads.** Chargeback / showback finally has real per-team line items via cost centers.
- **Org owners.** Can set org-scope budgets (capped by enterprise budgets — they cannot relax them).
- **Developers.** May see in-product banners and may be hard-stopped by a user-level budget. The good news: you can also see your own credit consumption at `github.com/settings/billing` and pace yourself.

## The billing cycle

<figure class="ghd">
  <svg viewBox="0 0 980 280" class="ghd__svg" role="img" aria-label="Monthly billing cycle: month starts, pool refills, usage flows, alerts and hard stops">
    <defs>
      <marker id="ah-c1a" markerWidth="10" markerHeight="10" refX="9" refY="5" orient="auto"><path d="M0,0 L9,5 L0,10 z" class="ghd-arrow" /></marker>
      <marker id="ah-c1b" markerWidth="10" markerHeight="10" refX="9" refY="5" orient="auto"><path d="M0,0 L9,5 L0,10 z" class="ghd-arrow--accent" /></marker>
      <marker id="ah-c1c" markerWidth="10" markerHeight="10" refX="9" refY="5" orient="auto"><path d="M0,0 L9,5 L0,10 z" class="ghd-arrow--danger" /></marker>
    </defs>

    <rect x="20"  y="110" width="130" height="60" rx="6" class="ghd-box ghd-box--accent" />
    <text x="85"  y="136" text-anchor="middle" class="ghd-text ghd-text--title">Month starts</text>
    <text x="85"  y="155" text-anchor="middle" class="ghd-text ghd-text--muted">00:00 UTC · day 1</text>

    <rect x="200" y="110" width="160" height="60" rx="6" class="ghd-box ghd-box--success" />
    <text x="280" y="136" text-anchor="middle" class="ghd-text ghd-text--title">AI-credit pool</text>
    <text x="280" y="155" text-anchor="middle" class="ghd-text ghd-text--muted">refilled</text>

    <rect x="410" y="110" width="160" height="60" rx="6" class="ghd-box" />
    <text x="490" y="136" text-anchor="middle" class="ghd-text ghd-text--title">Usage flows</text>
    <text x="490" y="155" text-anchor="middle" class="ghd-text ghd-text--muted">through eval order</text>

    <rect x="640" y="30"  width="320" height="60" rx="6" class="ghd-box ghd-box--attention" />
    <text x="800" y="56"  text-anchor="middle" class="ghd-text ghd-text--title">75 / 90 / 100 % alerts fire</text>
    <text x="800" y="75"  text-anchor="middle" class="ghd-text ghd-text--muted">email + in-product banner</text>

    <rect x="640" y="190" width="320" height="60" rx="6" class="ghd-box ghd-box--danger" />
    <text x="800" y="216" text-anchor="middle" class="ghd-text ghd-text--title">Hard stop</text>
    <text x="800" y="235" text-anchor="middle" class="ghd-text ghd-text--muted">blocked until next cycle bump</text>

    <path d="M 150 140 L 196 140" class="ghd-edge" marker-end="url(#ah-c1a)" />
    <path d="M 360 140 L 406 140" class="ghd-edge" marker-end="url(#ah-c1a)" />
    <path d="M 570 132 C 600 132 612 60 636 60" class="ghd-edge ghd-edge--accent" marker-end="url(#ah-c1b)" />
    <path d="M 570 148 C 600 148 612 220 636 220" class="ghd-edge ghd-edge--danger" marker-end="url(#ah-c1c)" />

    <text x="175" y="132" text-anchor="middle" class="ghd-text ghd-text--sm ghd-text--muted">reset</text>
    <text x="385" y="132" text-anchor="middle" class="ghd-text ghd-text--sm ghd-text--muted">flows</text>
    <text x="600" y="96"  class="ghd-text ghd-text--sm ghd-text--attention">crosses threshold</text>
    <text x="600" y="195" class="ghd-text ghd-text--sm ghd-text--danger">hits hard stop</text>

    <text x="490" y="272" text-anchor="middle" class="ghd-text ghd-text--muted" font-style="italic">Everything resets on the 1st of each month at 00:00 UTC</text>
  </svg>
</figure>

Two things reset on the 1st of each month at `00:00:00 UTC`:

1. **Included usage quotas** — Actions minutes, Codespaces hours, AI credit pool refill.
2. **Budget spend counters and triggered-alert tracking** — so a 100 % alert that fired in May fires fresh in June if the threshold is crossed again.

What does **not** reset: budgets themselves, cost centers, ULB assignments, alert recipient lists.

## Why this matters in three sentences

1. **Cost is now controllable** — pick a number, set a budget, sleep at night.
2. **Visibility is real-time** — no more month-end surprises.
3. **The mental model is simple but layered** — Chapter 7 unpacks it. Chapter 2 next will show you the platform underneath.

## Reading time

~8 minutes.

## Coming next

[Chapter 2 · The billing platform model](/foundations/billing-platform) — the one diagram everything else refers back to.
