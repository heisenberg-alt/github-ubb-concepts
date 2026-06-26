import React, {useState} from 'react';
import BrowserOnly from '@docusaurus/BrowserOnly';
import {Banner} from './atoms/Banner';
import {ControlPanel} from './ControlPanel';
import {SimProvider, useSim} from './SimContext';
import {BudgetsPage} from './screens/BudgetsPage';
import {CostCentersPage} from './screens/CostCentersPage';
import {UsagePage} from './screens/UsagePage';
import styles from './sim.module.css';

type View = 'budgets' | 'usage' | 'costCenters';

function SimulatorChrome() {
  const {state, dispatch} = useSim();
  const [view, setView] = useState<View>('budgets');

  // Show the most recent banners (cap to avoid scroll spam).
  const recentBanners = state.banners.slice(-4);

  return (
    <div className={styles.frame}>
      <header className={styles.frameHeader}>
        <span className={styles.frameTitle}>
          github.com / {state.enterprise.name} / Settings · Billing
        </span>
        <span className={styles.frameDisclaimer}>Simulator — not real GitHub</span>
      </header>

      <div className={styles.layout}>
        <nav className={styles.sidebar} aria-label="Billing navigation">
          <button
            type="button"
            className={`${styles.sidebarItem} ${view === 'budgets' ? styles.sidebarItemActive : ''}`}
            onClick={() => setView('budgets')}
          >
            Budgets and alerts
          </button>
          <button
            type="button"
            className={`${styles.sidebarItem} ${view === 'usage' ? styles.sidebarItemActive : ''}`}
            onClick={() => setView('usage')}
          >
            Usage
          </button>
          <button
            type="button"
            className={`${styles.sidebarItem} ${view === 'costCenters' ? styles.sidebarItemActive : ''}`}
            onClick={() => setView('costCenters')}
          >
            Cost centers
          </button>
        </nav>

        <main className={styles.content}>
          {recentBanners.length > 0 && (
            <div className={styles.bannerStack}>
              {recentBanners.map((b) => (
                <Banner
                  key={b.id}
                  level={b.level}
                  onDismiss={() => dispatch({type: 'dismissBanner', bannerId: b.id})}
                >
                  {b.message}
                </Banner>
              ))}
            </div>
          )}
          {view === 'budgets' && <BudgetsPage />}
          {view === 'usage' && <UsagePage />}
          {view === 'costCenters' && <CostCentersPage />}
        </main>
      </div>

      <ControlPanel />
    </div>
  );
}

export default function BudgetSimulator({scenario}: {scenario: string}) {
  return (
    <BrowserOnly
      fallback={
        <div className={styles.frame}>
          <div className={styles.content}>Loading simulator…</div>
        </div>
      }
    >
      {() => (
        <SimProvider scenarioId={scenario}>
          <SimulatorChrome />
        </SimProvider>
      )}
    </BrowserOnly>
  );
}
