import { useState } from "react";
import { X } from "lucide-react";

export default function UploadAssignmentModal({
  assignment,
  onClose,
  onUpload,
}) {
  const [file, setFile] = useState(null);

  return (
    <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">
      <div className="bg-white rounded-xl p-6 w-[450px]">
        <div className="flex justify-between items-center">
          <h2 className="text-xl font-bold">Submit Assignment</h2>

          <button onClick={onClose}>
            <X />
          </button>
        </div>

        <p className="mt-3 font-medium">{assignment.title}</p>

        <input
          type="file"
          className="mt-5"
          accept=".pdf,.doc,.docx"
          onChange={(e) => setFile(e.target.files[0])}
        />

        <button
          disabled={!file}
          onClick={() => onUpload(file)}
          className="mt-6 w-full bg-indigo-600 text-white py-3 rounded-lg hover:bg-indigo-700 disabled:opacity-50"
        >
          Upload Assignment
        </button>
      </div>
    </div>
  );
}
