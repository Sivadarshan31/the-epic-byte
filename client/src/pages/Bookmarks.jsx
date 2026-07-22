import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import bookmarkService from '../services/bookmarkService';

import BookmarkGrid from '../components/Bookmarks/BookmarkGrid';
import { Bookmark, Search, CheckCircle2, Sparkles, Filter as FilterIcon } from 'lucide-react';
import { CATEGORIES } from '../utils/constants';

export const Bookmarks = () => {
  const [bookmarks, setBookmarks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [toastMessage, setToastMessage] = useState('');

  const [searchKeyword, setSearchKeyword] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');

  useEffect(() => {
    fetchBookmarks();
  }, []);

  const fetchBookmarks = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await bookmarkService.getBookmarks();
      setBookmarks(response.data || []);
    } catch (err) {
      console.error('Error fetching bookmarks:', err);
      setError(err.response?.data?.message || err.message || 'Failed to fetch bookmarks');
    } finally {
      setLoading(false);
    }
  };

  const handleRemoveBookmark = async (id) => {
    try {
      await bookmarkService.removeBookmark(id);
      setBookmarks((prev) => prev.filter((item) => (item.bookmark_id !== id && item.id !== id)));
      
      showToast('Bookmark removed successfully');
    } catch (err) {
      console.error('Error removing bookmark:', err);
      showToast('Failed to remove bookmark');
    }
  };

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(''), 3000);
  };

  // Filtered bookmarks list
  const filteredBookmarks = bookmarks.filter((item) => {
    const matchesCategory = !selectedCategory || item.category === selectedCategory;
    const kw = searchKeyword.toLowerCase().trim();
    const matchesSearch = !kw || (
      (item.title && item.title.toLowerCase().includes(kw)) ||
      (item.organization && item.organization.toLowerCase().includes(kw)) ||
      (item.skills_required && item.skills_required.toLowerCase().includes(kw))
    );
    return matchesCategory && matchesSearch;
  });

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="space-y-6 pb-12 max-w-7xl mx-auto"
    >
      {/* Toast Banner */}
      {toastMessage && (
        <div className="fixed top-20 right-6 z-50 p-3.5 rounded-2xl bg-emerald-500/20 border border-emerald-500/40 backdrop-blur-md text-emerald-300 text-xs font-semibold flex items-center gap-2 shadow-2xl animate-bounce">
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Header Banner */}
      <div className="glass-card p-6 rounded-3xl border border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-amber-500 to-purple-600 flex items-center justify-center text-white shadow-glow">
            <Bookmark className="w-6 h-6 fill-white" />
          </div>
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight flex items-center gap-2">
              Saved Opportunities <Sparkles className="w-5 h-5 text-amber-400" />
            </h1>
            <p className="text-xs sm:text-sm text-slate-400">
              Manage your bookmarked jobs, internships, hackathons, and scholarships.
            </p>
          </div>
        </div>

        <div className="px-3.5 py-1.5 rounded-full bg-slate-900 border border-slate-800 text-xs font-semibold text-amber-400">
          {bookmarks.length} Saved {bookmarks.length === 1 ? 'Listing' : 'Listings'}
        </div>
      </div>

      {/* Search & Category Filter Toolbar */}
      <div className="glass-card p-4 rounded-2xl border border-slate-800 space-y-3">
        <div className="flex flex-col sm:flex-row items-center gap-3">
          {/* Search Bar */}
          <div className="relative flex-1 w-full">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
            <input
              type="text"
              value={searchKeyword}
              onChange={(e) => setSearchKeyword(e.target.value)}
              placeholder="Search saved bookmarks by title, company, or skills..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-xs sm:text-sm text-white focus:outline-none focus:border-amber-500"
            />
          </div>
        </div>

        {/* Category Pills Filter */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
          <button
            onClick={() => setSelectedCategory('')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${
              selectedCategory === ''
                ? 'bg-amber-500 text-slate-950 font-bold shadow-glow'
                : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
            }`}
          >
            All Categories
          </button>
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${
                selectedCategory === cat
                  ? 'bg-amber-500 text-slate-950 font-bold shadow-glow'
                  : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Bookmarks Grid List */}
      <BookmarkGrid
        bookmarks={filteredBookmarks}
        loading={loading}
        error={error}
        onRemoveBookmark={handleRemoveBookmark}
        onRetry={fetchBookmarks}
      />
    </motion.div>
  );
};

export default Bookmarks;
