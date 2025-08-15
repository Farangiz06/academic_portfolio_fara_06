
import { NextResponse } from 'next/server';
import { readJSON, writeJSON } from '@/lib/db';
import { verifyToken } from '@/lib/auth';

export async function GET() {
  const data = await readJSON('articles.json');
  return NextResponse.json(data);
}

export async function POST(req: Request) {
  const form = await req.formData();
  const cookie = req.headers.get('cookie') || '';
  const token = cookie.split('token=')[1]?.split(';')[0];
  try { await verifyToken(String(token)); } catch { return NextResponse.json({error:'Unauthorized'}, {status:401}); }

  const data = await readJSON<any>('articles.json');
  const id = `a-${Date.now()}`;
  const newArticle = {
    id,
    title: { uz: form.get('title_uz'), ru: form.get('title_ru'), en: form.get('title_en') },
    summary: { uz: form.get('summary_uz'), ru: form.get('summary_ru'), en: form.get('summary_en') },
    image: String(form.get('image')||'/placeholder.jpg'),
    content: { uz: form.get('content_uz'), ru: form.get('content_ru'), en: form.get('content_en') },
    views: 0, likes: 0, comments: [], createdAt: Date.now()
  };
  data.articles.unshift(newArticle);
  await writeJSON('articles.json', data);
  return NextResponse.redirect(new URL(`/articles?id=${id}`, req.url));
}
