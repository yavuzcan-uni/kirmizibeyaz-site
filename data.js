/* ============================================================
   KIRMIZI BEYAZ — Ortak ürün kataloğu
   kat: ana kategori · tip: alt kategori · cins: erkek/kadin/cocuk/unisex
   ============================================================ */

const P = "assets/products/";
const B = "assets/brand/";

const KATALOG = [
  /* ---------- FORMALAR · İÇ SAHA ---------- */
  { id: 1,  ad: "Türkiye Millî Takım İç Saha Maç Forması — Kırmızı", fiyat: 8799, img: P+"forma-icsaha-mac.png", kat: "formalar", tip: "ic-saha", cins: "erkek", renk: "Kırmızı", bedenler: ["S","M","L","XL"], tukendi: ["2XL"], yeni: true, puan: 4.9, yorum: 214 },
  { id: 2,  ad: "Türkiye 2026 İç Saha Taraftar Forması — Kırmızı", fiyat: 4099, img: P+"forma-icsaha-taraftar.png", kat: "formalar", tip: "ic-saha", cins: "erkek", renk: "Kırmızı", bedenler: ["S","M","L","XL","2XL"], yeni: true, puan: 4.9, yorum: 302 },
  { id: 3,  ad: "Türkiye İç Saha Forması — Kadın", fiyat: 3899, img: P+"polo-kirmizi.png", kat: "formalar", tip: "ic-saha", cins: "kadin", renk: "Kırmızı", bedenler: ["XS","S","M","L","XL"], yeni: true, puan: 4.8, yorum: 87 },
  { id: 4,  ad: "Türkiye İç Saha Forması — Çocuk", fiyat: 2199, img: P+"cocuk-polo.png", kat: "formalar", tip: "ic-saha", cins: "cocuk", renk: "Kırmızı", bedenler: ["4-5","6-7","8-9","10-11","12-13"], yeni: true, puan: 4.8, yorum: 121 },

  /* ---------- FORMALAR · DEPLASMAN ---------- */
  { id: 5,  ad: "Türkiye 2026 Deplasman Taraftar Forması — Beyaz", fiyat: 4099, img: P+"forma-deplasman.png", kat: "formalar", tip: "deplasman", cins: "erkek", renk: "Beyaz", bedenler: ["S","M","L","XL","2XL"], yeni: true, puan: 4.8, yorum: 176 },
  { id: 6,  ad: "Türkiye Deplasman Forması — Kadın", fiyat: 3899, img: P+"polo-beyaz.png", kat: "formalar", tip: "deplasman", cins: "kadin", renk: "Beyaz", bedenler: ["XS","S","M","L","XL"], puan: 4.7, yorum: 64 },
  { id: 7,  ad: "Türkiye Deplasman Forması — Çocuk", fiyat: 2199, img: P+"polo-beyaz.png", kat: "formalar", tip: "deplasman", cins: "cocuk", renk: "Beyaz", bedenler: ["6-7","8-9","10-11","12-13"], puan: 4.6, yorum: 52 },

  /* ---------- FORMALAR · TARAFTAR ---------- */
  { id: 8,  ad: "Armalı Polo Yaka Forma — Kırmızı", fiyat: 2299, img: P+"polo-kirmizi.png", kat: "formalar", tip: "taraftar", cins: "erkek", renk: "Kırmızı", bedenler: ["S","M","L","XL","2XL"], yeni: true, puan: 4.7, yorum: 128 },
  { id: 9,  ad: "Armalı Çubuklu Forma — Kırmızı Beyaz", fiyat: 2299, img: P+"cubuklu-forma.png", kat: "formalar", tip: "taraftar", cins: "erkek", renk: "Kırmızı", bedenler: ["S","M","L","XL"], tukendi: ["2XL"], yeni: true, puan: 4.8, yorum: 143 },
  { id: 10, ad: "Armalı Polo Yaka Forma — Kadın", fiyat: 2299, img: P+"polo-beyaz.png", kat: "formalar", tip: "taraftar", cins: "kadin", renk: "Beyaz", bedenler: ["XS","S","M","L"], puan: 4.6, yorum: 41 },
  { id: 11, ad: "Armalı Polo Yaka Forma — Çocuk", fiyat: 1923, img: P+"cocuk-polo.png", kat: "formalar", tip: "taraftar", cins: "cocuk", renk: "Kırmızı", bedenler: ["4-5","6-7","8-9","10-11"], puan: 4.7, yorum: 58 },

  /* ---------- FORMALAR · ALTERNATİF (RETRO) ---------- */
  { id: 12, ad: "Türkiye Retro Forma", fiyat: 1923, eski: 2499, img: P+"retro-forma.png", kat: "formalar", tip: "alternatif", cins: "erkek", renk: "Beyaz", bedenler: ["S","M","L","XL","2XL"], puan: 4.9, yorum: 411, stokAz: 7 },
  { id: 13, ad: "Bağcıklı Retro Forma", fiyat: 1923, eski: 2299, img: P+"bagcikli-retro.png", kat: "formalar", tip: "alternatif", cins: "erkek", renk: "Kırmızı", bedenler: ["M","L","XL"], tukendi: ["S","2XL"], puan: 4.7, yorum: 188 },
  { id: 14, ad: "Retro Forma — Kadın", fiyat: 1923, img: P+"retro-forma.png", kat: "formalar", tip: "alternatif", cins: "kadin", renk: "Beyaz", bedenler: ["XS","S","M","L"], puan: 4.8, yorum: 73 },
  { id: 15, ad: "Retro Forma — Çocuk", fiyat: 1499, img: P+"bagcikli-retro.png", kat: "formalar", tip: "alternatif", cins: "cocuk", renk: "Kırmızı", bedenler: ["6-7","8-9","10-11"], puan: 4.6, yorum: 34 },

  /* ---------- FORMALAR · CUMHURİYET SERİSİ ---------- */
  { id: 16, ad: "1923 Reglan Tişört — Beyaz", fiyat: 1199, img: P+"reglan-1923.png", kat: "formalar", tip: "cumhuriyet", cins: "erkek", renk: "Beyaz", bedenler: ["S","M","L","XL","2XL"], yeni: true, puan: 4.8, yorum: 92 },
  { id: 17, ad: "1923 Baskılı Tişört — Kırmızı", fiyat: 999, img: P+"tshirt-1923.png", kat: "formalar", tip: "cumhuriyet", cins: "erkek", renk: "Kırmızı", bedenler: ["S","M","L","XL","2XL"], puan: 4.7, yorum: 156 },
  { id: 18, ad: "1923 Baskılı Tişört — Çocuk", fiyat: 899, eski: 1249, img: B+"life-kid.png", kat: "formalar", tip: "cumhuriyet", cins: "cocuk", renk: "Kırmızı", bedenler: ["4-5","6-7","8-9"], foto: true, puan: 4.8, yorum: 39, stokAz: 9 },

  /* ---------- ERKEK ---------- */
  { id: 20, ad: "Ay-Yıldız Baskılı V Yaka T-Shirt", fiyat: 1199, img: P+"vyaka-tshirt.png", kat: "erkek", tip: "tshirt", cins: "erkek", renk: "Beyaz", bedenler: ["S","M","L","XL"], puan: 4.6, yorum: 74 },
  { id: 21, ad: "Kutlama Baskılı T-Shirt — Beyaz", fiyat: 799, eski: 1199, img: P+"kutlama-tshirt.jpg", kat: "erkek", tip: "tshirt", cins: "erkek", renk: "Beyaz", bedenler: ["M","L","XL","2XL"], puan: 4.5, yorum: 63, stokAz: 12 },
  { id: 22, ad: "Aynı Ruh Aynı Hava T-Shirt — Kırmızı", fiyat: 899, eski: 1299, img: P+"ayniruh-kirmizi.jpg", kat: "erkek", tip: "tshirt", cins: "erkek", renk: "Kırmızı", bedenler: ["S","M","L","XL"], puan: 4.6, yorum: 88, stokAz: 5 },
  { id: 23, ad: "Dünya Kupası Yolunda Hatıra T-Shirt", fiyat: 1500, img: P+"hatira-tshirt.jpg", kat: "erkek", tip: "tshirt", cins: "erkek", renk: "Beyaz", bedenler: ["S","M","L","XL","2XL"], yeni: true, puan: 4.9, yorum: 47 },
  { id: 24, ad: "Kırmızı Beyaz Logo Hoodie — Antrasit", fiyat: 2499, img: P+"erkek-hoodie.png", kat: "erkek", tip: "hoodie", cins: "erkek", renk: "Siyah", bedenler: ["S","M","L","XL","2XL"], yeni: true, puan: 4.8, yorum: 66 },
  { id: 25, ad: "Tech Fleece Windrunner Sweatshirt", fiyat: 7699, img: P+"techfleece-sweat.png", kat: "erkek", tip: "hoodie", cins: "erkek", renk: "Bordo", bedenler: ["S","M","L","XL"], puan: 4.9, yorum: 54 },
  { id: 26, ad: "Armalı Fermuarlı Ceket — Kırmızı", fiyat: 3299, img: P+"erkek-ceket.png", kat: "erkek", tip: "ceket-hirka", cins: "erkek", renk: "Kırmızı", bedenler: ["S","M","L","XL","2XL"], yeni: true, puan: 4.8, yorum: 71 },
  { id: 27, ad: "Armalı Yağmurluk — Kırmızı", fiyat: 3750, img: P+"erkek-yagmurluk.png", kat: "erkek", tip: "yagmurluk", cins: "erkek", renk: "Kırmızı", bedenler: ["M","L","XL"], tukendi: ["S"], yeni: true, puan: 4.7, yorum: 38 },
  { id: 28, ad: "Tech Fleece Jogger Eşofman Altı", fiyat: 6099, img: P+"techfleece-jogger.png", kat: "erkek", tip: "esofman-alti", cins: "erkek", renk: "Bordo", bedenler: ["S","M","L","XL","2XL"], puan: 4.8, yorum: 41 },
  { id: 29, ad: "Tech Fleece Bordo Şort", fiyat: 4699, eski: 5499, img: P+"techfleece-sort.png", kat: "erkek", tip: "esofman-alti", cins: "erkek", renk: "Bordo", bedenler: ["M","L","XL"], puan: 4.7, yorum: 33, stokAz: 6 },
  { id: 30, ad: "Nike Türkiye Siyah Polo Yaka T-Shirt", fiyat: 2199, img: P+"polo-siyah.png", kat: "erkek", tip: "tshirt", cins: "erkek", renk: "Siyah", bedenler: ["S","M","L","XL","2XL"], puan: 4.6, yorum: 29 },

  /* ---------- KADIN ---------- */
  { id: 31, ad: "Kırmızı Beyaz Logo T-Shirt — Beyaz", fiyat: 1149, img: P+"kadin-tshirt.png", kat: "kadin", tip: "tshirt", cins: "kadin", renk: "Beyaz", bedenler: ["XS","S","M","L","XL"], yeni: true, puan: 4.8, yorum: 94 },
  { id: 32, ad: "Millî Takım Baskılı T-Shirt — Kadın", fiyat: 999, eski: 1349, img: B+"life-cafe.png", kat: "kadin", tip: "tshirt", cins: "kadin", renk: "Beyaz", bedenler: ["XS","S","M","L"], foto: true, puan: 4.7, yorum: 52, stokAz: 8 },
  { id: 33, ad: "Kırmızı Beyaz Hoodie — Kadın", fiyat: 2299, img: P+"kadin-hoodie.png", kat: "kadin", tip: "hoodie", cins: "kadin", renk: "Kırmızı", bedenler: ["XS","S","M","L","XL"], yeni: true, puan: 4.9, yorum: 61 },
  { id: 34, ad: "Tech Fleece Sweatshirt — Kadın", fiyat: 6899, img: P+"techfleece-sweat.png", kat: "kadin", tip: "hoodie", cins: "kadin", renk: "Bordo", bedenler: ["XS","S","M","L"], puan: 4.7, yorum: 27 },

  /* ---------- ÇOCUK ---------- */
  { id: 35, ad: "Kırmızı Beyaz Logo T-Shirt — Çocuk", fiyat: 899, img: P+"cocuk-tshirt.png", kat: "cocuk", tip: "tshirt", cins: "cocuk", renk: "Beyaz", bedenler: ["4-5","6-7","8-9","10-11","12-13"], yeni: true, puan: 4.8, yorum: 77 },
  { id: 36, ad: "Günlük Giyim Çocuk T-Shirt", fiyat: 999, img: P+"reglan-1923.png", kat: "cocuk", tip: "tshirt", cins: "cocuk", renk: "Beyaz", bedenler: ["4-5","6-7","8-9","10-11"], puan: 4.7, yorum: 64 },
  { id: 37, ad: "Armalı Hoodie — Çocuk", fiyat: 1799, img: P+"cocuk-hoodie.png", kat: "cocuk", tip: "hoodie", cins: "cocuk", renk: "Kırmızı", bedenler: ["4-5","6-7","8-9","10-11","12-13"], yeni: true, puan: 4.8, yorum: 45 },
  { id: 38, ad: "Peluş Futbol Topu — Kırmızı Beyaz", fiyat: 449, img: P+"oyuncak-top.png", kat: "cocuk", tip: "oyuncak", cins: "cocuk", renk: "Kırmızı", bedenler: ["Tek Beden"], yeni: true, puan: 4.9, yorum: 118 },

  /* ---------- AKSESUAR ---------- */
  { id: 39, ad: "Minimal Logo Şapka — Bordo", fiyat: 899, img: P+"sapka-bordo.png", kat: "aksesuar", tip: "sapka", cins: "unisex", renk: "Bordo", bedenler: ["Tek Beden"], puan: 4.5, yorum: 71 },
  { id: 40, ad: "Amblem Nakış Şapka — Kırmızı", fiyat: 399, eski: 599, img: B+"sapka-girdap.png", kat: "aksesuar", tip: "sapka", cins: "unisex", renk: "Kırmızı", bedenler: ["Tek Beden"], puan: 4.6, yorum: 67, stokAz: 14 },
  { id: 41, ad: "Çizgili Taraftar Atkısı — Kırmızı", fiyat: 399, img: P+"atki.png", kat: "aksesuar", tip: "atki", cins: "unisex", renk: "Kırmızı", bedenler: ["Tek Beden"], yeni: true, puan: 4.8, yorum: 233 },
  { id: 42, ad: "Taraftar Bilekliği — Kırmızı Beyaz", fiyat: 250, img: P+"bileklik.png", kat: "aksesuar", tip: "bileklik", cins: "unisex", renk: "Kırmızı", bedenler: ["Tek Beden"], yeni: true, puan: 4.6, yorum: 42 },
  { id: 43, ad: "Girdap Amblem Kupa", fiyat: 349, img: B+"kupa-girdap.png", kat: "aksesuar", tip: "kupa", cins: "unisex", renk: "Beyaz", bedenler: ["Tek Beden"], yeni: true, puan: 4.9, yorum: 58 },
  { id: 44, ad: "Forma Ön-Arka Baskı Kupa", fiyat: 449, img: P+"kupa-forma.png", kat: "aksesuar", tip: "kupa", cins: "unisex", renk: "Beyaz", bedenler: ["Tek Beden"], puan: 4.7, yorum: 43 },
  { id: 45, ad: "Forma Figürlü Anahtarlık", fiyat: 199, img: P+"anahtarlik.png", kat: "aksesuar", tip: "anahtarlik", cins: "unisex", renk: "Kırmızı", bedenler: ["Tek Beden"], yeni: true, puan: 4.7, yorum: 96 },
  { id: 46, ad: "Amblem Termos 500 ml", fiyat: 649, img: B+"termos.png", kat: "aksesuar", tip: "kupa", cins: "unisex", renk: "Kırmızı", bedenler: ["Tek Beden"], yeni: true, puan: 4.8, yorum: 86 },

  /* ---------- DAMAT TWEEN ---------- */
  { id: 47, ad: "Damat Tween Slim Fit Ceket — Lacivert", fiyat: 12950, img: P+"damat-ceket.png", kat: "damat-tween", tip: "ceket", cins: "erkek", renk: "Lacivert", bedenler: ["46","48","50","52"], yeni: true, puan: 4.9, yorum: 18 },
  { id: 48, ad: "Damat Tween Klasik Gömlek — Beyaz", fiyat: 3450, img: P+"damat-gomlek.png", kat: "damat-tween", tip: "gomlek", cins: "erkek", renk: "Beyaz", bedenler: ["S","M","L","XL"], yeni: true, puan: 4.8, yorum: 24 },
  { id: 49, ad: "Damat Tween Millî Takım Kapsül Tişört", fiyat: 1950, img: P+"polo-siyah.png", kat: "damat-tween", tip: "tshirt", cins: "erkek", renk: "Siyah", bedenler: ["S","M","L","XL"], puan: 4.6, yorum: 12 },
  /* ---------- EK VARYANTLAR ---------- */
  { id: 50, ad: "Türkiye İç Saha Taraftar Forması — Kadın", fiyat: 3599, img: P+"forma-icsaha-taraftar.png", kat: "formalar", tip: "ic-saha", cins: "kadin", renk: "Kırmızı", bedenler: ["XS","S","M","L","XL"], yeni: true, puan: 4.8, yorum: 74 },
  { id: 51, ad: "Türkiye İç Saha Maç Forması — Çocuk", fiyat: 3299, img: P+"forma-icsaha-mac.png", kat: "formalar", tip: "ic-saha", cins: "cocuk", renk: "Kırmızı", bedenler: ["6-7","8-9","10-11","12-13"], puan: 4.7, yorum: 58 },
  { id: 52, ad: "Türkiye 2026 Deplasman Maç Forması — Beyaz", fiyat: 8799, img: P+"forma-deplasman.png", kat: "formalar", tip: "deplasman", cins: "erkek", renk: "Beyaz", bedenler: ["S","M","L","XL"], tukendi: ["2XL"], yeni: true, puan: 4.9, yorum: 141 },
  { id: 53, ad: "Türkiye Deplasman Taraftar Forması — Kadın", fiyat: 3599, img: P+"polo-beyaz.png", kat: "formalar", tip: "deplasman", cins: "kadin", renk: "Beyaz", bedenler: ["XS","S","M","L"], puan: 4.6, yorum: 39 },
  { id: 54, ad: "Türkiye Deplasman Maç Forması — Çocuk", fiyat: 3299, img: P+"forma-deplasman.png", kat: "formalar", tip: "deplasman", cins: "cocuk", renk: "Beyaz", bedenler: ["4-5","6-7","8-9","10-11"], puan: 4.7, yorum: 47 },
  { id: 55, ad: "Armalı Polo Yaka Forma — Kadın", fiyat: 2099, img: P+"polo-kirmizi.png", kat: "formalar", tip: "taraftar", cins: "kadin", renk: "Kırmızı", bedenler: ["XS","S","M","L","XL"], puan: 4.7, yorum: 55 },
  { id: 56, ad: "Armalı Çubuklu Forma — Kadın", fiyat: 2099, img: P+"cubuklu-forma.png", kat: "formalar", tip: "taraftar", cins: "kadin", renk: "Beyaz", bedenler: ["XS","S","M","L"], yeni: true, puan: 4.8, yorum: 31 },
  { id: 57, ad: "Armalı Polo Yaka Forma — Çocuk", fiyat: 1499, img: P+"cocuk-polo.png", kat: "formalar", tip: "taraftar", cins: "cocuk", renk: "Kırmızı", bedenler: ["4-5","6-7","8-9","10-11","12-13"], puan: 4.7, yorum: 68 },
  { id: 58, ad: "Armalı Çubuklu Forma — Çocuk", fiyat: 1499, img: P+"cubuklu-forma.png", kat: "formalar", tip: "taraftar", cins: "cocuk", renk: "Beyaz", bedenler: ["6-7","8-9","10-11"], puan: 4.6, yorum: 29 },
  { id: 59, ad: "Retro Forma 1996 — Kadın", fiyat: 2899, img: P+"retro-forma.png", kat: "formalar", tip: "alternatif", cins: "kadin", renk: "Kırmızı", bedenler: ["XS","S","M","L"], puan: 4.8, yorum: 36 },
  { id: 60, ad: "Bağcıklı Retro Forma — Kadın", fiyat: 2899, eski: 3599, img: P+"bagcikli-retro.png", kat: "formalar", tip: "alternatif", cins: "kadin", renk: "Beyaz", bedenler: ["XS","S","M","L"], puan: 4.7, yorum: 22, stokAz: 9 },
  { id: 61, ad: "Retro Forma 1996 — Çocuk", fiyat: 1899, img: P+"retro-forma.png", kat: "formalar", tip: "alternatif", cins: "cocuk", renk: "Kırmızı", bedenler: ["6-7","8-9","10-11","12-13"], puan: 4.7, yorum: 41 },
  { id: 62, ad: "1923 Cumhuriyet Reglan Tişört — Çocuk", fiyat: 999, img: P+"reglan-1923.png", kat: "formalar", tip: "cumhuriyet", cins: "cocuk", renk: "Beyaz", bedenler: ["4-5","6-7","8-9","10-11"], yeni: true, puan: 4.8, yorum: 53 },
  { id: 63, ad: "Atatürk Portre Tişört — Çocuk", fiyat: 949, img: P+"tshirt-1923.png", kat: "formalar", tip: "cumhuriyet", cins: "cocuk", renk: "Beyaz", bedenler: ["6-7","8-9","10-11","12-13"], puan: 4.9, yorum: 66 },
  { id: 64, ad: "Armalı Fermuarlı Hırka — Erkek", fiyat: 5499, img: P+"techfleece-sweat.png", kat: "erkek", tip: "ceket-hirka", cins: "erkek", renk: "Bordo", bedenler: ["S","M","L","XL","2XL"], puan: 4.7, yorum: 38 },
  { id: 65, ad: "Tech Fleece Fermuarlı Ceket — Siyah", fiyat: 7499, eski: 8999, img: P+"erkek-ceket.png", kat: "erkek", tip: "ceket-hirka", cins: "erkek", renk: "Siyah", bedenler: ["S","M","L","XL"], puan: 4.8, yorum: 51, stokAz: 11 },
  { id: 66, ad: "Katlanabilir Rüzgarlık — Kırmızı", fiyat: 3299, img: P+"erkek-yagmurluk.png", kat: "erkek", tip: "yagmurluk", cins: "erkek", renk: "Kırmızı", bedenler: ["S","M","L","XL"], yeni: true, puan: 4.6, yorum: 26 },
  { id: 67, ad: "Su Geçirmez Antrenman Yağmurluğu", fiyat: 4199, img: P+"erkek-yagmurluk.png", kat: "erkek", tip: "yagmurluk", cins: "erkek", renk: "Siyah", bedenler: ["M","L","XL","2XL"], puan: 4.7, yorum: 33 },
  { id: 68, ad: "Kapüşonlu Sweatshirt — Çocuk", fiyat: 1699, img: P+"techfleece-sweat.png", kat: "cocuk", tip: "hoodie", cins: "cocuk", renk: "Beyaz", bedenler: ["6-7","8-9","10-11","12-13"], puan: 4.6, yorum: 34 },
  { id: 69, ad: "Peluş Maskot — Kırmızı Beyaz", fiyat: 649, img: P+"oyuncak-top.png", kat: "cocuk", tip: "oyuncak", cins: "cocuk", renk: "Kırmızı", bedenler: ["Tek Beden"], puan: 4.8, yorum: 72 },
  { id: 70, ad: "Ay-Yıldız Taraftar Atkısı — Beyaz", fiyat: 449, img: P+"atki.png", kat: "aksesuar", tip: "atki", cins: "unisex", renk: "Beyaz", bedenler: ["Tek Beden"], puan: 4.7, yorum: 118 },
  { id: 71, ad: "Örgü Kışlık Atkı — Bordo", fiyat: 599, eski: 799, img: P+"atki.png", kat: "aksesuar", tip: "atki", cins: "unisex", renk: "Bordo", bedenler: ["Tek Beden"], puan: 4.6, yorum: 54, stokAz: 18 },
  { id: 72, ad: "Silikon Bileklik Üçlü Set", fiyat: 399, img: P+"bileklik.png", kat: "aksesuar", tip: "bileklik", cins: "unisex", renk: "Beyaz", bedenler: ["Tek Beden"], puan: 4.5, yorum: 61 },
  { id: 73, ad: "Amblem Metal Anahtarlık", fiyat: 249, img: B+"arma.png", kat: "aksesuar", tip: "anahtarlik", cins: "unisex", renk: "Kırmızı", bedenler: ["Tek Beden"], puan: 4.6, yorum: 47 },
];

