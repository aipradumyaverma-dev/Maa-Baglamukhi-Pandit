import { NextRequest, NextResponse } from 'next/server';
import { ADMIN_COOKIE_NAME, createSessionToken, requireAdmin } from '@/lib/auth';

export async function GET(req: NextRequest) {
  const auth = requireAdmin(req);
  if (!auth.authenticated) {
    return NextResponse.json({ authenticated: false }, { status: 401 });
  }
  return NextResponse.json({ authenticated: true, role: auth.role });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { password } = body;

    const adminPassword = process.env.ADMIN_SECRET_KEY || 'baglamukhi_admin_pass_2026';
    const panditPassword = process.env.PANDIT_SECRET_KEY;

    let role: 'admin' | 'pandit' | null = null;
    if (password === adminPassword) {
      role = 'admin';
    } else if (panditPassword && password === panditPassword) {
      role = 'pandit';
    }

    if (role) {
      const token = createSessionToken(role);
      const response = NextResponse.json({
        success: true,
        role,
        message: 'Authentication successful',
      });
      response.cookies.set(ADMIN_COOKIE_NAME, token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'strict',
        maxAge: 60 * 60 * 24, // 24 hours
        path: '/',
      });
      return response;
    }

    return NextResponse.json(
      { error: 'अवैध पासवर्ड। कृपया सही पासवर्ड दर्ज करें।' },
      { status: 401 }
    );
  } catch (error: unknown) {
    const msg = error instanceof Error ? error.message : 'Server error';
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}

export async function DELETE() {
  const response = NextResponse.json({ success: true, message: 'Logged out successfully' });
  response.cookies.set(ADMIN_COOKIE_NAME, '', {
    httpOnly: true,
    maxAge: 0,
    path: '/',
  });
  return response;
}
