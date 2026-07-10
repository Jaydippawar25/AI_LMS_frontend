import { useState, useRef, useEffect } from "react";
import Layout from "../components/Layout";
import api from "../api/axios";
import { Send, Brain, User, Sparkles, Trash2 } from "lucide-react";

const suggestions = [
  "Explain Java inheritance with examples",
  "What is Spring Boot dependency injection?",
  "How does React useState hook work?",
  "Explain SQL joins with examples",
  "What is REST API?",
  "Explain OOP concepts in Java",
];

export default function AiTutor() {
  const [messages, setMessages] = useState([
    {
      role: "ai",
      text: "Hi! I'm your AI Tutor powered by Claude AI 🎓\n\nAsk me anything about your courses — Java, Spring Boot, React, databases, or any topic you're studying!",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const sendMessage = async (msg) => {
    const text = msg || input.trim();
    if (!text || loading) return;
    setInput("");
    setMessages((prev) => [...prev, { role: "user", text }]);
    setLoading(true);
    try {
      const res = await api.post("/ai/chat", { message: text });
      setMessages((prev) => [...prev, { role: "ai", text: res.data.response }]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "ai",
          text: "⚠️ Sorry, I encountered an error. Please check your connection and try again.",
        },
      ]);
    }
    setLoading(false);
  };

  const clearChat = () => {
    setMessages([
      {
        role: "ai",
        text: "Hi! I'm your AI Tutor powered by Claude AI 🎓\n\nAsk me anything about your courses!",
      },
    ]);
  };

  return (
    <Layout>
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-800 flex items-center gap-2">
            <Brain className="text-indigo-600" /> AI Tutor
          </h1>
          <p className="text-gray-500 mt-1">
            Get instant AI-powered answers to all your academic questions
          </p>
        </div>
        <button
          onClick={clearChat}
          className="flex items-center gap-2 text-sm text-gray-500 hover:text-red-500 transition px-3 py-2 rounded-lg hover:bg-red-50"
        >
          <Trash2 size={16} /> Clear Chat
        </button>
      </div>

      <div
        className="grid grid-cols-4 gap-6"
        style={{ height: "calc(100vh - 220px)" }}
      >
        {/* Suggestions Panel */}
        <div className="col-span-1 space-y-3 overflow-y-auto">
          <p className="text-sm font-semibold text-gray-600 flex items-center gap-1 sticky top-0 bg-gray-50 pb-2">
            <Sparkles size={14} className="text-indigo-500" /> Quick Questions
          </p>
          {suggestions.map((s, i) => (
            <button
              key={i}
              onClick={() => sendMessage(s)}
              disabled={loading}
              className="w-full text-left text-sm bg-white border border-gray-200 rounded-xl p-3 hover:border-indigo-400 hover:text-indigo-600 hover:bg-indigo-50 transition disabled:opacity-50 leading-snug"
            >
              {s}
            </button>
          ))}
        </div>

        {/* Chat Panel */}
        <div className="col-span-3 bg-white rounded-2xl shadow-sm flex flex-col overflow-hidden">
          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`flex gap-3 ${msg.role === "user" ? "justify-end" : "justify-start"}`}
              >
                {/* AI Avatar */}
                {msg.role === "ai" && (
                  <div className="w-8 h-8 bg-indigo-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <Brain className="text-indigo-600" size={16} />
                  </div>
                )}

                {/* Message Bubble */}
                <div
                  className={`max-w-2xl px-4 py-3 rounded-2xl text-sm leading-relaxed whitespace-pre-wrap
                  ${
                    msg.role === "user"
                      ? "bg-indigo-600 text-white rounded-br-none"
                      : "bg-gray-100 text-gray-800 rounded-bl-none"
                  }`}
                >
                  {msg.text}
                </div>

                {/* User Avatar */}
                {msg.role === "user" && (
                  <div className="w-8 h-8 bg-indigo-600 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <User className="text-white" size={16} />
                  </div>
                )}
              </div>
            ))}

            {/* Typing Indicator */}
            {loading && (
              <div className="flex gap-3 justify-start">
                <div className="w-8 h-8 bg-indigo-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <Brain className="text-indigo-600" size={16} />
                </div>
                <div className="bg-gray-100 px-4 py-3 rounded-2xl rounded-bl-none">
                  <div className="flex gap-1 items-center h-4">
                    <span
                      className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                      style={{ animationDelay: "0ms" }}
                    />
                    <span
                      className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                      style={{ animationDelay: "150ms" }}
                    />
                    <span
                      className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                      style={{ animationDelay: "300ms" }}
                    />
                  </div>
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          {/* Input Area */}
          <div className="p-4 border-t border-gray-100 bg-white">
            <div className="flex gap-3">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) =>
                  e.key === "Enter" && !e.shiftKey && sendMessage()
                }
                placeholder="Ask your question... (Press Enter to send)"
                disabled={loading}
                className="flex-1 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-400 text-sm disabled:opacity-50"
              />
              <button
                onClick={() => sendMessage()}
                disabled={loading || !input.trim()}
                className="bg-indigo-600 text-white px-5 py-3 rounded-xl hover:bg-indigo-700 transition disabled:opacity-50 flex items-center gap-2"
              >
                <Send size={18} />
              </button>
            </div>
            <p className="text-xs text-gray-400 mt-2 text-center">
              Powered by Claude AI — Press Enter to send
            </p>
          </div>
        </div>
      </div>
    </Layout>
  );
}
