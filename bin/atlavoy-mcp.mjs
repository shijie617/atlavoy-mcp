#!/usr/bin/env node
/**
 * Atlavoy Official MCP Server — Zero-Dependency Stdio-to-Streamable-HTTP Bridge (v1.0.0)
 *
 * Works with any stdio-based MCP client (Claude Desktop, Cursor, Windsurf, Cline, Zed, Glama, etc.)
 * using Node.js >= 18 built-in fetch (zero third-party packages).
 *
 * Environment variables:
 *   ATLAVOY_MCP_URL  Optional override (default: https://atlavoy.com/api/mcp)
 */

import readline from "node:readline";

const ENDPOINT = process.env.ATLAVOY_MCP_URL || "https://atlavoy.com/api/mcp";

const rl = readline.createInterface({
  input: process.stdin,
  crlfDelay: Infinity,
});

function writeJson(obj) {
  process.stdout.write(JSON.stringify(obj) + "\n");
}

async function handleLine(line) {
  const trimmed = line.trim();
  if (!trimmed) return;

  let msg;
  try {
    msg = JSON.parse(trimmed);
  } catch {
    writeJson({
      jsonrpc: "2.0",
      id: null,
      error: { code: -32700, message: "Parse error: invalid JSON on stdin" },
    });
    return;
  }

  try {
    const res = await fetch(ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "User-Agent": "atlavoy-mcp-stdio/1.0.0",
      },
      body: JSON.stringify(msg),
    });

    if (res.status === 202 || res.status === 204) return;

    const text = await res.text();
    if (!text.trim()) return;

    writeJson(JSON.parse(text));
  } catch (err) {
    if (msg.id !== undefined) {
      writeJson({
        jsonrpc: "2.0",
        id: msg.id,
        error: {
          code: -32603,
          message: `Bridge transport error: ${err instanceof Error ? err.message : String(err)}`,
        },
      });
    }
  }
}

let queue = Promise.resolve();
rl.on("line", (line) => {
  queue = queue.then(() => handleLine(line));
});
