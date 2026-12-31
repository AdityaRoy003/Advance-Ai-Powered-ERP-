import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { toast } from 'react-hot-toast';
import { FaEnvelope, FaLock, FaRobot, FaArrowLeft, FaEye, FaEyeSlash, FaCopy, FaCheck } from 'react-icons/fa';
import { motion } from 'framer-motion';
import AuthFooter from '../components/layout/AuthFooter';
import EduVerseLogo3D from '../components/common/EduVerseLogo3D';

export default function Login() {
  const { login, loading } = useAuth();
  const { theme } = useTheme();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !password) {
      toast.error('Please fill in all fields');
      return;
    }

    const res = await login(email, password);
    if (res.success) {
      toast.success(`Welcome, ${res.user.firstName} ${res.user.lastName}!`);
      navigate(`/dashboard/${res.user.role.toLowerCase()}`);
    } else {
      toast.error(res.error || 'Invalid credentials. Please verify your email and password.');
    }
  };

  return (
    <div className={`min-h-[100dvh] flex flex-col justify-between relative overflow-x-hidden ${theme === 'dark' ? 'bg-[#090d16]' : 'bg-slate-50'}`}>
      {/* Background blobs */}
      <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] bg-indigo-500/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[300px] h-[300px] bg-pink-500/10 rounded-full blur-[80px] pointer-events-none" />

      {/* Top Navigation Bar */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 pt-4 sm:pt-6">
        <Link to="/" className="inline-flex items-center gap-2 py-1.5 text-sm font-semibold text-slate-600 dark:text-slate-400 hover:text-indigo-500 dark:hover:text-indigo-400 transition">
          <FaArrowLeft size={13} /> Back to home
        </Link>
      </div>

      <div className="my-auto w-full flex items-center justify-center px-4 sm:px-6 py-5 sm:py-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.35 }}
          className="w-full max-w-md"
        >
        {/* Login card */}
        <div className="p-5 sm:p-8 rounded-2xl sm:rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827]/85 backdrop-blur-md shadow-2xl flex flex-col gap-5 sm:gap-6">
          <div className="text-center flex flex-col items-center">
            <div className="mb-3 sm:mb-4">
              <EduVerseLogo3D size="lg" showText={false} />
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">Welcome Back</h2>
            <p className="text-slate-500 dark:text-slate-400 text-xs sm:text-sm mt-1">Sign in to your EduVerse ERP account</p>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            {/* Email */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs sm:text-sm font-semibold text-slate-600 dark:text-slate-400">Email Address</label>
              <div className="relative">
                <span className="absolute left-3.5 sm:left-4 top-1/2 -translate-y-1/2 text-slate-400"><FaEnvelope size={14} /></span>
                <input
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@eduverse.com"
                  className="w-full pl-10 sm:pl-11 pr-4 py-3 sm:py-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50 hover:border-indigo-500/40 focus:border-indigo-500 focus:outline-none transition font-semibold text-sm"
                />
              </div>
            </div>

            {/* Password */}
            <div className="flex flex-col gap-1.5">
              <div className="flex justify-between items-center">
                <label className="text-xs sm:text-sm font-semibold text-slate-600 dark:text-slate-400">Password</label>
                <Link to="/forgot-password" className="text-xs font-semibold text-indigo-500 hover:underline">Forgot password?</Link>
              </div>
              <div className="relative">
                <span className="absolute left-3.5 sm:left-4 top-1/2 -translate-y-1/2 text-slate-400"><FaLock size={14} /></span>
                <input
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full pl-10 sm:pl-11 pr-12 py-3 sm:py-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50 hover:border-indigo-500/40 focus:border-indigo-500 focus:outline-none transition font-semibold text-sm"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 text-slate-400 hover:text-slate-200 transition"
                >
                  {showPassword ? <FaEyeSlash /> : <FaEye />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white font-bold py-3.5 rounded-xl shadow-lg shadow-indigo-600/20 hover:shadow-indigo-600/35 transition disabled:opacity-50 mt-1 active:scale-[0.98]"
            >
              {loading ? 'Verifying session...' : 'Sign In'}
            </button>
          </form>

          <p className="text-center text-xs text-slate-500 dark:text-slate-400">
            Don't have an account? <Link to="/register" className="text-indigo-500 font-bold hover:underline">Create one</Link>
          </p>
        </div>
      </motion.div>
      </div>

      <AuthFooter />
    </div>
  );
}
