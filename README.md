# GitHub UBB Concepts

A customer workshop site teaching GitHub **Usage-Based Billing (UBB)**, **Budgets**, and **Cost Centers**. Built with [Docusaurus 3](https://docusaurus.io) (TypeScript + MDX), deployed to GitHub Pages, with an embedded interactive simulator that mimics GitHub's *Billing → Budgets and alerts*, *Usage*, and *Cost centers* screens.

> This site is an independent educational simulator. It is **not** affiliated with or endorsed by GitHub, Inc. The UI shown is a teaching mockup, not the real product.

## What's in the box

- **15 chapters** across 5 parts (Foundations · Money mechanics · Budgets & cost centers · Admin track · Developer track)
- **4 hands-on labs** with embedded simulator + "Check my work" verifier
- **4 reference appendices** (REST quick-ref · FAQ · Legacy migration · Glossary)
- **Interactive simulator** — Primer-lookalike Budgets / Usage / Cost-centers screens with a control panel that fires synthetic meter events
- **Local search** — offline, no external service
- **10 unit tests** covering the budget evaluation engine

## Local development

```pwsh
npm install
npm start          # dev server at http://localhost:3000/github-ubb-concepts/
npm run build      # static build into ./build
npm run serve      # serve the production build locally
npm run typecheck  # tsc --noEmit
npm test           # vitest run — 10 engine tests
```

## Ship checklist

Use this to take the workshop from "builds locally" to "live on GitHub Pages".

### 1. Replace owner placeholders

Edit [docusaurus.config.ts](docusaurus.config.ts) — change `const ORG = 'OWNER'` to your GitHub user or org login. Adjust `const REPO` if your repo name isn't `github-ubb-concepts`.

```ts
const ORG = 'your-github-login';
const REPO = 'github-ubb-concepts';
```

### 2. Final local verification

```pwsh
npm run typecheck   # must be clean
npm test            # 10 / 10 must pass
npm run build       # ✔ Client + ✔ Server, no warnings
```

### 3. Initialize the repo and push

```pwsh
git init -b main
git add .
git commit -m "Initial commit — workshop v1"
git remote add origin https://github.com/<your-login>/github-ubb-concepts.git
git push -u origin main
```

### 4. Enable GitHub Pages (one-time)

Repo **Settings → Pages → Build and deployment**:

- **Source**: *GitHub Actions*

That's it. The first push will trigger [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) and the site goes live within a couple of minutes at `https://<your-login>.github.io/github-ubb-concepts/`.

### 5. Manual quality passes (optional but recommended)

These need a real browser, so they're not automated. Do them once before sharing the URL:

| Check | How |
| --- | --- |
| **Lighthouse** | Chrome DevTools → Lighthouse → "Performance · Accessibility · Best Practices · SEO" — target ≥ 90 on each. Hottest page to test: `/budgets/budgets-101` (simulator + Mermaid + tables) |
| **Pa11y** | `npx pa11y http://localhost:3000/github-ubb-concepts/budgets/budgets-101` — should report 0 errors |
| **Mobile** | Chrome DevTools → device mode → iPhone 12. Sidebar collapses, simulator stacks vertically. |
| **Dark mode** | Top-right toggle. Simulator banners, modal, progress bars should all render legibly. |
| **Keyboard nav** | Tab through the simulator — every interactive element gets a visible blue outline. |

## Project layout

```
docs/                MDX chapters (Parts 1-7) — 33 pages
src/css/             theme tokens (Primer-lookalike, light + dark)
src/components/sim/  interactive budget simulator + LabVerifier
src/sim/             simulator domain model + engine + scenarios + labs
static/img/          logos, diagram fallbacks
sidebars.ts          single sidebar, 7 parts
docusaurus.config.ts site config (replace OWNER before deploy)
.github/workflows/   GitHub Pages deploy workflow
vitest.config.ts     unit test config
```

## Build phase log

| Phase | What landed |
| --- | --- |
| 1 | Docusaurus scaffold, theme tokens, sidebar with all 33 stubs, Pages workflow |
| 2 | Ch 1–6 foundations & money mechanics with Mermaid diagrams + reference tables |
| 3 | Simulator core (engine + screens + ControlPanel + `<BudgetSimulator>` MDX wrapper) |
| 4 | Ch 7–10 budgets cluster with embedded scenarios + CostCentersPage screen + source-validation corrections pass |
| 5 | Labs A–D with `<LabVerifier>` + engine fix for alert-recording on blocked events |
| 6 | Ch 11–15 admin/developer tracks + Appendices A–D |
| 7 | Local search plugin, dark-mode + a11y polish, ship checklist |

## License

This is an independent educational simulator. See [LICENSE](LICENSE) if added; otherwise treat as Creative Commons BY-SA for the documentation content and MIT for the simulator code. **Not affiliated with or endorsed by GitHub, Inc.**

