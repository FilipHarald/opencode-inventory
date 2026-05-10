# OpenCode Inventory Plugin

An OpenCode TUI plugin that shows an inventory of the current OpenCode runtime: agents, skills, commands, MCP servers, LSPs, formatters, providers, active plugin sources, and TUI plugins.

## Features

- `Inventory` command in the command palette
- Searchable dialog grouped by source, summary, agents, skills, commands, providers, MCP, LSP, formatters, and TUI plugins
- Startup/home panel with a compact source and runtime summary
- Per-call timeouts so a slow API does not block the whole inventory
- Error logging to `~/.config/opencode/inventory-plugin.log`
- JSONC config for disabling the startup panel

## Installation

1. Install dependencies with Bun:

   ```bash
   bun install
   ```

   This project is Bun-first because OpenTUI Solid's JSX transform is provided as a Bun plugin.

2. Build the plugin:

   ```bash
   bun run build
   ```

3. Deploy to your OpenCode plugins directory:

   ```bash
   bun run deploy
   ```

The deploy script installs to `~/.config/opencode/plugins` on macOS and Linux, preserving an existing `inventory.jsonc` if present.

## Usage

Open the command palette and run `Inventory` to browse the full inventory.

The plugin also shows a compact panel on the OpenCode home/startup screen by default.

### Screenshots

Startup/home panel:

![OpenCode Inventory startup panel](imgs/start-screen.png)

Searchable inventory dialog:

![OpenCode Inventory search dialog](imgs/search-1.png)

Filtered inventory results:

![OpenCode Inventory filtered search results](imgs/search-2.png)

## Configuration

Config file location after deploy: `~/.config/opencode/plugins/inventory.jsonc`

Default configuration:

```jsonc
{
  "enabled": true,
  "startupPanel": {
    "enabled": true
  }
}
```

Disable only the startup panel:

```jsonc
{
  "enabled": true,
  "startupPanel": {
    "enabled": false
  }
}
```

Disable the entire plugin:

```jsonc
{
  "enabled": false
}
```

## Notes

- The OpenCode plugin API does not currently expose the backend tool registry, so `Tools` is shown as unavailable.
- Active plugin sources and skill sources are deduplicated before display.
- Inventory API failures are shown in the dialog and logged for debugging.

## License

MIT
