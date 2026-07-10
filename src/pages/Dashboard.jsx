import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Layout from "../components/Layout";
import api from "../api/axios";

import { BookOpen, ClipboardList, Sparkles, ArrowRight } from "lucide-react";

export default function Dashboard() {
  const [stats, setStats] = useState({
    courses: 0,
    quizzes: 0,
    assignments: 0,
  });

  const [continueLesson, setContinueLesson] = useState(null);

  useEffect(() => {
    loadDashboard();
  }, []);

  const loadDashboard = async () => {
    try {
      const [courses, quizzes, assignments] = await Promise.all([
        api.get("/courses"),
        api.get("/quizzes"),
        api.get("/assignments"),
      ]);

      setStats({
        courses: Array.isArray(courses.data) ? courses.data.length : 0,
        quizzes: Array.isArray(quizzes.data) ? quizzes.data.length : 0,
        assignments: Array.isArray(assignments.data)
          ? assignments.data.length
          : 0,
      });

      try {
        const res = await api.get("/progress/continue");
        setContinueLesson(res.data);
      } catch (err) {
        console.log(err);
      }
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <Layout>
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-bold">Dashboard</h1>

          <p className="text-gray-500">Welcome back!</p>
        </div>

        {/* Stats */}

        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-white rounded-2xl shadow-sm p-6">
            <BookOpen className="text-indigo-600 mb-3" />

            <h2 className="text-3xl font-bold">{stats.courses}</h2>

            <p className="text-gray-500">Courses</p>
          </div>

          <div className="bg-white rounded-2xl shadow-sm p-6">
            <ClipboardList className="text-purple-600 mb-3" />

            <h2 className="text-3xl font-bold">{stats.quizzes}</h2>

            <p className="text-gray-500">Quizzes</p>
          </div>

          <div className="bg-white rounded-2xl shadow-sm p-6">
            <Sparkles className="text-pink-600 mb-3" />

            <h2 className="text-3xl font-bold">{stats.assignments}</h2>

            <p className="text-gray-500">Assignments</p>
          </div>
        </div>

        {/* Continue Learning */}

        {continueLesson && (
          <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl p-8 text-white">
            <h2 className="text-2xl font-bold mb-3">Continue Learning</h2>

            <p className="text-indigo-100">{continueLesson.courseTitle}</p>

            <p className="mt-1 text-lg font-semibold">
              {continueLesson.lessonTitle}
            </p>

            <Link
              to={`/courses/${continueLesson.courseId}`}
              className="inline-flex items-center gap-2 mt-6 bg-white text-indigo-700 px-6 py-3 rounded-xl font-semibold hover:bg-gray-100"
            >
              Continue
              <ArrowRight size={18} />
            </Link>
          </div>
        )}
      </div>
    </Layout>
  );
}
