import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { checkDescription, checkTitle, findDuplicates } from './metadata-rules.ts'

const errors = (issues) => issues.filter((i) => i.level === 'error')

test('descriptions are graded against Bing limits and the preferred range', () => {
  assert.equal(errors(checkDescription(undefined)).length, 1)
  assert.equal(errors(checkDescription('   ')).length, 1)
  assert.equal(errors(checkDescription('Too short.')).length, 1)
  assert.equal(errors(checkDescription('x'.repeat(161))).length, 1)
  assert.deepEqual(checkDescription('x'.repeat(150)), [])
  assert.equal(checkDescription('x'.repeat(120))[0].level, 'warning')
  assert.equal(checkDescription('x'.repeat(160))[0].level, 'warning')
})

test('descriptions are reported, never rewritten', () => {
  const text = 'x'.repeat(200)
  checkDescription(text)
  assert.equal(text.length, 200)
})

test('titles must exist and long titles are flagged', () => {
  assert.equal(errors(checkTitle('')).length, 1)
  assert.deepEqual(checkTitle('About Soinix | Modern Distribution Infrastructure'), [])
  assert.equal(checkTitle('x'.repeat(70))[0].level, 'warning')
})

test('duplicate values are detected case-insensitively', () => {
  const dupes = findDuplicates([
    { key: '/a', value: 'Same text' },
    { key: '/b', value: 'same text ' },
    { key: '/c', value: 'Different' },
  ])
  assert.deepEqual([...dupes.values()], [['/a', '/b']])
})

/** Reads a top-level frontmatter string field, handling YAML single and double quoting. */
function frontmatterField(source, field) {
  const block = source.match(/^---\n([\s\S]*?)\n---/)?.[1] ?? ''
  const raw = block.match(new RegExp(`^${field}:[ \\t]*(.*)$`, 'm'))?.[1]?.trim()
  if (!raw || raw === '|' || raw === '>') return undefined
  if (raw.startsWith("'")) return raw.slice(1, -1).replace(/''/g, "'")
  if (raw.startsWith('"')) return raw.slice(1, -1).replace(/\\"/g, '"')
  return raw
}

for (const collection of ['blog', 'resources']) {
  const dir = join(process.cwd(), '.v0-cms', collection)
  const files = readdirSync(dir).filter((f) => f.endsWith('.md'))

  test(`every ${collection} entry has a valid SEO description`, () => {
    const failures = []
    const entries = files.map((file) => {
      const description = frontmatterField(readFileSync(join(dir, file), 'utf8'), 'description')
      for (const issue of errors(checkDescription(description))) failures.push(`${file}: ${issue.message}`)
      return { key: file, value: description }
    })
    for (const keys of findDuplicates(entries).values()) failures.push(`duplicate description: ${keys.join(', ')}`)
    assert.deepEqual(failures, [], 'Set a 25–160 character `description` in frontmatter; the standfirst fallback is not checked for length.')
  })
}
