import { useEffect, useState } from "react";
import Layout from "../components/Layout";
import api from "../api/axios";
import { Link } from "react-router-dom";
import { BookOpen, Search, Tag, User } from "lucide-react";

export default function Courses() {
  const [courses, setCourses] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadCourses();
  }, []);

  const loadCourses = async () => {
    try {
      const res = await api.get("/courses");

      console.log("Courses API Response:", res.data);

      if (Array.isArray(res.data)) {
        setCourses(res.data);
      } else if (Array.isArray(res.data.data)) {
        setCourses(res.data.data);
      } else {
        console.error("Courses is not an array:", res.data);
        setCourses([]);
      }
    } catch (err) {
      console.error("Error loading courses:", err);
      setCourses([]);
    } finally {
      setLoading(false);
    }
  };

  const filtered = Array.isArray(courses)
    ? courses.filter(
        (c) =>
          (c.title || "").toLowerCase().includes(search.toLowerCase()) ||
          (c.category || "").toLowerCase().includes(search.toLowerCase()),
      )
    : [];

  const colors = [
    {
      light: "bg-indigo-50",
      text: "text-indigo-600",
      bar: "bg-indigo-500",
    },
    {
      light: "bg-purple-50",
      text: "text-purple-600",
      bar: "bg-purple-500",
    },
    {
      light: "bg-pink-50",
      text: "text-pink-600",
      bar: "bg-pink-500",
    },
    {
      light: "bg-green-50",
      text: "text-green-600",
      bar: "bg-green-500",
    },
    {
      light: "bg-yellow-50",
      text: "text-yellow-600",
      bar: "bg-yellow-500",
    },
    {
      light: "bg-blue-50",
      text: "text-blue-600",
      bar: "bg-blue-500",
    },
  ];

  return (
    <Layout>
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Courses</h1>
        <p className="text-gray-500">
          Browse and explore all available courses
        </p>
      </div>

      <div className="relative mb-6">
        <Search className="absolute left-4 top-3.5 text-gray-400" size={18} />

        <input
          className="w-full pl-11 pr-4 py-3 border rounded-xl"
          placeholder="Search courses..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {loading ? (
        <div className="text-center py-10">Loading...</div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-10">No courses found</div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((course, i) => {
            const color = colors[i % colors.length];

            return (
              <Link
                key={course.id}
                to={`/courses/${course.id}`}
                className="bg-white rounded-xl shadow border overflow-hidden hover:shadow-lg"
              >
                <div className={`${color.bar} h-2`} />

                <div className="p-6">
                  <div className="flex justify-between mb-4">
                    <div
                      className={`${color.light} w-11 h-11 rounded-xl flex items-center justify-center`}
                    >
                      <BookOpen className={color.text} />
                    </div>

                    <span
                      className={`${color.light} ${color.text} px-3 py-1 rounded-full text-xs`}
                    >
                      <Tag size={12} className="inline mr-1" />
                      {course.category || "General"}
                    </span>
                  </div>

                  <h3 className="font-bold text-lg">{course.title}</h3>

                  <p className="text-gray-500 mt-2">{course.description}</p>

                  <div className="flex items-center mt-5 gap-2">
                    <User size={14} />
                    <span className="text-sm text-gray-500">
                      {course.instructor?.name || "Unknown Instructor"}
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </Layout>
  );
}
