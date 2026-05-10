#!/usr/bin/env bun

import { execSync } from 'child_process'
import { copyFileSync, existsSync, mkdirSync, readdirSync, rmSync, statSync } from 'fs'
import { join } from 'path'
import { homedir } from 'os'

const PLUGINS_DIR = {
  linux: join(homedir(), '.config', 'opencode', 'plugins'),
  darwin: join(homedir(), '.config', 'opencode', 'plugins'),
  win32: join(process.env.APPDATA || join(homedir(), 'AppData', 'Roaming'), 'opencode', 'plugins'),
}

function getPluginsDir() {
  const dir = PLUGINS_DIR[process.platform]
  if (!dir) {
    console.error(`Unsupported platform: ${process.platform}`)
    process.exit(1)
  }
  return dir
}

function copyRecursive(src, dest) {
  const stat = statSync(src)

  if (stat.isDirectory()) {
    mkdirSync(dest, { recursive: true })
    const files = readdirSync(src)
    for (const file of files) {
      copyRecursive(join(src, file), join(dest, file))
    }
  } else {
    copyFileSync(src, dest)
  }
}

function build() {
  console.log('Building plugin...')
  try {
    execSync('bun run build', { stdio: 'inherit' })
    console.log('Build complete')
  } catch {
    console.error('Build failed')
    process.exit(1)
  }
}

function install() {
  const pluginsDir = getPluginsDir()
  console.log(`Installing to ${pluginsDir}...`)
  mkdirSync(pluginsDir, { recursive: true })

  const distDir = 'dist'
  if (!existsSync(distDir)) {
    console.error('dist/ directory not found. Run build first.')
    process.exit(1)
  }

  for (const file of readdirSync(distDir)) {
    const destPath = join(pluginsDir, file)
    if (!existsSync(destPath)) continue

    if (file === 'inventory.jsonc') {
      console.log(`  Preserving existing ${file}`)
      continue
    }

    const stat = statSync(destPath)
    console.log(`  Removing existing ${file}${stat.isDirectory() ? '/' : ''}`)
    rmSync(destPath, { recursive: stat.isDirectory(), force: true })
  }

  console.log('  Copying files...')
  copyRecursive(distDir, pluginsDir)
  console.log('Installation complete')
}

function main() {
  const args = process.argv.slice(2)
  const buildOnly = args.includes('--build-only') || args.includes('-b')
  const installOnly = args.includes('--install-only') || args.includes('-i')

  if (buildOnly) {
    build()
  } else if (installOnly) {
    install()
  } else {
    build()
    install()
  }
}

main()
