import axios from "axios";

const API_URL =
  process.env.REACT_APP_API_URL || "http://localhost:8082/tasks";

export const getTasks = async () => {
  const response = await axios.get(API_URL);
  return response.data;
};

export const createTask = async (taskData) => {
  const response = await axios.post(API_URL, taskData);
  return response.data;
};

export const updateTask = async (id, taskData) => {
  const response = await axios.patch(`${API_URL}/${id}`, taskData);
  return response.data;
};

export const deleteTask = async (id) => {
  await axios.delete(`${API_URL}/${id}`);
};

export const markTaskAsDone = async (id) => {
  return updateTask(id, { status: "DONE" });
};

export const viewFile = (id) => {
  window.open(`${API_URL}/${id}/file`, "_blank", "noopener,noreferrer");
};

export const downloadFile = (id) => {
  window.location.href = `${API_URL}/${id}/download`;
};
