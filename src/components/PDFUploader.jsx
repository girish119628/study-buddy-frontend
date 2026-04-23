import { useState } from "react";
import { uploadPDF } from "../services/api";

export default function PDFUploader({ onUploadSuccess }) {
  const [dragging, setDragging] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleFile = async (file) => {
    if (!file || !file.name.endsWith(".pdf")) {
      setError("Please upload a valid PDF file.");
      return;
    }
    setError("");
    setLoading(true);
    try {
      const result = await uploadPDF(file);
      onUploadSuccess(result.filename);
    } catch (err) {
      setError("Failed to upload PDF. Make sure the AI server is running.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center flex-1 p-8">
      <div className="mb-8 text-center">
        <h1 className="text-4xl font-bold text-white mb-2">AI Study Buddy</h1>
        <p className="text-slate-400 text-lg">Upload a PDF and start learning smarter</p>
      </div>

      {/* Drop Zone */}
      <div
        onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => { e.preventDefault(); setDragging(false); handleFile(e.dataTransfer.files[0]); }}
        className={`w-full max-w-lg border-2 border-dashed rounded-2xl p-12 text-center cursor-pointer transition-all
          ${dragging ? "border-blue-400 bg-blue-900/20" : "border-slate-600 hover:border-blue-500 hover:bg-slate-800"}`}
      >
        {loading ? (
          <div className="flex flex-col items-center gap-4">
            <div className="w-10 h-10 border-4 border-blue-400 border-t-transparent rounded-full animate-spin" />
            <p className="text-slate-300">Processing your PDF... this may take a moment</p>
          </div>
        ) : (
          <>
            <div className="text-5xl mb-4">📄</div>
            <p className="text-white text-lg font-medium mb-2">Drop your PDF here</p>
            <p className="text-slate-400 mb-6">or</p>
            <label className="cursor-pointer bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-medium transition-colors">
              Browse File
              <input type="file" accept=".pdf" className="hidden" onChange={(e) => handleFile(e.target.files[0])} />
            </label>
            <p className="text-slate-500 text-sm mt-4">Supports PDF up to 50MB</p>
          </>
        )}
      </div>

      {error && <p className="mt-4 text-red-400 text-sm">{error}</p>}

      {/* Features */}
      <div className="grid grid-cols-3 gap-4 mt-10 max-w-lg w-full">
        {[
          { icon: "💬", label: "Ask Questions" },
          { icon: "📝", label: "Generate Quiz" },
          { icon: "✨", label: "Simplify Concepts" },
        ].map((f) => (
          <div key={f.label} className="bg-slate-800 rounded-xl p-4 text-center">
            <div className="text-2xl mb-1">{f.icon}</div>
            <p className="text-slate-300 text-sm">{f.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
