
import { NextResponse } from 'next/server';
import { readJSON, writeJSON } from '@/lib/db';
import { verifyToken } from '@/lib/auth';

export async function GET() {
  const data = await readJSON('achievements.json');
  return NextResponse.json(data);
}

export async function POST(req: Request) {
  const cookie = req.headers.get('cookie') || '';
  const token = cookie.split('token=')[1]?.split(';')[0];
  try { await verifyToken(String(token)); } catch { return NextResponse.json({error:'Unauthorized'}, {status:401}); }
  const form = await req.formData();
  const data = await readJSON<any>('achievements.json');
  const item = {
    id: 'ach-'+Date.now(),
    title: { uz: form.get('title_uz'), ru: form.get('title_ru'), en: form.get('title_en') },
    desc: { uz: form.get('desc_uz'), ru: form.get('desc_ru'), en: form.get('desc_en') },
    media: { type: 'image', src: String(form.get('image')||'/placeholder.jpg') },
    date: String(form.get('date')||''),
    org: String(form.get('org')||'')
  };
  data.achievements.unshift(item);
  await writeJSON('achievements.json', data);
  return NextResponse.json({ ok: true });
}
