// src/components/SubmissionTable.jsx
export default function SubmissionTable({ submissions }) {
  return (
    <table border="1" cellPadding="8">
      <thead>
        <tr>
          <th>Date</th>
          <th>Status</th>
          <th>Grade</th>
          <th>Feedback</th>
        </tr>
      </thead>
      <tbody>
        {submissions.map((s) => (
          <tr key={s.id}>
            <td>{new Date(s.submittedAt).toLocaleString()}</td>
            <td>{s.status}</td>
            <td>{s.grade ?? "-"}</td>
            <td>{s.feedback ?? "-"}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
