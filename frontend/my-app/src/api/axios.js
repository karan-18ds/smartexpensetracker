import axios from "axios";

const API = axios.create({
  baseURL: "https://smartexpensetracker-xb01.onrender.com/auth/register",
});

export default API;