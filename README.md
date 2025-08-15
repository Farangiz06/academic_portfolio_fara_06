
# Academic Portfolio — Next.js Starter

Oq + oltin rang sxemasi, 3 tilda kontent (UZ/RU/EN), BIO flipbook, maqolalar (ko'rish/like/izoh), yutuqlar, aloqa formasi, admin login va SEO bilan minimal, lekin to'liq ishlaydigan starter.

## Tez start
```bash
# 1) Loyihani yuklab oling
# 2) Papkaga kiring va bog'lamlarni o'rnating
npm install

# 3) .env faylini sozlang
cp .env.example .env

# 4) Ishga tushiring
npm run dev
```
Brauzer: http://localhost:3000

## Deploy
- **Vercel** (tavsiya): repositoryni Vercelga uling, **Environment Variables** bo'limida `.env` dagilarni kiriting, deploy qiling.
- **Netlify/Render/Docker** ham mumkin.

## Admin kirish
- URL: `/admin/login`
- Email/parol `.env` dan olinadi.

## Funksiyalar
- Til almashtirish cookie orqali (UZ/RU/EN).
- BIO flipbook: `data/bio.json` bilan boshqariladi.
- Maqola CRUD (file-based JSON): ko‘rish, like, izohlar.
- Yutuqlar: rasm/pdf preview (hozir rasm), grid ko‘rinish.
- Aloqa: SMTP orqali email yuboradi.
- Anti-copy/screenshot: `components/AntiCopy.tsx` (cheklangan darajada).
- SEO: JSON-LD (`lib/seo.ts`), meta-teglar, tez yuklanish uchun lazy-loading.
- Statistika: bosh sahifada jami ko‘rishlar/maqolalar/yutuqlar.

## Muhim eslatma
- **Anti-screenshot** 100% kafolatga ega emas. Brauzer tashqarisida OS darajasida screenshotni bloklab bo‘lmaydi. Lekin odatiy foydalanuvchi uchun to‘siq qo‘yilgan.
- JSON-fayl asosidagi saqlash kichik saytlar uchun mos. Kengroq loyihada SQLite/PostgreSQL ishlating.

## Tuzilma
- `app/*` — sahifalar va API (Next.js App Router)
- `data/*` — JSON ma'lumotlar
- `components/*` — UI komponentlar
- `lib/*` — i18n, auth, db va SEO util
- `middleware.ts` — admin sahifani himoya qiladi

## Keyingi rivojlantirish
- Rasmiy editor (TipTap/Quill) qo'shish.
- Fayl yuklash (rasm/pdf) uchun storage (S3/Cloudinary).
- NextAuth va real baza (Prisma + SQLite/Postgres).
- ReCAPTCHA aloqa va izohlar uchun.


---

## 1‑klik deploy variantlari

### Vercel
1) Kodni GitHub’ga push qiling.
2) Vercel’da “Add New Project” → repo tanlang.
3) **Environment Variables** ga `.env` qiymatlarini kiriting.
4) Deploy.

### Docker
```bash
docker build -t academic-portfolio .
docker run -p 3000:3000 --env-file .env academic-portfolio
```

### Render/Netlify
- Render: Dockerfile bilan to‘g‘ridan‑to‘g‘ri deploy qiling.
- Netlify: Next.js SSR qo‘llab‑quvvatlashi bilan sozlang yoki Vercel tavsiya qilinadi.
