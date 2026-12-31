import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { toast } from 'react-hot-toast';
import { FaUser, FaEnvelope, FaLock, FaArrowLeft, FaIdCard, FaEye, FaEyeSlash } from 'react-icons/fa';
import { motion } from 'framer-motion';
import AuthFooter from '../components/layout/AuthFooter';
import EduVerseLogo3D from '../components/common/EduVerseLogo3D';

export default function Register() {
  const { register, loading } = useAuth();
  const { theme } = useTheme();
  const navigate = useNavigate();

  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [role, setRole] = useState('STUDENT');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!firstName || !lastName || !email || !password) {
      toast.error('Please fill in all fields');
      return;
    }

    const res = await register(firstName, lastName, email, password, role);
    if (res.success) {
      toast.success(`Account created as ${role}!`);
      navigate(`/dashboard/${role.toLowerCase()}`);
    } else {
      toast.error('Registration failed. Please try again.');
    }
  };

  return (
    <div className={`min-h-[100dvh] flex flex-col justify-between relative overflow-x-hidden ${theme === 'dark' ? 'bg-[#090d16]' : 'bg-slate-50'}`}>
      {/* Background decoration */}
      <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] bg-indigo-500/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[300px] h-[300px] bg-pink-500/10 rounded-full blur-[80px] pointer-events-none" />

      {/* Back button */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 pt-4 sm:pt-6">
        <Link
          to="/"
          className="inline-flex items-center gap-2 py-1.5 text-sm font-semibold text-slate-600 dark:text-slate-400 hover:text-indigo-500 dark:hover:text-indigo-400 transition"
        >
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
          <div className="p-5 sm:p-8 rounded-2xl sm:rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827]/85 backdrop-blur-md shadow-2xl flex flex-col gap-5 sm:gap-6">
            <div className="text-center flex flex-col items-center">
              <div className="mb-3 sm:mb-4">
                <EduVerseLogo3D size="lg" showText={false} />
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">Create Account</h2>
              <p className="text-slate-500 dark:text-slate-400 text-xs sm:text-sm mt-1">Join the EduVerse AI ERP platform</p>
            </div>

            {/* Institutional Workspace Onboarding Link */}
            <div className="p-3 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex flex-col sm:flex-row items-center justify-between gap-1.5 sm:gap-2 text-xs text-center sm:text-left">
              <span className="text-slate-600 dark:text-slate-300 font-medium">University / Campus Admin?</span>
              <Link to="/onboard" className="font-bold text-indigo-500 dark:text-indigo-400 hover:underline shrink-0 whitespace-nowrap">
                Onboard Workspace →
              </Link>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-3.5 sm:gap-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs sm:text-sm font-semibold text-slate-600 dark:text-slate-400">First Name</label>
                  <div className="relative">
                    <span className="absolute left-3.5 sm:left-4 top-1/2 -translate-y-1/2 text-slate-400"><FaUser size={13} /></span>
                    <input
                      type="text"
                      autoComplete="given-name"
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                      placeholder="Aditya"
                      className="w-full pl-10 sm:pl-11 pr-4 py-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50 focus:border-indigo-500 focus:outline-none transition font-semibold text-sm"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-xs sm:text-sm font-semibold text-slate-600 dark:text-slate-400">Last Name</label>
                  <div className="relative">
                    <span className="absolute left-3.5 sm:left-4 top-1/2 -translate-y-1/2 text-slate-400"><FaUser size={13} /></span>
                    <input
                      type="text"
                      autoComplete="family-name"
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                      placeholder="Raj"
                      className="w-full pl-10 sm:pl-11 pr-4 py-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50 focus:border-indigo-500 focus:outline-none transition font-semibold text-sm"
                    />
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs sm:text-sm font-semibold text-slate-600 dark:text-slate-400">Email Address</label>
                <div className="relative">
                  <span className="absolute left-3.5 sm:left-4 top-1/2 -translate-y-1/2 text-slate-400"><FaEnvelope size={14} /></span>
                  <input
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@institution.edu"
                    className="w-full pl-10 sm:pl-11 pr-4 py-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50 focus:border-indigo-500 focus:outline-none transition font-semibold text-sm"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs sm:text-sm font-semibold text-slate-600 dark:text-slate-400">Role</label>
                <div className="relative">
                  <span className="absolute left-3.5 sm:left-4 top-1/2 -translate-y-1/2 text-slate-400"><FaIdCard size={14} /></span>
                  <select
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                    className="w-full pl-10 sm:pl-11 pr-4 py-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50 focus:border-indigo-500 focus:outline-none transition font-semibold text-sm appearance-none"
                  >
                    <option value="STUDENT">Student</option>
                    <option value="TEACHER">Teacher</option>
                    <option value="PARENT">Parent</option>
                    <option value="ADMIN">Administrator</option>
                  </select>
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs sm:text-sm font-semibold text-slate-600 dark:text-slate-400">Password</label>
                <div className="relative">
                  <span className="absolute left-3.5 sm:left-4 top-1/2 -translate-y-1/2 text-slate-400"><FaLock size={14} /></span>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="new-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full pl-10 sm:pl-11 pr-12 py-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50 focus:border-indigo-500 focus:outline-none transition font-semibold text-sm"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 text-slate-400 hover:text-slate-200 transition focus:outline-none cursor-pointer"
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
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
                {loading ? 'Creating Account...' : 'Sign Up'}
              </button>
            </form>

            <p className="text-center text-xs text-slate-500 dark:text-slate-400">
              Already have an account? <Link to="/login" className="text-indigo-500 font-bold hover:underline">Sign In</Link>
            </p>
          </div>
        </motion.div>
      </div>

      <AuthFooter />
    </div>
  );
}
