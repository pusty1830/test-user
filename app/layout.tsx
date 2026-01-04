"use client";

import { useState } from "react";
import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";
import "./globals.css";
import { usePathname } from "next/navigation";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const pathname = usePathname();

  // Pages without sidebar & header
  const noSidebarPages = ["/login", "/register","/"];
  const showLayout = !noSidebarPages.includes(pathname);

  return (
    <html lang="en">
      <body className="bg-gray-100">
        <div className="flex min-h-screen">
          {showLayout && (
            <Sidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />
          )}

          <div className={`flex-1 flex flex-col ${showLayout ? "md:ml-64" : ""}`}>
            {/* Header */}
            {showLayout && (
              <Header
                title="Dashboard"
                showMenu
                onMenuClick={() => setSidebarOpen(true)}
              />
            )}

            {/* Main Content */}
            <main className="flex-1 p-4 md:p-6 overflow-auto">
              {children}
            </main>
          </div>
        </div>
      </body>
    </html>
  );
}
