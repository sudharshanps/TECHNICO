import { useCallback, useEffect, useMemo, useState } from 'react';
import { onAuthStateChanged, signInWithEmailAndPassword, signOut, type User } from 'firebase/auth';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Activity,
  AlertTriangle,
  CheckCircle2,
  Download,
  Edit3,
  FolderKanban,
  Loader2,
  Lock,
  MessageSquareText,
  Package,
  Plus,
  RefreshCw,
  Search,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { AdminSidebar, AdminTab } from '../components/AdminSidebar';
import { Seo } from '../components/Seo';
import { auth, isFirebaseConfigured } from '../lib/firebase';
import {
  deleteCategory,
  deleteEnquiry,
  deleteProduct,
  exportEnquiriesToCsv,
  exportLogsToCsv,
  fetchActivityLogs,
  fetchEnquiries,
  logActivity,
  saveCategory,
  saveHomepageContent,
  saveProduct,
  updateEnquiryStatus,
  uploadProductImage,
} from '../services/dataService';
import { useStore } from '../context/StoreContext';
import { CATALOGUES } from '../data/catalogues';
import {
  ActivityEntityType,
  ActivityLog,
  Enquiry,
  EnquiryStatus,
  HomepageContent,
  Product,
  ProductCategory,
} from '../types';
import { SITE_CONFIG } from '../config/site';

const STATUS_BADGES: Record<EnquiryStatus, string> = {
  new: 'bg-amber-100 text-amber-800',
  contacted: 'bg-blue-100 text-blue-800',
  quoted: 'bg-sky-100 text-[#0B2545]',
  closed: 'bg-slate-200 text-slate-700',
};

const LOG_BADGES: Record<ActivityEntityType, string> = {
  enquiry: 'bg-blue-100 text-[#0B2545]',
  product: 'bg-sky-100 text-[#1D63B8]',
  category: 'bg-indigo-100 text-indigo-800',
  homepage: 'bg-slate-100 text-slate-800',
  auth: 'bg-amber-100 text-amber-800',
  system: 'bg-slate-200 text-slate-700',
};

const allowLocalPreview = import.meta.env.DEV && !isFirebaseConfigured;

