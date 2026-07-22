import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Briefcase, GraduationCap, Sparkles, Award, BookOpen, ChevronRight } from 'lucide-react';

export const CategoryCards = () => {
  const navigate = useNavigate();

  const categories = [
    {
      name: 'Jobs',
      categoryParam: 'Job',
      description: 'Full-time & entry-level engineering roles',
      icon: Briefcase,
      gradient: 'from-blue-600 to-indigo-600',
    },
    {
      name: 'Internships',
      categoryParam: 'Internship',
      description: 'Summer & semester technical internships',
      icon: GraduationCap,
      gradient: 'from-indigo-600 to-purple-600',
    },
    {
      name: 'Hackathons',
      categoryParam: 'Hackathon',
      description: 'Global developer coding challenges & prizes',
      icon: Sparkles,
      gradient: 'from-purple-600 to-pink-600',
    },
    {
      name: 'Scholarships',
      categoryParam: 'Scholarship',
      description: 'Merit & need-based academic grants',
      icon: Award,
      gradient: 'from-pink-600 to-rose-600',
    },
    {
      name: 'Research Funding',
      categoryParam: 'Research Funding',
      description: 'Undergrad & lab research fellowships',
      icon: BookOpen,
      gradient: 'from-emerald-600 to-teal-600',
    },
  ];

  const handleCategoryClick = (categoryParam) => {
    navigate(`/opportunities?category=${encodeURIComponent(categoryParam)}`);
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-bold text-white tracking-tight">Browse by Category</h2>
        <span className="text-xs text-slate-400 font-medium">5 Active Sectors</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
        {categories.map((cat, idx) => {
          const Icon = cat.icon;
          return (
            <motion.div
              key={cat.name}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: idx * 0.05 }}
              whileHover={{ scale: 1.02, y: -2 }}
              onClick={() => handleCategoryClick(cat.categoryParam)}
              className="glass-card p-4 rounded-2xl border border-slate-800 hover:border-brand-500/40 cursor-pointer flex flex-col justify-between h-32 group transition-all"
            >
              <div className="flex items-center justify-between">
                <div className={`w-9 h-9 rounded-xl bg-gradient-to-tr ${cat.gradient} flex items-center justify-center text-white shadow-md`}>
                  <Icon className="w-4 h-4" />
                </div>
                <ChevronRight className="w-4 h-4 text-slate-500 group-hover:text-brand-300 group-hover:translate-x-1 transition-all" />
              </div>

              <div>
                <h3 className="text-sm font-bold text-white group-hover:text-brand-300 transition-colors">
                  {cat.name}
                </h3>
                <p className="text-[11px] text-slate-400 line-clamp-1 mt-0.5">{cat.description}</p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

export default CategoryCards;
