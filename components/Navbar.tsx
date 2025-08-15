
'use client';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

const langs = ['uz','ru','en'] as const;
type Lang = typeof langs[number];

export default function Navbar() {
  const router = useRouter();
  const [lang, setLang] = useState<Lang>('uz');

  useEffect(() => {
    const match = document.cookie.match(/lang=(uz|ru|en)/);
    setLang((match?.[1] as Lang) || 'uz');
  }, []);

  function t(key: string) {
    const data = (window as any).__t || {};
    return key.split('.').reduce((o,k)=> (o||{})[k], data) || key;
  }

  const switchLang = (l: Lang) => {
    document.cookie = `lang=${l}; path=/; max-age=31536000`;
    router.refresh();
  };

  return (
    <header>
      <div className="container">
        <nav>
          <Link href="/" className="brand">Farangiz</Link>
          <div className="navlinks">
            <Link href="/">{t('nav.home')}</Link>
            <Link href="/bio">{t('nav.bio')}</Link>
            <Link href="/articles">{t('nav.articles')}</Link>
            <Link href="/achievements">{t('nav.achievements')}</Link>
            <Link href="/contact">{t('nav.contact')}</Link>
            <Link href="/admin/login">{t('nav.admin')}</Link>
            <select value={lang} onChange={(e)=>switchLang(e.target.value as Lang)} aria-label="language switcher">
              {langs.map(l=> <option key={l} value={l}>{t(`common.${l}`)}</option>)}
            </select>
          </div>
        </nav>
      </div>
    </header>
  );
}
