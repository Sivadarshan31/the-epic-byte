import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Calendar, ExternalLink, Bookmark, Mail, Building2, Check } from 'lucide-react';
import WhatsAppShareButton from '../Share/WhatsAppShareButton';
import EmailShareModal from '../Share/EmailShareModal';

export const OpportunityCard = ({ opportunity, onOpenDetails }) => {
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [emailModalOpen, setEmailModalOpen] = useState(false);

  const {
    id,
    title,
    organization,
    category,
    location,
    skills_required,
    deadline,
    salary_or_prize,
    description,
    application_url,
    logo
  } = opportunity;

  const skillsList = skills_required
    ? skills_required.split(',').map(s => s.trim()).filter(Boolean)
    : [];

  const handleBookmark = (e) => {
    e.stopPropagation();
    setIsBookmarked(!isBookmarked);
  };

  const handleOpenEmailShare = (e) => {
    e.stopPropagation();
    setEmailModalOpen(true);
  };

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        whileHover={{ y: -4 }}
        onClick={() => onOpenDetails(opportunity)}
        className="glass-card p-6 rounded-3xl border border-slate-800 hover:border-brand-500/40 cursor-pointer flex flex-col justify-between space-y-4 group transition-all duration-200 shadow-lg relative overflow-hidden"
      >
        {/* Top Header: Logo, Category, Bookmark & Email Share */}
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
                <div className="w-11 h-11 rounded-xl bg-gradient-to-tr from-brand-600 to-purple-600 flex items-center justify-center text-white font-bold text-base shadow-md">
                  {organization ? organization.charAt(0).toUpperCase() : 'O'}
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

            <div className="flex items-center gap-1">
              <button
                onClick={handleOpenEmailShare}
                className="p-2 rounded-xl text-slate-400 hover:text-brand-300 hover:bg-slate-800 transition-colors"
                title="Share via Email"
              >
                <Mail className="w-4 h-4" />
              </button>
              <button
                onClick={handleBookmark}
                className={`p-2 rounded-xl border transition-all ${
                  isBookmarked
                    ? 'bg-amber-500/20 border-amber-500/40 text-amber-300'
                    : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:text-white'
                }`}
                title={isBookmarked ? 'Saved' : 'Save'}
              >
                <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-amber-300' : ''}`} />
              </button>
            </div>
          </div>

          {/* Title & Salary */}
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

          {/* Short Description */}
          <p className="text-xs text-slate-300 mt-2 line-clamp-2 leading-relaxed">
            {description}
          </p>

          {/* Required Skills Pills */}
          {skillsList.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mt-3">
              {skillsList.slice(0, 4).map((skill, idx) => (
                <span
                  key={idx}
                  className="px-2 py-0.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 text-[10px] font-medium"
                >
                  {skill}
                </span>
              ))}
              {skillsList.length > 4 && (
                <span className="px-2 py-0.5 rounded-lg bg-slate-900 text-slate-400 text-[10px]">
                  +{skillsList.length - 4} more
                </span>
              )}
            </div>
          )}
        </div>

        {/* Footer Info & WhatsApp Share / Apply Buttons */}
        <div className="pt-3 border-t border-slate-800/80 flex flex-col sm:flex-row items-stretch sm:items-center justify-between text-xs text-slate-400 gap-3">
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1 text-[11px]">
              <MapPin className="w-3.5 h-3.5 text-brand-400" /> {location}
            </span>
            {deadline && (
              <span className="flex items-center gap-1 text-[11px]">
                <Calendar className="w-3.5 h-3.5 text-purple-400" /> {deadline.split(' ')[0]}
              </span>
            )}
          </div>

          <div className="flex items-center gap-2" onClick={(e) => e.stopPropagation()}>
            <WhatsAppShareButton opportunity={opportunity} />
            <a
              href={application_url}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gradient px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-1 shadow-glow"
            >
              Apply <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

      </motion.div>

      {/* Email Share Modal */}
      {emailModalOpen && (
        <EmailShareModal
          opportunity={opportunity}
          onClose={() => setEmailModalOpen(false)}
        />
      )}
    </>
  );
};

export default OpportunityCard;
