import { NextRequest, NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/db';
import { requireAdmin } from '@/lib/auth';
import { getFallbackStore, persistFallbackStore } from '@/lib/fallbackStore';
import { FAQ } from '@/lib/models/FAQ';

export async function PUT(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  const auth = requireAdmin(req);
  if (!auth.authenticated) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const { id } = params;
    const body = await req.json();

    try {
      await connectToDatabase();
      const updated = await FAQ.findByIdAndUpdate(id, body, { new: true });
      if (!updated) return NextResponse.json({ error: 'FAQ not found' }, { status: 404 });
      return NextResponse.json({ success: true, faq: updated });
    } catch {
      const store = getFallbackStore();
      const idx = store.faqs.findIndex((f) => f._id === id);
      if (idx === -1) return NextResponse.json({ error: 'FAQ not found' }, { status: 404 });
      store.faqs[idx] = { ...store.faqs[idx], ...body, updatedAt: new Date().toISOString() };
      persistFallbackStore();
      return NextResponse.json({ success: true, faq: store.faqs[idx] });
    }
  } catch (error: unknown) {
    const msg = error instanceof Error ? error.message : 'Server error';
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  const auth = requireAdmin(req);
  if (!auth.authenticated) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const { id } = params;
    try {
      await connectToDatabase();
      await FAQ.findByIdAndDelete(id);
      return NextResponse.json({ success: true });
    } catch {
      const store = getFallbackStore();
      store.faqs = store.faqs.filter((f) => f._id !== id);
      persistFallbackStore();
      return NextResponse.json({ success: true });
    }
  } catch (error: unknown) {
    const msg = error instanceof Error ? error.message : 'Server error';
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}
