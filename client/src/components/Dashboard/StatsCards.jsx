import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, GraduationCap, Sparkles, Award, BookOpen, Bookmark } from 'lucide-react';

export const StatsCards = ({ stats = {} }) => {
  const cardsData = [
    {
      title: 'Total Jobs',
      count: stats.jobs || 3,
      newToday: '+2 today',
      icon: Briefcase,
      color: 'from-blue-500/20 to-brand-600/20 text-brand-400 border-brand-500/30',
      badgeColor: 'bg-brand-500/10 text-brand-300 border-brand-500/20',
    },
    {
      title: 'Total Internships',
      count: stats.internships || 3,
      newToday: '+1 today',
      icon: GraduationCap,
      color: 'from-indigo-500/20 to-purple-600/20 text-indigo-400 border-indigo-500/30',
      badgeColor: 'bg-indigo-500/10 text-indigo-300 border-indigo-500/20',
    },
    {
      title: 'Total Hackathons',
      count: stats.hackathons || 2,
      newToday: '+1 today',
      icon: Sparkles,
      color: 'from-purple-500/20 to-pink-600/20 text-purple-400 border-purple-500/30',
      badgeColor: 'bg-purple-500/10 text-purple-300 border-purple-500/20',
    },
    {
      title: 'Total Scholarships',
      count: stats.scholarships || 2,
      newToday: '+1 today',
      icon: Award,
      color: 'from-pink-500/20 to-rose-600/20 text-pink-400 border-pink-500/30',
      badgeColor: 'bg-pink-500/10 text-pink-300 border-pink-500/20',
    },
    {
      title: 'Research Funding',
      count: stats.research || 2,
      newToday: '+1 today',
      icon: BookOpen,
      color: 'from-emerald-500/20 to-teal-600/20 text-emerald-400 border-emerald-500/30',
      badgeColor: 'bg-emerald-500/10 text-emerald-300 border-emerald-500/20',
    },
    {
      title: 'Saved Items',
      count: stats.saved || 0,
      newToday: 'Active',
      icon: Bookmark,
      color: 'from-amber-500/20 to-orange-600/20 text-amber-400 border-amber-500/30',
      badgeColor: 'bg-amber-500/10 text-amber-300 border-amber-500/20',
    },
  ];

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
      {cardsData.map((card, idx) => {
        const Icon = card.icon;
        return (
          <motion.div
            key={card.title}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: idx * 0.05 }}
            whileHover={{ scale: 1.03, y: -2 }}
            className={`glass-card p-4 rounded-2xl border flex flex-col justify-between space-y-3 cursor-pointer transition-all duration-200 ${card.color}`}
          >
            <div className="flex items-center justify-between">
              <div className="p-2 rounded-xl bg-slate-900/80 border border-white/5">
                <Icon className="w-4 h-4" />
              </div>
              <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${card.badgeColor}`}>
                {card.newToday}
              </span>
            </div>

            <div>
              <p className="text-xl sm:text-2xl font-extrabold text-white">{card.count}</p>
              <p className="text-xs text-slate-400 font-medium truncate mt-0.5">{card.title}</p>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
};

export default StatsCards;
