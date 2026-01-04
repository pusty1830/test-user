"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Home,
  BookOpen,
  Users,
  Settings,
  FileText,
  Award,
  ClipboardList,
  UserCheck,
  Calendar,
  MessageCircle,
  BarChart2,
  ChevronDown,
  ChevronUp,
  ShoppingBag,
  X,
  GraduationCap,
  Clock,
  CheckCircle,
  MessageSquare,
  Folder,
  User,
  CreditCard,
  HelpCircle,
  LogOut
} from "lucide-react";

interface SidebarProps {
  isOpen: boolean;
  setIsOpen: (val: boolean) => void;
}

interface MenuItem {
  id: string;
  label: string;
  icon: React.ReactNode;
  path: string;
  badge?: string;
  badgeColor?: string;
}

interface MenuGroup {
  id: string;
  label: string;
  icon: React.ReactNode;
  isOpen: boolean;
  subItems: MenuItem[];
}

export default function Sidebar({ isOpen, setIsOpen }: SidebarProps) {
  const pathname = usePathname();
  const sidebarRef = useRef<HTMLDivElement>(null);
  
  const [menuGroups, setMenuGroups] = useState<Record<string, boolean>>({
    courses: false,
    teachers: false,
    exam: false,
  });

  // Menu items configuration
  const mainMenuItems: MenuItem[] = [
    { id: "dashboard", label: "Dashboard", icon: <Home size={18} />, path: "/dashboard" },
  ];

  const menuGroupsConfig: MenuGroup[] = [
    {
      id: "courses",
      label: "Courses",
      icon: <BookOpen size={18} />,
      isOpen: menuGroups.courses,
      subItems: [
        { id: "all-courses", label: "All Courses", icon: <Folder size={14} />, path: "/allcourses" },
        { id: "my-courses", label: "My Courses", icon: <BookOpen size={14} />, path: "/courses" },
      ]
    },
    {
      id: "teachers",
      label: "Teachers",
      icon: <UserCheck size={18} />,
      isOpen: menuGroups.teachers,
      subItems: [
        { id: "all-teachers", label: "All Teachers", icon: <Users size={14} />, path: "/teachers" },
      ]
    },
    {
      id: "exam",
      label: "Exams",
      icon: <ClipboardList size={18} />,
      isOpen: menuGroups.exam,
      subItems: [
        { id: "scheduled", label: "Scheduled", icon: <Clock size={14} />, path: "/schedule" },
        // { id: "results", label: "Results", icon: <CheckCircle size={14} />, path: "/results" },
      ]
    },
  ];

  const quickAccessItems: MenuItem[] = [
    { id: "results", label: "Results", icon: <FileText size={18} />, path: "/result" },
    { id: "analytics", label: "Analytics", icon: <BarChart2 size={18} />, path: "/analytics" },
    { 
      id: "store", 
      label: "Store", 
      icon: <ShoppingBag size={18} />, 
      path: "/store", 
      badge: "New", 
      badgeColor: "bg-blue-500/20 text-blue-200" 
    },
  ];

  const communicationItems: MenuItem[] = [
    { 
      id: "ai", 
      label: "AI Assistant", 
      icon: <MessageCircle size={18} />, 
      path: "/ai" 
    },
    { id: "calendar", label: "Calendar", icon: <Calendar size={18} />, path: "/calendar" },
    { 
      id: "messages", 
      label: "Messages", 
      icon: <MessageSquare size={18} />, 
      path: "/messages", 
      badge: "3", 
      badgeColor: "bg-red-500/20 text-red-200" 
    },
  ];

  const profileItems: MenuItem[] = [
    { id: "profile", label: "Profile", icon: <Award size={18} />, path: "/profile" },
    { id: "settings", label: "Settings", icon: <Settings size={18} />, path: "/settings" },
    { id: "help", label: "Help & Support", icon: <HelpCircle size={18} />, path: "/help" },
    { id: "billing", label: "Billing", icon: <CreditCard size={18} />, path: "/billing" },
  ];

  const userProfile = {
    name: "Student User",
    email: "student@learnmama.com",
    initial: "S",
  };

  // Close sidebar when clicking outside on mobile
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        sidebarRef.current &&
        !sidebarRef.current.contains(event.target as Node) &&
        isOpen &&
        window.innerWidth < 768
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isOpen, setIsOpen]);

  // Close sidebar on route change (mobile)
  useEffect(() => {
    setIsOpen(false);
  }, [pathname, setIsOpen]);

  // Handle keyboard escape
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        setIsOpen(false);
      }
    };

    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [isOpen, setIsOpen]);

  const menuItemClass = (path: string) =>
    `flex items-center gap-3 p-3 rounded-lg transition-all duration-200 group ${
      pathname === path
        ? "bg-white/20 text-white shadow-md"
        : "text-blue-100 hover:bg-white/10 hover:text-white hover:shadow-sm"
    }`;

  const subMenuItemClass = (path: string) =>
    `flex items-center gap-2 p-2 pl-8 rounded-lg transition-all duration-200 group ${
      pathname === path
        ? "bg-white/15 text-white"
        : "text-blue-100 hover:bg-white/5 hover:text-white"
    }`;

  const toggleGroup = (groupId: string) => {
    setMenuGroups(prev => {
      const newState = { ...prev };
      // Close all other groups
      Object.keys(newState).forEach(key => {
        if (key !== groupId) {
          newState[key] = false;
        }
      });
      // Toggle the clicked group
      newState[groupId] = !prev[groupId];
      return newState;
    });
  };

  const renderMenuItems = (items: MenuItem[]) => (
    items.map(item => (
      <Link
        key={item.id}
        href={item.path}
        className={menuItemClass(item.path)}
      >
        <div className="p-1.5 rounded-md bg-white/10 group-hover:bg-white/20 transition-colors">
          {item.icon}
        </div>
        <span className="font-medium flex-1">{item.label}</span>
        {item.badge && (
          <span className={`text-xs px-2 py-0.5 rounded-full ${item.badgeColor}`}>
            {item.badge}
          </span>
        )}
      </Link>
    ))
  );

  const renderMenuGroups = (groups: MenuGroup[]) => (
    groups.map(group => (
      <div key={group.id} className="mt-2">
        <button
          onClick={() => toggleGroup(group.id)}
          className="flex items-center justify-between w-full p-3 rounded-lg hover:bg-white/10 transition-all duration-200 group"
        >
          <div className="flex items-center gap-3">
            <div className="p-1.5 rounded-md bg-white/10 group-hover:bg-white/20 transition-colors">
              {group.icon}
            </div>
            <span className="font-medium">{group.label}</span>
          </div>
          {menuGroups[group.id] ? (
            <ChevronUp size={16} className="text-white/60" />
          ) : (
            <ChevronDown size={16} className="text-white/60" />
          )}
        </button>
        {menuGroups[group.id] && (
          <div className="ml-2 mt-1 flex flex-col gap-1 animate-slideDown">
            {group.subItems.map(subItem => (
              <Link
                key={subItem.id}
                href={subItem.path}
                className={subMenuItemClass(subItem.path)}
              >
                {subItem.icon}
                <span>{subItem.label}</span>
              </Link>
            ))}
          </div>
        )}
      </div>
    ))
  );

  const renderMenuSection = (title: string, items: MenuItem[]) => (
    <div className="mt-4 pt-4 border-t border-white/10">
      <div className="px-3 mb-2">
        <span className="text-xs font-semibold text-blue-200/60 uppercase tracking-wider">
          {title}
        </span>
      </div>
      {renderMenuItems(items)}
    </div>
  );

  return (
    <>
      {/* Overlay for mobile */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 md:hidden animate-fadeIn"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div
        ref={sidebarRef}
        className={`
          fixed top-0 left-0 z-50 h-screen w-64 bg-gradient-to-b from-[#00778B] to-[#005f6b] text-white shadow-2xl
          transform transition-all duration-300 ease-in-out
          ${isOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"} 
          md:fixed md:h-screen md:flex md:flex-col border-r border-white/10
        `}
      >
        {/* Mobile Close Button */}
        <div className="md:hidden flex justify-end p-4 border-b border-white/10 bg-white/5">
          <button 
            onClick={() => setIsOpen(false)}
            className="p-1.5 rounded-lg hover:bg-white/10 transition-colors"
            aria-label="Close menu"
          >
            <X size={22} />
          </button>
        </div>

        {/* Logo */}
        <div className="flex items-center gap-3 p-4 border-b border-white/10 bg-gradient-to-r from-white/5 to-transparent">
          <div className="bg-gradient-to-br from-white to-blue-100 rounded-xl w-12 h-12 flex items-center justify-center shadow-lg">
            <GraduationCap size={24} className="text-[#00778B]" />
          </div>
          <div className="flex flex-col">
            <span className="text-xl font-bold text-white tracking-tight">LearnMama</span>
            <span className="text-xs text-blue-200/80 font-medium">Student Portal</span>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 flex flex-col gap-1 overflow-y-auto p-3 scrollbar-thin scrollbar-thumb-white/20 scrollbar-track-transparent">
          {/* Main Menu Items */}
          {renderMenuItems(mainMenuItems)}
          
          {/* Menu Groups */}
          {renderMenuGroups(menuGroupsConfig)}
          
          {/* Quick Access */}
          {renderMenuSection("Quick Access", quickAccessItems)}
          
          {/* Communication */}
          {renderMenuSection("Communication", communicationItems)}
          
          {/* Profile & Settings */}
          <div className="mt-auto pt-4 border-t border-white/10">
            {renderMenuItems(profileItems)}
          </div>
        </nav>

        {/* User Profile */}
        <div className="p-4 border-t border-white/10 bg-white/5">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-300 to-blue-500 flex items-center justify-center">
              <span className="text-xs font-bold">{userProfile.initial}</span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium truncate">{userProfile.name}</p>
              <p className="text-xs text-blue-200/60 truncate">{userProfile.email}</p>
            </div>
            <button 
              className="p-1.5 rounded-lg hover:bg-white/10 transition-colors"
              onClick={() => {/* Handle logout */}}
              aria-label="Logout"
            >
              <LogOut size={16} />
            </button>
          </div>
        </div>
      </div>
      
      <style jsx global>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        
        @keyframes slideDown {
          from { 
            opacity: 0;
            transform: translateY(-10px);
          }
          to { 
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-fadeIn {
          animation: fadeIn 0.2s ease-out;
        }
        
        .animate-slideDown {
          animation: slideDown 0.2s ease-out;
        }
        
        .scrollbar-thin::-webkit-scrollbar {
          width: 4px;
        }
        
        .scrollbar-thin::-webkit-scrollbar-track {
          background: transparent;
        }
        
        .scrollbar-thin::-webkit-scrollbar-thumb {
          background-color: rgba(255, 255, 255, 0.2);
          border-radius: 20px;
        }
      `}</style>
    </>
  );
}