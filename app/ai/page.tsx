"use client";

import { useState, ChangeEvent } from "react";
import { Send, User, Image, FileText } from "lucide-react";

export default function AIPage() {
  const [question, setQuestion] = useState("");
  const [chatHistory, setChatHistory] = useState<
    { role: "user" | "ai"; message: string; file?: File }[]
  >([]);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  // Handle file selection
  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedFile(e.target.files[0]);
    }
  };

  // Send text or file to chat
  const handleSend = () => {
    if (!question.trim() && !selectedFile) return;

    // Add user message
    setChatHistory((prev) => [
      ...prev,
      { role: "user", message: question, file: selectedFile || undefined },
    ]);

    // Mock AI response
    const aiResponse = selectedFile
      ? `AI Answer: Received your file "${selectedFile.name}" and processed it.`
      : `AI Answer: This is a detailed answer to "${question}"`;

    setTimeout(() => {
      setChatHistory((prev) => [...prev, { role: "ai", message: aiResponse }]);
    }, 1000);

    // Reset input
    setQuestion("");
    setSelectedFile(null);
  };

  return (
    <div className="p-6 bg-gray-100 min-h-screen flex flex-col gap-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold">Ask AI</h1>
        <p className="text-gray-600">
          Ask questions or send files/images to get AI-generated answers
        </p>
      </div>

      {/* Chat Box */}
      <div className="flex-1 flex flex-col bg-white rounded-xl shadow p-4 gap-4 overflow-y-auto max-h-[65vh]">
        {chatHistory.length === 0 && (
          <p className="text-gray-400 text-center mt-10">
            Start by typing a question or attaching a file below...
          </p>
        )}

        {chatHistory.map((chat, idx) => (
          <div
            key={idx}
            className={`flex items-start gap-3 ${
              chat.role === "user" ? "justify-end" : "justify-start"
            }`}
          >
            {chat.role === "user" && <User size={24} className="text-green-600" />}
            <div
              className={`p-3 rounded-lg max-w-xs break-words ${
                chat.role === "user"
                  ? "bg-green-100 text-green-900"
                  : "bg-indigo-100 text-indigo-900"
              }`}
            >
              {chat.message}
              {chat.file && (
                <div className="mt-2 flex items-center gap-2">
                  {chat.file.type.startsWith("image/") ? (
                    <Image size={16} />
                  ) : (
                    <FileText size={16} />
                  )}
                  <span className="text-sm">{chat.file.name}</span>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Input & File Box */}
      <div className="flex flex-col sm:flex-row gap-2">
        <input
          type="text"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder="Type your question..."
          className="flex-1 px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          onKeyDown={(e) => e.key === "Enter" && handleSend()}
        />
        <label className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50">
          <input type="file" className="hidden" onChange={handleFileChange} />
          <span>{selectedFile ? selectedFile.name : "Attach File"}</span>
        </label>
        <button
          onClick={handleSend}
          className="bg-[#00778B] text-white px-4 py-2 rounded-lg hover:bg-indigo-700 flex items-center gap-2"
        >
          <Send size={18} /> Send
        </button>
      </div>
    </div>
  );
}
