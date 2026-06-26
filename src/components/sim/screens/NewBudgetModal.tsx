import React, {useState} from 'react';
import {Button} from '../atoms/Button';
import {Modal} from '../atoms/Modal';
import {useSim} from '../SimContext';
import {makeBudget} from '@site/src/sim/engine';
import {PRODUCTS} from '@site/src/sim/products';
import type {BudgetType, EnforcementMode, ProductId, Scope} from '@site/src/sim/types';
import styles from '../sim.module.css';

/**
 * Visual replica of GitHub Enterprise's "New monthly budget" page
 * at `/enterprises/<ent>/billing/budgets/new`.
 *
 * Structure matches the real form:
 *   1. Budget type   - card-radio list (AI credits / Product / SKU)
 *   2. Budget scope  - card-radio list (Enterprise / Organization / Repository / Cost center)
 *   3. Budget        - amount with $ prefix + "Stop usage" inside the same card
 *   4. Alerts        - "Receive budget threshold alerts" + recipients picker
 */

type ProductPickerEntry = {
  /** Display label as it appears in real GitHub's picker. */
  label: string;
  /** Single-letter icon placeholder for the picker avatar. */
  glyph: string;
  /**
   * Product IDs that this picker entry covers. Most entries have a single
   * underlying product; "Advanced Security" expands to both GHAS SKU
   * families, and "Copilot" expands to all 3 Copilot-family products so
   * SKU-level budgets can target any one of them.
   */
  productIds: ProductId[];
};

/** Order and labels match the real GitHub picker. */
const PICKER_ENTRIES: ProductPickerEntry[] = [
  {label: 'Actions',           glyph: 'A', productIds: ['actions']},
  {label: 'Advanced Security', glyph: 'S', productIds: ['ghas-code-security', 'ghas-secret-protection']},
  {label: 'Codespaces',        glyph: 'C', productIds: ['codespaces']},
  {label: 'Copilot',           glyph: 'C', productIds: ['copilot-premium', 'copilot-cloud-agent', 'spark']},
  {label: 'Git LFS',           glyph: 'L', productIds: ['git-lfs']},
  {label: 'Packages',          glyph: 'P', productIds: ['packages']},
];

function entryForProduct(id: ProductId): ProductPickerEntry {
  return (
    PICKER_ENTRIES.find((e) => e.productIds.includes(id)) ?? PICKER_ENTRIES[0]
  );
}

function skusForEntry(entry: ProductPickerEntry) {
  return entry.productIds.flatMap((pid) => {
    const product = PRODUCTS.find((p) => p.id === pid);
    if (!product) return [];
    // Prefix umbrella entries' SKU labels so the user can tell sub-products apart.
    const showPrefix = entry.productIds.length > 1;
    return product.skus.map((s) => ({
      ...s,
      displayName: showPrefix ? `${product.name.replace(' \u00b7  AI credits', '')} \u2014 ${s.name}` : s.name,
    }));
  });
}

function labelForProduct(id: ProductId): string {
  return entryForProduct(id).label;
}

