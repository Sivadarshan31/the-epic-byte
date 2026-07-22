import React from 'react';
import { motion } from 'framer-motion';
import { Bell, Clock, Sparkles, Megaphone, Trash2, CheckCircle } from 'lucide-react';

export const NotificationCard = ({ item, onMarkAsRead, onDelete }) => {
  const { id, title, message, is_read, created_at } = item;

  // Icon determination based on notification title content
  let IconComponent = Bell;
  let iconColor = 'text-brand-400 bg-brand-500/10 border-brand-500/20';

  if (title.includes('Deadline') || title.includes('⏰')) {
    IconComponent = Clock;
    iconColor = 'text-purple-400 bg-purple-500/10 border-purple-500/20';
  } else if (title.includes('Alert') || title.includes('🚀')) {
    IconComponent = Sparkles;
    iconColor = 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20';
  } else if (title.includes('Announcement') || title.includes('📢')) {
    IconComponent = Megaphone;
    iconColor = 'text-amber-400 bg-amber-500/10 border-amber-500/20';
  }

  const formattedDate = created_at ? new Date(created_at).toLocaleDateString([], {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  }) : 'Just now';

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className={`glass-card p-5 rounded-3xl border transition-all flex items-start justify-between gap-4 group ${
        is_read
          ? 'border-slate-800/60 opacity-80'
          : 'border-brand-500/30 bg-gradient-to-r from-slate-900 via-slate-900 to-brand-950/20 shadow-glow'
      }`}
    >
      <div className="flex items-start gap-3.5">
        <div className={`p-3 rounded-2xl border shrink-0 ${iconColor}`}>
          <IconComponent className="w-5 h-5" />
        </div>

        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <h4 className={`text-sm font-bold ${is_read ? 'text-slate-300' : 'text-white'}`}>
              {title}
            </h4>
            {!is_read && (
              <span className="w-2 h-2 rounded-full bg-brand-400 animate-ping shrink-0" title="Unread" />
            )}
          </div>

          <p className="text-xs text-slate-300 leading-relaxed font-normal">
            {message}
          </p>

          <p className="text-[10px] text-slate-500 font-mono pt-1">
            {formattedDate}
          </p>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex items-center gap-1 shrink-0">
        {!is_read && (
          <button
            onClick={() => onMarkAsRead(id)}
            className="p-2 rounded-xl text-slate-400 hover:text-emerald-400 hover:bg-emerald-500/10 transition-colors"
            title="Mark as Read"
          >
            <CheckCircle className="w-4 h-4" />
          </button>
        )}
        <button
          onClick={() => onDelete(id)}
          className="p-2 rounded-xl text-slate-400 hover:text-red-400 hover:bg-red-500/10 transition-colors"
          title="Delete Notification"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>

    </motion.div>
  );
};

export default NotificationCard;
