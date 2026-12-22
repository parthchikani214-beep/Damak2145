import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Phone, MessageCircle } from 'lucide-react';
import { BUSINESS_INFO, getWhatsAppUrl } from '../data/business';

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/services', label: 'Services' },
  { to: '/catalogue', label: 'Catalogue' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/about', label: 'About Us' },
  { to: '/contact', label: 'Contact' },
];

export const Navbar: React.FC = () => {
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  return (
    <>
      <header
        className={`fixed top-0 right-0 left-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'border-b border-[#D4AF37]/20 bg-[#080706]/88 py-3 backdrop-blur-xl shadow-[0_12px_40px_rgba(0,0,0,0.7)]'
            : 'bg-gradient-to-b from-[#080706]/90 via-[#080706]/45 to-transparent py-5'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Brand Identity */}
          <Link to="/" className="group flex items-center gap-3.5 focus:outline-none">
            <div className="relative overflow-hidden rounded-md bg-[#F5EFE6] p-1 shadow-[0_4px_20px_rgba(0,0,0,0.5)] ring-1 ring-[#D4AF37]/50 transition-transform duration-300 group-hover:scale-105">
              <img
                src={BUSINESS_INFO.logoPath}
                alt={BUSINESS_INFO.name}
                className="h-10 w-10 object-contain sm:h-11 sm:w-11"
              />
            </div>
            <div className="flex flex-col">
              <span className="font-display text-xl font-semibold tracking-[0.14em] text-[#F5EFE6] sm:text-2xl">
                DAMAK
              </span>
              <span className="text-[9px] font-medium tracking-[0.26em] text-[#D4AF37] uppercase sm:text-[10px]">
                UV Print &amp; Wood Solutions
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary Navigation">
            {NAV_LINKS.map((link) => {
              const isActive = location.pathname === link.to;
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`relative py-1.5 text-xs font-medium tracking-[0.18em] uppercase transition-colors duration-300 ${
                    isActive ? 'text-[#D4AF37]' : 'text-[#E3DAD0] hover:text-[#D4AF37]'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-gold-underline"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute right-0 -bottom-0.5 left-0 h-[1.5px] bg-gradient-to-r from-[#D4AF37]/40 via-[#D4AF37] to-[#D4AF37]/40"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Action CTAs */}
          <div className="hidden items-center gap-3 lg:flex">
            <a
              href={BUSINESS_INFO.phoneHref}
              className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/30 bg-[#19120E]/80 px-4 py-2 text-xs font-medium tracking-wider text-[#F5EFE6] transition-all duration-300 hover:border-[#D4AF37] hover:bg-[#D4AF37]/10"
            >
              <Phone className="h-3.5 w-3.5 text-[#D4AF37]" />
              <span>{BUSINESS_INFO.phoneDisplay}</span>
            </a>
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#B38922] px-4 py-2 text-xs font-semibold tracking-wider text-[#080706] uppercase shadow-[0_6px_24px_rgba(212,175,55,0.28)] transition-transform duration-300 hover:scale-[1.03]"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              <span>Enquire</span>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#D4AF37]/30 bg-[#19120E]/80 text-[#F5EFE6] transition-colors hover:border-[#D4AF37] lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5 text-[#D4AF37]" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -18 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-[#080706]/98 px-6 pt-28 pb-10 backdrop-blur-2xl lg:hidden"
          >
            <nav className="flex flex-col gap-3">
              {NAV_LINKS.map((link, idx) => {
                const isActive = location.pathname === link.to;
                return (
                  <motion.div
                    key={link.to}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 * idx, duration: 0.35 }}
                  >
                    <Link
                      to={link.to}
                      className={`block border-b border-[#D4AF37]/15 py-3.5 font-display text-3xl tracking-wide transition-colors ${
                        isActive ? 'text-[#D4AF37]' : 'text-[#F5EFE6] hover:text-[#D4AF37]'
                      }`}
                    >
                      {link.label}
                    </Link>
                  </motion.div>
                );
              })}
            </nav>

            <div className="space-y-3 border-t border-[#D4AF37]/20 pt-6">
              <p className="text-xs tracking-[0.2em] text-[#8F8477] uppercase">
                {BUSINESS_INFO.address}
              </p>
              <div className="grid grid-cols-2 gap-3">
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="flex items-center justify-center gap-2 rounded-full border border-[#D4AF37]/40 bg-[#19120E] py-3 text-xs font-medium tracking-wider text-[#F5EFE6]"
                >
                  <Phone className="h-4 w-4 text-[#D4AF37]" />
                  <span>Call Now</span>
                </a>
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#B38922] py-3 text-xs font-semibold tracking-wider text-[#080706] uppercase"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
