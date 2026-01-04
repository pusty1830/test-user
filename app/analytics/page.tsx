"use client";

import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const analyticsData = {
  summary: [
    { title: "Total Courses", value: 12, color: "bg-blue-500" },
    { title: "Completed", value: 8, color: "bg-green-500" },
    { title: "Pending", value: 4, color: "bg-yellow-500" },
    { title: "Average Score", value: "87%", color: "bg-purple-500" },
  ],
  progress: [
    { name: "Math", progress: 90 },
    { name: "Science", progress: 75 },
    { name: "English", progress: 60 },
    { name: "History", progress: 85 },
  ],
  scores: [
    { subject: "Math", score: 95 },
    { subject: "Science", score: 80 },
    { subject: "English", score: 70 },
    { subject: "History", score: 90 },
  ],
  recentActivities: [
    { date: "2025-12-21", activity: "Completed Math Quiz" },
    { date: "2025-12-20", activity: "Uploaded Assignment for Science" },
    { date: "2025-12-19", activity: "Viewed Lecture: History" },
  ],
};

export default function StudentAnalytics() {
  return (
    <div className="p-4 sm:p-6 bg-gray-100 min-h-screen">
      <h1 className="text-2xl sm:text-3xl font-bold mb-6">
        Student Analytics
      </h1>

      {/* ===== SUMMARY CARDS ===== */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-8">
        {analyticsData.summary.map((item) => (
          <div
            key={item.title}
            className={`p-5 sm:p-6 rounded-xl shadow-lg text-white ${item.color}`}
          >
            <h2 className="text-sm sm:text-lg">{item.title}</h2>
            <p className="text-2xl sm:text-3xl font-bold mt-2">
              {item.value}
            </p>
          </div>
        ))}
      </div>

      {/* ===== PROGRESS & SCORES ===== */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* COURSE PROGRESS */}
        <div className="bg-white p-4 sm:p-6 rounded-xl shadow-lg">
          <h2 className="text-lg sm:text-xl font-semibold mb-4">
            Course Progress
          </h2>

          {analyticsData.progress.map((course) => (
            <div key={course.name} className="mb-4">
              <div className="flex justify-between mb-1 text-sm sm:text-base">
                <span>{course.name}</span>
                <span>{course.progress}%</span>
              </div>

              <div className="w-full bg-gray-200 rounded-full h-3 sm:h-4">
                <div
                  className="h-3 sm:h-4 rounded-full bg-blue-500 transition-all"
                  style={{ width: `${course.progress}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>

        {/* SCORES CHART */}
        <div className="bg-white p-4 sm:p-6 rounded-xl shadow-lg">
          <h2 className="text-lg sm:text-xl font-semibold mb-4">
            Scores
          </h2>

          <div className="w-full h-56 sm:h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={analyticsData.scores}>
                <XAxis dataKey="subject" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="score" fill="#3b82f6" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* ===== RECENT ACTIVITIES ===== */}
      <div className="bg-white p-4 sm:p-6 rounded-xl shadow-lg">
        <h2 className="text-lg sm:text-xl font-semibold mb-4">
          Recent Activities
        </h2>

        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200 text-sm sm:text-base">
            <thead>
              <tr className="bg-gray-50">
                <th className="px-4 sm:px-6 py-3 text-left font-medium text-gray-500">
                  Date
                </th>
                <th className="px-4 sm:px-6 py-3 text-left font-medium text-gray-500">
                  Activity
                </th>
              </tr>
            </thead>

            <tbody className="bg-white divide-y divide-gray-200">
              {analyticsData.recentActivities.map((row, index) => (
                <tr key={index}>
                  <td className="px-4 sm:px-6 py-3 whitespace-nowrap text-gray-700">
                    {row.date}
                  </td>
                  <td className="px-4 sm:px-6 py-3 text-gray-700">
                    {row.activity}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
