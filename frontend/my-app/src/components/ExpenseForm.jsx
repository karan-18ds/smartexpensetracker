import { useState } from "react";

const ExpenseForm = ({ onAddExpense }) => {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Food");

  const submitHandler = (e) => {
    e.preventDefault();

    onAddExpense({
      title,
      amount,
      category,
    });

    setTitle("");
    setAmount("");
    setCategory("Food");
  };

  return (
    <div className="bg-zinc-900 border border-pink-500/20 rounded-2xl p-6 mb-8">

      <h2 className="text-2xl font-bold text-pink-500 mb-6">
        Add Expense
      </h2>

      <form
        onSubmit={submitHandler}
        className="space-y-4"
      >
        <input
          type="text"
          placeholder="Expense Title"
          value={title}
          onChange={(e) =>
            setTitle(e.target.value)
          }
          className="w-full bg-zinc-800 p-3 rounded-lg"
        />

        <input
          type="number"
          placeholder="Amount"
          value={amount}
          onChange={(e) =>
            setAmount(e.target.value)
          }
          className="w-full bg-zinc-800 p-3 rounded-lg"
        />

      <select
  value={category}
  onChange={(e) => setCategory(e.target.value)}
  className="w-full bg-zinc-800 p-3 rounded-lg"
>
  <option>Food</option>
  <option>Travel</option>
  <option>Study</option>
  <option>Shopping</option>
  <option>Entertainment</option>
  <option>Health</option>
</select>

        <button
          className="bg-pink-600 px-6 py-3 rounded-lg hover:bg-pink-700"
        >
          Add Expense
        </button>
      </form>

    </div>
  );
};

export default ExpenseForm;