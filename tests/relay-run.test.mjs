// Run: node --test tests/relay-run.test.mjs
// Uses a fake relay in a temporary HOME: no AI call, no Git push, no message.
import test from 'node:test'
import assert from 'node:assert/strict'
import {spawnSync} from 'node:child_process'
import {mkdirSync, mkdtempSync, realpathSync, writeFileSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {fileURLToPath} from 'node:url'

const launcher = fileURLToPath(new URL('../skills/relay/run.mjs', import.meta.url))

function setup({config = true, repo = true, tool = true} = {}) {
  const user = realpathSync(mkdtempSync(join(tmpdir(), 'relay-run-')))
  const home = join(user, '.a2p-relay')
  mkdirSync(join(home, 'demo'), {recursive: true})
  if (config) writeFileSync(join(home, 'demo', 'config.json'), '{"maxRounds":2}')
  if (repo) mkdirSync(join(user, 'Github', 'demo', '.git'), {recursive: true})
  for (const name of tool ? ['relay', 'other'] : []) {
    const dir = join(home, 'tool', name)
    mkdirSync(dir, {recursive: true})
    writeFileSync(join(dir, 'relay.mjs'), 'export async function relayMany(files, o) { console.log(JSON.stringify({files, ...o})); return 3 }\n')
  }
  return {user, home}
}

function launch(user, args = ['demo', 'a.md'], extra = {}) {
  return spawnSync(process.execPath, [launcher, ...args], {encoding: 'utf8', env: {PATH: process.env.PATH, HOME: user, ...extra}})
}

test('passes tasks, config, repo and home to relayMany and keeps its exit code', () => {
  const {user, home} = setup()
  const r = launch(user, ['demo', 'a.md', 'b.md'])
  assert.equal(r.status, 3, r.stderr)
  assert.deepEqual(JSON.parse(r.stdout), {files: ['a.md', 'b.md'], config: {maxRounds: 2}, repo: join(user, 'Github', 'demo'), home})
})

const refused = [
  ['missing config', {config: false}, undefined, /missing config/],
  ['missing repository', {repo: false}, undefined, /not a Git repository/],
  ['no relay tool', {tool: false}, undefined, /relay tool not found/],
  ['no task file', {}, ['demo'], /usage/],
  ['path as project name', {}, ['../demo', 'a.md'], /invalid project name/],
]
for (const [name, options, args, message] of refused) {
  test(`refuses: ${name}`, () => {
    const r = launch(setup(options).user, args)
    assert.equal(r.status, 1)
    assert.match(r.stderr, message)
    assert.equal(r.stdout, '')
  })
}

test('RELAY_TOOL overrides the installed tool', () => {
  const {user, home} = setup()
  const other = join(home, 'tool', 'other', 'relay.mjs')
  writeFileSync(other, 'export async function relayMany() { return 4 }\n')
  assert.equal(launch(user).status, 3)
  assert.equal(launch(user, undefined, {RELAY_TOOL: other}).status, 4)
})

test('refuses a repository folder whose name differs from the project', () => {
  const {user} = setup()
  const r = launch(user, undefined, {RELAY_REPO: join(user, 'Github', 'other')})
  assert.equal(r.status, 1)
  assert.match(r.stderr, /is not named demo/)
})
