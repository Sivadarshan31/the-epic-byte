import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import opportunityService from '../services/opportunityService';

import CategoryTabs from '../components/Opportunities/CategoryTabs';
import SearchBar from '../components/Opportunities/SearchBar';
import FilterPanel from '../components/Opportunities/FilterPanel';
import OpportunityGrid from '../components/Opportunities/OpportunityGrid';
import Pagination from '../components/Opportunities/Pagination';
import OpportunityDetailsModal from '../components/Opportunities/OpportunityDetailsModal';

import { Briefcase, Sparkles, Filter as FilterIcon } from 'lucide-react';

export const Opportunities = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  // State
  const [opportunities, setOpportunities] = useState([]);
  const [pagination, setPagination] = useState({ currentPage: 1, totalPages: 1, totalCount: 0, limit: 10 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedOpportunity, setSelectedOpportunity] = useState(null);
  const [showFilters, setShowFilters] = useState(false);

  // Filter & Search values synced with URL
  const categoryParam = searchParams.get('category') || '';
  const keywordParam = searchParams.get('keyword') || '';
  const pageParam = parseInt(searchParams.get('page') || '1', 10);
  const sortByParam = searchParams.get('sortBy') || 'latest';
  const locationParam = searchParams.get('location') || '';
  const organizationParam = searchParams.get('organization') || '';
  const skillsParam = searchParams.get('skills') || '';

  const [searchKeyword, setSearchKeyword] = useState(keywordParam);
  const [filters, setFilters] = useState({
    category: categoryParam,
    location: locationParam,
    organization: organizationParam,
    skills: skillsParam,
    sortBy: sortByParam,
  });

  useEffect(() => {
    fetchOpportunities();
  }, [searchParams]);

  const fetchOpportunities = async () => {
    setLoading(true);
    setError(null);

    const queryParams = {
      page: pageParam,
      limit: 10,
      sortBy: sortByParam,
    };

    if (categoryParam) queryParams.category = categoryParam;
    if (keywordParam) queryParams.keyword = keywordParam;
    if (locationParam) queryParams.location = locationParam;
    if (organizationParam) queryParams.organization = organizationParam;
    if (skillsParam) queryParams.skills = skillsParam;

    try {
      const response = await opportunityService.getOpportunities(queryParams);
      setOpportunities(response.data || []);
      setPagination(response.pagination || { currentPage: pageParam, totalPages: 1, totalCount: 0, limit: 10 });
    } catch (err) {
      console.error('Error fetching opportunities:', err);
      setError(err.response?.data?.message || err.message || 'Failed to fetch opportunities');
    } finally {
      setLoading(false);
    }
  };

  // Update URL helper
  const updateUrlParams = (newParams) => {
    const updated = new URLSearchParams(searchParams);
    Object.entries(newParams).forEach(([key, value]) => {
      if (value) {
        updated.set(key, value);
      } else {
        updated.delete(key);
      }
    });
    setSearchParams(updated);
  };

  // Handlers
  const handleCategorySelect = (categoryValue) => {
    setFilters((prev) => ({ ...prev, category: categoryValue }));
    updateUrlParams({ category: categoryValue, page: '1' });
  };

  const handleSearchSubmit = () => {
    updateUrlParams({ keyword: searchKeyword, page: '1' });
  };

  const handleFilterChange = (key, value) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);
    updateUrlParams({ [key]: value, page: '1' });
  };

  const handleResetFilters = () => {
    setSearchKeyword('');
    setFilters({
      category: '',
      location: '',
      organization: '',
      skills: '',
      sortBy: 'latest',
    });
    setSearchParams({});
  };

  const handlePageChange = (newPage) => {
    updateUrlParams({ page: newPage.toString() });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="space-y-6 pb-12"
    >
      {/* Page Title & Intro */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight flex items-center gap-2.5">
            Opportunity Explorer <Sparkles className="w-6 h-6 text-brand-400" />
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Discover verified Jobs, Internships, Hackathons, Scholarships, and Fellowships.
          </p>
        </div>

        <button
          onClick={() => setShowFilters(!showFilters)}
          className={`btn-gradient px-4 py-2.5 rounded-xl text-xs font-semibold flex items-center gap-2 ${
            showFilters ? 'ring-2 ring-brand-400' : ''
          }`}
        >
          <FilterIcon className="w-4 h-4" /> {showFilters ? 'Hide Filters' : 'Filter & Sort'}
        </button>
      </div>

      {/* Category Tabs */}
      <CategoryTabs
        selectedCategory={categoryParam}
        onSelectCategory={handleCategorySelect}
      />

      {/* Search Input Bar */}
      <SearchBar
        searchKeyword={searchKeyword}
        onSearchChange={setSearchKeyword}
        onSearchSubmit={handleSearchSubmit}
      />

      {/* Collapsible Filter & Sort Panel */}
      {showFilters && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
        >
          <FilterPanel
            filters={filters}
            onFilterChange={handleFilterChange}
            onResetFilters={handleResetFilters}
          />
        </motion.div>
      )}

      {/* Opportunities Grid List */}
      <OpportunityGrid
        opportunities={opportunities}
        loading={loading}
        error={error}
        onRetry={fetchOpportunities}
        onResetFilters={handleResetFilters}
        onOpenDetails={(opp) => setSelectedOpportunity(opp)}
      />

      {/* Pagination Bar */}
      {!loading && !error && opportunities.length > 0 && (
        <Pagination
          pagination={pagination}
          onPageChange={handlePageChange}
        />
      )}

      {/* Details Modal */}
      {selectedOpportunity && (
        <OpportunityDetailsModal
          opportunity={selectedOpportunity}
          onClose={() => setSelectedOpportunity(null)}
        />
      )}
    </motion.div>
  );
};

export default Opportunities;
