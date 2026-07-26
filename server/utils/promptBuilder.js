import { SYSTEM_PROMPT } from "../constants/systemPrompt.js";

export function buildScorePrompt({ restaurantName, restaurantId, items, menu }) {
  return `${SYSTEM_PROMPT}

RESTAURANT:
${restaurantName || "Unknown"} (id: ${restaurantId || "unknown"})

CURRENT CART:
${JSON.stringify(items, null, 2)}

RESTAURANT MENU (the ONLY items you may recommend from):
${JSON.stringify(menu, null, 2)}`;
}
