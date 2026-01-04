"use client";

import { useState } from "react";
import { PlusCircle, CheckCircle, MessageSquare } from "lucide-react";

/* ===== MOCK DOUBTS DATA ===== */
const initialDoubts = [
  {
    id: "d1",
    question: "Can you explain Newton's 3rd Law with examples?",
    subject: "Physics",
    status: "Answered",
    answer: "Newton's 3rd Law states that...",
  },
  {
    id: "d2",
    question: "How to solve quadratic equations quickly?",
    subject: "Mathematics",
    status: "Pending",
    answer: "",
  },
  {
    id: "d3",
    question: "What are functional groups in Organic Chemistry?",
    subject: "Chemistry",
    status: "Answered",
    answer: "Functional groups are specific groups of atoms...",
  },
];

export default function DoubtsPage() {
  const [doubts, setDoubts] = useState(initialDoubts);

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      {/* Page Header */}
      <div className="mb-6 flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold">Doubts / Q&A</h1>
          <p className="text-gray-600">Ask questions and get answers from teachers</p>
        </div>
        <button className="flex items-center gap-2 bg-[#00778B] text-white px-4 py-2 rounded-lg hover:bg-indigo-700">
          <PlusCircle size={18} /> Ask Doubt
        </button>
      </div>

      {/* Doubts List */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {doubts.map((doubt) => (
          <div
            key={doubt.id}
            className="bg-white rounded-xl shadow p-5 flex flex-col justify-between hover:shadow-lg transition"
          >
            {/* Question */}
            <div className="mb-3">
              <div className="flex items-center justify-between mb-1">
                <h2 className="font-semibold">{doubt.question}</h2>
                <span
                  className={`text-sm font-medium ${
                    doubt.status === "Answered" ? "text-green-600" : "text-yellow-600"
                  }`}
                >
                  {doubt.status}
                </span>
              </div>
              <p className="text-sm text-gray-500">Subject: {doubt.subject}</p>
            </div>

            {/* Answer / Action */}
            {doubt.status === "Answered" ? (
              <div className="text-sm text-gray-700 flex items-center gap-2">
                <CheckCircle size={16} className="text-green-600" />
                {doubt.answer}
              </div>
            ) : (
              <button className="flex items-center gap-2 border border-yellow-600 text-yellow-600 py-2 px-3 rounded-lg hover:bg-yellow-50">
                <MessageSquare size={16} /> Awaiting Answer
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
