import { PlayCircle } from "lucide-react";

export default function VideoPlayer({ lesson }) {
  if (!lesson) {
    return (
      <div className="bg-black rounded-2xl h-96 flex items-center justify-center text-white">
        Select a lesson
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
      {/* Video */}
      <div className="aspect-video bg-black">
        {lesson.videoUrl ? (
          <iframe
            src={lesson.videoUrl}
            title={lesson.title}
            className="w-full h-full"
            allowFullScreen
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center text-white">
            <PlayCircle size={70} />
            <p className="mt-4">Video not available</p>
          </div>
        )}
      </div>

      {/* Lesson Info */}
      <div className="p-6">
        <h2 className="text-2xl font-bold">{lesson.title}</h2>

        <p className="text-gray-500 mt-3 leading-relaxed">
          {lesson.description || "No lesson description available."}
        </p>

        <div className="flex gap-6 mt-5 text-sm text-gray-500">
          <span>⏱ Duration: {lesson.duration || "10 min"}</span>

          <span>🎥 Type: Video Lesson</span>
        </div>
      </div>
    </div>
  );
}
