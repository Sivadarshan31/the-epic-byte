import React, { useState } from 'react';
import { useNavigate, useSearchParams, Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { authService } from '../services/authService';
import { LogIn, UserPlus, AlertCircle } from 'lucide-react';

export const LoginPage = () => {
  const [searchParams] = useSearchParams();
  const isRegisterInitial = searchParams.get('mode') === 'register';
  const [isRegister, setIsRegister] = useState(isRegisterInitial);

  const [formData, setFormData] = useState({
    email: '',
    password: '',
    full_name: '',
    college: '',
    department: '',
    year_of_study: 3
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (isRegister) {
        await authService.register(formData);
        // Auto login after registration
        const loginRes = await authService.login({
          email: formData.email,
          password: formData.password
        });
        login(loginRes);
        navigate('/dashboard');
      } else {
        const loginRes = await authService.login({
          email: formData.email,
          password: formData.password
        });
        login(loginRes);
        navigate('/dashboard');
      }
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Authentication failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="glass-card p-8 rounded-3xl border border-slate-800 shadow-glow">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-white">
          {isRegister ? 'Create Student Account' : 'Welcome Back'}
        </h2>
        <p className="text-xs text-slate-400 mt-1">
          {isRegister ? 'Join CareerAgent AI platform to discover opportunities' : 'Sign in to access your AI matched dashboard'}
        </p>
      </div>

      {error && (
        <div className="mb-4 p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-xs flex items-center gap-2">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        {isRegister && (
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">Full Name</label>
            <input
              type="text"
              name="full_name"
              required
              value={formData.full_name}
              onChange={handleChange}
              placeholder="Jane Doe"
              className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-sm text-white focus:outline-none focus:border-brand-500"
            />
          </div>
        )}

        <div>
          <label className="block text-xs font-semibold text-slate-300 mb-1">Email Address</label>
          <input
            type="email"
            name="email"
            required
            value={formData.email}
            onChange={handleChange}
            placeholder="student@university.edu"
            className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-sm text-white focus:outline-none focus:border-brand-500"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-300 mb-1">Password</label>
          <input
            type="password"
            name="password"
            required
            minLength={8}
            value={formData.password}
            onChange={handleChange}
            placeholder="••••••••"
            className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-sm text-white focus:outline-none focus:border-brand-500"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full btn-gradient py-3 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 mt-2"
        >
          {loading ? 'Processing...' : isRegister ? (
            <><UserPlus className="w-4 h-4" /> Create Account</>
          ) : (
            <><LogIn className="w-4 h-4" /> Sign In</>
          )}
        </button>
      </form>

      <div className="mt-6 text-center text-xs text-slate-400">
        {isRegister ? (
          <span>Already have an account? <button onClick={() => setIsRegister(false)} className="text-brand-400 hover:underline font-semibold">Sign In</button></span>
        ) : (
          <span>Need an account? <button onClick={() => setIsRegister(true)} className="text-brand-400 hover:underline font-semibold">Register</button></span>
        )}
      </div>
    </div>
  );
};

export default LoginPage;
