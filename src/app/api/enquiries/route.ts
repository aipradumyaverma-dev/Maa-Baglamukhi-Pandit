import { NextRequest, NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/db';
import { requireAdmin } from '@/lib/auth';
import { getFallbackStore, persistFallbackStore } from '@/lib/fallbackStore';
import { getPublicServices } from '@/lib/dataAccess';
import { Enquiry } from '@/lib/models/Enquiry';
import {
  sanitizeText,
  sanitizeMultiline,
  sanitizePhone,
  isValidPhone,
  generateReferenceId,
  checkRateLimit,
  isDuplicateSubmission,
} from '@/lib/sanitize';

export async function POST(req: NextRequest) {
  try {
    const ip =
      req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
      req.headers.get('x-real-ip') ||
      'unknown';

    if (!checkRateLimit(ip, 10, 10 * 60 * 1000)) {
      return NextResponse.json(
        {
          error:
            'बहुत अधिक अनुरोध भेजे गए हैं। कृपया कुछ मिनट बाद पुनः प्रयास करें।',
        },
        { status: 429 }
      );
    }

    const body = await req.json();

    // Honeypot anti-spam field
    if (body.website && String(body.website).trim().length > 0) {
      return NextResponse.json({ error: 'Invalid submission' }, { status: 400 });
    }

    const name = sanitizeText(body.name, 120);
    const phone = sanitizePhone(body.phone);
    const whatsappNumber = sanitizePhone(body.whatsappNumber || '');
    const email = sanitizeText(body.email || '', 150);
    const locationType = ['temple', 'home', 'other'].includes(body.locationType)
      ? (body.locationType as 'temple' | 'home' | 'other')
      : 'temple';
    const city =
      locationType === 'temple'
        ? sanitizeText(body.city || 'Nalkheda', 120)
        : sanitizeText(body.city, 120);
    const state =
      locationType === 'temple'
        ? sanitizeText(body.state || 'Madhya Pradesh', 120)
        : sanitizeText(body.state, 120);
    const fullAddress = sanitizeMultiline(body.fullAddress || '', 500);
    const pinCode = sanitizeText(body.pinCode || '', 12);
    const gotra = sanitizeText(body.gotra || '', 100);
    const serviceType = sanitizeText(body.serviceType, 120);
    const preferredDate = sanitizeText(body.preferredDate, 40);
    const preferredTime = sanitizeText(body.preferredTime || '', 60);
    const devoteesCount = Math.max(1, Math.min(500, Number(body.devoteesCount) || 1));
    const sankalpRequirement = sanitizeMultiline(body.sankalpRequirement || '', 1000);
    const specialSankalp = sanitizeMultiline(body.specialSankalp || '', 1000);
    const message = sanitizeMultiline(body.message || '', 1500);

    if (!name || !phone || !serviceType || !preferredDate) {
      return NextResponse.json(
        { error: 'कृपया नाम, मोबाइल नंबर, पूजा सेवा और इच्छुक तिथि अवश्य भरें।' },
        { status: 400 }
      );
    }

    if (!isValidPhone(phone)) {
      return NextResponse.json(
        { error: 'कृपया कम से कम 10 अंकों का वैध मोबाइल नंबर दर्ज करें।' },
        { status: 400 }
      );
    }

    if ((locationType === 'home' || locationType === 'other') && (!fullAddress || !city || !state || !pinCode)) {
      return NextResponse.json(
        {
          error:
            'घर या अन्य स्थान पर पूजा के लिए कृपया पूरा पता, शहर, राज्य और पिन कोड दर्ज करें।',
        },
        { status: 400 }
      );
    }

    const parsedDate = new Date(preferredDate);
    if (Number.isNaN(parsedDate.getTime())) {
      return NextResponse.json(
        { error: 'कृपया मान्य तिथि चुनें।' },
        { status: 400 }
      );
    }

    const dupKey = `${phone.replace(/\D/g, '')}_${serviceType}_${preferredDate}_${locationType}`;
    if (isDuplicateSubmission(dupKey, 2 * 60 * 1000)) {
      return NextResponse.json(
        {
          error:
            'आपकी यही enquiry अभी-अभी प्राप्त हो चुकी है। कृपया दोबारा भेजने के लिए कुछ समय प्रतीक्षा करें।',
        },
        { status: 409 }
      );
    }

    const services = await getPublicServices(false);
    const matchedService = services.find(
      (s: { slug?: string; id?: string }) => s.slug === serviceType || s.id === serviceType
    );
    const serviceName = matchedService ? matchedService.titleHi : serviceType;

    const referenceId = generateReferenceId();
    const homeVisitApproval = locationType === 'temple' ? 'Not Applicable' : 'Pending';

    const payload = {
      referenceId,
      name,
      phone,
      whatsappNumber,
      email,
      city,
      state,
      fullAddress,
      pinCode,
      gotra,
      serviceType,
      serviceName,
      locationType,
      preferredDate: parsedDate,
      preferredTime,
      devoteesCount,
      sankalpRequirement,
      specialSankalp,
      message,
      status: 'New Enquiry' as const,
      homeVisitApproval,
      pricingQuote: {
        serviceCharge: 0,
        travelCharge: 0,
        materialCharge: 0,
        additionalCharge: 0,
        totalQuoted: 0,
        advanceAmount: 0,
        quoteNote: '',
        approved: false,
      },
      locationNotes: '',
      notes: '',
      source: 'Website',
    };

    try {
      await connectToDatabase();
      const newEnquiry = await Enquiry.create(payload);

      return NextResponse.json(
        {
          success: true,
          message:
            'आपकी पूजा/हवन enquiry सफलतापूर्वक प्राप्त हो गई है। पंडित जी उपलब्धता देखकर आपसे संपर्क एवं पुष्टि करेंगे।',
          enquiryId: newEnquiry._id,
          referenceId: newEnquiry.referenceId,
          status: newEnquiry.status,
        },
        { status: 201 }
      );
    } catch (dbErr) {
      console.warn('MongoDB fallback activated for enquiry:', dbErr);
      const store = getFallbackStore();
      const now = new Date().toISOString();
      const fallbackItem = {
        _id: 'enq_' + Date.now(),
        ...payload,
        preferredDate: parsedDate.toISOString(),
        createdAt: now,
        updatedAt: now,
      };
      store.enquiries.unshift(fallbackItem);
      persistFallbackStore();

      return NextResponse.json(
        {
          success: true,
          message:
            'आपकी पूजा/हवन enquiry सफलतापूर्वक प्राप्त हो गई है। पंडित जी उपलब्धता देखकर आपसे संपर्क एवं पुष्टि करेंगे।',
          enquiryId: fallbackItem._id,
          referenceId: fallbackItem.referenceId,
          status: fallbackItem.status,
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
      const enquiries = await Enquiry.find().sort({ createdAt: -1 }).limit(250).lean();
      return NextResponse.json({ success: true, enquiries });
    } catch {
      const store = getFallbackStore();
      return NextResponse.json({ success: true, enquiries: store.enquiries });
    }
  } catch (error: unknown) {
    const msg = error instanceof Error ? error.message : 'Server error';
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}
