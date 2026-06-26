import React, {useState} from 'react';
import BrowserOnly from '@docusaurus/BrowserOnly';
import {LABS} from '@site/src/sim/labs';
import {SCENARIOS} from '@site/src/sim/scenarios';
import type {SimState} from '@site/src/sim/types';
import {Button} from './atoms/Button';
import {Pill} from './atoms/Pill';
import styles from './sim.module.css';

interface CheckRun {
  id: string;
  description: string;
  ok: boolean;
  hint?: string;
}

function loadState(scenarioId: string): SimState {
  if (typeof window !== 'undefined') {
    try {
      const raw = window.localStorage.getItem(`ubb-sim:${scenarioId}`);
      if (raw) return JSON.parse(raw) as SimState;
    } catch {
      // ignore corrupt storage
    }
  }
  const factory = SCENARIOS[scenarioId];
  if (!factory) throw new Error(`Unknown sim scenario: ${scenarioId}`);
  return factory();
}

function LabVerifierInner({labId}: {labId: string}) {
  const lab = LABS[labId];
  const [results, setResults] = useState<CheckRun[] | null>(null);

  if (!lab) {
    return (
      <div className={styles.frame}>
        <div className={styles.content}>Unknown lab: {labId}</div>
      </div>
    );
  }

  function run() {
    const state = loadState(lab!.scenarioId);
    setResults(
      lab!.checks.map((c) => {
        const r = c.check(state);
        return {id: c.id, description: c.description, ok: r.ok, hint: r.hint};
      }),
    );
  }

  const total = results?.length ?? 0;
  const passed = results?.filter((r) => r.ok).length ?? 0;
  const allPassed = total > 0 && passed === total;

  return (
    <div className={styles.frame}>
      <header className={styles.frameHeader}>
        <span className={styles.frameTitle}>Verify lab · {lab.title}</span>
        {results !== null && (
          <span className={styles.frameDisclaimer}>
            {allPassed
              ? `${passed} / ${total} checks passed — lab complete`
              : `${passed} / ${total} checks passed`}
          </span>
        )}
      </header>
      <div className={styles.content}>
        <p className={styles.subtitle}>
          When you've finished the tasks above, press <strong>Check my work</strong>.
          We'll read your simulator state and run each check.
        </p>
        <Button variant="primary" onClick={run}>
          Check my work
        </Button>
        {results !== null && (
          <ul style={{listStyle: 'none', paddingLeft: 0, marginTop: 16}}>
            {results.map((r) => (
              <li key={r.id} className={styles.budgetCard}>
                <div className={styles.budgetCardHeader}>
                  <div>
                    <Pill tone={r.ok ? 'success' : 'attention'}>
                      {r.ok ? '✓ Pass' : '◯ Pending'}
                    </Pill>{' '}
                    <span>{r.description}</span>
                  </div>
                </div>
                {!r.ok && r.hint && (
                  <div className={styles.budgetCardMeta} style={{marginTop: 4}}>
                    Hint: {r.hint}
                  </div>
                )}
              </li>
            ))}
            {allPassed && (
              <li className={styles.budgetCard}>
                <div className={styles.budgetCardMeta}>
                  — Lab complete. You can reset the scenario from the simulator above to start over.
                </div>
              </li>
            )}
          </ul>
        )}
      </div>
    </div>
  );
}

export function LabVerifier({labId}: {labId: string}) {
  return (
    <BrowserOnly
      fallback={
        <div className={styles.frame}>
          <div className={styles.content}>Loading verifier…</div>
        </div>
      }
    >
      {() => <LabVerifierInner labId={labId} />}
    </BrowserOnly>
  );
}
