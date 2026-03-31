import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Mail, 
  Lock, 
  ArrowRight, 
  Terminal, 
  AlertCircle 
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { Helmet } from 'react-helmet-async';

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await login(email, password);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to login');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-dark-bg font-sans overflow-hidden">
      <Helmet>
        <title>Login | AI Mentor Chatbot</title>
      </Helmet>

      {/* Left Side: Branding/Intro */}
      <div className="hidden md:flex flex-[1.2] bg-slate-900 flex-col items-center justify-center p-12 text-center border-r border-slate-800">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="w-24 h-24 bg-primary-600 rounded-3xl flex items-center justify-center mb-12 shadow-2xl shadow-primary-600/20"
        >
          <Terminal size={48} className="text-white" />
        </motion.div>
        <h1 className="text-4xl lg:text-5xl font-extrabold text-slate-100 tracking-tight mb-6">
          Level up your <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-primary-600">Engineering Career</span>
        </h1>
        <p className="text-xl text-slate-400 max-w-lg mb-12">
          Your personal AI mentor for coding, roadmaps, and interview prep.
        </p>
        <div className="grid grid-cols-2 gap-4 w-full max-w-sm">
          <div className="p-4 bg-slate-800/50 rounded-2xl border border-slate-700/50">
            <h4 className="text-primary-400 font-bold text-2xl mb-1">10k+</h4>
            <p className="text-slate-500 text-sm">Active Developers</p>
          </div>
          <div className="p-4 bg-slate-800/50 rounded-2xl border border-slate-700/50">
            <h4 className="text-primary-400 font-bold text-2xl mb-1">GPT-4o</h4>
            <p className="text-slate-500 text-sm">Latest AI Model</p>
          </div>
        </div>
      </div>

      {/* Right Side: Auth Form */}
      <div className="flex-1 flex items-center justify-center p-6 sm:p-12">
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="w-full max-w-md"
        >
          <div className="mb-10">
            <h2 className="text-3xl font-bold text-slate-100 mb-2">Welcome Back</h2>
            <p className="text-slate-400">Continue your mentorship journey today.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {error && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-4 bg-red-500/10 border border-red-500/20 rounded-xl flex items-center gap-3 text-red-500 text-sm"
              >
                <AlertCircle size={18} />
                <span>{error}</span>
              </motion.div>
            )}

            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-400 ml-1">Email Address</label>
                <div className="relative">
                  <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500">
                    <Mail size={18} />
                  </div>
                  <input
                    type="email"
                    placeholder="name@company.com"
                    className="w-full bg-slate-800/40 border border-slate-700/50 rounded-xl py-3 pl-12 pr-4 outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500/20 transition-all text-slate-200"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between items-center ml-1">
                  <label className="text-sm font-medium text-slate-400">Password</label>
                  <Link to="/forgot-password" size="xs" className="text-xs font-semibold text-primary-500 hover:text-primary-400 transition-colors">
                    Forgot?
                  </Link>
                </div>
                <div className="relative">
                  <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500">
                    <Lock size={18} />
                  </div>
                  <input
                    type="password"
                    placeholder="••••••••"
                    className="w-full bg-slate-800/40 border border-slate-700/50 rounded-xl py-3 pl-12 pr-4 outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500/20 transition-all text-slate-200"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                </div>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-primary-600 hover:bg-primary-500 disabled:bg-primary-600/50 text-white font-bold py-4 rounded-xl transition-all shadow-xl shadow-primary-900/10 flex items-center justify-center gap-2 group"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
              ) : (
                <>
                  <span>Sign In</span>
                  <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </button>
          </form>

          <div className="mt-8 pt-8 border-t border-slate-800/60">
            <p className="text-center text-slate-400 text-sm">
              Don't have an account?{' '}
              <Link to="/signup" className="text-primary-500 font-bold hover:underline">
                Create One
              </Link>
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default LoginPage;
