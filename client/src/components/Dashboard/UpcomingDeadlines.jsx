import React from 'react';
import { motion } from 'framer-motion';
import { Clock, Calendar, ExternalLink, AlertCircle } from 'lucide-react';

export const UpcomingDeadlines = ({ opportunities = [] }) => {
  return (
    <div className="glass-card p-6 rounded-3xl border border-slate-800 space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            Upcoming Deadlines <Clock className="w-4 h-4 text-purple-400" />
          </h2>
          <p className="text-xs text-slate-400">Never miss an application cut-off date</p>
        </div>
      </div>

      {opportunities.length === 0 ? (
        <div className="p-6 text-center text-xs text-slate-400">No upcoming deadlines found.</div>
      ) : (
        <div className="space-y-3">
          {opportunities.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: idx * 0.05 }}
              className="p-3.5 rounded-2xl bg-slate-900/80 border border-slate-800 flex items-center justify-between gap-3 group hover:border-purple-500/30 transition-all"
            >
              <div className="space-y-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded bg-purple-500/10 text-purple-300 text-[10px] font-semibold">
                    {item.category}
                  </span>
                  <span className="text-[10px] text-amber-400 font-semibold flex items-center gap-0.5">
                    <AlertCircle className="w-3 h-3" /> Closing Soon
                  </span>
                </div>
                <h4 className="text-xs font-bold text-white truncate group-hover:text-purple-300 transition-colors">
                  {item.title}
                </h4>
                <p className="text-[11px] text-slate-400 truncate">{item.organization}</p>
              </div>

              <div className="text-right shrink-0 flex flex-col items-end gap-1.5">
                <span className="text-[11px] font-mono text-purple-300 bg-purple-950/60 px-2 py-0.5 rounded border border-purple-500/20 flex items-center gap-1">
                  <Calendar className="w-3 h-3 text-purple-400" />
                  {item.deadline ? item.deadline.split(' ')[0] : 'Upcoming'}
                </span>
                <a
                  href={item.application_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[11px] font-medium text-brand-400 hover:text-brand-300 flex items-center gap-0.5"
                >
                  Apply <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
};

export default UpcomingDeadlines;
