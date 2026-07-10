// src/components/AssignmentUpload.jsx
import { useState } from "react";
import { uploadAssignment } from "../services/assignmentService";

export default function AssignmentUpload({ assignmentId }) {
  const [file, setFile] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!file) {
      alert("Please select a file.");
      return;
    }

    try {
      await uploadAssignment(assignmentId, file);
      alert("Assignment submitted successfully!");
    } catch (err) {
      alert(err.response?.data?.message || "Upload failed");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="file"
        accept=".pdf,.doc,.docx"
        onChange={(e) => setFile(e.target.files[0])}
      />
      <button type="submit">Submit Assignment</button>
    </form>
  );
}
