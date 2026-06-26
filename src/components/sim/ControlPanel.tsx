import React from 'react';
import {Button} from './atoms/Button';
import {useSim} from './SimContext';
import {findSku} from '@site/src/sim/products';
import type {MeterEvent} from '@site/src/sim/types';
import styles from './sim.module.css';

function uid(): string {
  if (typeof globalThis.crypto !== 'undefined' && 'randomUUID' in globalThis.crypto) {
    return globalThis.crypto.randomUUID();
  }
  return `ev-${Math.random().toString(36).slice(2)}-${Date.now()}`;
}

interface QuickAction {
  label: string;
  skuId: string;
  units: number;
  description: string;
  asUser?: boolean;
}

const ACTIONS: QuickAction[] = [
  {label: 'Chat · GPT-5 mini (0.33×)',    skuId: 'copilot-premium.gpt5-mini',          units: 1,  description: 'Copilot chat prompt — GPT-5 mini (0.33×)', asUser: true},
  {label: 'Chat · GPT-5.3-Codex (6×)',    skuId: 'copilot-premium.gpt5-codex',         units: 1,  description: 'Copilot chat prompt — GPT-5.3-Codex (6×)', asUser: true},
  {label: 'Chat · Claude Opus 4.7 (27×)', skuId: 'copilot-premium.opus',               units: 1,  description: 'Copilot chat prompt — Claude Opus 4.7 (27×)', asUser: true},
  {label: 'Code review (13×)',            skuId: 'copilot-premium.code-review',        units: 1,  description: 'Copilot code review (13×)', asUser: true},
  {label: 'Cloud agent session',          skuId: 'copilot-cloud-agent.session-codex',  units: 5,  description: 'Copilot cloud agent — 5-prompt session', asUser: true},
  {label: 'Actions · 96-core × 10 min',   skuId: 'actions.linux-96core',               units: 10, description: 'Actions Linux 96-core × 10 min'},
  {label: 'GHAS committer',               skuId: 'ghas-code-security.committer',       units: 1,  description: 'GHAS Code Security committer-month'},
];

export function ControlPanel() {
  const {state, dispatch, reset} = useSim();
  const firstUser = state.enterprise.users[0];
  const firstOrg = state.enterprise.orgs[0];

  function emit(action: QuickAction) {
    const found = findSku(action.skuId);
    if (!found || !firstOrg) return;
    const multiplier = found.sku.modelMultiplier ?? 1;
    const billedUnits = action.units * multiplier;
    const costUsd = billedUnits * found.sku.ratePerUnitUsd;
    const event: MeterEvent = {
      id: uid(),
      timestamp: Date.now(),
      productId: found.product.id,
      skuId: action.skuId,
      units: billedUnits,
      costUsd,
      attribution: {
        userId: action.asUser ? firstUser?.id : undefined,
        orgId: firstOrg.id,
      },
      description: action.description,
    };
    dispatch({type: 'meter', event});
  }

  return (
    <div className={styles.controlPanel}>
      <span className={styles.controlPanelLabel}>Simulator controls:</span>
      {ACTIONS.map((a) => (
        <Button key={a.skuId + a.units} onClick={() => emit(a)} title={a.description}>
          {a.label}
        </Button>
      ))}
      <span className={styles.controlPanelSpacer} />
      <Button variant="danger" onClick={reset}>
        Reset scenario
      </Button>
    </div>
  );
}
