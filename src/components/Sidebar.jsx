import {
  BookOpen,
  Brain,
  ClipboardList,
  FileText,
  GraduationCap,
  LayoutDashboard,
  LogOut,
} from "lucide-react";

import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { UserCircle } from "lucide-react";

const navItems = [
  {
    path: "/dashboard",
    icon: LayoutDashboard,
    label: "Dashboard",
  },
  {
    path: "/courses",
    icon: BookOpen,
    label: "Courses",
  },
  {
    path: "/quizzes",
    icon: ClipboardList,
    label: "Quizzes",
  },
  {
    path: "/assignments",
    icon: FileText,
    label: "Assignments",
  },
  {
    path: "/ai-tutor",
    icon: Brain,
    label: "AI Tutor",
  },
  {
    path: "/profile",
    icon: UserCircle,
    label: "Profile",
  },
];

export default function Sidebar() {
  const { pathname } = useLocation();
  const { logout, user } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="w-64 bg-white h-screen shadow-lg fixed left-0 top-0 flex flex-col">
      {/* Logo */}
      <div className="p-6 border-b border-gray-100">
        <div className="flex items-center gap-2">
          <GraduationCap className="text-indigo-600" size={28} />
          <span className="text-xl font-bold text-indigo-600">AI-LMS</span>
        </div>

        {/* User */}
        <div className="mt-6 flex items-center gap-3">
          <div className="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center">
            <span className="text-indigo-600 font-semibold">
              {user?.name ? user.name.charAt(0).toUpperCase() : "U"}
            </span>
          </div>

          <div>
            <p className="text-sm font-semibold text-gray-800">
              {user?.name || "User"}
            </p>
            <p className="text-xs text-gray-500">{user?.role || "STUDENT"}</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-2">
        {navItems.map(({ path, icon: Icon, label }) => (
          <Link
            key={path}
            to={path}
            className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition
              ${
                pathname === path
                  ? "bg-indigo-50 text-indigo-600"
                  : "text-gray-600 hover:bg-gray-100 hover:text-indigo-600"
              }`}
          >
            <Icon size={20} />
            {label}
          </Link>
        ))}
      </nav>

      {/* Logout */}
      <div className="p-4 border-t border-gray-100">
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-red-500 hover:bg-red-50 transition"
        >
          <LogOut size={20} />
          Logout
        </button>
      </div>
    </div>
  );
}