/* ---------- Kampanya paketleri ---------- */
const PAKETLER = [
  { id: "p1", ad: "Maç Günü Seti", rozet: "3 AL 2 ÖDE",
    aciklama: "Forma, atkı ve şapka bir arada — en ucuz ürün hediye.",
    urunler: [2, 41, 39], fiyat: 4498, eski: 5397 },
  { id: "p2", ad: "Hediye Seti", rozet: "%25 İNDİRİM",
    aciklama: "Kupa, termos ve amblem şapka; kutulu hediye paketi.",
    urunler: [43, 46, 40], fiyat: 1049, eski: 1397 },
  { id: "p3", ad: "Çocuk Başlangıç Seti", rozet: "2. ÜRÜN %50",
    aciklama: "Çocuk forma + tişört ikilisi, ikinci ürün yarı fiyatına.",
    urunler: [4, 35], fiyat: 2698, eski: 3098 },
];

/* ---------- Editoryal kombinler ("Kombini Satın Al") ----------
   x/y degerleri fotograf uzerindeki noktanin yuzde konumudur. */
const KOMBINLER = [
  {
    id: "mac-gunu",
    ad: "Maç Günü Kombini",
    etiket: "Tribün",
    aciklama: "Stadyuma giderken üstünde ne varsa bu üçü: forma, atkı ve şapka. Maç günü için hazır kombin.",
    foto: "assets/looks/look-1.jpg",
    alt: "Maç günü kombini — Türkiye forması, taraftar atkısı ve armalı şapka",
    urunler: [
      { id: 39, x: 36.0, y: 13.5 },
      { id: 41, x: 31.0, y: 50.0 },
      { id: 2,  x: 44.5, y: 62.0 },
    ],
  },
  {
    id: "gunluk",
    ad: "Günlük Kombin",
    etiket: "Şehir",
    aciklama: "Maç günü olmasa da giyilir. Kadın kesim hoodie, altına beyaz tişört ve taraftar bilekliği.",
    foto: "assets/looks/look-2.jpg",
    alt: "Günlük kombin — kadın hoodie, beyaz tişört ve taraftar bilekliği",
    urunler: [
      { id: 33, x: 39.0, y: 40.0 },
      { id: 31, x: 35.0, y: 63.0 },
      { id: 42, x: 50.5, y: 58.5 },
    ],
  },
  {
    id: "cocuk",
    ad: "Çocuk Kombini",
    etiket: "Küçük taraftar",
    aciklama: "İlk forması, ilk tişörtü, ilk topu. Sahaya çıkmaya hazır küçük taraftarlar için üçlü set.",
    foto: "assets/looks/look-3.jpg",
    alt: "Çocuk kombini — çocuk forması, logo tişört ve peluş futbol topu",
    urunler: [
      { id: 4,  x: 25.0, y: 42.0 },
      { id: 35, x: 36.0, y: 45.0 },
      { id: 38, x: 44.0, y: 51.0 },
    ],
  },
];

