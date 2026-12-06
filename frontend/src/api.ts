import axios from "axios";

export const API = "http://localhost:8000/api";

export const authHeader = (): Record<string, string> => ({
  Authorization: `Bearer ${localStorage.getItem("token") ?? ""}`,
});

export const http = axios.create({ baseURL: API });

export const formatXOF = (amount: number) => {
  return new Intl.NumberFormat("fr-BJ", {
    style: "currency",
    currency: "XOF",
    minimumFractionDigits: 0,
  }).format(amount);
};