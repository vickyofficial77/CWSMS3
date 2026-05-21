import apiClient from "./apiClient";

const getUserId = () => {
  const user = JSON.parse(localStorage.getItem("user"));
  return user?.userId;
};

export const createCar = (data) =>
  apiClient.post("/cars", { ...data, userId: getUserId() });

export const getCars = () => apiClient.get(`/cars/user/${getUserId()}`);

export const deleteCar = (plateNumber) =>
  apiClient.delete(`/cars/${plateNumber}`);