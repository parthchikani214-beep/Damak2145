export type GalleryCategory =
  | 'All'
  | 'UV Printed Doors'
  | 'WPC Doors'
  | 'Wooden Doors'
  | 'Wooden Frames'
  | 'Wooden Windows';

export interface GalleryItem {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, 'All'>;
  refCode?: string;
  description: string;
  image: string;
  aspect: 'wide' | 'portrait' | 'square';
}

export const GALLERY_CATEGORIES: GalleryCategory[] = [
  'All',
  'UV Printed Doors',
  'WPC Doors',
  'Wooden Doors',
  'Wooden Frames',
  'Wooden Windows',
];

// Replace any `image` path with your own project photographs in public/images/
export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-hero-foyer',
    title: 'Bespoke Botanical Gold Entrance Door',
    category: 'UV Printed Doors',
    description: 'Full-height dark walnut door finished with golden botanical UV digital artwork and custom walnut chaukhat.',
    image: '/images/showcase/hero-door.jpg',
    aspect: 'wide',
  },
  {
    id: 'gal-uv-atelier',
    title: 'Botanical & Gold Foil UV Surface Print',
    category: 'UV Printed Doors',
    description: 'High-definition UV digital print cured directly onto dark espresso wood grain.',
    image: '/images/showcase/service-uv-printing.jpg',
    aspect: 'square',
  },
  {
    id: 'gal-wpc-triptych',
    title: 'Signature WPC Botanical Art Trio',
    category: 'WPC Doors',
    refCode: 'DM-01 / DM-03 / DM-08',
    description: 'Designer UV digitally printed WPC door panels crafted for modern interior statements.',
    image: '/images/showcase/service-wpc-doors.jpg',
    aspect: 'wide',
  },
  {
    id: 'gal-wooden-villa',
    title: 'Grand Sculpted Timber Entrance',
    category: 'Wooden Doors',
    description: 'Handcrafted dark walnut double-door ensemble with geometric paneling and solid timber frame.',
    image: '/images/showcase/service-wooden-doors.jpg',
    aspect: 'square',
  },
  {
    id: 'gal-wooden-frames',
    title: 'Custom Milled Walnut Door Frames',
    category: 'Wooden Frames',
    description: 'Precision mitered hardwood chaukhat profiles finished with smooth satin grain.',
    image: '/images/showcase/service-wooden-frames.jpg',
    aspect: 'square',
  },
  {
    id: 'gal-wooden-windows',
    title: 'Architectural Timber Casement Windows',
    category: 'Wooden Windows',
    description: 'Custom-built wooden windows pairing natural hardwood richness with warm brass hardware.',
    image: '/images/showcase/service-wooden-windows.jpg',
    aspect: 'wide',
  },
  {
    id: 'gal-cl-738',
    title: 'Dark Walnut Diagonal Relief Door',
    category: 'UV Printed Doors',
    refCode: 'CL-738',
    description: 'Micro-coated UV door design combining diagonal chevron patterning and relief floral medallions.',
    image: '/images/catalogue/CL-738.jpg',
    aspect: 'portrait',
  },
  {
    id: 'gal-cl-748',
    title: 'Mahogany Scrollwork Gold Panel',
    category: 'UV Printed Doors',
    refCode: 'CL-748',
    description: 'Rich mahogany wood tone accented with golden botanical scrollwork.',
    image: '/images/catalogue/CL-748.jpg',
    aspect: 'portrait',
  },
  {
    id: 'gal-dm-03',
    title: 'Serene Lotus Over Rippling Water',
    category: 'WPC Doors',
    refCode: 'DM-03',
    description: 'UV digital WPC door design featuring serene lotus artwork.',
    image: '/images/catalogue/DM-03.jpg',
    aspect: 'portrait',
  },
  {
    id: 'gal-dm-08',
    title: 'Midnight Indigo & Copper Foliage',
    category: 'WPC Doors',
    refCode: 'DM-08',
    description: 'Layered botanical leaf UV print on WPC door panel.',
    image: '/images/catalogue/DM-08.jpg',
    aspect: 'portrait',
  },
  {
    id: 'gal-sr-25',
    title: 'Lamart Architectural Inlay Door',
    category: 'Wooden Doors',
    refCode: 'SR-25',
    description: 'Deep walnut grain paired with vertical floral inlay strip.',
    image: '/images/catalogue/SR-25.jpg',
    aspect: 'portrait',
  },
  {
    id: 'gal-craft-atelier',
    title: 'Seasoned Timber & Frame Joinery',
    category: 'Wooden Frames',
    description: 'Precision woodworking and custom architectural frame profiling at our studio.',
    image: '/images/showcase/about-craftsmanship.jpg',
    aspect: 'wide',
  },
];
