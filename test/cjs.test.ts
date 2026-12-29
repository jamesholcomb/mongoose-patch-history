import assert from 'node:assert/strict'
import { createRequire } from 'node:module'
import { describe, it } from 'vitest'

const require = createRequire(import.meta.url)

describe('CommonJS build', () => {
  it('exposes the default plugin and named exports', () => {
    const pkg = require('mongoose-patch-history')

    assert.equal(typeof pkg, 'function')
    assert.equal(typeof pkg.default, 'function')
    assert.equal(typeof pkg.applyPatch, 'function')
    assert.equal(typeof pkg.compare, 'function')
    assert.equal(typeof pkg.RollbackError, 'function')
    assert.equal(typeof pkg.defaultOptions, 'object')
  })
})
