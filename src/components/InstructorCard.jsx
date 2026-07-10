import { User, Mail, GraduationCap } from "lucide-react";

export default function InstructorCard({ instructor }) {
  if (!instructor) {
    return (
      <div className="bg-white rounded-2xl shadow-sm p-6">
        <h2 className="text-xl font-bold mb-4">Instructor</h2>
        <p className="text-gray-500">Instructor information not available.</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow-sm p-6">
      <div className="flex items-center gap-4">
        <div className="w-16 h-16 rounded-full bg-indigo-100 flex items-center justify-center">
          <User size={30} className="text-indigo-600" />
        </div>

        <div>
          <h2 className="text-xl font-bold">{instructor.name}</h2>

          <p className="text-gray-500">
            {instructor.designation || "Course Instructor"}
          </p>
        </div>
      </div>

      <div className="mt-6 space-y-3 text-gray-600">
        <div className="flex items-center gap-2">
          <Mail size={18} />
          {instructor.email || "Not Available"}
        </div>

        <div className="flex items-center gap-2">
          <GraduationCap size={18} />
          {instructor.experience || "5+ Years Experience"}
        </div>
      </div>

      <p className="mt-5 text-gray-500">
        {instructor.bio ||
          "Experienced instructor passionate about teaching modern technologies."}
      </p>
    </div>
  );
}
