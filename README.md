# Reklam Banner Yayınlama Platformu

Artık tamamen dinamik: veriler ve admin oturumu **Supabase** üzerinde tutuluyor (localStorage değil).

## Yerel geliştirme

1. `npm install`
2. `.env.example` dosyasını `.env.local` olarak kopyala, Supabase URL ve anon key'ini gir
   (Supabase Dashboard > Project Settings > API)
3. `npm run dev`

## Admin girişi

`/#admin` adresinden erişilir. Giriş artık Supabase Auth ile yapılır — kullanıcı Supabase
Dashboard > Authentication > Users bölümünden eklenir/yönetilir.

## GitHub Pages'e deploy

1. Bu klasörü bir GitHub reposuna push'la.
2. Repo Settings > Secrets and variables > Actions altına şu secret'ları ekle:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
3. Repo Settings > Pages > Source: "GitHub Actions" seç.
4. `main` branch'e push ettiğinde `.github/workflows/deploy.yml` otomatik build alıp
   yayınlar.

## Veritabanı şeması

Tablolar: `banners`, `slot_config`, `social_links`, `sidebar_pages`.
Herkes (public) okuyabilir; yazma/silme sadece giriş yapmış (authenticated) admin
kullanıcısına açık (Row Level Security ile). İstatistik sayaçları (impressions/clicks)
`increment_banner_stat` adlı güvenli bir fonksiyon üzerinden artırılıyor.
