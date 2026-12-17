import { test } from 'node:test'
import assert from 'node:assert/strict'
import { isIndexableDeployment } from './indexing.ts'

test('only the Vercel production environment is indexable', () => {
  assert.equal(isIndexableDeployment({ VERCEL_ENV: 'production' }), true)
})

test('preview and development deployments are not indexable', () => {
  assert.equal(isIndexableDeployment({ VERCEL_ENV: 'preview' }), false)
  assert.equal(isIndexableDeployment({ VERCEL_ENV: 'development' }), false)
})

test('a build without VERCEL_ENV fails closed to noindex', () => {
  assert.equal(isIndexableDeployment({}), false)
  assert.equal(isIndexableDeployment({ NODE_ENV: 'production' }), false)
  assert.equal(isIndexableDeployment({ VERCEL_ENV: 'Production' }), false)
})
