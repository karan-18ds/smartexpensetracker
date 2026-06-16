import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import { getGroupById } from "../services/groupService";

import GroupExpenseForm from "../components/GroupExpenseForm";

import {
  addGroupExpense,
  getGroupExpenses,
  getSettlement,
} from "../services/groupExpenseService";

const GroupDetails = () => {
  const { id } = useParams();

  const [group, setGroup] = useState(null);
  const [expenses, setExpenses] = useState([]);
  const [settlement, setSettlement] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const groupData = await getGroupById(id);
        const expenseData = await getGroupExpenses(id);
        const settlementData =  await getSettlement(id);

        setGroup(groupData);
        setExpenses(expenseData);
        setSettlement(settlementData);

      } catch (error) {
        console.log(error);
      }
    };

    fetchData();
  }, [id]);

  const handleAddExpense = async (expenseData) => {
    try {
      const newExpense = await addGroupExpense({
        ...expenseData,
        groupId: id,
      });

      setExpenses([
        newExpense,
        ...expenses,
      ]);

    } catch (error) {
      console.log(error);
    }
  };

  if (!group) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center">
        Loading...
      </div>
    );
  }

  const totalExpenses = expenses.reduce(
  (total, expense) =>
    total + Number(expense.amount),
  0
);

const memberCount =
  group?.members?.length || 0;

const averagePerPerson =
  memberCount > 0
    ? (totalExpenses / memberCount).toFixed(2)
    : 0;

  return (
    <div className="min-h-screen bg-black text-white font-mono p-8">

      <h1 className="text-4xl font-bold text-pink-500 mb-8">
        {group.name}
      </h1>

       

      {/* Members */}
      <div className="bg-zinc-900 rounded-2xl p-6">

        <h2 className="text-2xl font-bold mb-4">
          Members
        </h2>

        <div className="space-y-3">
          {group.members.map((member) => (
            <div
              key={member._id}
              className="bg-zinc-800 p-4 rounded-lg"
            >
              {member.name}
            </div>
          ))}
        </div>

      </div>


       <div className="bg-zinc-900 rounded-2xl p-6 mt-8">

  <h2 className="text-2xl font-bold text-pink-500 mb-6">
    📊 Group Statistics
  </h2>

  <div className="grid md:grid-cols-3 gap-4">

    <div className="bg-zinc-800 p-4 rounded-lg">
      <h3 className="text-zinc-400">
        Members
      </h3>

      <p className="text-3xl font-bold mt-2">
        {memberCount}
      </p>
    </div>

    <div className="bg-zinc-800 p-4 rounded-lg">
      <h3 className="text-zinc-400">
        Total Expenses
      </h3>

      <p className="text-3xl font-bold mt-2">
        ₹{totalExpenses}
      </p>
    </div>

    <div className="bg-zinc-800 p-4 rounded-lg">
      <h3 className="text-zinc-400">
        Avg / Person
      </h3>

      <p className="text-3xl font-bold mt-2">
        ₹{averagePerPerson}
      </p>
    </div>

  </div>

</div>

      {/* Add Expense */}
      <div className="bg-zinc-900 rounded-2xl p-6 mt-8">

        <h2 className="text-2xl font-bold text-pink-500 mb-6">
          Add Expense
        </h2>

        <GroupExpenseForm
          onAddExpense={handleAddExpense}
        />

      </div>


     

      {/* Expense List */}
      <div className="bg-zinc-900 rounded-2xl p-6 mt-8">

        <h2 className="text-2xl font-bold text-pink-500 mb-6">
          Expenses
        </h2>

        <div className="space-y-4">

          {expenses.length > 0 ? (
            expenses.map((expense) => (
              <div
                key={expense._id}
                className="bg-zinc-800 p-4 rounded-lg flex justify-between"
              >
                <span>
                  {expense.title}
                </span>

                <span>
                  ₹{expense.amount}
                </span>
              </div>
            ))
          ) : (
            <p className="text-zinc-400">
              No expenses added yet
            </p>
          )}

        </div>

      </div>

      <div className="bg-zinc-900 rounded-2xl p-6 mt-8">

  <h2 className="text-2xl font-bold text-pink-500 mb-6">
    Settlement
  </h2>

  <div className="space-y-4">

    {settlement.map((person) => (
      <div
        key={person.name}
        className="bg-zinc-800 p-4 rounded-lg flex justify-between"
      >
        <span>
          {person.name}
        </span>

        <span
          className={
            person.amount > 0
              ? "text-green-400 font-bold"
              : "text-red-400 font-bold"
          }
        >
          ₹{person.amount}
        </span>
      </div>
    ))}

  </div>

</div>

   <div className="bg-zinc-900 rounded-2xl p-6 mt-8">

  <h2 className="text-2xl font-bold text-pink-500 mb-6">
    Settlement Summary
  </h2>

  <div className="space-y-4">

    {settlement.map((person) => (

      <div
        key={person.name}
        className="bg-zinc-800 p-4 rounded-lg"
      >

        {person.amount < 0 ? (
          <p className="text-red-400 font-bold">
            💸 {person.name} owes ₹{Math.abs(person.amount)}
          </p>
        ) : (
          <p className="text-green-400 font-bold">
            💰 {person.name} should receive ₹{person.amount}
          </p>
        )}

      </div>

    ))}

  </div>

</div>


    </div>
  );
};

export default GroupDetails;