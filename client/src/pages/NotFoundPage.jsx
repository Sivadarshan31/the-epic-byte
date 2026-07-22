import React from 'react';
import { Link } from 'react-router-dom';
import { Home, AlertTriangle } from 'lucide-react';

export const NotFoundPage = () => {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center text-center space-y-4">
      <div className="w-16 h-16 rounded-2xl bg-purple-500/10 text-purple-400 border border-purple-500/20 flex items-center justify-center">
        <AlertTriangle className="w-8 h-8" />
      </div>
      <h1 className="text-4xl font-extrabold text-white">404 - Page Not Found</h1>
      <p className="text-sm text-slate-400 max-w-md">
        The page or opportunity route you are looking for does not exist or has been moved.
      </p>
      <Link to="/" className="btn-gradient px-6 py-2.5 rounded-xl text-sm font-semibold inline-flex items-center gap-2 mt-4">
        <Home className="w-4 h-4" /> Back to Home
      </Link>
    </div>
  );
};

export default NotFoundPage;
