# TON AI Agent — Technical Whitepaper

## Abstract

TON AI Agent is a user-facing AI agent that runs natively inside Telegram, enabling commerce, payments, trading, and multi-agent coordination on the TON blockchain through natural language interaction.

## Problem

Blockchain interactions remain inaccessible to most users due to complex wallets, confusing UX, and fragmented tooling. Telegram has 900M+ users — but none can interact with TON seamlessly today.

## Solution

An LLM-powered agent (Claude Sonnet with Tool Use) that understands natural language commands and translates them into verified TON transactions — all without leaving Telegram.

## TON Infrastructure Used

- **TON MCP** — agent tooling and orchestration
- **Agentic Wallet** — programmable wallet with agent permissions
- **TON Payment Channels** — fast off-chain micropayments
- **TON DNS** — resolve @usernames to wallet addresses
- **TON Storage** — decentralized storage for receipts and proofs

## Agent Architecture

1. User sends a natural language message in Telegram
2. Intent parser extracts action type and parameters
3. Claude LLM decision engine selects tools and validates intent
4. Action executor calls TON SDK functions
5. Transaction is signed via Agentic Wallet
6. Confirmation is returned to user with tx hash

## Agent-to-Agent Coordination

Sub-agents can be delegated tasks using TON smart contracts as escrow. The main agent:
1. Publishes a task + TON bounty on-chain
2. Sub-agents bid and execute
3. Result is verified; bounty is released atomically

## Security Model

- Spending limits enforced via smart contract
- All actions are signed and auditable
- Users can revoke agent permissions at any time
- Private keys never leave the server

## Roadmap

- [x] MVP: payments, balance, price alerts
- [ ] Multi-token swaps via DeDust
- [ ] Group payment splitting
- [ ] Recurring payment automation
- [ ] Marketplace for agent plugins
