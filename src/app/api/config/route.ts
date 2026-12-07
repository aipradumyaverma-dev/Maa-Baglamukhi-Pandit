import { NextRequest, NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/db';
import { requireAdmin } from '@/lib/auth';
import { getPublicTempleConfig, persistFallbackStore } from '@/lib/dataAccess';
import { getFallbackStore } from '@/lib/fallbackStore';
import { TempleConfig } from '@/lib/models/TempleConfig';
import { sanitizeMultiline, sanitizePhone, sanitizeText } from '@/lib/sanitize';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const config = await getPublicTempleConfig();
    return NextResponse.json({ success: true, config });
  } catch (error: unknown) {
    const msg = error instanceof Error ? error.message : 'Server error';
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}

export async function PUT(req: NextRequest) {
  const auth = requireAdmin(req);
  if (!auth.authenticated) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = await req.json();
    const updatePayload = {
      templeNameHi: sanitizeText(body.templeNameHi, 150),
      templeNameEn: sanitizeText(body.templeNameEn, 150),
      templeAddressHi: sanitizeMultiline(body.templeAddressHi, 300),
      templeAddressEn: sanitizeMultiline(body.templeAddressEn, 300),
      phone: sanitizePhone(body.phone),
      whatsapp: sanitizePhone(body.whatsapp).replace(/[^0-9]/g, ''),
      email: sanitizeText(body.email, 150),
      panditPhone: sanitizePhone(body.panditPhone || body.phone),
      panditWhatsapp: sanitizePhone(body.panditWhatsapp || body.whatsapp).replace(/[^0-9]/g, ''),
      panditEmail: sanitizeText(body.panditEmail || body.email, 150),
      whatsappGeneralTemplate: sanitizeMultiline(body.whatsappGeneralTemplate || '', 500),
      whatsappServiceTemplate: sanitizeMultiline(body.whatsappServiceTemplate || '', 500),
      whatsappHomeVisitTemplate: sanitizeMultiline(body.whatsappHomeVisitTemplate || '', 500),
      emergencyAlertHi: sanitizeMultiline(body.emergencyAlertHi || '', 400),
      emergencyAlertEn: sanitizeMultiline(body.emergencyAlertEn || '', 400),
      emergencyAlertActive: Boolean(body.emergencyAlertActive),
      darshanOpen: body.darshanOpen !== undefined ? Boolean(body.darshanOpen) : true,
      darshanTimingsNoteHi: sanitizeText(body.darshanTimingsNoteHi || '', 300),
      darshanTimingsNoteEn: sanitizeText(body.darshanTimingsNoteEn || '', 300),
      socialMedia: {
        facebook: sanitizeText(body.socialMedia?.facebook || '', 300),
        instagram: sanitizeText(body.socialMedia?.instagram || '', 300),
        youtube: sanitizeText(body.socialMedia?.youtube || '', 300),
      },
      seo: {
        titleHi: sanitizeText(body.seo?.titleHi || '', 200),
        titleEn: sanitizeText(body.seo?.titleEn || '', 200),
        descriptionHi: sanitizeMultiline(body.seo?.descriptionHi || '', 400),
        descriptionEn: sanitizeMultiline(body.seo?.descriptionEn || '', 400),
        googleVerification: sanitizeText(body.seo?.googleVerification || '', 150),
      },
    };

    try {
      await connectToDatabase();
      let doc = await TempleConfig.findOne();
      if (!doc) {
        doc = await TempleConfig.create(updatePayload);
      } else {
        Object.assign(doc, updatePayload);
        await doc.save();
      }
      return NextResponse.json({ success: true, config: doc });
    } catch {
      const store = getFallbackStore();
      store.templeConfig = {
        ...store.templeConfig,
        ...updatePayload,
        updatedAt: new Date().toISOString(),
      };
      persistFallbackStore();
      return NextResponse.json({ success: true, config: store.templeConfig });
    }
  } catch (error: unknown) {
    const msg = error instanceof Error ? error.message : 'Server error';
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}
