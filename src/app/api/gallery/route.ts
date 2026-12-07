import { NextRequest, NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/db';
import { requireAdmin } from '@/lib/auth';
import { getPublicGallery, persistFallbackStore } from '@/lib/dataAccess';
import { getFallbackStore } from '@/lib/fallbackStore';
import { GalleryItem } from '@/lib/models/GalleryItem';
import { sanitizeMultiline, sanitizeText } from '@/lib/sanitize';

const VALID_CATEGORIES = [
  'temple',
  'darshan',
  'havan',
  'pujan',
  'anushthan',
  'mantra',
  'pandit_programs',
  'other_programs',
];

export async function GET(req: NextRequest) {
  try {
    const all = req.nextUrl.searchParams.get('all') === 'true';
    if (all) {
      const auth = requireAdmin(req);
      if (!auth.authenticated) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
      }
      const items = await getPublicGallery(false);
      return NextResponse.json({ success: true, items });
    }
    const items = await getPublicGallery(true);
    return NextResponse.json({ success: true, items });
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
    const titleHi = sanitizeText(body.titleHi, 160);
    const titleEn = sanitizeText(body.titleEn || body.titleHi, 160);
    const url = sanitizeText(body.url, 600);

    if (!titleHi || !url) {
      return NextResponse.json({ error: 'शीर्षक और मीडिया URL/फ़ाइल आवश्यक है।' }, { status: 400 });
    }

    const newItem = {
      titleHi,
      titleEn,
      captionHi: sanitizeMultiline(body.captionHi || '', 400),
      captionEn: sanitizeMultiline(body.captionEn || '', 400),
      category: VALID_CATEGORIES.includes(body.category) ? body.category : 'temple',
      mediaType: body.mediaType === 'video' ? ('video' as const) : ('image' as const),
      url,
      thumbnailUrl: sanitizeText(body.thumbnailUrl || '', 600),
      isAuthenticPhoto: body.isAuthenticPhoto !== undefined ? Boolean(body.isAuthenticPhoto) : true,
      isVisible: body.isVisible !== undefined ? Boolean(body.isVisible) : true,
      displayOrder: Number(body.displayOrder) || 0,
    };

    try {
      await connectToDatabase();
      const created = await GalleryItem.create(newItem);
      return NextResponse.json({ success: true, item: created }, { status: 201 });
    } catch {
      const store = getFallbackStore();
      const created = {
        _id: 'gal_' + Date.now(),
        ...newItem,
        createdAt: new Date().toISOString(),
      };
      store.gallery.unshift(created);
      persistFallbackStore();
      return NextResponse.json({ success: true, item: created }, { status: 201 });
    }
  } catch (error: unknown) {
    const msg = error instanceof Error ? error.message : 'Server error';
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}
