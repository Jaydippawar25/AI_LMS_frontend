import api from "../api/axios";

export const uploadProfilePicture = async (file) => {
  const formData = new FormData();
  formData.append("file", file);

  const res = await api.post("/users/profile-picture", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

  return res.data;
};
