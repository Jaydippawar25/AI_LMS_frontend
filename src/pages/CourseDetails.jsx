import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import {
  getCourseById,
  getCourseLessons,
  getCourseResources,
  getCompletedLessons,
} from "../services/courseService";

import Layout from "../components/Layout";
import CourseBanner from "../components/CourseBanner";
import CourseContent from "../components/CourseContent";
import VideoPlayer from "../components/VideoPlayer";
import InstructorCard from "../components/InstructorCard";
import Resources from "../components/Resources";
import ProgressCard from "../components/ProgressCard";
import AiTutorCard from "../components/AiTutorCard";

export default function CourseDetails() {
  const { id } = useParams();

  const [course, setCourse] = useState(null);
  const [modules, setModules] = useState([]);
  const [resources, setResources] = useState([]);
  const [selectedLesson, setSelectedLesson] = useState(null);
  const [completed, setCompleted] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadCourse();
  }, [id]);

  const loadCourse = async () => {
    try {
      const [courseRes, lessonRes, resourceRes, completedRes] =
        await Promise.all([
          getCourseById(id),
          getCourseLessons(id),
          getCourseResources(id),
          getCompletedLessons(),
        ]);

      setCourse(courseRes.data);

      // Handle lessons/modules
      let moduleData = lessonRes.data || [];

      // If backend returns lessons instead of modules
      if (
        Array.isArray(moduleData) &&
        moduleData.length > 0 &&
        !moduleData[0].lessons
      ) {
        moduleData = [
          {
            id: 1,
            title: "Course Lessons",
            lessons: moduleData,
          },
        ];
      }

      setModules(moduleData);

      if (
        moduleData.length > 0 &&
        moduleData[0].lessons &&
        moduleData[0].lessons.length > 0
      ) {
        setSelectedLesson(moduleData[0].lessons[0]);
      }

      setResources(resourceRes.data || []);
      setCompleted(completedRes.data || 0);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <Layout>
        <div className="flex justify-center items-center h-[70vh]">
          <div className="text-xl font-semibold">Loading course...</div>
        </div>
      </Layout>
    );
  }

  if (!course) {
    return (
      <Layout>
        <div className="text-center py-20">Course not found.</div>
      </Layout>
    );
  }

  // Total lessons
  const totalLessons = modules.reduce(
    (count, module) => count + (module.lessons?.length || 0),
    0,
  );

  // Progress %
  const progress =
    totalLessons === 0 ? 0 : Math.round((completed / totalLessons) * 100);

  return (
    <Layout>
      <div className="space-y-8">
        <CourseBanner course={course} />

        <div className="grid lg:grid-cols-3 gap-8">
          {/* LEFT */}
          <div className="lg:col-span-2 space-y-6">
            <VideoPlayer lesson={selectedLesson} />

            <CourseContent
              modules={modules}
              selectedLesson={selectedLesson}
              onSelectLesson={setSelectedLesson}
            />
          </div>

          {/* RIGHT */}
          <div className="space-y-6">
            <ProgressCard
              progress={progress}
              completed={completed}
              total={totalLessons}
            />

            <InstructorCard instructor={course.instructor} />

            <Resources resources={resources} />

            <AiTutorCard />
          </div>
        </div>
      </div>
    </Layout>
  );
}
