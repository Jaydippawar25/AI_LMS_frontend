import { Brain } from "lucide-react";
import { Link } from "react-router-dom";

export default function AiTutorCard() {
  return (
    <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl p-6 text-white shadow-lg">
      <Brain size={45} />

      <h2 className="text-2xl font-bold mt-4">Need Help?</h2>

      <p className="mt-3 text-indigo-100">
        Ask our AI Tutor any question about this course.
      </p>

      <Link
        to="/ai-tutor"
        className="inline-block mt-5 bg-white text-indigo-600 px-5 py-3 rounded-xl font-semibold hover:bg-gray-100"
      >
        Open AI Tutor
      </Link>
    </div>
  );
}
