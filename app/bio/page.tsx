
import { getDict } from '@/lib/i18n';
import { readJSON } from '@/lib/db';
import { cookies } from 'next/headers';

export default async function BioPage() {
  const lang = (cookies().get('lang')?.value as any) || 'uz';
  const labels = getDict(lang);
  const { pages } = await readJSON<{pages:any[]}>('bio.json');

  return (
    <section>
      <h2>{labels.bio.title}</h2>
      <div className="flipbook">
        <div className="book">
          {pages.slice(0,2).map((p, idx) => (
            <div key={p.id} className={idx===0? 'page left' : 'page right'}>
              <div className="inner">
                <h3>{p.title[lang]}</h3>
                <img src={p.image} alt={p.title[lang]} loading="lazy" />
                <p>{p.text[lang]}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="flip-controls">
          <a className="btn" href="#prev" onClick={(e)=>{e.preventDefault(); history.back();}}>◀</a>
          <a className="btn" href="/bio">1</a>
          <a className="btn" href="#next" onClick={(e)=>{e.preventDefault(); /* extend to paginate */}}>▶</a>
        </div>
      </div>
      <p style={{opacity:.7}}>* Mobil qurilmalarda flipbook avtomatik scroll rejimida ko‘rinadi.</p>
    </section>
  );
}
