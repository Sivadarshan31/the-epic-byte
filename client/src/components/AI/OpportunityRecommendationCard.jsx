import React, { useState } from 'react';
import { MapPin, Calendar, ExternalLink, Bookmark, Sparkles } from 'lucide-react';

export const OpportunityRecommendationCard = ({ item }) => {
  const [isBookmarked, setIsBookmarked] = useState(false);

  const {
    title,
    organization,
    category,
    location,
    salary_or_prize,
    deadline,
    application_url
  } = item;

  return (
    <div className="glass-card p-4 rounded-2xl border border-slate-800/90 hover:border-brand-500/40 transition-all space-y-3 shadow-lg group">
      
      {/* Category Badge & Compensation */}
      <div className="flex items-center justify-between">
        <span className="px-2.5 py-0.5 rounded-full bg-brand-500/10 text-brand-300 border border-brand-500/20 text-[10px] font-semibold">
          {category}
        </span>
        <span className="text-xs font-semibold text-emerald-400">
          {salary_or_prize}
        </span>
      </div>

      {/* Title & Organization */}
      <div>
        <h4 className="text-sm font-bold text-white group-hover:text-brand-300 transition-colors line-clamp-1">
          {title}
        </h4>
        <p className="text-xs font-medium text-slate-400">{organization}</p>
      </div>

      {/* Location & Deadline */}
      <div className="flex items-center justify-between text-[11px] text-slate-400 pt-2 border-t border-slate-800/80">
        <span className="flex items-center gap-1">
          <MapPin className="w-3 h-3 text-brand-400" /> {location}
        </span>
        {deadline && (
          <span className="flex items-center gap-1 font-mono">
            <Calendar className="w-3 h-3 text-purple-400" /> {deadline.split(' ')[0]}
          </span>
        )}
      </div>

      {/* Actions: Save & Apply */}
      <div className="flex items-center gap-2 pt-1">
        <button
          onClick={() => setIsBookmarked(!isBookmarked)}
          className={`p-2 rounded-xl border transition-all text-xs font-medium ${
            isBookmarked
              ? 'bg-amber-500/20 border-amber-500/40 text-amber-300'
              : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
          }`}
          title={isBookmarked ? 'Saved' : 'Save'}
        >
          <Bookmark className={`w-3.5 h-3.5 ${isBookmarked ? 'fill-amber-300' : ''}`} />
        </button>

        <a
          href={application_url}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-gradient flex-1 py-1.5 px-3 rounded-xl text-xs font-semibold text-center flex items-center justify-center gap-1 shadow-glow"
        >
          Apply <ExternalLink className="w-3 h-3" />
        </a>
      </div>

    </div>
  );
};

export default OpportunityRecommendationCard;
