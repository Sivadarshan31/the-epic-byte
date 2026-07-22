import React from 'react';
import OpportunityCard from './OpportunityCard';
import { SearchX, RefreshCw, AlertCircle } from 'lucide-react';

export const OpportunityGrid = ({
  opportunities = [],
  loading = false,
  error = null,
  onRetry,
  onResetFilters,
  onOpenDetails
}) => {
  // Skeleton Loading State
  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[1, 2, 3, 4, 5, 6].map((n) => (
          <div key={n} className="glass-card p-6 rounded-3xl border border-slate-800 space-y-4 animate-pulse">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-xl bg-slate-800" />
                <div className="space-y-1.5">
                  <div className="w-20 h-3 rounded bg-slate-800" />
                  <div className="w-28 h-3 rounded bg-slate-800" />
                </div>
              </div>
              <div className="w-8 h-8 rounded-xl bg-slate-800" />
            </div>
            <div className="w-3/4 h-5 rounded bg-slate-800" />
            <div className="w-full h-12 rounded bg-slate-800" />
            <div className="flex gap-2 pt-2">
              <div className="w-16 h-4 rounded bg-slate-800" />
              <div className="w-16 h-4 rounded bg-slate-800" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  // Error State
  if (error) {
    return (
      <div className="glass-card p-12 rounded-3xl border border-red-500/30 bg-red-500/5 text-center space-y-4 max-w-lg mx-auto">
        <div className="w-12 h-12 rounded-2xl bg-red-500/10 text-red-400 border border-red-500/20 flex items-center justify-center mx-auto">
          <AlertCircle className="w-6 h-6" />
        </div>
        <h3 className="text-lg font-bold text-white">Failed to Load Opportunities</h3>
        <p className="text-xs text-slate-400 leading-relaxed">
          {typeof error === 'string' ? error : error.message || 'Unable to connect to backend service.'}
        </p>
        <button
          onClick={onRetry}
          className="btn-gradient px-5 py-2.5 rounded-xl text-xs font-semibold inline-flex items-center gap-2"
        >
          <RefreshCw className="w-3.5 h-3.5" /> Retry Fetching
        </button>
      </div>
    );
  }

  // Empty State
  if (!opportunities || opportunities.length === 0) {
    return (
      <div className="glass-card p-12 sm:p-16 rounded-3xl border border-slate-800 text-center space-y-4 max-w-xl mx-auto">
        <div className="w-16 h-16 rounded-3xl bg-brand-600/10 text-brand-400 border border-brand-500/20 flex items-center justify-center mx-auto shadow-glow">
          <SearchX className="w-8 h-8" />
        </div>
        <h3 className="text-xl font-bold text-white">No Opportunities Found</h3>
        <p className="text-xs text-slate-400 max-w-md mx-auto leading-relaxed">
          We couldn't find any listings matching your search terms or active filters. Try broadening your keywords or resetting filters.
        </p>
        {onResetFilters && (
          <button
            onClick={onResetFilters}
            className="btn-gradient px-6 py-2.5 rounded-xl text-xs font-semibold inline-flex items-center gap-2 mt-2"
          >
            Clear All Filters
          </button>
        )}
      </div>
    );
  }

  // Grid List
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {opportunities.map((item) => (
        <OpportunityCard
          key={item.id}
          opportunity={item}
          onOpenDetails={onOpenDetails}
        />
      ))}
    </div>
  );
};

export default OpportunityGrid;
