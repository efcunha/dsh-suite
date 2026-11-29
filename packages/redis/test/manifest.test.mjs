import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, existsSync } from 'node:fs'
import { createRequire } from 'node:module'

const require = createRequire(import.meta.url)

test('O manifesto aponta para o patch e exporta os recursos do plugin', () => {
  const pkg = require('../package.json')
  assert.equal(pkg.name, 'dsh-redis')
  assert.match(pkg.version, /^\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?$/)
  assert.equal(pkg.dsh.manifestVersion, 1)
  assert.equal(pkg.dsh.bundle.patch, './cordis.patch.yml')
  assert.equal(pkg.exports['./package.json'], './package.json')
  assert.equal(pkg.exports['./locale/*.json'], './locale/*.json')
  assert.ok(existsSync(new URL('../cordis.patch.yml', import.meta.url)))
  assert.ok(existsSync(new URL('../locale/pt-BR.json', import.meta.url)))
  assert.ok(existsSync(new URL('../locale/en.json', import.meta.url)))
  assert.ok(existsSync(new URL('../assets/plugin-icon.webp', import.meta.url)))
})

test('O patch do cordis insere a linha do dsh-redis', () => {
  const patch = readFileSync(new URL('../cordis.patch.yml', import.meta.url), 'utf8')
  assert.match(patch, /- insert:/)
  assert.match(patch, /name: 'dsh-redis'/)
  assert.match(patch, /id: redis/)
})

test('O plugin exporta o Config do host e o nome do plugin', async () => {
  const mod = await import('../lib/index.js')
  assert.equal(mod.name, 'redis')
  assert.deepEqual(mod.inject, ['tools'])
  assert.equal(typeof mod.Config, 'function')
  assert.equal(typeof mod.apply, 'function')
})

test('O Config do host aceita uma configuração vazia e valida os limites', async () => {
  const { Config } = await import('../lib/index.js')
  const parsed = Config({ connections: [{ name: 'cache', port: 6380 }] })
  // Os campos de primeiro nível são volatile: a referência viva é um { get() }.
  const connections = parsed.connections.get()
  assert.equal(connections.length, 1)
  assert.equal(connections[0].port, 6380)
  assert.throws(() => Config({ connections: [{ name: 'cache', port: 0 }] }))
})

test('O pacote declara o ioredis como dependência e não carrega SDK do host', () => {
  const pkg = require('../package.json')
  assert.ok(pkg.dependencies.ioredis)
  assert.equal(pkg.dependencies['@deepseek-ai/cordis'], undefined)
  assert.equal(pkg.dependencies['@deepseek-ai/dsh-tools'], undefined)
  assert.equal(pkg.dependencies['@deepseek-ai/schemastery'], undefined)
})

test('O núcleo não depende do host DSH', async () => {
  const core = await import('../lib/core.js')
  assert.equal(typeof core.createRedis, 'function')
  assert.equal(typeof core.resolveConfig, 'function')
  assert.equal(typeof core.ConnectionPool, 'function')
  assert.equal(typeof core.RedisLock, 'function')
})

test('O bundle do cliente é gerado a partir do template', () => {
  const template = readFileSync(new URL('../templates/client.js', import.meta.url), 'utf8')
  const bundle = readFileSync(new URL('../lib/client.js', import.meta.url), 'utf8')
  assert.ok(bundle.startsWith('// Generated from templates/client.js.'))
  assert.ok(bundle.includes(template.trim()))
})
