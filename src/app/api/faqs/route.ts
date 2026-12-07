import { NextRequest, NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/db';
import { requireAdmin } from '@/lib/auth';
import { getPublicFAQs, persistFallbackStore } from '@/lib/dataAccess';
import { getFallbackStore } from '@/lib/fallbackStore';
import { FAQ } from '@/lib/models/FAQ';
import { sanitizeMultiline, sanitizeText } from '@/lib/sanitize';

export async function GET(req: NextRequest) {
  try {
    const all = req.nextUrl.searchParams.get('all') === 'true';
    if (all) {
      const auth = requireAdmin(req);
      if (!auth.authenticated) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
      }
      const faqs = await getPublicFAQs(false);
      return NextResponse.json({ success: true, faqs });
    }
    const faqs = await getPublicFAQs(true);
    return NextResponse.json({ success: true, faqs });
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
    const questionHi = sanitizeText(body.questionHi, 300);
    const questionEn = sanitizeText(body.questionEn || body.questionHi, 300);
    const answerHi = sanitizeMultiline(body.answerHi, 2000);
    const answerEn = sanitizeMultiline(body.answerEn || body.answerHi, 2000);

    if (!questionHi || !answerHi) {
      return NextResponse.json({ error: 'प्रश्न और उत्तर दोनों आवश्यक हैं।' }, { status: 400 });
    }

    const faqData = {
      category: sanitizeText(body.category || 'General', 80),
      questionHi,
      questionEn,
      answerHi,
      answerEn,
      isApproved: body.isApproved !== undefined ? Boolean(body.isApproved) : true,
      displayOrder: Number(body.displayOrder) || 99,
    };

    try {
      await connectToDatabase();
      const created = await FAQ.create(faqData);
      return NextResponse.json({ success: true, faq: created }, { status: 201 });
    } catch {
      const store = getFallbackStore();
      const created = {
        _id: 'faq_' + Date.now(),
        ...faqData,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      store.faqs.push(created);
      persistFallbackStore();
      return NextResponse.json({ success: true, faq: created }, { status: 201 });
    }
  } catch (error: unknown) {
    const msg = error instanceof Error ? error.message : 'Server error';
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}
