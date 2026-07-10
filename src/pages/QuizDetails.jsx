import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Layout from "../components/Layout";
import api from "../api/axios";

export default function QuizDetails() {
  const { id } = useParams();

  const [quiz, setQuiz] = useState(null);
  const [answers, setAnswers] = useState({});
  const [score, setScore] = useState(null);

  useEffect(() => {
    api
      .get(`/quizzes/${id}`)
      .then((res) => {
        setQuiz(res.data);
      })
      .catch((err) => {
        console.error(err);
      });
  }, [id]);

  const choose = (questionId, option) => {
    if (score !== null) return;

    setAnswers((prev) => ({
      ...prev,
      [questionId]: option,
    }));
  };

  const submitQuiz = () => {
    let marks = 0;

    quiz.questions.forEach((q) => {
      if (answers[q.id] === q.correctAnswer) {
        marks++;
      }
    });

    setScore(marks);
  };

  if (!quiz) {
    return (
      <Layout>
        <div className="text-center py-20 text-xl font-semibold">
          Loading quiz...
        </div>
      </Layout>
    );
  }

  const percentage =
    score !== null ? Math.round((score / quiz.questions.length) * 100) : 0;

  return (
    <Layout>
      <div className="max-w-5xl mx-auto">
        <h1 className="text-4xl font-bold mb-8">{quiz.title}</h1>

        {quiz.questions.map((q, index) => {
          const options = [
            { key: "A", value: q.optionA },
            { key: "B", value: q.optionB },
            { key: "C", value: q.optionC },
            { key: "D", value: q.optionD },
          ];

          return (
            <div key={q.id} className="bg-white rounded-xl shadow-md p-6 mb-6">
              <h2 className="text-xl font-semibold mb-5">
                Q{index + 1}. {q.questionText}
              </h2>

              {options.map((option) => {
                let bg = "";

                if (score !== null) {
                  if (option.key === q.correctAnswer) {
                    bg = "bg-green-100 border-green-500";
                  } else if (
                    answers[q.id] === option.key &&
                    option.key !== q.correctAnswer
                  ) {
                    bg = "bg-red-100 border-red-500";
                  }
                }

                return (
                  <label
                    key={option.key}
                    className={`block border rounded-lg p-3 mb-3 cursor-pointer transition ${bg}`}
                  >
                    <input
                      type="radio"
                      className="mr-3"
                      name={`question-${q.id}`}
                      value={option.key}
                      checked={answers[q.id] === option.key}
                      disabled={score !== null}
                      onChange={() => choose(q.id, option.key)}
                    />
                    <strong>{option.key}.</strong> {option.value}
                  </label>
                );
              })}
            </div>
          );
        })}

        {score === null ? (
          <button
            onClick={submitQuiz}
            className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-3 rounded-lg font-semibold"
          >
            Submit Quiz
          </button>
        ) : (
          <div className="mt-8 bg-green-100 border border-green-300 rounded-xl p-6">
            <h2 className="text-3xl font-bold text-green-700">
              Quiz Completed 🎉
            </h2>

            <p className="text-xl mt-4">
              Score: <strong>{score}</strong> / {quiz.questions.length}
            </p>

            <p className="text-lg mt-2">
              Percentage: <strong>{percentage}%</strong>
            </p>

            <p className="mt-4 text-lg">
              {percentage >= 60
                ? "✅ Congratulations! You passed."
                : "❌ Better luck next time."}
            </p>
          </div>
        )}
      </div>
    </Layout>
  );
}
