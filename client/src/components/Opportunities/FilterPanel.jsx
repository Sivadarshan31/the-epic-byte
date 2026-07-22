import React from 'react';
import { Filter, RotateCcw, SortAsc, MapPin, Building2, Code2, Calendar } from 'lucide-react';
import { CATEGORIES } from '../../utils/constants';

export const FilterPanel = ({ filters, onFilterChange, onResetFilters }) => {
  return (
    <div className="glass-card p-5 rounded-3xl border border-slate-800 space-y-4">
      <div className="flex items-center justify-between border-b border-slate-800 pb-3">
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-brand-400" />
          <h3 className="text-sm font-bold text-white">Filter & Sort Opportunities</h3>
        </div>
        <button
          onClick={onResetFilters}
          className="text-xs text-slate-400 hover:text-brand-400 flex items-center gap-1 font-medium transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5" /> Reset Filters
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
        
        {/* Category Filter */}
        <div>
          <label className="block text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-1">
            Category
          </label>
          <select
            value={filters.category || ''}
            onChange={(e) => onFilterChange('category', e.target.value)}
            className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white focus:outline-none focus:border-brand-500"
          >
            <option value="">All Categories</option>
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>

        {/* Location Filter */}
        <div>
          <label className="block text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-1">
            Location
          </label>
          <div className="relative">
            <MapPin className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              value={filters.location || ''}
              onChange={(e) => onFilterChange('location', e.target.value)}
              placeholder="e.g. Remote, NY"
              className="w-full pl-8 pr-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white focus:outline-none focus:border-brand-500"
            />
          </div>
        </div>

        {/* Organization Filter */}
        <div>
          <label className="block text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-1">
            Organization
          </label>
          <div className="relative">
            <Building2 className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              value={filters.organization || ''}
              onChange={(e) => onFilterChange('organization', e.target.value)}
              placeholder="Company / University"
              className="w-full pl-8 pr-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white focus:outline-none focus:border-brand-500"
            />
          </div>
        </div>

        {/* Skills Filter */}
        <div>
          <label className="block text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-1">
            Required Skill
          </label>
          <div className="relative">
            <Code2 className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              value={filters.skills || ''}
              onChange={(e) => onFilterChange('skills', e.target.value)}
              placeholder="e.g. Python, React"
              className="w-full pl-8 pr-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white focus:outline-none focus:border-brand-500"
            />
          </div>
        </div>

        {/* Sort By Selector */}
        <div>
          <label className="block text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-1">
            Sort By
          </label>
          <div className="relative">
            <SortAsc className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" />
            <select
              value={filters.sortBy || 'latest'}
              onChange={(e) => onFilterChange('sortBy', e.target.value)}
              className="w-full pl-8 pr-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white focus:outline-none focus:border-brand-500"
            >
              <option value="latest">Latest First</option>
              <option value="deadline">Upcoming Deadline</option>
              <option value="organization">Organization Name</option>
            </select>
          </div>
        </div>

      </div>
    </div>
  );
};

export default FilterPanel;
