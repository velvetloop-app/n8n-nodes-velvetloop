# n8n-nodes-velvetloop

Official n8n community node, runnable workflow blueprints, and agent `SKILL.md` for **[VelvetLoop](https://velvetloop.app)** — an open-model AI creator studio built for consistent personas, automated video editing, and Fanvue workflows.

## What VelvetLoop Provides

- **Character Lock**: Reuse consistent adult fictional personas across 14 open image and video models (`Seedream 5.5`, `MiniMax H3`, `Wan 3.0`, `Seedance 2.5`).
- **100% Auto-Refund Guarantee**: Failed or upstream-blocked runs refund credits automatically back to the originating bucket.
- **Auto-Edited 9:16 Reels**: Turn 1 to 6 clips into cut, hook-titled Trial Reel variations at `0` extra edit credits.
- **Fanvue Vault Sync**: Push completed media straight to named Fanvue Vault folders alongside Fanvue's official workflows.

## Direct Workflow Blueprint Import (Fastest)

No build step is required to use the workflow templates. Open n8n, choose **Workflows → Import from File**, and pick either JSON:

1. `blueprints/fanvue-dm-custom-fulfillment.json` — Webhook / Fanvue DM request → VelvetLoop generation → status poll → Fanvue Vault sync.
2. `blueprints/daily-auto-edited-reels-to-telegram.json` — Daily trigger → 9:16 base clip → `3x` Trial Reel hook variations → Telegram alert.

Set your VelvetLoop API key (`vl_live_...`) as a Bearer credential and update the placeholder Vault / Telegram IDs before activating.

## Build the Community Node from Source

```bash
git clone https://github.com/velvetloop-app/n8n-nodes-velvetloop.git
cd n8n-nodes-velvetloop
npm install
npm run build
```

Then install or link the built package in your self-hosted n8n custom nodes directory (`~/.n8n/custom`).

## Remote MCP Server & Agent Skill

Connect AI agents directly to VelvetLoop's 15-tool Streamable HTTP MCP server:

- **MCP Endpoint**: `https://velvetloop.app/api/mcp` (OAuth 2.1 DCR or `Authorization: Bearer vl_live_...`)
- **OpenAPI Spec**: `https://velvetloop.app/api/v1/openapi.json`
- **Agent Skill**: See [`SKILL.md`](./SKILL.md) for the end-to-end tool sequence (`list_characters` → `quote_credits` → `create_generation` → `get_generation` → `render_finished_reel` → `sync_to_fanvue_vault`).

## License

MIT — VelvetLoop (`support@velvetloop.app`)
