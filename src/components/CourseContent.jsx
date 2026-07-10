import { PlayCircle, CheckCircle2, Lock, Clock } from "lucide-react";
import { completeLesson } from "../services/courseService";

export default function CourseContent({
  modules = [],
  selectedLesson,
  onSelectLesson,
}) {
  // Ensure modules is always an array
  const safeModules = Array.isArray(modules) ? modules : [];
  const handleComplete = async (lesson) => {
    try {
      await completeLesson(lesson.id);

      lesson.completed = true;

      onSelectLesson({ ...lesson });
    } catch (err) {
      console.log(err);
    }
  };

  if (safeModules.length === 0) {
    return (
      <div className="bg-white rounded-2xl shadow-sm p-6">
        <h2 className="text-xl font-bold mb-4">Course Content</h2>

        <div className="text-center py-10 text-gray-500">
          No course content available.
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow-sm p-6">
      <h2 className="text-xl font-bold mb-6">Course Content</h2>

      <div className="space-y-6">
        {safeModules.map((module, moduleIndex) => (
          <div
            key={module.id || moduleIndex}
            className="border rounded-xl overflow-hidden"
          >
            {/* Module Header */}
            <div className="bg-gray-100 px-5 py-4">
              <div className="flex justify-between items-center">
                <h3 className="font-semibold text-gray-800">
                  Module {moduleIndex + 1}: {module.title}
                </h3>

                <span className="text-sm text-gray-500">
                  {module.lessons?.length || 0} Lessons
                </span>
              </div>
            </div>

            {/* Lessons */}
            <div>
              {(module.lessons || []).map((lesson, lessonIndex) => {
                const active = selectedLesson?.id === lesson.id;

                return (
                  <button
                    key={lesson.id || lessonIndex}
                    onClick={() => onSelectLesson(lesson)}
                    className={`w-full flex items-center justify-between px-5 py-4 border-t transition ${
                      active ? "bg-indigo-50" : "hover:bg-gray-50"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      {lesson.completed ? (
                        <CheckCircle2 className="text-green-500" size={20} />
                      ) : lesson.locked ? (
                        <Lock className="text-gray-400" size={20} />
                      ) : (
                        <PlayCircle className="text-indigo-600" size={20} />
                      )}

                      <div className="text-left">
                        <p className="font-medium text-gray-800">
                          {lesson.title}
                        </p>

                        <p className="text-xs text-gray-500">
                          {lesson.description || "No description"}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="flex items-center gap-1 text-gray-500 text-sm">
                        <Clock size={15} />
                        {lesson.duration}
                      </div>

                      {!lesson.completed && !lesson.locked && (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleComplete(lesson);
                          }}
                          className="bg-green-600 text-white px-3 py-1 rounded text-xs"
                        >
                          Complete
                        </button>
                      )}

                      {lesson.completed && (
                        <span className="text-green-600 font-semibold text-sm">
                          ✓ Completed
                        </span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
