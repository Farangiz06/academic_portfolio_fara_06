
import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

export async function POST(req: Request) {
  const form = await req.formData();
  const name = String(form.get('name')||'');
  const email = String(form.get('email')||'');
  const message = String(form.get('message')||'');

  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT || 587),
    secure: false,
    auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS }
  });

  await transporter.sendMail({
    from: `"Portfolio" <${process.env.SMTP_USER}>`,
    to: process.env.TO_EMAIL,
    subject: `Yangi xabar: ${name}`,
    text: `From: ${name} <${email}>\n\n${message}`
  });

  return NextResponse.redirect(new URL('/contact?sent=1', req.url));
}
