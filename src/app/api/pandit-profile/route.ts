import { NextRequest, NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/db';
import { requireAdmin } from '@/lib/auth';
import { getPublicPanditProfile, persistFallbackStore } from '@/lib/dataAccess';
import { getFallbackStore } from '@/lib/fallbackStore';
import { PanditProfile } from '@/lib/models/PanditProfile';
import { sanitizeMultiline, sanitizeText } from '@/lib/sanitize';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const profile = await getPublicPanditProfile();
    return NextResponse.json({ success: true, profile });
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
      name: sanitizeText(body.name || 'Avinash Bairagi', 120),
      displayNameHi: sanitizeText(body.displayNameHi || 'पंडित अविनाश बैरागी', 120),
      displayNameEn: sanitizeText(body.displayNameEn || 'Pandit Avinash Bairagi', 120),
      titleHi: sanitizeText(body.titleHi || '', 200),
      titleEn: sanitizeText(body.titleEn || '', 200),
      locationHi: sanitizeText(body.locationHi || '', 200),
      locationEn: sanitizeText(body.locationEn || '', 200),
      photoUrl: sanitizeText(body.photoUrl || '/images/pandit-placeholder.svg', 500),
      bioHi: sanitizeMultiline(body.bioHi || '', 4000),
      bioEn: sanitizeMultiline(body.bioEn || '', 4000),
      specializationsHi: Array.isArray(body.specializationsHi)
        ? body.specializationsHi.map((s: unknown) => sanitizeText(s, 200)).filter(Boolean)
        : [],
      specializationsEn: Array.isArray(body.specializationsEn)
        ? body.specializationsEn.map((s: unknown) => sanitizeText(s, 200)).filter(Boolean)
        : [],
      serviceLocationsHi: Array.isArray(body.serviceLocationsHi)
        ? body.serviceLocationsHi.map((s: unknown) => sanitizeText(s, 200)).filter(Boolean)
        : [],
      serviceLocationsEn: Array.isArray(body.serviceLocationsEn)
        ? body.serviceLocationsEn.map((s: unknown) => sanitizeText(s, 200)).filter(Boolean)
        : [],
      languages: Array.isArray(body.languages)
        ? body.languages.map((s: unknown) => sanitizeText(s, 60)).filter(Boolean)
        : ['हिन्दी', 'संस्कृत'],
      availabilityNoteHi: sanitizeMultiline(body.availabilityNoteHi || '', 500),
      availabilityNoteEn: sanitizeMultiline(body.availabilityNoteEn || '', 500),
      credentialsNoteHi: sanitizeMultiline(body.credentialsNoteHi || '', 500),
      credentialsNoteEn: sanitizeMultiline(body.credentialsNoteEn || '', 500),
    };

    try {
      await connectToDatabase();
      let doc = await PanditProfile.findOne();
      if (!doc) {
        doc = await PanditProfile.create(updatePayload);
      } else {
        Object.assign(doc, updatePayload);
        await doc.save();
      }
      return NextResponse.json({ success: true, profile: doc });
    } catch {
      const store = getFallbackStore();
      store.panditProfile = {
        ...store.panditProfile,
        ...updatePayload,
        updatedAt: new Date().toISOString(),
      };
      persistFallbackStore();
      return NextResponse.json({ success: true, profile: store.panditProfile });
    }
  } catch (error: unknown) {
    const msg = error instanceof Error ? error.message : 'Server error';
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}
