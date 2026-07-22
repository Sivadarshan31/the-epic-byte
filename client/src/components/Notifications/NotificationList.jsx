import React from 'react';
import NotificationCard from './NotificationCard';
import { BellOff, CheckCheck } from 'lucide-react';

export const NotificationList = ({
  notifications = [],
  loading = false,
  onMarkAsRead,
  onMarkAllAsRead,
  onDeleteNotification
}) => {
  if (loading) {
    return (
      <div className="space-y-4">
        {[1, 2, 3].map((n) => (
          <div key={n} className="glass-card p-5 rounded-3xl border border-slate-800 space-y-3 animate-pulse">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-slate-800" />
              <div className="space-y-1.5 flex-1">
                <div className="w-1/3 h-4 rounded bg-slate-800" />
                <div className="w-3/4 h-3 rounded bg-slate-800" />
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (!notifications || notifications.length === 0) {
    return (
      <div className="glass-card p-12 rounded-3xl border border-slate-800 text-center space-y-3 max-w-md mx-auto my-6">
        <div className="w-14 h-14 rounded-3xl bg-brand-500/10 text-brand-400 border border-brand-500/20 flex items-center justify-center mx-auto shadow-glow">
          <BellOff className="w-7 h-7" />
        </div>
        <h3 className="text-lg font-bold text-white">No Notifications</h3>
        <p className="text-xs text-slate-400">
          You're all caught up! You will receive alerts when new deadlines or opportunities arrive.
        </p>
      </div>
    );
  }

  const unreadCount = notifications.filter(n => !n.is_read).length;

  return (
    <div className="space-y-4">
      {unreadCount > 0 && (
        <div className="flex justify-end">
          <button
            onClick={onMarkAllAsRead}
            className="text-xs text-brand-400 hover:text-brand-300 font-semibold flex items-center gap-1.5 glass-card px-3.5 py-1.5 rounded-xl border border-slate-800 transition-colors"
          >
            <CheckCheck className="w-4 h-4" /> Mark All as Read
          </button>
        </div>
      )}

      <div className="space-y-3">
        {notifications.map((item) => (
          <NotificationCard
            key={item.id}
            item={item}
            onMarkAsRead={onMarkAsRead}
            onDelete={onDeleteNotification}
          />
        ))}
      </div>
    </div>
  );
};

export default NotificationList;
