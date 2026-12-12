/**
 * Copies the bundled Bible/commentary data into the web build so the static
 * Vercel deployment can answer /api/... requests from files instead of the
 * Express server.
 */
import { cp, mkdir } from 'node:fs/promises'
import { existsSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const DATA = path.join(ROOT, 'data')
const OUT = path.join(ROOT, 'dist', 'data')

if (!existsSync(path.join(ROOT, 'dist', 'index.html'))) {
  throw new Error('Run "npm run build" before this script.')
}

if (!existsSync(DATA)) {
  throw new Error(
    'The data/ directory is missing. Web/Vercel deployments need bundled data (copy it into this workspace or deploy from a machine that has data/).',
  )
}

await mkdir(OUT, { recursive: true })
await cp(DATA, OUT, { recursive: true })
console.log('web data: copied data/ into dist/data')
