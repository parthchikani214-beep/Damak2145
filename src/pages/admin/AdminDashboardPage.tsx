import React, { useCallback, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Plus,
  Search,
  Upload,
  Edit3,
  Trash2,
  Eye,
  EyeOff,
  Star,
  FolderKanban,
  Package,
  LogOut,
  ExternalLink,
  X,
  Check,
  AlertCircle,
  Loader2,
} from 'lucide-react';
import {
  adminApi,
  AdminCategory,
  AdminProduct,
  AdminStats,
  AdminUser,
} from '../../lib/adminApi';
import { BUSINESS_INFO } from '../../data/business';

interface AdminDashboardPageProps {
  actor: AdminUser;
}

const EMPTY_FORM = {
  code: '',
  name: '',
  categoryId: 0,
  surface: 'WPC Door',
  description: '',
  image: '',
  featured: false,
  published: true,
};

export const AdminDashboardPage: React.FC<AdminDashboardPageProps> = ({ actor }) => {
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState<'products' | 'categories'>('products');
  const [stats, setStats] = useState<AdminStats | null>(null);
  const [categories, setCategories] = useState<AdminCategory[]>([]);
  const [products, setProducts] = useState<AdminProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [bannerError, setBannerError] = useState('');
  const [bannerSuccess, setBannerSuccess] = useState('');

  // Product filters
  const [search, setSearch] = useState('');
  const [filterCat, setFilterCat] = useState<string>('all');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [visibleLimit, setVisibleLimit] = useState(30);

  // Product Modal
  const [modalOpen, setModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<AdminProduct | null>(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [savingProduct, setSavingProduct] = useState(false);
  const [modalError, setModalError] = useState('');

  // Category Form
  const [newCatName, setNewCatName] = useState('');
  const [newCatOrder, setNewCatOrder] = useState('5');
  const [editingCatId, setEditingCatId] = useState<number | null>(null);
  const [editingCatName, setEditingCatName] = useState('');
  const [editingCatOrder, setEditingCatOrder] = useState('0');

  const notify = (msg: string, isError = false) => {
    if (isError) {
      setBannerError(msg);
      setBannerSuccess('');
    } else {
      setBannerSuccess(msg);
      setBannerError('');
    }
  };

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const [overview, prodRes] = await Promise.all([
        adminApi.getOverview(),
        adminApi.getProducts({
          categoryId: filterCat,
          status: filterStatus,
          search,
        }),
      ]);
      setStats(overview.stats);
      setCategories(overview.categories);
      setProducts(prodRes.products);
    } catch (err) {
      const status = (err as { status?: number })?.status;
      if (status === 401 || status === 403) {
        navigate('/admin/login', { replace: true });
        return;
      }
      notify(err instanceof Error ? err.message : 'Failed to load dashboard data.', true);
    } finally {
      setLoading(false);
    }
  }, [filterCat, filterStatus, search, navigate]);

  useEffect(() => {
    document.title = 'Admin Dashboard | DAMAK UV PRINT & WOOD SOLUTIONS';
    const t = setTimeout(() => {
      loadData();
    }, 150);
    return () => clearTimeout(t);
  }, [loadData]);

  const handleSignOut = async () => {
    await adminApi.logout().catch(() => {});
    navigate('/admin/login', { replace: true });
  };

  const openAddModal = () => {
    setEditingProduct(null);
    setModalError('');
    setForm({
      ...EMPTY_FORM,
      categoryId: categories[0]?.id || 0,
    });
    setModalOpen(true);
  };

  const openEditModal = (prod: AdminProduct) => {
    setEditingProduct(prod);
    setModalError('');
    setForm({
      code: prod.code,
      name: prod.name,
      categoryId: prod.categoryId,
      surface: prod.surface,
      description: prod.description || '',
      image: prod.image,
      featured: prod.featured,
      published: prod.published,
    });
    setModalOpen(true);
  };

  const handleFileUpload = async (file: File | undefined) => {
    if (!file) return;
    setModalError('');
    setUploadingImage(true);
    try {
      const uploaded = await adminApi.uploadDesignImage(file);
      setForm((prev) => ({ ...prev, image: uploaded.url }));
    } catch (err) {
      setModalError(err instanceof Error ? err.message : 'Image upload failed.');
    } finally {
      setUploadingImage(false);
    }
  };

  const handleSaveProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    setModalError('');
    setSavingProduct(true);
    try {
      if (editingProduct) {
        await adminApi.updateProduct(editingProduct.id, form);
        notify(`Updated "${form.code} — ${form.name}".`);
      } else {
        await adminApi.createProduct(form);
        notify(`Added new product "${form.code} — ${form.name}".`);
      }
      setModalOpen(false);
      await loadData();
    } catch (err) {
      setModalError(err instanceof Error ? err.message : 'Unable to save product.');
    } finally {
      setSavingProduct(false);
    }
  };

  const handleTogglePublish = async (prod: AdminProduct) => {
    try {
      await adminApi.togglePublish(prod.id, !prod.published);
      notify(
        `${prod.code} is now ${!prod.published ? 'Published (visible publicly)' : 'Unpublished (hidden from public)'}.`
      );
      await loadData();
    } catch (err) {
      notify(err instanceof Error ? err.message : 'Failed to update status.', true);
    }
  };

  const handleDeleteProduct = async (prod: AdminProduct) => {
    if (!window.confirm(`Delete product "${prod.code} — ${prod.name}" permanently?`)) {
      return;
    }
    try {
      await adminApi.deleteProduct(prod.id);
      notify(`Deleted "${prod.code} — ${prod.name}".`);
      await loadData();
    } catch (err) {
      notify(err instanceof Error ? err.message : 'Failed to delete product.', true);
    }
  };

  const handleCreateCategory = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCatName.trim()) return;
    try {
      await adminApi.createCategory({
        name: newCatName.trim(),
        sortOrder: Number(newCatOrder) || 0,
      });
      setNewCatName('');
      notify(`Created category "${newCatName.trim()}".`);
      await loadData();
    } catch (err) {
      notify(err instanceof Error ? err.message : 'Failed to create category.', true);
    }
  };

  const handleSaveCategory = async (id: number) => {
    try {
      await adminApi.updateCategory(id, {
        name: editingCatName.trim(),
        sortOrder: Number(editingCatOrder) || 0,
      });
      setEditingCatId(null);
      notify('Category updated.');
      await loadData();
    } catch (err) {
      notify(err instanceof Error ? err.message : 'Failed to update category.', true);
    }
  };

  const handleDeleteCategory = async (cat: AdminCategory) => {
    if (!window.confirm(`Delete category "${cat.name}"?`)) return;
    try {
      await adminApi.deleteCategory(cat.id);
      notify(`Deleted category "${cat.name}".`);
      await loadData();
    } catch (err) {
      notify(err instanceof Error ? err.message : 'Failed to delete category.', true);
    }
  };

  const displayedProducts = products.slice(0, visibleLimit);

  return (
    <div className="min-h-screen bg-[#080706] text-[#F5EFE6]">
      {/* Top Admin Header */}
      <header className="sticky top-0 z-40 border-b border-[#D4AF37]/20 bg-[#120D0A]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3.5">
            <div className="rounded bg-[#F5EFE6] p-1 ring-1 ring-[#D4AF37]/40">
              <img
                src={BUSINESS_INFO.logoPath}
                alt={BUSINESS_INFO.name}
                className="h-9 w-9 object-contain"
              />
            </div>
            <div>
              <p className="font-display text-xl font-semibold tracking-wide text-[#F5EFE6]">
                DAMAK Admin Console
              </p>
              <p className="text-[11px] text-[#8F8477]">
                Signed in as <span className="text-[#D4AF37]">{actor.email}</span>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <a
              href="/catalogue"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/30 bg-[#19120E] px-4 py-2 text-xs font-medium text-[#C9BFB2] transition-colors hover:border-[#D4AF37] hover:text-[#F5EFE6]"
            >
              <span>Public Site</span>
              <ExternalLink className="h-3.5 w-3.5 text-[#D4AF37]" />
            </a>
            <button
              type="button"
              onClick={handleSignOut}
              className="inline-flex items-center gap-1.5 rounded-full border border-red-500/35 bg-red-950/30 px-4 py-2 text-xs font-medium text-red-200 transition-colors hover:bg-red-900/40"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Notifications */}
        {bannerError && (
          <div className="mb-6 flex items-center justify-between gap-3 rounded-lg border border-red-500/40 bg-red-950/35 px-4 py-3 text-sm text-red-200">
            <span className="flex items-center gap-2">
              <AlertCircle className="h-4 w-4 text-red-400" />
              {bannerError}
            </span>
            <button type="button" onClick={() => setBannerError('')}>
              <X className="h-4 w-4" />
            </button>
          </div>
        )}
        {bannerSuccess && (
          <div className="mb-6 flex items-center justify-between gap-3 rounded-lg border border-[#D4AF37]/40 bg-[#19120E] px-4 py-3 text-sm text-[#F5EFE6]">
            <span className="flex items-center gap-2">
              <Check className="h-4 w-4 text-[#D4AF37]" />
              {bannerSuccess}
            </span>
            <button type="button" onClick={() => setBannerSuccess('')}>
              <X className="h-4 w-4" />
            </button>
          </div>
        )}

        {/* Stats Row */}
        {stats && (
          <div className="mb-8 grid grid-cols-2 gap-4 lg:grid-cols-5">
            <div className="rounded-lg border border-[#D4AF37]/20 bg-[#120D0A] p-4">
              <p className="text-[11px] tracking-widest text-[#8F8477] uppercase">Total Designs</p>
              <p className="mt-1 font-display text-3xl text-[#F5EFE6]">{stats.totalProducts}</p>
            </div>
            <div className="rounded-lg border border-emerald-500/25 bg-[#120D0A] p-4">
              <p className="text-[11px] tracking-widest text-emerald-400/80 uppercase">Published</p>
              <p className="mt-1 font-display text-3xl text-emerald-300">
                {stats.publishedProducts}
              </p>
            </div>
            <div className="rounded-lg border border-amber-500/25 bg-[#120D0A] p-4">
              <p className="text-[11px] tracking-widest text-amber-400/80 uppercase">Unpublished</p>
              <p className="mt-1 font-display text-3xl text-amber-300">
                {stats.unpublishedProducts}
              </p>
            </div>
            <div className="rounded-lg border border-[#D4AF37]/20 bg-[#120D0A] p-4">
              <p className="text-[11px] tracking-widest text-[#D4AF37]/80 uppercase">Featured</p>
              <p className="mt-1 font-display text-3xl text-[#D4AF37]">{stats.featuredProducts}</p>
            </div>
            <div className="col-span-2 rounded-lg border border-[#D4AF37]/20 bg-[#120D0A] p-4 lg:col-span-1">
              <p className="text-[11px] tracking-widest text-[#8F8477] uppercase">Categories</p>
              <p className="mt-1 font-display text-3xl text-[#F5EFE6]">{stats.totalCategories}</p>
            </div>
          </div>
        )}

        {/* Navigation Tabs + Primary Add Action */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-[#D4AF37]/20 pb-4">
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setActiveTab('products')}
              className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold tracking-wider uppercase transition-colors ${
                activeTab === 'products'
                  ? 'bg-[#D4AF37] text-[#080706]'
                  : 'border border-[#D4AF37]/25 bg-[#120D0A] text-[#C9BFB2] hover:text-[#F5EFE6]'
              }`}
            >
              <Package className="h-4 w-4" />
              <span>Products &amp; Door Designs</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('categories')}
              className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold tracking-wider uppercase transition-colors ${
                activeTab === 'categories'
                  ? 'bg-[#D4AF37] text-[#080706]'
                  : 'border border-[#D4AF37]/25 bg-[#120D0A] text-[#C9BFB2] hover:text-[#F5EFE6]'
              }`}
            >
              <FolderKanban className="h-4 w-4" />
              <span>Categories ({categories.length})</span>
            </button>
          </div>

          {activeTab === 'products' && (
            <button
              type="button"
              onClick={openAddModal}
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#B38922] px-6 py-2.5 text-xs font-semibold tracking-[0.16em] text-[#080706] uppercase shadow-lg transition-transform hover:scale-[1.02]"
            >
              <Plus className="h-4 w-4" />
              <span>Add Product / Upload Design</span>
            </button>
          )}
        </div>

        {/* PRODUCTS TAB */}
        {activeTab === 'products' && (
          <div>
            {/* Filters */}
            <div className="mb-6 grid gap-3 sm:grid-cols-3">
              <div className="relative">
                <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#D4AF37]" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => {
                    setSearch(e.target.value);
                    setVisibleLimit(30);
                  }}
                  placeholder="Search code, name, surface..."
                  className="w-full rounded-md border border-[#D4AF37]/25 bg-[#120D0A] py-2.5 pr-4 pl-10 text-sm text-[#F5EFE6] placeholder-[#8F8477] focus:border-[#D4AF37] focus:outline-none"
                />
              </div>

              <select
                value={filterCat}
                onChange={(e) => {
                  setFilterCat(e.target.value);
                  setVisibleLimit(30);
                }}
                className="rounded-md border border-[#D4AF37]/25 bg-[#120D0A] px-3.5 py-2.5 text-sm text-[#F5EFE6] focus:border-[#D4AF37] focus:outline-none"
              >
                <option value="all">All Categories</option>
                {categories.map((c) => (
                  <option key={c.id} value={String(c.id)}>
                    {c.name} ({c.totalCount})
                  </option>
                ))}
              </select>

              <select
                value={filterStatus}
                onChange={(e) => {
                  setFilterStatus(e.target.value);
                  setVisibleLimit(30);
                }}
                className="rounded-md border border-[#D4AF37]/25 bg-[#120D0A] px-3.5 py-2.5 text-sm text-[#F5EFE6] focus:border-[#D4AF37] focus:outline-none"
              >
                <option value="all">All Statuses</option>
                <option value="published">Published Only</option>
                <option value="unpublished">Unpublished Only</option>
              </select>
            </div>

            {loading ? (
              <div className="flex items-center justify-center py-20 text-[#C9BFB2]">
                <Loader2 className="mr-2 h-5 w-5 animate-spin text-[#D4AF37]" />
                <span>Loading catalogue items...</span>
              </div>
            ) : (
              <>
                <div className="overflow-hidden rounded-lg border border-[#D4AF37]/20 bg-[#120D0A]">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                      <thead className="border-b border-[#D4AF37]/15 bg-[#19120E] text-[11px] tracking-wider text-[#D4AF37] uppercase">
                        <tr>
                          <th className="px-4 py-3.5">Design</th>
                          <th className="px-4 py-3.5">Ref Code</th>
                          <th className="px-4 py-3.5">Name &amp; Surface</th>
                          <th className="px-4 py-3.5">Category</th>
                          <th className="px-4 py-3.5">Visibility</th>
                          <th className="px-4 py-3.5 text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#D4AF37]/10">
                        {displayedProducts.map((prod) => (
                          <tr key={prod.id} className="hover:bg-[#19120E]/50">
                            <td className="px-4 py-3">
                              <img
                                src={prod.image}
                                alt={prod.name}
                                loading="lazy"
                                className="h-16 w-10 rounded border border-[#D4AF37]/20 bg-[#080706] object-contain"
                              />
                            </td>
                            <td className="px-4 py-3">
                              <span className="font-mono-code rounded bg-[#080706] px-2 py-1 text-xs font-medium text-[#D4AF37]">
                                {prod.code}
                              </span>
                            </td>
                            <td className="px-4 py-3">
                              <div className="flex items-center gap-2">
                                <span className="font-medium text-[#F5EFE6]">{prod.name}</span>
                                {prod.featured && (
                                  <Star className="h-3.5 w-3.5 fill-[#D4AF37] text-[#D4AF37]" />
                                )}
                              </div>
                              <p className="text-xs text-[#8F8477]">{prod.surface}</p>
                            </td>
                            <td className="px-4 py-3 text-xs text-[#C9BFB2]">{prod.category}</td>
                            <td className="px-4 py-3">
                              <button
                                type="button"
                                onClick={() => handleTogglePublish(prod)}
                                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                                  prod.published
                                    ? 'border border-emerald-500/35 bg-emerald-950/40 text-emerald-300 hover:bg-emerald-900/50'
                                    : 'border border-amber-500/35 bg-amber-950/40 text-amber-300 hover:bg-amber-900/50'
                                }`}
                              >
                                {prod.published ? (
                                  <>
                                    <Eye className="h-3.5 w-3.5" />
                                    <span>Published</span>
                                  </>
                                ) : (
                                  <>
                                    <EyeOff className="h-3.5 w-3.5" />
                                    <span>Unpublished</span>
                                  </>
                                )}
                              </button>
                            </td>
                            <td className="px-4 py-3 text-right">
                              <div className="inline-flex items-center gap-2">
                                <button
                                  type="button"
                                  onClick={() => openEditModal(prod)}
                                  aria-label={`Edit ${prod.code}`}
                                  className="rounded-md border border-[#D4AF37]/25 bg-[#19120E] p-2 text-[#C9BFB2] hover:border-[#D4AF37] hover:text-[#F5EFE6]"
                                >
                                  <Edit3 className="h-4 w-4" />
                                </button>
                                <button
                                  type="button"
                                  onClick={() => handleDeleteProduct(prod)}
                                  aria-label={`Delete ${prod.code}`}
                                  className="rounded-md border border-red-500/25 bg-[#19120E] p-2 text-red-300 hover:border-red-500 hover:bg-red-950/40"
                                >
                                  <Trash2 className="h-4 w-4" />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {visibleLimit < products.length && (
                  <div className="mt-6 text-center">
                    <button
                      type="button"
                      onClick={() => setVisibleLimit((v) => v + 30)}
                      className="rounded-full border border-[#D4AF37]/40 bg-[#120D0A] px-6 py-2.5 text-xs font-semibold tracking-wider text-[#D4AF37] uppercase hover:bg-[#D4AF37] hover:text-[#080706]"
                    >
                      Show More ({products.length - visibleLimit} remaining)
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        )}

        {/* CATEGORIES TAB */}
        {activeTab === 'categories' && (
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <form
                onSubmit={handleCreateCategory}
                className="rounded-lg border border-[#D4AF37]/25 bg-[#120D0A] p-6"
              >
                <h2 className="font-display text-2xl text-[#F5EFE6]">Add New Category</h2>
                <p className="mt-1 text-xs text-[#8F8477]">
                  Organize door designs into clear customer-facing series.
                </p>

                <div className="mt-5 space-y-4">
                  <div>
                    <label className="mb-1.5 block text-xs font-medium tracking-wider text-[#C9BFB2] uppercase">
                      Category Name
                    </label>
                    <input
                      type="text"
                      required
                      value={newCatName}
                      onChange={(e) => setNewCatName(e.target.value)}
                      placeholder="e.g. Custom 3D Embossed Doors"
                      className="w-full rounded-md border border-[#D4AF37]/25 bg-[#080706] px-3.5 py-2.5 text-sm text-[#F5EFE6] focus:border-[#D4AF37] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-medium tracking-wider text-[#C9BFB2] uppercase">
                      Sort Order
                    </label>
                    <input
                      type="number"
                      value={newCatOrder}
                      onChange={(e) => setNewCatOrder(e.target.value)}
                      className="w-full rounded-md border border-[#D4AF37]/25 bg-[#080706] px-3.5 py-2.5 text-sm text-[#F5EFE6] focus:border-[#D4AF37] focus:outline-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full rounded-full bg-gradient-to-r from-[#D4AF37] to-[#B38922] py-3 text-xs font-semibold tracking-[0.16em] text-[#080706] uppercase"
                  >
                    Create Category
                  </button>
                </div>
              </form>
            </div>

            <div className="lg:col-span-8">
              <div className="overflow-hidden rounded-lg border border-[#D4AF37]/20 bg-[#120D0A]">
                <table className="w-full text-left text-sm">
                  <thead className="border-b border-[#D4AF37]/15 bg-[#19120E] text-[11px] tracking-wider text-[#D4AF37] uppercase">
                    <tr>
                      <th className="px-4 py-3.5">Category</th>
                      <th className="px-4 py-3.5">Order</th>
                      <th className="px-4 py-3.5">Products</th>
                      <th className="px-4 py-3.5 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#D4AF37]/10">
                    {categories.map((cat) => (
                      <tr key={cat.id}>
                        <td className="px-4 py-3.5">
                          {editingCatId === cat.id ? (
                            <input
                              type="text"
                              value={editingCatName}
                              onChange={(e) => setEditingCatName(e.target.value)}
                              className="w-full rounded border border-[#D4AF37]/40 bg-[#080706] px-2.5 py-1 text-sm text-[#F5EFE6]"
                            />
                          ) : (
                            <div>
                              <p className="font-medium text-[#F5EFE6]">{cat.name}</p>
                              <p className="font-mono-code text-[11px] text-[#8F8477]">
                                /{cat.slug}
                              </p>
                            </div>
                          )}
                        </td>
                        <td className="px-4 py-3.5">
                          {editingCatId === cat.id ? (
                            <input
                              type="number"
                              value={editingCatOrder}
                              onChange={(e) => setEditingCatOrder(e.target.value)}
                              className="w-20 rounded border border-[#D4AF37]/40 bg-[#080706] px-2.5 py-1 text-sm text-[#F5EFE6]"
                            />
                          ) : (
                            <span className="text-[#C9BFB2]">{cat.sortOrder}</span>
                          )}
                        </td>
                        <td className="px-4 py-3.5 text-xs text-[#C9BFB2]">
                          {cat.publishedCount} published / {cat.totalCount} total
                        </td>
                        <td className="px-4 py-3.5 text-right">
                          {editingCatId === cat.id ? (
                            <div className="inline-flex gap-2">
                              <button
                                type="button"
                                onClick={() => handleSaveCategory(cat.id)}
                                className="rounded bg-[#D4AF37] px-3 py-1 text-xs font-semibold text-[#080706]"
                              >
                                Save
                              </button>
                              <button
                                type="button"
                                onClick={() => setEditingCatId(null)}
                                className="rounded border border-[#D4AF37]/30 px-3 py-1 text-xs text-[#C9BFB2]"
                              >
                                Cancel
                              </button>
                            </div>
                          ) : (
                            <div className="inline-flex gap-2">
                              <button
                                type="button"
                                onClick={() => {
                                  setEditingCatId(cat.id);
                                  setEditingCatName(cat.name);
                                  setEditingCatOrder(String(cat.sortOrder));
                                }}
                                className="rounded border border-[#D4AF37]/25 p-2 text-[#C9BFB2] hover:border-[#D4AF37] hover:text-[#F5EFE6]"
                              >
                                <Edit3 className="h-4 w-4" />
                              </button>
                              <button
                                type="button"
                                onClick={() => handleDeleteCategory(cat)}
                                className="rounded border border-red-500/25 p-2 text-red-300 hover:border-red-500"
                              >
                                <Trash2 className="h-4 w-4" />
                              </button>
                            </div>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* ADD / EDIT PRODUCT MODAL */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#050403]/85 p-4 backdrop-blur-md">
          <div className="max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-xl border border-[#D4AF37]/30 bg-[#120D0A] p-6 shadow-[0_30px_90px_rgba(0,0,0,0.95)] sm:p-8">
            <div className="flex items-center justify-between border-b border-[#D4AF37]/15 pb-4">
              <h2 className="font-display text-3xl text-[#F5EFE6]">
                {editingProduct ? `Edit ${editingProduct.code}` : 'Add New Product / Design'}
              </h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="rounded-full border border-[#D4AF37]/25 p-2 text-[#C9BFB2] hover:text-[#F5EFE6]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {modalError && (
              <div className="mt-4 flex items-center gap-2 rounded-md border border-red-500/40 bg-red-950/40 px-4 py-2.5 text-xs text-red-200">
                <AlertCircle className="h-4 w-4 shrink-0 text-red-400" />
                <span>{modalError}</span>
              </div>
            )}

            <form onSubmit={handleSaveProduct} className="mt-6 space-y-5">
              {/* Image Upload Dropzone */}
              <div>
                <label className="mb-2 block text-xs font-medium tracking-wider text-[#C9BFB2] uppercase">
                  Door Design Photograph (JPG, PNG, WebP)
                </label>
                <div className="grid items-center gap-4 sm:grid-cols-12">
                  <div className="flex h-36 items-center justify-center overflow-hidden rounded-md border border-[#D4AF37]/25 bg-[#080706] sm:col-span-4">
                    {form.image ? (
                      <img
                        src={form.image}
                        alt="Preview"
                        className="h-full w-full object-contain p-1"
                      />
                    ) : (
                      <span className="text-xs text-[#8F8477]">No image</span>
                    )}
                  </div>

                  <div className="space-y-3 sm:col-span-8">
                    <label className="flex cursor-pointer items-center justify-center gap-2 rounded-md border border-dashed border-[#D4AF37]/45 bg-[#19120E] px-4 py-4 text-xs font-medium text-[#D4AF37] transition-colors hover:bg-[#D4AF37]/10">
                      {uploadingImage ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          <span>Uploading securely...</span>
                        </>
                      ) : (
                        <>
                          <Upload className="h-4 w-4" />
                          <span>Upload Door Design Photo</span>
                        </>
                      )}
                      <input
                        type="file"
                        accept="image/jpeg,image/png,image/webp"
                        className="hidden"
                        onChange={(e) => handleFileUpload(e.target.files?.[0])}
                      />
                    </label>
                    <input
                      type="text"
                      required
                      value={form.image}
                      onChange={(e) => setForm({ ...form, image: e.target.value })}
                      placeholder="/images/uploads/... or /images/catalogue/..."
                      className="w-full rounded-md border border-[#D4AF37]/25 bg-[#080706] px-3 py-2 text-xs text-[#C9BFB2] focus:border-[#D4AF37] focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-medium tracking-wider text-[#C9BFB2] uppercase">
                    Reference Code
                  </label>
                  <input
                    type="text"
                    required
                    value={form.code}
                    onChange={(e) => setForm({ ...form, code: e.target.value })}
                    placeholder="e.g. DM-12 or CL-857"
                    className="w-full rounded-md border border-[#D4AF37]/25 bg-[#080706] px-3.5 py-2.5 text-sm text-[#F5EFE6] focus:border-[#D4AF37] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-medium tracking-wider text-[#C9BFB2] uppercase">
                    Category
                  </label>
                  <select
                    required
                    value={form.categoryId}
                    onChange={(e) => setForm({ ...form, categoryId: Number(e.target.value) })}
                    className="w-full rounded-md border border-[#D4AF37]/25 bg-[#080706] px-3.5 py-2.5 text-sm text-[#F5EFE6] focus:border-[#D4AF37] focus:outline-none"
                  >
                    {categories.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-medium tracking-wider text-[#C9BFB2] uppercase">
                    Product / Design Name
                  </label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="e.g. Golden Botanical WPC Print"
                    className="w-full rounded-md border border-[#D4AF37]/25 bg-[#080706] px-3.5 py-2.5 text-sm text-[#F5EFE6] focus:border-[#D4AF37] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-medium tracking-wider text-[#C9BFB2] uppercase">
                    Surface / Product Type
                  </label>
                  <input
                    type="text"
                    required
                    value={form.surface}
                    onChange={(e) => setForm({ ...form, surface: e.target.value })}
                    placeholder="WPC Door / Wooden Door / Frame / Window"
                    className="w-full rounded-md border border-[#D4AF37]/25 bg-[#080706] px-3.5 py-2.5 text-sm text-[#F5EFE6] focus:border-[#D4AF37] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium tracking-wider text-[#C9BFB2] uppercase">
                  Description (Optional)
                </label>
                <textarea
                  rows={2}
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  className="w-full rounded-md border border-[#D4AF37]/25 bg-[#080706] px-3.5 py-2 text-sm text-[#F5EFE6] focus:border-[#D4AF37] focus:outline-none"
                />
              </div>

              <div className="flex flex-wrap gap-6 rounded-md border border-[#D4AF37]/15 bg-[#19120E] px-4 py-3">
                <label className="flex cursor-pointer items-center gap-2.5 text-sm text-[#F5EFE6]">
                  <input
                    type="checkbox"
                    checked={form.published}
                    onChange={(e) => setForm({ ...form, published: e.target.checked })}
                    className="h-4 w-4 accent-[#D4AF37]"
                  />
                  <span>Publish on public website</span>
                </label>
                <label className="flex cursor-pointer items-center gap-2.5 text-sm text-[#F5EFE6]">
                  <input
                    type="checkbox"
                    checked={form.featured}
                    onChange={(e) => setForm({ ...form, featured: e.target.checked })}
                    className="h-4 w-4 accent-[#D4AF37]"
                  />
                  <span>Feature on homepage</span>
                </label>
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="rounded-full border border-[#D4AF37]/30 px-6 py-2.5 text-xs font-medium tracking-wider text-[#C9BFB2] uppercase hover:text-[#F5EFE6]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={savingProduct || uploadingImage}
                  className="rounded-full bg-gradient-to-r from-[#D4AF37] to-[#B38922] px-7 py-2.5 text-xs font-semibold tracking-[0.16em] text-[#080706] uppercase disabled:opacity-60"
                >
                  {savingProduct
                    ? 'Saving...'
                    : editingProduct
                    ? 'Save Changes'
                    : 'Create Product'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
