"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Mail, Lock, LogIn, User, Phone, GraduationCap } from "lucide-react";

export default function LoginPage() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");
  const [studentClass, setStudentClass] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = () => {
    setError("");

    if (!name || !email || !mobile || !studentClass || !password || !confirmPassword) {
      setError("All fields are required");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    // STATIC SIGNUP (demo)
    router.push("/dashboard");
  };

  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-2 bg-gray-100">

      {/* ===== LEFT: BRAND / INFO ===== */}
      <div className="hidden lg:flex flex-col justify-center px-12 bg-[#00778B] text-white">
        <h1 className="text-4xl font-bold mb-4">
          Welcome to LearnMama 🚀
        </h1>
        <p className="text-lg opacity-90 mb-6">
          Learn. Practice. Succeed.
        </p>

        <ul className="space-y-3 text-sm">
          <li>✔ Live & Recorded Classes</li>
          <li>✔ Real Exam Experience</li>
          <li>✔ AI Powered Learning</li>
          <li>✔ Doubts & Mentorship</li>
        </ul>
      </div>

      {/* ===== RIGHT: SIGNUP CARD ===== */}
      <div className="flex items-center justify-center p-6">
        <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8">

          {/* TITLE */}
          <div className="text-center mb-6">
            <h2 className="text-2xl font-bold">Student Registration</h2>
            <p className="text-gray-500 text-sm">
              Create your learning account
            </p>
          </div>

          {/* ERROR */}
          {error && (
            <div className="mb-4 text-sm text-red-600 bg-red-50 p-2 rounded shadow-sm">
              {error}
            </div>
          )}

          {/* FULL NAME */}
          <div className="mb-4">
            <label className="text-sm font-medium text-gray-700">
              Full Name
            </label>
            <div className="relative mt-1">
              <User size={18} className="absolute left-3 top-3 text-gray-400" />
              <input
                type="text"
                placeholder="Enter full name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full pl-10 pr-4 py-2 rounded-lg shadow-sm focus:shadow-md outline-none"
              />
            </div>
          </div>

          {/* EMAIL */}
          <div className="mb-4">
            <label className="text-sm font-medium text-gray-700">
              Email / Username
            </label>
            <div className="relative mt-1">
              <Mail size={18} className="absolute left-3 top-3 text-gray-400" />
              <input
                type="text"
                placeholder="Enter email or username"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-10 pr-4 py-2 rounded-lg shadow-sm focus:shadow-md outline-none"
              />
            </div>
          </div>

          {/* MOBILE */}
          <div className="mb-4">
            <label className="text-sm font-medium text-gray-700">
              Mobile Number
            </label>
            <div className="relative mt-1">
              <Phone size={18} className="absolute left-3 top-3 text-gray-400" />
              <input
                type="text"
                placeholder="Enter mobile number"
                value={mobile}
                onChange={(e) => setMobile(e.target.value)}
                className="w-full pl-10 pr-4 py-2 rounded-lg shadow-sm focus:shadow-md outline-none"
              />
            </div>
          </div>

          {/* CLASS */}
          <div className="mb-4">
            <label className="text-sm font-medium text-gray-700">
              Class / Grade
            </label>
            <div className="relative mt-1">
              <GraduationCap size={18} className="absolute left-3 top-3 text-gray-400" />
              <select
                value={studentClass}
                onChange={(e) => setStudentClass(e.target.value)}
                className="w-full pl-10 pr-4 py-2 rounded-lg shadow-sm focus:shadow-md outline-none bg-white"
              >
                <option value="">Select Class</option>
                <option value="6">Class 6</option>
                <option value="7">Class 7</option>
                <option value="8">Class 8</option>
                <option value="9">Class 9</option>
                <option value="10">Class 10</option>
                <option value="11">Class 11</option>
                <option value="12">Class 12</option>
              </select>
            </div>
          </div>

          {/* PASSWORD */}
          <div className="mb-4">
            <label className="text-sm font-medium text-gray-700">
              Password
            </label>
            <div className="relative mt-1">
              <Lock size={18} className="absolute left-3 top-3 text-gray-400" />
              <input
                type="password"
                placeholder="Create password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-10 pr-4 py-2 rounded-lg shadow-sm focus:shadow-md outline-none"
              />
            </div>
          </div>

          {/* CONFIRM PASSWORD */}
          <div className="mb-6">
            <label className="text-sm font-medium text-gray-700">
              Confirm Password
            </label>
            <div className="relative mt-1">
              <Lock size={18} className="absolute left-3 top-3 text-gray-400" />
              <input
                type="password"
                placeholder="Confirm password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full pl-10 pr-4 py-2 rounded-lg shadow-sm focus:shadow-md outline-none"
              />
            </div>
          </div>

          {/* SIGNUP BUTTON */}
          <button
            onClick={handleLogin}
            className="w-full bg-[#00778B] hover:bg-[#006b7c] text-white py-2 rounded-lg flex items-center justify-center gap-2 transition shadow-md"
          >
            <LogIn size={18} />
            Create Account
          </button>

          {/* FOOTER */}
          <p className="text-xs text-gray-500 text-center mt-6">
            By signing up, you agree to our{" "}
            <span className="text-indigo-600 cursor-pointer">
              Terms & Privacy Policy
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}
