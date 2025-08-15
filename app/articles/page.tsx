
import { getDict } from '@/lib/i18n';
import { readJSON, writeJSON } from '@/lib/db';
import { cookies } from 'next/headers';
import ArticleCard from '@/components/ArticleCard';

export const dynamic = 'force-dynamic';

export default async function ArticlesPage({ searchParams }: any) {
  const lang = (cookies().get('lang')?.value as any) || 'uz';
  const labels = getDict(lang);
  const { articles } = await readJSON<{articles:any[]}>('articles.json');
  const id = searchParams?.id;
  const found = articles.find(a => a.id === id);

  if (!id) {
    return (
      <section>
        <h2>{labels.articles.title}</h2>
        <div className="grid">
          {articles.map(a => <ArticleCard key={a.id} a={a} labels={labels} />)}
        </div>
      </section>
    );
  }

  // increment views
  const idx = articles.findIndex(a => a.id === id);
  if (idx >= 0) {
    articles[idx].views = (articles[idx].views || 0) + 1;
    await writeJSON('articles.json', { articles });
  }

  return (
    <section>
      <a href="/articles" className="btn">← Back</a>
      <h1>{found?.title[lang]}</h1>
      <img src={found?.image} alt={found?.title[lang]} loading="lazy" style={{width:'100%', maxHeight:380, objectFit:'cover', borderRadius:8}} />
      <p style={{whiteSpace:'pre-wrap'}}>{found?.content[lang]}</p>
      <div style={{ display:'flex', gap:10 }}>
        <form action={`/api/articles/${id}/like`} method="post"><button className="btn gold" type="submit">❤️ {found?.likes || 0}</button></form>
        <span>👁 {found?.views || 0}</span>
      </div>
      <hr/>
      <h3>Izohlar</h3>
      <form action={`/api/articles/${id}/comments`} method="post" style={{display:'grid', gap:8, maxWidth:500}}>
        <input name="name" placeholder="Ismingiz" required />
        <textarea name="message" placeholder="Izoh..." required />
        <button className="btn" type="submit">Yuborish</button>
      </form>
      <div style={{marginTop:12}}>
        {found?.comments?.slice().reverse().map((c:any) => (
          <div key={c.id} className="card">
            <b>{c.name}</b>
            <div style={{opacity:.7, fontSize:12}}>{new Date(c.createdAt).toLocaleString()}</div>
            <p style={{marginTop:6}}>{c.message}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
