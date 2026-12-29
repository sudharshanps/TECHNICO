import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  setDoc,
  updateDoc,
} from 'firebase/firestore';
import { getDownloadURL, ref, uploadBytes } from 'firebase/storage';
import { db, isFirebaseConfigured, storage } from '../lib/firebase';
import { PRODUCT_CATEGORIES } from '../data/categories';
import { INITIAL_PRODUCTS } from '../data/products';
import { DEFAULT_HOMEPAGE_CONTENT } from '../config/site';
import {
  ActivityEntityType,
  ActivityLog,
  Enquiry,
  EnquiryStatus,
  HomepageContent,
  Product,
  ProductCategory,
} from '../types';

const LS_KEYS = {
  products: 'technico_products_v2',
  categories: 'technico_categories_v2',
  enquiries: 'technico_enquiries_v2',
  homepage: 'technico_homepage_v2',
  logs: 'technico_activity_logs_v2',
};

function readLS<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function writeLS<T>(key: string, data: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch {
    // ignore storage quota errors
  }
}

// ---------- ACTIVITY / AUDIT LOGS ----------
export async function logActivity(input: {
  action: string;
  entityType: ActivityEntityType;
  entityId?: string;
  summary: string;
  actor?: string;
  details?: string;
}): Promise<void> {
  const entry: Omit<ActivityLog, 'id'> = {
    action: input.action,
    entityType: input.entityType,
    entityId: input.entityId || '',
    summary: input.summary,
    actor: input.actor || 'Admin',
    details: input.details || '',
    timestamp: new Date().toISOString(),
  };

  if (isFirebaseConfigured && db) {
    try {
      await addDoc(collection(db, 'activityLogs'), entry);
      return;
    } catch {
      // fall through gracefully so UI actions aren't blocked if log rules fail
    }
  }

  const existing = readLS<ActivityLog[]>(LS_KEYS.logs, []);
  const id = `LOG-${Date.now().toString(36).toUpperCase()}-${Math.floor(Math.random() * 999)}`;
  writeLS(LS_KEYS.logs, [{ id, ...entry }, ...existing].slice(0, 500));
}

export async function fetchActivityLogs(): Promise<ActivityLog[]> {
  if (isFirebaseConfigured && db) {
    try {
      const q = query(collection(db, 'activityLogs'), orderBy('timestamp', 'desc'), limit(200));
      const snap = await getDocs(q);
      return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<ActivityLog, 'id'>) }));
    } catch {
      return [];
    }
  }
  const existing = readLS<ActivityLog[]>(LS_KEYS.logs, []);
  if (existing.length === 0) {
    // Seed initial honest system initialization log entry once
    const seed: ActivityLog = {
      id: 'LOG-INIT',
      action: 'system.initialized',
      entityType: 'system',
      summary: 'Catalogue database initialized with original TECHNICO PDF records',
      actor: 'System',
      details: `${INITIAL_PRODUCTS.length} products across ${PRODUCT_CATEGORIES.length} categories ready`,
      timestamp: new Date().toISOString(),
    };
    writeLS(LS_KEYS.logs, [seed]);
    return [seed];
  }
  return existing;
}

export function exportLogsToCsv(logs: ActivityLog[]): void {
  const headers = ['ID', 'Timestamp', 'Action', 'Entity Type', 'Entity ID', 'Actor', 'Summary', 'Details'];
  const esc = (v: string) => `"${(v || '').replace(/"/g, '""')}"`;
  const rows = logs.map((l) =>
    [l.id, l.timestamp, l.action, l.entityType, l.entityId || '', l.actor, l.summary, l.details || '']
      .map(esc)
      .join(',')
  );
  const blob = new Blob([[headers.join(','), ...rows].join('\n')], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', `technico-activity-logs-${new Date().toISOString().slice(0, 10)}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

// ---------- PRODUCTS ----------
export async function fetchProducts(): Promise<Product[]> {
  if (isFirebaseConfigured && db) {
    try {
      const snap = await getDocs(collection(db, 'products'));
      if (!snap.empty) {
        return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<Product, 'id'>) }));
      }
    } catch {
      // fall through to local seed
    }
  }
  return readLS<Product[]>(LS_KEYS.products, INITIAL_PRODUCTS);
}

