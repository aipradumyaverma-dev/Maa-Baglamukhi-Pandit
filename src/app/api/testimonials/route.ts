import { NextRequest, NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/db';
import { requireAdmin } from '@/lib/auth';
import { getPublicTestimonials, persistFallbackStore } from '@/lib/dataAccess';
import { getFallbackStore } from '@/lib/fallbackStore';
import { Testimonial } from '@/lib/models/Testimonial';
import { sanitizeMultiline, sanitizeText } from '@/lib/sanitize';

export async function GET(req: NextRequest) {
  try {
    const all = req.nextUrl.searchParams.get('all') === 'true';
    if (all) {
      const auth = requireAdmin(req);
      if (!auth.authenticated) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
      }
      const testimonials = await getPublicTestimonials(false);
      return NextResponse.json({ success: true, testimonials });
    }
    const testimonials = await getPublicTestimonials(true);
    return NextResponse.json({ success: true, testimonials });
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
    const devoteeName = sanitizeText(body.devoteeName, 120);
    const city = sanitizeText(body.city, 120);
    const feedbackHi = sanitizeMultiline(body.feedbackHi, 1500);

    if (!devoteeName || !city || !feedbackHi) {
      return NextResponse.json(
        { error: 'कृपया श्रद्धालु का नाम, शहर और अनुभव दर्ज करें।' },
        { status: 400 }
      );
    }

    const data = {
      devoteeName,
      city,
      serviceName: sanitizeText(body.serviceName || '', 150),
      feedbackHi,
      feedbackEn: sanitizeMultiline(body.feedbackEn || '', 1500),
      photoUrl: sanitizeText(body.photoUrl || '', 500),
      isApproved: Boolean(body.isApproved),
      displayOrder: Number(body.displayOrder) || 0,
    };

    try {
      await connectToDatabase();
      const created = await Testimonial.create(data);
      return NextResponse.json({ success: true, testimonial: created }, { status: 201 });
    } catch {
      const store = getFallbackStore();
      const created = {
        _id: 'test_' + Date.now(),
        ...data,
        createdAt: new Date().toISOString(),
      };
      store.testimonials.unshift(created);
      persistFallbackStore();
      return NextResponse.json({ success: true, testimonial: created }, { status: 201 });
    }
  } catch (error: unknown) {
    const msg = error instanceof Error ? error.message : 'Server error';
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}
