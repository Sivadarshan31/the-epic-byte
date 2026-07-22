import React from 'react';
import { Sparkles, Briefcase, GraduationCap, Award, BookOpen, Search } from 'lucide-react';

export const SuggestedPrompts = ({ onSelectPrompt, disabled }) => {
  const prompts = [
    { text: 'Find AI internships in Bangalore', icon: GraduationCap, color: 'border-blue-500/30 hover:border-blue-400 text-blue-300' },
    { text: 'Show hackathons this month', icon: Sparkles, color: 'border-purple-500/30 hover:border-purple-400 text-purple-300' },
    { text: 'Recommend scholarships for CSE students', icon: Award, color: 'border-pink-500/30 hover:border-pink-400 text-pink-300' },
    { text: 'Find remote software jobs', icon: Briefcase, color: 'border-indigo-500/30 hover:border-indigo-400 text-indigo-300' },
    { text: 'Research funding opportunities', icon: BookOpen, color: 'border-emerald-500/30 hover:border-emerald-400 text-emerald-300' },
  ];

  return (
    <div className="space-y-2">
      <p className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
        <Sparkles className="w-3.5 h-3.5 text-brand-400" /> Suggested AI Agent Prompts
      </p>
      <div className="flex flex-wrap gap-2">
        {prompts.map((prompt) => {
          const Icon = prompt.icon;
          return (
            <button
              key={prompt.text}
              disabled={disabled}
              onClick={() => onSelectPrompt(prompt.text)}
              className={`glass-card px-3.5 py-2 rounded-xl border text-xs font-medium flex items-center gap-2 transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed ${prompt.color}`}
            >
              <Icon className="w-3.5 h-3.5 shrink-0" />
              <span>{prompt.text}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default SuggestedPrompts;
