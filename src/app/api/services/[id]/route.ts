import { NextRequest, NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/db';
import { requireAdmin } from '@/lib/auth';
import { getFallbackStore, persistFallbackStore } from '@/lib/fallbackStore';
import { Service } from '@/lib/models/Service';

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
      const updated = await Service.findByIdAndUpdate(id, body, { new: true });
      if (!updated) return NextResponse.json({ error: 'Service not found' }, { status: 404 });
      return NextResponse.json({ success: true, service: updated });
    } catch {
      const store = getFallbackStore();
      const idx = store.services.findIndex((s) => s._id === id || s.slug === id);
      if (idx === -1) return NextResponse.json({ error: 'Service not found' }, { status: 404 });
      store.services[idx] = {
        ...store.services[idx],
        ...body,
        updatedAt: new Date().toISOString(),
      };
      persistFallbackStore();
      return NextResponse.json({ success: true, service: store.services[idx] });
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
      await Service.findByIdAndDelete(id);
      return NextResponse.json({ success: true });
    } catch {
      const store = getFallbackStore();
      store.services = store.services.filter((s) => s._id !== id && s.slug !== id);
      persistFallbackStore();
      return NextResponse.json({ success: true });
    }
  } catch (error: unknown) {
    const msg = error instanceof Error ? error.message : 'Server error';
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}
