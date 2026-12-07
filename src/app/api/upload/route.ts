import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';
import { requireAdmin } from '@/lib/auth';

const ALLOWED_TYPES: Record<string, string> = {
  'image/jpeg': '.jpg',
  'image/jpg': '.jpg',
  'image/png': '.png',
  'image/webp': '.webp',
};

const MAX_BYTES = 5 * 1024 * 1024; // 5MB

export async function POST(req: NextRequest) {
  const auth = requireAdmin(req);
  if (!auth.authenticated) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const formData = await req.formData();
    const file = formData.get('file');
    const folderRaw = String(formData.get('folder') || 'general').replace(/[^a-zA-Z0-9_-]/g, '');

    if (!file || !(file instanceof File)) {
      return NextResponse.json({ error: 'No image file provided' }, { status: 400 });
    }

    const ext = ALLOWED_TYPES[file.type];
    if (!ext) {
      return NextResponse.json(
        { error: 'केवल JPG, PNG या WEBP इमेज अपलोड करें।' },
        { status: 400 }
      );
    }

    if (file.size > MAX_BYTES) {
      return NextResponse.json(
        { error: 'इमेज का आकार 5MB से अधिक नहीं होना चाहिए।' },
        { status: 400 }
      );
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    const safeName = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}${ext}`;
    const targetDir = path.join(process.cwd(), 'public', 'uploads', folderRaw || 'general');

    try {
      if (!fs.existsSync(targetDir)) {
        fs.mkdirSync(targetDir, { recursive: true });
      }
      fs.writeFileSync(path.join(targetDir, safeName), buffer);
      return NextResponse.json({
        success: true,
        url: `/uploads/${folderRaw || 'general'}/${safeName}`,
      });
    } catch {
      // Fallback for read-only environments (returns data URI only if small)
      if (buffer.length <= 1024 * 1024) {
        const dataUrl = `data:${file.type};base64,${buffer.toString('base64')}`;
        return NextResponse.json({ success: true, url: dataUrl });
      }
      return NextResponse.json(
        { error: 'Unable to save uploaded file on server storage' },
        { status: 500 }
      );
    }
  } catch (error: unknown) {
    const msg = error instanceof Error ? error.message : 'Upload error';
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}
