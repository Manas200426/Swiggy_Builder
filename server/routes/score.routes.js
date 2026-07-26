import { Router } from "express";
import { scoreCartController } from "../controllers/score.controller.js";

const router = Router();

router.post("/score", scoreCartController);

export default router;
