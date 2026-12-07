import { NextRequest, NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/db';
import { requireAdmin } from '@/lib/auth';
import { getPublicArticles, persistFallbackStore } from '@/lib/dataAccess';
import { getFallbackStore } from '@/lib/fallbackStore';
import { KnowledgeArticle } from '@/lib/models/KnowledgeArticle';
import { sanitizeMultiline, sanitizeText } from '@/lib/sanitize';

export async function GET(req: NextRequest) {
  try {
    const all = req.nextUrl.searchParams.get('all') === 'true';
    if (all) {
      const auth = requireAdmin(req);
      if (!auth.authenticated) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
      }
      const articles = await getPublicArticles(false);
      return NextResponse.json({ success: true, articles });
    }
    const articles = await getPublicArticles(true);
    return NextResponse.json({ success: true, articles });
  } catch (error: unknown) {
    const msg = error instanceof Error ? error.message : 'Server error';
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  const auth = requireAdmin(req);
  if (!auth.authenticated) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = await req.json();
    const titleHi = sanitizeText(body.titleHi, 200);
    const titleEn = sanitizeText(body.titleEn || body.titleHi, 200);
    const slug = sanitizeText(body.slug || titleEn, 120)
      .toLowerCase()
      .replace(/[^a-z0-9-]+/g, '-')
      .replace(/^-|-$/g, '');

    if (!titleHi || !slug) {
      return NextResponse.json({ error: 'शीर्षक और स्लग आवश्यक है।' }, { status: 400 });
    }

    const articleData = {
      slug,
      titleHi,
      titleEn,
      excerptHi: sanitizeMultiline(body.excerptHi || '', 400),
      excerptEn: sanitizeMultiline(body.excerptEn || '', 400),
      contentHi: sanitizeMultiline(body.contentHi || '', 10000),
      contentEn: sanitizeMultiline(body.contentEn || '', 10000),
      image: sanitizeText(body.image || '/images/mata-rani-hero.png', 500),
      relatedServiceSlugs: Array.isArray(body.relatedServiceSlugs) ? body.relatedServiceSlugs : [],
      tags: Array.isArray(body.tags) ? body.tags : [],
      status: body.status === 'draft' ? ('draft' as const) : ('published' as const),
      seoTitle: sanitizeText(body.seoTitle || '', 200),
      seoDescription: sanitizeMultiline(body.seoDescription || '', 400),
      displayOrder: Number(body.displayOrder) || 99,
    };

    try {
      await connectToDatabase();
      const created = await KnowledgeArticle.create(articleData);
      return NextResponse.json({ success: true, article: created }, { status: 201 });
    } catch {
      const store = getFallbackStore();
      if (store.articles.some((a) => a.slug === slug)) {
        return NextResponse.json({ error: 'Slug already exists' }, { status: 409 });
      }
      const created = {
        _id: 'art_' + Date.now(),
        ...articleData,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      store.articles.push(created);
      persistFallbackStore();
      return NextResponse.json({ success: true, article: created }, { status: 201 });
    }
  } catch (error: unknown) {
    const msg = error instanceof Error ? error.message : 'Server error';
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}
