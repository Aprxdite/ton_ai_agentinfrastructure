// TON Agent — Demo Console Logic

const responses = {
  balance: [
    "$ Fetching wallet balance...",
    "✅ Wallet: EQBm...k9Pq",
    "   TON Balance: 142.50 TON (~$404.70)",
    "   Jettons: 1,200 USDT · 500 NOT",
  ],
  send: (args) => [
    `$ Parsing intent: send payment...`,
    `$ Resolving recipient address via TON DNS...`,
    `$ Constructing transaction...`,
    `✅ Sent 1 TON to @bob`,
    `   Tx hash: 0x4f2a...9e1b`,
    `   Fee: 0.003 TON | Finality: 1.4s`,
  ],
  buy: (args) => [
    `$ Fetching TON price from DeDust...`,
    `$ Current price: $2.84 / TON`,
    `$ Routing swap via STON.fi...`,
    `✅ Purchased 10 TON for 28.40 USDT`,
    `   Tx hash: 0x8c3d...2f7a`,
    `   Slippage: 0.12%`,
  ],
  alert: [
    `$ Setting price alert...`,
    `✅ Alert created: notify when TON ≥ $3.00`,
    `   Agent will ping you in Telegram.`,
  ],
  agents: [
    `$ Listing connected sub-agents...`,
    `   🤖 TradingAgent-v1 [active]`,
    `   🤖 PaymentRouter-v2 [active]`,
    `   🤖 ContentDelivery-v1 [idle]`,
    `✅ 3 agents registered on TON`,
  ],
  help: [
    `Available commands:`,
    `  balance            — Check wallet balance`,
    `  send [amt] to @bob — Send TON payment`,
    `  buy [amt] TON      — Purchase TON via DEX`,
    `  alert [price]      — Set a price alert`,
    `  agents             — List connected agents`,
    `  help               — Show this menu`,
  ],
};

function getResponse(input) {
  const lower = input.toLowerCase().trim();
  if (lower === "balance" || lower.includes("balance")) return responses.balance;
  if (lower.startsWith("send") || lower.includes("send")) return responses.send(lower);
  if (lower.startsWith("buy") || lower.includes("buy")) return responses.buy(lower);
  if (lower.includes("alert") || lower.includes("price")) return responses.alert;
  if (lower.includes("agent")) return responses.agents;
  if (lower === "help" || lower === "?" || lower === "") return responses.help;
  return [
    `$ Parsing: "${input}"`,
    `$ Routing to LLM decision engine...`,
    `🤖 Agent: I understand you want to "${input}".`,
    `   This action requires TON wallet approval.`,
    `   Type "help" to see available commands.`,
  ];
}

function addLine(text, cls = "") {
  const out = document.getElementById("terminalOutput");
  const div = document.createElement("div");
  div.className = `terminal__line ${cls}`;
  div.textContent = text;
  out.appendChild(div);
  out.scrollTop = out.scrollHeight;
}

function handleDemo() {
  const input = document.getElementById("demoInput");
  const val = input.value.trim();
  if (!val) return;

  addLine(`you@agent:~$ ${val}`, "terminal__line--prompt");
  input.value = "";

  const lines = getResponse(val);
  let i = 0;

  const timer = setInterval(() => {
    if (i >= lines.length) {
      clearInterval(timer);
      addLine("", "");
      return;
    }
    const line = lines[i];
    const cls = line.startsWith("✅") ? "terminal__line--success"
              : line.startsWith("$") ? "terminal__line--info"
              : line.startsWith("🤖") ? "terminal__line--agent"
              : "";
    addLine(line, cls);
    i++;
  }, 150);
}

document.getElementById("demoInput").addEventListener("keydown", (e) => {
  if (e.key === "Enter") handleDemo();
});

// Animate hero section entrance
document.addEventListener("DOMContentLoaded", () => {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = "1";
        entry.target.style.transform = "translateY(0)";
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll(".feature-card, .arch__layer, .tech__item").forEach(el => {
    el.style.opacity = "0";
    el.style.transform = "translateY(20px)";
    el.style.transition = "opacity 0.5s ease, transform 0.5s ease";
    observer.observe(el);
  });
});
