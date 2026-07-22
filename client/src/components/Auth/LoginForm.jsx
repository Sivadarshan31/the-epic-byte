import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { authService } from '../../services/authService';
import { Eye, EyeOff, LogIn, AlertCircle, CheckCircle2, Lock, Mail, HelpCircle } from 'lucide-react';

export const LoginForm = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [forgotModalOpen, setForgotModalOpen] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      email: '',
      password: '',
    },
  });

  const onSubmit = async (data) => {
    setErrorMessage('');
    setSuccessMessage('');
    setLoading(true);

    try {
      const response = await authService.login({
        email: data.email,
        password: data.password,
      });

      setSuccessMessage('Login successful! Redirecting to dashboard...');
      
      // Save session & token
      login(response);

      setTimeout(() => {
        navigate('/dashboard');
      }, 1000);
    } catch (err) {
      const msg = err.response?.data?.message || err.message || 'Invalid credentials. Please try again.';
      setErrorMessage(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="glass-card p-8 rounded-3xl border border-slate-800 shadow-glow relative">
      
      <div className="text-center mb-6 space-y-1">
        <h2 className="text-2xl font-bold text-white tracking-tight">Sign In to CareerAgent</h2>
        <p className="text-xs text-slate-400">Access your autonomous career discovery dashboard</p>
      </div>

      {/* Error Message Alert */}
      {errorMessage && (
        <div className="mb-4 p-3.5 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-xs flex items-center gap-2.5">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{errorMessage}</span>
        </div>
      )}

      {/* Success Message Alert */}
      {successMessage && (
        <div className="mb-4 p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs flex items-center gap-2.5">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>{successMessage}</span>
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        
        {/* Email Field */}
        <div>
          <label className="block text-xs font-semibold text-slate-300 mb-1.5">Email Address</label>
          <div className="relative">
            <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
            <input
              type="email"
              {...register('email', {
                required: 'Email is required',
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: 'Enter a valid email address',
                },
              })}
              placeholder="student@university.edu"
              className={`w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-900/90 border text-sm text-white focus:outline-none transition-colors ${
                errors.email ? 'border-red-500' : 'border-slate-800 focus:border-brand-500'
              }`}
            />
          </div>
          {errors.email && <p className="text-[11px] text-red-400 mt-1">{errors.email.message}</p>}
        </div>

        {/* Password Field */}
        <div>
          <label className="block text-xs font-semibold text-slate-300 mb-1.5">Password</label>
          <div className="relative">
            <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
            <input
              type={showPassword ? 'text' : 'password'}
              {...register('password', {
                required: 'Password is required',
                minLength: {
                  value: 8,
                  message: 'Password must be at least 8 characters',
                },
              })}
              placeholder="••••••••"
              className={`w-full pl-10 pr-10 py-2.5 rounded-xl bg-slate-900/90 border text-sm text-white focus:outline-none transition-colors ${
                errors.password ? 'border-red-500' : 'border-slate-800 focus:border-brand-500'
              }`}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-3 text-slate-400 hover:text-slate-200 transition-colors"
            >
              {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
          {errors.password && <p className="text-[11px] text-red-400 mt-1">{errors.password.message}</p>}
        </div>

        {/* Remember Me & Forgot Password */}
        <div className="flex items-center justify-between text-xs pt-1">
          <label className="flex items-center gap-2 cursor-pointer text-slate-300">
            <input
              type="checkbox"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
              className="rounded bg-slate-900 border-slate-700 text-brand-600 focus:ring-brand-500"
            />
            Remember me
          </label>
          <button
            type="button"
            onClick={() => setForgotModalOpen(true)}
            className="text-brand-400 hover:text-brand-300 font-medium transition-colors"
          >
            Forgot Password?
          </button>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={loading}
          className="w-full btn-gradient py-3 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 mt-4 shadow-glow"
        >
          {loading ? (
            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
          ) : (
            <>
              <LogIn className="w-4 h-4" /> Sign In
            </>
          )}
        </button>
      </form>

      {/* Switch to Register */}
      <div className="mt-6 text-center text-xs text-slate-400">
        Don't have an account?{' '}
        <Link to="/register" className="text-brand-400 hover:underline font-semibold">
          Create Account
        </Link>
      </div>

      {/* Forgot Password Modal Placeholder */}
      {forgotModalOpen && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="glass-card p-6 rounded-2xl border border-slate-800 max-w-sm w-full text-center space-y-4">
            <HelpCircle className="w-10 h-10 text-brand-400 mx-auto" />
            <h3 className="text-lg font-bold text-white">Reset Password</h3>
            <p className="text-xs text-slate-300">
              Password reset link will be sent to your registered college email address.
            </p>
            <button
              onClick={() => setForgotModalOpen(false)}
              className="w-full btn-gradient py-2 rounded-xl text-xs font-semibold"
            >
              Close
            </button>
          </div>
        </div>
      )}

    </div>
  );
};

export default LoginForm;
