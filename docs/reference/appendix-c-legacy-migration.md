---
slug: /reference/appendix-c-legacy-migration
title: Appendix C — Legacy premium requests → AI credits migration
sidebar_label: C · Legacy migration
description: Timeline, what auto-converted, what didn't, and the multiplier mapping for customers moving from request-based billing to UBB.
---

# Appendix C — Legacy premium requests → AI credits migration

## Timeline

<figure class="ghd">
  <svg viewBox="0 0 1000 260" class="ghd__svg" role="img" aria-label="Legacy-to-UBB migration timeline from Jun 2025 to Sep 2026">
    <line x1="60" y1="130" x2="940" y2="130" class="ghd-axis--strong" />
    <polygon points="940,130 932,126 932,134" class="ghd-arrow" />

    <line x1="148" y1="98" x2="148" y2="130" class="ghd-tick" />
    <circle cx="148" cy="130" r="7" class="ghd-box ghd-box--accent" />
    <text x="148" y="48" text-anchor="middle" class="ghd-text ghd-text--title ghd-text--accent">Jun 18, 2025</text>
    <text x="148" y="68" text-anchor="middle" class="ghd-text ghd-text--sm"><tspan x="148" dy="0">Premium-request billing</tspan><tspan x="148" dy="14">starts on github.com</tspan></text>

    <line x1="324" y1="130" x2="324" y2="162" class="ghd-tick" />
    <circle cx="324" cy="130" r="7" class="ghd-box ghd-box--accent" />
    <text x="324" y="180" text-anchor="middle" class="ghd-text ghd-text--title ghd-text--accent">Aug 1, 2025</text>
    <text x="324" y="200" text-anchor="middle" class="ghd-text ghd-text--sm"><tspan x="324" dy="0">Same billing extends</tspan><tspan x="324" dy="14">to GHE.com</tspan></text>

    <line x1="500" y1="98" x2="500" y2="130" class="ghd-tick" />
    <circle cx="500" cy="130" r="7" class="ghd-box ghd-box--accent" />
    <text x="500" y="48" text-anchor="middle" class="ghd-text ghd-text--title ghd-text--accent">Nov 1, 2025</text>
    <text x="500" y="68" text-anchor="middle" class="ghd-text ghd-text--sm"><tspan x="500" dy="0">Spark + cloud agent</tspan><tspan x="500" dy="14">become own SKUs</tspan></text>

    <line x1="676" y1="130" x2="676" y2="162" class="ghd-tick" />
    <circle cx="676" cy="130" r="10" class="ghd-box ghd-box--danger" />
    <text x="676" y="180" text-anchor="middle" class="ghd-text ghd-text--title ghd-text--danger">Jun 1, 2026</text>
    <text x="676" y="200" text-anchor="middle" class="ghd-text ghd-text--sm"><tspan x="676" dy="0">UBB launches  ·  code</tspan><tspan x="676" dy="14">review fixed at 13×</tspan></text>

    <line x1="852" y1="98" x2="852" y2="130" class="ghd-tick" />
    <circle cx="852" cy="130" r="7" class="ghd-box ghd-box--accent" />
    <text x="852" y="48" text-anchor="middle" class="ghd-text ghd-text--title ghd-text--accent">Sep 1, 2026</text>
    <text x="852" y="68" text-anchor="middle" class="ghd-text ghd-text--sm"><tspan x="852" dy="0">Promotional AI credit</tspan><tspan x="852" dy="14">allowances end</tspan></text>
  </svg>
  <figcaption class="ghd__cap">Request-based billing → UBB. June 1, 2026 is the cutover that auto-converted budgets at equivalent USD value.</figcaption>
</figure>

## Who is on which model today

| Plan | Default after Jun 1 2026 | Can opt out? |
| --- | --- | --- |
| **Copilot Business** | UBB (AI credits) | No |
| **Copilot Enterprise** | UBB (AI credits) | No |
| **Copilot Pro / Pro+ — monthly** | UBB (AI credits) | No |
| **Copilot Pro / Pro+ — annual** | **Legacy request-based** (kept the annual price-lock) | Yes — can switch to UBB at any time |

If you're on annual Copilot Pro / Pro+ and didn't migrate on June 1 2026, you're on the legacy plan. You don't see AI credits or the new pool model. You see premium request quotas (300 / 1,500 per month).

## What auto-converted at the migration

For Copilot Business / Enterprise customers who were on premium-request budgets, the migration converted everything **at the equivalent USD value**:

| Legacy entity | Auto-converted to | Notes |
| --- | --- | --- |
| **Premium-request budget** at any scope | **Bundled AI credits budget** at the same scope | USD amounts preserved; alert thresholds preserved; recipient lists preserved |
| **Per-user request limits** | **Individual ULBs** | The per-user request cap × $0.04 (legacy overage rate) became the USD amount |
| **Cost center memberships** | Unchanged | Cost centers and their org / user assignments carried over identically |
| **Enterprise spending limits** | Unchanged | Same USD cap; same *Stop usage* setting |
| **Alert recipients** | Unchanged | Same email distribution lists |

## What did NOT auto-convert

A few things needed manual attention. If you missed them at migration, do them now:

| Item | Why manual | What to do |
| --- | --- | --- |
| **Auto model selection 10 % discount** | New feature in UBB | Turn it on in your Copilot policies if you haven't. Saves ~10 % of model spend. |
| **Code review budget shape** | Code review is now a fixed 13× multiplier, not a separate request type | If you had a "Code review only" budget, re-create it as a SKU budget targeting `copilot-premium.code-review`. |
| **Spark + cloud agent** | These moved to dedicated SKUs on Nov 1 2025 (before UBB) but the budgets stayed on the parent product | If you want separate caps on Spark or cloud agent, create new SKU-level budgets. |
| **Universal ULB** | Doesn't exist in the legacy world | Create one. See [Ch 11 · Day-1 setup](/admin/day-1-setup) for sizing. |

## Multiplier mapping

Under legacy request-based billing, every prompt costs `1 request × model multiplier`. Under UBB, every prompt costs `(tokens × per-token rate) credits`. The multipliers in [Ch 4](/money-mechanics/ai-credits) are the same numbers in both worlds because legacy and UBB use the same model rate cards.

| Where the multiplier lives | Legacy | UBB |
| --- | --- | --- |
| Applied to | Premium-request count | AI credit count (approximately — real UBB is per-token, not per-prompt) |
| Visible to users | Yes — in the model picker label | Yes — same UI |
| Affects budget enforcement | Yes — counts against monthly request quota | Yes — counts against AI credit budget |
| Discounted by Auto model | No (didn't exist) | Yes — 10 % |

## When to switch from legacy to UBB

If you're a Copilot Pro / Pro+ annual customer, the math for switching:

| Your situation | Recommendation |
| --- | --- |
| You consistently bump up against the 300 / 1,500 monthly request cap | **Switch to UBB** — overage at $0.04/request gets expensive fast, and UBB's per-credit model gives you finer control |
| You use Copilot lightly and rarely hit the cap | **Stay on legacy** — the annual price-lock is good value |
| You use premium models almost exclusively (Opus, Sonnet) | **Switch to UBB** — your legacy cost is the request × multiplier, which adds up. UBB's per-token pricing usually wins |
| You use mostly mini / Codex models | **Stay on legacy or switch** — math is close to a wash; stay if you value the predictable annual price |

The official cost calculator is the most reliable way to decide for your specific usage shape.

## Reading time

~10 minutes.

## Coming next

[Appendix D · Full glossary](/reference/appendix-d-glossary) — every term used in the workshop, defined and cross-linked.
