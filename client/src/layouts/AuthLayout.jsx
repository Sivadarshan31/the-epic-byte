import React from 'react';
import { Outlet, Link } from 'react-router-dom';
import { Sparkles } from 'lucide-react';

export const AuthLayout = () => {
  return (
    <div className="min-h-screen flex flex-col justify-center items-center px-4 py-12">
      <div className="mb-8 text-center">
        <Link to="/" className="inline-flex items-center gap-3 group">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-brand-600 via-purple-600 to-indigo-500 flex items-center justify-center shadow-glow group-hover:scale-105 transition-transform">
            <Sparkles className="w-6 h-6 text-white" />
          </div>
          <span className="text-2xl font-extrabold text-white tracking-tight">
            CareerAgent <span className="text-gradient">AI</span>
          </span>
        </Link>
      </div>
      
      <div className="w-full max-w-md">
        <Outlet />
      </div>

      <p className="mt-8 text-center text-xs text-slate-500">
        Protected by JWT Authentication & SQLite Encryption
      </p>
    </div>
  );
};

export default AuthLayout;
