/**
 * Pre-deployment metadata check. Starts an existing production build (`next build` must have run),
 * waits for it, runs the metadata audit against it and shuts it down.
 * Usage: `pnpm check:metadata --expect=production` (or --expect=preview). Optional --port=NNNN.
 * Exits with the audit's code, so critical metadata errors fail the job; warnings never do.
 */
import { spawn } from 'node:child_process'

const args = process.argv.slice(2)
const port = args.find((a) => a.startsWith('--port='))?.split('=')[1] ?? '3100'
const auditArgs = args.filter((a) => !a.startsWith('--port='))
const base = `http://localhost:${port}`

// Detached so the whole process group (pnpm plus the next-server it forks) can be stopped together;
// killing only pnpm leaves next-server listening and later runs would audit the stale build.
const server = spawn('pnpm', ['exec', 'next', 'start', '--port', port], {
  stdio: ['ignore', 'inherit', 'inherit'],
  detached: true,
})
const stop = () => {
  try {
    process.kill(-server.pid, 'SIGTERM')
  } catch {}
}

async function assertPortFree() {
  try {
    await fetch(`${base}/robots.txt`)
  } catch {
    return
  }
  throw new Error(`Port ${port} is already serving; refusing to audit a server this check did not start`)
}

async function waitForServer() {
  for (let attempt = 0; attempt < 60; attempt++) {
    try {
      if ((await fetch(`${base}/robots.txt`)).ok) return
    } catch {}
    await new Promise((r) => setTimeout(r, 1000))
  }
  throw new Error(`Server did not start on ${base}`)
}

try {
  await assertPortFree()
  await waitForServer()
  const audit = spawn(process.execPath, ['scripts/audit-metadata.mjs', base, ...auditArgs], { stdio: 'inherit' })
  const code = await new Promise((resolve) => audit.on('exit', resolve))
  stop()
  process.exit(code ?? 1)
} catch (error) {
  console.error(error.message)
  stop()
  process.exit(1)
}
