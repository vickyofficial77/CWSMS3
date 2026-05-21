import apiClient from "./apiClient";

const getUserId = () => {
  const user = JSON.parse(localStorage.getItem("user"));
  return user?.userId;
};

export const createService = (data) =>
  apiClient.post("/services", { ...data, userId: getUserId() });

export const getServices = () => apiClient.get(`/services/user/${getUserId()}`);

export const updateService = (id, data) =>
  apiClient.put(`/services/${id}`, data);

export const deleteService = (id) => apiClient.delete(`/services/${id}`);