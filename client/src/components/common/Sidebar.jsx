import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Briefcase, 
  Bot, 
  Bookmark, 
  Bell, 
  Sparkles 
} from 'lucide-react';

export const Sidebar = () => {
  const sidebarItems = [
    { name: 'Overview', path: '/dashboard', icon: LayoutDashboard },
    { name: 'Discover', path: '/opportunities', icon: Briefcase },
    { name: 'AI Career Agent', path: '/ai-chat', icon: Bot },
    { name: 'Saved Bookmarks', path: '/bookmarks', icon: Bookmark },
    { name: 'Notifications', path: '/notifications', icon: Bell },
  ];

  return (
    <aside className="w-64 glass-card border-r border-slate-800 hidden md:flex flex-col min-h-[calc(100vh-4rem)] p-4 space-y-6">
      
      {/* Sidebar Header */}
      <div className="px-3 py-2 bg-gradient-to-r from-brand-900/50 to-purple-900/50 rounded-xl border border-brand-500/20">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-brand-400" />
          <span className="text-xs font-semibold uppercase tracking-wider text-brand-300">
            Student Portal
          </span>
        </div>
        <p className="text-xs text-slate-400 mt-1">Autonomous Opportunity AI</p>
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 space-y-1">
        {sidebarItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.name}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all ${
                  isActive
                    ? 'bg-gradient-to-r from-brand-600 to-accent-purple text-white shadow-glow'
                    : 'text-slate-400 hover:text-slate-100 hover:bg-slate-800/60'
                }`
              }
            >
              <Icon className="w-4 h-4" />
              {item.name}
            </NavLink>
          );
        })}
      </nav>

      {/* Bottom Status Card */}
      <div className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800 text-xs text-slate-400 space-y-2">
        <div className="flex items-center justify-between font-semibold text-slate-200">
          <span>AI Engine</span>
          <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-[10px]">
            ACTIVE
          </span>
        </div>
        <p className="text-[11px] leading-relaxed">
          Rule-based & LLM semantic matching enabled for hackathons, jobs & grants.
        </p>
      </div>

    </aside>
  );
};

export default Sidebar;
