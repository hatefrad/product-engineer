#!/usr/bin/env node
import { mkdir, open, readFile, readdir, rm, rmdir } from 'node:fs/promises'
import { join, resolve } from 'node:path'

const source = new URL('../foundations/', import.meta.url)
const site = 'https://hatefrad.github.io/product-engineer/foundations/'
const destination = resolve('product-engineering-workbook')

async function createWorkbook() {
  const units = (await readdir(source)).filter(name => /^\d\d-.*\.md$/.test(name)).sort()
  if (!units.length) throw new Error('The package contains no Foundations units.')

  const worksheets = []
  for (const name of units) {
    const lesson = await readFile(new URL(name, source), 'utf8')
    const template = /^(## Output:[^\n]*\n\n)^```\n([\s\S]*?)^```$/m
    if (!template.test(lesson)) throw new Error(`Missing editable template in ${name}`)
    const worksheet = lesson.replace(template, '$1$2').replace(/\]\(([^)\s]+)\)/g, (link, target) => {
      if (units.includes(target) || target.startsWith('#') || /^https?:/.test(target)) return link
      const url = new URL(target, site)
      url.pathname = url.pathname.replace(/\.md$/, '')
      return `](${url.href})`
    })
    const attribution = '[Product Engineer Foundations](https://hatefrad.github.io/product-engineer/foundations/) · Hatef Rad · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)'
    worksheets.push({ name, worksheet: worksheet.trimEnd() + '\n\n' + attribution + '\n' })
  }

  const createdFiles = []
  await mkdir(destination)
  try {
    for (const { name, worksheet } of worksheets) {
      const file = await open(join(destination, name), 'wx')
      createdFiles.push(name)
      try {
        await file.writeFile(worksheet)
      } finally {
        await file.close()
      }
    }
  } catch (error) {
    // Remove only files created by this invocation.
    for (const name of createdFiles) await rm(join(destination, name), { force: true })
    await rmdir(destination)
    throw error
  }
  console.log(`Your workbook is ready. Open ${join(destination, units[0])} to start.`)
}

const args = process.argv.slice(2)
if (args.length) {
  console.log('Usage: prodengineer\nCreate product-engineering-workbook/ in the current directory.')
  process.exitCode = args.length === 1 && ['--help', '-h'].includes(args[0]) ? 0 : 1
} else {
  try {
    await createWorkbook()
  } catch (error) {
    console.error(error.code === 'EEXIST'
      ? 'The workbook path already exists. Run prodengineer in another directory.'
      : error.message)
    process.exitCode = 1
  }
}
