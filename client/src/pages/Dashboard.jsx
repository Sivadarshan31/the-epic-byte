import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { opportunityService } from '../services/opportunityService';
import WelcomeCard from '../components/Dashboard/WelcomeCard';
import StatsCards from '../components/Dashboard/StatsCards';
import CategoryCards from '../components/Dashboard/CategoryCards';
import RecentOpportunities from '../components/Dashboard/RecentOpportunities';
import UpcomingDeadlines from '../components/Dashboard/UpcomingDeadlines';
import QuickActions from '../components/Dashboard/QuickActions';
import LoadingSpinner from '../components/common/LoadingSpinner';

export const Dashboard = () => {
  const [recentOpportunities, setRecentOpportunities] = useState([]);
  const [upcomingDeadlines, setUpcomingDeadlines] = useState([]);
  const [stats, setStats] = useState({
    jobs: 0,
    internships: 0,
    hackathons: 0,
    scholarships: 0,
    research: 0,
    saved: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    setLoading(true);
    try {
      // 1. Fetch latest 5 opportunities
      const recentRes = await opportunityService.getOpportunities({ sortBy: 'latest', limit: 5 });
      setRecentOpportunities(recentRes.data || []);

      // 2. Fetch 5 upcoming deadline opportunities
      const deadlineRes = await opportunityService.getOpportunities({ sortBy: 'deadline', limit: 5 });
      setUpcomingDeadlines(deadlineRes.data || []);

      // 3. Compute stats count per category from backend
      const allRes = await opportunityService.getOpportunities({ limit: 100 });
      const allItems = allRes.data || [];

      const jobsCount = allItems.filter(i => i.category === 'Job').length;
      const internshipsCount = allItems.filter(i => i.category === 'Internship').length;
      const hackathonsCount = allItems.filter(i => i.category === 'Hackathon').length;
      const scholarshipsCount = allItems.filter(i => i.category === 'Scholarship').length;
      const researchCount = allItems.filter(i => i.category === 'Research Funding').length;

      setStats({
        jobs: jobsCount,
        internships: internshipsCount,
        hackathons: hackathonsCount,
        scholarships: scholarshipsCount,
        research: researchCount,
        saved: 0,
      });
    } catch (err) {
      console.error('Error fetching dashboard data:', err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <LoadingSpinner label="Initializing AI student workspace..." />;
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="space-y-6 pb-12"
    >
      {/* Top Welcome Banner & Search */}
      <WelcomeCard />

      {/* Quick Action Buttons */}
      <QuickActions />

      {/* Numerical Stats Counters */}
      <StatsCards stats={stats} />

      {/* Opportunity Sector Categories */}
      <CategoryCards />

      {/* Split Grid: Recent Opportunities vs Upcoming Deadlines */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <RecentOpportunities opportunities={recentOpportunities} />
        </div>
        <div className="lg:col-span-1">
          <UpcomingDeadlines opportunities={upcomingDeadlines} />
        </div>
      </div>
    </motion.div>
  );
};

export default Dashboard;
