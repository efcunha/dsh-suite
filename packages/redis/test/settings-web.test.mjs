import { test } from 'node:test'
import assert from 'node:assert/strict'
import { createRedisSettingsBackend, RedisSettingsError, REDIS_API_ROUTE, REDIS_SETTINGS_ROUTE } from '../lib/web.js'

/**
 * Provedor de settings de mentira.
 *
 * O documento persistido é o MESMO objeto de configuração que o backend lê: no host, o serviço
 * settings grava e a configuração viva (volatile) é reaplicada em seguida. Aqui o `mutate`
 * aplica as operações diretamente nesse documento, reproduzindo esse efeito.
 */
function makeProvider(doc) {
  let revision = 1
  return {
    doc,
    get revision() { return revision },
    writable: true,
    describe() {
      return [{ ns: 'redis', revision, user: { ...doc } }]
    },
    async mutate(ns, ops) {
      for (const op of ops) {
        const path = op.path
        let cursor = doc
        for (let i = 0; i < path.length - 1; i++) {
          const key = path[i]
          cursor[key] = typeof cursor[key] === 'object' && cursor[key] !== null ? { ...cursor[key] } : {}
          cursor = cursor[key]
        }
        cursor[path[path.length - 1]] = op.value
      }
      revision++
      return { revision }
    },
  }
}

function makeBackend(doc = {}, options = {}) {
  const provider = makeProvider(doc)
  const backend = createRedisSettingsBackend(null, doc, {
    getProvider: () => provider,
    env: {},
    ...options,
  })
  return { backend, provider }
}

function post(body, extraHeaders = {}) {
  return new Request('http://127.0.0.1' + REDIS_API_ROUTE, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'X-DSH-REDIS': '1', host: '127.0.0.1', ...extraHeaders },
    body: JSON.stringify(body),
  })
}

function get() {
  return new Request('http://127.0.0.1' + REDIS_API_ROUTE, {
    method: 'GET',
    headers: { 'X-DSH-REDIS': '1', host: '127.0.0.1' },
  })
}

test('As rotas do plugin são as esperadas', () => {
  assert.equal(REDIS_API_ROUTE, '/api/dsh-redis/settings')
  assert.equal(REDIS_SETTINGS_ROUTE, '/_dsh/dsh-redis/settings')
})

test('O snapshot expõe as conexões sem as senhas', () => {
  const { backend } = makeBackend({
    connections: [{ name: 'cache', host: 'redis.internal', port: 6380, password: 'segredo', db: 2, keyPrefix: 'cache:' }],
  })
  const snapshot = backend.snapshot()
  assert.equal(snapshot.connections.length, 1)
  const view = snapshot.connections[0]
  assert.equal(view.name, 'cache')
  assert.equal(view.host, 'redis.internal')
  assert.equal(view.port, 6380)
  assert.equal(view.db, 2)
  assert.equal(view.keyPrefix, 'cache:')
  assert.equal(view.hasPassword, true)
  assert.equal(view.passwordSource, 'config')
  assert.equal(JSON.stringify(snapshot).includes('segredo'), false)
})

test('Sem conexões configuradas, o snapshot avisa o fallback local', () => {
  const { backend } = makeBackend({})
  const snapshot = backend.snapshot()
  assert.equal(snapshot.implicitLocalDefault, true)
  assert.equal(snapshot.connections.length, 0)
  assert.equal(snapshot.guardrails.writeApproval, true)
  assert.equal(snapshot.guardrails.allowDestructive, false)
})

test('Sem o cabeçalho de origem, a requisição é recusada', async () => {
  const { backend } = makeBackend({})
  const response = await backend.fetch(new Request('http://127.0.0.1' + REDIS_API_ROUTE, { method: 'GET' }))
  assert.equal(response.status, 403)
})

test('O GET devolve o snapshot', async () => {
  const { backend } = makeBackend({ connections: [{ name: 'cache', host: 'redis.internal' }] })
  const response = await backend.fetch(get())
  assert.equal(response.status, 200)
  const payload = await response.json()
  assert.equal(payload.snapshot.connections.length, 1)
})

test('Uma ação desconhecida devolve 400', async () => {
  const { backend } = makeBackend({})
  const response = await backend.fetch(post({ action: 'nao-existe' }))
  assert.equal(response.status, 400)
  const payload = await response.json()
  assert.equal(payload.code, 'invalid_action')
})

