---
slug: /reference/appendix-a-rest-quickref
title: Appendix A — REST quick reference
sidebar_label: A · REST quick reference
description: One-page lookup for the public REST API endpoints used throughout the workshop — usage, budgets, GHAS active committers. Shapes verified against the live GitHub docs.
---

# Appendix A — REST quick reference

:::caution Endpoints evolve
Shapes below are verified against the [GitHub REST API for billing](https://docs.github.com/en/rest/billing) at workshop publish time. Always cross-check before committing to production code.
:::

:::info Scope of this appendix
Only **organization-scoped** budget endpoints are publicly documented in the REST API. Cost-center and spending-limit management currently live in the UI only. Enterprise-level usage endpoints exist on the [enterprise admin](https://docs.github.com/en/rest/enterprise-admin/billing) namespace; this appendix covers the verified ones.
:::

## Standard headers

All billing endpoints accept and return JSON. Every call should include:

```http
Authorization: Bearer <YOUR-TOKEN>
Accept: application/vnd.github+json
X-GitHub-Api-Version: 2026-03-10
```

For brevity the curl examples below omit `Accept` and the version header.

## Authentication

| Endpoint family | Required role / permission |
| --- | --- |
| Org budgets (read or write) | Organization admin or billing manager |
| Org usage endpoints | Administrator of an org within an enterprise, or an organization account admin |
| User usage endpoints | The authenticated user (own data only) |
| GHAS active committers | Same as org budgets |

A **fine-grained PAT** scoped to *Organization → Administration* (read or read+write) is the simplest credential. **GitHub Apps** work too with equivalent installation permissions.

---

## Usage endpoints

GitHub exposes **four separate usage endpoints per scope** — pick the one that matches the shape of data you need.

### Organization scope

```http
GET /organizations/{org}/settings/billing/usage
GET /organizations/{org}/settings/billing/usage/summary       # public preview
GET /organizations/{org}/settings/billing/ai_credit/usage
GET /organizations/{org}/settings/billing/premium_request/usage
```

**Query parameters** (all optional unless noted):

| Param | Type | Notes |
| --- | --- | --- |
| `year` | int | Default = current year |
| `month` | int | 1–12; default = current month |
| `day` | int | 1–31 |
| `user` | string | Filter to one user's consumption (AI credit / premium request only) |
| `repository` | string | `owner/repo` format (`usage/summary` endpoint) |
| `product` | string | e.g. `copilot`, `actions` |
| `sku` | string | SKU filter (`usage/summary`) |
| `model` | string | Filter to a single model (`ai_credit`, `premium_request`) |

**Example — pull a month of total usage:**

```bash
curl -L -H "Authorization: Bearer $GH_TOKEN" \
  "https://api.github.com/organizations/octo/settings/billing/usage?year=2026&month=6"
```

**Response (`/usage`) — one object per billable event:**

```json
{
  "usageItems": [
    {
      "date": "2026-06-15",
      "product": "copilot",
      "sku": "copilot_premium_request",
      "quantity": 12,
      "unitType": "credit",
      "pricePerUnit": 0.01,
      "grossAmount": 0.12,
      "discountAmount": 0.0,
      "netAmount": 0.12,
      "organizationName": "octo",
      "repositoryName": "octo/storefront"
    }
  ]
}
```

### User scope (own data only)

Same four endpoints, replace org with username:

```http
GET /users/{username}/settings/billing/usage
GET /users/{username}/settings/billing/usage/summary
GET /users/{username}/settings/billing/ai_credit/usage
GET /users/{username}/settings/billing/premium_request/usage
```

Only the *authenticated user* can call these for their own account, and only when the Copilot license is billed directly to them (not when it flows through an org or enterprise).

### Data window

All usage endpoints return up to **24 months** of historical data.

---

## Budget endpoints

All five operations live under one path on the organization:

```http
GET    /organizations/{org}/settings/billing/budgets
POST   /organizations/{org}/settings/billing/budgets
GET    /organizations/{org}/settings/billing/budgets/{budget_id}
PATCH  /organizations/{org}/settings/billing/budgets/{budget_id}
DELETE /organizations/{org}/settings/billing/budgets/{budget_id}
```

### List budgets

Query parameters:

| Param | Type | Notes |
| --- | --- | --- |
| `page` | int | Default 1 |
| `per_page` | int | Max 100; default 10 |
| `scope` | enum | Filter by `enterprise`, `organization`, `repository`, `cost_center`, `multi_user_customer`, or `user` |
| `user` | string | Filter consumed-amount details by user login |

```bash
curl -L -H "Authorization: Bearer $GH_TOKEN" \
  "https://api.github.com/organizations/octo/settings/billing/budgets?scope=cost_center&per_page=100"
```

### Create budget

```bash
curl -L -X POST -H "Authorization: Bearer $GH_TOKEN" \
  -H "Content-Type: application/json" \
  "https://api.github.com/organizations/octo/settings/billing/budgets" \
  -d '{
    "budget_amount": 500,
    "prevent_further_usage": true,
    "budget_scope": "organization",
    "budget_entity_name": "",
    "budget_type": "ProductPricing",
    "budget_product_sku": "actions",
    "budget_alerting": {
      "will_alert": true,
      "alert_recipients": ["admin"]
    }
  }'
```

### Budget request body — field reference

| Field | Type | Notes |
| --- | --- | --- |
| `budget_amount` | integer | Whole dollars. For license-based products, a license count. |
| `prevent_further_usage` | boolean | The "Stop usage when budget limit is reached" toggle. **Must be `true`** for `user` and `multi_user_customer` scopes. |
| `budget_scope` | enum | `organization` · `repository` · `cost_center` · `multi_user_customer` · `user` |
| `budget_entity_name` | string | Identifier for the scoped entity. **For `user` scope, send `""` (empty string) or you get `HTTP 400: Missing required fields: budget_entity_name`.** See [Appendix B FAQ](/reference/appendix-b-faq) — this is a documented quirk. |
| `budget_type` | enum | `ProductPricing` (whole product) · `SkuPricing` (one SKU) · `BundlePricing` (covers all AI-credit SKUs together) |
| `budget_product_sku` | string | The product or SKU identifier. Examples: `actions`, `actions_linux`, `packages`, `ai_credits` (use this literal string for `BundlePricing`). |
| `user` | string | **Required when `budget_scope=user`.** The GitHub username the budget applies to. |
| `budget_alerting.will_alert` | boolean | Enables the 75 / 90 / 100 % threshold alerts. |
| `budget_alerting.alert_recipients` | string[] | List of user logins who receive the alerts. |

### Example — per-user AI credit budget

The documented gotcha: **user-scoped budgets need both `user` AND `budget_entity_name: ""`**. The doc itself notes "If you omit `budget_entity_name`, the API returns HTTP 400."

```json
{
  "budget_amount": 30,
  "prevent_further_usage": true,
  "budget_scope": "user",
  "budget_entity_name": "",
  "budget_type": "BundlePricing",
  "budget_product_sku": "ai_credits",
  "budget_alerting": {
    "will_alert": false,
    "alert_recipients": []
  },
  "user": "USERNAME"
}
```

### Update budget

```bash
curl -L -X PATCH -H "Authorization: Bearer $GH_TOKEN" \
  -H "Content-Type: application/json" \
  "https://api.github.com/organizations/octo/settings/billing/budgets/BUDGET_ID" \
  -d '{ "budget_amount": 1000 }'
```

Same body schema as Create (all fields optional except whatever you're changing).

### Delete budget

```bash
curl -L -X DELETE -H "Authorization: Bearer $GH_TOKEN" \
  "https://api.github.com/organizations/octo/settings/billing/budgets/BUDGET_ID"
```

:::danger Deleting a budget removes its enforcement
Other budgets at related scopes may still cap the same usage; the enterprise spending limit is the last line of defense.
:::

---

## GHAS active committers

```http
GET /orgs/{org}/settings/billing/advanced-security
  ?advanced_security_product=code_security|secret_protection
  &per_page=100&page=1
```

Note `/orgs/` not `/organizations/` on this endpoint — the URL prefix is inconsistent across the billing surface.

The `advanced_security_product` query param is **required** for orgs that buy GitHub Code Security or GitHub Secret Protection as standalone products; omit it on bundled GHAS plans.

```bash
curl -L -H "Authorization: Bearer $GH_TOKEN" \
  "https://api.github.com/orgs/octo/settings/billing/advanced-security?advanced_security_product=code_security"
```

Response highlights:

```json
{
  "total_advanced_security_committers": 612,
  "total_count": 84,
  "maximum_advanced_security_committers": 1000,
  "purchased_advanced_security_committers": 700,
  "repositories": [
    {
      "name": "octo/payments",
      "advanced_security_committers": 23,
      "advanced_security_committers_breakdown": [
        { "user_login": "mona", "last_pushed_date": "2026-06-12", "last_pushed_email": "mona@octo" }
      ]
    }
  ]
}
```

Each distinct user login is counted as a single Advanced Security seat across all repos; `total_advanced_security_committers` is **not** the sum of `advanced_security_committers` per row.

---

## Not covered by the public REST API

The following are UI-only at the time of writing (June 2026):

| Capability | Where to do it |
| --- | --- |
| Create / update / delete **cost centers** | Settings → Billing → Cost centers (in the UI) |
| Assign orgs or users to a cost center | Same — UI only |
| Set or update the **enterprise spending limit** | Settings → Billing → Spending limit |
| Enable **cost-center exclusion** | Same — UI only |
| Enterprise-level budgets (create / update / delete) | The org-level budget endpoints recognize `enterprise` as a valid `budget_scope` filter on `GET`, but management of enterprise-scope budgets is currently UI-only |

If you need to scale these to many enterprises, your applier script will need a bootstrap step that calls the UI's underlying internal API or relies on Terraform-style "import existing" semantics — handle with care.

---

## Rate limits

Billing endpoints share GitHub's standard REST rate limits:

| Credential | Rate limit |
| --- | ---: |
| Fine-grained PAT | 5,000 requests / hour |
| GitHub App installation token | 12,500 requests / hour |
| Secondary rate limits | Back off on `403` when `X-RateLimit-Remaining` headers are exhausted |

A daily reporting pull (Ch 12) calls one usage endpoint per scope — well inside any of the above.

---

## Reading time

~12 minutes.

## Where this is used

- [Chapter 12 · Reporting & exports](/admin/reporting) — daily-pull pattern
- [Lab D · Budgets as code (stretch)](/labs/lab-d-budgets-as-code) — applier script
- [Appendix B · FAQ](/reference/appendix-b-faq) — the `budget_entity_name` quirk
