import { CheckCircle2 } from "lucide-react";

export default function ProgressCard({
  progress = 0,
  completed = 0,
  total = 0,
}) {
  return (
    <div className="bg-white rounded-2xl shadow-sm p-6">
      <div className="flex items-center gap-3 mb-5">
        <div className="w-11 h-11 rounded-xl bg-indigo-100 flex items-center justify-center">
          <CheckCircle2 className="text-indigo-600" size={22} />
        </div>

        <div>
          <h2 className="font-bold text-lg text-gray-800">Course Progress</h2>

          <p className="text-sm text-gray-500">Keep learning every day</p>
        </div>
      </div>

      {/* Progress Bar */}

      <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden">
        <div
          className="h-full bg-indigo-600 rounded-full transition-all duration-500"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="flex justify-between mt-4">
        <span className="text-gray-600">
          {completed} / {total} Lessons
        </span>

        <span className="font-bold text-indigo-600">{progress}%</span>
      </div>
    </div>
  );
}
