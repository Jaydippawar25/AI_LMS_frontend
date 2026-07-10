import { FileText, Download } from "lucide-react";

export default function Resources({ resources = [] }) {
  return (
    <div className="bg-white rounded-2xl shadow-sm p-6">
      <h2 className="text-xl font-bold mb-5">Resources</h2>

      {resources.length === 0 ? (
        <p className="text-gray-500">No resources available.</p>
      ) : (
        <div className="space-y-3">
          {resources.map((resource) => (
            <a
              key={resource.id}
              href={resource.url}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-between border rounded-xl p-4 hover:bg-gray-50"
            >
              <div className="flex items-center gap-3">
                <FileText className="text-indigo-600" />
                <span>{resource.title}</span>
              </div>

              <Download className="text-gray-500" size={18} />
            </a>
          ))}
        </div>
      )}
    </div>
  );
}
