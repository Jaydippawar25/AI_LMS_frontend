import api from "./axios";

export const getAssignments = () => api.get("/assignments");

export const getAssignment = (id) => api.get(`/assignments/${id}`);

export const submitAssignment = (assignmentId, file) => {
  const formData = new FormData();

  formData.append("assignmentId", assignmentId);
  formData.append("file", file);

  return api.post("/submissions", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
};

export const getMySubmissions = () => api.get("/submissions/student");
