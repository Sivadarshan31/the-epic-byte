import React from 'react';
import { Briefcase, GraduationCap, Sparkles, Award, BookOpen, Layers } from 'lucide-react';

export const CategoryTabs = ({ selectedCategory, onSelectCategory }) => {
  const tabs = [
    { label: 'All Opportunities', value: '', icon: Layers },
    { label: 'Jobs', value: 'Job', icon: Briefcase },
    { label: 'Internships', value: 'Internship', icon: GraduationCap },
    { label: 'Hackathons', value: 'Hackathon', icon: Sparkles },
    { label: 'Scholarships', value: 'Scholarship', icon: Award },
    { label: 'Research Funding', value: 'Research Funding', icon: BookOpen },
  ];

  return (
    <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
      {tabs.map((tab) => {
        const Icon = tab.icon;
        const isActive = selectedCategory === tab.value;
        return (
          <button
            key={tab.label}
            onClick={() => onSelectCategory(tab.value)}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap transition-all duration-200 ${
              isActive
                ? 'bg-gradient-to-r from-brand-600 to-purple-600 text-white shadow-glow'
                : 'glass-card text-slate-400 hover:text-white hover:bg-slate-800/80 border border-slate-800'
            }`}
          >
            <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-brand-400'}`} />
            {tab.label}
          </button>
        );
      })}
    </div>
  );
};

export default CategoryTabs;