export function NewBudgetModal({open, onClose}: {open: boolean; onClose: () => void}) {
  const {state, dispatch} = useSim();

  // (1) Budget type
  const [type, setType] = useState<BudgetType>('aiCreditsBundle');

  // Product / SKU pickers (nested inside Product-level / SKU-level cards)
  const [productId, setProductId] = useState<ProductId>('actions');
  const [skuId, setSkuId] = useState<string>('actions.linux-2core');

  // (2) Budget scope
  const [scopeKind, setScopeKind] = useState<Scope['kind']>('enterprise');
  const [scopeOrgId, setScopeOrgId] = useState<string>(state.enterprise.orgs[0]?.id ?? '');
  const [scopeRepoId, setScopeRepoId] = useState<string>('');
  const [scopeCcId, setScopeCcId] = useState<string>(state.enterprise.costCenters[0]?.id ?? '');
  const [ulbKind, setUlbKind] = useState<'universal' | 'individual'>('universal');
  const [scopeUserId, setScopeUserId] = useState<string>(state.enterprise.users[0]?.id ?? '');

  // (3) Budget
  const [amount, setAmount] = useState<number>(0);
  const [stopUsage, setStopUsage] = useState(false);

  // (4) Alerts
  const [alertsOn, setAlertsOn] = useState(false);
  const [recipients, setRecipients] = useState<string[]>([]);
  const [recipientPick, setRecipientPick] = useState<string>('');

  // Optional name (real GitHub auto-generates; we expose it as last optional)
  const [name, setName] = useState('');

  const isGhasSku = type === 'sku' && productId.startsWith('ghas-');
  const isUserScope = scopeKind === 'user';
  const supportsRepoScope = type === 'product' || type === 'sku';
  const supportsUserScope = type === 'aiCreditsBundle';

  const currentEntry = entryForProduct(productId);
  const skus = skusForEntry(currentEntry);

  // Real form: "Stop usage" is one checkbox; for GHAS SKU budgets the same
  // semantic is "Limit usage" (engine treats them separately).
  const enforcement: EnforcementMode = isUserScope
    ? 'stopUsage'
    : stopUsage
      ? isGhasSku
        ? 'limitUsage'
        : 'stopUsage'
      : 'monitorOnly';

  // Coerce scope back when the user toggles type and the current scope no longer applies.
  React.useEffect(() => {
    if (scopeKind === 'user' && !supportsUserScope) setScopeKind('enterprise');
    if (scopeKind === 'repository' && !supportsRepoScope) setScopeKind('enterprise');
  }, [type, scopeKind, supportsUserScope, supportsRepoScope]);

  function resetForm() {
    setType('aiCreditsBundle');
    setProductId('actions');
    setSkuId('actions.linux-2core');
    setScopeKind('enterprise');
    setScopeRepoId('');
    setUlbKind('universal');
    setAmount(0);
    setStopUsage(false);
    setAlertsOn(false);
    setRecipients([]);
    setRecipientPick('');
    setName('');
  }

  function buildScope(): Scope {
    switch (scopeKind) {
      case 'enterprise':
        return {kind: 'enterprise'};
      case 'organization':
        return {kind: 'organization', orgId: scopeOrgId};
      case 'repository':
        return {kind: 'repository', orgId: scopeOrgId, repoId: scopeRepoId || 'default'};
      case 'costCenter':
        return {kind: 'costCenter', costCenterId: scopeCcId};
      case 'user':
        return {kind: 'user', userId: ulbKind === 'universal' ? '' : scopeUserId};
    }
  }

  function defaultName(): string {
    if (type === 'aiCreditsBundle') return 'AI credits budget';
    if (type === 'product') return `${labelForProduct(productId)} budget`;
    const skuLabel = skus.find((s) => s.id === skuId)?.name ?? skuId;
    return `${skuLabel} budget`;
  }

  function addRecipient() {
    const trimmed = recipientPick.trim();
    if (!trimmed) return;
    if (!recipients.includes(trimmed)) setRecipients([...recipients, trimmed]);
    setRecipientPick('');
  }
  function removeRecipient(login: string) {
    setRecipients(recipients.filter((r) => r !== login));
  }

  const formValid =
    amount > 0 &&
    (scopeKind !== 'organization' || !!scopeOrgId) &&
    (scopeKind !== 'repository' || (!!scopeOrgId && !!scopeRepoId)) &&
    (scopeKind !== 'costCenter' || !!scopeCcId) &&
    (scopeKind !== 'user' || ulbKind === 'universal' || !!scopeUserId);

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!formValid) return;
    const budget = makeBudget({
      id: `b-${Date.now()}`,
      name: name || defaultName(),
      type,
      targetProductId: type === 'product' || type === 'sku' ? productId : undefined,
      targetSkuId: type === 'sku' ? skuId : undefined,
      scope: buildScope(),
      amountUsd: amount,
      enforcement,
      alertThresholds: alertsOn ? [75, 90, 100] : [],
      alertRecipients: recipients,
    });
    dispatch({type: 'addBudget', budget});
    resetForm();
    onClose();
  }

  return (
    <Modal open={open} onClose={onClose} title="New monthly budget">
      <p className={styles.formIntro}>Create a budget to track spending for a selected product and scope</p>

      <form onSubmit={onSubmit}>
        {/* ───────────────────────────────── 1. Budget type ──────────────────── */}
        <div className={styles.stepHeader}>
          <span className={styles.stepNumber}>1</span>
          <div>
            <h4 className={styles.stepTitle}>Budget type</h4>
            <p className={styles.stepSubtitle}>
              Set budget for either a product or individual SKU within a product
            </p>
          </div>
        </div>
        <div className={styles.stepBody}>
          <div className={styles.optionStack}>
            <OptionCard
              selected={type === 'aiCreditsBundle'}
              onSelect={() => setType('aiCreditsBundle')}
              label="AI credits budget"
              description="Set a budget for all SKUs that consume AI credits"
            />
            <OptionCard
              selected={type === 'product'}
              onSelect={() => setType('product')}
              label="Product-level budget"
              description="Limits spending on a single product"
            >
              {type === 'product' && (
                <div className={styles.optionInline}>
                  <ProductSelect value={productId} onChange={(id) => {
                    setProductId(id);
                    setSkuId(skusForEntry(entryForProduct(id))[0]?.id ?? '');
                  }} />
                </div>
              )}
            </OptionCard>
            <OptionCard
              selected={type === 'sku'}
              onSelect={() => setType('sku')}
              label="SKU-level budget"
              description="Limits spending on a specific SKU within a product"
            >
              {type === 'sku' && (
                <div className={styles.optionInline}>
                  <ProductSelect value={productId} onChange={(id) => {
                    setProductId(id);
                    setSkuId(skusForEntry(entryForProduct(id))[0]?.id ?? '');
                  }} />
                  <div style={{marginTop: 8}}>
                    <label className={styles.nestedFieldLabel}>SKU</label>
                    <select value={skuId} onChange={(e) => {
                      const next = e.target.value;
                      setSkuId(next);
                      // Keep productId in sync with the SKU's parent product
                      // (matters for umbrella entries like Advanced Security).
                      const sku = skus.find((s) => s.id === next);
                      if (sku) setProductId(sku.productId);
                    }}>
                      {skus.map((s) => (
                        <option key={s.id} value={s.id}>{s.displayName}</option>
                      ))}
                    </select>
                  </div>
                </div>
              )}
            </OptionCard>
          </div>
        </div>

        {/* ───────────────────────────────── 2. Budget scope ─────────────────── */}
        <div className={styles.stepHeader}>
          <span className={styles.stepNumber}>2</span>
          <div>
            <h4 className={styles.stepTitle}>Budget scope</h4>
            <p className={styles.stepSubtitle}>Select the scope of spending for this budget.</p>
          </div>
        </div>
        <div className={styles.stepBody}>
          <div className={styles.optionStack}>
            <OptionCard
              selected={scopeKind === 'enterprise'}
              onSelect={() => setScopeKind('enterprise')}
              label="Enterprise"
              description="Scoped budgets track spending for all organizations, repositories and cost centers in the enterprise"
            />
            <OptionCard
              selected={scopeKind === 'organization'}
              onSelect={() => setScopeKind('organization')}
              label="Organization"
              description="Scoped budgets track spending for all repositories in the organization"
            >
              {scopeKind === 'organization' && (
                <div className={styles.nestedField}>
                  <label className={styles.nestedFieldLabel}>Organizations</label>
                  <select value={scopeOrgId} onChange={(e) => setScopeOrgId(e.target.value)}>
                    <option value="">Select organization</option>
                    {state.enterprise.orgs.map((o) => (
                      <option key={o.id} value={o.id}>{o.name}</option>
                    ))}
                  </select>
                  {scopeOrgId && (
                    <>
                      <div className={styles.chipCount}>1 selected</div>
                      <div className={styles.chipList}>
                        <Chip
                          glyph={state.enterprise.orgs.find((o) => o.id === scopeOrgId)?.name.charAt(0).toUpperCase() ?? '?'}
                          label={state.enterprise.orgs.find((o) => o.id === scopeOrgId)?.name ?? ''}
                          onRemove={() => setScopeOrgId('')}
                        />
                      </div>
                    </>
                  )}
                </div>
              )}
            </OptionCard>
            {supportsRepoScope && (
              <OptionCard
                selected={scopeKind === 'repository'}
                onSelect={() => setScopeKind('repository')}
                label="Repository"
                description="Scoped budgets track spending for a single repository"
              >
                {scopeKind === 'repository' && (
                  <div className={styles.nestedField}>
                    <label className={styles.nestedFieldLabel}>Organization</label>
                    <select value={scopeOrgId} onChange={(e) => setScopeOrgId(e.target.value)}>
                      <option value="">Select organization</option>
                      {state.enterprise.orgs.map((o) => (
                        <option key={o.id} value={o.id}>{o.name}</option>
                      ))}
                    </select>
                    <label className={styles.nestedFieldLabel} style={{marginTop: 8}}>Repository</label>
                    <input
                      type="text"
                      value={scopeRepoId}
                      placeholder="e.g. storefront"
                      onChange={(e) => setScopeRepoId(e.target.value)}
                    />
                    <div className={styles.nestedFieldHint}>
                      Repository name within the selected organization. In real GitHub, this is a searchable picker.
                    </div>
                  </div>
                )}
              </OptionCard>
            )}
            <OptionCard
              selected={scopeKind === 'costCenter'}
              onSelect={() => setScopeKind('costCenter')}
              label="Cost center"
              description="Scoped budgets track spending for a single cost center"
            >
              {scopeKind === 'costCenter' && (
                <div className={styles.nestedField}>
                  <label className={styles.nestedFieldLabel}>Cost center</label>
                  <select value={scopeCcId} onChange={(e) => setScopeCcId(e.target.value)}>
                    {state.enterprise.costCenters.map((c) => (
                      <option key={c.id} value={c.id}>{c.name}</option>
                    ))}
                  </select>
                </div>
              )}
            </OptionCard>
            {supportsUserScope && (
              <OptionCard
                selected={scopeKind === 'user'}
                onSelect={() => setScopeKind('user')}
                label="Users"
                description="Sets a per-user budget. Available for AI credits budgets only."
              >
                {scopeKind === 'user' && (
                  <div className={styles.nestedField}>
                    <label className={styles.radioOption}>
                      <input
                        type="radio"
                        name="ulbKind"
                        value="universal"
                        checked={ulbKind === 'universal'}
                        onChange={() => setUlbKind('universal')}
                      />
                      <span><strong>Universal</strong> &mdash; applies to all Copilot-licensed users</span>
                    </label>
                    <label className={styles.radioOption}>
                      <input
                        type="radio"
                        name="ulbKind"
                        value="individual"
                        checked={ulbKind === 'individual'}
                        onChange={() => setUlbKind('individual')}
                      />
                      <span><strong>Individual override</strong> &mdash; pick a specific user</span>
                    </label>
                    {ulbKind === 'individual' && (
                      <select
                        value={scopeUserId}
                        onChange={(e) => setScopeUserId(e.target.value)}
                        style={{marginTop: 8}}
                      >
                        {state.enterprise.users.map((u) => (
                          <option key={u.id} value={u.id}>@{u.login} &middot; {u.name}</option>
                        ))}
                      </select>
                    )}
                    <div className={styles.nestedFieldHint}>
                      User-level budgets always enforce a hard stop.
                    </div>
                  </div>
                )}
              </OptionCard>
            )}
          </div>
        </div>

        {/* ───────────────────────────────── 3. Budget ──────────────────────── */}
        <h3 className={styles.subHeading} style={{marginTop: 24}}>Budget</h3>
        <p className={styles.subHeadingBody}>
          Set a budget amount to track your spending on a monthly basis
        </p>

        <div className={styles.formNote}>
          <span className={styles.formNoteIcon}>i</span>
          <span>Usage before budget creation isn't counted in the current billing cycle</span>
        </div>

        <div className={styles.subCard}>
          <label className={styles.nestedFieldLabel}>Budget amount</label>
          <div className={styles.currencyInput}>
            <span className={styles.currencyPrefix}>$</span>
            <input
              type="number"
              min={0}
              value={amount}
              onChange={(e) => setAmount(Number(e.target.value))}
            />
          </div>

          {!isUserScope && (
            <label className={styles.checkboxRow} style={{marginTop: 12}}>
              <input
                type="checkbox"
                checked={stopUsage}
                onChange={(e) => setStopUsage(e.target.checked)}
              />
              <span>
                {isGhasSku
                  ? 'Limit usage when budget limit is reached'
                  : 'Stop usage when budget limit is reached'}
              </span>
            </label>
          )}
          {!isUserScope && (
            <div className={styles.nestedFieldHint} style={{marginLeft: 22}}>
              {isGhasSku
                ? 'Prevents new enablement on additional repositories. Does not disable Advanced Security where already active.'
                : "Spending won't exceed your set budget"}
            </div>
          )}
          {isUserScope && (
            <div className={styles.nestedFieldHint} style={{marginTop: 12}}>
              User-level budgets always enforce a hard stop &mdash; this option cannot be disabled.
            </div>
          )}
        </div>

        {/* ───────────────────────────────── 4. Alerts ──────────────────────── */}
        <h3 className={styles.subHeading} style={{marginTop: 24}}>Alerts</h3>
        <p className={styles.subHeadingBody}>
          Receive emails when usage reaches 75%, 90%, and 100% of the budget amount
        </p>

        <div className={styles.subCard}>
          <label className={styles.checkboxRow}>
            <input
              type="checkbox"
              checked={alertsOn}
              onChange={(e) => setAlertsOn(e.target.checked)}
            />
            <span>Receive budget threshold alerts</span>
          </label>
        </div>

        {alertsOn && (
          <>
            <h3 className={styles.subHeading}>Alert recipients</h3>
            <p className={styles.subHeadingBody}>
              Account owners and billing managers receive budget alert emails by default.
              You can add other recipients if needed.
            </p>

            <div style={{display: 'flex', gap: 8}}>
              <select
                value={recipientPick}
                onChange={(e) => setRecipientPick(e.target.value)}
                style={{flex: 1, maxWidth: 280}}
              >
                <option value="">Select recipients</option>
                {state.enterprise.users
                  .filter((u) => !recipients.includes(u.login))
                  .map((u) => (
                    <option key={u.id} value={u.login}>@{u.login} &middot; {u.name}</option>
                  ))}
              </select>
              <Button type="button" onClick={addRecipient}>Add</Button>
            </div>
            {recipients.length > 0 && (
              <>
                <div className={styles.chipCount}>{recipients.length} selected</div>
                <div className={styles.chipList}>
                  {recipients.map((login) => {
                    const u = state.enterprise.users.find((x) => x.login === login);
                    return (
                      <Chip
                        key={login}
                        glyph={(u?.login ?? login).charAt(0).toUpperCase()}
                        label={u ? `@${u.login}` : login}
                        onRemove={() => removeRecipient(login)}
                      />
                    );
                  })}
                </div>
              </>
            )}
          </>
        )}

        {/* Optional simulator-only field */}
        <details style={{marginTop: 24, color: 'var(--ghu-fg-muted)', fontSize: 12}}>
          <summary style={{cursor: 'pointer'}}>Override name (simulator only) &mdash; GitHub auto-generates this</summary>
          <input
            value={name}
            placeholder={defaultName()}
            onChange={(e) => setName(e.target.value)}
            style={{marginTop: 8}}
          />
        </details>

        <div className={styles.actionsRow}>
          <Button type="submit" variant="primary" disabled={!formValid}>
            Create budget
          </Button>
          <Button type="button" onClick={onClose}>
            Cancel
          </Button>
        </div>
      </form>
    </Modal>
  );
}

