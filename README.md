# 🤖 TON AI Agent

> **TON Hackathon Submission · Track: User-Facing AI Agents · Prize: $10,000**

An intelligent AI agent that lives inside Telegram — enabling seamless commerce, payments, trading, and agent-to-agent coordination on the TON blockchain.

![TON Agent Demo](public/preview.png)

---

## 🚀 Features

| Feature | Description | TON Stack |
|--------|-------------|-----------|
| 💸 Native Payments | Send/receive TON inside Telegram chat | TON Payment Channels |
| 🤝 Agent Coordination | Delegate tasks to sub-agents autonomously | A2A Protocol |
| 📈 Trading & Alerts | Natural language DEX swaps + price alerts | DeDust / STON.fi |
| 🏪 Commerce Bot | Sell digital goods with instant TON payments | Agentic Wallet |
| 🔒 Trust Layer | Signed, auditable agent actions on-chain | TON DNS + Storage |

---

## 🛠 Tech Stack

- **Bot Framework**: Telegraf (Node.js)
- **AI Engine**: Claude Sonnet (Anthropic) with Tool Use
- **Blockchain**: TON SDK + TON MCP
- **Wallet**: Agentic Wallet (TON)
- **DEX**: DeDust / STON.fi integration
- **Storage**: TON Storage + Redis
- **Frontend**: Vanilla HTML/CSS/JS (landing page)

---

## 📦 Getting Started

### Prerequisites
- Node.js 18+
- A Telegram Bot Token (from [@BotFather](https://t.me/BotFather))
- An Anthropic API Key
- A TON Center API Key

### Installation

```bash
# 1. Clone the repo
git clone https://github.com/yourusername/ton-ai-agent.git
cd ton-ai-agent

# 2. Install dependencies
npm install

# 3. Set up environment
cp .env.example .env
# Edit .env with your keys

# 4. Start the bot
npm start

# 5. Serve the landing page (optional)
npm run web
```

---

## 🧪 Demo Commands (Telegram)

| Command | Result |
|---------|--------|
| `balance` | Check wallet balance |
| `send 1 TON to @alice` | Send payment |
| `buy 10 TON` | Swap via DeDust |
| `price TON` | Get current price |
| `alert TON above 3` | Set price alert |
| `list my agents` | Show connected sub-agents |

---

## 🏗 Architecture

```
User (Telegram)
      │
      ▼
  NLP Intent Parser
      │
      ▼
  Decision Engine (Claude LLM)
      │
  ┌───┼───────────────┐
  ▼   ▼               ▼
TON   Payment      Sub-Agents
MCP   Channels     (A2A)
  │
  ▼
TON Mainnet
```

---

## 📋 Hackathon Rules Compliance

- ✅ **Working MVP** — fully functional Telegram bot
- ✅ **TON Integration** — TON MCP, Agentic Wallet, Payment Channels, TON DNS
- ✅ **User-Facing AI Agent** — natural language interface inside Telegram
- ✅ **Commerce + Payments** — buy, sell, send, automate
- ✅ **Agent-to-Agent** — sub-agent delegation protocol
- ✅ **Open to teams and individuals**

---

## 📜 License

MIT © 2025

---

*Built for the TON Hackathon — User-Facing AI Agents Track*
