import { useState } from "react";

const GroupExpenseForm = ({
  onAddExpense,
}) => {

  const [title, setTitle] =
    useState("");

  const [amount, setAmount] =
    useState("");

  const submitHandler = (e) => {
    e.preventDefault();

    onAddExpense({
      title,
      amount,
    });

    setTitle("");
    setAmount("");
  };

  return (
    <form
      onSubmit={submitHandler}
      className="space-y-4 mb-8"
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

      <button
        className="bg-pink-600 px-6 py-3 rounded-lg"
      >
        Add Expense
      </button>
    </form>
  );
};

export default GroupExpenseForm;