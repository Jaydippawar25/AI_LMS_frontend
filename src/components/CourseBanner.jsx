import { BookOpen, Star, Users, Clock, PlayCircle } from "lucide-react";
import { Link } from "react-router-dom";

export default function CourseBanner({ course }) {
  return (
    <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl p-8 text-white shadow-lg">
      <div className="flex justify-between items-center flex-wrap gap-6">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-3">
            <BookOpen size={32} />
            <h1 className="text-3xl font-bold">{course.title}</h1>
          </div>

          <p className="text-indigo-100 mb-5 text-lg">{course.description}</p>

          <div className="flex gap-6 flex-wrap text-sm">
            <div className="flex items-center gap-2">
              <Star size={18} />
              4.8 Rating
            </div>

            <div className="flex items-center gap-2">
              <Users size={18} />
              1200 Students
            </div>

            <div className="flex items-center gap-2">
              <Clock size={18} />
              25 Lessons
            </div>
          </div>
        </div>

        <div className="flex gap-3">
          <button className="bg-white text-indigo-600 px-6 py-3 rounded-xl font-semibold hover:bg-indigo-50">
            Continue Learning
          </button>

          <Link
            to="/ai-tutor"
            className="bg-indigo-800 px-6 py-3 rounded-xl hover:bg-indigo-900 flex items-center gap-2"
          >
            <PlayCircle size={18} />
            AI Tutor
          </Link>
        </div>
      </div>
    </div>
  );
}