/* Kombin indirim kademeleri: kac urun secilirse o kadar indirim */
const KOMBIN_KADEME = { 1: 0, 2: 0.10, 3: 0.18 };

/* ---------- Sepet paket indirimleri (Bundle & Save) ----------
   Sepette her kosula uyan birer urun bulundugunda, o urunlerin
   toplamina "oran" kadar indirim uygulanir. Bir urun yalnizca
   tek bir pakette kullanilir; kurallar yukaridan asagi degerlendirilir. */
const BUNDLE_KURAL = [
  {
    id: "mac-gunu", ad: "Maç Günü Seti", oran: 0.15,
    aciklama: "Forma, atkı ve şapkayı birlikte al, üçünde birden %15 indirim kazan.",
    kosul: [
      { ad: "Forma",  esles: u => u.kat === "formalar",  oner: 2  },
      { ad: "Atkı",   esles: u => u.tip === "atki",      oner: 41 },
      { ad: "Şapka",  esles: u => u.tip === "sapka",     oner: 39 },
    ],
  },
  {
    id: "aile", ad: "Aile Seti", oran: 0.12,
    aciklama: "Yetişkin formanın yanına çocuk forması ekle, ikisinde de %12 indirim.",
    kosul: [
      { ad: "Yetişkin forma", esles: u => u.kat === "formalar" && u.cins !== "cocuk", oner: 2 },
      { ad: "Çocuk forma",    esles: u => u.kat === "formalar" && u.cins === "cocuk", oner: 4 },
    ],
  },
  {
    id: "hediye", ad: "Hediye Seti", oran: 0.25,
    aciklama: "Kupa, anahtarlık ve bilekliği birlikte al, üçünde birden %25 indirim.",
    kosul: [
      { ad: "Kupa",       esles: u => u.tip === "kupa",       oner: 43 },
      { ad: "Anahtarlık", esles: u => u.tip === "anahtarlik", oner: 45 },
      { ad: "Bileklik",   esles: u => u.tip === "bileklik",   oner: 42 },
    ],
  },
  {
    id: "gunluk", ad: "Günlük Kombin", oran: 0.10,
    aciklama: "Tişört ve hoodie'yi birlikte al, ikisinde de %10 indirim.",
    kosul: [
      { ad: "Tişört", esles: u => u.tip === "tshirt", oner: 21 },
      { ad: "Hoodie", esles: u => u.tip === "hoodie", oner: 24 },
    ],
  },
];

