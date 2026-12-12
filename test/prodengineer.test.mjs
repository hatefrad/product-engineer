import assert from 'node:assert/strict'
import { execFile } from 'node:child_process'
import { existsSync } from 'node:fs'
import { appendFile, mkdtemp, readFile, readdir, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { test } from 'node:test'
import { fileURLToPath } from 'node:url'
import { promisify } from 'node:util'

const cli = fileURLToPath(new URL('../bin/prodengineer.mjs', import.meta.url))
const repo = fileURLToPath(new URL('../', import.meta.url))
const foundations = join(repo, 'foundations')
const site = 'https://hatefrad.github.io/product-engineer/'
const units = (await readdir(foundations)).filter(name => /^\d\d-.*\.md$/.test(name)).sort()

// Runs the CLI in `cwd` and resolves with its exit code and output either way.
const run = (cwd, ...args) => promisify(execFile)(process.execPath, [cli, ...args], { cwd })
  .then(({ stdout, stderr }) => ({ code: 0, stdout, stderr }), ({ code, stdout, stderr }) => ({ code, stdout, stderr }))

async function inTempDir(fn) {
  const dir = await mkdtemp(join(tmpdir(), 'prodengineer-'))
  try {
    await fn(dir)
  } finally {
    await rm(dir, { recursive: true, force: true })
  }
}

test('creates one worksheet per Foundations unit', () => inTempDir(async (dir) => {
  const { code, stdout } = await run(dir)
  assert.equal(code, 0)
  assert.match(stdout, /Your workbook is ready/)
  assert.deepEqual((await readdir(join(dir, 'product-engineering-workbook'))).sort(), units)
}))

test('each worksheet has an editable template, working links, and attribution', () => inTempDir(async (dir) => {
  await run(dir)
  let unitLinks = 0
  for (const name of units) {
    const lesson = await readFile(join(foundations, name), 'utf8')
    const worksheet = await readFile(join(dir, 'product-engineering-workbook', name), 'utf8')

    // The lesson fences its output template. The worksheet carries the same
    // template text as plain Markdown, so the learner can type into it.
    const template = lesson.match(/^## Output:[^\n]*\n\n```\n([\s\S]*?)^```$/m)
    assert.ok(template && template[1].trim(), `${name}: lesson has a fenced output template`)
    assert.ok(worksheet.includes(`\n\n${template[1]}`), `${name}: worksheet keeps the template text`)
    assert.ok(!worksheet.includes('```\n' + template[1]), `${name}: worksheet template is unfenced`)

    for (const [, target] of worksheet.matchAll(/\]\(([^)\s]+)\)/g)) {
      if (target.startsWith('#')) continue
      // Links between units stay local, so they open the neighbouring worksheet.
      if (units.includes(target)) { unitLinks++; continue }
      // Every other link in the lesson was relative to the repo and would break
      // in the workbook folder. It must now point at the page the site serves
      // for a file that exists: `<path>.md`, or `<path>/README.md` for a folder.
      assert.match(target, /^https?:/, `${name}: ${target} is still relative`)
      if (!target.startsWith(site)) continue
      const path = new URL(target).pathname.slice(new URL(site).pathname.length)
      assert.doesNotMatch(path, /\.md$/, `${name}: ${target} keeps .md`)
      const file = join(repo, path.endsWith('/') || path === '' ? `${path}README.md` : `${path}.md`)
      assert.ok(existsSync(file), `${name}: ${target} has no page behind it`)
    }

    assert.match(worksheet, /[^\n]\n\n\[Product Engineer Foundations\]\(https:[^)]+\) · Hatef Rad · \[CC BY 4\.0\]\(https:\/\/creativecommons\.org\/licenses\/by\/4\.0\/\)\n$/)
  }
  assert.ok(unitLinks > 0, 'at least one unit links to another unit')
}))

test('refuses to overwrite an existing workbook', () => inTempDir(async (dir) => {
  await run(dir)
  const file = join(dir, 'product-engineering-workbook', units[0])
  await appendFile(file, '\nA learner answer that must survive.\n')
  const before = await readFile(file, 'utf8')

  const { code, stderr } = await run(dir)
  assert.equal(code, 1)
  assert.match(stderr, /already exists/)
  assert.equal(await readFile(file, 'utf8'), before)
  assert.deepEqual((await readdir(join(dir, 'product-engineering-workbook'))).sort(), units)
}))

test('prints usage for --help and rejects other arguments', () => inTempDir(async (dir) => {
  const help = await run(dir, '--help')
  assert.equal(help.code, 0)
  assert.match(help.stdout, /^Usage: prodengineer/)

  const unknown = await run(dir, '--force')
  assert.equal(unknown.code, 1)
  assert.match(unknown.stdout, /^Usage: prodengineer/)
  assert.deepEqual(await readdir(dir), [])
}))
