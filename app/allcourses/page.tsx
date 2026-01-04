"use client";

import Link from "next/link";
import {
  BookOpen,
  Clock,
  Layers,
  GraduationCap,
} from "lucide-react";

/* ===========================
   ALL COURSES (DEMO)
=========================== */
const courses = [
  {
    id: "jee-physics",
    title: "JEE Physics",
    description: "Complete Physics for JEE Main & Advanced",
    category: "Engineering",
    level: "Advanced",
    duration: "120 Hours",
  },
  {
    id: "jee-maths",
    title: "JEE Mathematics",
    description: "Algebra, Calculus & Coordinate Geometry",
    category: "Engineering",
    level: "Advanced",
    duration: "140 Hours",
  },
  {
    id: "jee-chemistry",
    title: "JEE Chemistry",
    description: "Physical, Organic & Inorganic Chemistry",
    category: "Engineering",
    level: "Advanced",
    duration: "110 Hours",
  },
  {
    id: "neet-biology",
    title: "NEET Biology",
    description: "Botany & Zoology with NCERT focus",
    category: "Medical",
    level: "Advanced",
    duration: "130 Hours",
  },
  {
    id: "foundation-maths",
    title: "Foundation Mathematics",
    description: "Strong basics for Class 9 & 10",
    category: "Foundation",
    level: "Beginner",
    duration: "80 Hours",
  },
  {
    id: "class10-maths",
    title: "Class 10 Mathematics",
    description: "CBSE syllabus with practice questions",
    category: "School",
    level: "Intermediate",
    duration: "60 Hours",
  },
];

/* ===========================
   PAGE
=========================== */
export default function AllCoursesPage() {
  return (
    <div className="p-4 md:p-6 bg-gray-100 min-h-screen">

      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold">All Courses</h1>
        <p className="text-gray-600">
          Premium courses available for ₹1 (Demo)
        </p>
      </div>

      {/* Courses Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

        {courses.map((course) => (
          <div
            key={course.id}
            className="
              bg-white rounded-xl shadow-md hover:shadow-xl transition
              p-5 flex flex-col h-full
            "
          >
            {/* TOP CONTENT */}
            <div>
              <h2 className="text-lg font-semibold">
                {course.title}
              </h2>

              <p className="text-sm text-gray-500 mt-1">
                {course.description}
              </p>

              {/* Meta */}
              <div className="grid grid-cols-2 gap-3 text-sm text-gray-600 mt-4">
                <div className="flex items-center gap-2">
                  <Layers size={16} />
                  {course.category}
                </div>

                <div className="flex items-center gap-2">
                  <GraduationCap size={16} />
                  {course.level}
                </div>

                <div className="flex items-center gap-2 col-span-2">
                  <Clock size={16} />
                  {course.duration}
                </div>
              </div>
            </div>

            {/* BUTTONS – ALWAYS AT BOTTOM */}
            <div className="mt-auto pt-6">
              <Link
                href="/courses"
                className="
                  w-full bg-[#00778B] text-white py-2 rounded-lg
                  text-center hover:bg-green-700 transition cursor-pointer block
                "
              >
                Save Course
              </Link>
            </div>
          </div>
        ))}

      </div>
    </div>
  );
}
