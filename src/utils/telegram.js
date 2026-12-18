
import { TELEGRAM_BOT_TOKEN, TELEGRAM_CHAT_ID } from "../config";

const TELEGRAM_API = `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`;

// ==========================================
// MONEY FORMAT
// ==========================================

const money = (value) => {
  return `$${Number(value || 0).toFixed(2)}`;
};

// ==========================================
// ESCAPE HTML
// ==========================================

const escapeHtml = (value = "") => {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
};

// ==========================================
// BUILD ORDER MESSAGE
// ==========================================

export function buildOrderMessage(order) {
  const customer = order.customer;

  const now = new Date().toLocaleString("en-GB", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });

  const paymentLabel =
    order.paymentMethod === "aba"
      ? "ABA KHQR"
      : "Cash on Delivery";

  const paymentStatus =
    order.paymentMethod === "aba"
      ? "Unverified"
      : "Pay on Delivery";

  const lines = [
    "🛒 <b>NEW ORDER RECEIVED</b>",
    "",
    `<b>Order #:</b> <code>${escapeHtml(order.orderNumber)}</code>`,
    `<b>📅 Date:</b> ${escapeHtml(now)}`,
    "",
    "👤 <b>Customer Information</b>",
    `Name: ${escapeHtml(customer.firstName)} ${escapeHtml(customer.lastName)}`,
    `Phone: ${escapeHtml(customer.phone)}`,
  ];

  if (customer.email) {
    lines.push(`Email: ${escapeHtml(customer.email)}`);
  }

  lines.push(
    `Address: ${escapeHtml(customer.address)}, ${escapeHtml(customer.city)}`
  );

  if (customer.note) {
    lines.push(`Note: ${escapeHtml(customer.note)}`);
  }

  lines.push("", "📦 <b>ORDER ITEMS</b>", "");

  order.items.forEach((item, index) => {
    const quantity = Number(item.quantity || 0);
    const price = Number(item.price || 0);

    lines.push(
      `<b>${index + 1}. ${escapeHtml(item.name)}</b>\n` +
      `   ${quantity} × ${money(price)} = ${money(price * quantity)}`
    );
  });

  lines.push(
    "",
    "━━━━━━━━━━━━━━━━━━",
    `Subtotal: ${money(order.subtotal)}`,
    `Delivery: ${money(order.deliveryFee)}`,
    `<b>TOTAL: ${money(order.total)}</b>`,
    "",
    `💳 Payment: <b>${paymentLabel}</b>`,
    `Status: <b>${paymentStatus}</b>`,
    "━━━━━━━━━━━━━━━━━━"
  );

  return lines.join("\n");
}

// ==========================================
// SEND ORDER TO TELEGRAM
// ==========================================

export async function sendOrderToTelegram(order) {
  if (!TELEGRAM_BOT_TOKEN) {
    throw new Error("Telegram Bot Token is missing.");
  }

  if (!TELEGRAM_CHAT_ID) {
    throw new Error("Telegram Chat ID is missing.");
  }

  if (!order || !order.customer || !Array.isArray(order.items)) {
    throw new Error("Invalid order information.");
  }

  const controller = new AbortController();

  const timeoutId = setTimeout(() => {
    controller.abort();
  }, 20000);

  try {
    const response = await fetch(TELEGRAM_API, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        chat_id: TELEGRAM_CHAT_ID,
        text: buildOrderMessage(order),
        parse_mode: "HTML",
        disable_web_page_preview: true,
      }),
      signal: controller.signal,
    });

    const data = await response.json();

    if (!response.ok || !data.ok) {
      throw new Error(
        data.description || `Telegram HTTP ${response.status}`
      );
    }

    return {
      success: true,
      message_id: data.result?.message_id ?? null,
      paymentStatus:
        order.paymentMethod === "aba"
          ? "Unverified"
          : "Pay on Delivery",
    };

  } catch (error) {
    if (error.name === "AbortError") {
      throw new Error("Telegram request timed out.");
    }

    throw error;

  } finally {
    clearTimeout(timeoutId);
  }
}
