import { defineConfig } from 'vitepress'

// https://vitepress.dev/reference/site-config
export default defineConfig({
  title: "Product Engineer",
  description: "A collection of learning paths for self-directed engineers.",
  base: '/product-engineer/',
  ignoreDeadLinks: true, // Useful for the initial setup in case some markdown links are broken
  srcExclude: ['docs/plans/**', 'product-engineering-workbook/**'],
  // Every README.md is served as its folder's index page, so directory links
  // like `tracks/staff-engineer/` resolve on the site the same way they do on
  // GitHub. Links that name README.md explicitly are rewritten to match by
  // the markdown rule below.
  rewrites: {
    'README.md': 'index.md',
    ':dir(.*)/README.md': ':dir/index.md'
  },
  markdown: {
    config: (md) => {
      md.core.ruler.push('readme_links_to_index', (state) => {
        for (const block of state.tokens) {
          for (const token of block.children || []) {
            if (token.type !== 'link_open') continue
            const href = token.attrGet('href')
            if (href && !/^[a-z]+:/i.test(href)) {
              token.attrSet('href', href.replace(/(^|\/)README\.md(?=$|#)/, '$1index.md'))
            }
          }
        }
      })
    }
  },
  cleanUrls: true,
  themeConfig: {
    // https://vitepress.dev/reference/default-theme-config
    nav: [
      { text: 'Home', link: '/' },
      { text: 'Foundations', link: '/foundations/' },
      { text: 'Roadmap', link: '/ROADMAP.md' },
    ],

    sidebar: [
      {
        // The rollout results and worked submission are deliberately left out:
        // learners reach them from Unit 6 after recording a prediction.
        text: 'Start Here',
        items: [
          { text: 'Product Engineer Foundations', link: '/foundations/' },
          { text: '1. Find the Problem', link: '/foundations/01-find-the-problem.md' },
          { text: '2. Define Success', link: '/foundations/02-define-success.md' },
          { text: '3. Choose a Bet', link: '/foundations/03-choose-a-bet.md' },
          { text: '4. Design and Scope', link: '/foundations/04-design-and-scope.md' },
          { text: '5. Ship and Observe', link: '/foundations/05-ship-and-observe.md' },
          { text: '6. Post-Launch Call', link: '/foundations/06-make-the-post-launch-call.md' },
          { text: 'The Teamloft Case', link: '/foundations/case/' },
          { text: 'Case: Discovery', link: '/foundations/case/stage-1-discovery.md' },
          { text: 'Case: Design and Delivery', link: '/foundations/case/stage-2-design-and-delivery.md' },
          { text: 'Rubric', link: '/foundations/rubric.md' }
        ]
      },
      {
        text: 'Tracks',
        items: [
          { text: 'Staff Engineer', link: '/tracks/staff-engineer/' },
          { text: 'Founding Engineer', link: '/tracks/founding-engineer/' },
          { text: 'Technical PM', link: '/tracks/technical-pm/' },
          { text: 'Designer', link: '/tracks/designer/' },
          { text: 'Engineering Manager', link: '/tracks/engineering-manager/' }
        ]
      },
      {
        text: 'Topics',
        items: [
          { text: 'Product Sense', link: '/topics/product-sense/' },
          { text: 'User Research', link: '/topics/user-research/' },
          { text: 'Product Strategy', link: '/topics/product-strategy/' },
          { text: 'Pricing & Monetization', link: '/topics/pricing-and-monetization/' },
          { text: 'System Design', link: '/topics/system-design/' },
          { text: 'Execution', link: '/topics/execution/' },
          { text: 'Metrics', link: '/topics/metrics/' },
          { text: 'Experimentation', link: '/topics/experimentation/' },
          { text: 'Leadership', link: '/topics/leadership/' },
          { text: 'Writing for Product', link: '/topics/writing-for-product/' },
          { text: 'Prototyping with AI', link: '/topics/prototyping-with-ai/' },
          { text: 'Interview Prep', link: '/topics/interview-prep/' }
        ]
      },
      {
        text: 'Resources',
        items: [
          { text: 'Templates', link: '/templates/' },
          { text: 'Case Studies', link: '/case-studies/' },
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
