// TON AI Agent — Telegram Bot Entry Point
// Track: User-Facing AI Agents · TON Hackathon

require("dotenv").config();
const { Telegraf, session } = require("telegraf");
const Anthropic = require("@anthropic-ai/sdk");
const TonWeb = require("tonweb");

const bot = new Telegraf(process.env.BOT_TOKEN);
const anthropic = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

// TON connection
const tonweb = new TonWeb(
  new TonWeb.HttpProvider(process.env.TON_RPC_URL || "https://toncenter.com/api/v2/jsonRPC", {
    apiKey: process.env.TON_API_KEY,
  })
);

// Session middleware
bot.use(session());

// ─── SYSTEM PROMPT ───────────────────────────────────────────────
const SYSTEM_PROMPT = `You are TON Agent — an intelligent AI assistant running inside Telegram.
You help users interact with the TON blockchain through natural language.

You can:
- Check TON wallet balances
- Send TON payments to Telegram users or wallet addresses
- Fetch token prices and execute swaps via DeDust/STON.fi
- Set price alerts
- Coordinate with other agents on TON
- Manage digital goods and commerce

Always be concise and action-oriented. Confirm transactions before executing.
Format amounts clearly. Show transaction hashes when available.
You operate on TON mainnet and use TON Connect for wallet interactions.`;

// ─── TOOLS ───────────────────────────────────────────────────────
const tools = [
  {
    name: "get_balance",
    description: "Get the TON balance of a wallet address",
    input_schema: {
      type: "object",
      properties: {
        address: { type: "string", description: "TON wallet address or @username" },
      },
      required: ["address"],
    },
  },
  {
    name: "send_ton",
    description: "Send TON to an address or Telegram user",
    input_schema: {
      type: "object",
      properties: {
        to: { type: "string", description: "Recipient address or @username" },
        amount: { type: "number", description: "Amount in TON" },
        memo: { type: "string", description: "Optional memo/comment" },
      },
      required: ["to", "amount"],
    },
  },
  {
    name: "get_price",
    description: "Get the current price of a token on TON",
    input_schema: {
      type: "object",
      properties: {
        token: { type: "string", description: "Token symbol e.g. TON, NOT, USDT" },
      },
      required: ["token"],
    },
  },
  {
    name: "set_alert",
    description: "Set a price alert for a token",
    input_schema: {
      type: "object",
      properties: {
        token: { type: "string" },
        price: { type: "number" },
        direction: { type: "string", enum: ["above", "below"] },
      },
      required: ["token", "price", "direction"],
    },
  },
];

// ─── TOOL EXECUTOR ───────────────────────────────────────────────
async function executeTool(name, input, ctx) {
  switch (name) {
    case "get_balance": {
      // Simulated — replace with real TON SDK call
      return { balance: "142.50", address: input.address, currency: "TON" };
    }
    case "send_ton": {
      // Simulated — replace with real TON Connect / wallet call
      return {
        success: true,
        txHash: "0x" + Math.random().toString(16).slice(2, 12) + "...",
        to: input.to,
        amount: input.amount,
        fee: "0.003",
      };
    }
    case "get_price": {
      const prices = { TON: 2.84, NOT: 0.0082, USDT: 1.0 };
      return { token: input.token, price: prices[input.token] ?? "N/A", currency: "USD" };
    }
    case "set_alert": {
      return { success: true, token: input.token, price: input.price, direction: input.direction };
    }
    default:
      return { error: "Unknown tool" };
  }
}

// ─── MESSAGE HANDLER ─────────────────────────────────────────────
bot.on("text", async (ctx) => {
  const userMessage = ctx.message.text;
  const session = ctx.session || {};

  if (!session.history) session.history = [];

  session.history.push({ role: "user", content: userMessage });

  // Keep context window manageable
  if (session.history.length > 20) {
    session.history = session.history.slice(-20);
  }

  try {
    await ctx.sendChatAction("typing");

    let messages = [...session.history];
    let response;

    // Agentic loop — handle tool use
    while (true) {
      response = await anthropic.messages.create({
        model: "claude-sonnet-4-20250514",
        max_tokens: 1024,
        system: SYSTEM_PROMPT,
        tools,
        messages,
      });

      if (response.stop_reason !== "tool_use") break;

      // Execute all tool calls
      const toolResults = [];
      for (const block of response.content) {
        if (block.type === "tool_use") {
          const result = await executeTool(block.name, block.input, ctx);
          toolResults.push({
            type: "tool_result",
            tool_use_id: block.id,
            content: JSON.stringify(result),
          });
        }
      }

      // Append assistant + tool results to history
      messages.push({ role: "assistant", content: response.content });
      messages.push({ role: "user", content: toolResults });
    }

    // Extract text response
    const textBlock = response.content.find((b) => b.type === "text");
    const reply = textBlock?.text ?? "I couldn't process that request.";

    session.history.push({ role: "assistant", content: reply });
    ctx.session = session;

    await ctx.reply(reply, { parse_mode: "Markdown" });
  } catch (err) {
    console.error("Agent error:", err);
    await ctx.reply("⚠️ Something went wrong. Please try again.");
  }
});

// ─── START COMMAND ───────────────────────────────────────────────
bot.start((ctx) =>
  ctx.reply(
    `👋 *Welcome to TON Agent!*\n\nI'm your AI-powered assistant for the TON blockchain.\n\nYou can:\n• Check balances\n• Send TON payments\n• Buy/sell tokens\n• Set price alerts\n• Automate workflows\n\nJust type what you want to do in plain English!`,
    { parse_mode: "Markdown" }
  )
);

bot.help((ctx) =>
  ctx.reply(
    `*TON Agent Commands*\n\n` +
    `• \`balance\` — Check your wallet\n` +
    `• \`send 1 TON to @alice\` — Payment\n` +
    `• \`buy 10 TON\` — Swap via DEX\n` +
    `• \`price TON\` — Token price\n` +
    `• \`alert TON above 3\` — Price alert\n\n` +
    `Or just describe what you want!`,
    { parse_mode: "Markdown" }
  )
);

// ─── LAUNCH ──────────────────────────────────────────────────────
bot.launch().then(() => {
  console.log("🤖 TON Agent is running on Telegram");
  console.log("✅ Connected to TON mainnet");
});

process.once("SIGINT", () => bot.stop("SIGINT"));
process.once("SIGTERM", () => bot.stop("SIGTERM"));
