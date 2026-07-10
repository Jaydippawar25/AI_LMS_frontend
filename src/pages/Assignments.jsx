import { useEffect, useState } from "react";

import Layout from "../components/Layout";

import AssignmentCard from "../components/AssignmentCard";

import UploadAssignmentModal from "../components/UploadAssignmentModal";

import { getAssignments, submitAssignment } from "../api/assignmentApi";

export default function Assignments() {
  const [assignments, setAssignments] = useState([]);

  const [selected, setSelected] = useState(null);

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadAssignments();
  }, []);

  const loadAssignments = async () => {
    try {
      const res = await getAssignments();

      setAssignments(res.data);
    } catch (err) {
      console.log(err);
    }

    setLoading(false);
  };

  const handleUpload = async (file) => {
    try {
      await submitAssignment(selected.id, file);

      alert("Assignment Submitted Successfully");

      setSelected(null);

      loadAssignments();
    } catch {
      alert("Upload Failed");
    }
  };

  if (loading) {
    return (
      <Layout>
        <p>Loading Assignments...</p>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Assignments</h1>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {assignments.map((assignment) => (
          <AssignmentCard
            key={assignment.id}
            assignment={assignment}
            onSubmit={setSelected}
          />
        ))}
      </div>

      {selected && (
        <UploadAssignmentModal
          assignment={selected}
          onClose={() => setSelected(null)}
          onUpload={handleUpload}
        />
      )}
    </Layout>
  );
}
