import React from 'react';
import { Search, X, Sparkles } from 'lucide-react';

export const SearchBar = ({ searchKeyword, onSearchChange, onSearchSubmit }) => {
  const handleSubmit = (e) => {
    e.preventDefault();
    if (onSearchSubmit) onSearchSubmit();
  };

  return (
    <form onSubmit={handleSubmit} className="relative w-full">
      <div className="relative flex items-center">
        <Search className="w-4 h-4 text-brand-400 absolute left-4" />
        <input
          type="text"
          value={searchKeyword}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search by Title, Organization, Skills (e.g. React, Python), or Location..."
          className="w-full pl-11 pr-24 py-3 rounded-2xl bg-slate-900/90 border border-slate-800 text-sm text-white placeholder-slate-400 focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 transition-all shadow-inner"
        />
        {searchKeyword && (
          <button
            type="button"
            onClick={() => onSearchChange('')}
            className="absolute right-20 text-slate-400 hover:text-slate-200 p-1"
          >
            <X className="w-4 h-4" />
          </button>
        )}
        <button
          type="submit"
          className="absolute right-2 btn-gradient px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 shadow-glow"
        >
          <Sparkles className="w-3.5 h-3.5" /> Search
        </button>
      </div>
    </form>
  );
};

export default SearchBar;
