// Publishes the newest PDF in the resume folder at a fixed address, so the
// file can have any name and links to the resume never change.
import { execFileSync } from 'node:child_process'
import { copyFileSync, mkdirSync, readdirSync, statSync } from 'node:fs'

const folder = 'resume'
const target = 'public/media/Abheesht-Yanamala-Resume.pdf'

const git = (...args) => {
  try {
    return execFileSync('git', args, {
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    }).trim()
  } catch {
    return ''
  }
}

/** When the file last changed: its commit time, or its save time if not committed yet. */
const changedAt = (path) => {
  const committed = git('log', '-1', '--format=%ct', '--', path)
  const edited = git('status', '--porcelain', '--', path)
  return committed && !edited ? Number(committed) : statSync(path).mtimeMs / 1000
}

const [newest] = readdirSync(folder)
  .filter((name) => name.toLowerCase().endsWith('.pdf'))
  .map((name) => ({ name, time: changedAt(`${folder}/${name}`) }))
  .sort((a, b) => b.time - a.time)

if (!newest) throw new Error(`Add your resume as a PDF to the "${folder}" folder.`)

mkdirSync('public/media', { recursive: true })
copyFileSync(`${folder}/${newest.name}`, target)
console.log(`Resume: ${newest.name}`)
