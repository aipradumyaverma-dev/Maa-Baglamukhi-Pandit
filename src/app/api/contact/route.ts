import { NextRequest, NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/db';
import { requireAdmin } from '@/lib/auth';
import { getFallbackStore, persistFallbackStore } from '@/lib/fallbackStore';
import { Contact } from '@/lib/models/Contact';
import {
  sanitizeText,
  sanitizeMultiline,
  sanitizePhone,
  isValidPhone,
  checkRateLimit,
} from '@/lib/sanitize';

export async function POST(req: NextRequest) {
  try {
    const ip =
      req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
      req.headers.get('x-real-ip') ||
      'unknown';

    if (!checkRateLimit(ip, 10, 10 * 60 * 1000)) {
      return NextResponse.json(
        { error: 'कृपया कुछ समय पश्चात पुनः प्रयास करें।' },
        { status: 429 }
      );
    }

    const body = await req.json();
    if (body.website && String(body.website).trim().length > 0) {
      return NextResponse.json({ error: 'Invalid submission' }, { status: 400 });
    }

    const name = sanitizeText(body.name, 120);
    const phone = sanitizePhone(body.phone);
    const email = sanitizeText(body.email || '', 150);
    const subject = sanitizeText(body.subject || 'General Query', 200);
    const message = sanitizeMultiline(body.message, 2000);

    if (!name || !phone || !message) {
      return NextResponse.json(
        { error: 'कृपया नाम, फोन नंबर एवं संदेश दर्ज करें।' },
        { status: 400 }
      );
    }

    if (!isValidPhone(phone)) {
      return NextResponse.json(
        { error: 'कृपया वैध मोबाइल नंबर दर्ज करें।' },
        { status: 400 }
      );
    }

    try {
      await connectToDatabase();
      const newContact = await Contact.create({
        name,
        phone,
        email,
        subject,
        message,
        isRead: false,
      });

      return NextResponse.json(
        {
          success: true,
          message: 'आपका संदेश प्राप्त हो गया है। धन्यवाद।',
          contactId: newContact._id,
        },
        { status: 201 }
      );
    } catch {
      const store = getFallbackStore();
      const fallbackItem = {
        _id: 'mem_c_' + Date.now(),
        name,
        phone,
        email,
        subject,
        message,
        isRead: false,
        createdAt: new Date().toISOString(),
      };
      store.contacts.unshift(fallbackItem);
      persistFallbackStore();

      return NextResponse.json(
        {
          success: true,
          message: 'आपका संदेश प्राप्त हो गया है। धन्यवाद।',
          contactId: fallbackItem._id,
        },
        { status: 201 }
      );
    }
  } catch (error: unknown) {
    const msg = error instanceof Error ? error.message : 'Server error';
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}

export async function GET(req: NextRequest) {
  const auth = requireAdmin(req);
  if (!auth.authenticated) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    try {
      await connectToDatabase();
      const messages = await Contact.find().sort({ createdAt: -1 }).limit(150).lean();
      return NextResponse.json({ success: true, messages });
    } catch {
      return NextResponse.json({ success: true, messages: getFallbackStore().contacts });
    }
  } catch (error: unknown) {
    const msg = error instanceof Error ? error.message : 'Server error';
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}
