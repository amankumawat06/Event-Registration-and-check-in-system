import axios from "axios";

export const axiosInstance = axios.create({
  baseURL: "https://eventhub-atug.onrender.com/api",
  withCredentials: true,
});