export function AdminPage() {
  const { products, categories, homepage, refreshData } = useStore();

  const [fbUser, setFbUser] = useState<User | null>(null);
  const [authChecking, setAuthChecking] = useState(isFirebaseConfigured);
  const [previewUnlocked, setPreviewUnlocked] = useState(false);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [loggingIn, setLoggingIn] = useState(false);

  const [activeTab, setActiveTab] = useState<AdminTab>('overview');
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [logs, setLogs] = useState<ActivityLog[]>([]);
  const [toast, setToast] = useState('');

  // Product editor modal
  const [editing, setEditing] = useState<Product | null>(null);
  const [isNewProduct, setIsNewProduct] = useState(false);
  const [featuresText, setFeaturesText] = useState('');
  const [uploading, setUploading] = useState(false);
  const [prodSearch, setProdSearch] = useState('');

  // Category editor modal
  const [editingCat, setEditingCat] = useState<ProductCategory | null>(null);
  const [isNewCat, setIsNewCat] = useState(false);

  // Enquiry filters
  const [enqFilter, setEnqFilter] = useState<'all' | EnquiryStatus>('all');
  const [enqSearch, setEnqSearch] = useState('');

  // Logs filters
  const [logFilter, setLogFilter] = useState<'all' | ActivityEntityType>('all');
  const [logSearch, setLogSearch] = useState('');

  // Homepage draft
  const [homeDraft, setHomeDraft] = useState<HomepageContent>(homepage);
  useEffect(() => {
    setHomeDraft(homepage);
  }, [homepage]);

  const actorLabel = isFirebaseConfigured ? fbUser?.email || 'Admin' : 'Preview Admin';

  useEffect(() => {
    if (!isFirebaseConfigured || !auth) {
      setAuthChecking(false);
      return;
    }
    const unsub = onAuthStateChanged(auth, (u) => {
      setFbUser(u);
      setAuthChecking(false);
    });
    return () => unsub();
  }, []);

  const isAuthenticated = isFirebaseConfigured ? Boolean(fbUser) : allowLocalPreview && previewUnlocked;

  const notify = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3200);
  };

  const loadAdminRecords = useCallback(async () => {
    const [enqList, logList] = await Promise.all([
      fetchEnquiries().catch(() => []),
      fetchActivityLogs().catch(() => []),
    ]);
    setEnquiries(enqList);
    setLogs(logList);
  }, []);

  useEffect(() => {
    if (!isAuthenticated) return;
    void loadAdminRecords();
  }, [isAuthenticated, loadAdminRecords]);

  const handleFirebaseLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!auth) return;
    setLoginError('');
    setLoggingIn(true);
    try {
      const cred = await signInWithEmailAndPassword(auth, email.trim(), password);
      await logActivity({
        action: 'admin.login',
        entityType: 'auth',
        actor: cred.user.email || 'Admin',
        summary: `Administrator signed in (${cred.user.email || 'Firebase Auth'})`,
      });
    } catch {
      setLoginError('Invalid administrator credentials or account not authorized.');
    } finally {
      setLoggingIn(false);
    }
  };

  const handlePreviewUnlock = async () => {
    await logActivity({
      action: 'admin.login',
      entityType: 'auth',
      actor: 'Preview Admin',
      summary: 'Opened local preview administrator dashboard',
    });
    setPreviewUnlocked(true);
  };

  const handleSignOut = async () => {
    await logActivity({
      action: 'admin.logout',
      entityType: 'auth',
      actor: actorLabel,
      summary: `Administrator signed out (${actorLabel})`,
    });
    if (isFirebaseConfigured && auth) {
      await signOut(auth);
    }
    setPreviewUnlocked(false);
  };

  // ---------- PRODUCT ACTIONS ----------
  const openNewProduct = () => {
    const defaultCat = categories[0];
    setIsNewProduct(true);
    setFeaturesText('');
    setEditing({
      id: `prod-${Date.now()}`,
      slug: '',
      name: '',
      modelNumber: '',
      categorySlug: defaultCat?.slug || 'laboratory-furniture',
      categoryName: defaultCat?.name || 'Laboratory Furniture',
      shortDescription: '',
      description: '',
      image: '/assets/products/chemistry-lab/chemistry-lab-blue-white-01.jpg',
      specifications: [{ label: 'Construction', value: '' }],
      features: [],
      sourcePdf: 'TECHNICO FURNITURE CATALOGUE-FULL RANGE.pdf',
      pdfPage: 1,
      cataloguePage: 1,
      featured: false,
    });
  };

  const openEditProduct = (p: Product) => {
    setIsNewProduct(false);
    setFeaturesText((p.features || []).join('\n'));
    setEditing({
      ...p,
      specifications: p.specifications?.length ? [...p.specifications] : [{ label: '', value: '' }],
    });
  };

  const handleSaveProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing || !editing.name.trim()) return;
    const catObj = categories.find((c) => c.slug === editing.categorySlug);
    const cleanedSlug =
      editing.slug.trim() ||
      editing.name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '');
    const cleanedSpecs = editing.specifications.filter((s) => s.label.trim() && s.value.trim());
    const cleanedFeatures = featuresText
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean);

    await saveProduct(
      {
        ...editing,
        slug: cleanedSlug,
        categoryName: catObj?.name || editing.categoryName,
        specifications: cleanedSpecs,
        features: cleanedFeatures,
      },
      isNewProduct,
      actorLabel
    );
    await refreshData();
    await loadAdminRecords();
    setEditing(null);
    notify(isNewProduct ? 'Product added & logged.' : 'Product updated & logged.');
  };

  const handleDeleteProduct = async (prod: Product) => {
    if (!window.confirm(`Delete "${prod.name}" from the catalogue?`)) return;
    await deleteProduct(prod.id, prod.name, actorLabel);
    await refreshData();
    await loadAdminRecords();
    notify('Product deleted & logged.');
  };

  const handleImageUpload = async (file: File) => {
    if (!editing) return;
    setUploading(true);
    try {
      const url = await uploadProductImage(file, editing.categorySlug);
      setEditing({ ...editing, image: url });
      notify('Image uploaded successfully.');
    } catch {
      notify('Image upload failed.');
    } finally {
      setUploading(false);
    }
  };

  // ---------- CATEGORY ACTIONS ----------
  const openNewCategory = () => {
    setIsNewCat(true);
    setEditingCat({
      id: `cat-${Date.now()}`,
      slug: '',
      name: '',
      shortName: '',
      description: '',
      image: '/assets/products/chemistry-lab/chemistry-lab-blue-white-01.jpg',
      cataloguePage: '',
      featured: false,
      order: categories.length + 1,
    });
  };

  const handleSaveCategory = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingCat || !editingCat.name.trim()) return;
    const slug =
      editingCat.slug.trim() ||
      editingCat.name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '');
    await saveCategory(
      {
        ...editingCat,
        slug,
        shortName: editingCat.shortName.trim() || editingCat.name.trim(),
      },
      isNewCat,
      actorLabel
    );
    await refreshData();
    await loadAdminRecords();
    setEditingCat(null);
    notify(isNewCat ? 'Category added & logged.' : 'Category updated & logged.');
  };

  const handleDeleteCategory = async (cat: ProductCategory) => {
    if (!window.confirm(`Delete category "${cat.name}"?`)) return;
    await deleteCategory(cat.id, cat.name, actorLabel);
    await refreshData();
    await loadAdminRecords();
    notify('Category deleted & logged.');
  };

  // ---------- ENQUIRY ACTIONS ----------
  const handleStatusChange = async (enq: Enquiry, status: EnquiryStatus) => {
    await updateEnquiryStatus(enq.id, status, enq.status, actorLabel);
    await loadAdminRecords();
    notify(`Enquiry status updated to "${status}".`);
  };

  const handleDeleteEnquiry = async (enq: Enquiry) => {
    if (!window.confirm(`Delete enquiry ${enq.id} from ${enq.fullName}?`)) return;
    await deleteEnquiry(enq.id, actorLabel);
    await loadAdminRecords();
    notify('Enquiry deleted & logged.');
  };

  const handleSaveHomepage = async (e: React.FormEvent) => {
    e.preventDefault();
    await saveHomepageContent(homeDraft, actorLabel);
    await refreshData();
    await loadAdminRecords();
    notify('Homepage content saved & logged.');
  };

  const filteredProds = useMemo(
    () =>
      products.filter(
        (p) =>
          p.name.toLowerCase().includes(prodSearch.toLowerCase()) ||
          (p.modelNumber || '').toLowerCase().includes(prodSearch.toLowerCase()) ||
          p.categoryName.toLowerCase().includes(prodSearch.toLowerCase())
      ),
    [products, prodSearch]
  );

  const filteredEnquiries = useMemo(
    () =>
      enquiries.filter((e) => {
        if (enqFilter !== 'all' && e.status !== enqFilter) return false;
        const q = enqSearch.trim().toLowerCase();
        if (!q) return true;
        return (
          e.id.toLowerCase().includes(q) ||
          e.fullName.toLowerCase().includes(q) ||
          e.company.toLowerCase().includes(q) ||
          e.email.toLowerCase().includes(q) ||
          (e.productName || '').toLowerCase().includes(q)
        );
      }),
    [enquiries, enqFilter, enqSearch]
  );

  const filteredLogs = useMemo(
    () =>
      logs.filter((l) => {
        if (logFilter !== 'all' && l.entityType !== logFilter) return false;
        const q = logSearch.trim().toLowerCase();
        if (!q) return true;
        return (
          l.action.toLowerCase().includes(q) ||
          l.summary.toLowerCase().includes(q) ||
          l.actor.toLowerCase().includes(q) ||
          (l.details || '').toLowerCase().includes(q)
        );
      }),
    [logs, logFilter, logSearch]
  );

  if (authChecking) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F4F7FB]">
        <Seo title="Admin Portal — TECHNICO" description="Restricted administrator portal." path="/admin" noIndex />
        <Loader2 className="h-8 w-8 animate-spin text-[#1D63B8]" />
      </div>
    );
  }

  // ---------- LOGIN SCREEN ----------
  if (!isAuthenticated) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#F4F7FB] px-5 py-12">
        <Seo title="Admin Portal — TECHNICO" description="Restricted administrator portal." path="/admin" noIndex />
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="w-full max-w-md overflow-hidden rounded-xl border border-[#DCE5F0] bg-white shadow-elevated"
        >
          <div className="bg-[#0B2545] px-6 py-7 text-center text-white">
            <div className="mx-auto inline-flex rounded-lg bg-white px-4 py-2.5 shadow-sm">
              <img
                src={SITE_CONFIG.logoPath}
                alt="TECHNICO LABORATORY PRODUCTS"
                className="h-5 w-auto max-w-[230px] object-contain"
              />
            </div>
            <h1 className="mt-4 text-xl font-bold">Administrator Portal</h1>
            <p className="mt-1 text-xs text-white/75">
              Manage catalogue database, categories, enquiries, audit logs, and homepage copy.
            </p>
          </div>

          <div className="p-6">
            {isFirebaseConfigured ? (
              <form onSubmit={handleFirebaseLogin} className="space-y-4">
                {loginError && (
                  <p className="rounded-md border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700">
                    {loginError}
                  </p>
                )}
                <div>
                  <label className="mb-1 block text-xs font-semibold text-[#0F1D2E]">Admin Email</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full rounded-md border border-[#B0CAE7] bg-[#F4F7FB] px-3.5 py-2.5 text-sm focus:border-[#1D63B8] focus:bg-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-[#0F1D2E]">Password</label>
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full rounded-md border border-[#B0CAE7] bg-[#F4F7FB] px-3.5 py-2.5 text-sm focus:border-[#1D63B8] focus:bg-white focus:outline-none"
                  />
                </div>
                <button type="submit" disabled={loggingIn} className="btn-primary w-full">
                  <Lock className="h-4 w-4" />
                  {loggingIn ? 'Signing in...' : 'Sign In Securely'}
                </button>
              </form>
            ) : allowLocalPreview ? (
              <div className="space-y-4">
                <div className="flex items-start gap-2.5 rounded-lg border border-[#B0CAE7] bg-[#EEF4FA] p-4 text-xs leading-relaxed text-[#0B2545]">
                  <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-[#1D63B8]" />
                  <div>
                    <p className="font-bold">Local Dev Preview Mode</p>
                    <p className="mt-1 text-[#52657A]">
                      Available only during local development (<code>import.meta.env.DEV</code>). Production
                      builds lock this portal until Firebase credentials are configured.
                    </p>
                  </div>
                </div>
                <button type="button" onClick={() => void handlePreviewUnlock()} className="btn-primary w-full">
                  Open Local Preview Dashboard
                </button>
              </div>
            ) : (
              <div className="space-y-3 text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 text-[#0B2545]">
                  <Lock className="h-5 w-5" />
                </div>
                <h2 className="text-lg font-bold text-[#0F1D2E]">Admin unavailable</h2>
                <p className="text-xs leading-relaxed text-[#52657A]">
                  Administrator authentication is not configured for this deployment. No local preview
                  bypass is permitted in production.
                </p>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    );
  }

  const newEnquiriesCount = enquiries.filter((e) => e.status === 'new').length;

  return (
    <div className="flex min-h-screen flex-col bg-[#F4F7FB] lg:flex-row">
      <Seo title="Admin Dashboard — TECHNICO" description="Restricted administrator portal." path="/admin" noIndex />
      <AdminSidebar
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        onSignOut={() => void handleSignOut()}
        newEnquiriesCount={newEnquiriesCount}
      />

      <main className="flex-1 p-5 sm:p-8">
        {!isFirebaseConfigured && (
          <div className="mb-6 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[#B0CAE7] bg-[#EEF4FA] px-4 py-2.5 text-xs text-[#0B2545]">
            <div className="flex items-center gap-2">
              <AlertTriangle className="h-4 w-4 shrink-0 text-[#1D63B8]" />
              <span>
                <strong>Preview Mode:</strong> Database &amp; activity logs persist in this browser&apos;s{' '}
                <code>localStorage</code>. Add <code>.env.local</code> Firebase credentials for live cloud sync.
              </span>
            </div>
            <button
              type="button"
              onClick={() => void loadAdminRecords()}
              className="inline-flex items-center gap-1 font-semibold text-[#1D63B8] hover:underline"
            >
              <RefreshCw className="h-3.5 w-3.5" /> Refresh
            </button>
          </div>
        )}

        <AnimatePresence>
          {toast && (
            <motion.div
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              className="fixed right-5 top-5 z-50 flex items-center gap-2 rounded-lg bg-[#0B2545] px-4 py-3 text-xs font-semibold text-white shadow-elevated"
            >
              <CheckCircle2 className="h-4 w-4 text-[#93C5FD]" />
              <span>{toast}</span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* OVERVIEW */}
        {activeTab === 'overview' && (
          <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="text-2xl font-extrabold text-[#0F1D2E]">Dashboard Overview</h1>
            <p className="mt-1 text-sm text-[#52657A]">
              Live status of your TECHNICO catalogue, enquiries, and audit activity logs.
            </p>
            <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
              {[
                { label: 'Total Products', value: products.length, icon: Package },
                { label: 'Categories', value: categories.length, icon: FolderKanban },
                { label: 'Enquiries', value: enquiries.length, icon: MessageSquareText },
                { label: 'Activity Logs', value: logs.length, icon: Activity },
              ].map((stat) => {
                const Icon = stat.icon;
                return (
                  <div key={stat.label} className="rounded-xl border border-[#DCE5F0] bg-white p-6 shadow-subtle">
                    <div className="flex items-center justify-between">
                      <p className="text-xs font-bold uppercase tracking-wider text-[#52657A]">
                        {stat.label}
                      </p>
                      <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#EEF4FA] text-[#1D63B8]">
                        <Icon className="h-4 w-4" />
                      </span>
                    </div>
                    <p className="mt-3 text-3xl font-extrabold text-[#0B2545]">{stat.value}</p>
                  </div>
                );
              })}
            </div>

            <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
              <div className="rounded-xl border border-[#DCE5F0] bg-white p-6 shadow-subtle">
                <h2 className="text-base font-bold text-[#0F1D2E]">Quick Actions</h2>
                <div className="mt-4 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setActiveTab('products');
                      openNewProduct();
                    }}
                    className="btn-primary text-xs"
                  >
                    <Plus className="h-4 w-4" /> Add New Product
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveTab('categories');
                      openNewCategory();
                    }}
                    className="btn-outline text-xs"
                  >
                    <Plus className="h-4 w-4" /> Add Category
                  </button>
                  <button type="button" onClick={() => setActiveTab('enquiries')} className="btn-outline text-xs">
                    Enquiries ({newEnquiriesCount} new)
                  </button>
                  <button type="button" onClick={() => setActiveTab('logs')} className="btn-outline text-xs">
                    View Audit Logs
                  </button>
                </div>
              </div>

              <div className="rounded-xl border border-[#DCE5F0] bg-white p-6 shadow-subtle">
                <h2 className="text-base font-bold text-[#0F1D2E]">Recent Activity</h2>
                <ul className="mt-4 space-y-2.5">
                  {logs.slice(0, 5).map((l) => (
                    <li key={l.id} className="flex items-start justify-between gap-3 border-b border-[#DCE5F0] pb-2 text-xs last:border-0 last:pb-0">
                      <div className="min-w-0">
                        <p className="truncate font-semibold text-[#0F1D2E]">{l.summary}</p>
                        <p className="text-[11px] text-[#52657A]">{l.actor}</p>
                      </div>
                      <span className="shrink-0 text-[10.5px] text-[#52657A]">
                        {new Date(l.timestamp).toLocaleDateString()}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        )}

        {/* PRODUCTS */}
        {activeTab === 'products' && (
          <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <h1 className="text-2xl font-extrabold text-[#0F1D2E]">Manage Products</h1>
                <p className="mt-1 text-sm text-[#52657A]">
                  Full CRUD for products, technical specification rows, features, and images.
                </p>
              </div>
              <button type="button" onClick={openNewProduct} className="btn-primary text-xs">
                <Plus className="h-4 w-4" /> Add Product
              </button>
            </div>

            <div className="relative mt-5 max-w-md">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#52657A]" />
              <input
                type="text"
                value={prodSearch}
                onChange={(e) => setProdSearch(e.target.value)}
                placeholder="Filter products by name, model, or category..."
                className="w-full rounded-md border border-[#B0CAE7] bg-white py-2 pl-9 pr-3 text-sm focus:border-[#1D63B8] focus:outline-none"
              />
            </div>

            <div className="mt-5 overflow-hidden rounded-xl border border-[#DCE5F0] bg-white shadow-subtle">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="bg-[#EEF4FA] text-xs font-bold uppercase tracking-wider text-[#0B2545]">
                    <tr>
                      <th className="px-4 py-3">Product</th>
                      <th className="px-4 py-3">Category</th>
                      <th className="px-4 py-3">Model</th>
                      <th className="px-4 py-3">Specs</th>
                      <th className="px-4 py-3 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#DCE5F0]">
                    {filteredProds.map((p) => (
                      <tr key={p.id} className="transition-colors hover:bg-[#F4F7FB]">
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-3">
                            <img
                              src={p.image}
                              alt=""
                              className="h-10 w-10 rounded border border-[#DCE5F0] bg-white object-contain p-0.5"
                            />
                            <span className="font-semibold text-[#0F1D2E]">{p.name}</span>
                          </div>
                        </td>
                        <td className="px-4 py-3 text-xs text-[#52657A]">{p.categoryName}</td>
                        <td className="px-4 py-3 font-mono text-xs text-[#0B2545]">{p.modelNumber || '—'}</td>
                        <td className="px-4 py-3 text-xs text-[#52657A]">{p.specifications?.length || 0} rows</td>
                        <td className="px-4 py-3 text-right">
                          <div className="inline-flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => openEditProduct(p)}
                              aria-label={`Edit ${p.name}`}
                              className="rounded p-1.5 text-[#1D63B8] hover:bg-[#EEF4FA]"
                            >
                              <Edit3 className="h-4 w-4" />
                            </button>
                            <button
                              type="button"
                              onClick={() => void handleDeleteProduct(p)}
                              aria-label={`Delete ${p.name}`}
                              className="rounded p-1.5 text-red-600 hover:bg-red-50"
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
          </motion.div>
        )}

        {/* CATEGORIES (FULL CRUD) */}
        {activeTab === 'categories' && (
          <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <h1 className="text-2xl font-extrabold text-[#0F1D2E]">Manage Categories</h1>
                <p className="mt-1 text-sm text-[#52657A]">
                  {categories.length} categories driving the mega menu and catalogue navigation routes.
                </p>
              </div>
              <button type="button" onClick={openNewCategory} className="btn-primary text-xs">
                <Plus className="h-4 w-4" /> Add Category
              </button>
            </div>
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {categories.map((cat) => {
                const count = products.filter((p) => p.categorySlug === cat.slug).length;
                return (
                  <div
                    key={cat.id}
                    className="flex items-center gap-4 rounded-xl border border-[#DCE5F0] bg-white p-4 shadow-subtle"
                  >
                    <img
                      src={cat.image}
                      alt=""
                      className="h-14 w-14 shrink-0 rounded-lg border border-[#DCE5F0] bg-[#F4F7FB] object-contain p-1"
                    />
                    <div className="min-w-0 flex-1">
                      <h3 className="truncate text-sm font-bold text-[#0F1D2E]">{cat.shortName}</h3>
                      <p className="truncate text-xs text-[#52657A]">/products/{cat.slug}</p>
                      <p className="mt-1 text-[11px] font-semibold text-[#1D63B8]">
                        {count} {count === 1 ? 'product' : 'products'} · Order #{cat.order}
                      </p>
                    </div>
                    <div className="flex flex-col gap-1">
                      <button
                        type="button"
                        onClick={() => {
                          setIsNewCat(false);
                          setEditingCat({ ...cat });
                        }}
                        aria-label={`Edit ${cat.name}`}
                        className="rounded p-1.5 text-[#1D63B8] hover:bg-[#EEF4FA]"
                      >
                        <Edit3 className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => void handleDeleteCategory(cat)}
                        aria-label={`Delete ${cat.name}`}
                        className="rounded p-1.5 text-red-600 hover:bg-red-50"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        )}

        {/* ENQUIRIES */}
        {activeTab === 'enquiries' && (
          <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <h1 className="text-2xl font-extrabold text-[#0F1D2E]">Customer Enquiries</h1>
                <p className="mt-1 text-sm text-[#52657A]">
                  Filter, update status, delete, or export quotation requests to CSV.
                </p>
              </div>
              <button
                type="button"
                disabled={filteredEnquiries.length === 0}
                onClick={() => exportEnquiriesToCsv(filteredEnquiries)}
                className="btn-outline text-xs disabled:opacity-50"
              >
                <Download className="h-4 w-4" /> Export CSV
              </button>
            </div>

            <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center">
              <div className="relative flex-1 max-w-md">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#52657A]" />
                <input
                  type="text"
                  value={enqSearch}
                  onChange={(e) => setEnqSearch(e.target.value)}
                  placeholder="Search by ID, name, company, or product..."
                  className="w-full rounded-md border border-[#B0CAE7] bg-white py-2 pl-9 pr-3 text-sm focus:border-[#1D63B8] focus:outline-none"
                />
              </div>
              <div className="flex flex-wrap gap-1.5">
                {(['all', 'new', 'contacted', 'quoted', 'closed'] as const).map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setEnqFilter(s)}
                    className={`rounded-full px-3 py-1.5 text-xs font-semibold capitalize transition-colors ${
                      enqFilter === s
                        ? 'bg-[#0B2545] text-white'
                        : 'border border-[#DCE5F0] bg-white text-[#52657A] hover:bg-[#EEF4FA]'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            {filteredEnquiries.length === 0 ? (
              <div className="mt-8 rounded-xl border border-dashed border-[#B8C8DC] bg-white p-12 text-center">
                <MessageSquareText className="mx-auto h-10 w-10 text-[#1D63B8]/50" />
                <p className="mt-3 text-sm font-semibold text-[#0F1D2E]">No enquiries found</p>
                <p className="mt-1 text-xs text-[#52657A]">
                  Submit an enquiry via the Contact page to see it tracked here and in Activity Logs.
                </p>
              </div>
            ) : (
              <div className="mt-6 space-y-4">
                {filteredEnquiries.map((enq) => (
                  <div key={enq.id} className="rounded-xl border border-[#DCE5F0] bg-white p-5 shadow-subtle">
                    <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-mono text-xs font-bold text-[#0B2545]">{enq.id}</span>
                          <span
                            className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase ${STATUS_BADGES[enq.status]}`}
                          >
                            {enq.status}
                          </span>
                          <span className="text-xs text-[#52657A]">
                            {new Date(enq.createdAt).toLocaleString()}
                          </span>
                        </div>
                        <h3 className="mt-2 text-base font-bold text-[#0F1D2E]">
                          {enq.fullName} — <span className="font-medium text-[#52657A]">{enq.company}</span>
                        </h3>
                        <p className="mt-1 text-xs text-[#52657A]">
                          {enq.email} · {enq.phone} {enq.city ? `· ${enq.city}` : ''}
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <select
                          value={enq.status}
                          onChange={(e) => void handleStatusChange(enq, e.target.value as EnquiryStatus)}
                          className="rounded-md border border-[#B0CAE7] bg-[#F4F7FB] px-3 py-1.5 text-xs font-semibold text-[#0B2545]"
                        >
                          <option value="new">New</option>
                          <option value="contacted">Contacted</option>
                          <option value="quoted">Quoted</option>
                          <option value="closed">Closed</option>
                        </select>
                        <button
                          type="button"
                          onClick={() => void handleDeleteEnquiry(enq)}
                          aria-label={`Delete enquiry ${enq.id}`}
                          className="rounded-md p-1.5 text-red-600 hover:bg-red-50"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                    {(enq.productCategory || enq.productName || enq.quantity) && (
                      <div className="mt-3 flex flex-wrap gap-2 text-xs">
                        {enq.productCategory && (
                          <span className="rounded bg-[#EEF4FA] px-2.5 py-1 font-medium text-[#0B2545]">
                            Category: {enq.productCategory}
                          </span>
                        )}
                        {enq.productName && (
                          <span className="rounded bg-[#EEF4FA] px-2.5 py-1 font-medium text-[#0B2545]">
                            Product: {enq.productName}
                          </span>
                        )}
                        {enq.quantity && (
                          <span className="rounded bg-[#EEF4FA] px-2.5 py-1 font-medium text-[#0B2545]">
                            Qty: {enq.quantity}
                          </span>
                        )}
                      </div>
                    )}
                    <p className="mt-3 rounded-md bg-[#F4F7FB] p-3 text-xs leading-relaxed text-[#0F1D2E]">
                      {enq.message}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </motion.div>
        )}

        {/* ACTIVITY LOGS */}
        {activeTab === 'logs' && (
          <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <h1 className="text-2xl font-extrabold text-[#0F1D2E]">Database Activity Logs</h1>
                <p className="mt-1 text-sm text-[#52657A]">
                  Immutable audit trail tracking enquiries, product updates, category edits, and admin sessions.
                </p>
              </div>
              <button
                type="button"
                disabled={filteredLogs.length === 0}
                onClick={() => exportLogsToCsv(filteredLogs)}
                className="btn-outline text-xs disabled:opacity-50"
              >
                <Download className="h-4 w-4" /> Export Logs CSV
              </button>
            </div>

            <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center">
              <div className="relative flex-1 max-w-md">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#52657A]" />
                <input
                  type="text"
                  value={logSearch}
                  onChange={(e) => setLogSearch(e.target.value)}
                  placeholder="Search action, summary, or actor..."
                  className="w-full rounded-md border border-[#B0CAE7] bg-white py-2 pl-9 pr-3 text-sm focus:border-[#1D63B8] focus:outline-none"
                />
              </div>
              <div className="flex flex-wrap gap-1.5">
                {(['all', 'enquiry', 'product', 'category', 'homepage', 'auth', 'system'] as const).map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setLogFilter(t)}
                    className={`rounded-full px-3 py-1.5 text-xs font-semibold capitalize transition-colors ${
                      logFilter === t
                        ? 'bg-[#0B2545] text-white'
                        : 'border border-[#DCE5F0] bg-white text-[#52657A] hover:bg-[#EEF4FA]'
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-5 overflow-hidden rounded-xl border border-[#DCE5F0] bg-white shadow-subtle">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="bg-[#EEF4FA] text-xs font-bold uppercase tracking-wider text-[#0B2545]">
                    <tr>
                      <th className="px-4 py-3">Timestamp</th>
                      <th className="px-4 py-3">Type</th>
                      <th className="px-4 py-3">Action</th>
                      <th className="px-4 py-3">Summary</th>
                      <th className="px-4 py-3">Actor</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#DCE5F0]">
                    {filteredLogs.length === 0 ? (
                      <tr>
                        <td colSpan={5} className="px-4 py-10 text-center text-xs text-[#52657A]">
                          No log entries match your current filter.
                        </td>
                      </tr>
                    ) : (
                      filteredLogs.map((log) => (
                        <tr key={log.id} className="hover:bg-[#F4F7FB]">
                          <td className="whitespace-nowrap px-4 py-3 font-mono text-[11px] text-[#52657A]">
                            {new Date(log.timestamp).toLocaleString()}
                          </td>
                          <td className="px-4 py-3">
                            <span
                              className={`inline-block rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase ${LOG_BADGES[log.entityType]}`}
                            >
                              {log.entityType}
                            </span>
                          </td>
                          <td className="whitespace-nowrap px-4 py-3 font-mono text-[11.5px] font-semibold text-[#1D63B8]">
                            {log.action}
                          </td>
                          <td className="px-4 py-3 text-xs text-[#0F1D2E]">
                            <p className="font-semibold">{log.summary}</p>
                            {log.details && <p className="mt-0.5 text-[11px] text-[#52657A]">{log.details}</p>}
                          </td>
                          <td className="whitespace-nowrap px-4 py-3 text-xs font-medium text-[#52657A]">
                            {log.actor}
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </motion.div>
        )}

        {/* CATALOGUES */}
        {activeTab === 'catalogues' && (
          <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="text-2xl font-extrabold text-[#0F1D2E]">Catalogue Downloads</h1>
            <p className="mt-1 text-sm text-[#52657A]">
              Active downloadable PDFs and separate third-party reference catalogues.
            </p>
            <div className="mt-6 space-y-4">
              {CATALOGUES.map((c) => (
                <div
                  key={c.id}
                  className="flex flex-col justify-between gap-4 rounded-xl border border-[#DCE5F0] bg-white p-5 shadow-subtle sm:flex-row sm:items-center"
                >
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#1D63B8]">
                      {c.manufacturer} · {c.pages} Pages
                    </span>
                    <h3 className="mt-1 text-base font-bold text-[#0F1D2E]">{c.title}</h3>
                    <p className="mt-1 text-xs text-[#52657A]">
                      Status:{' '}
                      <strong className={c.status === 'available' ? 'text-[#1D63B8]' : 'text-amber-700'}>
                        {c.status === 'available'
                          ? 'Published Download'
                          : 'Enquiry Only (Unconfirmed Brand Relationship)'}
                      </strong>
                    </p>
                  </div>
                  {c.fileUrl && (
                    <a
                      href={c.fileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-outline shrink-0 text-xs"
                    >
                      Preview PDF
                    </a>
                  )}
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* HOMEPAGE CONTENT */}
        {activeTab === 'homepage' && (
          <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="max-w-2xl">
            <h1 className="text-2xl font-extrabold text-[#0F1D2E]">Edit Homepage Content</h1>
            <p className="mt-1 text-sm text-[#52657A]">
              Update key headlines and introductory copy shown on the homepage. Every change is recorded in Activity Logs.
            </p>
            <form
              onSubmit={(e) => void handleSaveHomepage(e)}
              className="mt-6 space-y-4 rounded-xl border border-[#DCE5F0] bg-white p-6 shadow-subtle"
            >
              <div>
                <label className="mb-1 block text-xs font-semibold text-[#0F1D2E]">Hero Headline</label>
                <input
                  type="text"
                  value={homeDraft.heroHeadline}
                  onChange={(e) => setHomeDraft({ ...homeDraft, heroHeadline: e.target.value })}
                  className="w-full rounded-md border border-[#B0CAE7] bg-[#F4F7FB] px-3.5 py-2 text-sm focus:border-[#1D63B8] focus:bg-white focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-[#0F1D2E]">Hero Supporting Text</label>
                <textarea
                  rows={2}
                  value={homeDraft.heroSubtext}
                  onChange={(e) => setHomeDraft({ ...homeDraft, heroSubtext: e.target.value })}
                  className="w-full rounded-md border border-[#B0CAE7] bg-[#F4F7FB] px-3.5 py-2 text-sm focus:border-[#1D63B8] focus:bg-white focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-[#0F1D2E]">Intro Section Headline</label>
                <input
                  type="text"
                  value={homeDraft.introHeadline}
                  onChange={(e) => setHomeDraft({ ...homeDraft, introHeadline: e.target.value })}
                  className="w-full rounded-md border border-[#B0CAE7] bg-[#F4F7FB] px-3.5 py-2 text-sm focus:border-[#1D63B8] focus:bg-white focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-[#0F1D2E]">Intro Section Body</label>
                <textarea
                  rows={4}
                  value={homeDraft.introBody}
                  onChange={(e) => setHomeDraft({ ...homeDraft, introBody: e.target.value })}
                  className="w-full rounded-md border border-[#B0CAE7] bg-[#F4F7FB] px-3.5 py-2 text-sm focus:border-[#1D63B8] focus:bg-white focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-[#0F1D2E]">CTA Headline</label>
                <input
                  type="text"
                  value={homeDraft.ctaHeadline}
                  onChange={(e) => setHomeDraft({ ...homeDraft, ctaHeadline: e.target.value })}
                  className="w-full rounded-md border border-[#B0CAE7] bg-[#F4F7FB] px-3.5 py-2 text-sm focus:border-[#1D63B8] focus:bg-white focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-[#0F1D2E]">CTA Supporting Text</label>
                <textarea
                  rows={2}
                  value={homeDraft.ctaSubtext}
                  onChange={(e) => setHomeDraft({ ...homeDraft, ctaSubtext: e.target.value })}
                  className="w-full rounded-md border border-[#B0CAE7] bg-[#F4F7FB] px-3.5 py-2 text-sm focus:border-[#1D63B8] focus:bg-white focus:outline-none"
                />
              </div>
              <button type="submit" className="btn-primary">
                Save Homepage Content
              </button>
            </form>
          </motion.div>
        )}
      </main>

      {/* PRODUCT EDIT / ADD MODAL */}
      {editing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#071A31]/65 p-4 backdrop-blur-sm">
          <div className="max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-xl border border-[#DCE5F0] bg-white p-6 shadow-elevated">
            <div className="flex items-center justify-between border-b border-[#DCE5F0] pb-3">
              <h2 className="text-lg font-bold text-[#0B2545]">
                {isNewProduct ? 'Add New Product' : 'Edit Product'}
              </h2>
              <button type="button" onClick={() => setEditing(null)} className="rounded p-1 hover:bg-[#F4F7FB]">
                <X className="h-5 w-5" />
              </button>
            </div>
            <form onSubmit={(e) => void handleSaveProduct(e)} className="mt-5 space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-semibold">Product Name *</label>
                  <input
                    required
                    value={editing.name}
                    onChange={(e) => setEditing({ ...editing, name: e.target.value })}
                    className="w-full rounded-md border border-[#B0CAE7] bg-[#F4F7FB] px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold">Model Number</label>
                  <input
                    value={editing.modelNumber || ''}
                    onChange={(e) => setEditing({ ...editing, modelNumber: e.target.value })}
                    className="w-full rounded-md border border-[#B0CAE7] bg-[#F4F7FB] px-3 py-2 text-sm"
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-semibold">Category</label>
                  <select
                    value={editing.categorySlug}
                    onChange={(e) => setEditing({ ...editing, categorySlug: e.target.value })}
                    className="w-full rounded-md border border-[#B0CAE7] bg-[#F4F7FB] px-3 py-2 text-sm"
                  >
                    {categories.map((c) => (
                      <option key={c.id} value={c.slug}>{c.name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold">Dimensions</label>
                  <input
                    value={editing.dimensions || ''}
                    onChange={(e) => setEditing({ ...editing, dimensions: e.target.value })}
                    className="w-full rounded-md border border-[#B0CAE7] bg-[#F4F7FB] px-3 py-2 text-sm"
                  />
                </div>
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold">Short Description</label>
                <textarea
                  rows={2}
                  value={editing.shortDescription}
                  onChange={(e) => setEditing({ ...editing, shortDescription: e.target.value })}
                  className="w-full rounded-md border border-[#B0CAE7] bg-[#F4F7FB] px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold">Full Description</label>
                <textarea
                  rows={3}
                  value={editing.description}
                  onChange={(e) => setEditing({ ...editing, description: e.target.value })}
                  className="w-full rounded-md border border-[#B0CAE7] bg-[#F4F7FB] px-3 py-2 text-sm"
                />
              </div>

              {/* Specifications Manager */}
              <div className="rounded-lg border border-[#DCE5F0] bg-[#F4F7FB] p-4">
                <div className="mb-2 flex items-center justify-between">
                  <label className="text-xs font-bold uppercase tracking-wider text-[#0B2545]">
                    Technical Specifications
                  </label>
                  <button
                    type="button"
                    onClick={() =>
                      setEditing({
                        ...editing,
                        specifications: [...editing.specifications, { label: '', value: '' }],
                      })
                    }
                    className="inline-flex items-center gap-1 text-xs font-bold text-[#1D63B8] hover:underline"
                  >
                    <Plus className="h-3.5 w-3.5" /> Add Row
                  </button>
                </div>
                <div className="space-y-2">
                  {editing.specifications.map((spec, idx) => (
                    <div key={idx} className="flex gap-2">
                      <input
                        placeholder="Label (e.g. Material)"
                        value={spec.label}
                        onChange={(e) => {
                          const next = [...editing.specifications];
                          next[idx] = { ...next[idx], label: e.target.value };
                          setEditing({ ...editing, specifications: next });
                        }}
                        className="w-1/3 rounded border border-[#B0CAE7] bg-white px-2.5 py-1.5 text-xs"
                      />
                      <input
                        placeholder="Value"
                        value={spec.value}
                        onChange={(e) => {
                          const next = [...editing.specifications];
                          next[idx] = { ...next[idx], value: e.target.value };
                          setEditing({ ...editing, specifications: next });
                        }}
                        className="flex-1 rounded border border-[#B0CAE7] bg-white px-2.5 py-1.5 text-xs"
                      />
                      <button
                        type="button"
                        onClick={() =>
                          setEditing({
                            ...editing,
                            specifications: editing.specifications.filter((_, i) => i !== idx),
                          })
                        }
                        className="rounded p-1.5 text-red-600 hover:bg-red-50"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold">Key Features (one per line)</label>
                <textarea
                  rows={3}
                  value={featuresText}
                  onChange={(e) => setFeaturesText(e.target.value)}
                  className="w-full rounded-md border border-[#B0CAE7] bg-[#F4F7FB] px-3 py-2 text-xs"
                />
              </div>

              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <img
                  src={editing.image}
                  alt=""
                  className="h-16 w-20 rounded border border-[#DCE5F0] bg-[#F4F7FB] object-contain p-1"
                />
                <div className="flex-1">
                  <label className="mb-1 block text-xs font-semibold">Image Path or Upload</label>
                  <div className="flex gap-2">
                    <input
                      value={editing.image}
                      onChange={(e) => setEditing({ ...editing, image: e.target.value })}
                      className="flex-1 rounded-md border border-[#B0CAE7] bg-[#F4F7FB] px-3 py-2 text-xs"
                    />
                    <label className="btn-outline cursor-pointer px-3 py-2 text-xs">
                      <Upload className="h-3.5 w-3.5" />
                      {uploading ? '...' : 'Upload'}
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => {
                          const f = e.target.files?.[0];
                          if (f) void handleImageUpload(f);
                        }}
                      />
                    </label>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2 pt-1">
                <input
                  id="feat-check"
                  type="checkbox"
                  checked={Boolean(editing.featured)}
                  onChange={(e) => setEditing({ ...editing, featured: e.target.checked })}
                />
                <label htmlFor="feat-check" className="text-xs font-semibold text-[#0F1D2E]">
                  Feature on homepage
                </label>
              </div>
              <div className="flex justify-end gap-2 border-t border-[#DCE5F0] pt-4">
                <button type="button" onClick={() => setEditing(null)} className="btn-outline text-xs">
                  Cancel
                </button>
                <button type="submit" className="btn-primary text-xs">
                  Save Product
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* CATEGORY EDIT / ADD MODAL */}
      {editingCat && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#071A31]/65 p-4 backdrop-blur-sm">
          <div className="w-full max-w-lg rounded-xl border border-[#DCE5F0] bg-white p-6 shadow-elevated">
            <div className="flex items-center justify-between border-b border-[#DCE5F0] pb-3">
              <h2 className="text-lg font-bold text-[#0B2545]">
                {isNewCat ? 'Add New Category' : 'Edit Category'}
              </h2>
              <button type="button" onClick={() => setEditingCat(null)} className="rounded p-1 hover:bg-[#F4F7FB]">
                <X className="h-5 w-5" />
              </button>
            </div>
            <form onSubmit={(e) => void handleSaveCategory(e)} className="mt-5 space-y-3.5">
              <div>
                <label className="mb-1 block text-xs font-semibold">Category Full Name *</label>
                <input
                  required
                  value={editingCat.name}
                  onChange={(e) => setEditingCat({ ...editingCat, name: e.target.value })}
                  className="w-full rounded-md border border-[#B0CAE7] bg-[#F4F7FB] px-3 py-2 text-sm"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1 block text-xs font-semibold">Short Label</label>
                  <input
                    value={editingCat.shortName}
                    onChange={(e) => setEditingCat({ ...editingCat, shortName: e.target.value })}
                    className="w-full rounded-md border border-[#B0CAE7] bg-[#F4F7FB] px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold">Display Order</label>
                  <input
                    type="number"
                    value={editingCat.order}
                    onChange={(e) => setEditingCat({ ...editingCat, order: Number(e.target.value) || 1 })}
                    className="w-full rounded-md border border-[#B0CAE7] bg-[#F4F7FB] px-3 py-2 text-sm"
                  />
                </div>
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold">URL Slug (optional)</label>
                <input
                  value={editingCat.slug}
                  onChange={(e) => setEditingCat({ ...editingCat, slug: e.target.value })}
                  placeholder="auto-generated-from-name"
                  className="w-full rounded-md border border-[#B0CAE7] bg-[#F4F7FB] px-3 py-2 font-mono text-xs"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold">Description</label>
                <textarea
                  rows={3}
                  value={editingCat.description}
                  onChange={(e) => setEditingCat({ ...editingCat, description: e.target.value })}
                  className="w-full rounded-md border border-[#B0CAE7] bg-[#F4F7FB] px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold">Image Path</label>
                <input
                  value={editingCat.image}
                  onChange={(e) => setEditingCat({ ...editingCat, image: e.target.value })}
                  className="w-full rounded-md border border-[#B0CAE7] bg-[#F4F7FB] px-3 py-2 text-xs"
                />
              </div>
              <div className="flex justify-end gap-2 border-t border-[#DCE5F0] pt-4">
                <button type="button" onClick={() => setEditingCat(null)} className="btn-outline text-xs">
                  Cancel
                </button>
                <button type="submit" className="btn-primary text-xs">
                  Save Category
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
