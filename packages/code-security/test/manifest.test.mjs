import test from 'node:test'
import assert from 'node:assert/strict'
import { createRequire } from 'node:module'
import { existsSync } from 'node:fs'
import { apply, inject } from '../lib/index.js'
const require = createRequire(import.meta.url)
const pkg = require('../package.json')

test('campos do manifest', () => {
  assert.equal(pkg.name, 'dsh-code-security')
  assert.match(pkg.version, /^\d+\.\d+\.\d+$/)
  assert.equal(pkg.dsh.bundle.patch, './cordis.patch.yml')
  assert.ok(pkg.files.includes('lib'))
  assert.equal(pkg.exports['./client'], './lib/client.js')
  assert.ok(pkg.dsh.client.inject.includes('@deepseek-ai/dsh-client-ui-settings'))
  assert.ok(existsSync(new URL('../cordis.patch.yml', import.meta.url)))
})

test('apply registra as 10 ferramentas, monta a porta de aprovação alpha.4 no pre-execute e faz dispose', async () => {
  const names = []
  const definitions = []
  const listeners = {}
  const listenerOptions = {}
  const ctx = {
    subprocess: { spawn: async () => ({}) },
    tools: { register(def) { definitions.push(def); names.push(def.name); return () => names.splice(names.indexOf(def.name), 1) } },
    on(e, l, options) { listeners[e] = l; listenerOptions[e] = options },
  }
  apply(ctx, {})
  assert.deepEqual(names, ['secure_scan', 'secure_diff', 'secure_fix_verify', 'secure_report', 'secure_export', 'secure_baseline', 'secure_deps', 'secure_policy_show', 'secure_policy_set', 'secure_health'])
  assert.ok(definitions.every(definition => !('gate' in definition)))
  assert.equal(listenerOptions['tools/pre-execute'].prepend, true)
  assert.deepEqual(await listeners['tools/pre-execute']({ name: 'secure_policy_set', arguments: {} }, async () => ({ kind: 'allow' })), {
    kind: 'ask',
    reason: 'Sobrescrever a política de segurança .code-security.json do projeto',
  })
  assert.equal(await listeners['tools/pre-execute']({ name: 'secure_export', arguments: {} }, async () => 'next'), 'next')
  assert.deepEqual(await listeners['tools/pre-execute']({ name: 'secure_export', arguments: { path: 'report.sarif' } }, async () => 'next'), {
    kind: 'ask',
    reason: 'Exportar o relatório de segurança para report.sarif',
  })
  listeners.dispose()
  assert.equal(names.length, 0)
  assert.deepEqual(inject, ['tools', 'subprocess'])
})

test('invalid plugin configuration keeps DSH loadable but cannot silently pass a fallback scan', async () => {
  const definitions = []; let calls = 0
  apply({ tools: { register(def) { definitions.push(def); return () => {} } }, subprocess: { spawn() { calls++; throw new Error('fixture executable missing') } } }, { engines: ['unknown'] })
  await assert.rejects(definitions.find(t => t.name === 'secure_scan').execute({}, {}), /Corrija a configuração do plugin antes de varrer/)
  assert.equal(calls, 0)
  const health = await definitions.find(t => t.name === 'secure_health').execute({}, {})
  assert.equal(health.ok, false); assert.match(health.configurationError, /motor/)
})
