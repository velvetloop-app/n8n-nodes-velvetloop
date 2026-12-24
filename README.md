# n8n-nodes-velvetloop

Zero-install n8n workflow blueprints, optional community node source, and agent `SKILL.md` for **[VelvetLoop](https://velvetloop.app)** — an open-model AI creator studio built for consistent personas, automated video editing, and Fanvue workflows.

## What VelvetLoop Provides

- **Character Lock**: Reuse consistent adult fictional personas across open image and video models (`GET /api/v1/models` lists all live canonical IDs).
- **100% Auto-Refund Guarantee**: Failed or upstream-blocked runs refund credits automatically back to the originating bucket.
- **Auto-Edited 9:16 Reels**: Turn 1 to 6 clips into cut, hook-titled Trial Reel variations (1–3 A/B/C hooks per request) at `0` extra edit credits.
- **Fanvue Vault Sync**: Push completed media straight to named Fanvue Vault folders alongside Fanvue's official workflows.

## Direct Workflow Blueprint Import (Zero Install — Works on n8n Cloud & Self-Hosted)

Both workflow templates use n8n's built-in **HTTP Request** node (`n8n-nodes-base.httpRequest`) — no custom node installation or npm package is required.

1. Open n8n and create one **Header Auth** credential:
   - **Name**: `Authorization`
   - **Value**: `Bearer vl_live_YOUR_API_KEY`
2. Choose **Workflows → Import from File** and pick either JSON:
   - `blueprints/fanvue-dm-custom-fulfillment.json` — Webhook / Fanvue DM request → `POST /api/v1/generations` → safe poll loop (exits cleanly on `failed`/`canceled`) → `POST /api/v1/fanvue/sync`.
   - `blueprints/daily-auto-edited-reels-to-telegram.json` — Daily trigger → `POST /api/v1/generations` (9:16 clip) → safe poll loop → `POST /api/v1/reels` (`3x` Trial Reel hooks at `0` extra credits) → Telegram alert.
3. Attach your Header Auth credential to the HTTP Request nodes and replace placeholder `YOUR_CHARACTER_ID` / `YOUR_TELEGRAM_CHAT_ID` values before activating.

## Optional: Build the Community Node from Source (Self-Hosted n8n)

```bash
git clone https://github.com/velvetloop-app/n8n-nodes-velvetloop.git
cd n8n-nodes-velvetloop
npm install
npm run build
```

Then link or install the built package in your self-hosted n8n custom nodes directory (`~/.n8n/custom`).

## Remote MCP Server & Agent Skill

Connect AI agents directly to VelvetLoop's 15-tool Streamable HTTP MCP server:

- **MCP Endpoint**: `https://velvetloop.app/api/mcp` (OAuth 2.1 DCR or `Authorization: Bearer vl_live_...`)
- **OpenAPI Spec**: `https://velvetloop.app/api/v1/openapi.json`
- **Agent Skill**: See [`SKILL.md`](./SKILL.md) for the end-to-end tool sequence (`GET /api/v1/models` → `list_characters` → `quote_credits` → `create_generation` → `get_generation` → `render_finished_reel` → `sync_to_fanvue_vault`).

## License

MIT — VelvetLoop (`support@velvetloop.app`)
