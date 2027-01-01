#!/usr/bin/env node
// One launcher for every project: node run.mjs <project> <task.md> [...]
// Calls relayMany (not relay), so the end-of-run macOS and Telegram notices are sent.
import {existsSync, readFileSync} from 'node:fs'
import {homedir} from 'node:os'
import {basename, join, resolve} from 'node:path'
import {pathToFileURL} from 'node:url'

function fail(message) {
  console.error(`ERROR: ${message}`)
  process.exit(1)
}

// The installed relay tool: RELAY_TOOL, or <relay home>/tool/relay/relay.mjs.
function findTool(home) {
  return process.env.RELAY_TOOL ? resolve(process.env.RELAY_TOOL) : join(home, 'tool', 'relay', 'relay.mjs')
}

const [project, ...tasks] = process.argv.slice(2)
if (!project || !tasks.length) fail('usage: node run.mjs <project> <task.md> [...]')
if (!/^[A-Za-z0-9_][A-Za-z0-9._-]*$/.test(project)) fail(`invalid project name: ${project}`)

const home = process.env.RELAY_HOME || join(homedir(), '.a2p-relay')
const configFile = join(home, project, 'config.json')
if (!existsSync(configFile)) fail(`missing config: ${configFile}`)

// The relay files its records under the repository folder name, so both names must match.
const repo = resolve(process.env.RELAY_REPO || join(process.env.RELAY_REPOS_DIR || join(homedir(), 'Github'), project))
if (basename(repo) !== project) fail(`repository folder ${repo} is not named ${project}`)
if (!existsSync(join(repo, '.git'))) fail(`not a Git repository: ${repo}`)

const tool = findTool(home)
if (!existsSync(tool)) fail(`relay tool not found: ${tool}`)

try {
  const config = JSON.parse(readFileSync(configFile, 'utf8'))
  const {relayMany} = await import(pathToFileURL(tool).href)
  process.exitCode = await relayMany(tasks, {config, repo, home})
} catch (e) {
  fail(e.message)
}
