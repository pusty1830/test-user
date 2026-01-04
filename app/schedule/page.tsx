"use client";

import Link from "next/link";
import { Calendar, Clock, BookOpen, PlayCircle } from "lucide-react";

/* ===== MOCK TEST DATA ===== */
const scheduleData = [
  {
    id: "s1",
    course: "JEE Physics",
    testName: "Electrostatics Test",
    date: "2025-12-25",
    time: "10:00 AM - 12:00 PM",
    status: "Upcoming",
  },
  {
    id: "s2",
    course: "JEE Mathematics",
    testName: "Calculus Mock Test",
    date: "2025-12-28",
    time: "2:00 PM - 4:00 PM",
    status: "Upcoming",
  },
  {
    id: "s3",
    course: "JEE Chemistry",
    testName: "Organic Chemistry Quiz",
    date: "2025-12-20",
    time: "11:00 AM - 12:00 PM",
    status: "Completed",
  },
];

export default function SchedulePage() {
  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      {/* Page Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold">Test Schedule</h1>
        <p className="text-gray-600">
          View all upcoming and completed tests for your courses
        </p>
      </div>

      {/* Schedule Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {scheduleData.map((test) => (
          <div
            key={test.id}
            className="bg-white rounded-xl shadow p-5 flex flex-col justify-between hover:shadow-lg transition"
          >
            {/* Test Header */}
            <div>
              <div className="flex items-center gap-2 mb-2">
                <BookOpen size={20} className="text-indigo-600" />
                <h2 className="text-lg font-semibold">{test.testName}</h2>
              </div>

              {/* Course */}
              <p className="text-sm text-gray-500 mb-2">
                Course: {test.course}
              </p>

              {/* Date & Time */}
              <div className="flex items-center gap-4 text-sm text-gray-600 mb-3">
                <div className="flex items-center gap-1">
                  <Calendar size={16} /> {test.date}
                </div>
                <div className="flex items-center gap-1">
                  <Clock size={16} /> {test.time}
                </div>
              </div>

              {/* Status */}
              <span
                className={`text-xs font-semibold py-1 px-2 rounded-lg ${
                  test.status === "Upcoming"
                    ? "bg-yellow-100 text-yellow-800"
                    : "bg-green-100 text-green-800"
                }`}
              >
                {test.status}
              </span>
            </div>

            {/* Action Button */}
            <div className="mt-4">
              {test.status === "Upcoming" ? (
                <Link href={`/exams/${test.id}`}>
                  <button className="w-full flex items-center justify-center gap-2 bg-[#00778B] text-white py-2 cursor-pointer rounded-lg hover:bg-indigo-700 transition">
                    <PlayCircle size={18} />
                    Take Test
                  </button>
                </Link>
              ) : (
                <button
                  disabled
                  className="w-full bg-gray-200 text-gray-500 py-2 rounded-lg cursor-not-allowed"
                >
                  Test Completed
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
