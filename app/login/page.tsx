"use client";

import { useState } from "react";
import {
  Eye,
  EyeOff,
  GraduationCap,
  Mail,
  Lock,
} from "lucide-react";

import {
  signInWithEmailAndPassword,
  sendPasswordResetEmail,
} from "firebase/auth";

import { auth } from "@/lib/firebase";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // Password Hidden By Default
  const [showPassword, setShowPassword] = useState(false);

  const [loading, setLoading] = useState(false);

  // LOGIN
  const handleLogin = async () => {
    if (!email || !password) {
      alert("Please fill all fields");
      return;
    }

    try {
      setLoading(true);

      await signInWithEmailAndPassword(
        auth,
        email,
        password
      );

      alert("Login Successful");

      router.push("/dashboard");
    } catch (error) {
      alert("Invalid Email or Password");
    } finally {
      setLoading(false);
    }
  };

  // FORGOT PASSWORD
  const handleForgotPassword = async () => {
    try {
      await sendPasswordResetEmail(
        auth,
        "alitahir243715@gmail.com"
      );

      alert(
        "Password reset email sent to alitahir243715@gmail.com"
      );
    } catch (error) {
      alert("Failed to send reset email");
    }
  };

  return (
    <div className="min-h-screen bg-[#050816] flex items-center justify-center px-4 relative overflow-hidden">

      {/* Background */}
      <div className="absolute top-[-120px] left-[-120px] w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl"></div>

      <div className="absolute bottom-[-120px] right-[-120px] w-96 h-96 bg-purple-500/20 rounded-full blur-3xl"></div>

      {/* Card */}
      <div className="relative w-full max-w-md bg-white/10 backdrop-blur-2xl border border-white/10 rounded-[35px] p-8 shadow-2xl text-white">

        {/* Logo */}
        <div className="flex justify-center mb-6">
          <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center shadow-xl">
            <GraduationCap size={40} />
          </div>
        </div>

        {/* Title */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-extrabold">
            EduTrack
          </h1>

          <p className="text-white/60 mt-2">
            Smart Teacher Management Portal
          </p>
        </div>

        {/* Email */}
        <div className="mb-5">
          <label className="text-sm text-white/70 block mb-2">
            Email Address
          </label>

          <div className="relative">
            <Mail
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-cyan-300"
            />

            <input
              type="email"
              placeholder="teacher@gmail.com"
              value={email}
              onChange={(e) =>
                setEmail(e.target.value)
              }
              className="
                w-full
                bg-white/5
                border border-white/10
                rounded-2xl
                pl-12
                pr-4
                py-4
                outline-none
                text-white
                placeholder:text-white/30
                focus:border-cyan-400
              "
            />
          </div>
        </div>

        {/* Password */}
        <div className="mb-4">
          <label className="text-sm text-white/70 block mb-2">
            Password
          </label>

          <div className="relative">
            <Lock
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-cyan-300"
            />

            <input
              type={
                showPassword ? "text" : "password"
              }
              placeholder="••••••••"
              value={password}
              onChange={(e) =>
                setPassword(e.target.value)
              }
              className="
                w-full
                bg-white/5
                border border-white/10
                rounded-2xl
                pl-12
                pr-12
                py-4
                outline-none
                text-white
                placeholder:text-white/30
                focus:border-cyan-400
              "
            />

            {/* Eye Button */}
            <button
              type="button"
              onClick={() =>
                setShowPassword(!showPassword)
              }
              className="
                absolute
                right-4
                top-1/2
                -translate-y-1/2
                text-white/60
                hover:text-cyan-300
              "
            >
              {showPassword ? (
                <EyeOff size={20} />
              ) : (
                <Eye size={20} />
              )}
            </button>
          </div>
        </div>

        {/* Remember & Forgot */}
        <div className="flex items-center justify-between mb-6 text-sm">

          <label className="flex items-center gap-2 text-white/60">
            <input
              type="checkbox"
              className="accent-cyan-400"
            />
            Remember me
          </label>

          {/* Forgot Password */}
          <button
            onClick={handleForgotPassword}
            className="text-cyan-300 hover:text-cyan-200"
          >
            Forgot Password?
          </button>
        </div>

        {/* Login Button */}
        <button
          onClick={handleLogin}
          disabled={loading}
          className="
            w-full
            py-4
            rounded-2xl
            font-bold
            text-lg
            bg-gradient-to-r
            from-cyan-400
            to-blue-600
            shadow-xl
            active:scale-95
            transition-all
          "
        >
          {loading
            ? "Please Wait..."
            : "Login"}
        </button>

        {/* Footer */}
        <div className="text-center text-white/50 text-sm mt-6">
          Powered By Ali Tahir
        </div>
      </div>
    </div>
  );
}
