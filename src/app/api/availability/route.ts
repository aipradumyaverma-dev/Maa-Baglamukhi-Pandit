import { NextRequest, NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/db';
import { requireAdmin } from '@/lib/auth';
import { getFallbackStore, persistFallbackStore } from '@/lib/fallbackStore';
import { AvailabilitySlot } from '@/lib/models/AvailabilitySlot';
import { Enquiry } from '@/lib/models/Enquiry';
import { sanitizeText } from '@/lib/sanitize';

export async function GET(req: NextRequest) {
  const auth = requireAdmin(req);
  const month = req.nextUrl.searchParams.get('month'); // e.g. YYYY-MM

  try {
    try {
      await connectToDatabase();
      const query = month ? { date: { $regex: `^${month}` } } : {};
      const slots = await AvailabilitySlot.find(query).sort({ date: 1 }).lean();

      if (auth.authenticated) {
        // Admin also gets confirmed & pending booking counts per date (no extra leak since admin-authenticated)
        const enquiries = await Enquiry.find({
          status: { $in: ['Confirmed', 'Pending Confirmation', 'New Enquiry', 'Contacted'] },
        })
          .select('referenceId preferredDate preferredTime status locationType serviceName name')
          .lean();

        return NextResponse.json({ success: true, slots, bookings: enquiries });
      }

      // Public only sees configured available/unavailable slots (never private booking details)
      const safeSlots = slots.map((s) => ({
        date: s.date,
        status: s.status,
        allowHomeVisit: s.allowHomeVisit,
        timeSlots: (s.timeSlots || []).map((ts) => ({
          label: ts.label,
          isBooked: ts.isBooked,
        })),
      }));
      return NextResponse.json({ success: true, slots: safeSlots });
    } catch {
      const store = getFallbackStore();
      const slots = month
        ? store.availability.filter((s) => String(s.date).startsWith(month))
        : store.availability;

      if (auth.authenticated) {
        return NextResponse.json({
          success: true,
          slots,
          bookings: store.enquiries.filter((e) =>
            ['Confirmed', 'Pending Confirmation', 'New Enquiry', 'Contacted'].includes(
              String(e.status)
            )
          ),
        });
      }

      return NextResponse.json({
        success: true,
        slots: slots.map((s) => ({
          date: s.date,
          status: s.status,
          allowHomeVisit: s.allowHomeVisit,
          timeSlots: Array.isArray(s.timeSlots)
            ? s.timeSlots.map((ts: { label: string; isBooked: boolean }) => ({
                label: ts.label,
                isBooked: ts.isBooked,
              }))
            : [],
        })),
      });
    }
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
    const date = sanitizeText(body.date, 20);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
      return NextResponse.json({ error: 'Invalid date format (YYYY-MM-DD)' }, { status: 400 });
    }

    const status = ['available', 'unavailable', 'booked'].includes(body.status)
      ? body.status
      : 'available';
    const allowHomeVisit = body.allowHomeVisit !== undefined ? Boolean(body.allowHomeVisit) : true;
    const note = sanitizeText(body.note || '', 300);
    const timeSlots = Array.isArray(body.timeSlots)
      ? body.timeSlots.map((t: { label?: string; isBooked?: boolean; bookingRef?: string }) => ({
          label: sanitizeText(t.label || '', 60),
          isBooked: Boolean(t.isBooked),
          bookingRef: sanitizeText(t.bookingRef || '', 40),
        })).filter((t: { label: string }) => t.label)
      : [];

    try {
      await connectToDatabase();
      const updated = await AvailabilitySlot.findOneAndUpdate(
        { date },
        { date, status, allowHomeVisit, timeSlots, note },
        { upsert: true, new: true }
      );
      return NextResponse.json({ success: true, slot: updated });
    } catch {
      const store = getFallbackStore();
      const idx = store.availability.findIndex((s) => s.date === date);
      const slotItem = {
        _id: idx >= 0 ? store.availability[idx]._id : 'avail_' + Date.now(),
        date,
        status,
        allowHomeVisit,
        timeSlots,
        note,
        updatedAt: new Date().toISOString(),
      };
      if (idx >= 0) {
        store.availability[idx] = slotItem;
      } else {
        store.availability.push(slotItem);
      }
      persistFallbackStore();
      return NextResponse.json({ success: true, slot: slotItem });
    }
  } catch (error: unknown) {
    const msg = error instanceof Error ? error.message : 'Server error';
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  const auth = requireAdmin(req);
  if (!auth.authenticated) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const date = req.nextUrl.searchParams.get('date');
  if (!date) return NextResponse.json({ error: 'Date required' }, { status: 400 });

  try {
    try {
      await connectToDatabase();
      await AvailabilitySlot.findOneAndDelete({ date });
      return NextResponse.json({ success: true });
    } catch {
      const store = getFallbackStore();
      store.availability = store.availability.filter((s) => s.date !== date);
      persistFallbackStore();
      return NextResponse.json({ success: true });
    }
  } catch (error: unknown) {
    const msg = error instanceof Error ? error.message : 'Server error';
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}
