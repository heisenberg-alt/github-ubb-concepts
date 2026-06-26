---
slug: /reference/appendix-d-glossary
title: Appendix D — Full glossary
sidebar_label: D · Full glossary
description: Every term used in the workshop, defined alphabetically with a cross-link to the chapter where it first appears.
---

# Appendix D — Full glossary

Alphabetical. For the lightweight cheat-sheet version, see [Chapter 3 · Glossary & cheat sheet](/foundations/glossary).

| Term | Definition | First appears |
| --- | --- | --- |
| **Active committer** | A user who has pushed at least one commit to a repo with a given GHAS SKU enabled, within the last 90 days (rolling). Counted per SKU. | [Ch 6](/money-mechanics/ghas-active-committers) |
| **AI credit** | The UBB billing unit for Copilot. `1 credit = $0.01 USD`. Calculated from input + output + cached tokens × per-token model rate. | [Ch 4](/money-mechanics/ai-credits) |
| **Alert recipient** | An email address that receives a budget's 75 / 90 / 100 % threshold alerts. Configured per-budget. | [Ch 9](/budgets/alerts-hard-stops) |
| **Alert threshold** | A percentage (75, 90, 100) at which a budget fires an alert. Each threshold fires at most once per billing cycle per budget. | [Ch 9](/budgets/alerts-hard-stops) |
| **Auto model selection** | Lets Copilot pick the model in Chat / CLI / cloud agent. Earns a 10 % discount on the multiplier. | [Ch 4](/money-mechanics/ai-credits) |
| **Billing manager** | An enterprise role with access to billing settings but not to org-level resources. | [Ch 11](/admin/day-1-setup) |
| **Billing platform** | The pipeline: entitlement → meter → aggregator → budget engine → invoice. | [Ch 2](/foundations/billing-platform) |
| **Block screen** | The in-product message a developer sees when their request is denied by a budget hard stop. | [Ch 14](/developer/what-devs-see) |
| **Bundled AI credits budget** | A budget type that caps spend across all AI-credit SKUs (Copilot premium, Spark, Copilot cloud agent). | [Ch 7](/budgets/budgets-101) |
| **Chargeback** | A FinOps model where each cost center pays for its own spend out of its own budget. | [Ch 13](/admin/finops) |
| **Code completions** | Inline ghost-text suggestions in the IDE. Unmetered — not billed in AI credits. | [Ch 4](/money-mechanics/ai-credits), [Ch 14](/developer/what-devs-see) |
| **Code review (Copilot)** | Copilot's PR / IDE review feature. Fixed 13× multiplier from Jun 1 2026. | [Ch 4](/money-mechanics/ai-credits) |
| **Cost center** | A billing group that spans one or more orgs (and optionally direct user assignments) for chargeback and scoped budgets. | [Ch 8](/budgets/cost-centers) |
| **Cost-center exclusion** | A flag marking a CC to not count against the enterprise spending limit. | [Ch 8](/budgets/cost-centers) |
| **Enforcement mode** | A budget setting that determines what happens at 100 %: `monitorOnly`, `stopUsage`, or `limitUsage` (GHAS only). | [Ch 9](/budgets/alerts-hard-stops) |
| **Enterprise account** | The top-level GitHub account that owns billing for one or more orgs. | [Ch 11](/admin/day-1-setup) |
| **Enterprise spending limit** | A cap on total metered overage across the entire enterprise. Does not cap license fees. | [Ch 3](/foundations/glossary) |
| **Entitlement check** | The first step in the billing platform — verifies the user has the license and policy permissions to perform the action. | [Ch 2](/foundations/billing-platform) |
| **FinOps** | The discipline of giving teams visibility into and authority over their cloud spend. | [Ch 13](/admin/finops) |
| **GHAS** | GitHub Advanced Security. Sold as two SKUs: **Code Security** and **Secret Protection**. | [Ch 6](/money-mechanics/ghas-active-committers) |
| **GHAS active-committer billing** | The metering model for GHAS — counts users active in a 90-day rolling window per SKU. | [Ch 6](/money-mechanics/ghas-active-committers) |
| **Hard stop** | An enforcement that blocks usage at 100 %. Always on for user-level budgets; optional on others. | [Ch 9](/budgets/alerts-hard-stops) |
| **Hypothetical spend** | A simulator concept — the spend that *would* be applied if the event is allowed. Used for alert calculations on blocked events. | (engine implementation detail) |
| **Included usage** | The portion of metered usage covered by your plan's quota — Actions minutes, Codespaces hours, AI credit pool, etc. | [Ch 5](/money-mechanics/actions-codespaces-packages-lfs) |
| **Individual ULB** | A user-level budget set for a specific user that overrides the universal default. | [Ch 7](/budgets/budgets-101) |
| **Invoiced customer** | A customer billed by invoice (vs credit card) — typically larger enterprises with a sales-led contract. | [Ch 11](/admin/day-1-setup) |
| **Limit usage** | A GHAS-only enforcement mode that blocks new repo enablement when the budget is exhausted, but does not stop metered scanning of existing protected repos. | [Ch 6](/money-mechanics/ghas-active-committers), [Ch 9](/budgets/alerts-hard-stops) |
| **Lowest remaining headroom wins** | The rule that when multiple budgets could apply to an event, the budget with the least USD remaining fires first. | [Ch 7](/budgets/budgets-101) |
| **Meter** | The component that converts a real-world action (prompt, job, scan) into a billable unit. | [Ch 2](/foundations/billing-platform) |
| **Metered product** | A product billed by usage rather than license seat (Actions, Codespaces, Copilot AI credits, etc.). | [Ch 1](/foundations/why-ubb) |
| **Model multiplier** | A pre-UBB shorthand for how expensive a model is per prompt. Still applies under legacy request-based billing; under UBB, real cost is token-based but multipliers map cleanly. | [Ch 4](/money-mechanics/ai-credits) |
| **Monitor only** | An enforcement mode where alerts fire but usage continues — no hard stop. | [Ch 9](/budgets/alerts-hard-stops) |
| **Multiplier table** | The published list of model multipliers. Subject to change. | [Ch 4](/money-mechanics/ai-credits) |
| **Organization owner** | A role with administrative access to a single org, including billing if not delegated. | [Ch 11](/admin/day-1-setup) |
| **Overage** | Spend that exceeds included usage. The portion budgets cap. | [Ch 3](/foundations/glossary) |
| **Pool (AI credit)** | The shared monthly bucket of AI credits, sized at the billing entity level (1,900 or 3,900 per user/month × seats). | [Ch 4](/money-mechanics/ai-credits) |
| **Premium request** *(legacy)* | The pre-UBB billing unit for Copilot. Replaced by AI credits on Jun 1 2026 for UBB customers. | [Appendix C](/reference/appendix-c-legacy-migration) |
| **Product-level budget** | A budget that caps spend on a whole product (e.g. *Codespaces*). | [Ch 7](/budgets/budgets-101) |
| **Repository scope** | A budget scope that only watches usage from one specific repo. | [Ch 7](/budgets/budgets-101) |
| **Showback** | A FinOps model where each cost center sees its own spend but it's all paid from one central budget. | [Ch 13](/admin/finops) |
| **SKU** | A specific billable item within a product. *Actions Linux 96-core* is a SKU within the *Actions* product. | [Ch 3](/foundations/glossary) |
| **SKU-level budget** | A budget that caps spend on one SKU within a product. | [Ch 7](/budgets/budgets-101) |
| **Spending limit** | See *Enterprise spending limit*. | [Ch 3](/foundations/glossary) |
| **Stop usage** | An enforcement mode that hard-stops metered usage at 100 %. Default off — must be explicitly enabled. | [Ch 9](/budgets/alerts-hard-stops) |
| **Threshold alert** | An alert fired when spend crosses a threshold percentage (75, 90, 100). | [Ch 9](/budgets/alerts-hard-stops) |
| **Token-based pricing** | The real UBB cost model — `input + output + cached tokens × per-token rate → AI credits`. | [Ch 4](/money-mechanics/ai-credits) |
| **Triggered alerts** | The list of thresholds that have already fired on a budget in the current cycle. Resets monthly. | [Ch 9](/budgets/alerts-hard-stops) |
| **ULB** | User-Level Budget. Per-user AI credit cap. Always hard-stops. Universal (default for all users) or Individual (per-user override). | [Ch 7](/budgets/budgets-101) |
| **Universal ULB** | A default ULB applied to every Copilot-licensed user in the enterprise. The primary tool for fair-access to the shared pool. | [Ch 7](/budgets/budgets-101) |
| **Usage-based billing (UBB)** | GitHub's billing model effective Jun 1 2026 for paid plans — metered usage with visible per-unit pricing, budgets, alerts, and hard stops. | [Ch 1](/foundations/why-ubb) |
| **Usage page** | The in-product report showing real-time meter data, available at enterprise / org / personal scopes. | [Ch 12](/admin/reporting), [Ch 14](/developer/what-devs-see) |
| **User-level scope** | A budget scope that targets one specific user. Only available for Bundled AI credits budgets. | [Ch 7](/budgets/budgets-101) |
| **Volume billing** | The pre-UBB model — pay for N licenses, regardless of how much they're used. Still available for enterprise customers at renewal. | [Ch 1](/foundations/why-ubb) |

## Reading time

~6 minutes.

## You're done

You've reached the end of the workshop. From here:

- **Bookmark this glossary** and the [REST quick reference](/reference/appendix-a-rest-quickref).
- **Schedule a Day-7 review** with your billing data (see [Ch 11](/admin/day-1-setup)).
- **Repeat the labs** with your real org names baked into the scenario seeds if you fork the workshop repo.
