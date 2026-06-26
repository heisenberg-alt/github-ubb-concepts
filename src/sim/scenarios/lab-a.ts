import type {SimState} from '../types';

export function scenarioLabA(): SimState {
  return {
    enterprise: {
      id: 'ent-acme',
      name: 'Acme Robotics',
      spendingLimitUsd: 100_000,
      orgs: [
        {
          id: 'org-firmware',
          name: 'firmware',
          costCenterId: 'cc-hardware',
          memberIds: ['user-alex', 'user-priya'],
        },
        {
          id: 'org-mobile',
          name: 'mobile-app',
          costCenterId: 'cc-software',
          memberIds: ['user-jordan'],
        },
        {
          id: 'org-marketing',
          name: 'marketing-site',
          costCenterId: 'cc-software',
          memberIds: ['user-sam'],
        },
      ],
      costCenters: [
        {id: 'cc-hardware', name: 'Hardware', orgIds: ['org-firmware']},
        {
          id: 'cc-software',
          name: 'Software',
          orgIds: ['org-mobile', 'org-marketing'],
        },
      ],
      users: [
        {id: 'user-alex', login: 'alex', name: 'Alex Patel'},
        {id: 'user-priya', login: 'priya', name: 'Priya Singh'},
        {id: 'user-jordan', login: 'jordan', name: 'Jordan Lee'},
        {id: 'user-sam', login: 'sam', name: 'Sam Rivera'},
      ],
      // Intentionally empty — the lab tasks are to create the budgets.
      budgets: [],
    },
    events: [],
    banners: [],
  };
}
