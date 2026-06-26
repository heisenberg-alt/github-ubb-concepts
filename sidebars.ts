import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

// Docusaurus strips numeric prefixes (`01-`, `02-`, ...) from file paths when
// computing doc ids, so the ids below intentionally omit them. The numeric
// prefix on the file name only controls source-tree ordering.

const sidebars: SidebarsConfig = {
  main: [
    'intro',
    {
      type: 'category',
      label: 'Part 1 · Foundations',
      collapsed: false,
      items: [
        'foundations/why-ubb',
        'foundations/billing-platform',
        'foundations/glossary',
      ],
    },
    {
      type: 'category',
      label: 'Part 2 · Money mechanics',
      items: [
        'money-mechanics/ai-credits',
        'money-mechanics/actions-codespaces-packages-lfs',
        'money-mechanics/ghas-active-committers',
      ],
    },
    {
      type: 'category',
      label: 'Part 3 · Budgets & cost centers',
      items: [
        'budgets/budgets-101',
        'budgets/cost-centers',
        'budgets/alerts-hard-stops',
        'budgets/patterns-anti-patterns',
      ],
    },
    {
      type: 'category',
      label: 'Part 4 · Admin track',
      items: [
        'admin/day-1-setup',
        'admin/reporting',
        'admin/finops',
      ],
    },
    {
      type: 'category',
      label: 'Part 5 · Developer track',
      items: [
        'developer/what-devs-see',
        'developer/working-within-limits',
      ],
    },
    {
      type: 'category',
      label: 'Part 6 · Hands-on labs',
      items: [
        'labs/lab-a-build-org-budgets',
        'labs/lab-b-runaway-agent',
        'labs/lab-c-ghas-limit-usage',
        'labs/lab-d-budgets-as-code',
      ],
    },
    {
      type: 'category',
      label: 'Part 7 · Reference',
      items: [
        'reference/appendix-a-rest-quickref',
        'reference/appendix-b-faq',
        'reference/appendix-c-legacy-migration',
        'reference/appendix-d-glossary',
      ],
    },
  ],
};

export default sidebars;
