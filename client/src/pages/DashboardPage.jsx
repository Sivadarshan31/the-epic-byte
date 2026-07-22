import React from 'react';
import Sidebar from '../components/common/Sidebar';
import { useAuth } from '../hooks/useAuth';
import { LayoutDashboard, Sparkles, Briefcase, Bookmark, Bot } from 'lucide-react';

export const DashboardPage = () => {
  const { user } = useAuth();

  return (
    <div className="flex gap-6">
      <Sidebar />

      <main className="flex-1 space-y-6">
        
        {/* Welcome Header */}
        <div className="glass-card p-6 rounded-2xl border border-slate-800 bg-gradient-to-r from-slate-900 via-brand-950/40 to-purple-950/40 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-white flex items-center gap-2">
              Welcome, {user?.name || user?.full_name || 'Student'} <Sparkles className="w-5 h-5 text-brand-400" />
            </h1>
            <p className="text-xs text-slate-400 mt-1">
              Your personalized AI career workspace & active applications dashboard.
            </p>
          </div>
          <span className="px-3 py-1 rounded-full bg-brand-500/20 text-brand-300 border border-brand-500/30 text-xs font-semibold">
            {user?.role?.toUpperCase() || 'STUDENT'}
          </span>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="glass-card p-5 rounded-2xl border border-slate-800 flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-blue-500/10 text-blue-400 flex items-center justify-center">
              <Briefcase className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs text-slate-400">Available Opportunities</p>
              <p className="text-xl font-bold text-white">12 Active</p>
            </div>
          </div>

          <div className="glass-card p-5 rounded-2xl border border-slate-800 flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-purple-500/10 text-purple-400 flex items-center justify-center">
              <Bookmark className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs text-slate-400">Saved Items</p>
              <p className="text-xl font-bold text-white">0 Bookmarks</p>
            </div>
          </div>

          <div className="glass-card p-5 rounded-2xl border border-slate-800 flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center">
              <Bot className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs text-slate-400">AI Match Rate</p>
              <p className="text-xl font-bold text-emerald-400">95% High Match</p>
            </div>
          </div>
        </div>

        {/* Workspace Placeholder */}
        <div className="glass-card p-8 rounded-2xl border border-slate-800 text-center space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-brand-600/20 text-brand-400 flex items-center justify-center mx-auto">
            <LayoutDashboard className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-semibold text-white">Student Dashboard Workspace</h3>
          <p className="text-xs text-slate-400 max-w-md mx-auto">
            This module provides active opportunity tracking, AI strategy notes, application status updates, and saved listings management.
          </p>
        </div>

      </main>
    </div>
  );
};

export default DashboardPage;
