import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import test from 'node:test'
import { runInNewContext } from 'node:vm'
import { LANDING } from './build.mjs'
import { startSiteServer } from './serve.mjs'

const root = new URL('../', import.meta.url)
const page = await readFile(new URL('GMOC/index.html', root), 'utf8')
const link = page.match(/id="launch" href="([^"]+)"/)[1].replaceAll('&amp;', '&')

function destination(suffix) {
  const url = new URL('https://foss-earth.github.io/GMOC/' + suffix)
  let destination
  runInNewContext(page.match(/<script>([^]*?)<\/script>/)[1], {
    URL, URLSearchParams,
    document: { getElementById: id => id === 'launch' ? new URL(link, url) : null },
    location: { search: url.search, hash: url.hash, replace: target => { destination = new URL(target) } },
  })
  return destination
}

test('publishes the GMOC shortcut with a direct app link and a history-replacing launch', () => {
  assert.ok(LANDING.includes('GMOC/index.html'))
  const app = destination('')
  assert.equal(app.origin, 'https://foss-earth.github.io')
  assert.equal(app.pathname, '/app/')
  assert.equal(app.pathname + app.search, link)
  assert.equal(app.searchParams.get('launch'), 'gmoc')
  assert.equal(app.searchParams.get('set.gmoc.enabled'), '1')
  assert.equal(app.searchParams.get('set.gmoc.playing'), '1')
})

test('preserves explicit settings and fragments without changing the destination host', () => {
  const app = destination('?set.gmoc.playing=0&set.gmoc.colorBy=speed&next=//example.org/#view')
  assert.equal(app.origin, 'https://foss-earth.github.io')
  assert.equal(app.hash, '#view')
  assert.equal(app.searchParams.get('set.gmoc.enabled'), '1')
  assert.deepEqual(app.searchParams.getAll('set.gmoc.playing'), ['0'])
  assert.equal(app.searchParams.get('set.gmoc.colorBy'), 'speed')
})

test('the local site resolves the slashless shortcut and retains its query', async t => {
  const { server, url } = await startSiteServer({ root, port: 0 })
  t.after(() => server.close())
  const response = await fetch(url + 'GMOC?set.gmoc.playing=0')
  assert.equal(response.status, 200)
  assert.equal(response.url, url + 'GMOC/?set.gmoc.playing=0')
  assert.equal(await response.text(), page)
})
