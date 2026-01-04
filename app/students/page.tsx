"use client";

import { useState } from "react";

const students = [
  {
    id: 1,
    name: "Rahul Sharma",
    email: "rahul@gmail.com",
    course: "Engineering UG",
    status: "Active",
    progress: "75%",
  },
  {
    id: 2,
    name: "Ananya Gupta",
    email: "ananya@gmail.com",
    course: "JEE Foundation",
    status: "Active",
    progress: "60%",
  },
  {
    id: 3,
    name: "Suresh Kumar",
    email: "suresh@gmail.com",
    course: "MBA",
    status: "Blocked",
    progress: "20%",
  },
  {
    id: 4,
    name: "Priya Singh",
    email: "priya@gmail.com",
    course: "MCA",
    status: "Completed",
    progress: "100%",
  },
];

export default function StudentsPage() {
  const [search, setSearch] = useState("");

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-800">Student Management</h1>
        <p className="text-sm text-gray-500">
          Manage all students, enrollments, progress, and status
        </p>
      </div>

      {/* Overview Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
        <Card title="Total Students" value="1200" color="bg-blue-500" />
        <Card title="Active Students" value="980" color="bg-green-500" />
        <Card title="Completed" value="150" color="bg-purple-500" />
        <Card title="Blocked" value="70" color="bg-red-500" />
      </div>

      {/* Filters */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 bg-white p-4 rounded-lg shadow">
        <input
          type="text"
          placeholder="Search student..."
          className="border rounded px-3 py-2 w-full md:w-64"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <div className="flex gap-3">
          <select className="border rounded px-3 py-2">
            <option>All Courses</option>
            <option>Engineering UG</option>
            <option>JEE</option>
            <option>MBA</option>
            <option>MCA</option>
          </select>

          <select className="border rounded px-3 py-2">
            <option>All Status</option>
            <option>Active</option>
            <option>Completed</option>
            <option>Blocked</option>
          </select>

          <button className="bg-[#00778B] text-white px-4 py-2 rounded hover:bg-blue-700">
            + Add Student
          </button>
        </div>
      </div>

      {/* Student Table */}
      <div className="bg-white rounded-lg shadow overflow-x-auto">
        <table className="w-full border-collapse">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-3 text-left">Name</th>
              <th className="p-3 text-left">Email</th>
              <th className="p-3 text-left">Course</th>
              <th className="p-3 text-center">Progress</th>
              <th className="p-3 text-center">Status</th>
              <th className="p-3 text-center">Actions</th>
            </tr>
          </thead>

          <tbody>
            {students
              .filter((s) =>
                s.name.toLowerCase().includes(search.toLowerCase())
              )
              .map((student) => (
                <tr key={student.id} className="border-t hover:bg-gray-50">
                  <td className="p-3 font-medium">{student.name}</td>
                  <td className="p-3 text-gray-600">{student.email}</td>
                  <td className="p-3">{student.course}</td>
                  <td className="p-3 text-center">{student.progress}</td>
                  <td className="p-3 text-center">
                    <StatusBadge status={student.status} />
                  </td>
                  <td className="p-3 text-center space-x-2">
                    <button className="text-blue-600 hover:underline">
                      View
                    </button>
                    <button className="text-yellow-600 hover:underline">
                      Edit
                    </button>
                    <button className="text-red-600 hover:underline">
                      Block
                    </button>
                  </td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* -------------------- Components -------------------- */

function Card({
  title,
  value,
  color,
}: {
  title: string;
  value: string;
  color: string;
}) {
  return (
    <div className={`${color} text-white p-4 rounded-lg shadow`}>
      <p className="text-sm">{title}</p>
      <h2 className="text-2xl font-bold">{value}</h2>
    </div>
  );
}

function StatusBadge({ status }: { status: string }) {
  const base = "px-3 py-1 rounded-full text-sm font-medium";

  if (status === "Active")
    return <span className={`${base} bg-green-100 text-green-700`}>Active</span>;

  if (status === "Completed")
    return (
      <span className={`${base} bg-purple-100 text-purple-700`}>
        Completed
      </span>
    );

  return <span className={`${base} bg-red-100 text-red-700`}>Blocked</span>;
}
