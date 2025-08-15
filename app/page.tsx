
import { getDict } from '@/lib/i18n';
import { readJSON } from '@/lib/db';
import { cookies } from 'next/headers';
import ArticleCard from '@/components/ArticleCard';
import Stats from '@/components/Stats';
import AntiCopy from '@/components/AntiCopy';

export default async function HomePage() {
  const lang = (cookies().get('lang')?.value as any) || 'uz';
  const labels = getDict(lang);
  const { articles } = await readJSON<{articles:any[]}>('articles.json');
  const { achievements } = await readJSON<{achievements:any[]}>('achievements.json');

  const totalArticles = articles.length;
  const totalViews = articles.reduce((s,a)=> s + (a.views||0), 0);
  const totalAchievements = achievements.length;
  const latestArticles = [...articles].sort((a,b)=> (b.createdAt||0)-(a.createdAt||0)).slice(0,3);
  const latestAch = achievements[0];

  return (
    <>
      <section className="hero">
        <h1>{labels.hero.title}</h1>
        <p>{labels.hero.desc}</p>
        <p style={{opacity:.8, fontStyle:'italic', marginTop: 6}}>{labels.hero.slogan}</p>
        <div className="cta">
          <a className="btn" href="/bio">{labels.hero.ctaBio}</a>
          <a className="btn gold" href="/articles">{labels.hero.ctaArticles}</a>
        </div>
      </section>

      <section>
        <h2>{labels.home.latestArticles}</h2>
        <div className="grid">
          {latestArticles.map(a => <ArticleCard key={a.id} a={a} labels={labels} />)}
        </div>
      </section>

      <section>
        <h2>{labels.home.latestAchievement}</h2>
        {latestAch && (
          <div className="card">
            <img src={latestAch.media?.src} alt="achievement" loading="lazy" style={{width:'100%', height:220, objectFit:'cover', borderRadius:8}} />
            <h3>{latestAch.title[lang]}</h3>
            <p>{latestAch.desc[lang]}</p>
          </div>
        )}
      </section>

      <section>
        <h2>{labels.home.stats}</h2>
        <Stats totalArticles={totalArticles} totalViews={totalViews} totalAchievements={totalAchievements} labels={labels} />
      </section>

      <AntiCopy />
    </>
  );
}
