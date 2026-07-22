import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import notificationService from '../../services/notificationService';
import { Bell } from 'lucide-react';

export const NotificationBell = () => {
  const [unreadCount, setUnreadCount] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    fetchUnreadCount();
    const interval = setInterval(fetchUnreadCount, 30000); // refresh every 30s
    return () => clearInterval(interval);
  }, []);

  const fetchUnreadCount = async () => {
    try {
      const res = await notificationService.getNotifications();
      if (res && res.data) {
        setUnreadCount(res.data.unreadCount || 0);
      }
    } catch (e) {
      // Ignore unauthenticated / network errors silently
    }
  };

  return (
    <button
      onClick={() => navigate('/notifications')}
      className="relative p-2 rounded-xl text-slate-300 hover:text-white hover:bg-slate-800/60 transition-colors"
      title="Notifications"
    >
      <Bell className="w-5 h-5" />
      {unreadCount > 0 && (
        <span className="absolute top-1 right-1 px-1.5 py-0.5 rounded-full bg-brand-500 text-white text-[10px] font-bold leading-none animate-pulse">
          {unreadCount > 9 ? '9+' : unreadCount}
        </span>
      )}
    </button>
  );
};

export default NotificationBell;
