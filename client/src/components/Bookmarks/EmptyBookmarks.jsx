import React from 'react';
import { Link } from 'react-router-dom';
import { BookmarkX, Search } from 'lucide-react';

export const EmptyBookmarks = () => {
  return (
    <div className="glass-card p-12 sm:p-16 rounded-3xl border border-slate-800 text-center space-y-4 max-w-md mx-auto my-8">
      <div className="w-16 h-16 rounded-3xl bg-amber-500/10 text-amber-400 border border-amber-500/20 flex items-center justify-center mx-auto shadow-glow">
        <BookmarkX className="w-8 h-8" />
      </div>
      <h3 className="text-xl font-bold text-white">No Saved Opportunities</h3>
      <p className="text-xs text-slate-400 leading-relaxed">
        You haven't bookmarked any opportunities yet. Browse active jobs, internships, hackathons, and grants to save them for later!
      </p>
      <Link
        to="/opportunities"
        className="btn-gradient px-6 py-2.5 rounded-xl text-xs font-semibold inline-flex items-center gap-2 mt-2 shadow-glow"
      >
        <Search className="w-4 h-4" /> Explore Opportunities
      </Link>
    </div>
  );
};

export default EmptyBookmarks;
