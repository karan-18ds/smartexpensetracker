import Expense from "../models/Expense.js";
import User from "../models/User.js";

export const getRunway = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);

    const today = new Date();

    const startOfMonth = new Date(
      today.getFullYear(),
      today.getMonth(),
      1
    );

    const expenses = await Expense.find({
      user: req.user._id,
      date: { $gte: startOfMonth },
    });

    const totalSpent = expenses.reduce(
      (sum, expense) => sum + expense.amount,
      0
    );

    const remainingBalance =
      user.monthlyAllowance - totalSpent;

    const lastDay = new Date(
      today.getFullYear(),
      today.getMonth() + 1,
      0
    );

    const daysRemaining =
      lastDay.getDate() - today.getDate() + 1;

    const dailySafeSpend =
      daysRemaining > 0
        ? remainingBalance / daysRemaining
        : remainingBalance;

    res.json({
      monthlyAllowance: user.monthlyAllowance,
      totalSpent,
      remainingBalance,
      daysRemaining,
      dailySafeSpend: Number(
        dailySafeSpend.toFixed(2)
      ),
    });

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};