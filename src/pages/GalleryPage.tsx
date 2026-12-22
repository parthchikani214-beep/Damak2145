import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Maximize2 } from 'lucide-react';
import {
  GALLERY_CATEGORIES,
  GALLERY_ITEMS,
  GalleryCategory,
} from '../data/gallery';
import { SectionHeading } from '../components/SectionHeading';
import { TiltCard } from '../components/TiltCard';
import { Lightbox, LightboxSlide } from '../components/Lightbox';

interface GalleryPageProps {
  onOpenEnquiry: (subject: string) => void;
}

export const GalleryPage: React.FC<GalleryPageProps> = ({ onOpenEnquiry }) => {
  const [selectedCategory, setSelectedCategory] = useState<GalleryCategory>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filtered = useMemo(() => {
    if (selectedCategory === 'All') return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((g) => g.category === selectedCategory);
  }, [selectedCategory]);

  const lightboxSlides: LightboxSlide[] = filtered.map((g) => ({
    id: g.id,
    title: g.title,
    code: g.refCode,
    category: g.category,
    subtitle: g.description,
    image: g.image,
  }));

  return (
    <div className="min-h-screen bg-[#080706] pt-28 pb-24">
      <section className="relative border-b border-[#D4AF37]/15 pb-12">
        <div className="wood-grain-surface pointer-events-none absolute inset-0 opacity-60" />
        <div className="relative mx-auto max-w-7xl px-4 pt-8 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Product Gallery"
            title="Doors, Frames & Windows in Detail"
            description="Explore finished pieces and studio compositions spanning UV printed doors, WPC doors, wooden doors, custom wooden frames, and wooden windows."
          />

          <div className="mt-10 flex flex-wrap gap-2.5">
            {GALLERY_CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`relative rounded-full px-4 py-2 text-xs font-medium tracking-wider transition-colors ${
                    active
                      ? 'text-[#080706]'
                      : 'border border-[#D4AF37]/25 bg-[#120D0A] text-[#C9BFB2] hover:border-[#D4AF37] hover:text-[#F5EFE6]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="gallery-active-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#B38922]"
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Editorial Large-Format Grid */}
      <section className="mx-auto max-w-7xl px-4 pt-12 sm:px-6 lg:px-8">
        <div className="grid gap-7 md:grid-cols-12">
          {filtered.map((item, idx) => {
            const colSpan =
              item.aspect === 'wide'
                ? 'md:col-span-7'
                : item.aspect === 'square'
                ? 'md:col-span-5'
                : 'md:col-span-4';

            const heightClass =
              item.aspect === 'portrait' ? 'h-[430px]' : 'h-[360px] sm:h-[420px]';

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: Math.min(idx * 0.05, 0.3) }}
                className={colSpan}
              >
                <TiltCard
                  onClick={() => setLightboxIndex(idx)}
                  className={`group relative cursor-pointer overflow-hidden rounded-md border border-[#D4AF37]/25 bg-[#120D0A] ${heightClass}`}
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className={`h-full w-full transition-transform duration-700 group-hover:scale-105 ${
                      item.aspect === 'portrait'
                        ? 'bg-[#080706] object-contain p-3'
                        : 'object-cover'
                    }`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#080706] via-[#080706]/35 to-transparent" />

                  <div className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-full border border-[#D4AF37]/40 bg-[#080706]/80 text-[#D4AF37] opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    <Maximize2 className="h-4 w-4" />
                  </div>

                  <div className="absolute right-0 bottom-0 left-0 p-6">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-[11px] font-medium tracking-[0.22em] text-[#D4AF37] uppercase">
                        {item.category}
                      </span>
                      {item.refCode && (
                        <span className="font-mono-code rounded border border-[#D4AF37]/30 bg-[#080706]/80 px-2 py-0.5 text-[11px] text-[#F5EFE6]">
                          {item.refCode}
                        </span>
                      )}
                    </div>
                    <h3 className="mt-1.5 font-display text-2xl font-medium text-[#F5EFE6] sm:text-3xl">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#C9BFB2]">
                      {item.description}
                    </p>
                  </div>
                </TiltCard>
              </motion.div>
            );
          })}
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
            slide.code ? `${slide.title} (${slide.code})` : slide.title
          );
        }}
      />
    </div>
  );
};
