import "dotenv/config";
import express from "express";
import cors from "cors";

import restaurantRoutes from "./routes/restaurant.routes.js";
import scoreRoutes from "./routes/score.routes.js";
import cartRoutes from "./routes/cart.routes.js";
import { errorHandler } from "./middleware/errorHandler.js";

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

app.use("/api", restaurantRoutes);
app.use("/api", scoreRoutes);
app.use("/api/cart", cartRoutes);

app.use(errorHandler);

app.listen(PORT, () => console.log(`NutriPulse server running on :${PORT}`));