/* ---------- Kategori ağacı (mega menü + sayfa üretimi) ---------- */
const AGAC = [
  { slug: "formalar", ad: "Formalar", tip: "forma", alt: [
      { slug: "ic-saha",    ad: "İç Saha",           img: P+"forma-icsaha-mac.png",    cins: ["erkek","kadin","cocuk"] },
      { slug: "deplasman",  ad: "Deplasman",          img: P+"forma-deplasman.png",     cins: ["erkek","kadin","cocuk"] },
      { slug: "taraftar",   ad: "Taraftar",           img: P+"forma-icsaha-taraftar.png", cins: ["erkek","kadin","cocuk"] },
      { slug: "alternatif", ad: "Alternatif",         img: P+"retro-forma.png",         cins: ["erkek","kadin","cocuk"] },
      { slug: "cumhuriyet", ad: "Cumhuriyet Serisi",  img: P+"tshirt-1923.png",      cins: ["erkek","cocuk"] },
  ]},
  { slug: "erkek", ad: "Erkek", alt: [
      { slug: "tshirt",       ad: "Tshirt",        img: P+"vyaka-tshirt.png" },
      { slug: "hoodie",       ad: "Hoodie",        img: P+"erkek-hoodie.png" },
      { slug: "ceket-hirka",  ad: "Ceket / Hırka", img: P+"erkek-ceket.png" },
      { slug: "yagmurluk",    ad: "Yağmurluk",     img: P+"erkek-yagmurluk.png" },
      { slug: "esofman-alti", ad: "Eşofman Altı",  img: P+"techfleece-jogger.png" },
  ]},
  { slug: "kadin", ad: "Kadın", alt: [
      { slug: "tshirt", ad: "Tshirt", img: P+"kadin-tshirt.png" },
      { slug: "hoodie", ad: "Hoodie", img: P+"kadin-hoodie.png" },
  ]},
  { slug: "cocuk", ad: "Çocuk", alt: [
      { slug: "tshirt",  ad: "Tshirt",  img: P+"cocuk-tshirt.png" },
      { slug: "hoodie",  ad: "Hoodie",  img: P+"cocuk-hoodie.png" },
      { slug: "oyuncak", ad: "Oyuncak", img: P+"oyuncak-top.png" },
  ]},
  { slug: "aksesuar", ad: "Aksesuar", alt: [
      { slug: "sapka",      ad: "Şapka",      img: P+"sapka-bordo.png" },
      { slug: "atki",       ad: "Atkı",       img: P+"atki.png" },
      { slug: "bileklik",   ad: "Bileklik",   img: P+"bileklik.png" },
      { slug: "kupa",       ad: "Kupa",       img: B+"kupa-girdap.png" },
      { slug: "anahtarlik", ad: "Anahtarlık", img: P+"anahtarlik.png" },
  ]},
  { slug: "damat-tween", ad: "Damat Tween", alt: [] },
];

const CINS_AD = { erkek: "Erkek", kadin: "Kadın", cocuk: "Çocuk", unisex: "Unisex" };

/* ---------- Yardımcılar ---------- */
const TL = n => n.toLocaleString("tr-TR", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + " ₺";
const urunBul = id => KATALOG.find(u => u.id === id);
const indirimYuzde = u => u.eski ? Math.round((1 - u.fiyat / u.eski) * 100) : 0;

/* kat / tip / cins üçlüsüne göre süz — boş olanlar yok sayılır */
function urunSuz({ kat, tip, cins, indirim } = {}) {
  return KATALOG.filter(u => {
    if (indirim) return !!u.eski;
    if (kat && u.kat !== kat) return false;
    if (tip && u.tip !== tip) return false;
    if (cins && u.cins !== cins) return false;
    return true;
  });
}
