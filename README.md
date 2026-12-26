# Atlavoy Remote MCP Server (`atlavoy-mcp`)

[![Atlavoy MCP connector](https://glama.ai/mcp/connectors/com.atlavoy/atlavoy-southeast-asia-marine-and-dive-mcp/badges/score.svg)](https://glama.ai/mcp/connectors/com.atlavoy/atlavoy-southeast-asia-marine-and-dive-mcp)
[![MCP Endpoint](https://img.shields.io/badge/MCP-Streamable%20HTTP-53b8c8?style=flat-square)](https://atlavoy.com/for-agents)
[![Official MCP Registry](https://img.shields.io/badge/Official%20MCP%20Registry-Active-38bdf8?style=flat-square)](https://registry.modelcontextprotocol.io/v0.1/servers?search=atlavoy)
[![Not Human Search](https://img.shields.io/badge/Not%20Human%20Search-100%2F100-10b981?style=flat-square)](https://nothumansearch.ai/site/atlavoy.com)
[![Zero Auth](https://img.shields.io/badge/Auth-Zero%20Auth%20Public-34d399?style=flat-square)](https://atlavoy.com/api/mcp)
[![License: MIT](https://img.shields.io/badge/License-MIT-f6f2ea?style=flat-square)](./LICENSE)
[![Indexed on TensorBlock MCP Index](https://mcp-index.tensorblock.co/v1/servers/github-shijie617-atlavoy-mcp-0483be3c/badge.svg)](https://www.tensorblock.co/mcp/servers/github-shijie617-atlavoy-mcp-0483be3c)


Official **Remote Model Context Protocol (MCP) v1.0.0** server (`io.github.shijie617/atlavoy-mcp`) for **[Atlavoy](https://atlavoy.com)** — an AI-native, transparent Southeast Asia marine expeditions platform connecting travelers with vetted independent local operators for **small-group boat snorkeling, PADI/SSI/AIDA certification courses, and same-day 4K underwater filming** across **Phuket, Bali (Nusa Penida & Amed), Bohol (Panglao & Balicasag), Semporna (Mabul & Sipadan), and Koh Tao**.

Connect **Claude Code, Claude Desktop, Cursor, Windsurf, Codex, Antigravity**, or any Streamable HTTP / Stdio MCP client to **`https://atlavoy.com/api/mcp`** with **zero authentication** to query 12-month monsoon visibility, calculate exact USD/EUR/THB transparent quotes, match mixed diver and non-swimmer groups on the same boat, and submit zero-upfront availability or dive-shop onboarding inquiries.

---

## Quick Connect (Zero Install · Remote Streamable HTTP)

### 1. Remote MCP Config (Claude Desktop / Cursor / Windsurf / Antigravity)

```json
{
  "mcpServers": {
    "atlavoy": {
      "url": "https://atlavoy.com/api/mcp"
    }
  }
}
```

### 2. Claude Code CLI & Gemini CLI Extension

```bash
# Claude Code CLI
claude mcp add --transport http atlavoy https://atlavoy.com/api/mcp

# Google Gemini CLI Extension (auto-configured via gemini-extension.json)
gemini extensions install https://github.com/shijie617/atlavoy-mcp
```

### 3. Local Stdio Bridge (Zero-Dependency Node.js `>=18` or Docker)

```json
{
  "mcpServers": {
    "atlavoy": {
      "command": "npx",
      "args": ["-y", "github:shijie617/atlavoy-mcp"]
    }
  }
}
```

Or run via Docker:

```bash
docker build -t atlavoy-mcp .
docker run -i --rm atlavoy-mcp
```

---

## Try Online with Glama & MCP Inspector

You can explore Atlavoy's verified MCP listing on **[Glama](https://glama.ai/mcp/connectors/com.atlavoy/atlavoy-southeast-asia-marine-and-dive-mcp)** before installing it locally:

- Browse all 9 tools, 2 resources, and 2 prompt templates and check its quality score on **[Glama](https://glama.ai/mcp/connectors/com.atlavoy/atlavoy-southeast-asia-marine-and-dive-mcp)**
- Test the live server online with zero setup using **[Glama MCP Inspector](https://glama.ai/mcp/inspector)** or our built-in browser Inspector at **[atlavoy.com/for-agents](https://atlavoy.com/for-agents)**

---

## Available MCP Tools (9 Tools · Zero Auth Required)

| Tool | Type | Description |
| :--- | :--- | :--- |
| `search_marine_experiences` | Read | Filter vetted Southeast Asia boat snorkeling, PADI/AIDA courses, and 4K underwater shoots by destination, category, non-swimmer suitability, max USD budget & currency (`USD`/`EUR`/`THB`). |
| `get_experience_details` | Read | Full itinerary, max instructor ratio (`1:2` / `1:1`), depth range, 18h no-fly rule, inclusions, pricing tiers & optional add-ons. |
| `check_season_and_visibility` | Read | Query 1–12 month monsoon weather, visibility (m), water temperature (°C), manta/turtle/sardine highlights, Sipadan November closure & dry-season island alternatives. |
| `calculate_trip_quote` | Read | Exact transparent per-guest and group total in `USD`, `EUR`, or `THB` with zero hidden marine park fees or photo paywalls. |
| `recommend_mixed_group_plan` | Read | Design a same-boat plan for mixed groups (e.g., certified/student diver + non-swimmer partner wanting guided snorkeling & 4K video). |
| `list_verified_destinations` | Read | Live hub status, peak months, languages, coordinates, and specialties for Phuket, Bali, Bohol, Semporna & Koh Tao. |
| `get_platform_compliance_and_faq` | Read | Independent single-activity referral model, non-swimmer safety protocol, 18h no-fly guidance & weather refund policy. |
| `submit_booking_inquiry` | Action | Submit a zero-upfront availability inquiry to Atlavoy Concierge (`ATV-...` ref ID). Supports `dryRun: true` for safe validation. |
| `submit_partner_application` | Action | Submit a Southeast Asia dive center or boat operator application (`ATV-P-...` ref ID, zero listing fee). Supports `dryRun: true`. |

### Resources & Prompt Templates
- **Resources**: `atlavoy://catalog` (`application/json`), `atlavoy://llms-guide` (`text/markdown`)
- **Prompts**: `plan_sea_marine_trip`, `compare_dive_destinations`

---

## Machine Discovery Endpoints

- **Remote MCP Endpoint**: `https://atlavoy.com/api/mcp`
- **MCP Server Card**: `https://atlavoy.com/.well-known/mcp/server-card.json`
- **MCP Discovery Manifest**: `https://atlavoy.com/.well-known/mcp.json`
- **OpenAPI 3.1 Spec**: `https://atlavoy.com/openapi.json`
- **AI Plugin Manifest**: `https://atlavoy.com/.well-known/ai-plugin.json`
- **Live JSON Feed 1.1**: `https://atlavoy.com/api/feed.json`
- **LLMs Guide**: `https://atlavoy.com/llms.txt` (`https://atlavoy.com/llms-full.txt`)
- **Agent Protocol Docs & Live Inspector**: `https://atlavoy.com/for-agents`
- **Content Negotiation**: `curl -H "Accept: text/markdown" https://atlavoy.com/`

## License

MIT — © Atlavoy (`hello@atlavoy.com` · WhatsApp `+1 332 217 7106`)
