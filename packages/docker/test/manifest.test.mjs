import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, existsSync } from 'node:fs'
import { createRequire } from 'node:module'

const require = createRequire(import.meta.url)

test('a linha do dsh.bundle.patch e os exports', () => {
  const pkg = require('../package.json')
  assert.equal(pkg.dsh.bundle.patch, './cordis.patch.yml')
  assert.ok(existsSync(new URL('../cordis.patch.yml', import.meta.url)))
  assert.equal(pkg.exports['./package.json'], './package.json')
})

test('a linha de insert do cordis.patch.yml se chama dsh-docker', () => {
  const patch = readFileSync(new URL('../cordis.patch.yml', import.meta.url), 'utf8')
  assert.match(patch, /name: '@stardustlc\/dsh-docker'/)
  assert.match(patch, /- insert:/)
})

test('a operação no host não tem dependência extra de engine e o controle de atualização usa a biblioteca compartilhada + nome e versão', () => {
  const pkg = require('../package.json')
  assert.deepEqual(Object.keys(pkg.dependencies), ['@stardustlc/dsh-updates'])
  assert.match(pkg.dependencies['@stardustlc/dsh-updates'], /^\d+\.\d+\.\d+$/, 'Shared update dependency must be pinned exactly')
  assert.equal(pkg.name, '@stardustlc/dsh-docker')
  assert.match(pkg.version, /^\d+\.\d+\.\d+$/)
  assert.equal(pkg.dsh.manifestVersion, 1)
  assert.equal(pkg.exports['./locale/*.json'], './locale/*.json')
  assert.ok(existsSync(new URL('../locale/zh.json', import.meta.url)))
  assert.ok(existsSync(new URL('../locale/en.json', import.meta.url)))
})

test('no unload do Cordis 4, ctx.effect limpa todas as ferramentas', async () => {
  const { apply } = await import('../lib/index.js')
  const active = new Set()
  const effects = []
  apply({
    subprocess: { spawn() { throw new Error('unused') } },
    tools: {
      register(def) {
        active.add(def.name)
        return () => active.delete(def.name)
      },
    },
    on() { return () => {} },
    effect(fn) { effects.push(fn()) },
  }, {})
  assert.equal(active.size, 7)
  for (const dispose of effects) dispose?.()
  assert.equal(active.size, 0)
})
