
import { NextResponse } from 'next/server';
import { readJSON, writeJSON } from '@/lib/db';
import { verifyToken } from '@/lib/auth';

export async function PUT(req: Request, { params }: { params: { id: string }}) {
  const cookie = req.headers.get('cookie') || '';
  const token = cookie.split('token=')[1]?.split(';')[0];
  try { await verifyToken(String(token)); } catch { return NextResponse.json({error:'Unauthorized'}, {status:401}); }
  const body = await req.json();
  const data = await readJSON<any>('articles.json');
  const i = data.articles.findIndex((a:any)=> a.id === params.id);
  if (i<0) return NextResponse.json({error:'Not found'}, {status:404});
  data.articles[i] = { ...data.articles[i], ...body };
  await writeJSON('articles.json', data);
  return NextResponse.json({ ok:true });
}

export async function DELETE(req: Request, { params }: { params: { id: string }}) {
  const cookie = req.headers.get('cookie') || '';
  const token = cookie.split('token=')[1]?.split(';')[0];
  try { await verifyToken(String(token)); } catch { return NextResponse.json({error:'Unauthorized'}, {status:401}); }
  const data = await readJSON<any>('articles.json');
  data.articles = data.articles.filter((a:any)=> a.id !== params.id);
  await writeJSON('articles.json', data);
  return NextResponse.json({ ok:true });
}
