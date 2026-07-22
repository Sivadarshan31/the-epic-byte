import React from 'react';
import { Link, useRouteError } from 'react-router-dom';
import { AlertCircle, RefreshCw, Home } from 'lucide-react';

export const ErrorPage = () => {
  const error = useRouteError();

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center p-4 text-center space-y-4">
      <div className="w-16 h-16 rounded-2xl bg-red-500/10 text-red-400 border border-red-500/20 flex items-center justify-center">
        <AlertCircle className="w-8 h-8" />
      </div>
      <h1 className="text-3xl font-extrabold text-white">Application Error</h1>
      <p className="text-sm text-slate-400 max-w-md">
        {error?.statusText || error?.message || 'An unexpected error occurred in the CareerAgent AI application.'}
      </p>
      <div className="flex items-center gap-3 pt-4">
        <button
          onClick={() => window.location.reload()}
          className="glass-card hover:bg-slate-800 text-white px-5 py-2.5 rounded-xl text-sm font-semibold flex items-center gap-2 border border-slate-700"
        >
          <RefreshCw className="w-4 h-4" /> Reload Page
        </button>
        <Link to="/" className="btn-gradient px-5 py-2.5 rounded-xl text-sm font-semibold flex items-center gap-2">
          <Home className="w-4 h-4" /> Return Home
        </Link>
      </div>
    </div>
  );
};

export default ErrorPage;
