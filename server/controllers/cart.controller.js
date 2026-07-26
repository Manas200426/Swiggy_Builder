import { updateFoodCart } from "../services/swiggy.service.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { AppError } from "../utils/AppError.js";

export const addToCart = asyncHandler(async (req, res) => {
  const { restaurantId, menuItemId, quantity } = req.body;

  if (!restaurantId || !menuItemId) {
    throw new AppError("restaurantId and menuItemId are required", 400);
  }

  const data = await updateFoodCart({ restaurantId, menuItemId, quantity });
  res.json(data);
});
