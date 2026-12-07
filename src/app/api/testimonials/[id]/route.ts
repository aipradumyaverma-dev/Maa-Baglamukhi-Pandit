import { NextRequest, NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/db';
import { requireAdmin } from '@/lib/auth';
import { getFallbackStore, persistFallbackStore } from '@/lib/fallbackStore';
import { Testimonial } from '@/lib/models/Testimonial';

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
      const updated = await Testimonial.findByIdAndUpdate(id, body, { new: true });
      if (!updated) return NextResponse.json({ error: 'Not found' }, { status: 404 });
      return NextResponse.json({ success: true, testimonial: updated });
    } catch {
      const store = getFallbackStore();
      const idx = store.testimonials.findIndex((t) => t._id === id);
      if (idx === -1) return NextResponse.json({ error: 'Not found' }, { status: 404 });
      store.testimonials[idx] = { ...store.testimonials[idx], ...body };
      persistFallbackStore();
      return NextResponse.json({ success: true, testimonial: store.testimonials[idx] });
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
      await Testimonial.findByIdAndDelete(id);
      return NextResponse.json({ success: true });
    } catch {
      const store = getFallbackStore();
      store.testimonials = store.testimonials.filter((t) => t._id !== id);
      persistFallbackStore();
      return NextResponse.json({ success: true });
    }
  } catch (error: unknown) {
    const msg = error instanceof Error ? error.message : 'Server error';
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}