export async function saveProduct(product: Product, isNew = false, actor = 'Admin'): Promise<void> {
  if (isFirebaseConfigured && db) {
    await setDoc(doc(db, 'products', product.id), product);
  } else {
    const current = readLS<Product[]>(LS_KEYS.products, INITIAL_PRODUCTS);
    const idx = current.findIndex((p) => p.id === product.id);
    const updated = idx >= 0 ? current.map((p) => (p.id === product.id ? product : p)) : [product, ...current];
    writeLS(LS_KEYS.products, updated);
  }
  await logActivity({
    action: isNew ? 'product.created' : 'product.updated',
    entityType: 'product',
    entityId: product.id,
    actor,
    summary: `${isNew ? 'Added' : 'Updated'} product "${product.name}"`,
    details: `Category: ${product.categoryName}${product.modelNumber ? ` · Model: ${product.modelNumber}` : ''}`,
  });
}

export async function deleteProduct(productId: string, productName = productId, actor = 'Admin'): Promise<void> {
  if (isFirebaseConfigured && db) {
    await deleteDoc(doc(db, 'products', productId));
  } else {
    const current = readLS<Product[]>(LS_KEYS.products, INITIAL_PRODUCTS);
    writeLS(
      LS_KEYS.products,
      current.filter((p) => p.id !== productId)
    );
  }
  await logActivity({
    action: 'product.deleted',
    entityType: 'product',
    entityId: productId,
    actor,
    summary: `Deleted product "${productName}"`,
  });
}

// ---------- CATEGORIES ----------
export async function fetchCategories(): Promise<ProductCategory[]> {
  if (isFirebaseConfigured && db) {
    try {
      const snap = await getDocs(collection(db, 'categories'));
      if (!snap.empty) {
        return snap.docs
          .map((d) => ({ id: d.id, ...(d.data() as Omit<ProductCategory, 'id'>) }))
          .sort((a, b) => a.order - b.order);
      }
    } catch {
      // fall through
    }
  }
  return readLS<ProductCategory[]>(LS_KEYS.categories, PRODUCT_CATEGORIES);
}

export async function saveCategory(cat: ProductCategory, isNew = false, actor = 'Admin'): Promise<void> {
  if (isFirebaseConfigured && db) {
    await setDoc(doc(db, 'categories', cat.id), cat);
  } else {
    const current = readLS<ProductCategory[]>(LS_KEYS.categories, PRODUCT_CATEGORIES);
    const idx = current.findIndex((c) => c.id === cat.id);
    const updated = (idx >= 0 ? current.map((c) => (c.id === cat.id ? cat : c)) : [...current, cat]).sort(
      (a, b) => a.order - b.order
    );
    writeLS(LS_KEYS.categories, updated);
  }
  await logActivity({
    action: isNew ? 'category.created' : 'category.updated',
    entityType: 'category',
    entityId: cat.id,
    actor,
    summary: `${isNew ? 'Added' : 'Updated'} category "${cat.name}"`,
    details: `Route: /products/${cat.slug}`,
  });
}

export async function deleteCategory(catId: string, catName = catId, actor = 'Admin'): Promise<void> {
  if (isFirebaseConfigured && db) {
    await deleteDoc(doc(db, 'categories', catId));
  } else {
    const current = readLS<ProductCategory[]>(LS_KEYS.categories, PRODUCT_CATEGORIES);
    writeLS(
      LS_KEYS.categories,
      current.filter((c) => c.id !== catId)
    );
  }
  await logActivity({
    action: 'category.deleted',
    entityType: 'category',
    entityId: catId,
    actor,
    summary: `Deleted category "${catName}"`,
  });
}

// ---------- ENQUIRIES ----------
export async function submitEnquiry(
  payload: Omit<Enquiry, 'id' | 'status' | 'createdAt'>
): Promise<{ id: string; mode: 'firebase' | 'local' }> {
  const docData: Omit<Enquiry, 'id'> = {
    ...payload,
    status: 'new',
    createdAt: new Date().toISOString(),
  };

  let id = '';
  let mode: 'firebase' | 'local' = 'local';

  if (isFirebaseConfigured && db) {
    const docRef = await addDoc(collection(db, 'enquiries'), docData);
    id = docRef.id;
    mode = 'firebase';
  } else if (import.meta.env.DEV) {
    // Dev-only local preview storage; NEVER pretend delivery succeeded in production builds.
    id = `ENQ-${Date.now().toString(36).toUpperCase()}`;
    const existing = readLS<Enquiry[]>(LS_KEYS.enquiries, []);
    writeLS(LS_KEYS.enquiries, [{ id, ...docData }, ...existing]);
  } else {
    throw new Error('Enquiry delivery service is not configured for this deployment.');
  }

  await logActivity({
    action: 'enquiry.created',
    entityType: 'enquiry',
    entityId: id,
    actor: payload.fullName,
    summary: `New enquiry from ${payload.fullName} (${payload.company})`,
    details: payload.productName || payload.productCategory || 'General enquiry',
  });

  return { id, mode };
}

