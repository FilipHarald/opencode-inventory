# AGENTS.md

This file contains instructions for AI agents working on this project.

## Project Structure

- `inventory.tsx` - Main OpenCode TUI plugin implementation
- `inventory.jsonc` - Plugin configuration file
- `build.js` - Bundles the TSX plugin into `dist/inventory.js`
- `deploy.js` - Builds and installs the plugin into OpenCode
- `README.md` - User documentation

## Development Guidelines

- This is a Bun-first OpenCode TUI plugin that uses `@opencode-ai/plugin/tui`, `@opentui/solid`, and `solid-js`
- Keep plugin files prefixed with `inventory`
- Preserve the command palette inventory even when the startup panel is disabled
- Preserve an existing deployed `inventory.jsonc` during install

## Testing

To test the plugin:

1. Run `bun install`
2. Run `bun run build`
3. Run `bun run deploy`
4. Restart OpenCode
5. Verify the `Inventory` command appears in the command palette
6. Set `startupPanel.enabled` to `false` in `~/.config/opencode/plugins/inventory.jsonc` and verify the home panel is hidden
