
import { getDict } from '@/lib/i18n';
import { cookies } from 'next/headers';

export default function ContactPage() {
  const lang = (cookies().get('lang')?.value as any) || 'uz';
  const labels = getDict(lang);
  return (
    <section>
      <h2>{labels.contact.title}</h2>
      <form action="/api/contact" method="post" style={{display:'grid', gap:10, maxWidth:420}}>
        <input name="name" placeholder={labels.contact.name} required />
        <input type="email" name="email" placeholder={labels.contact.email} required />
        <textarea name="message" placeholder={labels.contact.message} required />
        <button className="btn gold" type="submit">{labels.contact.send}</button>
      </form>
      <aside style={{marginTop:16}}>
        <p>Email: youremail@example.com</p>
        <p>Telegram: @yourhandle</p>
        <p>LinkedIn: /in/yourprofile</p>
      </aside>
    </section>
  );
}
