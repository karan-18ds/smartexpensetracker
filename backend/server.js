import express from "express";
import dotenv from "dotenv";
import cors from "cors";

import connectDB from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import expenseRoutes from "./routes/expenseRoutes.js";
import runwayRoutes from "./routes/runwayRoutes.js";
import groupRoutes from "./routes/groupRoutes.js";
import groupExpenseRoutes from "./routes/groupExpenseRoutes.js";

dotenv.config();

connectDB();

const app = express();

app.use(
  cors({
    origin: "https://smartexpensetrackernew.netlify.app/",
    credentials: true,
  })
);
app.use(express.json());
app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/expenses", expenseRoutes);
app.use("/api/runway", runwayRoutes);
app.use("/api/groups", groupRoutes);
app.use(
  "/api/group-expenses",
  groupExpenseRoutes
);

app.get("/", (req, res) => {
  res.send("Smart Expense Tracker API Running");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on ${PORT}`);
});