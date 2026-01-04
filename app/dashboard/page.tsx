"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  AreaChart,
  Area,
} from "recharts";

import {
  BookOpen,
  PlayCircle,
  Clock,
  Award,
  TrendingUp,
  Flame,
} from "lucide-react";

/* =========================
   DATA
========================= */

const statsData = [
  {
    title: "My Courses",
    value: 4,
    icon: BookOpen,
    gradient: "from-indigo-500 to-purple-500",
  },
  {
    title: "Lectures Watched",
    value: 128,
    icon: PlayCircle,
    gradient: "from-green-500 to-emerald-500",
  },
  {
    title: "Study Time (hrs)",
    value: 96,
    icon: Clock,
    gradient: "from-blue-500 to-cyan-500",
  },
  {
    title: "Avg Score",
    value: "72%",
    icon: Award,
    gradient: "from-yellow-500 to-orange-500",
  },
  {
    title: "Weekly Growth",
    value: "+12%",
    icon: TrendingUp,
    gradient: "from-pink-500 to-rose-500",
  },
  {
    title: "Learning Streak",
    value: "9 Days",
    icon: Flame,
    gradient: "from-red-500 to-orange-500",
  },
];

const weeklyProgress = [
  { day: "Mon", hours: 2 },
  { day: "Tue", hours: 3 },
  { day: "Wed", hours: 1.5 },
  { day: "Thu", hours: 2.5 },
  { day: "Fri", hours: 3 },
  { day: "Sat", hours: 4 },
  { day: "Sun", hours: 2 },
];

const subjectPerformance = [
  { subject: "Physics", score: 72 },
  { subject: "Chemistry", score: 65 },
  { subject: "Maths", score: 78 },
];

const courseStatus = [
  { name: "Completed", value: 2 },
  { name: "Ongoing", value: 1 },
  { name: "Pending", value: 1 },
];

const COLORS = ["#22c55e", "#3b82f6", "#f59e0b"];

/* =========================
   COMPONENT
========================= */

export default function StudentDashboard() {
  return (
    <div className="p-4 md:p-6 bg-gray-100 min-h-screen">

      {/* 🔹 Gradient Stats */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
        {statsData.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div
              key={index}
              className={`bg-gradient-to-r ${stat.gradient} text-white rounded-xl p-4 shadow-lg hover:scale-105 transition`}
            >
              <div className="flex justify-between items-center">
                <Icon className="w-7 h-7 opacity-90" />
                <span className="text-xl font-bold">
                  {stat.value}
                </span>
              </div>
              <p className="text-sm mt-2 opacity-90">
                {stat.title}
              </p>
            </div>
          );
        })}
      </div>

      {/* 🔹 Continue Learning */}
      <div className="bg-white rounded-xl shadow-lg p-5 mb-8 flex flex-col md:flex-row justify-between items-center">
        <div>
          <h3 className="font-semibold text-lg">
            Continue Learning
          </h3>
          <p className="text-gray-600 mt-1">
            Physics • Electrostatics • Lecture 12
          </p>
          <div className="w-full bg-gray-200 rounded-full h-2 mt-3">
            <div className="bg-[#00778B] h-2 rounded-full w-[70%]" />
          </div>
          <p className="text-xs text-gray-500 mt-1">
            18 minutes remaining
          </p>
        </div>
        <button className="mt-4 md:mt-0 bg-[#00778B] text-white px-6 py-2 rounded-lg">
          Resume
        </button>
      </div>

      {/* 🔹 Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">

        {/* 📈 Daily Study Time */}
        <div className="bg-white rounded-xl shadow-lg p-4 lg:col-span-2">
          <h3 className="font-semibold mb-4">
            Daily Study Time (Hours)
          </h3>
          <ResponsiveContainer width="100%" height={280}>
            <AreaChart data={weeklyProgress}>
              <defs>
                <linearGradient id="colorHours" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#6366f1" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <XAxis dataKey="day" />
              <YAxis />
              <CartesianGrid strokeDasharray="3 3" />
              <Tooltip />
              <Area
                type="monotone"
                dataKey="hours"
                stroke="#6366f1"
                fillOpacity={1}
                fill="url(#colorHours)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* 🥧 Course Completion */}
        <div className="bg-white rounded-xl shadow-lg p-4">
          <h3 className="font-semibold mb-4">
            Course Completion
          </h3>
          <ResponsiveContainer width="100%" height={280}>
            <PieChart>
              <Pie
                data={courseStatus}
                dataKey="value"
                outerRadius={90}
                label
              >
                {courseStatus.map((_, index) => (
                  <Cell key={index} fill={COLORS[index]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* 🔹 Subject Performance */}
      <div className="bg-white rounded-xl shadow-lg p-4 mb-8">
        <h3 className="font-semibold mb-4">
          Subject-wise Test Performance
        </h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={subjectPerformance}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="subject" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="score" fill="#22c55e" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* 🔹 Upcoming Classes */}
      <div className="bg-white rounded-xl shadow-lg p-4">
        <h3 className="font-semibold mb-4">
          Upcoming Live Classes
        </h3>
        <ul className="space-y-3">
          {[
            "Maths – Integration • Today 6:00 PM",
            "Chemistry – Organic • Tomorrow 4:00 PM",
            "Physics – Magnetism • Fri 5:00 PM",
          ].map((item, i) => (
            <li
              key={i}
              className="flex justify-between items-center p-3 bg-gray-50 rounded-lg hover:bg-indigo-50"
            >
              <span>{item}</span>
              <button className="text-indigo-600 font-medium">
                Join
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
