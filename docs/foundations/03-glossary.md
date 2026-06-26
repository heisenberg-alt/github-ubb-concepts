---
slug: /foundations/glossary
title: Chapter 3 — Glossary & cheat sheet
sidebar_label: 3 · Glossary & cheat sheet
description: Quick-reference cards for the vocabulary of GitHub UBB. The full glossary lives in Appendix D.
---

# Chapter 3 — Glossary & cheat sheet

A compact reference for terms used everywhere in the workshop and in the GitHub UI. For the full A–Z, see [Appendix D · Full glossary](/reference/appendix-d-glossary).

## Core money & metering

| Term | What it means | Where you see it |
| --- | --- | --- |
| **AI credit** | The UBB billing unit for Copilot. `1 credit = $0.01 USD`. Computed from input + output + cached tokens, priced per-token by model. | Usage page, budget amounts (in USD), Copilot per-user view |
| **Included usage** | The portion of a metered product covered by your plan (Actions minutes, AI credit pool, GHAS committers, etc.) | Plan documentation, Usage page split |
| **Overage / metered usage** | Spend beyond included usage — the part billed at per-unit rates | Invoice line items, Budget controls |
| **Enterprise spending limit** | Cap on total **metered** overage across the whole enterprise. Does not cap license fees. | Settings → Billing → Spending limits |
| **Shared AI credit pool** | Pooled monthly AI credits across all licensed users in your billing entity. 1,900 / user / month on Copilot Business, 3,900 on Enterprise. (Promo: 3,000 / 7,000 through Sep 1 2026.) | Usage page |

## Budgets & controls

| Term | What it means | Where you see it |
| --- | --- | --- |
| **Product-level budget** | Cap on spend for one whole product (e.g. *Codespaces*) | New budget wizard → *Budget type* |
| **SKU-level budget** | Cap on one SKU within a product (e.g. *Codespaces storage*) | New budget wizard → *Budget type* |
| **Bundled AI credits budget** | Cap across all AI-credit SKUs (Copilot, Spark, cloud agent) | New budget wizard → *Budget type* |
| **ULB (User-Level Budget)** | Per-user AI credit cap. Always hard-stops. Two kinds: **Universal** (default for all licensed users) and **Individual** (per-user override). | Bundled AI credits budget with *Users* scope |
| **Cost center** | A billing group of orgs (and optionally direct user assignments) used for chargeback and scoped budgets | Settings → Billing → Cost centers |
| **Cost center exclusion** | Marks a CC to not count against the enterprise spending limit | Cost center settings |
| **Stop usage when budget limit is reached** | Hard-stop enforcement for metered cost-center / org / enterprise budgets | New budget wizard → *Enforcement* |
| **Limit usage when budget limit is reached** | **GHAS only.** Blocks *new* repo enablement; existing protected repos keep scanning. | GHAS SKU budget → *Enforcement* |

## Alerts

| Term | What it means | Where you see it |
| --- | --- | --- |
| **Budget threshold alert** | Email + in-product banner fired at 75 / 90 / 100 % of a budget | Budget settings, email |
| **Included-usage alert** | Email at 90 / 100 % of plan-included quota (separate from budget alerts) | Budgets and alerts page → *Included usage alerts* toggle |
| **Alert recipients** | List of people who get a budget's threshold emails | Per-budget setting |

## Models & multipliers

| Term | What it means | Where you see it |
| --- | --- | --- |
| **Model multiplier** | **Legacy** concept from pre-UBB request billing. Each model has a multiplier (e.g. GPT-5 mini = 0.33×, Claude Opus 4.7 = 27×). Under UBB, cost comes from token-based pricing, not multipliers. | Legacy request-based plans, teaching shorthand |
| **Token-based pricing** | The real UBB cost model. Input + output + cached tokens × per-token model rate → AI credits | Models and pricing page |
| **Auto model selection** | Lets GitHub pick the model. Earns a 10 % discount on the multiplier. | Copilot Chat model picker |

## Things people confuse

> **Don't mix these up.** Each pair gets a chapter of its own later.

| If you mean… | Don't say… |
| --- | --- |
| **Cost center budget** | …"org budget" (an org budget is a separate, narrower scope) |
| **ULB** | …"per-user limit on premium requests" (that's the legacy term) |
| **Spending limit** | …"enterprise budget" (the spending limit is the ceiling on metered overage only) |
| **Stop usage** | …"Limit usage" (only GHAS uses *Limit usage* and it means something different) |
| **AI credit** | …"premium request" (premium requests are the legacy unit; AI credits replaced them on Jun 1 2026 — Appendix C) |
| **Included usage** | …"plan quota" or "free tier" (close enough for marketing, wrong on the invoice) |

## Reading time

~6 minutes.

## Coming next

[Chapter 4 · AI credits & model multipliers](/money-mechanics/ai-credits) — the deep dive on how Copilot, Spark, and cloud agent actually meter, with the simulator live.
