import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, Heart } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="border-t border-slate-800/80 bg-slate-950/90 text-slate-400 py-12 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          
          {/* Brand Col */}
          <div className="space-y-3 md:col-span-1">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-brand-600 to-purple-600 flex items-center justify-center">
                <Sparkles className="w-4 h-4 text-white" />
              </div>
              <span className="text-lg font-bold text-white tracking-tight">
                CareerAgent <span className="text-gradient">AI</span>
              </span>
            </Link>
            <p className="text-xs leading-relaxed text-slate-400">
              Autonomous AI platform helping students discover jobs, internships, hackathons, scholarships, fellowships, and research funding.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-semibold text-slate-200 uppercase tracking-wider mb-3">Opportunities</h4>
            <ul className="space-y-2 text-xs">
              <li><Link to="/opportunities?category=Job" className="hover:text-brand-400 transition-colors">Tech Jobs</Link></li>
              <li><Link to="/opportunities?category=Internship" className="hover:text-brand-400 transition-colors">Summer Internships</Link></li>
              <li><Link to="/opportunities?category=Hackathon" className="hover:text-brand-400 transition-colors">Global Hackathons</Link></li>
              <li><Link to="/opportunities?category=Scholarship" className="hover:text-brand-400 transition-colors">Scholarships & Grants</Link></li>
              <li><Link to="/opportunities?category=Research+Funding" className="hover:text-brand-400 transition-colors">Research Fellowships</Link></li>
            </ul>
          </div>

          {/* AI Features */}
          <div>
            <h4 className="text-sm font-semibold text-slate-200 uppercase tracking-wider mb-3">AI Platform</h4>
            <ul className="space-y-2 text-xs">
              <li><Link to="/ai-chat" className="hover:text-brand-400 transition-colors">Career Assistant AI</Link></li>
              <li><Link to="/dashboard" className="hover:text-brand-400 transition-colors">Student Dashboard</Link></li>
              <li><Link to="/opportunities" className="hover:text-brand-400 transition-colors">Semantic Match Feed</Link></li>
            </ul>
          </div>

          {/* Tech Stack */}
          <div>
            <h4 className="text-sm font-semibold text-slate-200 uppercase tracking-wider mb-3">Architecture</h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Built with React 19, Vite, Tailwind CSS, Express.js, and SQLite database for 24-Hour Hackathon MVP.
            </p>
          </div>

        </div>

        {/* Bottom bar */}
        <div className="pt-6 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© {new Date().getFullYear()} CareerAgent AI. All rights reserved.</p>
          <p className="flex items-center gap-1">
            Engineered with <Heart className="w-3.5 h-3.5 text-pink-500 fill-pink-500 inline" /> for students worldwide.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