/* ─────────────────────── inline subcomponents ─────────────────────── */

function OptionCard({
  selected,
  onSelect,
  label,
  description,
  children,
}: {
  selected: boolean;
  onSelect: () => void;
  label: string;
  description: string;
  children?: React.ReactNode;
}) {
  return (
    <div
      role="radio"
      aria-checked={selected}
      tabIndex={0}
      className={`${styles.optionCard} ${selected ? styles.optionCardSelected : ''}`}
      onClick={onSelect}
      onKeyDown={(e) => {
        if (e.key === ' ' || e.key === 'Enter') {
          e.preventDefault();
          onSelect();
        }
      }}
    >
      <span className={styles.optionRadio} />
      <div className={styles.optionContent}>
        <div className={styles.optionLabel}>{label}</div>
        <p className={styles.optionDesc}>{description}</p>
        {children}
      </div>
    </div>
  );
}

function ProductSelect({value, onChange}: {value: ProductId; onChange: (id: ProductId) => void}) {
  const currentEntry = entryForProduct(value);
  return (
    <div>
      <label className={styles.nestedFieldLabel}>Product</label>
      <select
        value={currentEntry.label}
        onChange={(e) => {
          const entry = PICKER_ENTRIES.find((p) => p.label === e.target.value);
          if (entry) onChange(entry.productIds[0]);
        }}
      >
        {PICKER_ENTRIES.map((p) => (
          <option key={p.label} value={p.label}>{p.label}</option>
        ))}
      </select>
    </div>
  );
}

function Chip({glyph, label, onRemove}: {glyph: string; label: string; onRemove: () => void}) {
  return (
    <div className={styles.chip}>
      <span className={styles.chipLabel}>
        <span className={styles.chipAvatar}>{glyph}</span>
        {label}
      </span>
      <button type="button" className={styles.chipRemove} onClick={onRemove} aria-label="Remove">
        ×
      </button>
    </div>
  );
}
