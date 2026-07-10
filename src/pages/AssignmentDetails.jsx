import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../api/axios";
import AssignmentUpload from "../components/AssignmentUpload";

export default function AssignmentDetails() {
  const { id } = useParams();
  const [assignment, setAssignment] = useState(null);

  useEffect(() => {
    api
      .get(`/assignments/${id}`)
      .then((res) => setAssignment(res.data))
      .catch(console.error);
  }, [id]);

  if (!assignment) return <div>Loading...</div>;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold">{assignment.title}</h1>
      <p className="mt-2">{assignment.description}</p>
      <p className="mt-2 text-sm text-gray-500">
        Due: {new Date(assignment.dueDate).toLocaleDateString()}
      </p>

      <div className="mt-6">
        <AssignmentUpload assignmentId={assignment.id} />
      </div>
    </div>
  );
}
