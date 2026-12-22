import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  ArrowRight,
  Phone,
  MessageCircle,
  MapPin,
  Sparkles,
  Layers,
  Frame,
  Maximize2,
  ArrowUpRight,
} from 'lucide-react';
import { BUSINESS_INFO, SERVICES, getWhatsAppUrl } from '../data/business';
import { CATALOGUE_ITEMS, CatalogueItem } from '../data/catalogue';
import { fetchPublicCatalogue } from '../lib/publicApi';
import { GALLERY_ITEMS } from '../data/gallery';
import { SectionHeading } from '../components/SectionHeading';
import { Reveal } from '../components/Reveal';
import { TiltCard } from '../components/TiltCard';
import { ParallaxImage } from '../components/ParallaxImage';
import { Lightbox, LightboxSlide } from '../components/Lightbox';

interface HomePageProps {
  onOpenEnquiry: (subject: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onOpenEnquiry }) => {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const heroImageY = useTransform(heroScroll, [0, 1], ['0%', '22%']);
  const heroImageScale = useTransform(heroScroll, [0, 1], [1.02, 1.15]);
  const heroTextY = useTransform(heroScroll, [0, 1], ['0%', '35%']);
  const heroOpacity = useTransform(heroScroll, [0, 0.75], [1, 0]);

  const [catalogueItems, setCatalogueItems] = useState<CatalogueItem[]>(CATALOGUE_ITEMS);

  useEffect(() => {
    let active = true;
    fetchPublicCatalogue().then((data) => {
      if (active) setCatalogueItems(data.products);
    });
    return () => {
      active = false;
    };
  }, []);

  const featuredDesigns = catalogueItems.filter((item) => item.featured).slice(0, 8);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const lightboxSlides: LightboxSlide[] = featuredDesigns.map((d) => ({
    id: d.id,
    title: d.name,
    code: d.code,
    category: d.category,
    subtitle: `${d.surface} — UV Digital Catalogue Reference ${d.code}`,
    image: d.image,
  }));

  return (
    <div className="overflow-x-hidden">
      {/* 1. FULL-SCREEN LUXURY HERO */}
      <section
        ref={heroRef}
        className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#080706] pt-20"
      >
        {/* Parallax Hero Background Image */}
        <motion.div
          style={{ y: heroImageY, scale: heroImageScale }}
          className="absolute inset-0 will-change-transform"
        >
          <img
            src="/images/showcase/hero-door.jpg"
            alt="Luxury dark walnut entrance door with metallic gold UV digital printing"
            className="h-full w-full object-cover object-center brightness-[0.78]"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#080706]/85 via-[#080706]/45 to-[#080706]" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#080706]/90 via-[#080706]/50 to-transparent" />
        </motion.div>

        {/* Subtle Architectural Gold Frame Lines */}
        <div className="pointer-events-none absolute inset-6 hidden border border-[#D4AF37]/15 sm:block lg:inset-10" />

        {/* Hero Typography & CTAs */}
        <motion.div
          style={{ y: heroTextY, opacity: heroOpacity }}
          className="relative z-10 mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8"
        >
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="mb-6 inline-flex items-center gap-3 rounded-full border border-[#D4AF37]/35 bg-[#120D0A]/80 px-4 py-1.5 backdrop-blur-md"
            >
              <Sparkles className="h-3.5 w-3.5 text-[#D4AF37]" />
              <span className="text-[11px] font-medium tracking-[0.26em] text-[#D4AF37] uppercase">
                {BUSINESS_INFO.name}
              </span>
            </motion.div>

            <div className="overflow-hidden">
              <motion.h1
                initial={{ y: '100%', opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.9, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="font-display text-5xl leading-[1.03] font-medium tracking-tight text-[#F5EFE6] sm:text-7xl lg:text-[5.5rem]"
              >
                Transforming Wood{' '}
                <span className="gold-gradient-text italic">Into Art.</span>
              </motion.h1>
            </div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 max-w-2xl text-base leading-relaxed text-[#E3DAD0] sm:text-xl"
            >
              {BUSINESS_INFO.subtitle}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.85 }}
              className="mt-10 flex flex-wrap items-center gap-4"
            >
              <Link
                to="/catalogue"
                className="group inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-[#D4AF37] via-[#E5C96D] to-[#B38922] px-8 py-4 text-xs font-semibold tracking-[0.2em] text-[#080706] uppercase shadow-[0_14px_38px_rgba(212,175,55,0.32)] transition-all duration-300 hover:scale-[1.03]"
              >
                <span>Explore Our Collection</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>

              <Link
                to="/contact"
                className="inline-flex items-center gap-3 rounded-full border border-[#D4AF37]/45 bg-[#120D0A]/75 px-8 py-4 text-xs font-semibold tracking-[0.2em] text-[#F5EFE6] uppercase backdrop-blur-md transition-all duration-300 hover:border-[#D4AF37] hover:bg-[#D4AF37]/15"
              >
                <span>Contact Us</span>
              </Link>
            </motion.div>
          </div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-[10px] tracking-[0.3em] text-[#C9BFB2] uppercase">Scroll</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
            className="h-8 w-[1px] bg-gradient-to-b from-[#D4AF37] to-transparent"
          />
        </motion.div>
      </section>

      {/* 2. BRAND PILLARS BAND */}
      <section className="relative border-y border-[#D4AF37]/15 bg-[#120D0A] py-10">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:grid-cols-3 sm:px-6 lg:px-8">
          <Reveal delay={0.05} className="flex items-start gap-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md border border-[#D4AF37]/30 bg-[#19120E] text-[#D4AF37]">
              <Sparkles className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-display text-xl text-[#F5EFE6]">UV Digital Artistry</h3>
              <p className="mt-1 text-xs leading-relaxed text-[#C9BFB2]">
                High-definition UV digital printing applied onto WPC and wooden door panels.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.12} className="flex items-start gap-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md border border-[#D4AF37]/30 bg-[#19120E] text-[#D4AF37]">
              <Layers className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-display text-xl text-[#F5EFE6]">Doors &amp; Finishes</h3>
              <p className="mt-1 text-xs leading-relaxed text-[#C9BFB2]">
                Curated WPC doors and handcrafted wooden door manufacturing and finishing.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.19} className="flex items-start gap-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md border border-[#D4AF37]/30 bg-[#19120E] text-[#D4AF37]">
              <Frame className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-display text-xl text-[#F5EFE6]">Frames &amp; Windows</h3>
              <p className="mt-1 text-xs leading-relaxed text-[#C9BFB2]">
                Custom wooden frame and wooden window manufacturing tailored to your spaces.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 3. CORE SERVICES (A - E) */}
      <section className="relative bg-[#080706] py-24 sm:py-32">
        <div className="wood-grain-surface pointer-events-none absolute inset-0 opacity-70" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeading
              eyebrow="Our Craft & Services"
              title="Architectural Wood & UV Print Solutions"
              description="Five specialized divisions uniting precision timber manufacturing with high-definition digital surface artistry."
            />
            <Link
              to="/services"
              className="inline-flex items-center gap-2 self-start text-xs font-semibold tracking-[0.2em] text-[#D4AF37] uppercase transition-colors hover:text-[#F5EFE6] lg:self-end"
            >
              <span>View All Services</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-16 space-y-24">
            {SERVICES.map((svc, idx) => {
              const reversed = idx % 2 === 1;
              return (
                <div
                  key={svc.id}
                  id={svc.id}
                  className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16"
                >
                  <div className={`lg:col-span-6 ${reversed ? 'lg:order-2' : ''}`}>
                    <Reveal>
                      <ParallaxImage
                        src={svc.image}
                        alt={svc.title}
                        aspectClassName="aspect-[4/3]"
                        intensity={34}
                      />
                    </Reveal>
                  </div>

                  <div className={`lg:col-span-6 ${reversed ? 'lg:order-1' : ''}`}>
                    <Reveal delay={0.1}>
                      <div className="flex items-center gap-3">
                        <span className="font-mono-code text-xs font-medium tracking-widest text-[#D4AF37]">
                          {svc.code}
                        </span>
                        <span className="h-[1px] w-10 bg-[#D4AF37]/50" />
                        <span className="text-xs tracking-[0.2em] text-[#8F8477] uppercase">
                          Specialization
                        </span>
                      </div>

                      <h3 className="mt-4 font-display text-4xl font-medium text-[#F5EFE6] sm:text-5xl">
                        {svc.title}
                      </h3>
                      <p className="mt-2 font-display text-xl italic text-[#D4AF37]">
                        {svc.tagline}
                      </p>
                      <p className="mt-5 text-base leading-relaxed text-[#C9BFB2]">
                        {svc.description}
                      </p>

                      <ul className="mt-6 space-y-2.5">
                        {svc.highlights.map((hl) => (
                          <li
                            key={hl}
                            className="flex items-start gap-3 text-sm text-[#E3DAD0]"
                          >
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D4AF37]" />
                            <span>{hl}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="mt-8 flex flex-wrap items-center gap-4">
                        <button
                          type="button"
                          onClick={() => onOpenEnquiry(svc.title)}
                          className="inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#B38922] px-6 py-3 text-xs font-semibold tracking-[0.18em] text-[#080706] uppercase shadow-[0_10px_28px_rgba(212,175,55,0.25)] transition-transform hover:scale-[1.03]"
                        >
                          <MessageCircle className="h-4 w-4" />
                          <span>Enquire Now</span>
                        </button>
                        {svc.catalogueCategory && (
                          <Link
                            to={`/catalogue?category=${encodeURIComponent(svc.catalogueCategory)}`}
                            className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/35 bg-[#120D0A] px-6 py-3 text-xs font-medium tracking-[0.16em] text-[#F5EFE6] uppercase transition-colors hover:border-[#D4AF37] hover:text-[#D4AF37]"
                          >
                            <span>Browse Designs</span>
                            <ArrowUpRight className="h-4 w-4" />
                          </Link>
                        )}
                      </div>
                    </Reveal>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. SIGNATURE DIGITAL PRINTING CATALOGUE PREVIEW */}
      <section className="relative border-t border-[#D4AF37]/15 bg-[#120D0A] py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeading
              eyebrow="Digital Printing Catalogue"
              title="Signature Door Editions"
              description="Explore our curated UV digital WPC prints, micro-coated architectural panels, and Lamart wood-finish designs."
            />
            <Link
              to="/catalogue"
              className="inline-flex items-center gap-2.5 self-start rounded-full border border-[#D4AF37]/50 bg-[#19120E] px-6 py-3 text-xs font-semibold tracking-[0.18em] text-[#D4AF37] uppercase transition-all hover:bg-[#D4AF37] hover:text-[#080706] lg:self-end"
            >
              <span>Full Catalogue ({catalogueItems.length} Designs)</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-14 grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4 lg:gap-7">
            {featuredDesigns.map((design, idx) => (
              <Reveal key={design.id} delay={0.05 * idx}>
                <TiltCard
                  onClick={() => setLightboxIndex(idx)}
                  className="group cursor-pointer overflow-hidden rounded-md border border-[#D4AF37]/20 bg-[#19120E] p-3"
                >
                  <div className="relative aspect-[9/16] overflow-hidden rounded-sm bg-[#080706]">
                    <img
                      src={design.image}
                      alt={`${design.code} - ${design.name}`}
                      loading="lazy"
                      className="h-full w-full object-contain transition-transform duration-700 group-hover:scale-[1.04]"
                    />
                    <div className="absolute inset-0 flex items-center justify-center bg-[#080706]/55 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37] bg-[#120D0A]/90 px-3.5 py-1.5 text-[11px] font-medium tracking-wider text-[#F5EFE6] uppercase">
                        <Maximize2 className="h-3.5 w-3.5 text-[#D4AF37]" />
                        <span>Inspect</span>
                      </span>
                    </div>
                  </div>
                  <div className="mt-3 flex items-center justify-between gap-2 px-1">
                    <span className="font-mono-code text-xs font-medium text-[#D4AF37]">
                      {design.code}
                    </span>
                    <span className="truncate text-[10px] tracking-wider text-[#8F8477] uppercase">
                      {design.surface}
                    </span>
                  </div>
                  <h3 className="mt-1 truncate px-1 font-display text-lg text-[#F5EFE6]">
                    {design.name}
                  </h3>
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. PRODUCT GALLERY HIGHLIGHT */}
      <section className="relative border-t border-[#D4AF37]/15 bg-[#080706] py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Product Gallery"
            title="Curated Spaces & Finishes"
            description="A visual showcase across UV printed doors, WPC doors, solid wooden doors, custom wooden frames, and wooden windows."
            align="center"
          />

          <div className="mt-14 grid gap-6 md:grid-cols-12">
            {GALLERY_ITEMS.slice(0, 5).map((item, idx) => {
              const spanClass =
                idx === 0 || idx === 2 ? 'md:col-span-7' : 'md:col-span-5';
              return (
                <Reveal key={item.id} delay={0.07 * idx} className={spanClass}>
                  <Link to="/gallery" className="block h-full">
                    <TiltCard className="group relative h-80 overflow-hidden rounded-md border border-[#D4AF37]/20 bg-[#120D0A] sm:h-96">
                      <img
                        src={item.image}
                        alt={item.title}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#080706] via-[#080706]/30 to-transparent" />
                      <div className="absolute right-0 bottom-0 left-0 p-6">
                        <span className="text-[11px] font-medium tracking-[0.22em] text-[#D4AF37] uppercase">
                          {item.category}
                        </span>
                        <h3 className="mt-1.5 font-display text-2xl font-medium text-[#F5EFE6] sm:text-3xl">
                          {item.title}
                        </h3>
                      </div>
                    </TiltCard>
                  </Link>
                </Reveal>
              );
            })}
          </div>

          <div className="mt-12 text-center">
            <Link
              to="/gallery"
              className="inline-flex items-center gap-3 rounded-full border border-[#D4AF37]/45 bg-[#120D0A] px-8 py-3.5 text-xs font-semibold tracking-[0.2em] text-[#F5EFE6] uppercase transition-all hover:border-[#D4AF37] hover:bg-[#D4AF37]/15"
            >
              <span>Explore Full Product Gallery</span>
              <ArrowRight className="h-4 w-4 text-[#D4AF37]" />
            </Link>
          </div>
        </div>
      </section>

      {/* 6. ABOUT PREVIEW */}
      <section className="relative border-t border-[#D4AF37]/15 bg-[#120D0A] py-24 sm:py-32">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <Reveal>
              <ParallaxImage
                src="/images/showcase/about-craftsmanship.jpg"
                alt="DAMAK woodworking and UV surface finishing atelier"
                aspectClassName="aspect-[16/10]"
                intensity={28}
              />
            </Reveal>
          </div>
          <div className="lg:col-span-6">
            <SectionHeading
              eyebrow="About DAMAK"
              title="Where Precision Timber Meets Digital Art."
            />
            <Reveal delay={0.1}>
              <p className="mt-6 text-base leading-relaxed text-[#C9BFB2]">
                {BUSINESS_INFO.name}, part of the {BUSINESS_INFO.groupName}, is dedicated to
                elevating residential and commercial architecture through bespoke UV digital printing
                on WPC and wooden doors alongside custom-manufactured wooden doors, frames, and
                windows.
              </p>
              <p className="mt-4 text-base leading-relaxed text-[#C9BFB2]">
                Every piece is approached with attention to structural alignment, tactile wood
                character, and expressive surface design—delivering dependable craftsmanship built
                for lasting beauty.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2.5 rounded-full border border-[#D4AF37]/45 bg-[#19120E] px-7 py-3.5 text-xs font-semibold tracking-[0.18em] text-[#F5EFE6] uppercase transition-all hover:border-[#D4AF37] hover:text-[#D4AF37]"
                >
                  <span>Our Story &amp; Craft</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 7. CONTACT & SHOWROOM CTA BAND */}
      <section className="relative border-t border-[#D4AF37]/20 bg-[#080706] py-24">
        <div className="wood-grain-surface pointer-events-none absolute inset-0" />
        <div className="relative mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Visit & Enquire"
            title="Begin Your Custom Door & Woodwork Project"
            description={BUSINESS_INFO.address}
            align="center"
          />
          <Reveal delay={0.12} className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <a
              href={BUSINESS_INFO.phoneHref}
              className="inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#B38922] px-7 py-3.5 text-xs font-semibold tracking-[0.18em] text-[#080706] uppercase shadow-[0_12px_32px_rgba(212,175,55,0.28)] transition-transform hover:scale-[1.03]"
            >
              <Phone className="h-4 w-4" />
              <span>Call {BUSINESS_INFO.phoneDisplay}</span>
            </a>
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 rounded-full border border-[#D4AF37]/45 bg-[#19120E] px-7 py-3.5 text-xs font-semibold tracking-[0.18em] text-[#F5EFE6] uppercase transition-colors hover:border-[#D4AF37] hover:bg-[#D4AF37]/15"
            >
              <MessageCircle className="h-4 w-4 text-[#D4AF37]" />
              <span>WhatsApp Enquiry</span>
            </a>
            <a
              href={BUSINESS_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 rounded-full border border-[#D4AF37]/30 bg-[#120D0A] px-7 py-3.5 text-xs font-semibold tracking-[0.18em] text-[#C9BFB2] uppercase transition-colors hover:border-[#D4AF37] hover:text-[#F5EFE6]"
            >
              <MapPin className="h-4 w-4 text-[#D4AF37]" />
              <span>Google Maps</span>
            </a>
          </Reveal>
        </div>
      </section>

      <Lightbox
        slides={lightboxSlides}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={(idx) => setLightboxIndex(idx)}
        onEnquire={(slide) => {
          setLightboxIndex(null);
          onOpenEnquiry(
            slide.code ? `Catalogue Design ${slide.code} (${slide.title})` : slide.title
          );
        }}
      />
    </div>
  );
};
