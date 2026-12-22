import { CATALOGUE_ITEMS, CatalogueItem } from '../data/catalogue';

export interface PublicCategory {
  id: number;
  name: string;
  slug: string;
  sort_order: number;
  product_count: number;
}

export interface PublicCatalogueData {
  products: CatalogueItem[];
  categories: string[];
}

export async function fetchPublicCatalogue(): Promise<PublicCatalogueData> {
  try {
    const [prodRes, catRes] = await Promise.all([
      fetch('/api/products', { credentials: 'same-origin' }),
      fetch('/api/categories', { credentials: 'same-origin' }),
    ]);

    if (!prodRes.ok || !catRes.ok) {
      throw new Error('Failed to load live catalogue');
    }

    const prodJson = (await prodRes.json()) as { products: CatalogueItem[] };
    const catJson = (await catRes.json()) as { categories: PublicCategory[] };

    const categoryNames = ['All', ...catJson.categories.map((c) => c.name)];

    return {
      products: prodJson.products,
      categories: categoryNames,
    };
  } catch {
    // Graceful static fallback if opened without backend server
    const fallbackCats = Array.from(new Set(CATALOGUE_ITEMS.map((i) => i.category)));
    return {
      products: CATALOGUE_ITEMS,
      categories: ['All', ...fallbackCats],
    };
  }
}
