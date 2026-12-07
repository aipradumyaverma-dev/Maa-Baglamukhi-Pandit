import fs from 'fs';
import path from 'path';
import {
  DEFAULT_PANDIT_PROFILE,
  DEFAULT_TEMPLE_CONFIG,
  DEFAULT_SERVICES,
  DEFAULT_ARTICLES,
  DEFAULT_FAQS,
  DEFAULT_GALLERY_ITEMS,
} from './defaultSeed';

export interface StoreShape {
  panditProfile: typeof DEFAULT_PANDIT_PROFILE & { _id?: string; updatedAt?: string };
  templeConfig: typeof DEFAULT_TEMPLE_CONFIG & { _id?: string; updatedAt?: string };
  services: Array<Record<string, unknown>>;
  enquiries: Array<Record<string, unknown>>;
  contacts: Array<Record<string, unknown>>;
  availability: Array<Record<string, unknown>>;
  gallery: Array<Record<string, unknown>>;
  articles: Array<Record<string, unknown>>;
  faqs: Array<Record<string, unknown>>;
  testimonials: Array<Record<string, unknown>>;
}

function buildInitialStore(): StoreShape {
  const now = new Date().toISOString();
  return {
    panditProfile: { _id: 'pandit_1', ...DEFAULT_PANDIT_PROFILE, updatedAt: now },
    templeConfig: { _id: 'config_1', ...DEFAULT_TEMPLE_CONFIG, updatedAt: now },
    services: DEFAULT_SERVICES.map((s, i) => ({
      _id: `svc_${i + 1}`,
      ...s,
      createdAt: now,
      updatedAt: now,
    })),
    enquiries: [],
    contacts: [],
    availability: [],
    gallery: DEFAULT_GALLERY_ITEMS.map((g, i) => ({
      _id: `gal_${i + 1}`,
      ...g,
      createdAt: now,
    })),
    articles: DEFAULT_ARTICLES.map((a, i) => ({
      _id: `art_${i + 1}`,
      ...a,
      createdAt: now,
      updatedAt: now,
    })),
    faqs: DEFAULT_FAQS.map((f, i) => ({
      _id: `faq_${i + 1}`,
      ...f,
      createdAt: now,
      updatedAt: now,
    })),
    testimonials: [],
  };
}

const DATA_FILE = path.join(process.cwd(), '.data', 'fallback-store.json');

const globalWithStore = globalThis as unknown as {
  __baglamukhiFallbackStore?: StoreShape;
};

export function getFallbackStore(): StoreShape {
  if (globalWithStore.__baglamukhiFallbackStore) {
    return globalWithStore.__baglamukhiFallbackStore;
  }

  try {
    if (fs.existsSync(DATA_FILE)) {
      const raw = fs.readFileSync(DATA_FILE, 'utf8');
      const parsed = JSON.parse(raw) as StoreShape;
      if (parsed && parsed.panditProfile && Array.isArray(parsed.services)) {
        globalWithStore.__baglamukhiFallbackStore = parsed;
        return parsed;
      }
    }
  } catch {
    // Ignore read failure and fall back to fresh seed
  }

  const initial = buildInitialStore();
  globalWithStore.__baglamukhiFallbackStore = initial;
  persistFallbackStore();
  return initial;
}

export function persistFallbackStore(): void {
  const store = globalWithStore.__baglamukhiFallbackStore;
  if (!store) return;
  try {
    const dir = path.dirname(DATA_FILE);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    fs.writeFileSync(DATA_FILE, JSON.stringify(store, null, 2), 'utf8');
  } catch {
    // Ignore write failure in read-only serverless environments
  }
}
