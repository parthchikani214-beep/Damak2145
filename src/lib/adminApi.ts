export interface AdminUser {
  id: number;
  email: string;
  name: string;
  role: 'admin' | 'user';
}

export interface AdminStats {
  totalProducts: number;
  publishedProducts: number;
  unpublishedProducts: number;
  featuredProducts: number;
  totalCategories: number;
}

export interface AdminCategory {
  id: number;
  name: string;
  slug: string;
  sortOrder: number;
  totalCount: number;
  publishedCount: number;
}

export interface AdminProduct {
  id: number;
  code: string;
  name: string;
  categoryId: number;
  category: string;
  surface: string;
  description: string;
  image: string;
  featured: boolean;
  published: boolean;
  createdAt: string;
  updatedAt: string;
}

async function apiRequest<T>(url: string, options: RequestInit = {}): Promise<T> {
  const isFormData = options.body instanceof FormData;
  const headers: Record<string, string> = isFormData
    ? {}
    : { 'Content-Type': 'application/json' };

  const res = await fetch(url, {
    credentials: 'same-origin',
    ...options,
    headers: {
      ...headers,
      ...(options.headers as Record<string, string> | undefined),
    },
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const err = new Error(data?.error || `Request failed (${res.status})`) as Error & {
      status?: number;
    };
    err.status = res.status;
    throw err;
  }
  return data as T;
}

export const adminApi = {
  async getMe(): Promise<{ authenticated: boolean; user?: AdminUser }> {
    const res = await fetch('/api/auth/me', { credentials: 'same-origin' });
    if (res.status === 401) return { authenticated: false };
    if (!res.ok) throw new Error('Failed to verify session');
    return res.json();
  },

  login(email: string, password: string) {
    return apiRequest<{ user: AdminUser }>('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password, adminOnly: true }),
    });
  },

  logout() {
    return apiRequest<{ ok: boolean }>('/api/auth/logout', { method: 'POST' });
  },

  getOverview() {
    return apiRequest<{ stats: AdminStats; categories: AdminCategory[] }>(
      '/api/admin/overview'
    );
  },

  getProducts(params?: { categoryId?: string; status?: string; search?: string }) {
    const sp = new URLSearchParams();
    if (params?.categoryId && params.categoryId !== 'all') sp.set('categoryId', params.categoryId);
    if (params?.status && params.status !== 'all') sp.set('status', params.status);
    if (params?.search) sp.set('search', params.search);
    const qs = sp.toString();
    return apiRequest<{ products: AdminProduct[] }>(
      `/api/admin/products${qs ? `?${qs}` : ''}`
    );
  },

  async uploadDesignImage(file: File): Promise<{ url: string; filename: string; size: number }> {
    const fd = new FormData();
    fd.append('image', file);
    return apiRequest('/api/admin/upload', {
      method: 'POST',
      body: fd,
    });
  },

  createProduct(payload: {
    code: string;
    name: string;
    categoryId: number;
    surface: string;
    description?: string;
    image: string;
    featured: boolean;
    published: boolean;
  }) {
    return apiRequest<{ product: AdminProduct }>('/api/admin/products', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  },

  updateProduct(
    id: number,
    payload: Partial<{
      code: string;
      name: string;
      categoryId: number;
      surface: string;
      description: string;
      image: string;
      featured: boolean;
      published: boolean;
    }>
  ) {
    return apiRequest<{ product: AdminProduct }>(`/api/admin/products/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(payload),
    });
  },

  togglePublish(id: number, published: boolean) {
    return apiRequest<{ product: AdminProduct }>(`/api/admin/products/${id}/publish`, {
      method: 'PATCH',
      body: JSON.stringify({ published }),
    });
  },

  deleteProduct(id: number) {
    return apiRequest<{ deleted: boolean; id: number }>(`/api/admin/products/${id}`, {
      method: 'DELETE',
    });
  },

  getCategories() {
    return apiRequest<{ categories: AdminCategory[] }>('/api/admin/categories');
  },

  createCategory(payload: { name: string; sortOrder?: number }) {
    return apiRequest<{ category: AdminCategory }>('/api/admin/categories', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  },

  updateCategory(id: number, payload: { name?: string; sortOrder?: number }) {
    return apiRequest<{ category: AdminCategory }>(`/api/admin/categories/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(payload),
    });
  },

  deleteCategory(id: number) {
    return apiRequest<{ deleted: boolean; id: number }>(`/api/admin/categories/${id}`, {
      method: 'DELETE',
    });
  },
};
