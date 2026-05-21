import apiClient from "./apiClient";

export const getDailyReport = () => apiClient.get("/reports/daily");
export const getBill = (recordNumber) =>
  apiClient.get(`/reports/bill/${recordNumber}`);