import { Router } from "express";
import { searchRestaurants, getRestaurantMenu } from "../controllers/restaurant.controller.js";

const router = Router();

router.get("/search", searchRestaurants);
router.get("/menu/:restaurantId", getRestaurantMenu);

export default router;
