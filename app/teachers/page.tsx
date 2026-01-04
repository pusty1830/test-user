"use client";

import { Mail, MessageCircle, User } from "lucide-react";

/* ===== MOCK TEACHERS DATA ===== */
const teachers = [
  {
    id: "t1",
    name: "Mr. Sharma",
    subject: "Physics",
    email: "sharma@edu.com",
    phone: "+91 9876543210",
  },
  {
    id: "t2",
    name: "Ms. Gupta",
    subject: "Mathematics",
    email: "gupta@edu.com",
    phone: "+91 9123456780",
  },
  {
    id: "t3",
    name: "Mr. Singh",
    subject: "Chemistry",
    email: "singh@edu.com",
    phone: "+91 9988776655",
  },
];

export default function TeachersPage() {
  return (
    <div className="p-6 bg-gray-100">
      {/* Page Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold">Teachers</h1>
        <p className="text-gray-600">
          Connect with your course instructors
        </p>
      </div>

      {/* Teachers Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {teachers.map((teacher) => (
          <div
            key={teacher.id}
            className="bg-white rounded-xl shadow p-5 flex flex-col justify-between hover:shadow-lg transition"
          >
            {/* Teacher Info */}
            <div className="flex items-center gap-3 mb-3">
              <User size={28} className="text-indigo-600" />
              <div>
                <h2 className="text-lg font-semibold">{teacher.name}</h2>
                <p className="text-sm text-gray-500">{teacher.subject}</p>
              </div>
            </div>

            {/* Contact Info */}
            <div className="text-sm text-gray-600 mb-3">
              <p>Email: {teacher.email}</p>
              <p>Phone: {teacher.phone}</p>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-2">
              <a
                href={`mailto:${teacher.email}`}
                className="flex-1 flex items-center justify-center gap-2 bg-[#00778B] text-white py-2 rounded-lg hover:bg-indigo-700"
              >
                <Mail size={16} /> Email
              </a>
              <button className="flex-1 flex items-center justify-center gap-2 border border-indigo-600 text-indigo-600 py-2 rounded-lg hover:bg-gray-50">
                <MessageCircle size={16} /> Message
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
