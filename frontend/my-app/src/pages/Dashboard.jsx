import {
  FaWallet,
  FaMoneyBillWave,
  FaCalendarAlt,
} from "react-icons/fa";

import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import { getRunway } from "../services/runwayService";
import { getExpenses } from "../services/expenseService";
import { addExpense } from "../services/expenseService";
import { deleteExpense } from "../services/expenseService";
import ExpenseForm from "../components/ExpenseForm";

const Dashboard = () => {
  const navigate = useNavigate();

  const [runway, setRunway] = useState(null);
  const [expenses, setExpenses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const user = localStorage.getItem("user");

    if (!user) {
      navigate("/");
      return;
    }

    const fetchData = async () => {
      try {
        const runwayData = await getRunway();
        const expenseData = await getExpenses();

        console.log("Runway:", runwayData);
        console.log("Expenses:", expenseData);

        setRunway(runwayData);
        setExpenses(expenseData);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [navigate]);

  const logoutHandler = () => {
    localStorage.removeItem("user");
    navigate("/");
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center font-mono text-2xl">
        Loading...
      </div>
    );
  }

 const handleAddExpense = async (expense) => {
  try {
    const newExpense = await addExpense(expense);

    setExpenses([newExpense, ...expenses]);

    const updatedRunway = await getRunway();
    setRunway(updatedRunway);

  } catch (error) {
    console.log(error);
  }
};

const handleDeleteExpense = async (id) => {
  try {
    await deleteExpense(id);

    setExpenses(
      expenses.filter(
        (expense) => expense._id !== id
      )
    );

    const updatedRunway = await getRunway();
    setRunway(updatedRunway);

  } catch (error) {
    console.log(error);
  }
};

  return (
    <div className="min-h-screen bg-black text-white font-mono">

      {/* Navbar */}
      <nav className="border-b border-zinc-800 px-8 py-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-pink-500">
          Smart Expense Tracker
        </h1>

        <button
          onClick={logoutHandler}
          className="bg-pink-600 px-4 py-2 rounded-lg hover:bg-pink-700 transition"
        >
          Logout
        </button>
      </nav>

      {/* Main Content */}
      <div className="p-8">

        <h2 className="text-3xl font-bold mb-8">
          Dashboard
        </h2>

       <div
  onClick={() => navigate("/groups")}
  className="bg-zinc-900 border border-pink-500/20 rounded-2xl p-6 mb-8 cursor-pointer hover:border-pink-500 transition"
>
  <h3 className="text-2xl font-bold text-pink-500">
    Digi-Split
  </h3>

  <p className="text-zinc-400 mt-2">
    Split expenses with roommates and friends
  </p>
</div>

        {/* Stats Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-10">

          {/* Daily Safe Spend */}
          <div className="bg-zinc-900 border border-pink-500/20 rounded-2xl p-6">
            <FaWallet
              size={30}
              className="text-pink-500 mb-4"
            />

            <h3 className="text-zinc-400">
              Daily Safe Spend
            </h3>

            <p className="text-3xl font-bold mt-2">
              ₹{runway?.dailySafeSpend || 0}
            </p>
          </div>

          {/* Remaining Balance */}
          <div className="bg-zinc-900 border border-pink-500/20 rounded-2xl p-6">
            <FaMoneyBillWave
              size={30}
              className="text-pink-500 mb-4"
            />

            <h3 className="text-zinc-400">
              Remaining Balance
            </h3>

            <p className="text-3xl font-bold mt-2">
              ₹{runway?.remainingBalance || 0}
            </p>
          </div>

          {/* Days Remaining */}
          <div className="bg-zinc-900 border border-pink-500/20 rounded-2xl p-6">
            <FaCalendarAlt
              size={30}
              className="text-pink-500 mb-4"
            />

            <h3 className="text-zinc-400">
              Days Remaining
            </h3>

            <p className="text-3xl font-bold mt-2">
              {runway?.daysRemaining || 0} Days
            </p>
          </div>

        </div>

        <ExpenseForm
  onAddExpense={handleAddExpense}
/>

        {/* Recent Expenses */}
        <div className="bg-zinc-900 rounded-2xl border border-pink-500/20 p-6">

          <h3 className="text-2xl font-bold mb-6 text-pink-500">
            Recent Expenses
          </h3>

          <div className="space-y-4">

            {expenses.length > 0 ? (
  expenses.map((expense) => (
    <div
      key={expense._id}
      className="flex justify-between items-center bg-zinc-800 p-4 rounded-lg"
    >
      <div>
  <p>{expense.title}</p>
  <p className="text-sm text-zinc-400">
    {expense.category}
  </p>
</div>

      <div className="flex gap-4 items-center">
        <span>₹{expense.amount}</span>

        <button
          onClick={() =>
            handleDeleteExpense(expense._id)
          }
          className="bg-red-600 px-3 py-1 rounded hover:bg-red-700"
        >
          Delete
        </button>
      </div>
    </div>
  ))
) : (
  <p className="text-zinc-400">
    No expenses added yet
  </p>
)}

          </div>

        </div>

   

      </div>
    </div>
  );
};

export default Dashboard;