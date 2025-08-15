
import Link from 'next/link';

export default function ArticleCard({ a, labels }: any) {
  return (
    <div className="card">
      <img src={a.image} alt={a.title.uz} loading="lazy" style={{width:'100%', height:180, objectFit:'cover', borderRadius:8}} />
      <h3>{a.title.uz}</h3>
      <p>{a.summary.uz}</p>
      <div style={{ display:'flex', gap:10, opacity:.8 }}>
        <span>👁 {a.views}</span>
        <span>❤️ {a.likes}</span>
        <span>💬 {a.comments?.length || 0}</span>
      </div>
      <Link href={`/articles?id=${a.id}`}>Ko‘rish →</Link>
    </div>
  );
}
