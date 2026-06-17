import axios from "axios";

const API = axios.create({
  baseURL: "https://smartexpensetracker-xb01.onrender.com",
});

export default API;