# CERN Koleji — Geleceği Keşfet

CERN Koleji için geliştirilen sinematik, erişilebilir ve CMS'e hazır kurumsal okul deneyimi. Ana anlatı öğrencinin **Merak → Keşif → Deneyim → Gelişim → Küresel bağlantı** yolculuğunu takip eder.

## Deneyim mimarisi

1. Sinematik hero ve scroll-scrub giriş
2. Pinlenen öğrenci yolculuğu
3. Küresel eğitim modeli
4. Masaüstünde yatay, mobilde dikey eğitim kademeleri
5. Fikirden projeye bilim ve üretim zaman çizgisi
6. Küresel bağlantılar veri görselleştirmesi
7. Sinematik kampüs yığını
8. CERN'de bir gün zaman çizgisi
9. CMS kontrollü başarı ve etki alanı
10. Editoryal hikâye/haber düzeni
11. Final çağrı, bilgi alma formu ve footer

## Tasarım sistemi

- Gece laciverti `#081422`, CERN kırmızısı `#C91321`, kırık beyaz `#F3F0E9`
- Prestijli sistem serif başlıklar ve çağdaş sans-serif gövde yazıları
- Yörünge, koordinat, grid ve ince bağlantı çizgileriyle kontrollü bilim dili
- Sağlanan gerçek CERN Koleji görsellerinden optimize WebP varlıklar

## Teknoloji

Next.js uyumlu Vinext, React, TypeScript, Tailwind CSS, GSAP + ScrollTrigger, Lenis, Framer Motion, Lucide ve Next/Image.

## Kurulum

```bash
pnpm install
pnpm dev
```

Üretim kontrolü:

```bash
pnpm build
pnpm exec tsc --noEmit
```

## İçerik yönetimi

Navigasyon, eğitim modeli, kademeler, kampüsler, zaman çizgisi, etki ve haber içerikleri `data/site.ts` içinde merkezi olarak tutulur. Modeller `types/site.ts` içindedir; yapı Sanity, Strapi veya başka bir headless CMS'e taşınabilecek şekilde ayrıştırılmıştır.

Doğrulanmamış adres, telefon, sayı ve başarı verileri bilinçli olarak `CMS'den gelecek` biçiminde işaretlenmiştir.

## Responsive ve erişilebilirlik

- 900 px altındaki pin/yatay deneyimler doğal dikey akışa dönüşür.
- Dokunmatik cihazlarda manyetik etkileşimler devre dışıdır.
- `prefers-reduced-motion` tercihinde scrub ve sürekli hareketler sadeleştirilir.
- Semantik bölüm yapısı, anlamlı alt metinler, görünür form etiketleri, klavye odak stilleri ve tam ekran menüde Escape desteği bulunur.

## SEO ve performans

Metadata, canonical, Open Graph/X kartı, EducationalOrganization şeması, sitemap ve robots hazırdır. Görseller WebP olarak optimize edilmiş, ilk ekran dışındaki medya Next/Image ile lazy-load edilmiştir. Yayına almadan önce `NEXT_PUBLIC_SITE_URL` gerçek alan adıyla tanımlanmalıdır.
