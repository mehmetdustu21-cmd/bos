# Klinik AURA – Tasarım Felsefesi

## Seçilen Tasarım Yaklaşımı: **Luxury Minimalism with Warmth**

### Tasarım Hareketi
Modern minimalizm ile sıcak, İnsan odaklı estetik birleşimi. Tıbbi profesyonellik ve hasta güveni ön planda, ancak soğuk değil—aksine samimi ve erişilebilir.

### Temel İlkeler

1. **Negatif Alan Hakimiyeti**: Boşluk tasarımın temel elemanı. Hiçbir şey sıkışık veya aceleye getirilmiş görünmemeli.
2. **Tipografi Hiyerarşisi**: Serif başlıklar (profesyonellik) + sans-serif gövde (okunabilirlik). Ağırlık kontrastı dramatik.
3. **Sıcak Nötraller**: Beyaz arka plan, krem tonları, ince altın aksentler. Mavi-gri yerine toprak tonları.
4. **Güven Görselleri**: Gerçek hasta fotoğrafları, doktor portresi, klinik iç mekan. Stok fotoğraf yok.
5. **Akıcı Animasyonlar**: Scroll-triggered reveals, smooth transitions, hiçbir "jump" yok.

### Renk Felsefesi

| Renk | Kod | Kullanım |
|------|-----|----------|
| **Birincil Altın** | `#C9A84C` | Aksentler, buton hover, vurgular |
| **Koyu Lacivert** | `#1A1A2E` | Başlıklar, temel metin |
| **Krem** | `#F8F9FA` | Arka plan, kart |
| **Açık Gri** | `#E8E8E8` | Sınırlar, ayırıcılar |
| **Yeşil (Güven)** | `#27AE60` | Başarı, onay, "Randevu Al" |

### Layout Paradigması

**Asimetrik, Akışkan Yapı:**
- Hero: Tam genişlik, büyük tipografi, minimal görseller
- Hizmetler: 3-sütunlu grid (masaüstü), 1-sütunlu (mobil)
- Galeri: Masonry layout, hover zoom
- Testimonial: Kaydırılabilir kart, yıldız rating
- Form: Merkez hizalı, geniş input alanları, açık label'lar

### İmza Elemanları

1. **Altın Çizgi Aksentler**: Başlıkların altında ince altın çizgi
2. **Kart Gölgesi**: Hafif, yumuşak gölge (blur: 10px, opacity: 0.08)
3. **Animasyonlu Sayaçlar**: "500+ Mutlu Hasta" sayıları yukarıdan aşağıya slide
4. **Smooth Scroll Reveal**: Sayfaya scroll ederken bileşenler fade-in + slide-up

### Etkileşim Felsefesi

- **Butonlar**: Hover'da hafif scale-up (1.02x), altın renk geçişi
- **Linkler**: Underline hover, altın renk
- **Formlar**: Focus'ta altın border, placeholder metin gri
- **Modals**: Backdrop blur, smooth scale-in (0.95 → 1.0)

### Animasyon Rehberi

- **Giriş**: 300ms ease-out, opacity + translateY(-20px)
- **Hover**: 150ms ease-out, color change + scale
- **Scroll Trigger**: Staggered 100ms delays per item
- **Transitions**: Tüm state değişiklikleri smooth, hiçbir instant jump

### Tipografi Sistemi

| Eleman | Font | Boyut | Ağırlık |
|--------|------|-------|---------|
| **H1** | Playfair Display | 48px | 700 |
| **H2** | Playfair Display | 36px | 700 |
| **H3** | Playfair Display | 24px | 600 |
| **Body** | Inter | 16px | 400 |
| **Small** | Inter | 14px | 400 |
| **Button** | Inter | 14px | 600 |

### Marka Özü

**Positioning**: "Uluslararası standartlarda premium diş tedavisi, doktor sahipli, butik klinik."

**Kişilik**: Profesyonel, Güvenilir, Samimi, Yenilikçi

### Marka Sesi

**Başlıklar**: "Gülüşünüz, Tasarımımız" (Emosyonel, basit)

**CTA'lar**: "Ücretsiz Teklif Al" (Doğrudan, açık)

**Mikro-copy**: "Tedavi süreci boyunca yanınızdayız" (Destekleyici, açık)

**Ban**: "Hoş geldiniz", "Başlayın", "Keşfedin" (Jenerik, boş)

### Wordmark & Logo

**Konsept**: Minimalist diş şekli + "AURA" yazısı. Altın renk, serif font. Sadece sembol, metin yok.

### Signature Brand Color

**#C9A84C** – Altın. Lüks, profesyonellik, güven. Tüm butonlarda, hover'larda, vurgularda.

---

## Uygulama Kuralları

1. **Hiçbir zaman** Tailwind'in varsayılan mavi rengini kullanma. Altın veya koyu lacivert.
2. **Boşluk**: Minimum 24px padding, 32px margin bölümler arasında.
3. **Gölgeler**: `shadow-lg` yerine `shadow-md` (daha yumuşak).
4. **Animasyonlar**: Tüm transitions `duration-300 ease-out`.
5. **Responsive**: Mobile-first, breakpoint 640px / 1024px.
6. **Erişilebilirlik**: ARIA labels, focus rings, color contrast ≥ 4.5:1.
