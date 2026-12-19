import { execFileSync } from 'node:child_process'
import { copyFileSync, mkdirSync, readFileSync, rmSync, existsSync } from 'node:fs'
import { join, resolve } from 'node:path'

const apps = ['Studio', 'hoprift', 'ops']
const targets = process.argv.length > 2 ? process.argv.slice(2) : apps
const npm = (...args) => execFileSync(process.execPath, [process.env.npm_execpath, ...args], { stdio: 'inherit' })
const pkg = JSON.parse(readFileSync('package.json', 'utf8'))
for (const app of targets) {
    if (!apps.includes(app) || !existsSync(resolve('..', app, 'package.json')))
        throw Error('Unknown or missing app: ' + app)
}
const archive = 'hoprift-components-' + pkg.version + '.tgz'
npm('pack', '--silent')
try {
    for (const app of targets) {
        const root = resolve('..', app)
        mkdirSync(join(root, 'vendor'), { recursive: true })
        copyFileSync(archive, join(root, 'vendor', archive))
        npm(
            '--prefix',
            root,
            'install',
            join(root, 'vendor', archive),
            '--ignore-scripts',
            '--no-audit',
            '--no-fund',
            '--prefer-offline',
        )
    }
} finally {
    rmSync(archive)
}
