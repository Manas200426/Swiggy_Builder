const SWIGGY_MCP_URL = "https://mcp.swiggy.com/food";

async function swiggyTool(name, args) {
  const res = await fetch(SWIGGY_MCP_URL, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.SWIGGY_TOKEN}`,
      "Content-Type": "application/json",
      Accept: "application/json, text/event-stream",
    },
    body: JSON.stringify({
      jsonrpc: "2.0",
      method: "tools/call",
      params: { name, arguments: args },
      id: 1,
    }),
  });

  const data = await res.json();

  if (data.result?.structuredContent) return data.result.structuredContent;
  if (data.result?.content) return data.result.content;

  console.error("Swiggy MCP error:", JSON.stringify(data));
  throw new Error(data.error?.message || "Swiggy MCP request failed");
}

export async function searchRestaurants(query) {
  return swiggyTool("search_restaurants", {
    addressId: process.env.ADDRESS_ID,
    query: query || "biryani",
  });
}

export async function getRestaurantMenu(restaurantId) {
  return swiggyTool("get_restaurant_menu", {
    addressId: process.env.ADDRESS_ID,
    restaurantId,
  });
}

export async function updateFoodCart({ restaurantId, menuItemId, quantity }) {
  return swiggyTool("update_food_cart", {
    addressId: process.env.ADDRESS_ID,
    restaurantId,
    cartItems: [{ menu_item_id: menuItemId, quantity: quantity || 1 }],
  });
}
