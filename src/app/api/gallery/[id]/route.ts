import { NextRequest, NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/db';
import { requireAdmin } from '@/lib/auth';
import { getFallbackStore, persistFallbackStore } from '@/lib/fallbackStore';
import { GalleryItem } from '@/lib/models/GalleryItem';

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
      const updated = await GalleryItem.findByIdAndUpdate(id, body, { new: true });
      if (!updated) return NextResponse.json({ error: 'Item not found' }, { status: 404 });
      return NextResponse.json({ success: true, item: updated });
    } catch {
      const store = getFallbackStore();
      const idx = store.gallery.findIndex((g) => g._id === id);
      if (idx === -1) return NextResponse.json({ error: 'Item not found' }, { status: 404 });
      store.gallery[idx] = { ...store.gallery[idx], ...body };
      persistFallbackStore();
      return NextResponse.json({ success: true, item: store.gallery[idx] });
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
      await GalleryItem.findByIdAndDelete(id);
      return NextResponse.json({ success: true });
    } catch {
      const store = getFallbackStore();
      store.gallery = store.gallery.filter((g) => g._id !== id);
      persistFallbackStore();
      return NextResponse.json({ success: true });
    }
  } catch (error: unknown) {
    const msg = error instanceof Error ? error.message : 'Server error';
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}
