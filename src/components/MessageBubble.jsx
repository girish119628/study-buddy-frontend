export default function MessageBubble({ message }) {
  const isUser = message.role === "user";

  return (
    <div className={`flex ${isUser ? "justify-end" : "justify-start"} mb-4`}>
      {!isUser && (
        <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-sm mr-2 flex-shrink-0">
          🤖
        </div>
      )}
      <div className={`max-w-[75%] rounded-2xl px-4 py-3 ${isUser ? "bg-blue-600 text-white" : "bg-slate-700 text-slate-100"}`}>
        <p className="text-sm leading-relaxed whitespace-pre-wrap">{message.content}</p>
        {message.pages && message.pages.length > 0 && (
          <p className="text-xs mt-2 opacity-60">
            📖 Pages: {message.pages.join(", ")}
          </p>
        )}
      </div>
      {isUser && (
        <div className="w-8 h-8 rounded-full bg-slate-600 flex items-center justify-center text-sm ml-2 flex-shrink-0">
          👤
        </div>
      )}
    </div>
  );
}
