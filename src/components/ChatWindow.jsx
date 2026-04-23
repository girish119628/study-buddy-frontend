import { useState, useRef, useEffect } from "react";
import { askQuestion, generateQuiz, simplifyText } from "../services/api";
import MessageBubble from "./MessageBubble";
import QuizCard from "./QuizCard";

export default function ChatWindow({ activePDF, activeTab }) {
  const [messages, setMessages] = useState([
    { role: "assistant", content: `PDF loaded: ${activePDF}\n\nAsk me anything from your document! I'll answer with page references. You can also simplify any complex text by pasting it below.` }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [quizData, setQuizData] = useState(null);
  const [quizLoading, setQuizLoading] = useState(false);
  const [quizTopic, setQuizTopic] = useState("");
  const [difficulty, setDifficulty] = useState("medium");
  const [numQuestions, setNumQuestions] = useState(5);
  const [simplifyMode, setSimplifyMode] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const sendMessage = async () => {
    if (!input.trim() || loading) return;
    const userMsg = input.trim();
    setInput("");
    setMessages((prev) => [...prev, { role: "user", content: userMsg }]);
    setLoading(true);

    try {
      let result;
      if (simplifyMode) {
        result = await simplifyText(userMsg);
        const reply = `✨ Simplified:\n${result.simplified}${result.analogy ? `\n\n💡 Analogy:\n${result.analogy}` : ""}`;
        setMessages((prev) => [...prev, { role: "assistant", content: reply }]);
      } else {
        result = await askQuestion(userMsg, activePDF);
        setMessages((prev) => [...prev, {
          role: "assistant",
          content: result.answer,
          pages: result.page_references
        }]);
      }
    } catch {
      setMessages((prev) => [...prev, { role: "assistant", content: "Something went wrong. Please try again." }]);
    } finally {
      setLoading(false);
    }
  };

  const handleQuiz = async () => {
    setQuizLoading(true);
    setQuizData(null);
    try {
      const result = await generateQuiz(activePDF, quizTopic, numQuestions, difficulty);
      setQuizData(result.questions);
    } catch {
      alert("Failed to generate quiz. Please try again.");
    } finally {
      setQuizLoading(false);
    }
  };

  if (activeTab === "quiz") {
    return (
      <div className="flex flex-col flex-1 overflow-hidden p-6">
        <h2 className="text-white text-xl font-bold mb-4">📝 Quiz Generator</h2>
        <p className="text-slate-400 text-sm mb-4">PDF: {activePDF}</p>

        {/* Quiz Controls */}
        <div className="grid grid-cols-3 gap-3 mb-4">
          <input
            value={quizTopic}
            onChange={(e) => setQuizTopic(e.target.value)}
            placeholder="Topic (optional)"
            className="bg-slate-700 text-white px-3 py-2 rounded-xl text-sm border border-slate-600 focus:outline-none focus:border-blue-500"
          />
          <select
            value={difficulty}
            onChange={(e) => setDifficulty(e.target.value)}
            className="bg-slate-700 text-white px-3 py-2 rounded-xl text-sm border border-slate-600 focus:outline-none"
          >
            <option value="easy">Easy</option>
            <option value="medium">Medium</option>
            <option value="hard">Hard</option>
          </select>
          <select
            value={numQuestions}
            onChange={(e) => setNumQuestions(Number(e.target.value))}
            className="bg-slate-700 text-white px-3 py-2 rounded-xl text-sm border border-slate-600 focus:outline-none"
          >
            {[3, 5, 10].map((n) => <option key={n} value={n}>{n} Questions</option>)}
          </select>
        </div>

        <button
          onClick={handleQuiz}
          disabled={quizLoading}
          className="bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white py-2.5 rounded-xl font-medium mb-6 transition-colors"
        >
          {quizLoading ? "Generating..." : "Generate Quiz"}
        </button>

        {/* Quiz Questions */}
        <div className="flex-1 overflow-y-auto">
          {quizData && quizData.map((q, i) => (
            <QuizCard key={i} question={q} index={i} total={quizData.length} />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col flex-1 overflow-hidden">
      {/* Header */}
      <div className="px-6 py-3 border-b border-slate-700 flex items-center justify-between">
        <div>
          <h2 className="text-white font-semibold">💬 Chat with PDF</h2>
          <p className="text-slate-400 text-xs">{activePDF}</p>
        </div>
        <button
          onClick={() => setSimplifyMode(!simplifyMode)}
          className={`text-sm px-3 py-1.5 rounded-lg transition-colors ${simplifyMode ? "bg-purple-600 text-white" : "bg-slate-700 text-slate-300 hover:bg-slate-600"}`}
        >
          {simplifyMode ? "✨ Simplify Mode ON" : "✨ Simplify Mode"}
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-6 py-4">
        {messages.map((msg, i) => <MessageBubble key={i} message={msg} />)}
        {loading && (
          <div className="flex items-center gap-2 text-slate-400 text-sm mb-4">
            <div className="w-5 h-5 border-2 border-blue-400 border-t-transparent rounded-full animate-spin" />
            Thinking...
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Input */}
      <div className="px-6 py-4 border-t border-slate-700">
        {simplifyMode && (
          <p className="text-purple-400 text-xs mb-2">✨ Paste any complex text to simplify it</p>
        )}
        <div className="flex gap-3">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && sendMessage()}
            placeholder={simplifyMode ? "Paste complex text here..." : "Ask a question about your PDF..."}
            className="flex-1 bg-slate-700 text-white px-4 py-3 rounded-xl border border-slate-600 focus:outline-none focus:border-blue-500 text-sm"
          />
          <button
            onClick={sendMessage}
            disabled={loading || !input.trim()}
            className="bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white px-5 py-3 rounded-xl font-medium transition-colors"
          >
            Send
          </button>
        </div>
      </div>
    </div>
  );
}
