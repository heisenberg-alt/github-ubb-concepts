---
slug: /developer/what-devs-see
title: Chapter 14 — What developers see
sidebar_label: 14 · What developers see
description: The personal Usage page, in-product banners, block screens, and what still works after a hard stop fires.
---

# Chapter 14 — What developers see

This chapter is for **developers** — what to expect when your admin has UBB budgets set up, what the banners and block screens mean, and what to do about them.

## Your personal Usage page

Go to: **github.com/settings/billing/usage**.

You see your own consumption — nothing more, nothing less. Three blocks:

| Block | What it shows |
| --- | --- |
| **Headline** | Total AI credits used this cycle · % of universal ULB if your enterprise set one · % of individual ULB if you have one |
| **By product** | One row per metered product you've touched. Most developers see Copilot premium · Copilot cloud agent · maybe Spark. |
| **By model** | Within Copilot premium, the per-model breakdown. *Where the money goes.* |

You won't see usage from other users. You won't see enterprise- or cost-center-level totals (those views require admin). If you're an org owner *and* a Copilot user, you see both — toggle scope at the top.

## What the in-product banners mean

Banners appear at the top of `github.com`, in the Copilot Chat pane, and (depending on your IDE / Copilot extension version) directly in the editor. They look like this:

```
[INFO]     You've used 75% of your Copilot AI credits this cycle.
           ($75 of $100. Resets July 1.)

[WARNING]  You've used 90% of your Copilot AI credits this cycle.
           Consider switching to a lower-cost model for routine work.

[BLOCKED]  You've reached 100% of your Copilot AI credits.
           Premium-model Copilot features are paused until July 1 or your admin raises your budget.
```

A few things to know:

- **The banner names the budget that fired**, not all budgets. If your enterprise *and* your CC *and* your user-level all have budgets, only the one closest to firing is named.
- **You can dismiss the banner**, but it reappears at the next threshold.
- **The 100 % banner is sticky** — it doesn't go away on dismiss until either the cycle resets or your admin raises the cap.

## The block screen

When a prompt is denied, Copilot replaces the response area with a block message:

```
AI credit budget limit reached

Your Copilot AI credit budget has been exhausted for this cycle.

What still works:
  • Code completions and next-edit suggestions
  • Copilot Chat using included models (Auto / GPT-5 mini)
  • Reading the conversation history

What's paused until July 1 or a budget bump:
  • Chat with premium models (Claude Sonnet, Opus, etc.)
  • Copilot code review
  • Copilot cloud agent sessions
  • Spark

Need more? Ask your billing admin to raise the budget.
```

The block is per-user, not per-org — your teammates aren't affected by your block.

## What still works after a block

Even at 100 %, you keep:

| Feature | Why |
| --- | --- |
| **Code completions** (inline ghost text) | Not billed in AI credits — included in every paid plan |
| **Next-edit suggestions** | Same — not metered |
| **Chat with included models** (Auto / GPT-5 mini if Auto picks it) | Included models are subject to rate-limiting, not credit-spend |
| **Reading past chat history** | Read-only, no model call |

What doesn't work until reset / bump:

- Premium models in Chat
- Copilot code review (13× multiplier)
- Copilot cloud agent sessions
- Spark prompts
- Third-party coding agents

## How to ask for more budget (without being annoying)

Bad ask:

> "I'm blocked. Raise my budget."

Good ask:

> "I hit my universal ULB on 2026-06-22. Usage breakdown: 60 % cloud agent for the payments refactor, 25 % code review on PR #4321, 15 % chat. The agent work is one-off (refactor wraps this sprint). Can I get a one-time 2× bump for the rest of June? I'll move to Sonnet for everyday chat after."

The pattern: **(1) when, (2) what you used it for, (3) one-off vs ongoing, (4) one specific behavior you'll change.** Admins can act on this in 90 seconds. Without it, you're a ticket.

## Try it — see the same data from the admin side

The simulator's **Usage** tab in [Ch 7 · Budgets 101](/budgets/budgets-101) shows the same table shape — but at the enterprise scope. The personal version at `github.com/settings/billing/usage` is the same view filtered to just you.

## Reading time

~8 minutes.

## Coming next

[Chapter 15 · Working within limits](/developer/working-within-limits) — how to get more done per credit (model picker, batching, where credits leak).
