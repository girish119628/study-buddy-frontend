import { useState } from "react";

export default function QuizCard({ question, index, total }) {
  const [selected, setSelected] = useState(null);
  const [revealed, setRevealed] = useState(false);

  const isCorrect = selected === question.correct_answer;

  return (
    <div className="bg-slate-700 rounded-2xl p-5 mb-4">
      <div className="flex items-start justify-between mb-3">
        <span className="text-xs text-slate-400">Question {index + 1} of {total}</span>
        {question.page_number > 0 && (
          <span className="text-xs text-slate-500">📖 Page {question.page_number}</span>
        )}
      </div>

      <p className="text-white font-medium mb-4">{question.question}</p>

      <div className="grid grid-cols-1 gap-2">
        {Object.entries(question.options || {}).map(([key, value]) => {
          let style = "bg-slate-600 hover:bg-slate-500 text-slate-200";
          if (revealed) {
            if (key === question.correct_answer) style = "bg-green-600 text-white";
            else if (key === selected) style = "bg-red-600 text-white";
            else style = "bg-slate-600 text-slate-400 opacity-60";
          } else if (selected === key) {
            style = "bg-blue-600 text-white";
          }

          return (
            <button
              key={key}
              disabled={revealed}
              onClick={() => setSelected(key)}
              className={`text-left px-4 py-2.5 rounded-xl text-sm transition-colors ${style}`}
            >
              <span className="font-semibold mr-2">{key})</span>{value}
            </button>
          );
        })}
      </div>

      {selected && !revealed && (
        <button
          onClick={() => setRevealed(true)}
          className="mt-3 w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-xl text-sm font-medium"
        >
          Submit Answer
        </button>
      )}

      {revealed && (
        <div className={`mt-3 p-3 rounded-xl text-sm ${isCorrect ? "bg-green-900/40 text-green-300" : "bg-red-900/40 text-red-300"}`}>
          <p className="font-semibold mb-1">{isCorrect ? "✅ Correct!" : `❌ Incorrect — Answer is ${question.correct_answer}`}</p>
          {question.explanation && <p className="opacity-80">{question.explanation}</p>}
        </div>
      )}
    </div>
  );
}
