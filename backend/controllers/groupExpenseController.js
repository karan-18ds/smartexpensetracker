import GroupExpense from "../models/GroupExpense.js";
import Group from "../models/Group.js";

// Add Group Expense
export const addGroupExpense = async (req, res) => {
  try {
    const {
      groupId,
      title,
      amount,
    } = req.body;

    const group = await Group.findById(groupId);

    if (!group) {
      return res.status(404).json({
        message: "Group not found",
      });
    }

    const expense = await GroupExpense.create({
      group: groupId,
      title,
      amount,
      paidBy: req.user._id,
      splitBetween: group.members,
    });

    res.status(201).json(expense);

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

export const getGroupExpenses = async (req, res) => {
  try {
    const expenses = await GroupExpense.find({
      group: req.params.groupId,
    })
      .populate("paidBy", "name email")
      .sort({ createdAt: -1 });

    res.json(expenses);

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

export const getSettlement = async (req, res) => {
  try {
    const expenses = await GroupExpense.find({
      group: req.params.groupId,
    })
      .populate("paidBy", "name")
      .populate("splitBetween", "name");

    const balances = {};
    const users = {};

    expenses.forEach((expense) => {
      const share =
        expense.amount /
        expense.splitBetween.length;

      expense.splitBetween.forEach((member) => {
        const memberId = member._id.toString();

        users[memberId] = member.name;

        if (!balances[memberId]) {
          balances[memberId] = 0;
        }

        balances[memberId] -= share;
      });

      const payerId =
        expense.paidBy._id.toString();

      users[payerId] =
        expense.paidBy.name;

      if (!balances[payerId]) {
        balances[payerId] = 0;
      }

      balances[payerId] += expense.amount;
    });

    const result = [];

    Object.keys(balances).forEach(
      (userId) => {
        result.push({
          name: users[userId],
          amount: balances[userId],
        });
      }
    );

    res.json(result);

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};