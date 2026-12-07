import { NextRequest, NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/db';
import { requireAdmin } from '@/lib/auth';
import { getPublicServices, persistFallbackStore } from '@/lib/dataAccess';
import { getFallbackStore } from '@/lib/fallbackStore';
import { Service } from '@/lib/models/Service';
import { sanitizeMultiline, sanitizeText } from '@/lib/sanitize';

export async function GET(req: NextRequest) {
  try {
    const includeHidden = req.nextUrl.searchParams.get('all') === 'true';
    if (includeHidden) {
      const auth = requireAdmin(req);
      if (!auth.authenticated) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
      }
      const services = await getPublicServices(false);
      return NextResponse.json({ success: true, services });
    }
    const services = await getPublicServices(true);
    return NextResponse.json({ success: true, services });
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
    const titleEn = sanitizeText(body.titleEn, 160);
    const rawSlug = sanitizeText(body.slug || titleEn, 120)
      .toLowerCase()
      .replace(/[^a-z0-9-]+/g, '-')
      .replace(/^-|-$/g, '');

    if (!titleHi || !titleEn || !rawSlug) {
      return NextResponse.json(
        { error: 'कृपया सेवा का हिन्दी व अंग्रेज़ी नाम तथा स्लग दर्ज करें।' },
        { status: 400 }
      );
    }

    const newServiceData = {
      slug: rawSlug,
      category: body.category === 'other' ? ('other' as const) : ('baglamukhi' as const),
      isSpecialAnushthan: Boolean(body.isSpecialAnushthan),
      titleHi,
      titleEn,
      subtitleHi: sanitizeText(body.subtitleHi || '', 200),
      subtitleEn: sanitizeText(body.subtitleEn || '', 200),
      descriptionHi: sanitizeMultiline(body.descriptionHi || titleHi, 3000),
      descriptionEn: sanitizeMultiline(body.descriptionEn || titleEn, 3000),
      significanceHi: sanitizeMultiline(body.significanceHi || '', 1000),
      significanceEn: sanitizeMultiline(body.significanceEn || '', 1000),
      purposeHi: sanitizeMultiline(body.purposeHi || '', 1000),
      purposeEn: sanitizeMultiline(body.purposeEn || '', 1000),
      processStepsHi: Array.isArray(body.processStepsHi)
        ? body.processStepsHi.map((s: unknown) => sanitizeText(s, 300)).filter(Boolean)
        : [],
      processStepsEn: Array.isArray(body.processStepsEn)
        ? body.processStepsEn.map((s: unknown) => sanitizeText(s, 300)).filter(Boolean)
        : [],
      durationHi: sanitizeText(body.durationHi || '', 120),
      durationEn: sanitizeText(body.durationEn || '', 120),
      samagriHi: sanitizeMultiline(body.samagriHi || '', 1000),
      samagriEn: sanitizeMultiline(body.samagriEn || '', 1000),
      preparationHi: sanitizeMultiline(body.preparationHi || '', 1000),
      preparationEn: sanitizeMultiline(body.preparationEn || '', 1000),
      locations: Array.isArray(body.locations) && body.locations.length > 0
        ? body.locations.filter((l: string) => ['temple', 'home', 'other'].includes(l))
        : ['temple', 'home'],
      pricing: {
        showPrice: Boolean(body.pricing?.showPrice),
        pricingType: ['contact', 'fixed', 'starting'].includes(body.pricing?.pricingType)
          ? body.pricing.pricingType
          : 'contact',
        basePrice: Number(body.pricing?.basePrice) || 0,
        startingPrice: Number(body.pricing?.startingPrice) || 0,
        materialCharges: Number(body.pricing?.materialCharges) || 0,
        travelChargesNote: sanitizeText(body.pricing?.travelChargesNote || '', 300),
        advanceRequired: Boolean(body.pricing?.advanceRequired),
        advanceNoteHi: sanitizeText(body.pricing?.advanceNoteHi || '', 300),
        advanceNoteEn: sanitizeText(body.pricing?.advanceNoteEn || '', 300),
        customQuotationNoteHi: sanitizeText(body.pricing?.customQuotationNoteHi || '', 400),
        customQuotationNoteEn: sanitizeText(body.pricing?.customQuotationNoteEn || '', 400),
      },
      faqs: Array.isArray(body.faqs) ? body.faqs : [],
      badgeHi: sanitizeText(body.badgeHi || 'धार्मिक सेवा', 60),
      badgeEn: sanitizeText(body.badgeEn || 'Sacred Service', 60),
      image: sanitizeText(body.image || '/images/havan.png', 500),
      isVisible: body.isVisible !== undefined ? Boolean(body.isVisible) : true,
      displayOrder: Number(body.displayOrder) || 99,
    };

    try {
      await connectToDatabase();
      const created = await Service.create(newServiceData);
      return NextResponse.json({ success: true, service: created }, { status: 201 });
    } catch {
      const store = getFallbackStore();
      if (store.services.some((s) => s.slug === rawSlug)) {
        return NextResponse.json({ error: 'Service slug already exists' }, { status: 409 });
      }
      const created = {
        _id: 'svc_' + Date.now(),
        ...newServiceData,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      store.services.push(created);
      persistFallbackStore();
      return NextResponse.json({ success: true, service: created }, { status: 201 });
    }
  } catch (error: unknown) {
    const msg = error instanceof Error ? error.message : 'Server error';
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}
