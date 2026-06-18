import axios from "axios";

const API = axios.create({
  baseURL: "https://smartexpensetracker-1-n17x.onrender.com/api",
});

export default API;