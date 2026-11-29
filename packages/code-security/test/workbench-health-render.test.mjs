/**
 * Aceitação da renderização do resultado de "Verificar ferramentas".
 *
 * O código do painel é JS escrito à mão (sem passar pelo tsc). Aqui reutilizamos
 * a mesma técnica de workbench-registration.test.mjs: carregamos lib/client.js
 * numa vm, trocamos temporariamente a instrução de return por uma versão com
 * probe e chamamos HealthReport direto com um React falso (sem hooks), sem
 * depender de DOM.
 *
 * Casos que quebram: o secure_health já devolve os checks (limite de varredura,
 * gate de severidade, diretório de estado, diretório de trabalho), mas o painel
 * renderiza apenas os emblemas dos motores e o usuário não vê, depois de clicar
 * em "Verificar ferramentas", quais configurações e caminhos valem de fato.
 */
import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { runInNewContext } from 'node:vm'

function loadProbe() {
  let client, definition
  const locale = { getSnapshot: () => ({ active: 'pt-BR' }), subscribe() { return () => {} } }
  const react = {
    createElement(type, props, ...children) { return { type, props: props || {}, children } },
    useEffect() {}, useLayoutEffect() {}, useId: () => 'probe-id', useRef: value => ({ current: value }), useState: value => [value, () => {}], useMemo: fn => fn(), cloneElement: value => value,
  }
  const source = readFileSync(new URL('../lib/client.js', import.meta.url), 'utf8')
    .replace("return { inject: ['slots', 'locale'], apply };", "return { inject: ['slots', 'locale'], apply, probe: { HealthReport } };")
  runInNewContext(source, {
    window: { __ModuleLoader__: { load({ factory }) { client = factory(name => {
      if (name === 'react') return react
      throw new Error('Unexpected eager UI dependency: ' + name)
    }) } } },
  })
  client.apply({
    locale, get: () => locale,
    effect(fn, label) { if (label?.endsWith(': locale')) return fn() },
    slots: { inject(_name, fn) { fn() }, register(meta) { definition = meta }, },
  })
  assert.ok(definition, 'o workbench precisa continuar registrando')
  return client.probe
}

const flatten = nodes => nodes.flatMap(node => Array.isArray(node) ? flatten(node) : [node]).filter(Boolean)
const textOf = node => flatten([node.children]).map(child => typeof child === 'string' ? child : textOf(child)).join('')
const findAll = (node, predicate) => {
  const found = []
  const walk = value => {
    if (Array.isArray(value)) { value.forEach(walk); return }
    if (!value || typeof value !== 'object') return
    if (predicate(value)) found.push(value)
    walk(value.children)
  }
  walk(node)
  return found
}

test('o resultado de "Verificar ferramentas" lista cada configuração e diretório, não apenas os emblemas dos motores', () => {
  const { HealthReport } = loadProbe()
  const tree = HealthReport({
    result: {
      ok: true,
      checks: [
        { name: 'Limite de varredura', ok: true, detail: 'maxFiles=5000, maxFileBytes=2097152' },
        { name: 'Gate de severidade', ok: true, detail: 'failOn=medium' },
        { name: 'Diretório de estado', ok: true, detail: '/repo/.code-security' },
        { name: 'Diretório de trabalho', ok: true, detail: '/repo' },
      ],
      configuredEngines: ['builtin'],
    },
  })
  const items = findAll(tree, node => node.type === 'li').map(textOf)
  assert.equal(items.length, 4, 'os quatro itens de verificação precisam aparecer')
  assert.match(items.join('\n'), /Limite de varredura: maxFiles=5000/, 'sem o limite em vigor o usuário não consegue avaliar se a configuração vale')
  assert.match(items.join('\n'), /Diretório de estado: \/repo\/\.code-security/)
  assert.match(textOf(tree), /Motores selecionados: Regras embutidas/)
})

test('quando a autoverificação falha, o tom é error e exige tratar item por item', () => {
  const { HealthReport } = loadProbe()
  const tree = HealthReport({ result: { ok: false, checks: [{ name: 'Diretório de trabalho', ok: false, detail: 'Nenhum workspace vinculado' }], configuredEngines: [] } })
  const status = findAll(tree, node => node.props && node.props.tone !== undefined)[0]
  assert.equal(status.props.tone, 'error')
  assert.match(textOf(status), /um por um/)
  assert.match(textOf(tree), /Nenhum workspace vinculado/)
  assert.match(textOf(tree), /Nenhum \(apenas as regras embutidas\)/)
})
