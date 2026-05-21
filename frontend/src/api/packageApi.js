import apiClient from "./apiClient";

const getUserId = () => {
  const user = JSON.parse(localStorage.getItem("user"));
  return user?.userId;
};

export const createPackage = (data) =>
  apiClient.post("/packages", { ...data, userId: getUserId() });

export const getPackages = () => apiClient.get(`/packages/user/${getUserId()}`);

export const deletePackage = (id) => apiClient.delete(`/packages/${id}`);