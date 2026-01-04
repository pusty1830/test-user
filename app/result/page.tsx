"use client";

import React, { useState } from "react";
import { BarChart, Bar, XAxis, Tooltip, ResponsiveContainer,Cell } from "recharts";

const dummyResult = {
  name: "John Doe",
  roll: "123456789",
  totalMarks: 450,
  maxMarks: 500,
  percentage: 90,
  grade: "A+",
  remarks: "Excellent performance, keep it up!",
  subjects: [
    { name: "Math", marks: 95 },
    { name: "Science", marks: 90 },
    { name: "English", marks: 92 },
    { name: "History", marks: 88 },
    { name: "Geography", marks: 85 },
  ],
};

const COLORS = ["#3b82f6", "#10b981", "#f59e0b", "#ef4444", "#8b5cf6"];

export default function ResultPageEnhanced() {
  const [roll, setRoll] = useState("");
  const [showResult, setShowResult] = useState(false);

  const submitHandler = (e: React.FormEvent) => {
    e.preventDefault();
    // fetch API here if needed
    setShowResult(true);
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center p-4">
      {/* TITLE */}
      <h1 className="text-3xl font-bold text-indigo-700 mt-8 mb-6">
        Student Result Checker
      </h1>

      {/* INPUT FORM */}
      <form
        onSubmit={submitHandler}
        className="bg-white shadow-lg rounded-xl p-6 w-full max-w-md"
      >
        <label className="block text-sm font-semibold text-gray-700 mb-1">
          Enter Email
        </label>
        <input
          type="text"
          value={roll}
          onChange={(e) => setRoll(e.target.value)}
          placeholder="e.g., example@gmail.com"
          className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-indigo-500 mb-4"
        />
        <button
          type="submit"
          className="w-full bg-[#00778B] text-white font-semibold py-2 rounded hover:bg-indigo-700 transition"
        >
          Check Result
        </button>
      </form>

      {/* RESULT CARD */}
      {showResult && (
        <div className="mt-8 w-full max-w-lg bg-white rounded-2xl shadow-2xl border border-indigo-200 overflow-hidden">
          
          {/* HEADER WITH LOGO */}
          <div className="bg-gradient-to-r from-indigo-600 to-indigo-400 text-white text-center py-5 relative">
            <img
              src="/school-logo.png" 
              alt="School Logo"
              className="w-12 h-12 absolute left-4 top-1/2 -translate-y-1/2 rounded-full border-2 border-white"
            />
            <h2 className="text-xl font-bold">{dummyResult.name}</h2>
            <p className="text-sm">Roll Number: {dummyResult.roll}</p>
          </div>

          {/* CIRCULAR PERCENTAGE */}
          <div className="flex justify-center mt-6">
            <div className="relative w-24 h-24">
              <svg className="w-24 h-24">
                <circle
                  className="text-gray-200"
                  strokeWidth="6"
                  stroke="currentColor"
                  fill="transparent"
                  r="36"
                  cx="48"
                  cy="48"
                />
                <circle
                  className="text-indigo-600"
                  strokeWidth="6"
                  strokeDasharray={2 * Math.PI * 36}
                  strokeDashoffset={2 * Math.PI * 36 * (1 - dummyResult.percentage / 100)}
                  strokeLinecap="round"
                  stroke="currentColor"
                  fill="transparent"
                  r="36"
                  cx="48"
                  cy="48"
                  transform="rotate(-90 48 48)"
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center text-xl font-bold text-gray-800">
                {dummyResult.percentage}%
              </div>
            </div>
          </div>

          {/* SUMMARY INFO */}
          <div className="flex justify-around mt-6 text-center">
            <div>
              <p className="text-gray-600 text-sm">Total Marks</p>
              <p className="font-semibold text-lg">{dummyResult.totalMarks}/{dummyResult.maxMarks}</p>
            </div>
            <div>
              <p className="text-gray-600 text-sm">Grade</p>
              <p className="font-semibold text-lg text-green-600">{dummyResult.grade}</p>
            </div>
          </div>

          {/* MINI BAR CHART */}
          <div className="p-6">
            <h3 className="text-gray-700 font-semibold mb-2 text-center">Subject Marks</h3>
            <div className="w-full h-40">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={dummyResult.subjects} margin={{ top: 10, bottom: 0 }}>
                  <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                  <Tooltip />
                  <Bar dataKey="marks">
                    {dummyResult.subjects.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* SUBJECTS TABLE */}
          <div className="px-6 pb-6">
            <table className="w-full text-sm text-gray-700 border-t border-gray-200">
              <thead className="bg-gray-100">
                <tr>
                  <th className="py-2 text-left">Subject</th>
                  <th className="py-2 text-left">Marks</th>
                  <th className="py-2 text-left">Status</th>
                </tr>
              </thead>
              <tbody>
                {dummyResult.subjects.map((sub, idx) => (
                  <tr
                    key={idx}
                    className="border-b hover:bg-gray-50 transition"
                  >
                    <td className="py-2">{sub.name}</td>
                    <td className="py-2 font-semibold">{sub.marks}</td>
                    <td className={`py-2 font-medium ${sub.marks >= 60 ? "text-green-600" : "text-red-600"}`}>
                      {sub.marks >= 60 ? "Pass" : "Fail"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {/* REMARKS */}
            <p className="mt-4 text-gray-700 font-medium">
              Remarks: <span className="italic">{dummyResult.remarks}</span>
            </p>
          </div>

        </div>
      )}
    </div>
  );
}
