import API from "../api/axios";

export const getRunway = async () => {
  const user = JSON.parse(
    localStorage.getItem("user")
  );

  const response = await API.get("/runway", {
    headers: {
      Authorization: `Bearer ${user.token}`,
    },
  });

  return response.data;
};