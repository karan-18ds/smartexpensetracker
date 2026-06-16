import API from "../api/axios";

export const createGroup = async (groupData) => {
  const user = JSON.parse(
    localStorage.getItem("user")
  );

  const response = await API.post(
    "/groups/create",
    groupData,
    {
      headers: {
        Authorization: `Bearer ${user.token}`,
      },
    }
  );

  return response.data;
};

export const getMyGroups = async () => {
  const user = JSON.parse(
    localStorage.getItem("user")
  );

  const response = await API.get(
    "/groups/my-groups",
    {
      headers: {
        Authorization: `Bearer ${user.token}`,
      },
    }
  );

  return response.data;
};

export const getGroupById = async (
  id
) => {
  const user = JSON.parse(
    localStorage.getItem("user")
  );

  const response = await API.get(
    `/groups/${id}/`,
    {
      headers: {
        Authorization: `Bearer ${user.token}`,
      },
    }
  );

  return response.data;
};


export const joinGroup = async (groupId) => {

  const user = JSON.parse(
    localStorage.getItem("user")
  );

  const response = await API.post(
    `/groups/${groupId}/join`,
    {},
    {
      headers: {
        Authorization: `Bearer ${user.token}`,
      },
    }
  );

  return response.data;
};