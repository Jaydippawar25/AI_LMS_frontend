import axios from "axios";

const API = "http://localhost:8080/assignment-submissions";

export const uploadAssignment = (assignmentId, file) => {
  const formData = new FormData();
  formData.append("file", file);

  return axios.post(`${API}/assignments/${assignmentId}/submit`, formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
};

export const getHistory = (studentId) =>
  axios.get(`${API}/history/${studentId}`);
