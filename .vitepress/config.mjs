import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vitepress'

const root = fileURLToPath(new URL('..', import.meta.url))
const base = '/product-engineer/'
const siteUrl = `https://hatefrad.github.io${base}`
const description = 'A collection of learning paths for self-directed engineers.'

// Pages a learner should reach only from Unit 6 or Unit 9, after recording a prediction.
// They stay out of the sidebar, the search index, and the sitemap.
const hidden = ['foundations/worked-submission', 'foundations/case/stage-3-rollout-results', 'foundations/case/stage-5-summary-results']

// A page's sidebar label is its first H1. Every page in this repo opens with
// one; fail with the file name if a new page doesn't.
function heading(file) {
  const match = readFileSync(root + file, 'utf8').match(/^# (.+)$/m)
  if (!match) throw new Error(`${file} has no "# " heading for the sidebar to use`)
  return match[1]
}
const pages = (dir) => readdirSync(root + dir).filter(name => name.endsWith('.md') && name !== 'README.md').sort()

// A folder as one collapsed sidebar group: its README is the group's own link
// and its numbered lessons follow in order, so new lessons appear without
// editing this file (restart `docs:dev` to see them; the sidebar is built once
// when the config loads). `before` and `after` place the unnumbered pages,
// which must be listed here to appear at all.
function section(text, dir, { before = {}, after = {} } = {}) {
  const named = (labels) => Object.entries(labels).map(([file, label]) => {
    // VitePress checks links in pages, not in the sidebar, so check these here.
    if (!existsSync(`${root}${dir}/${file}`)) throw new Error(`Sidebar lists ${dir}/${file}, which does not exist`)
    return { text: label, link: `/${dir}/${file}` }
  })
  const lessons = pages(dir).filter(name => /^\d\d-/.test(name)).map(name => ({
    text: `${Number(name.slice(0, 2))}. ${heading(`${dir}/${name}`)}`,
    link: `/${dir}/${name}`
  }))
  return { text, link: `/${dir}/`, collapsed: true, items: [...named(before), ...lessons, ...named(after)] }
}

// A folder whose pages are listed by their own titles, in file order.
const listing = (text, dir) => ({
  text,
  link: `/${dir}/`,
  collapsed: true,
  items: pages(dir).map(name => ({ text: heading(`${dir}/${name}`), link: `/${dir}/${name}` }))
})

const track = (text, slug) => section(text, `tracks/${slug}`, {
  before: { 'transition-timeline.md': 'Transition Timeline' },
  after: {
    'product-sense.md': 'Product Sense Lens',
    'story-bank/template.md': 'Story Bank Template',
    'story-bank/examples.md': 'Story Bank Examples',
    'capstone.md': 'Capstone'
  }
})
const topic = (text, slug, extra) => section(text, `topics/${slug}`, extra)

const sidebar = [
  {
    // The two results pages and the worked submission are deliberately left out:
    // learners reach them from Units 6 and 9 after recording a prediction.
    text: 'Start Here',
    items: [
      { text: 'Foundations Overview', link: '/foundations/' },
      { text: 'The Teamloft Case', link: '/foundations/case/' },
      { text: '1. Find the Problem', link: '/foundations/01-find-the-problem.md' },
      { text: '2. Define Success', link: '/foundations/02-define-success.md' },
      { text: '3. Choose a Bet', link: '/foundations/03-choose-a-bet.md' },
      { text: '4. Design and Scope', link: '/foundations/04-design-and-scope.md' },
      { text: '5. Ship and Observe', link: '/foundations/05-ship-and-observe.md' },
      { text: '6. Post-Launch Call', link: '/foundations/06-make-the-post-launch-call.md' },
      {
        text: 'AI Module (optional)',
        collapsed: true,
        items: [
          { text: '7. Decide Whether a Model Belongs', link: '/foundations/07-decide-whether-a-model-belongs.md' },
          { text: '8. Build It and Set the Bar', link: '/foundations/08-build-it-and-set-the-bar.md' },
          { text: '9. Run It and Make the Call', link: '/foundations/09-run-it-and-make-the-call.md' }
        ]
      },
      {
        text: 'Case Evidence and Rubric',
        collapsed: true,
        items: [
          { text: 'Case: Discovery', link: '/foundations/case/stage-1-discovery.md' },
          { text: 'Case: Design and Delivery', link: '/foundations/case/stage-2-design-and-delivery.md' },
          { text: 'Case: The Summary Request (AI)', link: '/foundations/case/stage-4-the-summary-request.md' },
          { text: 'Rubric', link: '/foundations/rubric.md' }
        ]
      },
      {
        text: 'After Foundations',
        collapsed: true,
        items: [
          { text: 'Transition Timeline', link: '/foundations/transition-timeline.md' },
          { text: 'Story Bank Template', link: '/foundations/story-bank.md' }
        ]
      }
    ]
  },
  {
    text: 'Role Tracks',
    collapsed: true,
    items: [
      track('Staff Engineer', 'staff-engineer'),
      track('Founding Engineer', 'founding-engineer'),
      track('Technical PM', 'technical-pm'),
      track('Designer', 'designer'),
      track('Engineering Manager', 'engineering-manager')
    ]
  },
  {
    // Grouped by stage of the work, in the same order as topics/README.md.
    text: 'Topics',
    collapsed: true,
    items: [
      { text: 'Topic Map', link: '/topics/' },
      {
        text: 'Discover',
        collapsed: true,
        items: [
          topic('User Research', 'user-research'),
          topic('Product Sense', 'product-sense', {
            after: { 'template.md': 'Blank Template', 'examples.md': 'Worked Examples' }
          })
        ]
      },
      {
        text: 'Decide',
        collapsed: true,
        items: [
          topic('Product Strategy', 'product-strategy'),
          topic('Pricing & Monetization', 'pricing-and-monetization'),
          topic('Writing for Product', 'writing-for-product')
        ]
      },
      {
        text: 'Build',
        collapsed: true,
        items: [
          topic('Execution', 'execution'),
          topic('System Design', 'system-design'),
          topic('Prototyping with AI', 'prototyping-with-ai'),
          topic('Building AI Features', 'building-ai-features'),
          topic('Design Craft for Engineers', 'design-craft')
        ]
      },
      {
        text: 'Launch',
        collapsed: true,
        items: [
          topic('Experimentation', 'experimentation'),
          topic('Launch & Go-to-Market', 'launch-and-go-to-market')
        ]
      },
      {
        text: 'Learn and grow',
        collapsed: true,
        items: [
          topic('Metrics', 'metrics'),
          topic('Growth & Lifecycle', 'growth-and-lifecycle'),
          topic('Ending Things', 'ending-things')
        ]
      },
      {
        text: 'Work with others',
        collapsed: true,
        items: [
          topic('Leadership', 'leadership'),
          topic('Working with Sales, Support & Success', 'working-with-customer-teams'),
          topic('Interview Prep', 'interview-prep')
        ]
      }
    ]
  },
  {
    text: 'Resources',
    collapsed: true,
    items: [
      listing('Templates', 'templates'),
      listing('Case Studies', 'case-studies'),
      { text: 'Study Groups', link: '/study-groups.md' },
      { text: 'Books', link: '/resources/books.md' },
      { text: 'Talks', link: '/resources/talks.md' },
      { text: 'Papers', link: '/resources/papers.md' }
    ]
  }
]

// Site paths as VitePress serves them: no leading slash, no `.md`, and a
// trailing slash for a folder's index page.
const sitePath = (link) => link.replace(/^\//, '').replace(/(^|\/)index\.md$/, '$1').replace(/\.md$/, '')
const links = (items) => items.flatMap(item => [...(item.link ? [sitePath(item.link)] : []), ...links(item.items || [])])
const inSidebar = new Set(links(sidebar))

// https://vitepress.dev/reference/site-config
export default defineConfig({
  title: "Product Engineer",
  description,
  base,
  cleanUrls: true,
  lastUpdated: true,
  sitemap: {
    hostname: siteUrl,
    transformItems: (items) => items.filter(item => !hidden.includes(sitePath(item.url)))
  },
  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: `${base}favicon.svg` }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:site_name', content: 'Product Engineer' }],
    ['meta', { property: 'og:image', content: `${siteUrl}social-preview.png` }],
    ['meta', { property: 'og:image:width', content: '1774' }],
    ['meta', { property: 'og:image:height', content: '887' }],
    ['meta', { name: 'twitter:card', content: 'summary_large_image' }]
  ],
  transformPageData(pageData) {
    const path = sitePath(pageData.relativePath)
    const url = siteUrl + path
    pageData.frontmatter.head ??= []
    pageData.frontmatter.head.push(
      ['link', { rel: 'canonical', href: url }],
      ['meta', { property: 'og:url', content: url }],
      ['meta', { property: 'og:title', content: pageData.title || 'Product Engineer' }],
      ['meta', { property: 'og:description', content: pageData.description || description }]
    )
    // The pager follows the sidebar. A page outside it would otherwise show a
    // lone "next" link to the first sidebar entry; the home page keeps that
    // link because Foundations is where it sends readers anyway.
    // Keep the spoiler pages out of search engines as well as the site search.
    if (hidden.includes(path)) pageData.frontmatter.head.push(['meta', { name: 'robots', content: 'noindex' }])
    if (path && !inSidebar.has(path)) {
      pageData.frontmatter.prev ??= false
      pageData.frontmatter.next ??= false
    }
  },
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
  themeConfig: {
    // https://vitepress.dev/reference/default-theme-config
    nav: [
      { text: 'Home', link: '/' },
      { text: 'Foundations', link: '/foundations/' },
      { text: 'Role Tracks', link: '/#choose-your-path' },
      { text: 'Topic Map', link: '/topics/' },
      { text: 'Templates', link: '/templates/' },
      { text: 'Case Studies', link: '/case-studies/' },
    ],

    sidebar,

    search: {
      provider: 'local',
      options: {
        // Setting _render replaces VitePress's own `search: false` check, so keep it.
        _render(src, env, md) {
          const html = md.render(src, env)
          return env.frontmatter?.search === false || hidden.includes(sitePath(env.relativePath)) ? '' : html
        }
      }
    },

    editLink: {
      pattern: 'https://github.com/hatefrad/product-engineer/edit/main/:path',
      text: 'Edit this page on GitHub'
    },

    socialLinks: [
      { icon: 'github', link: 'https://github.com/hatefrad/product-engineer' }
    ]
  }
})
