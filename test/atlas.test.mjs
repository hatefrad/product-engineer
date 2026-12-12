// Checks that the navigation pages cover everything in topics/: a topic or a
// lesson template that exists on disk but is missing from a map, an index, a
// track, or the sidebar is content nobody can find.
import assert from 'node:assert/strict'
import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { test } from 'node:test'

const repo = fileURLToPath(new URL('..', import.meta.url))
const read = (path) => readFileSync(repo + path, 'utf8')
const dirs = (path) => readdirSync(repo + path, { withFileTypes: true })
  .filter(entry => entry.isDirectory() && existsSync(`${repo}${path}/${entry.name}/README.md`))
  .map(entry => entry.name)

const topics = dirs('topics')
const tracks = dirs('tracks')

// The lesson's "In Practice" section, up to the next section heading that is
// not inside a fenced template.
function inPractice(lesson) {
  const lines = []
  let inSection = false
  let inFence = false
  for (const line of read(lesson).split('\n')) {
    if (line.startsWith('```')) inFence = !inFence
    else if (!inFence && line.startsWith('## ')) {
      if (inSection) break
      inSection = line.startsWith('## In Practice')
      continue
    }
    if (inSection) lines.push(line)
  }
  return lines.join('\n')
}

const lessonsWithTemplates = topics.flatMap(topic => readdirSync(`${repo}topics/${topic}`)
  .filter(name => /^\d\d-.*\.md$/.test(name))
  .map(name => `topics/${topic}/${name}`)
  .filter(lesson => inPractice(lesson).includes('```')))

const missing = (page, links, what) => {
  const text = read(page)
  const absent = links.filter(link => !text.includes(link))
  assert.deepEqual(absent, [], `${page} is missing ${what}`)
}

test('the repo has topics, tracks and lesson templates to check', () => {
  assert.ok(topics.length >= 18, `found ${topics.length} topics`)
  assert.ok(tracks.length >= 5, `found ${tracks.length} tracks`)
  assert.ok(lessonsWithTemplates.length >= 40, `found ${lessonsWithTemplates.length} lessons with templates`)
})

test('every topic is on the topic map', () => {
  missing('topics/README.md', topics.map(topic => `](${topic}/)`), 'a row for these topics')
})

test('every topic is in the root README', () => {
  missing('README.md', topics.map(topic => `](topics/${topic}/)`), 'a Topics entry for these topics')
})

test('every topic is in the sidebar', () => {
  missing('.vitepress/config.mjs', topics.map(topic => `'${topic}'`), 'a sidebar entry for these topics')
})

test('every track lists every topic by phase', () => {
  for (const track of tracks) {
    missing(`tracks/${track}/README.md`, topics.map(topic => `](../../topics/${topic}/)`), 'these topics in "Every topic, by phase"')
  }
})

test('every topic says where it fits in every track', () => {
  // Product Sense has a lens page inside each track instead of a table.
  for (const topic of topics.filter(topic => topic !== 'product-sense')) {
    missing(`topics/${topic}/README.md`, tracks.map(track => `](../../tracks/${track}/)`), 'an "In the Tracks" row for these tracks')
  }
  for (const track of tracks) assert.ok(existsSync(`${repo}tracks/${track}/product-sense.md`), `${track} has no product sense lens`)
})

test('every lesson template is in the templates index', () => {
  missing('templates/README.md', lessonsWithTemplates.map(lesson => `](../${lesson}#in-practice)`), 'a row for the templates in these lessons')
})

test('every link in the templates index points at a lesson with an In Practice section', () => {
  const links = [...read('templates/README.md').matchAll(/\]\(\.\.\/(topics\/[^)#]+\.md)#in-practice\)/g)].map(match => match[1])
  assert.ok(links.length >= 40, `found ${links.length} links`)
  for (const lesson of links) {
    assert.ok(existsSync(repo + lesson), `${lesson} does not exist`)
    assert.ok(inPractice(lesson).trim(), `${lesson} has no "In Practice" section`)
  }
})

test('the home page links every path', () => {
  missing('README.md', ['](foundations/)', ...tracks.map(track => `](tracks/${track}/)`)], 'a "Choose Your Path" row for these')
})

test('every track README links each of its parts', () => {
  for (const track of tracks) {
    const modules = readdirSync(`${repo}tracks/${track}`).filter(name => /^\d\d-.*\.md$/.test(name))
    assert.equal(modules.length, 3, `${track} has ${modules.length} modules, and its README says three`)
    const parts = ['transition-timeline.md', ...modules, 'product-sense.md', 'story-bank/template.md', 'story-bank/examples.md', 'capstone.md']
    for (const part of parts) assert.ok(existsSync(`${repo}tracks/${track}/${part}`), `tracks/${track}/${part} does not exist`)
    missing(`tracks/${track}/README.md`, parts.map(part => `](${part})`), 'a link to these parts in "How This Track Works"')
  }
})
