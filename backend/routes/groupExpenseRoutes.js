import express from "express";
import protect from "../middleware/authMiddleware.js";

import {
  addGroupExpense,
  getGroupExpenses,
  getSettlement,
} from "../controllers/groupExpenseController.js";

const router = express.Router();

router.post(
  "/add",
  protect,
  addGroupExpense
);

router.get(
  "/:groupId",
  protect,
  getGroupExpenses
);

router.get(
  "/settlement/:groupId",
  protect,
  getSettlement
);

export default router;