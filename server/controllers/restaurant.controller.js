import { searchRestaurants as searchRestaurantsService, getRestaurantMenu as getRestaurantMenuService } from "../services/swiggy.service.js";
import { simplifyMenu } from "../services/menu.service.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const searchRestaurants = asyncHandler(async (req, res) => {
  const { query } = req.query;
  const data = await searchRestaurantsService(query);
  res.json(data);
});

export const getRestaurantMenu = asyncHandler(async (req, res) => {
  const { restaurantId } = req.params;
  const rawMenu = await getRestaurantMenuService(restaurantId);
  const menu = simplifyMenu(rawMenu);
  res.json({ menu });
});
