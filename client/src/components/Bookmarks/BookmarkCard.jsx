import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Calendar, ExternalLink, Trash2, Building2, Bookmark } from 'lucide-react';

export const BookmarkCard = ({ item, onRemove }) => {
  const [removing, setRemoving] = useState(false);

  const {
    bookmark_id,
    id,
    title,
    organization,
    category,
    location,
    deadline,
    salary_or_prize,
    application_url,
    logo
  } = item;

  const targetId = bookmark_id || id;

  const handleRemove = async () => {
    setRemoving(true);
    await onRemove(targetId);
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.25 }}
      className="glass-card p-6 rounded-3xl border border-slate-800 hover:border-brand-500/40 flex flex-col justify-between space-y-4 group transition-all duration-200 shadow-lg relative overflow-hidden"
    >
      {/* Top Header: Logo, Category & Remove Action */}
      <div>
        <div className="flex items-start justify-between gap-3 mb-3">
          <div className="flex items-center gap-3">
            {logo ? (
              <img
                src={logo}
                alt={organization}
                className="w-11 h-11 rounded-xl object-cover border border-slate-700 bg-slate-900"
                onError={(e) => { e.target.style.display = 'none'; }}
              />
            ) : (
              <div className="w-11 h-11 rounded-xl bg-gradient-to-tr from-amber-600 to-purple-600 flex items-center justify-center text-white font-bold text-base shadow-md">
                {organization ? organization.charAt(0).toUpperCase() : 'B'}
              </div>
            )}

            <div>
              <span className="px-2.5 py-0.5 rounded-full bg-brand-500/10 text-brand-300 border border-brand-500/20 text-[10px] font-semibold">
                {category}
              </span>
              <p className="text-xs font-medium text-slate-400 mt-0.5 flex items-center gap-1">
                <Building2 className="w-3 h-3 text-slate-500" /> {organization}
              </p>
            </div>
          </div>

          <button
            onClick={handleRemove}
            disabled={removing}
            className="p-2 rounded-xl text-slate-400 hover:text-red-400 hover:bg-red-500/10 transition-colors"
            title="Remove Bookmark"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>

        {/* Title & Compensation */}
        <div className="space-y-1">
          <h3 className="text-base font-bold text-white group-hover:text-brand-300 transition-colors line-clamp-1">
            {title}
          </h3>
          {salary_or_prize && (
            <p className="text-xs font-semibold text-emerald-400">
              {salary_or_prize}
            </p>
          )}
        </div>
      </div>

      {/* Footer Details & Apply Action */}
      <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-400">
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-1 text-[11px]">
            <MapPin className="w-3.5 h-3.5 text-brand-400" /> {location}
          </span>
          {deadline && (
            <span className="flex items-center gap-1 text-[11px] font-mono">
              <Calendar className="w-3.5 h-3.5 text-purple-400" /> {deadline.split(' ')[0]}
            </span>
          )}
        </div>

        <a
          href={application_url}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-gradient px-3.5 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1 shadow-glow"
        >
          Apply <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>

    </motion.div>
  );
};

export default BookmarkCard;
