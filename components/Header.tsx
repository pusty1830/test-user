"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

interface HeaderProps {
  title: string;
  onMenuClick?: () => void;
  showMenu?: boolean;
}

export default function Header({
  title,
  onMenuClick,
  showMenu = false,
}: HeaderProps) {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const router = useRouter();

  const toggleDrawer = () => {
    setIsDrawerOpen((prev) => !prev);
  };

  const handleProfileClick = () => {
    router.push("/profile");
  };

  return (
    <>
      {/* ================= HEADER ================= */}
      <header className="sticky top-0 z-40 bg-white shadow-sm">
        <div className="flex justify-between items-center px-6 py-4">

          {/* Left */}
          <div className="flex items-center gap-4">
            {showMenu && (
              <button
                onClick={onMenuClick}
                className="md:hidden text-2xl font-bold text-blue-800 cursor-pointer"
              >
                ☰
              </button>
            )}

            <h1 className="text-xl md:text-2xl font-bold text-gray-800">
              {title}
            </h1>
          </div>

          {/* Right */}
          <div className="flex items-center gap-3">
            <button
              onClick={toggleDrawer}
              className="bg-gray-100 px-3 py-1 rounded hover:bg-gray-200 relative cursor-pointer"
            >
              🔔
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                3
              </span>
            </button>

            <button
              onClick={handleProfileClick}
              className="bg-[#00778B] text-white px-3 py-1 rounded cursor-pointer hover:bg-blue-700"
            >
              Profile
            </button>
          </div>
        </div>
      </header>

      {/* ================= NOTIFICATION DRAWER ================= */}
      <div
        className={`fixed top-0 right-0 h-full w-80 bg-white shadow-2xl transform transition-transform duration-300 ease-in-out z-50 ${
          isDrawerOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex flex-col h-full">

          {/* Drawer Header */}
          <div className="flex items-center justify-between p-4 border-b">
            <h2 className="text-lg font-semibold">Notifications</h2>
            <button
              onClick={toggleDrawer}
              className="text-gray-400 hover:text-gray-600 text-xl cursor-pointer"
            >
              ×
            </button>
          </div>

          {/* Notifications */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">

            {[
              {
                title: "New Course Available",
                desc: "Advanced React Development course is now available.",
                color: "blue",
                time: "2 hours ago",
              },
              {
                title: "Assignment Submitted",
                desc: "Your Data Structures assignment was submitted.",
                color: "green",
                time: "5 hours ago",
              },
              {
                title: "Upcoming Exam",
                desc: "Mathematics exam tomorrow at 10:00 AM.",
                color: "yellow",
                time: "1 day ago",
              },
              {
                title: "Grade Updated",
                desc: "Computer Networks grade updated to A+.",
                color: "purple",
                time: "2 days ago",
              },
              {
                title: "Deadline Reminder",
                desc: "Project submission due in 24 hours.",
                color: "red",
                time: "3 days ago",
              },
            ].map((item, i) => (
              <div
                key={i}
                className={`bg-${item.color}-50 border-l-4 border-${item.color}-500 p-4 rounded`}
              >
                <p className="text-sm font-medium">{item.title}</p>
                <p className="text-sm text-gray-600">{item.desc}</p>
                <p className="text-xs text-gray-500 mt-1">{item.time}</p>
              </div>
            ))}
          </div>

          {/* Drawer Footer */}
          <div className="p-4 border-t">
            <button className="w-full bg-[#00778B] text-white py-2 rounded hover:bg-blue-700 cursor-pointer">
              View All Notifications
            </button>
          </div>
        </div>
      </div>

      {/* ================= OVERLAY ================= */}
      {isDrawerOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40"
          onClick={toggleDrawer}
        />
      )}
    </>
  );
}
