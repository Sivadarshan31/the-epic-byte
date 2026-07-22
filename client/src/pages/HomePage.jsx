import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Sparkles, 
  Briefcase, 
  Bot, 
  Award, 
  GraduationCap, 
  Search, 
  ArrowRight, 
  CheckCircle2 
} from 'lucide-react';

export const HomePage = () => {
  const categories = [
    { name: 'Tech Jobs', count: '100+ Active', icon: Briefcase, color: 'from-blue-500 to-indigo-600', path: '/opportunities?category=Job' },
    { name: 'Internships', count: '50+ Verified', icon: GraduationCap, color: 'from-indigo-500 to-purple-600', path: '/opportunities?category=Internship' },
    { name: 'Hackathons', count: '$75k+ Prizes', icon: Sparkles, color: 'from-purple-500 to-pink-600', path: '/opportunities?category=Hackathon' },
    { name: 'Scholarships', count: 'National Grants', icon: Award, color: 'from-pink-500 to-rose-600', path: '/opportunities?category=Scholarship' },
  ];

  return (
    <div className="space-y-20 py-8">
      
      {/* Hero Section */}
      <section className="text-center space-y-6 max-w-4xl mx-auto pt-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-500/10 border border-brand-500/20 text-brand-300 text-xs font-semibold uppercase tracking-wider shadow-glow"
        >
          <Sparkles className="w-4 h-4 text-brand-400" />
          Autonomous Student Career Agent
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-4xl sm:text-6xl font-extrabold tracking-tight leading-tight"
        >
          Discover Your Next <span className="text-gradient">Job, Internship & Grant</span> Powered by AI
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-lg text-slate-300 max-w-2xl mx-auto font-normal leading-relaxed"
        >
          One platform connecting students with tech jobs, internships, hackathons, scholarships, and research funding using autonomous matching agents.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4"
        >
          <Link
            to="/opportunities"
            className="btn-gradient px-7 py-3.5 rounded-xl text-base font-semibold flex items-center gap-2 shadow-glow w-full sm:w-auto justify-center"
          >
            <Search className="w-5 h-5" />
            Explore Opportunities
          </Link>
          <Link
            to="/ai-chat"
            className="glass-card hover:bg-slate-800/80 text-white px-7 py-3.5 rounded-xl text-base font-semibold flex items-center gap-2 border border-slate-700/60 w-full sm:w-auto justify-center transition-all"
          >
            <Bot className="w-5 h-5 text-brand-400" />
            Chat with AI Agent
          </Link>
        </motion.div>
      </section>

      {/* Categories Grid */}
      <section className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-white">Browse Categories</h2>
            <p className="text-sm text-slate-400">Curated opportunities across tech & academia</p>
          </div>
          <Link to="/opportunities" className="text-sm font-semibold text-brand-400 hover:text-brand-300 flex items-center gap-1">
            View All <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((cat, idx) => {
            const Icon = cat.icon;
            return (
              <motion.div
                key={cat.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.1 * idx }}
              >
                <Link
                  to={cat.path}
                  className="glass-card p-6 rounded-2xl flex flex-col justify-between h-44 hover:border-brand-500/40 hover:scale-[1.02] transition-all group"
                >
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-tr ${cat.color} flex items-center justify-center shadow-lg`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white group-hover:text-brand-300 transition-colors">
                      {cat.name}
                    </h3>
                    <p className="text-xs text-slate-400 mt-1 font-medium">{cat.count}</p>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Feature Highlights */}
      <section className="glass-card rounded-3xl p-8 sm:p-12 border border-slate-800/80 bg-gradient-to-br from-slate-900/90 via-slate-900/60 to-purple-950/30">
        <div className="max-w-3xl space-y-6">
          <h2 className="text-3xl font-extrabold text-white">
            Why Students Choose <span className="text-gradient">CareerAgent AI</span>
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-slate-300">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-brand-400 shrink-0 mt-0.5" />
              <span><strong>Unified Database:</strong> Jobs, Internships, Hackathons & Scholarships in one place.</span>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-brand-400 shrink-0 mt-0.5" />
              <span><strong>AI Match Score:</strong> Semantic compatibility ratings tailored to your skills.</span>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-brand-400 shrink-0 mt-0.5" />
              <span><strong>Agentic Search:</strong> Ask natural language queries like <em>"AI internships in Bangalore"</em>.</span>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-brand-400 shrink-0 mt-0.5" />
              <span><strong>Free & Open:</strong> Powered by SQLite and lightweight fast API architecture.</span>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};

export default HomePage;
