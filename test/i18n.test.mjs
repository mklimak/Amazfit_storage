import test from 'node:test'
import assert from 'node:assert/strict'
import { TEXTS, DEFAULT_LANG, normalizeLang, nextLang } from '../utils/i18n.js'

test('English is the default, unknown values fall back to it', () => {
  assert.equal(DEFAULT_LANG, 'en')
  assert.equal(normalizeLang(undefined), 'en')
  assert.equal(normalizeLang('toString'), 'en')
  assert.equal(normalizeLang('sk'), 'sk')
})

test('switching goes EN -> SK -> EN', () => {
  assert.equal(nextLang('en'), 'sk')
  assert.equal(nextLang('sk'), 'en')
})

test('both languages have the same texts', () => {
  assert.deepEqual(Object.keys(TEXTS.sk), Object.keys(TEXTS.en))
})
