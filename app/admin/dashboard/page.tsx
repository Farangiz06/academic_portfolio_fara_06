
import { cookies } from 'next/headers';
import { verifyToken } from '@/lib/auth';
import { readJSON } from '@/lib/db';

export default async function DashboardPage() {
  const token = cookies().get('token')?.value || '';
  try { await verifyToken(token); } catch { return <div>Kirish talab qilinadi.</div>; }
  const { articles } = await readJSON<{articles:any[]}>('articles.json');
  const { achievements } = await readJSON<{achievements:any[]}>('achievements.json');
  const totalViews = articles.reduce((s,a)=> s + (a.views||0), 0);

  return (
    <section>
      <h2>Dashboard</h2>
      <div className="grid">
        <div className="stat">Maqolalar: <b>{articles.length}</b></div>
        <div className="stat">Yutuqlar: <b>{achievements.length}</b></div>
        <div className="stat">Ko‘rishlar: <b>{totalViews}</b></div>
      </div>

      <h3>Yangi maqola qo‘shish</h3>
      <form action="/api/articles" method="post" style={{display:'grid', gap:8}}>
        <input name="title_uz" placeholder="Sarlavha (UZ)" required />
        <input name="title_ru" placeholder="Заголовок (RU)" required />
        <input name="title_en" placeholder="Title (EN)" required />
        <input name="summary_uz" placeholder="Qisqa tavsif (UZ)" />
        <input name="summary_ru" placeholder="Краткое описание (RU)" />
        <input name="summary_en" placeholder="Short summary (EN)" />
        <input name="image" placeholder="Rasm URL (yoki /public)" />
        <textarea name="content_uz" placeholder="Matn (UZ)"></textarea>
        <textarea name="content_ru" placeholder="Текст (RU)"></textarea>
        <textarea name="content_en" placeholder="Text (EN)"></textarea>
        <button className="btn" type="submit">Saqlash</button>
      </form>
    </section>
  );
}