export async function fetchEnquiries(): Promise<Enquiry[]> {
  if (isFirebaseConfigured && db) {
    const q = query(collection(db, 'enquiries'), orderBy('createdAt', 'desc'));
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<Enquiry, 'id'>) }));
  }
  return readLS<Enquiry[]>(LS_KEYS.enquiries, []);
}

export async function updateEnquiryStatus(
  id: string,
  status: EnquiryStatus,
  previousStatus?: EnquiryStatus,
  actor = 'Admin'
): Promise<void> {
  if (isFirebaseConfigured && db) {
    await updateDoc(doc(db, 'enquiries', id), { status });
  } else {
    const existing = readLS<Enquiry[]>(LS_KEYS.enquiries, []);
    writeLS(
      LS_KEYS.enquiries,
      existing.map((e) => (e.id === id ? { ...e, status } : e))
    );
  }
  await logActivity({
    action: 'enquiry.status_updated',
    entityType: 'enquiry',
    entityId: id,
    actor,
    summary: `Updated enquiry ${id} status${previousStatus ? ` (${previousStatus} → ${status})` : ` to ${status}`}`,
  });
}

export async function deleteEnquiry(id: string, actor = 'Admin'): Promise<void> {
  if (isFirebaseConfigured && db) {
    await deleteDoc(doc(db, 'enquiries', id));
  } else {
    const existing = readLS<Enquiry[]>(LS_KEYS.enquiries, []);
    writeLS(
      LS_KEYS.enquiries,
      existing.filter((e) => e.id !== id)
    );
  }
  await logActivity({
    action: 'enquiry.deleted',
    entityType: 'enquiry',
    entityId: id,
    actor,
    summary: `Deleted enquiry ${id}`,
  });
}

// ---------- HOMEPAGE CONTENT ----------
export async function fetchHomepageContent(): Promise<HomepageContent> {
  if (isFirebaseConfigured && db) {
    try {
      const snap = await getDoc(doc(db, 'siteContent', 'homepage'));
      if (snap.exists()) {
        return { ...DEFAULT_HOMEPAGE_CONTENT, ...(snap.data() as Partial<HomepageContent>) };
      }
    } catch {
      // fall through
    }
  }
  return readLS<HomepageContent>(LS_KEYS.homepage, DEFAULT_HOMEPAGE_CONTENT);
}

export async function saveHomepageContent(content: HomepageContent, actor = 'Admin'): Promise<void> {
  if (isFirebaseConfigured && db) {
    await setDoc(doc(db, 'siteContent', 'homepage'), content);
  } else {
    writeLS(LS_KEYS.homepage, content);
  }
  await logActivity({
    action: 'homepage.updated',
    entityType: 'homepage',
    entityId: 'homepage',
    actor,
    summary: 'Updated homepage hero & corporate copy',
    details: `Hero: "${content.heroHeadline}"`,
  });
}

// ---------- IMAGE UPLOAD ----------
export async function uploadProductImage(file: File, folder = 'custom'): Promise<string> {
  if (isFirebaseConfigured && storage) {
    const cleanName = `${Date.now()}-${file.name.replace(/[^a-zA-Z0-9._-]/g, '_')}`;
    const storageRef = ref(storage, `products/${folder}/${cleanName}`);
    await uploadBytes(storageRef, file);
    return getDownloadURL(storageRef);
  }
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error('Unable to read image file'));
    reader.readAsDataURL(file);
  });
}

// ---------- CSV EXPORT ----------
export function exportEnquiriesToCsv(enquiries: Enquiry[]): void {
  const headers = [
    'ID',
    'Date',
    'Full Name',
    'Company / Institution',
    'Email',
    'Phone',
    'City',
    'Category',
    'Product',
    'Quantity',
    'Status',
    'Message',
  ];
  const escape = (v: string) => `"${(v || '').replace(/"/g, '""')}"`;
  const rows = enquiries.map((e) =>
    [
      e.id,
      e.createdAt,
      e.fullName,
      e.company,
      e.email,
      e.phone,
      e.city,
      e.productCategory,
      e.productName,
      e.quantity,
      e.status,
      e.message,
    ]
      .map(escape)
      .join(',')
  );
  const csv = [headers.join(','), ...rows].join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', `technico-enquiries-${new Date().toISOString().slice(0, 10)}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
