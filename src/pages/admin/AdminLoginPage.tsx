import React, { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Lock, Mail, Eye, EyeOff, ShieldCheck, AlertCircle, ArrowLeft } from 'lucide-react';
import { adminApi } from '../../lib/adminApi';
import { BUSINESS_INFO } from '../../data/business';

export const AdminLoginPage: React.FC = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    document.title = 'Administrator Sign In | DAMAK';
    let active = true;
    adminApi
      .getMe()
      .then((res) => {
        if (active && res.authenticated && res.user?.role === 'admin') {
          navigate('/admin', { replace: true });
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      await adminApi.login(email.trim(), password);
      navigate('/admin', { replace: true });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to sign in.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center bg-[#080706] px-4 py-12 text-[#F5EFE6]">
      <div className="wood-grain-surface pointer-events-none absolute inset-0 opacity-70" />

      <div className="relative w-full max-w-md rounded-xl border border-[#D4AF37]/30 bg-[#120D0A]/95 p-8 shadow-[0_32px_90px_rgba(0,0,0,0.9)] backdrop-blur-xl sm:p-10">
        <div className="flex flex-col items-center text-center">
          <div className="rounded-lg bg-[#F5EFE6] p-2 shadow-lg ring-1 ring-[#D4AF37]/50">
            <img
              src={BUSINESS_INFO.logoPath}
              alt={BUSINESS_INFO.name}
              className="h-14 w-14 object-contain"
            />
          </div>
          <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/30 bg-[#19120E] px-3.5 py-1 text-[10px] font-semibold tracking-[0.25em] text-[#D4AF37] uppercase">
            <ShieldCheck className="h-3.5 w-3.5" />
            <span>Private Access Only</span>
          </div>
          <h1 className="mt-4 font-display text-3xl font-medium text-[#F5EFE6]">
            DAMAK Admin Portal
          </h1>
          <p className="mt-1.5 text-xs leading-relaxed text-[#8F8477]">
            Authorized administrator credentials are required to manage products, door designs, and
            catalogue categories.
          </p>
        </div>

        {error && (
          <div
            role="alert"
            className="mt-6 flex items-start gap-2.5 rounded-md border border-red-500/40 bg-red-950/35 px-4 py-3 text-xs text-red-200"
          >
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-400" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-7 space-y-5" autoComplete="off">
          <div>
            <label
              htmlFor="admin-email"
              className="mb-1.5 block text-xs font-medium tracking-wider text-[#C9BFB2] uppercase"
            >
              Administrator Email
            </label>
            <div className="relative">
              <Mail className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#D4AF37]" />
              <input
                id="admin-email"
                type="email"
                required
                autoComplete="username"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@damakwood.com"
                className="w-full rounded-md border border-[#D4AF37]/25 bg-[#080706] py-3 pr-4 pl-10 text-sm text-[#F5EFE6] placeholder-[#8F8477] focus:border-[#D4AF37] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="admin-password"
              className="mb-1.5 block text-xs font-medium tracking-wider text-[#C9BFB2] uppercase"
            >
              Password
            </label>
            <div className="relative">
              <Lock className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#D4AF37]" />
              <input
                id="admin-password"
                type={showPassword ? 'text' : 'password'}
                required
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter administrator password"
                className="w-full rounded-md border border-[#D4AF37]/25 bg-[#080706] py-3 pr-11 pl-10 text-sm text-[#F5EFE6] placeholder-[#8F8477] focus:border-[#D4AF37] focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setShowPassword((p) => !p)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                className="absolute top-1/2 right-3 -translate-y-1/2 text-[#8F8477] hover:text-[#F5EFE6]"
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full rounded-full bg-gradient-to-r from-[#D4AF37] via-[#E5C96D] to-[#B38922] py-3.5 text-xs font-semibold tracking-[0.2em] text-[#080706] uppercase shadow-[0_10px_30px_rgba(212,175,55,0.28)] transition-transform hover:scale-[1.01] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {submitting ? 'Authenticating...' : 'Sign In to Dashboard'}
          </button>
        </form>

        <div className="mt-7 border-t border-[#D4AF37]/15 pt-5 text-center">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-xs text-[#8F8477] transition-colors hover:text-[#D4AF37]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Public Website</span>
          </Link>
        </div>
      </div>
    </div>
  );
};
