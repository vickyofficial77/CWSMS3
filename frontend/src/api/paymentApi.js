import apiClient from "./apiClient";

const getUserId = () => {
  const user = JSON.parse(localStorage.getItem("user"));
  return user?.userId;
};

export const createPayment = (data) =>
  apiClient.post("/payments", { ...data, userId: getUserId() });

export const getPayments = () => apiClient.get(`/payments/user/${getUserId()}`);