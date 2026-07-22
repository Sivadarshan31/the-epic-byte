import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Calendar, ExternalLink, Bookmark, Sparkles } from 'lucide-react';

export const RecentOpportunities = ({ opportunities = [] }) => {
  const [bookmarkedIds, setBookmarkedIds] = useState(new Set());

  const toggleBookmark = (id) => {
    setBookmarkedIds((prev) => {
      const updated = new Set(prev);
      if (updated.has(id)) {
        updated.delete(id);
      } else {
        updated.add(id);
      }
      return updated;
    });
  };

  return (
    <div className="glass-card p-6 rounded-3xl border border-slate-800 space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            Recent Opportunities <Sparkles className="w-4 h-4 text-brand-400" />
          </h2>
          <p className="text-xs text-slate-400">Fresh listings added to the platform</p>
        </div>
      </div>

      {opportunities.length === 0 ? (
        <div className="p-8 text-center text-xs text-slate-400">No opportunities available.</div>
      ) : (
        <div className="space-y-3">
          {opportunities.map((item, idx) => {
            const isBookmarked = bookmarkedIds.has(item.id);
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: idx * 0.05 }}
                className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800/80 hover:border-brand-500/30 transition-all flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 group"
              >
                <div className="space-y-1.5 flex-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="px-2.5 py-0.5 rounded-full bg-brand-500/10 text-brand-300 border border-brand-500/20 text-[10px] font-semibold">
                      {item.category}
                    </span>
                    <span className="text-xs font-semibold text-emerald-400">
                      {item.salary_or_prize}
                    </span>
                  </div>

                  <h3 className="text-sm font-bold text-white group-hover:text-brand-300 transition-colors">
                    {item.title}
                  </h3>

                  <div className="flex items-center gap-4 text-xs text-slate-400 flex-wrap">
                    <span className="font-medium text-slate-300">{item.organization}</span>
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-brand-400" /> {item.location}
                    </span>
                    {item.deadline && (
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3 h-3 text-purple-400" /> {item.deadline.split(' ')[0]}
                      </span>
                    )}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2 self-end sm:self-center">
                  <button
                    onClick={() => toggleBookmark(item.id)}
                    className={`p-2 rounded-xl border transition-all ${
                      isBookmarked
                        ? 'bg-amber-500/20 border-amber-500/40 text-amber-300'
                        : 'bg-slate-800 border-slate-700 text-slate-400 hover:text-white'
                    }`}
                    title={isBookmarked ? 'Remove Bookmark' : 'Save Opportunity'}
                  >
                    <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-amber-300' : ''}`} />
                  </button>

                  <a
                    href={item.application_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-gradient px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 shadow-glow"
                  >
                    Apply <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </motion.div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default RecentOpportunities;
