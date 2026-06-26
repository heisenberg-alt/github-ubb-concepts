import type {Product, Sku} from './types';

/**
 * Illustrative product + SKU catalog used by the teaching simulator only.
 *
 * Pricing notes:
 *   - Under UBB (post-June 1, 2026): 1 AI credit = $0.01 USD.
 *   - Real UBB cost per AI-credit interaction is token-based:
 *       (tokens consumed) -> AI credits -> USD.
 *     The `modelMultiplier` below is a **teaching abstraction** that estimates
 *     credits per prompt. Real UBB uses token-based pricing, not multipliers.
 *     Values match the LEGACY request-based billing model (still in effect for
 *     Copilot Pro / Pro+ annual subscribers who did not migrate to UBB). We
 *     reuse them here as a familiar shorthand for "this model is expensive".
 *   - All rates here are illustrative. Check the official docs for current
 *     numbers before quoting them to a customer.
 */

const CREDIT_USD = 0.01;

export const PRODUCTS: Product[] = [
  {
    id: 'copilot-premium',
    name: 'Copilot premium  ·  AI credits',
    isAiCredits: true,
    skus: [
      {
        id: 'copilot-premium.gpt5-mini',
        productId: 'copilot-premium',
        name: 'Chat / IDE — GPT-5 mini (0.33×)',
        unit: 'credit',
        ratePerUnitUsd: CREDIT_USD,
        modelMultiplier: 0.33,
      },
      {
        id: 'copilot-premium.gpt5-codex',
        productId: 'copilot-premium',
        name: 'Chat / IDE — GPT-5.3-Codex (6×)',
        unit: 'credit',
        ratePerUnitUsd: CREDIT_USD,
        modelMultiplier: 6,
      },
      {
        id: 'copilot-premium.sonnet',
        productId: 'copilot-premium',
        name: 'Chat / IDE — Claude Sonnet 4.6 (9×)',
        unit: 'credit',
        ratePerUnitUsd: CREDIT_USD,
        modelMultiplier: 9,
      },
      {
        id: 'copilot-premium.opus',
        productId: 'copilot-premium',
        name: 'Chat / IDE — Claude Opus 4.7 (27×)',
        unit: 'credit',
        ratePerUnitUsd: CREDIT_USD,
        modelMultiplier: 27,
      },
      {
        id: 'copilot-premium.code-review',
        productId: 'copilot-premium',
        name: 'Copilot code review (13×)',
        unit: 'credit',
        ratePerUnitUsd: CREDIT_USD,
        modelMultiplier: 13,
      },
    ],
  },
  {
    id: 'copilot-cloud-agent',
    name: 'Copilot cloud agent  ·  AI credits',
    isAiCredits: true,
    skus: [
      {
        id: 'copilot-cloud-agent.session-codex',
        productId: 'copilot-cloud-agent',
        name: 'Agent prompt — GPT-5.3-Codex (6×)',
        unit: 'credit',
        ratePerUnitUsd: CREDIT_USD,
        modelMultiplier: 6,
      },
    ],
  },
  {
    id: 'spark',
    name: 'Spark  ·  AI credits',
    isAiCredits: true,
    skus: [
      {
        id: 'spark.prompt',
        productId: 'spark',
        name: 'Spark prompt (4× — legacy rate)',
        unit: 'credit',
        ratePerUnitUsd: CREDIT_USD,
        modelMultiplier: 4,
      },
    ],
  },
  {
    id: 'actions',
    name: 'GitHub Actions',
    isAiCredits: false,
    skus: [
      {id: 'actions.linux-2core', productId: 'actions', name: 'Linux 2-core minute', unit: 'minute', ratePerUnitUsd: 0.008},
      {id: 'actions.linux-96core', productId: 'actions', name: 'Linux 96-core minute', unit: 'minute', ratePerUnitUsd: 0.384},
      {id: 'actions.windows-2core', productId: 'actions', name: 'Windows 2-core minute', unit: 'minute', ratePerUnitUsd: 0.016},
      {id: 'actions.storage', productId: 'actions', name: 'Actions storage', unit: 'GB-month', ratePerUnitUsd: 0.25},
    ],
  },
  {
    id: 'codespaces',
    name: 'Codespaces',
    isAiCredits: false,
    skus: [
      {id: 'codespaces.4core', productId: 'codespaces', name: '4-core compute hour', unit: 'hour', ratePerUnitUsd: 0.18},
      {id: 'codespaces.storage', productId: 'codespaces', name: 'Codespaces storage', unit: 'GB-month', ratePerUnitUsd: 0.07},
    ],
  },
  {
    id: 'packages',
    name: 'GitHub Packages',
    isAiCredits: false,
    skus: [
      {id: 'packages.bandwidth', productId: 'packages', name: 'Packages data transfer', unit: 'GB',       ratePerUnitUsd: 0.50},
      {id: 'packages.storage',   productId: 'packages', name: 'Packages storage',       unit: 'GB-month', ratePerUnitUsd: 0.25},
    ],
  },
  {
    id: 'git-lfs',
    name: 'Git Large File Storage',
    isAiCredits: false,
    skus: [
      {id: 'git-lfs.bandwidth', productId: 'git-lfs', name: 'Git LFS data transfer', unit: 'GB',       ratePerUnitUsd: 0.0875},
      {id: 'git-lfs.storage',   productId: 'git-lfs', name: 'Git LFS storage',       unit: 'GB-month', ratePerUnitUsd: 0.07},
    ],
  },
  {
    id: 'ghas-code-security',
    name: 'GitHub Code Security',
    isAiCredits: false,
    skus: [
      {
        id: 'ghas-code-security.committer',
        productId: 'ghas-code-security',
        name: 'Active committer',
        unit: 'committer-month',
        ratePerUnitUsd: 30,
      },
    ],
  },
  {
    id: 'ghas-secret-protection',
    name: 'GitHub Secret Protection',
    isAiCredits: false,
    skus: [
      {
        id: 'ghas-secret-protection.committer',
        productId: 'ghas-secret-protection',
        name: 'Active committer',
        unit: 'committer-month',
        ratePerUnitUsd: 19,
      },
    ],
  },
];

export function findSku(skuId: string): {product: Product; sku: Sku} | undefined {
  for (const product of PRODUCTS) {
    const sku = product.skus.find((s) => s.id === skuId);
    if (sku) return {product, sku};
  }
  return undefined;
}
