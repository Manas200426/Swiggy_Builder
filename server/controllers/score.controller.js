import { scoreCart } from "../services/gemini.service.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { AppError } from "../utils/AppError.js";

export const scoreCartController = asyncHandler(async (req, res) => {
  const { restaurantName, restaurantId, items, menu } = req.body;

  if (!Array.isArray(items) || items.length === 0) {
    throw new AppError("items must be a non-empty array", 400);
  }
  if (!Array.isArray(menu) || menu.length === 0) {
    throw new AppError("menu must be a non-empty array", 400);
  }

  const result = await scoreCart({ restaurantName, restaurantId, items, menu });
  res.json(result);
});