test('Salvar uma conexão grava pelo serviço settings e devolve o novo snapshot', async () => {
  const doc = {}
  const { backend, provider } = makeBackend(doc)
  const before = backend.snapshot()
  const response = await backend.fetch(post({
    action: 'saveConnection',
    revision: before.revision,
    connection: { name: 'cache', host: 'redis.internal', port: 6379 },
  }))
  assert.equal(response.status, 200)
  const payload = await response.json()
  assert.equal(payload.saved, 'cache')
  assert.equal(payload.snapshot.connections.length, 1)
  assert.equal(payload.snapshot.connections[0].host, 'redis.internal')
  assert.equal(provider.doc.connections.length, 1)
})

test('A senha nunca volta no snapshot depois de salva', async () => {
  const { backend } = makeBackend({})
  const before = backend.snapshot()
  const response = await backend.fetch(post({
    action: 'saveConnection',
    revision: before.revision,
    connection: { name: 'cache', host: 'redis.internal', password: 'super-secreta' },
  }))
  const payload = await response.json()
  assert.equal(JSON.stringify(payload.snapshot).includes('super-secreta'), false)
  assert.equal(payload.snapshot.connections[0].hasPassword, true)
})

test('Remover uma conexão atualiza a lista', async () => {
  const doc = { connections: [{ name: 'cache', host: 'redis.internal' }] }
  const { backend } = makeBackend(doc)
  const before = backend.snapshot()
  const response = await backend.fetch(post({ action: 'removeConnection', revision: before.revision, name: 'cache' }))
  assert.equal(response.status, 200)
  const payload = await response.json()
  assert.equal(payload.removed, 'cache')
  assert.equal(payload.snapshot.connections.length, 0)
})

test('Uma revisão desatualizada devolve conflito', async () => {
  const { backend } = makeBackend({})
  const response = await backend.fetch(post({
    action: 'saveConnection',
    revision: 'revisao-antiga',
    connection: { name: 'cache', host: 'redis.internal' },
  }))
  assert.equal(response.status, 409)
  const payload = await response.json()
  assert.equal(payload.code, 'conflict')
})

test('Salvar as proteções grava readOnly, writeApproval e allowDestructive', async () => {
  const doc = {}
  const { backend, provider } = makeBackend(doc)
  const before = backend.snapshot()
  const response = await backend.fetch(post({
    action: 'saveGuardrails',
    revision: before.revision,
    readOnly: true,
    writeApproval: false,
    allowDestructive: true,
    maxKeys: 50,
    poolMin: 1,
    poolMax: 8,
    commandTimeoutMs: 1500,
  }))
  assert.equal(response.status, 200)
  const payload = await response.json()
  assert.equal(payload.snapshot.guardrails.readOnly, true)
  assert.equal(payload.snapshot.guardrails.writeApproval, false)
  assert.equal(payload.snapshot.guardrails.allowDestructive, true)
  assert.equal(payload.snapshot.guardrails.maxKeys, 50)
  assert.equal(payload.snapshot.guardrails.poolMax, 8)
  assert.equal(payload.snapshot.guardrails.commandTimeoutMs, 1500)
  assert.equal(provider.doc.tools.allowDestructive, true)
  assert.equal(provider.doc.pool.max, 8)
})

test('Proteções com valores fora da faixa são recusadas', async () => {
  const { backend } = makeBackend({})
  const before = backend.snapshot()
  const response = await backend.fetch(post({
    action: 'saveGuardrails',
    revision: before.revision,
    maxKeys: 0,
  }))
  assert.equal(response.status, 400)
})

test('O teste de conectividade devolve ok e duração', async () => {
  const { backend } = makeBackend({ connections: [{ name: 'cache', host: '127.0.0.1', port: 6399 }] }, { testTimeoutMs: 200 })
  const response = await backend.fetch(post({ action: 'testConnection', name: 'cache' }))
  assert.equal(response.status, 200)
  const payload = await response.json()
  assert.equal(typeof payload.test.ok, 'boolean')
  assert.equal(typeof payload.test.durationMs, 'number')
})

test('Uma configuração somente leitura recusa a gravação', async () => {
  const { backend, provider } = makeBackend({})
  provider.writable = false
  const before = backend.snapshot()
  const response = await backend.fetch(post({
    action: 'saveConnection',
    revision: before.revision,
    connection: { name: 'cache', host: 'redis.internal' },
  }))
  assert.equal(response.status, 403)
  const payload = await response.json()
  assert.equal(payload.code, 'readonly')
})

test('A exceção do backend carrega status e código', () => {
  const error = new RedisSettingsError('mensagem', 418, 'teapot')
  assert.equal(error.status, 418)
  assert.equal(error.code, 'teapot')
})
