import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  X, 
  MapPin, 
  Calendar, 
  ExternalLink, 
  Bookmark, 
  Share2, 
  Building2, 
  Check, 
  CheckCircle2, 
  Award, 
  Sparkles, 
  Code2 
} from 'lucide-react';

export const OpportunityDetailsModal = ({ opportunity, onClose }) => {
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [copied, setCopied] = useState(false);

  if (!opportunity) return null;

  const {
    title,
    organization,
    category,
    location,
    eligibility,
    salary_or_prize,
    application_url,
    deadline,
    skills_required,
    description,
    logo
  } = opportunity;

  const skillsList = skills_required
    ? skills_required.split(',').map(s => s.trim()).filter(Boolean)
    : [];

  const handleShare = () => {
    const shareUrl = window.location.href;
    if (navigator.clipboard) {
      navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.25 }}
          className="glass-card p-6 sm:p-8 rounded-3xl border border-slate-800 max-w-2xl w-full my-8 space-y-6 shadow-2xl relative"
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute right-6 top-6 p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Modal Header */}
          <div className="flex items-start gap-4 pr-10">
            {logo ? (
              <img
                src={logo}
                alt={organization}
                className="w-14 h-14 rounded-2xl object-cover border border-slate-700 bg-slate-900 shrink-0"
                onError={(e) => { e.target.style.display = 'none'; }}
              />
            ) : (
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-brand-600 to-purple-600 flex items-center justify-center text-white font-bold text-xl shadow-lg shrink-0">
                {organization ? organization.charAt(0).toUpperCase() : 'O'}
              </div>
            )}

            <div className="space-y-1">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="px-3 py-0.5 rounded-full bg-brand-500/10 text-brand-300 border border-brand-500/20 text-xs font-semibold">
                  {category}
                </span>
                {salary_or_prize && (
                  <span className="text-xs font-semibold text-emerald-400">
                    {salary_or_prize}
                  </span>
                )}
              </div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">
                {title}
              </h2>
              <p className="text-xs font-medium text-slate-400 flex items-center gap-1.5">
                <Building2 className="w-3.5 h-3.5 text-brand-400" /> {organization}
              </p>
            </div>
          </div>

          {/* Meta Info Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 p-3.5 rounded-2xl bg-slate-900/90 border border-slate-800/80 text-xs">
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-brand-400" />
              <div>
                <p className="text-[10px] text-slate-500 uppercase font-semibold">Location</p>
                <p className="font-medium text-slate-200">{location || 'Remote'}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-purple-400" />
              <div>
                <p className="text-[10px] text-slate-500 uppercase font-semibold">Deadline</p>
                <p className="font-medium text-slate-200">{deadline ? deadline.split(' ')[0] : 'Ongoing'}</p>
              </div>
            </div>
            <div className="flex items-center gap-2 col-span-2 sm:col-span-1">
              <Award className="w-4 h-4 text-emerald-400" />
              <div>
                <p className="text-[10px] text-slate-500 uppercase font-semibold">Compensation</p>
                <p className="font-medium text-emerald-400">{salary_or_prize || 'Competitive'}</p>
              </div>
            </div>
          </div>

          {/* Full Description */}
          <div className="space-y-2">
            <h3 className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-brand-400" /> Opportunity Overview
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal bg-slate-900/50 p-4 rounded-2xl border border-slate-800/60 whitespace-pre-line">
              {description}
            </p>
          </div>

          {/* Eligibility Requirements */}
          {eligibility && (
            <div className="space-y-2">
              <h3 className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> Eligibility Criteria
              </h3>
              <p className="text-xs text-slate-300 bg-slate-900/50 p-3.5 rounded-2xl border border-slate-800/60">
                {eligibility}
              </p>
            </div>
          )}

          {/* Required Skills */}
          {skillsList.length > 0 && (
            <div className="space-y-2">
              <h3 className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
                <Code2 className="w-3.5 h-3.5 text-purple-400" /> Required Skills & Knowledge
              </h3>
              <div className="flex flex-wrap gap-2">
                {skillsList.map((skill, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 rounded-xl bg-brand-600/10 border border-brand-500/30 text-brand-300 text-xs font-medium"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Modal Actions */}
          <div className="pt-4 border-t border-slate-800 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <button
                onClick={handleShare}
                className="p-2.5 rounded-xl glass-card border border-slate-800 text-slate-300 hover:text-white flex items-center gap-1.5 text-xs font-medium"
              >
                {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Share2 className="w-4 h-4" />}
                {copied ? 'Copied' : 'Share'}
              </button>
              <button
                onClick={() => setIsBookmarked(!isBookmarked)}
                className={`p-2.5 rounded-xl border flex items-center gap-1.5 text-xs font-medium transition-all ${
                  isBookmarked
                    ? 'bg-amber-500/20 border-amber-500/40 text-amber-300'
                    : 'glass-card border-slate-800 text-slate-300 hover:text-white'
                }`}
              >
                <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-amber-300' : ''}`} />
                {isBookmarked ? 'Saved' : 'Save'}
              </button>
            </div>

            <a
              href={application_url}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gradient px-6 py-2.5 rounded-xl text-xs sm:text-sm font-semibold flex items-center gap-2 shadow-glow"
            >
              Apply Now <ExternalLink className="w-4 h-4" />
            </a>
          </div>

        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default OpportunityDetailsModal;
