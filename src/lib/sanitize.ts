export function sanitizeText(value: unknown, maxLength = 500): string {
  if (typeof value !== 'string') return '';
  return value
    .replace(/[<>]/g, '')
    .replace(/[\u0000-\u001F\u007F]/g, ' ')
    .trim()
    .slice(0, maxLength);
}

export function sanitizeMultiline(value: unknown, maxLength = 4000): string {
  if (typeof value !== 'string') return '';
  return value
    .replace(/[<>]/g, '')
    .trim()
    .slice(0, maxLength);
}

export function sanitizePhone(value: unknown): string {
  if (typeof value !== 'string') return '';
  return value.replace(/[^0-9+\-\s()]/g, '').trim().slice(0, 20);
}

export function isValidPhone(phone: string): boolean {
  const digits = phone.replace(/\D/g, '');
  return digits.length >= 10 && digits.length <= 15;
}

export function generateReferenceId(): string {
  const year = new Date().getFullYear();
  const rand = Math.floor(100000 + Math.random() * 900000);
  return `MBM-${year}-${rand}`;
}

// Simple in-memory rate-limit & duplicate guard
interface RateEntry {
  timestamps: number[];
}
const globalRateMap: Map<string, RateEntry> =
  (globalThis as unknown as { __rateLimitMap?: Map<string, RateEntry> }).__rateLimitMap ||
  new Map();
(globalThis as unknown as { __rateLimitMap?: Map<string, RateEntry> }).__rateLimitMap = globalRateMap;

const globalRecentSubmissions: Map<string, number> =
  (globalThis as unknown as { __recentSubMap?: Map<string, number> }).__recentSubMap ||
  new Map();
(globalThis as unknown as { __recentSubMap?: Map<string, number> }).__recentSubMap =
  globalRecentSubmissions;

export function checkRateLimit(ip: string, maxRequests = 8, windowMs = 10 * 60 * 1000): boolean {
  const now = Date.now();
  const entry = globalRateMap.get(ip) || { timestamps: [] };
  entry.timestamps = entry.timestamps.filter((t) => now - t < windowMs);
  if (entry.timestamps.length >= maxRequests) {
    return false;
  }
  entry.timestamps.push(now);
  globalRateMap.set(ip, entry);
  return true;
}

export function isDuplicateSubmission(key: string, cooldownMs = 5 * 60 * 1000): boolean {
  const now = Date.now();
  const prev = globalRecentSubmissions.get(key);
  if (prev && now - prev < cooldownMs) {
    return true;
  }
  globalRecentSubmissions.set(key, now);
  return false;
}
