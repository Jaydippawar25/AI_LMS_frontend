import { useEffect, useState } from "react";
import { getHistory } from "../services/assignmentService";

export default function SubmissionHistory() {
  const [submissions, setSubmissions] = useState([]);

  useEffect(() => {
    getHistory(1).then((res) => setSubmissions(res.data));
  }, []);

  return (
    <table>
      <thead>
        <tr>
          <th>Status</th>
          <th>Grade</th>
          <th>Feedback</th>
        </tr>
      </thead>
      <tbody>
        {submissions.map((s) => (
          <tr key={s.id}>
            <td>{s.status}</td>
            <td>{s.grade ?? "-"}</td>
            <td>{s.feedback ?? "-"}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
