import { NextRequest, NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/db';
import { requireAdmin } from '@/lib/auth';
import { getFallbackStore, persistFallbackStore } from '@/lib/fallbackStore';
import { Enquiry } from '@/lib/models/Enquiry';
import { AvailabilitySlot } from '@/lib/models/AvailabilitySlot';
import { sanitizeMultiline, sanitizeText } from '@/lib/sanitize';

const ALLOWED_STATUSES = [
  'New Enquiry',
  'Contacted',
  'Pending Confirmation',
  'Confirmed',
  'Completed',
  'Cancelled',
];

export async function PATCH(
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
    const { status, notes, locationNotes, homeVisitApproval, pricingQuote } = body;

    if (status && !ALLOWED_STATUSES.includes(status)) {
      return NextResponse.json({ error: 'Invalid booking status' }, { status: 400 });
    }

    if (
      homeVisitApproval &&
      !['Not Applicable', 'Pending', 'Approved', 'Rejected'].includes(homeVisitApproval)
    ) {
      return NextResponse.json({ error: 'Invalid home visit approval state' }, { status: 400 });
    }

    const updatePayload: Record<string, unknown> = {};
    if (status) updatePayload.status = status;
    if (notes !== undefined) updatePayload.notes = sanitizeMultiline(notes, 2000);
    if (locationNotes !== undefined) {
      updatePayload.locationNotes = sanitizeMultiline(locationNotes, 1000);
    }
    if (homeVisitApproval) updatePayload.homeVisitApproval = homeVisitApproval;
    if (pricingQuote && typeof pricingQuote === 'object') {
      const sCharge = Number(pricingQuote.serviceCharge) || 0;
      const tCharge = Number(pricingQuote.travelCharge) || 0;
      const mCharge = Number(pricingQuote.materialCharge) || 0;
      const aCharge = Number(pricingQuote.additionalCharge) || 0;
      updatePayload.pricingQuote = {
        serviceCharge: sCharge,
        travelCharge: tCharge,
        materialCharge: mCharge,
        additionalCharge: aCharge,
        totalQuoted:
          pricingQuote.totalQuoted !== undefined
            ? Number(pricingQuote.totalQuoted) || 0
            : sCharge + tCharge + mCharge + aCharge,
        advanceAmount: Number(pricingQuote.advanceAmount) || 0,
        quoteNote: sanitizeText(pricingQuote.quoteNote || '', 500),
        approved: Boolean(pricingQuote.approved),
      };
    }

    try {
      await connectToDatabase();
      const existing = await Enquiry.findById(id);
      if (!existing) {
        return NextResponse.json({ error: 'Enquiry not found' }, { status: 404 });
      }

      // Check overlapping confirmed bookings on the same date + time when confirming
      if (status === 'Confirmed') {
        const targetDateStr = new Date(existing.preferredDate).toISOString().split('T')[0];
        const dayStart = new Date(`${targetDateStr}T00:00:00.000Z`);
        const dayEnd = new Date(`${targetDateStr}T23:59:59.999Z`);

        const overlapQuery: Record<string, unknown> = {
          _id: { $ne: existing._id },
          status: 'Confirmed',
          preferredDate: { $gte: dayStart, $lte: dayEnd },
        };
        if (existing.preferredTime) {
          overlapQuery.preferredTime = existing.preferredTime;
        }
        const conflicting = await Enquiry.findOne(overlapQuery);
        if (conflicting && existing.preferredTime) {
          return NextResponse.json(
            {
              error: `इस तिथि (${targetDateStr}) एवं समय (${existing.preferredTime}) पर पहले से एक Confirmed बुकिंग (${conflicting.referenceId}) मौजूद है।`,
            },
            { status: 409 }
          );
        }

        // Sync slot in AvailabilitySlot if present
        const slotDoc = await AvailabilitySlot.findOne({ date: targetDateStr });
        if (slotDoc && existing.preferredTime) {
          slotDoc.timeSlots = slotDoc.timeSlots.map((slot) =>
            slot.label === existing.preferredTime
              ? { ...slot, isBooked: true, bookingRef: existing.referenceId }
              : slot
          );
          await slotDoc.save();
        }
      }

      const updated = await Enquiry.findByIdAndUpdate(id, updatePayload, { new: true });
      return NextResponse.json({ success: true, enquiry: updated });
    } catch {
      const store = getFallbackStore();
      const idx = store.enquiries.findIndex((e) => e._id === id);
      if (idx === -1) {
        return NextResponse.json({ error: 'Enquiry not found' }, { status: 404 });
      }

      const current = store.enquiries[idx];
      if (status === 'Confirmed') {
        const targetDateStr = new Date(String(current.preferredDate)).toISOString().split('T')[0];
        const conflict = store.enquiries.find(
          (e) =>
            e._id !== id &&
            e.status === 'Confirmed' &&
            new Date(String(e.preferredDate)).toISOString().split('T')[0] === targetDateStr &&
            Boolean(current.preferredTime) &&
            e.preferredTime === current.preferredTime
        );
        if (conflict) {
          return NextResponse.json(
            {
              error: `इस तिथि (${targetDateStr}) एवं समय (${String(current.preferredTime)}) पर पहले से एक Confirmed बुकिंग मौजूद है।`,
            },
            { status: 409 }
          );
        }
      }

      store.enquiries[idx] = {
        ...current,
        ...updatePayload,
        updatedAt: new Date().toISOString(),
      };
      persistFallbackStore();
      return NextResponse.json({ success: true, enquiry: store.enquiries[idx] });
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
      await Enquiry.findByIdAndDelete(id);
      return NextResponse.json({ success: true });
    } catch {
      const store = getFallbackStore();
      store.enquiries = store.enquiries.filter((e) => e._id !== id);
      persistFallbackStore();
      return NextResponse.json({ success: true });
    }
  } catch (error: unknown) {
    const msg = error instanceof Error ? error.message : 'Server error';
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}
