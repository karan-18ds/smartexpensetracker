import API from "../api/axios";

export const addGroupExpense = async (
  expenseData
) => {
  const user = JSON.parse(
    localStorage.getItem("user")
  );

  const response = await API.post(
    "/group-expenses/add",
    expenseData,
    {
      headers: {
        Authorization: `Bearer ${user.token}`,
      },
    }
  );

  return response.data;
};

export const getGroupExpenses = async (
  groupId
) => {
  const user = JSON.parse(
    localStorage.getItem("user")
  );

  const response = await API.get(
    `/group-expenses/${groupId}`,
    {
      headers: {
        Authorization: `Bearer ${user.token}`,
      },
    }
  );

  return response.data;
};


export const getSettlement = async (
  groupId
) => {
  const user = JSON.parse(
    localStorage.getItem("user")
  );

  const response = await API.get(
    `/group-expenses/settlement/${groupId}`,
    {
      headers: {
        Authorization: `Bearer ${user.token}`,
      },
    }
  );

  return response.data;
};