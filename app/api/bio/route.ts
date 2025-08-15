
import { NextResponse } from 'next/server';
import { readJSON, writeJSON } from '@/lib/db';
import { verifyToken } from '@/lib/auth';

export async function GET() {
  const data = await readJSON('bio.json');
  return NextResponse.json(data);
}

export async function POST(req: Request) {
  const cookie = req.headers.get('cookie') || '';
  const token = cookie.split('token=')[1]?.split(';')[0];
  try { await verifyToken(String(token)); } catch { return NextResponse.json({error:'Unauthorized'}, {status:401}); }
  const form = await req.formData();
  const data = await readJSON<any>('bio.json');
  data.pages.push({
    id: 'p-'+Date.now(),
    title: { uz: form.get('title_uz'), ru: form.get('title_ru'), en: form.get('title_en') },
    text: { uz: form.get('text_uz'), ru: form.get('text_ru'), en: form.get('text_en') },
    image: String(form.get('image')||'/placeholder.jpg')
  });
  await writeJSON('bio.json', data);
  return NextResponse.json({ ok: true });
}
