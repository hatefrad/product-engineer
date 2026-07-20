import { defineConfig } from 'vitepress'

// https://vitepress.dev/reference/site-config
export default defineConfig({
  title: "Product Engineer",
  description: "A collection of learning paths for self-directed engineers.",
  base: '/product-engineer/',
  ignoreDeadLinks: true, // Useful for the initial setup in case some markdown links are broken
  srcExclude: ['docs/plans/**'],
  rewrites: {
    'README.md': 'index.md'
  },
  cleanUrls: true,
  themeConfig: {
    // https://vitepress.dev/reference/default-theme-config
    nav: [
      { text: 'Home', link: '/' },
      { text: 'Roadmap', link: '/ROADMAP.md' },
    ],

    sidebar: [
      {
        text: 'Tracks',
        items: [
          { text: 'Staff Engineer', link: '/tracks/staff-engineer/README.md' },
          { text: 'Founding Engineer', link: '/tracks/founding-engineer/README.md' },
          { text: 'Technical PM', link: '/tracks/technical-pm/README.md' },
          { text: 'Designer', link: '/tracks/designer/README.md' },
          { text: 'Engineering Manager', link: '/tracks/engineering-manager/README.md' }
        ]
      },
      {
        text: 'Topics',
        items: [
          { text: 'Product Sense', link: '/topics/product-sense/README.md' },
          { text: 'User Research', link: '/topics/user-research/README.md' },
          { text: 'Product Strategy', link: '/topics/product-strategy/README.md' },
          { text: 'Pricing & Monetization', link: '/topics/pricing-and-monetization/README.md' },
          { text: 'System Design', link: '/topics/system-design/README.md' },
          { text: 'Execution', link: '/topics/execution/README.md' },
          { text: 'Metrics', link: '/topics/metrics/README.md' },
          { text: 'Experimentation', link: '/topics/experimentation/README.md' },
          { text: 'Leadership', link: '/topics/leadership/README.md' },
          { text: 'Writing for Product', link: '/topics/writing-for-product/README.md' },
          { text: 'Prototyping with AI', link: '/topics/prototyping-with-ai/README.md' },
          { text: 'Interview Prep', link: '/topics/interview-prep/README.md' }
        ]
      },
      {
        text: 'Resources',
        items: [
          { text: 'Templates', link: '/templates/README.md' },
          { text: 'Case Studies', link: '/case-studies/README.md' },
          { text: 'Books', link: '/resources/books.md' },
          { text: 'Talks', link: '/resources/talks.md' },
          { text: 'Papers', link: '/resources/papers.md' }
        ]
      }
    ],

    socialLinks: [
      { icon: 'github', link: 'https://github.com/hatefrad/product-engineer' }
    ]
  }
})
