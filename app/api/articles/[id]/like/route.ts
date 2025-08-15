
import { NextResponse } from 'next/server';
import { readJSON, writeJSON } from '@/lib/db';

export async function POST(req: Request, { params }: { params: { id: string }}) {
  const data = await readJSON<any>('articles.json');
  const i = data.articles.findIndex((a:any)=> a.id === params.id);
  if (i<0) return NextResponse.json({error:'Not found'}, {status:404});
  data.articles[i].likes = (data.articles[i].likes || 0) + 1;
  await writeJSON('articles.json', data);
  return NextResponse.redirect(new URL(`/articles?id=${params.id}`, req.url));
}
