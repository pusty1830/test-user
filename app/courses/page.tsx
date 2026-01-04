"use client";

import Link from "next/link";
import { PlayCircle, BookOpen } from "lucide-react";

/* ===========================
   MOCK DATA (Replace with API)
=========================== */
const courses = [
  {
    id: "jee-physics",
    title: "JEE Physics",
    description: "Complete Physics for JEE Main & Advanced",
    progress: 62,
    totalChapters: 18,
    lastLecture: "Electrostatics – Lecture 12",
  },
  {
    id: "jee-maths",
    title: "JEE Mathematics",
    description: "Algebra, Calculus & Coordinate Geometry",
    progress: 45,
    totalChapters: 20,
    lastLecture: "Limits – Lecture 8",
  },
  {
    id: "jee-chemistry",
    title: "JEE Chemistry",
    description: "Physical, Organic & Inorganic Chemistry",
    progress: 78,
    totalChapters: 22,
    lastLecture: "Thermodynamics – Lecture 15",
  },
];

export default function MyCoursesPage() {
  return (
    <div className="p-4 md:p-6 bg-gray-100 min-h-screen">

      {/* 🔹 Page Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold">My Courses</h1>
        <p className="text-gray-600">
          Continue learning where you left off
        </p>
      </div>

      {/* 🔹 Courses Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

        {courses.map((course) => (
          <div
            key={course.id}
            className="bg-white rounded-xl shadow-lg p-5 flex flex-col justify-between hover:shadow-xl transition"
          >
            {/* Course Info */}
            <div>
              <h2 className="text-lg font-semibold">
                {course.title}
              </h2>
              <p className="text-sm text-gray-500 mt-1">
                {course.description}
              </p>

              {/* Progress */}
              <div className="mt-4">
                <div className="flex justify-between text-sm mb-1">
                  <span>Progress</span>
                  <span>{course.progress}%</span>
                </div>
                <div className="w-full bg-gray-200 h-2 rounded-full">
                  <div
                    className="bg-[#00778B] h-2 rounded-full"
                    style={{ width: `${course.progress}%` }}
                  />
                </div>
              </div>

              {/* Last Watched */}
              <p className="text-sm text-gray-600 mt-3">
                <span className="font-medium">Last Lecture:</span>{" "}
                {course.lastLecture}
              </p>

              <p className="text-xs text-gray-500 mt-1">
                Total Chapters: {course.totalChapters}
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="mt-5 flex gap-3">
              <Link
                href={`/courses/${course.id}`}
                className="flex-1 bg-[#00778B] text-white py-2 rounded-lg text-center flex items-center justify-center gap-2"
              >
                <PlayCircle size={18} />
                Continue
              </Link>

              <Link
                href={`/courses/${course.id}`}
                className="flex-1 border border-indigo-600 text-indigo-600 py-2 rounded-lg text-center flex items-center justify-center gap-2"
              >
                <BookOpen size={18} />
                View
              </Link>
            </div>
          </div>
        ))}

      </div>
    </div>
  );
}
