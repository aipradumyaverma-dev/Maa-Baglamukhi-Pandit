import { NextRequest, NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/db';
import { requireAdmin } from '@/lib/auth';
import { getFallbackStore } from '@/lib/fallbackStore';
import { Enquiry } from '@/lib/models/Enquiry';
import { Contact } from '@/lib/models/Contact';

export async function GET(req: NextRequest) {
  const auth = requireAdmin(req);
  if (!auth.authenticated) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    try {
      await connectToDatabase();
      const now = new Date();
      now.setHours(0, 0, 0, 0);

      const [
        totalEnquiries,
        newEnquiries,
        pendingBookings,
        confirmedBookings,
        completedBookings,
        upcomingBookings,
        totalContacts,
      ] = await Promise.all([
        Enquiry.countDocuments(),
        Enquiry.countDocuments({ status: { $in: ['New Enquiry', 'New'] } }),
        Enquiry.countDocuments({
          status: { $in: ['New Enquiry', 'New', 'Contacted', 'Pending Confirmation'] },
        }),
        Enquiry.countDocuments({ status: 'Confirmed' }),
        Enquiry.countDocuments({ status: 'Completed' }),
        Enquiry.countDocuments({ status: 'Confirmed', preferredDate: { $gte: now } }),
        Contact.countDocuments(),
      ]);

      return NextResponse.json({
        success: true,
        stats: {
          totalEnquiries,
          newEnquiries,
          pendingBookings,
          confirmedBookings,
          completedBookings,
          upcomingBookings,
          totalContacts,
        },
      });
    } catch {
      const store = getFallbackStore();
      const now = new Date();
      now.setHours(0, 0, 0, 0);
      const enqs = store.enquiries;

      return NextResponse.json({
        success: true,
        stats: {
          totalEnquiries: enqs.length,
          newEnquiries: enqs.filter(
            (e) => e.status === 'New Enquiry' || e.status === 'New'
          ).length,
          pendingBookings: enqs.filter((e) =>
            ['New Enquiry', 'New', 'Contacted', 'Pending Confirmation'].includes(String(e.status))
          ).length,
          confirmedBookings: enqs.filter((e) => e.status === 'Confirmed').length,
          completedBookings: enqs.filter((e) => e.status === 'Completed').length,
          upcomingBookings: enqs.filter(
            (e) =>
              e.status === 'Confirmed' &&
              new Date(String(e.preferredDate)).getTime() >= now.getTime()
          ).length,
          totalContacts: store.contacts.length,
        },
      });
    }
  } catch (error: unknown) {
    const msg = error instanceof Error ? error.message : 'Server error';
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}
