---
slug: /developer/working-within-limits
title: Chapter 15 — Working within limits
sidebar_label: 15 · Working within limits
description: How to get more done per AI credit — model picker tradeoffs, chat vs agent shape, batching, where credits leak, and personal budgets for self-pacing.
---

# Chapter 15 — Working within limits

If you blow through your AI credits in week 2, the fix is rarely "ask for more." It's usually "pick the right model for the job" or "fix one bad habit." This chapter covers both.

## The model picker tradeoff

Multipliers (treating these as a cost-per-prompt shorthand — real billing is token-based):

| Model | Multiplier | $/prompt @ $0.01/credit | When to reach for it |
| --- | ---: | ---: | --- |
| **GPT-5 mini** | 0.33× | **$0.003** | Default for syntax help, doc lookups, "what does this regex do?" — 90 % of everyday questions |
| **MAI-Code-1-Flash** | 0.33× | $0.003 | Same niche as GPT-5 mini — pick whichever your team standardizes on |
| **Claude Haiku 4.5** | 0.33× | $0.003 | Fast + cheap + good at lightweight code explanations |
| **Gemini 2.5 Pro** | 1× | $0.01 | Mid-range; rarely the best choice — pick mini below or Codex above |
| **GPT-5.1-Codex** / **GPT-5.3-Codex** | 3–6× | $0.03–0.06 | Multi-file refactors, writing tests across a module |
| **Claude Sonnet 4.6** | 9× | $0.09 | Sophisticated reasoning, multi-step tool use |
| **Gemini 3.5 Flash** | 14× | $0.14 | When you specifically want Gemini's reasoning style |
| **Claude Opus 4.7** | 27× | **$0.27** | Last-resort debugging — gnarly multi-file bug, architecture call |
| **GPT-5.5** | 57× | $0.57 | Genuinely hard reasoning, treat as "expensive consultation" |

**The 90/9/1 rule of thumb**: 90 % mini, 9 % Codex/Sonnet, 1 % Opus/GPT-5.5. Most developers who run out of credits use Opus for things mini would have handled.

**Auto model selection** earns a **10 % discount** on the multiplier. If you're not sure, let Copilot pick.

## Chat vs agent vs code review

Three different cost shapes:

| Mode | Cost driver | Sessions vs prompts | Cost per "task" |
| --- | --- | --- | ---: |
| **Chat (per-prompt)** | You × multiplier | Each prompt is independent | Predictable — `$0.003` to `$0.27` per turn |
| **Cloud agent session** | Per agent prompt + steering comments + tool calls | One session = many internal prompts | High variance — can be `$0.05` for a tiny fix, `$2+` for a multi-file refactor |
| **Copilot code review** | Fixed 13× per review | Every PR review or IDE review = 1 unit | `$0.13` per review |

What this means in practice:

- **Cloud agent is the easiest to overspend on** because the cost is opaque until the session completes. Set a clear scope ("refactor *this one file*"), not an open-ended one.
- **Code review's 13× multiplier accumulates fast** if you trigger it on every push. See "Where credits leak" below.
- **Chat is the most predictable** — switch your default to mini and you'll halve your spend immediately.

## Batching

Two patterns, one good and one not:

**Do — fewer, bigger prompts.** "Look at function `foo` and these three call sites — refactor for clarity, write tests, update the doc string" is one Codex prompt at 6×.

**Don't — many small prompts.** "Refactor this." Wait. "Now write tests." Wait. "Now the doc string." Wait. Same work, but you paid 3× × 3 = 18× multiplier instead of 6×, plus more context tokens.

The exception: **iterative debugging** is genuinely sequential. Don't batch a debug session — you'll burn credits chasing the wrong path.

## Where credits leak

Five common leaks, in order of how often we see them:

1. **Copilot code review on every push.** The default in some repos is "review on every push". Switch to "review on PR open + on demand" — a 5-commit feature branch goes from 5×13 = 65 credits to 13.
2. **Opus for everything.** Some developers set Opus as the default model after one impressive demo. See the 90/9/1 rule above.
3. **Cloud agent sessions left open in another browser tab.** Steering comments fired into a forgotten session still consume credits.
4. **Spark prompts for things Chat could answer.** Spark is fixed 4×. For a one-off question, mini at 0.33× is 12× cheaper.
5. **Code completions on autopilot** — wait, no, this one's *free*. Inline ghost-text completions are unmetered. Use them aggressively.

## Personal budgets

You can set your **own** SKU-level budget at the **personal scope** — without admin involvement:

1. Go to **github.com/settings/billing/budgets**.
2. New budget → Bundled AI credits → Personal scope → pick an amount that's lower than your universal ULB.
3. Monitor only, with email alerts at 75/90.

Why bother? Self-pacing. Personal budgets are how you find out you're a heavy user *before* your admin does. Lower the amount until the 75 % alert lands in week 3 — that's your sweet spot.

## A worked rebuild

If your daily spend is `$5+/day` and you're hitting your ULB:

| Behavior change | Estimated daily savings |
| --- | --- |
| Move Chat default from Opus → Auto / mini | `$2–4` |
| Switch code review trigger from "every push" → "PR open + on-demand" | `$0.30–1` per active PR |
| Set agent session scope before starting (not open-ended) | `$0.50–2` per session |
| Move "look this up for me" questions to a web search | `$0.30/day` |
| Use included models (Auto / mini) for syntax help | `$0.50–1/day` |

Total per developer per day: easily `$3–6` recovered without touching real engineering work.

## Reading time

~10 minutes.

## Coming next

You've finished **Part 5 · Developer track**. From here:

- [Part 6 · Lab B](/labs/lab-b-runaway-agent) — feel a runaway agent burning through a ULB in 2 clicks.
- [Part 7 · Appendix B — FAQ](/reference/appendix-b-faq) — the 20 most-asked questions.
