import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, MessageCircle, Sparkles } from 'lucide-react';
import { getWhatsAppUrl } from '../data/business';

export interface LightboxSlide {
  id: string;
  title: string;
  code?: string;
  category: string;
  subtitle?: string;
  image: string;
}

interface LightboxProps {
  slides: LightboxSlide[];
  activeIndex: number | null;
  onClose: () => void;
  onNavigate: (newIndex: number) => void;
  onEnquire?: (slide: LightboxSlide) => void;
}

export const Lightbox: React.FC<LightboxProps> = ({
  slides,
  activeIndex,
  onClose,
  onNavigate,
  onEnquire,
}) => {
  const isOpen = activeIndex !== null && slides[activeIndex] !== undefined;
  const activeSlide = isOpen ? slides[activeIndex] : null;

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onNavigate((activeIndex + 1) % slides.length);
      if (e.key === 'ArrowLeft') onNavigate((activeIndex - 1 + slides.length) % slides.length);
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, activeIndex, slides.length, onClose, onNavigate]);

  return (
    <AnimatePresence>
      {isOpen && activeSlide && activeIndex !== null && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-[#050403]/95 p-4 backdrop-blur-xl sm:p-8"
        >
          {/* Close Button */}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close lightbox"
            className="absolute top-5 right-5 z-20 inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#D4AF37]/40 bg-[#19120E] text-[#F5EFE6] transition-colors hover:border-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#080706]"
          >
            <X className="h-5 w-5" />
          </button>

          {/* Prev Button */}
          {slides.length > 1 && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onNavigate((activeIndex - 1 + slides.length) % slides.length);
              }}
              aria-label="Previous image"
              className="absolute left-3 z-20 inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#D4AF37]/30 bg-[#19120E]/90 text-[#F5EFE6] transition-all hover:border-[#D4AF37] hover:scale-105 sm:left-6"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
          )}

          {/* Next Button */}
          {slides.length > 1 && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onNavigate((activeIndex + 1) % slides.length);
              }}
              aria-label="Next image"
              className="absolute right-3 z-20 inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#D4AF37]/30 bg-[#19120E]/90 text-[#F5EFE6] transition-all hover:border-[#D4AF37] hover:scale-105 sm:right-6"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          )}

          {/* Main Lightbox Card */}
          <motion.div
            key={activeSlide.id}
            initial={{ opacity: 0, scale: 0.94, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="grid max-h-[90vh] w-full max-w-5xl overflow-hidden rounded-lg border border-[#D4AF37]/30 bg-[#120D0A] shadow-[0_30px_90px_rgba(0,0,0,0.95)] lg:grid-cols-12"
          >
            {/* Image Stage */}
            <div className="relative flex max-h-[60vh] items-center justify-center bg-[#080706] p-4 sm:p-6 lg:col-span-7 lg:max-h-[82vh]">
              <img
                src={activeSlide.image}
                alt={activeSlide.title}
                className="max-h-[54vh] w-auto rounded-sm object-contain shadow-[0_18px_50px_rgba(0,0,0,0.85)] ring-1 ring-[#D4AF37]/25 lg:max-h-[75vh]"
              />
            </div>

            {/* Details Panel */}
            <div className="flex flex-col justify-between border-t border-[#D4AF37]/15 p-6 sm:p-8 lg:col-span-5 lg:border-t-0 lg:border-l">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full border border-[#D4AF37]/35 bg-[#D4AF37]/10 px-3 py-1 text-[11px] font-medium tracking-[0.18em] text-[#D4AF37] uppercase">
                    {activeSlide.category}
                  </span>
                  {activeSlide.code && (
                    <span className="font-mono-code rounded-full border border-[#F5EFE6]/15 bg-[#19120E] px-3 py-1 text-xs font-medium text-[#F5EFE6]">
                      Ref: {activeSlide.code}
                    </span>
                  )}
                </div>

                <h3 className="mt-5 font-display text-3xl font-medium text-[#F5EFE6] sm:text-4xl">
                  {activeSlide.title}
                </h3>

                {activeSlide.subtitle && (
                  <p className="mt-3 text-sm leading-relaxed text-[#C9BFB2]">
                    {activeSlide.subtitle}
                  </p>
                )}

                <div className="mt-6 rounded-md border border-[#D4AF37]/15 bg-[#19120E]/70 p-4 text-xs leading-relaxed text-[#C9BFB2]">
                  <div className="mb-1.5 flex items-center gap-1.5 font-medium text-[#D4AF37]">
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>Available for Custom Sizing &amp; Finishing</span>
                  </div>
                  Share this reference with our team for custom dimensions, surface options (WPC or
                  Wooden Door), and matching wooden frame solutions.
                </div>
              </div>

              <div className="mt-8 space-y-3">
                {onEnquire ? (
                  <button
                    type="button"
                    onClick={() => onEnquire(activeSlide)}
                    className="flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#B38922] px-6 py-3.5 text-xs font-semibold tracking-[0.18em] text-[#080706] uppercase shadow-[0_10px_30px_rgba(212,175,55,0.28)] transition-transform hover:scale-[1.02]"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Enquire About This Design</span>
                  </button>
                ) : (
                  <a
                    href={getWhatsAppUrl(
                      `Hello DAMAK, I would like to enquire about ${activeSlide.code ? `Design ${activeSlide.code} (${activeSlide.title})` : activeSlide.title}.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#B38922] px-6 py-3.5 text-xs font-semibold tracking-[0.18em] text-[#080706] uppercase"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Enquire on WhatsApp</span>
                  </a>
                )}

                <p className="text-center text-[11px] text-[#8F8477]">
                  Item {activeIndex + 1} of {slides.length} &bull; Use arrow keys to browse
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
