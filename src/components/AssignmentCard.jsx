import { Calendar, FileText, Upload, CheckCircle } from "lucide-react";

export default function AssignmentCard({ assignment, onSubmit }) {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition">
      <div className="flex justify-between items-start">
        <div>
          <h2 className="text-xl font-semibold">{assignment.title}</h2>

          <p className="text-gray-500 mt-2">{assignment.description}</p>

          <div className="flex items-center gap-2 mt-4 text-sm text-gray-500">
            <Calendar size={16} />
            Due :
            {assignment.dueDate
              ? new Date(assignment.dueDate).toLocaleDateString()
              : "N/A"}
          </div>
        </div>

        <div>
          {assignment.submitted ? (
            <span className="flex items-center gap-1 text-green-600 font-medium">
              <CheckCircle size={18} />
              Submitted
            </span>
          ) : (
            <span className="text-red-500 font-medium">Pending</span>
          )}
        </div>
      </div>

      <div className="flex gap-3 mt-6">
        {assignment.fileUrl && (
          <a
            href={assignment.fileUrl}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 bg-gray-100 px-4 py-2 rounded-lg hover:bg-gray-200"
          >
            <FileText size={18} />
            View
          </a>
        )}

        {!assignment.submitted && (
          <button
            onClick={() => onSubmit(assignment)}
            className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700"
          >
            <Upload size={18} />
            Submit
          </button>
        )}
      </div>
    </div>
  );
}
