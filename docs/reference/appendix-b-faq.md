---
slug: /reference/appendix-b-faq
title: Appendix B — FAQ
sidebar_label: B · FAQ
description: 25 most-asked customer questions about UBB, budgets, cost centers, and AI credits.
---

# Appendix B — FAQ

Grouped by topic. Each answer is short on purpose — long answers live in the chapters linked at the end.

## Plans & licensing

**Q: Did my existing volume / prepaid licenses convert automatically?**
A: No. If you signed before June 1 2026 on a prepaid / volume agreement, you stay on the old model until renewal. At renewal you can choose to switch to UBB.

**Q: What happens at renewal if I want to stay on volume?**
A: That option is still available for GitHub Enterprise licenses. Your AE will give you the conversion math. You give up some of the per-user UBB controls (ULBs).

**Q: I have GHEC + GHES. How do licenses work?**
A: Unique-user licensing. The same user is counted once across all your deployments regardless of how many orgs / instances they touch.

## AI credits & Copilot

**Q: What happened to premium requests?**
A: Replaced by AI credits on June 1 2026 for UBB customers. The legacy request model is still in effect for Copilot Pro / Pro+ annual subscribers who opted not to migrate. See [Appendix C](/reference/appendix-c-legacy-migration).

**Q: Why is Copilot code review 13×?**
A: It runs a heavyweight pass over the diff plus surrounding context. The 13× multiplier became fixed on June 1 2026 regardless of underlying model.

**Q: What's the difference between Spark, Copilot chat, and Copilot cloud agent SKUs?**
A: All three consume AI credits but are billed as separate SKUs so you can budget them independently. Spark is for app prototyping (fixed 4×), cloud agent is for autonomous coding tasks (one-credit-per-prompt × model multiplier), Copilot premium covers everything else.

**Q: Are code completions metered?**
A: No. Inline ghost-text completions and next-edit suggestions are unlimited on every paid plan. Only premium-model interactions are billed in AI credits.

**Q: What's the pool size?**
A: 1,900 credits/user/month on Copilot Business, 3,900 on Enterprise. Existing customers get 3,000 / 7,000 through Sep 1 2026.

**Q: If I add seats mid-cycle, does the pool grow?**
A: Yes, immediately. Removing seats mid-cycle does not shrink the pool — it shrinks next cycle.

**Q: Why doesn't the AI credit pool depletion fire an included-usage alert?**
A: Included-usage alerts cover 8 specific products (Actions / Codespaces / Packages / LFS — minutes/hours/bandwidth/storage). AI credits are tracked by your AI credit budgets instead — set a monitor-only enterprise budget to get equivalent warnings.

## Budgets

**Q: Why didn't my budget block usage when it hit 100 %?**
A: You either didn't enable *Stop usage when budget limit is reached*, or the budget is a GHAS SKU budget with *Limit usage* (which only blocks new enablement, not metered spend). See [Ch 9](/budgets/alerts-hard-stops).

**Q: Why can I see two budgets fire alerts for the same usage event?**
A: A single event can count toward multiple budgets if they all match its scope. This is by design — the same Copilot prompt counts toward your ULB *and* your org budget *and* the enterprise spending limit. See [Ch 7](/budgets/budgets-101).

**Q: Can I have multiple budgets at the same scope?**
A: Yes, but be careful — overlapping product + SKU budgets at the same scope is the documented anti-pattern (AP1 in [Ch 10](/budgets/patterns-anti-patterns)).

**Q: User-level budget vs spending limit — what's the difference?**
A: ULBs control per-user consumption (across pool + metered, always hard-stop). Spending limit caps total enterprise metered overage (across all users, only hard-stops if you enable it).

**Q: A user got blocked but the enterprise budget has capacity — why?**
A: "Lowest remaining headroom wins." Their ULB ran out first. See [Ch 7](/budgets/budgets-101).

**Q: I deleted a budget and now spend is uncapped — what happened?**
A: Deleting a budget removes its enforcement. Other budgets may still cap the same scope, or the enterprise spending limit may. There is no soft-delete.

**Q: Is there a limit on how many budgets I can have?**
A: Yes — **10,000 budgets per account** is the documented ceiling. In practice you'll hit operational complexity long before this.

**Q: I created a budget mid-cycle. Why did I still exceed it this month?**
A: A new budget only counts usage from its creation date forward. If the team was already burning when you created the budget, you may exceed it in the first cycle even with *Stop usage* on. From the second cycle onward, the budget behaves as expected.

## Cost centers

**Q: Can a repo belong to two cost centers?**
A: No. A repo's cost center is derived from its org's cost center (one CC per org). You can override at the user level — assign a specific user directly to a CC to override their org-derived assignment.

**Q: Can a cost center span multiple orgs?**
A: Yes — that's the primary use case. One Engineering CC can contain `firmware`, `mobile-app`, and `web` orgs.

**Q: What is cost-center exclusion?**
A: A flag that marks the CC's metered spend to not count against the enterprise spending limit. Used for groups with separate funding (R&D, vendor cost centers).

## Reporting

**Q: Where is the CSV?**
A: **Settings → Billing → Usage** → **Get usage report**. It's emailed to you (plus any other recipients you add) within a few minutes.

**Q: Why does the Usage page show a different number than the invoice?**
A: The Usage page shows real-time meter events; the invoice applies discounts and any negotiated rate adjustments. Reconcile using the CSV's `Gross amount` + `Discount amount` = `Net amount` columns.

**Q: How do I see who consumed the most AI credits?**
A: Usage page → switch the "By" pivot to *User*. Or pull the CSV and `GROUP BY username`.

## Errors & blocks

**Q: A developer is blocked but the enterprise budget has capacity — why?**
A: ULB exhausted (see "Lowest remaining headroom wins" above), or a stale cached state in their IDE — have them restart their Copilot extension first.

**Q: My applier script returns `HTTP 400: Missing required fields: budget_entity_name` when creating a user-scoped budget — why?**
A: Documented API quirk. For user-scoped budgets you must send **`budget_entity_name: ""`** (empty string) in addition to the `user` field. See [Appendix A · Budget request body](/reference/appendix-a-rest-quickref).

**Q: Can a developer self-unblock?**
A: No. Either an admin raises a budget, or they wait for the next billing cycle reset. They can keep using included models and inline completions in the meantime.

**Q: What about retroactive billing for blocked requests?**
A: There is none. A blocked request is genuinely not charged — see the regression test in the simulator engine at `src/sim/engine.test.ts` (“records 75/90/100 threshold alerts on the same event that blocks”).

## Migration & legacy

**Q: I'm on Copilot Pro annual — should I migrate to UBB?**
A: Depends on volume. If you're a heavy premium-model user, UBB is usually cheaper. If you're a light user who fits comfortably in 300 / 1,500 requests, the legacy plan is simpler. See [Appendix C](/reference/appendix-c-legacy-migration).

**Q: My old premium-request budgets auto-converted. Do I need to do anything?**
A: They were converted at the equivalent USD value, but the mental model changed (credits vs requests). Walk through [Ch 4](/money-mechanics/ai-credits) to make sure the converted budgets still match your intent.

## Anything else

If your question isn't here, file an issue on the workshop repo or pull the live docs:

- [GitHub Billing docs](https://docs.github.com/en/billing)
- [Copilot billing reference](https://docs.github.com/en/copilot/reference/copilot-billing)
- [Budgets for usage-based billing](https://docs.github.com/en/copilot/concepts/billing/budgets-for-usage-based-billing)
