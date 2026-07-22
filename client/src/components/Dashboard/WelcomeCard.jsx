import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../../hooks/useAuth';
import SearchBar from './SearchBar';
import { Sparkles, Calendar, Clock, User, ShieldCheck } from 'lucide-react';

export const WelcomeCard = () => {
  const { user } = useAuth();
  const [currentDateTime, setCurrentDateTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentDateTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const formattedDate = currentDateTime.toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  const formattedTime = currentDateTime.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });

  const userName = user?.name || user?.full_name || 'Student';

  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="glass-card p-6 sm:p-8 rounded-3xl border border-slate-800 bg-gradient-to-r from-slate-950 via-brand-950/40 to-purple-950/40 relative overflow-hidden shadow-glow"
    >
      {/* Subtle Background Glow Elements */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-brand-500/10 rounded-full blur-3xl -z-10 pointer-events-none" />
      <div className="absolute bottom-0 left-1/3 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl -z-10 pointer-events-none" />

      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        
        {/* Left Welcome Info */}
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-brand-600 to-purple-600 flex items-center justify-center text-white font-bold text-lg shadow-lg border border-white/10">
              {userName.charAt(0).toUpperCase()}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                  Welcome back, <span className="text-gradient">{userName}</span>
                </h1>
                <Sparkles className="w-5 h-5 text-brand-400 animate-pulse" />
              </div>
              <p className="text-xs text-slate-400 flex items-center gap-1.5 mt-0.5">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                {user?.college || 'Student Portal'} • {user?.department || 'Computer Science'} ({user?.year_of_study ? `Year ${user.year_of_study}` : 'Undergrad'})
              </p>
            </div>
          </div>

          {/* Date and Live Time */}
          <div className="flex items-center gap-4 text-xs text-slate-400 pt-1 font-medium">
            <span className="flex items-center gap-1.5 bg-slate-900/80 px-3 py-1.5 rounded-lg border border-slate-800">
              <Calendar className="w-3.5 h-3.5 text-brand-400" />
              {formattedDate}
            </span>
            <span className="flex items-center gap-1.5 bg-slate-900/80 px-3 py-1.5 rounded-lg border border-slate-800 font-mono text-brand-300">
              <Clock className="w-3.5 h-3.5 text-purple-400" />
              {formattedTime}
            </span>
          </div>
        </div>

        {/* Right Search Bar & Avatar */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
          <SearchBar />
        </div>

      </div>
    </motion.div>
  );
};

export default WelcomeCard;
