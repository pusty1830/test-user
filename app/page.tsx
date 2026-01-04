"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Mail, Lock, LogIn, Eye, EyeOff } from "lucide-react";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = () => {
    setError("");

    // STATIC AUTH
    if (email === "user@gmail.com" && password === "12345") {
      router.push("/dashboard");
    } else {
      setError("Invalid email or password");
    }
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

      {/* ===== RIGHT: LOGIN CARD ===== */}
      <div className="flex items-center justify-center p-6">
        <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8">

          {/* LOGO / TITLE */}
          <div className="text-center mb-6">
            <h2 className="text-2xl font-bold">Student Login</h2>
            <p className="text-gray-500 text-sm">
              Sign in to continue learning
            </p>
          </div>

          {/* ERROR */}
          {error && (
            <div className="mb-4 text-sm text-red-600 bg-red-50 p-2 rounded shadow-sm">
              {error}
            </div>
          )}

          {/* EMAIL */}
          <div className="mb-4">
            <label className="text-sm font-medium text-gray-700">
              Email / Username
            </label>

            <div className="relative mt-1">
              <Mail
                size={18}
                className="absolute left-3 top-3 text-gray-400"
              />
              <input
                type="text"
                placeholder="Enter email or username"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-10 pr-4 py-2 rounded-lg shadow-sm
                           focus:shadow-md focus:ring-2 focus:ring-indigo-500 outline-none"
              />
            </div>
          </div>

          {/* PASSWORD */}
          <div className="mb-6">
            <label className="text-sm font-medium text-gray-700">
              Password
            </label>

            <div className="relative mt-1">
              <Lock
                size={18}
                className="absolute left-3 top-3 text-gray-400"
              />

              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-10 pr-10 py-2 rounded-lg shadow-sm
                           focus:shadow-md focus:ring-2 focus:ring-indigo-500 outline-none"
              />

              {/* EYE TOGGLE */}
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-2.5 text-gray-400 hover:text-gray-600"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          {/* LOGIN BUTTON */}
          <button
            onClick={handleLogin}
            className="w-full bg-[#00778B] hover:bg-indigo-700 text-white py-2 rounded-lg
                       flex items-center justify-center gap-2 transition shadow-md"
          >
            <LogIn size={18} />
            Login
          </button>

          {/* DIVIDER */}
          <div className="flex items-center my-6">
            <div className="flex-1 h-px bg-gray-300" />
            <span className="px-3 text-xs text-gray-500">OR</span>
            <div className="flex-1 h-px bg-gray-300" />
          </div>

          {/* GOOGLE LOGIN */}
          <button
            className="w-full py-2 rounded-lg flex items-center justify-center gap-2
                       hover:bg-gray-50 transition shadow-sm"
          >
            <img
              src="https://www.svgrepo.com/show/475656/google-color.svg"
              alt="google"
              className="w-5 h-5"
            />
            Continue with Google
          </button>

          {/* FOOTER */}
          <p className="text-xs text-gray-500 text-center mt-6">
            By logging in, you agree to our{" "}
            <span className="text-indigo-600 cursor-pointer">
              Terms & Privacy Policy
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}
