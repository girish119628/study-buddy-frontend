import { useState, useEffect } from "react";
import { listPDFs, deletePDF } from "../services/api";

export default function Sidebar({ activePDF, setActivePDF, activeTab, setActiveTab }) {
  const [pdfs, setPdfs] = useState([]);

  useEffect(() => {
    loadPDFs();
  }, [activePDF]);

  const loadPDFs = async () => {
    try {
      const res = await listPDFs();
      setPdfs(res.pdfs || []);
    } catch {}
  };

  const handleDelete = async (filename) => {
    await deletePDF(filename);
    if (activePDF === filename) setActivePDF(null);
    loadPDFs();
  };

  return (
    <div className="w-64 bg-slate-800 flex flex-col border-r border-slate-700">
      {/* Logo */}
      <div className="p-4 border-b border-slate-700">
        <h2 className="text-white font-bold text-lg">📚 Study Buddy</h2>
        <p className="text-slate-400 text-xs mt-1">AI-Powered PDF Learning</p>
      </div>

      {/* Tabs */}
      <div className="flex p-2 gap-2 border-b border-slate-700">
        {["chat", "quiz"].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`flex-1 py-1.5 rounded-lg text-sm font-medium capitalize transition-colors
              ${activeTab === tab ? "bg-blue-600 text-white" : "text-slate-400 hover:text-white"}`}
          >
            {tab === "chat" ? "💬 Chat" : "📝 Quiz"}
          </button>
        ))}
      </div>

      {/* PDF List */}
      <div className="flex-1 overflow-y-auto p-3">
        <p className="text-slate-500 text-xs uppercase font-semibold mb-2 px-1">Uploaded PDFs</p>
        {pdfs.length === 0 ? (
          <p className="text-slate-600 text-sm px-1">No PDFs yet</p>
        ) : (
          pdfs.map((pdf) => (
            <div
              key={pdf}
              onClick={() => setActivePDF(pdf)}
              className={`group flex items-center justify-between p-2 rounded-lg cursor-pointer mb-1 transition-colors
                ${activePDF === pdf ? "bg-blue-600/20 border border-blue-600/40" : "hover:bg-slate-700"}`}
            >
              <span className="text-sm text-slate-300 truncate flex-1">📄 {pdf}</span>
              <button
                onClick={(e) => { e.stopPropagation(); handleDelete(pdf); }}
                className="opacity-0 group-hover:opacity-100 text-red-400 hover:text-red-300 text-xs ml-1"
              >✕</button>
            </div>
          ))
        )}
      </div>

      {/* Upload New */}
      <div className="p-3 border-t border-slate-700">
        <button
          onClick={() => setActivePDF(null)}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-xl text-sm font-medium transition-colors"
        >
          + Upload New PDF
        </button>
      </div>
    </div>
  );
}
