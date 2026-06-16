import express from "express";
import protect from "../middleware/authMiddleware.js";
import { getRunway } from "../controllers/runwayController.js";

const router = express.Router();

router.get("/", protect, getRunway);

export default router;