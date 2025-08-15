
import { NextResponse } from 'next/server';
import { readJSON, writeJSON } from '@/lib/db';

export async function POST(req: Request, { params }: { params: { id: string }}) {
  const form = await req.formData();
  const name = String(form.get('name') || 'Guest').slice(0, 60);
  const message = String(form.get('message') || '').slice(0, 1000);
  const data = await readJSON<any>('articles.json');
  const i = data.articles.findIndex((a:any)=> a.id === params.id);
  if (i<0) return NextResponse.json({error:'Not found'}, {status:404});
  data.articles[i].comments = data.articles[i].comments || [];
  data.articles[i].comments.push({ id: 'c-'+Date.now(), name, message, createdAt: Date.now() });
  await writeJSON('articles.json', data);
  return NextResponse.redirect(new URL(`/articles?id=${params.id}`, req.url));
}

export async function GET(req: Request, { params }: { params: { id: string }}) {
  const data = await readJSON<any>('articles.json');
  const a = data.articles.find((x:any)=> x.id === params.id);
  if (!a) return NextResponse.json({error:'Not found'}, {status:404});
  return NextResponse.json({ comments: a.comments || [] });
}
