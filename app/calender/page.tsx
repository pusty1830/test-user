"use client";

import { useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Calendar as CalendarIcon,
  Video,
  BookOpen,
} from "lucide-react";

/* =========================
   MOCK EVENTS
========================= */
const events = [
  {
    date: "2026-01-10",
    title: "Physics Live Class",
    type: "live",
    time: "6:00 PM",
  },
  {
    date: "2026-01-12",
    title: "Maths Test",
    type: "exam",
    time: "4:00 PM",
  },
  {
    date: "2026-01-15",
    title: "Chemistry Revision",
    type: "class",
    time: "5:00 PM",
  },
];

/* =========================
   HELPERS
========================= */
const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

function getDaysInMonth(year: number, month: number) {
  return new Date(year, month + 1, 0).getDate();
}

function getStartDay(year: number, month: number) {
  return new Date(year, month, 1).getDay();
}

/* =========================
   COMPONENT
========================= */
export default function CalendarPage() {
  const today = new Date();
  const [currentMonth, setCurrentMonth] = useState(today.getMonth());
  const [currentYear, setCurrentYear] = useState(today.getFullYear());

  const daysInMonth = getDaysInMonth(currentYear, currentMonth);
  const startDay = getStartDay(currentYear, currentMonth);

  const monthName = new Date(
    currentYear,
    currentMonth
  ).toLocaleString("default", { month: "long" });

  const changeMonth = (direction: "prev" | "next") => {
    if (direction === "prev") {
      if (currentMonth === 0) {
        setCurrentMonth(11);
        setCurrentYear(currentYear - 1);
      } else {
        setCurrentMonth(currentMonth - 1);
      }
    } else {
      if (currentMonth === 11) {
        setCurrentMonth(0);
        setCurrentYear(currentYear + 1);
      } else {
        setCurrentMonth(currentMonth + 1);
      }
    }
  };

  return (
    <div className="p-4 md:p-6 bg-gray-100 min-h-screen">

      {/* 🔹 Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold">My Calendar</h1>
        <p className="text-gray-600">
          Track your live classes, exams & study schedule
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* 📅 Calendar */}
        <div className="lg:col-span-2 bg-white rounded-xl shadow-lg p-6">

          {/* Month Header */}
          <div className="flex items-center justify-between mb-4">
            <button
              onClick={() => changeMonth("prev")}
              className="p-2 rounded-lg hover:bg-gray-100 cursor-pointer"
            >
              <ChevronLeft />
            </button>

            <h2 className="text-lg font-semibold flex items-center gap-2">
              <CalendarIcon size={18} />
              {monthName} {currentYear}
            </h2>

            <button
              onClick={() => changeMonth("next")}
              className="p-2 rounded-lg hover:bg-gray-100 cursor-pointer"
            >
              <ChevronRight />
            </button>
          </div>

          {/* Week Days */}
          <div className="grid grid-cols-7 text-center text-sm font-medium text-gray-500 mb-2">
            {days.map((day) => (
              <div key={day}>{day}</div>
            ))}
          </div>

          {/* Dates */}
          <div className="grid grid-cols-7 gap-2">
            {Array.from({ length: startDay }).map((_, i) => (
              <div key={`empty-${i}`} />
            ))}

            {Array.from({ length: daysInMonth }).map((_, i) => {
              const date = i + 1;
              const fullDate = `${currentYear}-${String(
                currentMonth + 1
              ).padStart(2, "0")}-${String(date).padStart(2, "0")}`;

              const hasEvent = events.some(
                (e) => e.date === fullDate
              );

              return (
                <div
                  key={date}
                  className={`h-16 rounded-lg flex items-center justify-center text-sm cursor-pointer
                    ${
                      hasEvent
                        ? "bg-[#00778B] text-white font-semibold"
                        : "bg-gray-50 hover:bg-indigo-50"
                    }`}
                >
                  {date}
                </div>
              );
            })}
          </div>
        </div>

        {/* 📌 Events */}
        <div className="bg-white rounded-xl shadow-lg p-6">

          <h2 className="font-semibold mb-4">Upcoming Events</h2>

          <div className="space-y-4">
            {events.map((event, i) => (
              <div
                key={i}
                className="flex items-start gap-3 p-3 rounded-lg bg-gray-50"
              >
                {event.type === "live" ? (
                  <Video className="text-red-500" size={18} />
                ) : (
                  <BookOpen className="text-indigo-600" size={18} />
                )}

                <div>
                  <p className="font-medium text-sm">
                    {event.title}
                  </p>
                  <p className="text-xs text-gray-500">
                    {event.date} • {event.time}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </div>
  );
}
