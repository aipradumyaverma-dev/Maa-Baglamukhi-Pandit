import { connectToDatabase } from './db';
import { getFallbackStore, persistFallbackStore } from './fallbackStore';
import {
  DEFAULT_PANDIT_PROFILE,
  DEFAULT_TEMPLE_CONFIG,
  DEFAULT_SERVICES,
  DEFAULT_ARTICLES,
  DEFAULT_FAQS,
  DEFAULT_GALLERY_ITEMS,
} from './defaultSeed';
import { PanditProfile } from './models/PanditProfile';
import { TempleConfig } from './models/TempleConfig';
import { Service } from './models/Service';
import { KnowledgeArticle } from './models/KnowledgeArticle';
import { FAQ } from './models/FAQ';
import { GalleryItem } from './models/GalleryItem';
import { Testimonial } from './models/Testimonial';

export async function getPublicTempleConfig() {
  try {
    await connectToDatabase();
    const cfg = await TempleConfig.findOne().lean();
    if (!cfg) {
      const created = await TempleConfig.create(DEFAULT_TEMPLE_CONFIG);
      return JSON.parse(JSON.stringify(created));
    }
    return JSON.parse(JSON.stringify(cfg));
  } catch {
    return getFallbackStore().templeConfig;
  }
}

export async function getPublicPanditProfile() {
  try {
    await connectToDatabase();
    const profile = await PanditProfile.findOne().lean();
    if (!profile) {
      const created = await PanditProfile.create(DEFAULT_PANDIT_PROFILE);
      return JSON.parse(JSON.stringify(created));
    }
    return JSON.parse(JSON.stringify(profile));
  } catch {
    return getFallbackStore().panditProfile;
  }
}

export async function getPublicServices(onlyVisible = true) {
  try {
    await connectToDatabase();
    const count = await Service.countDocuments();
    if (count === 0) {
      await Service.insertMany(DEFAULT_SERVICES);
    }
    const query = onlyVisible ? { isVisible: true } : {};
    const services = await Service.find(query).sort({ displayOrder: 1, createdAt: 1 }).lean();
    return JSON.parse(JSON.stringify(services));
  } catch {
    const all = getFallbackStore().services;
    return onlyVisible ? all.filter((s) => s.isVisible !== false) : all;
  }
}

export async function getPublicServiceBySlug(slug: string) {
  const services = await getPublicServices(true);
  return services.find((s: { slug: string }) => s.slug === slug) || null;
}

export async function getPublicArticles(onlyPublished = true) {
  try {
    await connectToDatabase();
    const count = await KnowledgeArticle.countDocuments();
    if (count === 0) {
      await KnowledgeArticle.insertMany(DEFAULT_ARTICLES);
    }
    const query = onlyPublished ? { status: 'published' } : {};
    const articles = await KnowledgeArticle.find(query)
      .sort({ displayOrder: 1, createdAt: 1 })
      .lean();
    return JSON.parse(JSON.stringify(articles));
  } catch {
    const all = getFallbackStore().articles;
    return onlyPublished ? all.filter((a) => a.status === 'published') : all;
  }
}

export async function getPublicArticleBySlug(slug: string) {
  const articles = await getPublicArticles(true);
  return articles.find((a: { slug: string }) => a.slug === slug) || null;
}

export async function getPublicFAQs(onlyApproved = true) {
  try {
    await connectToDatabase();
    const count = await FAQ.countDocuments();
    if (count === 0) {
      await FAQ.insertMany(DEFAULT_FAQS);
    }
    const query = onlyApproved ? { isApproved: true } : {};
    const faqs = await FAQ.find(query).sort({ displayOrder: 1, createdAt: 1 }).lean();
    return JSON.parse(JSON.stringify(faqs));
  } catch {
    const all = getFallbackStore().faqs;
    return onlyApproved ? all.filter((f) => f.isApproved !== false) : all;
  }
}

export async function getPublicGallery(onlyVisible = true) {
  try {
    await connectToDatabase();
    const count = await GalleryItem.countDocuments();
    if (count === 0) {
      await GalleryItem.insertMany(DEFAULT_GALLERY_ITEMS);
    }
    const query = onlyVisible ? { isVisible: true } : {};
    const items = await GalleryItem.find(query).sort({ displayOrder: 1, createdAt: -1 }).lean();
    return JSON.parse(JSON.stringify(items));
  } catch {
    const all = getFallbackStore().gallery;
    return onlyVisible ? all.filter((g) => g.isVisible !== false) : all;
  }
}

export async function getPublicTestimonials(onlyApproved = true) {
  try {
    await connectToDatabase();
    const query = onlyApproved ? { isApproved: true } : {};
    const list = await Testimonial.find(query).sort({ displayOrder: 1, createdAt: -1 }).lean();
    return JSON.parse(JSON.stringify(list));
  } catch {
    const all = getFallbackStore().testimonials;
    return onlyApproved ? all.filter((t) => t.isApproved === true) : all;
  }
}

export { persistFallbackStore };
