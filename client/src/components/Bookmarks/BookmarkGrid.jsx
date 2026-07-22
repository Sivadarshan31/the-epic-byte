import React from 'react';
import BookmarkCard from './BookmarkCard';
import EmptyBookmarks from './EmptyBookmarks';
import { AlertCircle, RefreshCw } from 'lucide-react';

export const BookmarkGrid = ({
  bookmarks = [],
  loading = false,
  error = null,
  onRemoveBookmark,
  onRetry
}) => {
  // Skeleton Loading State
  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[1, 2, 3].map((n) => (
          <div key={n} className="glass-card p-6 rounded-3xl border border-slate-800 space-y-4 animate-pulse">
            <div className="flex items-center justify-between">
              <div className="w-11 h-11 rounded-xl bg-slate-800" />
              <div className="w-8 h-8 rounded-xl bg-slate-800" />
            </div>
            <div className="w-3/4 h-5 rounded bg-slate-800" />
            <div className="w-full h-10 rounded bg-slate-800" />
          </div>
        ))}
      </div>
    );
  }

  // Error State
  if (error) {
    return (
      <div className="glass-card p-10 rounded-3xl border border-red-500/30 bg-red-500/5 text-center space-y-4 max-w-lg mx-auto my-6">
        <div className="w-12 h-12 rounded-2xl bg-red-500/10 text-red-400 border border-red-500/20 flex items-center justify-center mx-auto">
          <AlertCircle className="w-6 h-6" />
        </div>
        <h3 className="text-lg font-bold text-white">Failed to Load Bookmarks</h3>
        <p className="text-xs text-slate-400">{error}</p>
        <button
          onClick={onRetry}
          className="btn-gradient px-5 py-2 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5"
        >
          <RefreshCw className="w-3.5 h-3.5" /> Try Again
        </button>
      </div>
    );
  }

  // Empty State
  if (!bookmarks || bookmarks.length === 0) {
    return <EmptyBookmarks />;
  }

  // Grid
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {bookmarks.map((item) => (
        <BookmarkCard
          key={item.bookmark_id || item.id}
          item={item}
          onRemove={onRemoveBookmark}
        />
      ))}
    </div>
  );
};

export default BookmarkGrid;
