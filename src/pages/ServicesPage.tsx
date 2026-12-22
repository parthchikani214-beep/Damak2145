import React from 'react';
import { Link } from 'react-router-dom';
import { MessageCircle, ArrowUpRight, Phone } from 'lucide-react';
import { BUSINESS_INFO, SERVICES } from '../data/business';
import { SectionHeading } from '../components/SectionHeading';
import { Reveal } from '../components/Reveal';
import { ParallaxImage } from '../components/ParallaxImage';

interface ServicesPageProps {
  onOpenEnquiry: (subject: string) => void;
}

export const ServicesPage: React.FC<ServicesPageProps> = ({ onOpenEnquiry }) => {
  return (
    <div className="bg-[#080706] pt-28 pb-24">
      {/* Page Header */}
      <section className="relative border-b border-[#D4AF37]/15 pb-16">
        <div className="wood-grain-surface pointer-events-none absolute inset-0 opacity-60" />
        <div className="relative mx-auto max-w-7xl px-4 pt-8 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Our Specializations"
            title="Doors, UV Printing, Frames & Windows"
            description="Every division at DAMAK UV PRINT & WOOD SOLUTIONS combines natural timber craftsmanship with modern precision finishing."
          />

          {/* Quick Jump Pills */}
          <div className="mt-10 flex flex-wrap gap-3">
            {SERVICES.map((svc) => (
              <a
                key={svc.id}
                href={`#${svc.id}`}
                className="rounded-full border border-[#D4AF37]/30 bg-[#120D0A] px-4 py-2 text-xs font-medium tracking-wider text-[#E3DAD0] transition-colors hover:border-[#D4AF37] hover:text-[#D4AF37]"
              >
                {svc.code}. {svc.title}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Detailed Service Sections A-E */}
      <div className="divide-y divide-[#D4AF37]/15">
        {SERVICES.map((svc, idx) => {
          const isAlt = idx % 2 === 1;
          return (
            <section
              key={svc.id}
              id={svc.id}
              className={`scroll-mt-24 py-20 sm:py-28 ${
                isAlt ? 'bg-[#120D0A]' : 'bg-[#080706]'
              }`}
            >
              <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-8">
                <div className={`lg:col-span-6 ${isAlt ? 'lg:order-2' : ''}`}>
                  <Reveal>
                    <ParallaxImage
                      src={svc.image}
                      alt={svc.title}
                      aspectClassName="aspect-[4/3]"
                      intensity={32}
                    />
                  </Reveal>
                </div>

                <div className={`lg:col-span-6 ${isAlt ? 'lg:order-1' : ''}`}>
                  <Reveal delay={0.1}>
                    <div className="flex items-center gap-3">
                      <span className="font-mono-code rounded border border-[#D4AF37]/35 bg-[#19120E] px-2.5 py-1 text-xs font-semibold text-[#D4AF37]">
                        {svc.code}
                      </span>
                      <span className="text-xs font-medium tracking-[0.22em] text-[#8F8477] uppercase">
                        Service Division
                      </span>
                    </div>

                    <h2 className="mt-5 font-display text-4xl font-medium text-[#F5EFE6] sm:text-5xl">
                      {svc.title}
                    </h2>
                    <p className="mt-2 font-display text-xl italic text-[#D4AF37]">
                      {svc.tagline}
                    </p>
                    <p className="mt-5 text-base leading-relaxed text-[#C9BFB2]">
                      {svc.description}
                    </p>

                    <div className="mt-7 rounded-lg border border-[#D4AF37]/20 bg-[#19120E]/70 p-5">
                      <h3 className="text-xs font-semibold tracking-[0.2em] text-[#D4AF37] uppercase">
                        What We Offer
                      </h3>
                      <ul className="mt-3 space-y-2.5">
                        {svc.highlights.map((item) => (
                          <li key={item} className="flex items-start gap-3 text-sm text-[#E3DAD0]">
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D4AF37]" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-8 flex flex-wrap items-center gap-3.5">
                      <button
                        type="button"
                        onClick={() => onOpenEnquiry(svc.title)}
                        className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#B38922] px-6 py-3 text-xs font-semibold tracking-[0.18em] text-[#080706] uppercase shadow-[0_8px_24px_rgba(212,175,55,0.28)] transition-transform hover:scale-[1.03]"
                      >
                        <MessageCircle className="h-4 w-4" />
                        <span>Enquire for {svc.title}</span>
                      </button>

                      {svc.catalogueCategory && (
                        <Link
                          to={`/catalogue?category=${encodeURIComponent(svc.catalogueCategory)}`}
                          className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/40 bg-[#19120E] px-6 py-3 text-xs font-medium tracking-[0.16em] text-[#F5EFE6] uppercase transition-colors hover:border-[#D4AF37] hover:text-[#D4AF37]"
                        >
                          <span>View Catalogue</span>
                          <ArrowUpRight className="h-4 w-4" />
                        </Link>
                      )}

                      <a
                        href={BUSINESS_INFO.phoneHref}
                        className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/25 px-5 py-3 text-xs font-medium text-[#C9BFB2] transition-colors hover:border-[#D4AF37] hover:text-[#F5EFE6]"
                      >
                        <Phone className="h-3.5 w-3.5 text-[#D4AF37]" />
                        <span>{BUSINESS_INFO.phoneDisplay}</span>
                      </a>
                    </div>
                  </Reveal>
                </div>
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
};
