import axios from "axios";

const API = axios.create({
  baseURL: import.meta.env.VITE_BACKEND_URL || "http://localhost:5000",
});

// ── PDF ───────────────────────────────────────────────────────────────────────
export const uploadPDF = async (file) => {
  const formData = new FormData();
  formData.append("file", file);
  const res = await API.post("/api/upload-pdf", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return res.data;
};

export const listPDFs = async () => {
  const res = await API.get("/api/pdfs");
  return res.data;
};

export const deletePDF = async (filename) => {
  const res = await API.delete(`/api/pdf/${filename}`);
  return res.data;
};

// ── Q&A ───────────────────────────────────────────────────────────────────────
export const askQuestion = async (question, pdf_filename) => {
  const res = await API.post("/api/ask", { question, pdf_filename });
  return res.data;
};

// ── Quiz ──────────────────────────────────────────────────────────────────────
export const generateQuiz = async (pdf_filename, topic, num_questions, difficulty) => {
  const res = await API.post("/api/quiz", {
    pdf_filename,
    topic,
    num_questions,
    difficulty,
  });
  return res.data;
};

// ── Simplify ──────────────────────────────────────────────────────────────────
export const simplifyText = async (text) => {
  const res = await API.post("/api/simplify", { text });
  return res.data;
};
