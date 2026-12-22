import React, { useEffect, useState } from 'react';
import { Navigate, Link } from 'react-router-dom';
import { ShieldAlert, LogOut, Loader2 } from 'lucide-react';
import { adminApi, AdminUser } from '../../lib/adminApi';

interface RequireAdminProps {
  children: (actor: AdminUser) => React.ReactNode;
}

export const RequireAdmin: React.FC<RequireAdminProps> = ({ children }) => {
  const [status, setStatus] = useState<'loading' | 'unauthenticated' | 'denied' | 'authorized'>(
    'loading'
  );
  const [user, setUser] = useState<AdminUser | null>(null);

  useEffect(() => {
    let active = true;
    adminApi
      .getMe()
      .then((res) => {
        if (!active) return;
        if (!res.authenticated || !res.user) {
          setStatus('unauthenticated');
          return;
        }
        setUser(res.user);
        if (res.user.role !== 'admin') {
          setStatus('denied');
          return;
        }
        setStatus('authorized');
      })
      .catch(() => {
        if (active) setStatus('unauthenticated');
      });

    return () => {
      active = false;
    };
  }, []);

  if (status === 'loading') {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#080706] text-[#F5EFE6]">
        <Loader2 className="h-8 w-8 animate-spin text-[#D4AF37]" />
        <p className="mt-4 text-xs tracking-[0.25em] text-[#C9BFB2] uppercase">
          Verifying Administrator Session
        </p>
      </div>
    );
  }

  if (status === 'unauthenticated') {
    return <Navigate to="/admin/login" replace />;
  }

  if (status === 'denied') {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#080706] px-4 text-[#F5EFE6]">
        <div className="w-full max-w-md rounded-lg border border-red-500/35 bg-[#120D0A] p-8 text-center shadow-[0_24px_60px_rgba(0,0,0,0.8)]">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-red-500/40 bg-red-500/10 text-red-400">
            <ShieldAlert className="h-7 w-7" />
          </div>
          <h1 className="mt-5 font-display text-3xl text-[#F5EFE6]">Access Denied</h1>
          <p className="mt-2 text-sm text-[#C9BFB2]">
            Signed-in account <span className="text-[#F5EFE6]">{user?.email}</span> does not have
            administrator permissions.
          </p>
          <div className="mt-6 flex flex-col gap-3">
            <button
              type="button"
              onClick={async () => {
                await adminApi.logout().catch(() => {});
                window.location.href = '/admin/login';
              }}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#D4AF37] px-6 py-3 text-xs font-semibold tracking-[0.18em] text-[#080706] uppercase"
            >
              <LogOut className="h-4 w-4" />
              <span>Sign Out</span>
            </button>
            <Link
              to="/"
              className="rounded-full border border-[#D4AF37]/30 px-6 py-2.5 text-xs tracking-wider text-[#C9BFB2] hover:text-[#F5EFE6]"
            >
              Return to Public Website
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return <>{user ? children(user) : null}</>;
};
