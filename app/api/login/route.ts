
import { NextResponse } from 'next/server';
import { createToken } from '@/lib/auth';

export async function POST(req: Request) {
  const form = await req.formData();
  const email = String(form.get('email') || '');
  const password = String(form.get('password') || '');
  if (email === process.env.ADMIN_EMAIL && password === process.env.ADMIN_PASSWORD) {
    const token = await createToken(email);
    const res = NextResponse.redirect(new URL('/admin/dashboard', req.url));
    res.cookies.set('token', token, { httpOnly: true, secure: true, path:'/', maxAge: 60*60*24*7 });
    return res;
  }
  return NextResponse.json({ ok:false, message:'Noto‘g‘ri ma’lumot' }, { status: 401 });
}
