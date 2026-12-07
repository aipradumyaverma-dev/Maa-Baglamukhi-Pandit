import crypto from 'crypto';
import { NextRequest } from 'next/server';

export const ADMIN_COOKIE_NAME = 'baglamukhi_admin_session';

function getSigningSecret(): string {
  return process.env.ADMIN_SECRET_KEY || 'baglamukhi_admin_pass_2026';
}

export type AdminRole = 'admin' | 'pandit';

export function createSessionToken(role: AdminRole = 'admin'): string {
  const payload = Buffer.from(
    JSON.stringify({
      role,
      iat: Date.now(),
      exp: Date.now() + 24 * 60 * 60 * 1000, // 24 hours
    })
  ).toString('base64url');

  const sig = crypto
    .createHmac('sha256', getSigningSecret())
    .update(payload)
    .digest('base64url');

  return `${payload}.${sig}`;
}

export function verifySessionToken(token?: string): { valid: boolean; role?: AdminRole } {
  if (!token) return { valid: false };

  // Legacy fallback check disabled for security unless signed; parse payload.sig
  const parts = token.split('.');
  if (parts.length !== 2) return { valid: false };

  const [payload, sig] = parts;
  const expectedSig = crypto
    .createHmac('sha256', getSigningSecret())
    .update(payload)
    .digest('base64url');

  try {
    const sigBuf = Buffer.from(sig);
    const expBuf = Buffer.from(expectedSig);
    if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) {
      return { valid: false };
    }

    const decoded = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8'));
    if (!decoded.exp || Date.now() > decoded.exp) {
      return { valid: false };
    }

    return { valid: true, role: decoded.role || 'admin' };
  } catch {
    return { valid: false };
  }
}

export function requireAdmin(req: NextRequest): { authenticated: boolean; role?: AdminRole } {
  const cookieToken = req.cookies.get(ADMIN_COOKIE_NAME)?.value;
  if (cookieToken) {
    const res = verifySessionToken(cookieToken);
    if (res.valid) return { authenticated: true, role: res.role };
  }

  const authHeader = req.headers.get('authorization');
  if (authHeader && authHeader.startsWith('Bearer ')) {
    const bearerToken = authHeader.slice(7).trim();
    const res = verifySessionToken(bearerToken);
    if (res.valid) return { authenticated: true, role: res.role };
  }

  return { authenticated: false };
}
