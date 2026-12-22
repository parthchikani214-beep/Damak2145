export interface ServiceItem {
  id: string;
  code: string;
  title: string;
  tagline: string;
  description: string;
  highlights: string[];
  image: string;
  catalogueCategory?: string;
}

export const BUSINESS_INFO = {
  name: 'DAMAK UV PRINT & WOOD SOLUTIONS',
  shortName: 'DAMAK',
  groupName: 'Sri Vijayalakshmi Group',
  tagline: 'Transforming Wood Into Art.',
  subtitle: 'Premium UV Digital Printing, WPC & Wooden Doors, Custom Wood Frames and Windows.',
  address: 'Sannatammanahalli, Katamnallur, Karnataka 560049',
  phoneDisplay: '094275 44103',
  phoneHref: 'tel:+919427544103',
  whatsappNumber: '919427544103',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=DAMAK+UV+PRINT+%26+WOOD+SOLUTIONS+Sannatammanahalli+Katamnallur+Karnataka+560049',
  mapsEmbedQuery:
    'Sannatammanahalli, Katamnallur, Karnataka 560049',
  logoPath: '/images/brand/damak-logo.jpg',
};

export function getWhatsAppUrl(customMessage?: string): string {
  const defaultMsg =
    'Hello DAMAK UV PRINT & WOOD SOLUTIONS, I would like to enquire about your UV printed doors and wood solutions.';
  const text = encodeURIComponent(customMessage || defaultMsg);
  return `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${text}`;
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'uv-digital-printing',
    code: '01',
    title: 'UV Digital Printing',
    tagline: 'Bespoke High-Definition Artwork on Door Surfaces',
    description:
      'Precision UV digital printing directly onto WPC and wooden doors. From contemporary botanical compositions and metallic-accented motifs to sacred pooja artwork and geometric patterns, every print is cured for lasting depth and rich colour fidelity.',
    highlights: [
      'UV digital printing on both WPC and wooden door panels',
      'Extensive design library across botanical, floral, geometric & devotional themes',
      'Custom-matched visual alignment tailored to door proportions',
    ],
    image: '/images/showcase/service-uv-printing.jpg',
    catalogueCategory: 'UV Digital WPC',
  },
  {
    id: 'wpc-doors',
    code: '02',
    title: 'WPC Doors',
    tagline: 'Engineered Wood-Polymer Doors With Designer Finishes',
    description:
      'Modern WPC doors designed to combine clean architectural lines with striking UV digital print and textured surfaces. Ideal for contemporary residences seeking cohesive, refined interior and entrance styling.',
    highlights: [
      'Available in rich matte, wood-grain, and digital art series',
      'Clean contemporary profiles suited for residential and commercial spaces',
      'Seamless compatibility with our UV Digital WPC design collection',
    ],
    image: '/images/showcase/service-wpc-doors.jpg',
    catalogueCategory: 'UV Digital WPC',
  },
  {
    id: 'wooden-doors',
    code: '03',
    title: 'Wooden Doors',
    tagline: 'Handcrafted Timber Doors & Bespoke Surface Finishing',
    description:
      'Wooden door manufacturing and finishing that celebrates natural timber warmth alongside architectural detailing. Choose from classic wood-grain compositions, inlaid relief motifs, double doors, and custom UV printed editions.',
    highlights: [
      'End-to-end wooden door manufacturing and surface finishing',
      'Signature Lamart wood-finish designs, micro-coated styles & pooja double doors',
      'Balanced craftsmanship uniting natural grain character with artistic detail',
    ],
    image: '/images/showcase/service-wooden-doors.jpg',
    catalogueCategory: 'Wooden & Lamart Series',
  },
  {
    id: 'wooden-frames',
    code: '04',
    title: 'Wooden Frames',
    tagline: 'Custom-Milled Architectural Door & Window Frames',
    description:
      'Custom wooden frame manufacturing crafted to exact architectural dimensions. Built for structural integrity and crisp alignment so every door and window sits with clean, enduring precision.',
    highlights: [
      'Custom sizing and profiles fabricated to site measurements',
      'Clean joinery and smooth surface finishing ready for polish or paint',
      'Tailored to pair harmoniously with our wooden and WPC door collections',
    ],
    image: '/images/showcase/service-wooden-frames.jpg',
  },
  {
    id: 'wooden-windows',
    code: '05',
    title: 'Wooden Windows',
    tagline: 'Bespoke Timber Windows Crafted for Warmth & Light',
    description:
      'Wooden window manufacturing combining natural wood aesthetics with tailored residential framing. Designed to bring warmth, refined sightlines, and timeless character to modern villas and homes.',
    highlights: [
      'Custom wooden window manufacturing for residential projects',
      'Refined timber finishes highlighting natural wood grain',
      'Precision-fitted frames crafted alongside our door frame systems',
    ],
    image: '/images/showcase/service-wooden-windows.jpg',
  },
];
