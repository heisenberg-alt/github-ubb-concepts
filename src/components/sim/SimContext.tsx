import React, {createContext, useContext, useEffect, useMemo, useReducer} from 'react';
import {applyEvent} from '@site/src/sim/engine';
import {SCENARIOS} from '@site/src/sim/scenarios';
import type {Budget, MeterEvent, SimState} from '@site/src/sim/types';

type Action =
  | {type: 'meter'; event: MeterEvent}
  | {type: 'addBudget'; budget: Budget}
  | {type: 'deleteBudget'; budgetId: string}
  | {type: 'dismissBanner'; bannerId: string}
  | {type: 'reset'; state: SimState};

function reducer(state: SimState, action: Action): SimState {
  switch (action.type) {
    case 'meter':
      return applyEvent(state, action.event);
    case 'addBudget':
      return {
        ...state,
        enterprise: {
          ...state.enterprise,
          budgets: [...state.enterprise.budgets, action.budget],
        },
      };
    case 'deleteBudget':
      return {
        ...state,
        enterprise: {
          ...state.enterprise,
          budgets: state.enterprise.budgets.filter((b) => b.id !== action.budgetId),
        },
      };
    case 'dismissBanner':
      return {...state, banners: state.banners.filter((b) => b.id !== action.bannerId)};
    case 'reset':
      return action.state;
  }
}

interface SimContextValue {
  state: SimState;
  dispatch: React.Dispatch<Action>;
  scenarioId: string;
  reset: () => void;
}

const SimCtx = createContext<SimContextValue | undefined>(undefined);

function storageKey(scenarioId: string): string {
  return `ubb-sim:${scenarioId}`;
}

function loadInitial(scenarioId: string): SimState {
  if (typeof window !== 'undefined') {
    try {
      const raw = window.localStorage.getItem(storageKey(scenarioId));
      if (raw) return JSON.parse(raw) as SimState;
    } catch {
      // ignore corrupt storage
    }
  }
  const factory = SCENARIOS[scenarioId];
  if (!factory) throw new Error(`Unknown sim scenario: ${scenarioId}`);
  return factory();
}

export function SimProvider({
  scenarioId,
  children,
}: {
  scenarioId: string;
  children: React.ReactNode;
}) {
  const [state, dispatch] = useReducer(reducer, scenarioId, loadInitial);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      window.localStorage.setItem(storageKey(scenarioId), JSON.stringify(state));
    } catch {
      // ignore quota errors
    }
  }, [scenarioId, state]);

  const value = useMemo<SimContextValue>(
    () => ({
      state,
      dispatch,
      scenarioId,
      reset: () => {
        const fresh = SCENARIOS[scenarioId]!();
        if (typeof window !== 'undefined') {
          try {
            window.localStorage.removeItem(storageKey(scenarioId));
          } catch {
            // ignore
          }
        }
        dispatch({type: 'reset', state: fresh});
      },
    }),
    [state, scenarioId],
  );

  return <SimCtx.Provider value={value}>{children}</SimCtx.Provider>;
}

export function useSim(): SimContextValue {
  const ctx = useContext(SimCtx);
  if (!ctx) throw new Error('useSim must be used inside <SimProvider>');
  return ctx;
}
