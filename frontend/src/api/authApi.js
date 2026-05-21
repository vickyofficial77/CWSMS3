import apiClient from "./apiClient";

export const registerUser = (data) => apiClient.post("/auth/register", data);
export const loginUser = (data) => apiClient.post("/auth/login", data);
export const logoutUser = () => apiClient.post("/auth/logout");

export const getProfile = (userId) =>
  apiClient.get(`/auth/profile/${userId}`);

export const changePassword = (userId, data) =>
  apiClient.put(`/auth/change-password/${userId}`, data);

export const deleteAccount = (userId, data) =>
  apiClient.delete(`/auth/delete-account/${userId}`, { data });