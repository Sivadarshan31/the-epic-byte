import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { opportunityService } from '../services/opportunityService';
import { LoadingSpinner } from '../components/common/LoadingSpinner';
import { Search, Briefcase, MapPin, Calendar, ExternalLink, Filter } from 'lucide-react';
import { CATEGORIES } from '../utils/constants';

export const OpportunitiesPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get('category') || '';
  
  const [opportunities, setOpportunities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchKeyword, setSearchKeyword] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);

  useEffect(() => {
    fetchOpportunities();
  }, [selectedCategory]);

  const fetchOpportunities = async () => {
    setLoading(true);
    try {
      const params = {};
      if (selectedCategory) params.category = selectedCategory;
      if (searchKeyword) params.keyword = searchKeyword;

      const res = await opportunityService.getOpportunities(params);
      setOpportunities(res.data || []);
    } catch (err) {
      console.error('Failed to fetch opportunities:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    fetchOpportunities();
  };

  return (
    <div className="space-y-6">
      
      {/* Page Title */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-2">
            <Briefcase className="w-6 h-6 text-brand-400" /> Discover Opportunities
          </h1>
          <p className="text-xs text-slate-400">
            Browse jobs, internships, hackathons, scholarships, and research grants.
          </p>
        </div>
      </div>

      {/* Search & Category Filter Bar */}
      <div className="glass-card p-4 rounded-2xl border border-slate-800 space-y-4">
        <form onSubmit={handleSearchSubmit} className="flex gap-2">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
            <input
              type="text"
              value={searchKeyword}
              onChange={(e) => setSearchKeyword(e.target.value)}
              placeholder="Search by title, skill (e.g. Python, React), or organization..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-sm text-white focus:outline-none focus:border-brand-500"
            />
          </div>
          <button type="submit" className="btn-gradient px-5 py-2.5 rounded-xl text-sm font-semibold">
            Search
          </button>
        </form>

        {/* Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
          <button
            onClick={() => { setSelectedCategory(''); setSearchParams({}); }}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${
              selectedCategory === '' 
                ? 'bg-brand-600 text-white shadow-glow' 
                : 'bg-slate-800/80 text-slate-400 hover:text-white'
            }`}
          >
            All Categories
          </button>
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => { setSelectedCategory(cat); setSearchParams({ category: cat }); }}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${
                selectedCategory === cat 
                  ? 'bg-brand-600 text-white shadow-glow' 
                  : 'bg-slate-800/80 text-slate-400 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Results List */}
      {loading ? (
        <LoadingSpinner label="Fetching live listings..." />
      ) : opportunities.length === 0 ? (
        <div className="glass-card p-12 rounded-2xl border border-slate-800 text-center space-y-3">
          <p className="text-slate-300 font-semibold">No opportunities matched your search criteria.</p>
          <p className="text-xs text-slate-400">Try clearing filters or searching for terms like "AI", "React", or "Internship".</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {opportunities.map((item) => (
            <div
              key={item.id}
              className="glass-card p-5 rounded-2xl border border-slate-800/80 hover:border-brand-500/40 transition-all flex flex-col justify-between space-y-4 group"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <span className="px-2.5 py-0.5 rounded-full bg-brand-500/10 text-brand-300 border border-brand-500/20 text-[11px] font-semibold">
                    {item.category}
                  </span>
                  <span className="text-xs text-emerald-400 font-medium">{item.salary_or_prize}</span>
                </div>
                <h3 className="text-base font-bold text-white mt-2 group-hover:text-brand-300 transition-colors">
                  {item.title}
                </h3>
                <p className="text-xs font-medium text-slate-400">{item.organization}</p>
                
                <p className="text-xs text-slate-300 mt-2 line-clamp-2 leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="pt-3 border-t border-slate-800/60 flex items-center justify-between text-xs text-slate-400">
                <div className="flex items-center gap-3">
                  <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5 text-brand-400" /> {item.location}</span>
                  {item.deadline && <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5 text-purple-400" /> {item.deadline.split(' ')[0]}</span>}
                </div>
                <a
                  href={item.application_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-gradient px-3 py-1.5 rounded-lg font-medium text-white flex items-center gap-1 text-[11px]"
                >
                  Apply <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          ))}
        </div>
      )}

    </div>
  );
};

export default OpportunitiesPage;
