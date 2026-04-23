import { useState } from "react";
import PDFUploader from "./components/PDFUploader";
import ChatWindow from "./components/ChatWindow";
import Sidebar from "./components/Sidebar";

export default function App() {
  const [activePDF, setActivePDF] = useState(null);
  const [activeTab, setActiveTab] = useState("chat"); // chat | quiz

  return (
    <div className="flex h-screen overflow-hidden bg-slate-900">
      {/* Sidebar */}
      <Sidebar
        activePDF={activePDF}
        setActivePDF={setActivePDF}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />

      {/* Main Content */}
      <div className="flex flex-col flex-1 overflow-hidden">
        {!activePDF ? (
          <PDFUploader onUploadSuccess={setActivePDF} />
        ) : (
          <ChatWindow activePDF={activePDF} activeTab={activeTab} />
        )}
      </div>
    </div>
  );
}
