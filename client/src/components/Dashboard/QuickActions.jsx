import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Briefcase, GraduationCap, Sparkles, Bot, Bookmark, ArrowUpRight } from 'lucide-react';

export const QuickActions = () => {
  const navigate = useNavigate();

  const actions = [
    {
      label: 'Find Jobs',
      path: '/opportunities?category=Job',
      icon: Briefcase,
      gradient: 'from-blue-600 to-indigo-600',
    },
    {
      label: 'Find Internships',
      path: '/opportunities?category=Internship',
      icon: GraduationCap,
      gradient: 'from-indigo-600 to-purple-600',
    },
    {
      label: 'Find Hackathons',
      path: '/opportunities?category=Hackathon',
      icon: Sparkles,
      gradient: 'from-purple-600 to-pink-600',
    },
    {
      label: 'AI Career Assistant',
      path: '/ai-chat',
      icon: Bot,
      gradient: 'from-brand-600 to-purple-600 shadow-glow',
    },
    {
      label: 'Saved Opportunities',
      path: '/opportunities?saved=true',
      icon: Bookmark,
      gradient: 'from-amber-600 to-orange-600',
    },
  ];

  return (
    <div className="glass-card p-6 rounded-3xl border border-slate-800 space-y-4">
      <div>
        <h2 className="text-lg font-bold text-white tracking-tight">Quick Actions</h2>
        <p className="text-xs text-slate-400">One-click shortcuts to key platform features</p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
        {actions.map((act, idx) => {
          const Icon = act.icon;
          return (
            <motion.button
              key={act.label}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: idx * 0.04 }}
              whileHover={{ scale: 1.03, y: -2 }}
              onClick={() => navigate(act.path)}
              className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-brand-500/40 flex flex-col items-start justify-between h-28 text-left group transition-all"
            >
              <div className={`p-2.5 rounded-xl bg-gradient-to-tr ${act.gradient} text-white shadow-md`}>
                <Icon className="w-4 h-4" />
              </div>

              <div className="w-full flex items-center justify-between">
                <span className="text-xs font-bold text-white group-hover:text-brand-300 transition-colors">
                  {act.label}
                </span>
                <ArrowUpRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-brand-300 transition-colors" />
              </div>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
};

export default QuickActions;
