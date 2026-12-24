const n=`// Also shipped in the optional desktop connector. Only built-in Node modules here.
import { spawn } from 'node:child_process'
import { randomInt } from 'node:crypto'
import { access, mkdtemp, open, rmdir, unlink } from 'node:fs/promises'
import { createServer } from 'node:http'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { pathToFileURL } from 'node:url'

const apps = {
  bambu: ['Bambu Studio', 'bambu-studio'],
  orca: ['OrcaSlicer', 'orca-slicer'],
  prusa: ['PrusaSlicer', 'prusa-slicer'],
}
const publicOrigin = 'https://joegarcia1912g.github.io'
const route = '/__impretam/laminadores'
const loopback = ['127.0.0.1', '::1', '::ffff:127.0.0.1']

export function candidates(key, platform = process.platform, env = process.env) {
  if (!Object.hasOwn(apps, key)) return []
  const [folder, command] = apps[key]
  if (platform === 'win32') {
    const dirs = [
      env.ProgramW6432,
      env.ProgramFiles,
      env.LOCALAPPDATA && join(env.LOCALAPPDATA, 'Programs'),
    ]
    return dirs
      .filter(Boolean)
      .flatMap((dir) => [
        join(dir, folder, command + '.exe'),
        ...(key === 'prusa' ? [join(dir, 'Prusa3D', folder, command + '.exe')] : []),
      ])
  }
  if (platform === 'darwin')
    return [
      join('/Applications', folder + '.app', 'Contents', 'MacOS', folder),
      join('/Applications', folder + '.app', 'Contents', 'MacOS', command),
    ]
  return ['/usr/bin/', '/usr/local/bin/'].map((dir) => join(dir, command))
}

async function findApp(key) {
  for (const filename of candidates(key)) {
    try {
      await access(filename)
      return filename
    } catch {}
  }
}

function launch(exe, filename) {
  return new Promise((resolve, reject) => {
    // The client can never supply an executable, a path, a URL or command-line flags.
    const child = spawn(exe, [filename], { shell: false, detached: true, stdio: 'ignore' })
    child.once('error', reject)
    child.once('spawn', () => {
      child.unref()
      resolve()
    })
  })
}

async function transfer(req, exe, extension, start) {
  const dir = await mkdtemp(join(tmpdir(), 'impretam-'))
  const file = join(dir, 'IMPRETAM.' + extension)
  const clean = async () => {
    await unlink(file).catch(() => {})
    await rmdir(dir).catch(() => {})
  }
  try {
    const handle = await open(file, 'wx', 0o600)
    try {
      let bytes = 0
      for await (const chunk of req) {
        bytes += chunk.length
        if (bytes > Number(req.headers['content-length'])) throw Error()
        await handle.writeFile(chunk)
      }
      if (bytes !== Number(req.headers['content-length'])) throw Error()
    } finally {
      await handle.close()
    }
    const check = await open(file, 'r')
    let valid
    try {
      const header = Buffer.alloc(84)
      const { bytesRead } = await check.read(header)
      valid =
        extension === '3mf'
          ? header.readUInt32LE() === 0x04034b50
          : /^\\s*solid\\b/i.test(header.toString('ascii')) ||
            (bytesRead === 84 &&
              84 + 50 * header.readUInt32LE(80) === Number(req.headers['content-length']))
    } finally {
      await check.close()
    }
    if (!valid) {
      await clean()
      return false
    }
    await start(exe, file)
    setTimeout(clean, 3600000).unref()
    return true
  } catch (error) {
    await clean()
    throw error
  }
}

export function slicerHandler({ code, find = findApp, start = launch } = {}) {
  let busy = false
  return async function handle(req, res, next) {
    if (!req.url.startsWith(route)) return next()
    res.setHeader('Cache-Control', 'no-store')
    res.setHeader('Content-Type', 'application/json')
    const end = (status, data = {}) => {
      res.writeHead(status)
      res.end(JSON.stringify(data))
    }
    const { host, origin } = req.headers
    if (
      !loopback.includes(req.socket.remoteAddress) ||
      !['127.0.0.1', 'localhost', '[::1]'].some((h) => host === h + ':' + req.socket.localPort) ||
      req.headers.forwarded ||
      req.headers['x-forwarded-for'] ||
      req.headers['x-forwarded-host']
    )
      return end(403)
    if (code) {
      if (origin !== publicOrigin) return end(403)
      res.setHeader('Access-Control-Allow-Origin', publicOrigin)
      res.setHeader('Access-Control-Allow-Headers', 'Content-Type,X-Impretam-Slicer')
      res.setHeader('Access-Control-Allow-Methods', 'POST')
      res.setHeader('Access-Control-Allow-Private-Network', 'true')
      if (req.method === 'OPTIONS') return end(204)
    } else if (origin !== 'http://' + host) return end(403)
    if (req.method !== 'POST' || req.headers['x-impretam-slicer'] !== (code || 'local'))
      return end(403)
    if (req.url === route) {
      const installed = []
      for (const key of Object.keys(apps)) if (await find(key)) installed.push(key)
      return end(200, { installed })
    }
    const target = req.url.slice(route.length).match(/^\\/(bambu|orca|prusa)\\.(3mf|stl)$/)
    if (!target) return end(404)
    const [, key, extension] = target
    const size = Number(req.headers['content-length'])
    if (
      req.headers['content-type'] !== 'application/octet-stream' ||
      !Number.isSafeInteger(size) ||
      size < 4 ||
      size > (extension === '3mf' ? 80e6 : 160e6)
    )
      return end(413)
    if (busy) return end(409)
    busy = true
    try {
      const exe = await find(key)
      if (!exe) return end(404)
      if (!(await transfer(req, exe, extension, start))) return end(422)
      return end(200, { started: key })
    } catch {
      return end(500)
    } finally {
      busy = false
    }
  }
}

if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url) {
  const code = String(randomInt(10000000, 100000000))
  const handle = slicerHandler({ code })
  const server = createServer((req, res) =>
    handle(req, res, () => {
      res.writeHead(404)
      res.end()
    }),
  )
  server.on('error', () =>
    console.error('No se pudo conectar. Comprueba si ya tienes otra ventana de IMPRETAM abierta.'),
  )
  server.listen(38761, '127.0.0.1', () => {
    console.log('IMPRETAM  |  Laminadores en este equipo')
    console.log('En la página de IMPRETAM, escribe este código de sesión:', code)
    console.log('Mantén esta ventana abierta mientras trabajas. Para desconectar, pulsa Ctrl+C.')
  })
}
`;export{n as default};
