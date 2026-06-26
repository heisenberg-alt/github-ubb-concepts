// Domain model for the GitHub UBB simulator.
// All monetary values are USD. Costs on MeterEvent are pre-computed by the
// caller (control panel / scenario script); the engine does not re-price.

export type ProductId =
  | 'copilot-premium'
  | 'copilot-cloud-agent'
  | 'spark'
  | 'actions'
  | 'codespaces'
  | 'packages'
  | 'git-lfs'
  | 'ghas-code-security'
  | 'ghas-secret-protection';

export type SkuId = string;

export interface Sku {
  id: SkuId;
  productId: ProductId;
  name: string;
  unit: string;
  ratePerUnitUsd: number;
  modelMultiplier?: number;
}

export interface Product {
  id: ProductId;
  name: string;
  isAiCredits: boolean;
  skus: Sku[];
}

export type Scope =
  | {kind: 'enterprise'}
  | {kind: 'organization'; orgId: string}
  | {kind: 'repository'; orgId: string; repoId: string}
  | {kind: 'costCenter'; costCenterId: string}
  | {kind: 'user'; userId: string};

export type BudgetType = 'product' | 'sku' | 'aiCreditsBundle';

export type EnforcementMode = 'monitorOnly' | 'stopUsage' | 'limitUsage';

export interface Budget {
  id: string;
  name: string;
  type: BudgetType;
  targetProductId?: ProductId;
  targetSkuId?: SkuId;
  scope: Scope;
  amountUsd: number;
  enforcement: EnforcementMode;
  alertThresholds: number[];
  alertRecipients: string[];
  currentSpendUsd: number;
  triggeredAlertsAt: number[];
}

export interface Organization {
  id: string;
  name: string;
  costCenterId?: string;
  memberIds: string[];
}

export interface CostCenter {
  id: string;
  name: string;
  orgIds: string[];
  /** Excluded from the enterprise spending limit (R&D / sandbox carve-outs). */
  spendingLimitExcluded?: boolean;
}

export interface User {
  id: string;
  login: string;
  name: string;
}

export interface Enterprise {
  id: string;
  name: string;
  spendingLimitUsd?: number;
  orgs: Organization[];
  costCenters: CostCenter[];
  users: User[];
  budgets: Budget[];
}

export interface MeterEvent {
  id: string;
  timestamp: number;
  productId: ProductId;
  skuId: SkuId;
  units: number;
  costUsd: number;
  attribution: {
    userId?: string;
    orgId?: string;
    repoId?: string;
  };
  description?: string;
}

export interface SimBanner {
  id: string;
  level: 'info' | 'warning' | 'danger' | 'success';
  message: string;
  ts: number;
}

export interface SimState {
  enterprise: Enterprise;
  events: MeterEvent[];
  banners: SimBanner[];
}

export interface AlertFired {
  budgetId: string;
  threshold: number;
  newSpendUsd: number;
  amountUsd: number;
}

export type EvaluateResult =
  | {allowed: true; triggeredAlerts: AlertFired[]; matchingBudgetIds: string[]}
  | {
      allowed: false;
      blockedByBudgetId: string;
      triggeredAlerts: AlertFired[];
      matchingBudgetIds: string[];
    };
