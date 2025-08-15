
import { getDict } from '@/lib/i18n';
import { readJSON } from '@/lib/db';
import { cookies } from 'next/headers';

export default async function AchievementsPage() {
  const lang = (cookies().get('lang')?.value as any) || 'uz';
  const labels = getDict(lang);
  const { achievements } = await readJSON<{achievements:any[]}>('achievements.json');

  return (
    <section>
      <h2>{labels.achievements.title}</h2>
      <div className="grid">
        {achievements.map(a => (
          <div key={a.id} className="card">
            {a.media?.type === 'image' && <img src={a.media.src} alt={a.title[lang]} loading="lazy" style={{width:'100%', height:220, objectFit:'cover', borderRadius:8}} />}
            <h3>{a.title[lang]}</h3>
            <p>{a.desc[lang]}</p>
            <small>{a.date} • {a.org}</small>
          </div>
        ))}
      </div>
    </section>
  );
}
