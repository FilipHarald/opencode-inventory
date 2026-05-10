import { copyFileSync, mkdirSync } from 'fs'
import solidPlugin from '@opentui/solid/bun-plugin'

async function build() {
  console.log('Building...')
  mkdirSync('dist', { recursive: true })

  const result = await Bun.build({
    entrypoints: ['inventory.tsx'],
    outdir: 'dist',
    target: 'bun',
    format: 'esm',
    plugins: [solidPlugin],
    sourcemap: 'external',
    external: ['@opencode-ai/plugin', '@opencode-ai/plugin/tui'],
  })

  if (!result.success) {
    for (const log of result.logs) console.error(log)
    process.exit(1)
  }

  console.log('Copying config...')
  copyFileSync('inventory.jsonc', 'dist/inventory.jsonc')

  console.log('Build complete! Copy dist/ to your OpenCode plugins directory.')
}

build().catch((error) => {
  console.error(error)
  process.exit(1)
})
