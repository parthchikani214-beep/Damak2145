import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, MapPin, MessageCircle, ArrowUpRight } from 'lucide-react';
import { BUSINESS_INFO, SERVICES, getWhatsAppUrl } from '../data/business';

export const Footer: React.FC = () => {
  return (
    <footer className="relative border-t border-[#D4AF37]/20 bg-[#080706] pt-16 pb-10 text-[#C9BFB2]">
      <div className="wood-grain-surface pointer-events-none absolute inset-0 opacity-60" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-4">
              <div className="rounded-lg bg-[#F5EFE6] p-1.5 ring-1 ring-[#D4AF37]/50">
                <img
                  src={BUSINESS_INFO.logoPath}
                  alt={BUSINESS_INFO.name}
                  className="h-14 w-14 object-contain"
                />
              </div>
              <div>
                <h3 className="font-display text-2xl font-semibold tracking-wider text-[#F5EFE6]">
                  {BUSINESS_INFO.shortName}
                </h3>
                <p className="text-[11px] tracking-[0.22em] text-[#D4AF37] uppercase">
                  UV Print &amp; Wood Solutions
                </p>
                <p className="mt-0.5 text-[11px] text-[#8F8477]">
                  {BUSINESS_INFO.groupName}
                </p>
              </div>
            </div>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#C9BFB2]">
              Specializing in bespoke UV digital printing on WPC and wooden doors, along with
              precision wooden door, frame, and window manufacturing.
            </p>
          </div>

          {/* Explore Links */}
          <div className="lg:col-span-2">
            <h4 className="mb-4 text-xs font-semibold tracking-[0.22em] text-[#D4AF37] uppercase">
              Navigation
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/" className="transition-colors hover:text-[#F5EFE6]">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/services" className="transition-colors hover:text-[#F5EFE6]">
                  Services
                </Link>
              </li>
              <li>
                <Link to="/catalogue" className="transition-colors hover:text-[#F5EFE6]">
                  Digital Catalogue
                </Link>
              </li>
              <li>
                <Link to="/gallery" className="transition-colors hover:text-[#F5EFE6]">
                  Product Gallery
                </Link>
              </li>
              <li>
                <Link to="/about" className="transition-colors hover:text-[#F5EFE6]">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="transition-colors hover:text-[#F5EFE6]">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Specializations */}
          <div className="lg:col-span-3">
            <h4 className="mb-4 text-xs font-semibold tracking-[0.22em] text-[#D4AF37] uppercase">
              Specializations
            </h4>
            <ul className="space-y-2.5 text-sm">
              {SERVICES.map((svc) => (
                <li key={svc.id}>
                  <Link
                    to={`/services#${svc.id}`}
                    className="transition-colors hover:text-[#F5EFE6]"
                  >
                    {svc.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="lg:col-span-3">
            <h4 className="mb-4 text-xs font-semibold tracking-[0.22em] text-[#D4AF37] uppercase">
              Visit &amp; Connect
            </h4>
            <div className="space-y-3.5 text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF37]" />
                <span>{BUSINESS_INFO.address}</span>
              </div>
              <a
                href={BUSINESS_INFO.phoneHref}
                className="flex items-center gap-3 transition-colors hover:text-[#F5EFE6]"
              >
                <Phone className="h-4 w-4 shrink-0 text-[#D4AF37]" />
                <span>{BUSINESS_INFO.phoneDisplay}</span>
              </a>
              <div className="flex flex-wrap gap-2.5 pt-2">
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/40 bg-[#19120E] px-3.5 py-1.5 text-xs font-medium text-[#F5EFE6] transition-colors hover:border-[#D4AF37] hover:bg-[#D4AF37]/15"
                >
                  <MessageCircle className="h-3.5 w-3.5 text-[#D4AF37]" />
                  <span>WhatsApp</span>
                </a>
                <a
                  href={BUSINESS_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/40 bg-[#19120E] px-3.5 py-1.5 text-xs font-medium text-[#F5EFE6] transition-colors hover:border-[#D4AF37] hover:bg-[#D4AF37]/15"
                >
                  <span>Directions</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#D4AF37]" />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="gold-hairline my-10" />

        <div className="flex flex-col items-center justify-between gap-4 text-xs text-[#8F8477] sm:flex-row">
          <p>
            &copy; {new Date().getFullYear()} {BUSINESS_INFO.name}. All rights reserved.
          </p>
          <p className="tracking-wider uppercase">
            Sannatammanahalli &bull; Katamnallur &bull; Karnataka
          </p>
        </div>
      </div>
    </footer>
  );
};
