import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

// Owner of the GitHub Pages site (set to the GitHub user/org login that hosts the repo).
const ORG = 'heisenberg-alt';
const REPO = 'github-ubb-concepts';

const config: Config = {
  title: 'GitHub UBB Concepts',
  tagline: 'A customer workshop on Usage-Based Billing, Budgets, and Cost Centers',
  favicon: 'img/logo.svg',

  url: `https://${ORG}.github.io`,
  baseUrl: `/${REPO}/`,

  organizationName: ORG,
  projectName: REPO,
  deploymentBranch: 'gh-pages',
  trailingSlash: false,

  onBrokenLinks: 'throw',

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  markdown: {
    hooks: {
      onBrokenMarkdownLinks: 'throw',
    },
  },
  themes: [
    [
      require.resolve('@easyops-cn/docusaurus-search-local'),
      {
        hashed: true,
        indexBlog: false,
        docsRouteBasePath: '/',
        highlightSearchTermsOnTargetPage: true,
        explicitSearchResultPath: true,
      },
    ],
  ],

  presets: [
    [
      'classic',
      {
        docs: {
          path: 'docs',
          routeBasePath: '/',
          sidebarPath: './sidebars.ts',
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    colorMode: {
      defaultMode: 'light',
      respectPrefersColorScheme: true,
    },
    navbar: {
      title: 'GitHub UBB Concepts',
      logo: {alt: 'Rubber duck with a GitHub-blue eye', src: 'img/logo.svg'},
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'main',
          position: 'left',
          label: 'Workshop',
        },
        {
          href: `https://github.com/${ORG}/${REPO}`,
          label: 'GitHub',
          position: 'right',
        },
        {
          type: 'html',
          position: 'right',
          value:
            '<span class="ghu-sig ghu-sig--nav" aria-label="Crafted by heisenberg">' +
            '<span class="ghu-sig__tilde">~</span><span class="ghu-sig__name">heisenberg</span>' +
            '</span>',
        },
      ],
    },
    footer: {
      style: 'dark',
      logo: {
        alt: 'GitHub UBB Concepts',
        src: 'img/logo-mono.svg',
        width: 32,
        height: 32,
      },
      links: [
        {
          title: 'Workshop',
          items: [
            {label: 'Start here', to: '/'},
            {label: 'Foundations', to: '/foundations/why-ubb'},
            {label: 'Money mechanics', to: '/money-mechanics/ai-credits'},
            {label: 'Budgets', to: '/budgets/budgets-101'},
          ],
        },
        {
          title: 'Hands-on',
          items: [
            {label: 'Lab A · Build budgets', to: '/labs/lab-a-build-org-budgets'},
            {label: 'Lab B · Runaway agent', to: '/labs/lab-b-runaway-agent'},
            {label: 'Lab C · GHAS limit-usage', to: '/labs/lab-c-ghas-limit-usage'},
            {label: 'Lab D · Budgets as code', to: '/labs/lab-d-budgets-as-code'},
          ],
        },
        {
          title: 'Reference',
          items: [
            {label: 'REST quick reference', to: '/reference/appendix-a-rest-quickref'},
            {label: 'FAQ', to: '/reference/appendix-b-faq'},
            {label: 'Legacy migration', to: '/reference/appendix-c-legacy-migration'},
            {label: 'Glossary', to: '/reference/appendix-d-glossary'},
          ],
        },
        {
          title: 'More',
          items: [
            {label: 'GitHub Billing docs', href: 'https://docs.github.com/en/billing'},
            {label: 'Source on GitHub', href: `https://github.com/${ORG}/${REPO}`},
          ],
        },
      ],
      copyright:
        '<div class="ghu-foot">' +
        '<div class="ghu-foot__line">An independent educational simulator. Not affiliated with or endorsed by GitHub, Inc. The UI shown is a teaching mockup, not the real product.</div>' +
        '<div class="ghu-foot__sig">' +
        '<span class="ghu-sig">' +
        '<span class="ghu-sig__tilde">~</span> crafted with care by ' +
        '<a href="https://github.com/heisenberg-alt" target="_blank" rel="noopener noreferrer" class="ghu-sig__name">heisenberg</a>' +
        '</span>' +
        '</div>' +
        '</div>',
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
