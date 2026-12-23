---
name: velvetloop
description: Generate character-locked photos, videos, Auto-Edited 9:16 Reels (3x Trial Reel hook variations at 0 extra edit credits), and sync finished media directly to Fanvue Vault via VelvetLoop's MCP server or REST v1 API with 100% auto-refunds on failed runs.
---

# VelvetLoop Creator Studio Skill

- **Website**: https://velvetloop.app
- **Remote MCP Endpoint**: `https://velvetloop.app/api/mcp` (Streamable HTTP, OAuth 2.1 DCR or `Authorization: Bearer vl_live_...`)
- **OpenAPI Spec**: https://velvetloop.app/api/v1/openapi.json

## Core Workflows

1. **List Locked Characters**: call `list_characters` (`GET /api/v1/characters`) to grab a `characterId`.
2. **Quote Before Spending**: call `quote_credits` (`POST /api/v1/quote`) before invoking heavy video models.
3. **Generate Media**: call `create_generation` (`POST /api/v1/generations`) with `modelId`, `characterId`, `prompt`, `resolution`, `durationSeconds`, and a unique `idempotencyKey`.
4. **Poll & Handle Auto-Refunds**: call `get_generation` (`GET /api/v1/generations/:id`). Failed or upstream-blocked jobs automatically return 100% of credits (`refundedCredits`).
5. **Auto-Edit 9:16 Reels**: call `render_finished_reel` (`POST /api/v1/reels`) with 1–6 completed video IDs and up to 10 `hookVariations` (`0` extra edit credits).
6. **Fanvue Vault Sync**: call `sync_to_fanvue_vault` (`POST /api/v1/fanvue/sync`) to push outputs directly to a named Vault folder.
