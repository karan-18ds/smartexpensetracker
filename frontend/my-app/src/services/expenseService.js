import API from "../api/axios";

export const getExpenses = async () => {
  const user = JSON.parse(localStorage.getItem("user"));

  const response = await API.get("/expenses", {
    headers: {
      Authorization: `Bearer ${user.token}`,
    },
  });

  return response.data;
};

export const addExpense = async (expenseData) => {
  const user = JSON.parse(localStorage.getItem("user"));

  const response = await API.post(
    "/expenses",
    expenseData,
    {
      headers: {
        Authorization: `Bearer ${user.token}`,
      },
    }
  );

  return response.data;
};

export const deleteExpense = async (id) => {
  const user = JSON.parse(
    localStorage.getItem("user")
  );

  const response = await API.delete(
    `/expenses/${id}`,
    {
      headers: {
        Authorization: `Bearer ${user.token}`,
      },
    }
  );

  return response.data;
};