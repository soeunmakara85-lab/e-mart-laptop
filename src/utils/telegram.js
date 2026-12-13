import { TELEGRAM_BOT_TOKEN, TELEGRAM_CHAT_ID } from "../config";

const TELEGRAM_API = `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`;

const money = (v) => `$${Number(v || 0).toFixed(2)}`;

const escapeHtml = (str = "") =>
  String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");

export function buildOrderMessage(order) {
  const c = order.customer;
  const now = new Date().toLocaleString("en-GB", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });

  const payLabel =
    order.paymentMethod === "aba" ? "ABA KHQR" : "Cash on Delivery";
  const payStatus =
    order.paymentMethod === "aba" ? "Unverified" : "Pay on Delivery";

  const lines = [
    "🛒 <b>NEW ORDER RECEIVED</b>",
    "",
    `<b>Order #:</b> <code>${escapeHtml(order.orderNumber)}</code>`,
    `<b>📅 Date:</b> ${escapeHtml(now)}`,
    "",
    "👤 <b>Customer</b>",
    `Name: ${escapeHtml(c.firstName)} ${escapeHtml(c.lastName)}`,
    `Phone: ${escapeHtml(c.phone)}`,
  ];

  if (c.email) lines.push(`Email: ${escapeHtml(c.email)}`);
  lines.push(`Address: ${escapeHtml(c.address)}, ${escapeHtml(c.city)}`);
  if (c.note) lines.push(`Note: ${escapeHtml(c.note)}`);

  lines.push("", "📦 <b>Items</b>");
  order.items.forEach((item, i) => {
    lines.push(
      `${i + 1}. ${escapeHtml(item.name)}\n` +
        `   ${item.quantity} × ${money(item.price)} = ${money(
          item.price * item.quantity
        )}`
    );
  });

  lines.push(
    "",
    `Subtotal: ${money(order.subtotal)}`,
    `Delivery: ${money(order.deliveryFee)}`,
    `<b>TOTAL: ${money(order.total)}</b>`,
    "",
    `💳 Payment: <b>${payLabel}</b>`,
    `Status: <b>${payStatus}</b>`
  );

  return lines.join("\n");
}

export async function sendOrderToTelegram(order) {
  if (!TELEGRAM_BOT_TOKEN) {
    throw new Error("Telegram bot token is not configured in src/config.js");
  }

  const body = {
    chat_id: TELEGRAM_CHAT_ID,
    text: buildOrderMessage(order),
    parse_mode: "HTML",
    disable_web_page_preview: true,
  };

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 20000);

  let resp;
  try {
    resp = await fetch(TELEGRAM_API, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
      signal: controller.signal,
    });
  } finally {
    clearTimeout(timeoutId);
  }

  const data = await resp.json().catch(() => ({}));

  if (!resp.ok || !data.ok) {
    const desc = data?.description || `Telegram HTTP ${resp.status}`;
    throw new Error(`Telegram rejected the message: ${desc}`);
  }

  return {
    message_id: data.result?.message_id ?? null,
    paymentStatus:
      order.paymentMethod === "aba" ? "Unverified" : "Pay on Delivery",
  };
}