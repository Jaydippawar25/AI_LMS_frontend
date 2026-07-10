import { useEffect, useState } from "react";
import Layout from "../components/Layout";
import api from "../api/axios";
import { ClipboardList, Sparkles, Loader, BookOpen } from "lucide-react";
import { Link } from "react-router-dom";

export default function Quizzes() {
  const [quizzes, setQuizzes] = useState([]);
  const [topic, setTopic] = useState("");
  const [difficulty, setDifficulty] = useState("MEDIUM");
  const [aiQuiz, setAiQuiz] = useState("");
  const [generating, setGenerating] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get("/quizzes")
      .then((res) => {
        setQuizzes(res.data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const generateQuiz = async () => {
    if (!topic.trim()) return;
    setGenerating(true);
    setAiQuiz("");
    try {
      const res = await api.post("/ai/quiz-generator", { topic, difficulty });
      setAiQuiz(res.data.quiz);
    } catch {
      setAiQuiz("Failed to generate quiz. Please try again.");
    }
    setGenerating(false);
  };

  return (
    <Layout>
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800">Quizzes</h1>
        <p className="text-gray-500 mt-1">
          Take quizzes or generate AI-powered ones instantly
        </p>
      </div>

      {/* AI Quiz Generator */}
      <div className="bg-gradient-to-r from-purple-500 to-indigo-600 rounded-2xl p-6 mb-8 text-white">
        <h2 className="text-xl font-bold flex items-center gap-2 mb-2">
          <Sparkles size={22} /> AI Quiz Generator
        </h2>
        <p className="text-purple-100 text-sm mb-4">
          Enter any topic and get AI-generated MCQ questions instantly
        </p>

        <div className="flex gap-3 flex-wrap">
          <input
            placeholder="Enter topic (e.g. Java OOP, React Hooks)"
            className="flex-1 min-w-48 px-4 py-2.5 rounded-xl text-gray-800 focus:outline-none text-sm"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && generateQuiz()}
          />

          <select
            className="px-4 py-2.5 rounded-xl text-gray-800 focus:outline-none text-sm bg-white"
            value={difficulty}
            onChange={(e) => setDifficulty(e.target.value)}
          >
            <option value="EASY">Easy</option>
            <option value="MEDIUM">Medium</option>
            <option value="HARD">Hard</option>
          </select>

          <button
            onClick={generateQuiz}
            disabled={generating || !topic.trim()}
            className="bg-white text-indigo-600 font-semibold px-6 py-2.5 rounded-xl hover:bg-indigo-50 transition disabled:opacity-50 flex items-center gap-2"
          >
            {generating ? (
              <>
                <Loader size={16} className="animate-spin" /> Generating...
              </>
            ) : (
              <>
                <Sparkles size={16} /> Generate Quiz
              </>
            )}
          </button>
        </div>

        {/* AI Quiz Result */}
        {aiQuiz && (
          <div className="mt-5 bg-white/15 backdrop-blur rounded-xl p-5">
            <h3 className="font-bold mb-3 flex items-center gap-2">
              <ClipboardList size={18} /> Generated Quiz — {topic}
            </h3>
            <pre className="text-sm whitespace-pre-wrap leading-relaxed font-sans">
              {aiQuiz}
            </pre>
          </div>
        )}
      </div>

      {/* Quiz List */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold text-gray-800">Available Quizzes</h2>
        <span className="text-sm text-gray-400">{quizzes.length} quizzes</span>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="bg-white rounded-2xl p-6 shadow-sm animate-pulse"
            >
              <div className="w-10 h-10 bg-gray-200 rounded-xl mb-4" />
              <div className="h-5 bg-gray-200 rounded mb-2" />
              <div className="h-4 bg-gray-100 rounded w-1/2" />
            </div>
          ))}
        </div>
      ) : quizzes.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-2xl shadow-sm">
          <ClipboardList className="text-gray-300 mx-auto mb-4" size={48} />
          <p className="text-gray-400 text-lg">No quizzes available yet</p>
          <p className="text-gray-300 text-sm mt-1">
            Use the AI generator above to create one
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {quizzes.map((quiz, i) => {
            const colors = [
              "bg-indigo-50 text-indigo-600",
              "bg-purple-50 text-purple-600",
              "bg-pink-50 text-pink-600",
              "bg-green-50 text-green-600",
            ];
            const color = colors[i % colors.length];
            return (
              <Link
                to={`/quizzes/${quiz.id}`}
                key={quiz.id}
                className="block bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition border border-gray-100 hover:border-indigo-400"
              >
                <div
                  className={`w-11 h-11 ${color} rounded-xl flex items-center justify-center mb-4`}
                >
                  <ClipboardList size={20} />
                </div>
                <h3 className="font-bold text-gray-800 text-lg mb-1">
                  {quiz.title}
                </h3>
                <p className="text-sm text-gray-500 mb-4">
                  {quiz.questions?.length || 0} questions
                </p>
                <div className="flex items-center gap-2 pt-4 border-t border-gray-100">
                  <BookOpen size={14} className="text-gray-400" />
                  <p className="text-xs text-gray-400">
                    {quiz.course?.title || "No course"}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </Layout>
  );
}
