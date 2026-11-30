import axios from "axios";

export const api = axios.create({
  baseURL: 'http://tcr.protius.lk/api/v1/',
  withCredentials: true,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});
