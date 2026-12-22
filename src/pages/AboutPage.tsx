import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Layers, Sparkles, Frame, Compass } from 'lucide-react';
import { BUSINESS_INFO } from '../data/business';
import { SectionHeading } from '../components/SectionHeading';
import { Reveal } from '../components/Reveal';
import { ParallaxImage } from '../components/ParallaxImage';
import { TiltCard } from '../components/TiltCard';

interface AboutPageProps {
  onOpenEnquiry: (subject: string) => void;
}

const PILLARS = [
  {
    icon: Sparkles,
    title: 'UV Digital Door Artistry',
    text: 'We specialize in crisp UV digital printing directly on WPC and wooden door panels, allowing expressive botanical, geometric, and devotional designs to become part of the door surface.',
  },
  {
    icon: Layers,
    title: 'Door Manufacturing & Finishing',
    text: 'From modern WPC doors to handcrafted wooden doors, we oversee surface preparation, detailing, and finishing with disciplined attention to tone and grain.',
  },
  {
    icon: Frame,
    title: 'Custom Wooden Frames & Windows',
    text: 'Beyond doors, we manufacture custom wooden frames and wooden windows to match architectural openings cleanly, creating visual harmony across every room.',
  },
  {
    icon: Compass,
    title: 'Tailored Project Guidance',
    text: 'Whether for a single residence entrance or a complete home build, our team assists homeowners, builders, and interior designers with design selection and custom orders.',
  },
];

export const AboutPage: React.FC<AboutPageProps> = ({ onOpenEnquiry }) => {
  return (
    <div className="bg-[#080706] pt-28 pb-24">
      {/* Header & Hero Image */}
      <section className="relative border-b border-[#D4AF37]/15 pb-20">
        <div className="wood-grain-surface pointer-events-none absolute inset-0 opacity-60" />
        <div className="relative mx-auto max-w-7xl px-4 pt-8 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="About Us"
            title="DAMAK UV PRINT & WOOD SOLUTIONS"
            description="A dedicated woodcraft and UV digital printing enterprise under the Sri Vijayalakshmi Group, committed to refined doors, custom wooden frames, and wooden windows."
          />

          <div className="mt-12 grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-7">
              <Reveal>
                <ParallaxImage
                  src="/images/showcase/about-craftsmanship.jpg"
                  alt="DAMAK woodworking and custom frame manufacturing atelier"
                  aspectClassName="aspect-[16/10]"
                  intensity={28}
                />
              </Reveal>
            </div>
            <div className="lg:col-span-5">
              <Reveal delay={0.1}>
                <div className="mb-6 inline-flex items-center gap-3.5 rounded-lg border border-[#D4AF37]/25 bg-[#120D0A] p-3">
                  <div className="rounded bg-[#F5EFE6] p-1.5">
                    <img
                      src={BUSINESS_INFO.logoPath}
                      alt={BUSINESS_INFO.name}
                      className="h-12 w-12 object-contain"
                    />
                  </div>
                  <div>
                    <p className="font-display text-xl text-[#F5EFE6]">{BUSINESS_INFO.shortName}</p>
                    <p className="text-[11px] tracking-[0.2em] text-[#D4AF37] uppercase">
                      {BUSINESS_INFO.groupName}
                    </p>
                  </div>
                </div>

                <h2 className="font-display text-3xl font-medium text-[#F5EFE6] sm:text-4xl">
                  Craftsmanship Rooted in Function &amp; Design
                </h2>
                <p className="mt-4 text-base leading-relaxed text-[#C9BFB2]">
                  Located at {BUSINESS_INFO.address}, {BUSINESS_INFO.name} brings together modern
                  UV digital printing technology and traditional timber fabrication under one roof.
                </p>
                <p className="mt-4 text-base leading-relaxed text-[#C9BFB2]">
                  Our core specializations span UV digital printing on WPC and wooden doors, wooden
                  door manufacturing and finishing, custom wooden frame manufacturing, and wooden
                  window manufacturing. By handling both artistic finishing and structural woodwork,
                  we help create cohesive, distinctive entrances and interiors.
                </p>

                <div className="mt-8 flex flex-wrap gap-3.5">
                  <button
                    type="button"
                    onClick={() => onOpenEnquiry('General Business Enquiry')}
                    className="rounded-full bg-gradient-to-r from-[#D4AF37] to-[#B38922] px-7 py-3 text-xs font-semibold tracking-[0.18em] text-[#080706] uppercase transition-transform hover:scale-[1.03]"
                  >
                    Connect With Us
                  </button>
                  <Link
                    to="/catalogue"
                    className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/40 bg-[#120D0A] px-6 py-3 text-xs font-medium tracking-[0.16em] text-[#F5EFE6] uppercase hover:border-[#D4AF37] hover:text-[#D4AF37]"
                  >
                    <span>View Catalogue</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Four Pillars */}
      <section className="bg-[#120D0A] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Our Philosophy"
            title="What Defines Our Work"
            align="center"
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PILLARS.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <Reveal key={pillar.title} delay={0.07 * idx}>
                  <TiltCard className="flex h-full flex-col justify-between rounded-md border border-[#D4AF37]/20 bg-[#19120E] p-6">
                    <div>
                      <div className="flex h-12 w-12 items-center justify-center rounded-md border border-[#D4AF37]/30 bg-[#080706] text-[#D4AF37]">
                        <Icon className="h-5 w-5" />
                      </div>
                      <h3 className="mt-5 font-display text-2xl font-medium text-[#F5EFE6]">
                        {pillar.title}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-[#C9BFB2]">
                        {pillar.text}
                      </p>
                    </div>
                  </TiltCard>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};
