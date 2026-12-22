import React, { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Search, Maximize2, X, Sparkles } from 'lucide-react';
import {
  CATALOGUE_CATEGORIES,
  CATALOGUE_ITEMS,
  CatalogueItem,
} from '../data/catalogue';
import { fetchPublicCatalogue } from '../lib/publicApi';
import { SectionHeading } from '../components/SectionHeading';
import { TiltCard } from '../components/TiltCard';
import { Lightbox, LightboxSlide } from '../components/Lightbox';

interface CataloguePageProps {
  onOpenEnquiry: (subject: string) => void;
}

const PAGE_SIZE = 24;

export const CataloguePage: React.FC<CataloguePageProps> = ({ onOpenEnquiry }) => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCat = searchParams.get('category') || 'All';

  const [items, setItems] = useState<CatalogueItem[]>(CATALOGUE_ITEMS);
  const [categories, setCategories] = useState<string[]>(CATALOGUE_CATEGORIES);
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCat);
  const [searchQuery, setSearchQuery] = useState('');
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useEffect(() => {
    let active = true;
    fetchPublicCatalogue().then((data) => {
      if (!active) return;
      setItems(data.products);
      setCategories(data.categories);
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const paramCat = searchParams.get('category');
    if (paramCat && categories.includes(paramCat)) {
      setSelectedCategory(paramCat);
      setVisibleCount(PAGE_SIZE);
    }
  }, [searchParams, categories]);

  const handleCategoryChange = (cat: string) => {
    setSelectedCategory(cat);
    setVisibleCount(PAGE_SIZE);
    if (cat === 'All') {
      searchParams.delete('category');
    } else {
      searchParams.set('category', cat);
    }
    setSearchParams(searchParams, { replace: true });
  };

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { All: items.length };
    for (const item of items) {
      counts[item.category] = (counts[item.category] || 0) + 1;
    }
    return counts;
  }, [items]);

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return items.filter((item) => {
      const matchesCat =
        selectedCategory === 'All' || item.category === selectedCategory;
      const matchesSearch =
        !q ||
        item.code.toLowerCase().includes(q) ||
        item.name.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.surface.toLowerCase().includes(q);
      return matchesCat && matchesSearch;
    });
  }, [items, selectedCategory, searchQuery]);

  const displayedItems = filteredItems.slice(0, visibleCount);
  const hasMore = visibleCount < filteredItems.length;

  const lightboxSlides: LightboxSlide[] = filteredItems.map((item) => ({
    id: item.id,
    title: item.name,
    code: item.code,
    category: item.category,
    subtitle: `${item.surface} — Reference ${item.code}`,
    image: item.image,
  }));

  return (
    <div className="min-h-screen bg-[#080706] pt-28 pb-24">
      {/* Header */}
      <section className="relative border-b border-[#D4AF37]/15 pb-12">
        <div className="wood-grain-surface pointer-events-none absolute inset-0 opacity-60" />
        <div className="relative mx-auto max-w-7xl px-4 pt-8 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Digital Printing Catalogue"
            title="Curated Door Artwork & Wood Finishes"
            description="Browse our collection by series or search by reference number. Click any design to inspect in high detail or request a custom-sized quotation."
          />

          {/* Filter & Search Bar */}
          <div className="mt-10 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            {/* Category Pills */}
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => {
                const active = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => handleCategoryChange(cat)}
                    className={`relative rounded-full px-4 py-2 text-xs font-medium tracking-wider transition-colors ${
                      active
                        ? 'text-[#080706]'
                        : 'border border-[#D4AF37]/25 bg-[#120D0A] text-[#C9BFB2] hover:border-[#D4AF37] hover:text-[#F5EFE6]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="catalogue-active-pill"
                        transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                        className="absolute inset-0 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#B38922]"
                      />
                    )}
                    <span className="relative z-10 flex items-center gap-1.5">
                      <span>{cat}</span>
                      <span
                        className={`text-[10px] ${
                          active ? 'text-[#080706]/80' : 'text-[#8F8477]'
                        }`}
                      >
                        ({categoryCounts[cat] || 0})
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Search Input */}
            <div className="relative w-full lg:w-80">
              <Search className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-[#D4AF37]" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setVisibleCount(PAGE_SIZE);
                }}
                placeholder="Search ref code (e.g. CL-737, DM-03, SR-25)..."
                className="w-full rounded-full border border-[#D4AF37]/30 bg-[#120D0A] py-2.5 pr-10 pl-11 text-sm text-[#F5EFE6] placeholder-[#8F8477] focus:border-[#D4AF37] focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute top-1/2 right-3 -translate-y-1/2 rounded-full p-1 text-[#8F8477] hover:text-[#F5EFE6]"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-2 text-xs text-[#8F8477]">
            <span>
              Showing <strong className="text-[#F5EFE6]">{displayedItems.length}</strong> of{' '}
              <strong className="text-[#F5EFE6]">{filteredItems.length}</strong> designs
            </span>
            <span className="inline-flex items-center gap-1.5 text-[#D4AF37]/85">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Custom dimensions &amp; WPC / Wooden door substrate options available</span>
            </span>
          </div>
        </div>
      </section>

      {/* Catalogue Grid */}
      <section className="mx-auto max-w-7xl px-4 pt-12 sm:px-6 lg:px-8">
        {displayedItems.length === 0 ? (
          <div className="rounded-lg border border-[#D4AF37]/20 bg-[#120D0A] px-6 py-16 text-center">
            <p className="font-display text-3xl text-[#F5EFE6]">No matching designs found</p>
            <p className="mt-2 text-sm text-[#C9BFB2]">
              Try searching a different reference code or switch back to all categories.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                handleCategoryChange('All');
              }}
              className="mt-6 rounded-full border border-[#D4AF37]/45 px-6 py-2.5 text-xs font-semibold tracking-widest text-[#D4AF37] uppercase hover:bg-[#D4AF37] hover:text-[#080706]"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:gap-6 lg:grid-cols-4">
            {displayedItems.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: Math.min((idx % 12) * 0.03, 0.35) }}
              >
                <TiltCard
                  onClick={() => setLightboxIndex(idx)}
                  className="group cursor-pointer overflow-hidden rounded-md border border-[#D4AF37]/20 bg-[#120D0A] p-3"
                >
                  <div className="relative aspect-[9/16] overflow-hidden rounded-sm bg-[#080706]">
                    <img
                      src={item.image}
                      alt={`${item.code} - ${item.name}`}
                      loading="lazy"
                      className="h-full w-full object-contain transition-transform duration-700 group-hover:scale-[1.04]"
                    />
                    {item.featured && (
                      <span className="absolute top-2.5 left-2.5 rounded-full border border-[#D4AF37]/50 bg-[#080706]/85 px-2.5 py-0.5 text-[9px] font-semibold tracking-[0.18em] text-[#D4AF37] uppercase backdrop-blur-sm">
                        Featured
                      </span>
                    )}
                    <div className="absolute inset-0 flex items-center justify-center bg-[#080706]/55 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37] bg-[#120D0A]/90 px-3.5 py-1.5 text-[11px] font-medium tracking-wider text-[#F5EFE6] uppercase">
                        <Maximize2 className="h-3.5 w-3.5 text-[#D4AF37]" />
                        <span>View</span>
                      </span>
                    </div>
                  </div>

                  <div className="mt-3 flex items-center justify-between gap-2 px-1">
                    <span className="font-mono-code rounded bg-[#19120E] px-2 py-0.5 text-xs font-medium text-[#D4AF37] ring-1 ring-[#D4AF37]/25">
                      {item.code}
                    </span>
                    <span className="truncate text-[10px] tracking-wider text-[#8F8477] uppercase">
                      {item.category}
                    </span>
                  </div>
                  <h3 className="mt-2 truncate px-1 font-display text-lg text-[#F5EFE6]">
                    {item.name}
                  </h3>
                </TiltCard>
              </motion.div>
            ))}
          </div>
        )}

        {/* Load More Pagination */}
        {hasMore && (
          <div className="mt-14 text-center">
            <button
              type="button"
              onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
              className="inline-flex items-center gap-3 rounded-full border border-[#D4AF37]/50 bg-[#120D0A] px-9 py-3.5 text-xs font-semibold tracking-[0.2em] text-[#D4AF37] uppercase transition-all hover:bg-[#D4AF37] hover:text-[#080706]"
            >
              <span>
                Load More Designs ({filteredItems.length - visibleCount} remaining)
              </span>
            </button>
          </div>
        )}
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
