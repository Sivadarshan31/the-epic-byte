import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Sparkles } from 'lucide-react';

export const SearchBar = () => {
  const [keyword, setKeyword] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (keyword.trim()) {
      navigate(`/opportunities?keyword=${encodeURIComponent(keyword.trim())}`);
    }
  };

  return (
    <form onSubmit={handleSearch} className="relative w-full max-w-md">
      <div className="relative flex items-center">
        <Search className="w-4 h-4 text-brand-400 absolute left-3.5" />
        <input
          type="text"
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          placeholder="Search jobs, internships, hackathons, skills..."
          className="w-full pl-10 pr-24 py-2.5 rounded-xl bg-slate-900/90 border border-slate-800 text-xs sm:text-sm text-white placeholder-slate-400 focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 transition-all shadow-inner"
        />
        <button
          type="submit"
          className="absolute right-1.5 btn-gradient px-3 py-1.5 rounded-lg text-xs font-medium flex items-center gap-1 shadow-glow"
        >
          <Sparkles className="w-3 h-3" /> Search
        </button>
      </div>
    </form>
  );
};

export default SearchBar;
