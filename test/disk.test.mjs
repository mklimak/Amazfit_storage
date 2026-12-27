import test from 'node:test'
import assert from 'node:assert/strict'
import { segments, widths, formatBytes } from '../utils/disk.js'

const MB = 1024 * 1024

test('segments: zvyšok do kapacity je „other“', () => {
  const parts = segments({ total: 100, free: 40, system: 30, app: 10, watchface: 5, music: 0 })
  assert.deepEqual(parts.map((p) => p.bytes), [30, 10, 5, 0, 15, 40])
})

test('segments: súčet nad kapacitu nedá záporné „other“', () => {
  const parts = segments({ total: 100, free: 60, system: 50 })
  assert.equal(parts.find((p) => p.key === 'other').bytes, 0)
})

test('widths: spolu presne šírka pruhu, malá časť je viditeľná', () => {
  const out = widths([{ bytes: 1 }, { bytes: 0 }, { bytes: 999999 }], 336)
  assert.deepEqual(out, [2, 0, 334])
  assert.deepEqual(widths([{ bytes: 0 }], 336), [0])
})

test('formatBytes', () => {
  assert.equal(formatBytes(0), '0 B')
  assert.equal(formatBytes(2048), '2 kB')
  assert.equal(formatBytes(5.5 * MB), '5.5 MB')
  assert.equal(formatBytes(512 * MB), '512 MB')
  assert.equal(formatBytes(3.5 * 1024 * MB), '3.50 GB')
})
