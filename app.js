/* ============================================================
   KIRMIZI BEYAZ — Etkileşimler
   Ürün verisi data.js dosyasından gelir.
   ============================================================ */

/* ---------- Ürün kartı üretici ---------- */
function productCard(u, opts = {}) {
  const a = document.createElement("a");
  a.className = "p-card" + (u.foto ? " photo" : "") + (opts.wide ? " wide" : "");
  a.href = "urun.html";
  const off = indirimYuzde(u);
  a.innerHTML = `
    ${off ? `<span class="badge-off">%${off} İNDİRİM</span>` : (u.yeni ? '<span class="badge-new">YENİ</span>' : "")}
    ${u.stokAz ? `<span class="badge-stock">Son ${u.stokAz} adet</span>` : ""}
    <div class="p-media"><img src="${u.img}" alt="${u.ad}" loading="lazy"></div>
    <div class="p-bar">
      <div class="p-info">
        <div class="p-name">${u.ad}</div>
        <div class="p-price">${u.eski ? `<span class="old">${TL(u.eski)}</span>` : ""}${TL(u.fiyat)}</div>
      </div>
      <span class="p-cta">İNCELE</span>
    </div>`;
  return a;
}

function fill(id, items, maker = productCard) {
  const el = document.getElementById(id);
  if (!el) return;
  el.innerHTML = "";
  items.forEach(p => el.appendChild(maker(p)));
}

/* ---------- Ana sayfa listeleri ---------- */
if (typeof KATALOG !== "undefined") {
  fill("newRail", KATALOG.filter(u => u.yeni).slice(0, 10));
  fill("trendRail", [41, 39, 43, 44, 46, 40, 45, 42, 38, 23].map(urunBul).filter(Boolean));
  fill("similarRail", [2, 5, 8, 12, 9, 20].map(urunBul).filter(Boolean));
}

/* ============================================================
   MEGA MENÜ — data.js'teki AGAC'tan üretilir
   ============================================================ */
(function () {
  const nav = document.querySelector(".main-nav");
  if (!nav || typeof AGAC === "undefined") return;

  const CARET = '<svg class="nav-caret" viewBox="0 0 10 6" fill="none"><path d="M1 1l4 4 4-4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>';
  const ARROW = '<svg viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9h10M9 4l5 5-5 5"/></svg>';

  const parcalar = AGAC.map(k => {
    const anaHref = k.slug + ".html";
    if (!k.alt.length) {
      return `<li><a class="nav-link" href="${anaHref}">${k.ad}</a></li>`;
    }
    const kolonlar = k.alt.map(a => {
      const altHref = `${k.slug}-${a.slug}.html`;
      const cinsLinks = (a.cins || [])
        .map(c => `<a href="${k.slug}-${a.slug}-${c}.html">${CINS_AD[c]}</a>`).join("");
      return `
        <div class="mega-col">
          <a class="thumb-link" href="${altHref}"><img src="${a.img}" alt="${a.ad}" loading="lazy"></a>
          <h4><a href="${altHref}">${a.ad}</a></h4>
          ${cinsLinks ? `<div class="mega-sub">${cinsLinks}</div>` : ""}
        </div>`;
    }).join("");

    return `
      <li>
        <a class="nav-link" href="${anaHref}">${k.ad} ${CARET}</a>
        <div class="mega">
          <div class="mega-inner">
            <div class="mega-title">${k.ad}</div>
            <div class="mega-cols">${kolonlar}</div>
          </div>
          <div class="mega-foot">
            <span>Tüm ${k.ad.toLocaleLowerCase("tr")} ürünleri resmî lisanslıdır.</span>
            <a class="all" href="${anaHref}">Tümünü gör ${ARROW}</a>
          </div>
        </div>
      </li>`;
  }).join("");

  nav.innerHTML = parcalar +
    `<li class="nav-hot"><a class="nav-link" href="kategori-firsat.html">İndirim &amp; Fırsat</a></li>`;
})();

/* ============================================================
   KOMBİNİ SATIN AL — editoryal "shop the look"
   ============================================================ */
(function () {
  const stage = document.getElementById("lookStage");
  if (!stage || typeof KOMBINLER === "undefined") return;

  const img      = document.getElementById("lookImg");
  const hotsBox  = document.getElementById("lookHots");
  const itemsBox = document.getElementById("lookItems");
  const sumBox   = document.getElementById("lookSum");
  const dotsBox  = document.getElementById("lookDots");

  let aktif = 0;
  let secim = [];   // her ürün için { on, beden }

  const kademe = n => KOMBIN_KADEME[n] || 0;

  /* Fotoğraf object-fit:cover ile kırpıldığı için, noktaların yüzde konumu
     görünen kutuya değil GÖRSELE göre hesaplanmalı. Aksi hâlde nokta kayar. */
  function yerlestir() {
    const gw = img.offsetWidth, gh = img.offsetHeight;
    const iw = img.naturalWidth, ih = img.naturalHeight;
    if (!gw || !iw) return;
    const s = Math.max(gw / iw, gh / ih);
    const dx = (iw * s - gw) / 2;
    const dy = (ih * s - gh) / 2;
    KOMBINLER[aktif].urunler.forEach((o, i) => {
      const el = hotsBox.querySelector(`.look-hot[data-i="${i}"]`);
      if (!el) return;
      el.style.left = ((o.x / 100 * iw * s - dx) / gw * 100) + "%";
      el.style.top  = ((o.y / 100 * ih * s - dy) / gh * 100) + "%";
    });
  }
  img.addEventListener("load", yerlestir);
  window.addEventListener("resize", yerlestir);

  function kur(n) {
    aktif = (n + KOMBINLER.length) % KOMBINLER.length;
    const k = KOMBINLER[aktif];

    img.src = k.foto;
    img.alt = k.alt;
    document.getElementById("lookEtiket").textContent = k.etiket;
    document.getElementById("lookCount").textContent = `Kombin ${aktif + 1} / ${KOMBINLER.length}`;
    document.getElementById("lookAd").textContent = k.ad;
    document.getElementById("lookAciklama").textContent = k.aciklama;

    // Başlangıçta hepsi seçili, ilk beden varsayılan
    secim = k.urunler.map(o => {
      const u = urunBul(o.id);
      return { on: true, beden: u?.bedenler?.[0] || "Tek Beden" };
    });

    hotsBox.innerHTML = k.urunler.map((o, i) =>
      `<button class="look-hot" data-i="${i}"
               aria-label="${urunBul(o.id)?.ad || ""}"><span>${i + 1}</span></button>`).join("");
    if (img.complete && img.naturalWidth) yerlestir();

    itemsBox.innerHTML = k.urunler.map((o, i) => {
      const u = urunBul(o.id);
      if (!u) return "";
      const bedenler = u.bedenler || ["Tek Beden"];
      const tekBeden = bedenler.length === 1;
      return `
        <article class="look-item" data-i="${i}">
          <button class="li-check" data-act="tik" data-i="${i}" aria-label="Ürünü sete dahil et">
            <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M2 6.3l2.6 2.6L10 3.3" stroke-linecap="round" stroke-linejoin="round"/></svg>
          </button>
          <span class="li-no">${i + 1}</span>
          <a class="li-img" href="urun.html"><img src="${u.img}" alt="${u.ad}" loading="lazy"></a>
          <div class="li-body">
            <a class="li-name" href="urun.html">${u.ad}</a>
            <div class="li-price">${u.eski ? `<s>${TL(u.eski)}</s>` : ""}<b>${TL(u.fiyat)}</b></div>
            <div class="li-sizes${tekBeden ? " tek" : ""}">
              ${tekBeden
                ? `<span class="li-tek">Tek beden</span>`
                : bedenler.map((b, n) => {
                    const yok = (u.tukendi || []).includes(b);
                    return `<button class="li-size${n === 0 ? " on" : ""}${yok ? " yok" : ""}"
                              data-act="beden" data-i="${i}" data-b="${b}" ${yok ? "disabled" : ""}>${b}</button>`;
                  }).join("")}
            </div>
          </div>
        </article>`;
    }).join("");

    dotsBox.innerHTML = KOMBINLER.map((_, i) =>
      `<button class="look-dot${i === aktif ? " on" : ""}" data-d="${i}" aria-label="Kombin ${i + 1}"></button>`).join("");

    hesapla();
  }

  function hesapla() {
    const k = KOMBINLER[aktif];
    let brut = 0, adet = 0;
    k.urunler.forEach((o, i) => {
      const u = urunBul(o.id);
      if (u && secim[i].on) { brut += u.fiyat; adet++; }
    });
    const oran = kademe(adet);
    const indirim = Math.round(brut * oran);
    const net = brut - indirim;

    // Kartlar ve noktalar seçime göre soluklaşır
    itemsBox.querySelectorAll(".look-item").forEach((el, i) => el.classList.toggle("off", !secim[i].on));
    hotsBox.querySelectorAll(".look-hot").forEach((el, i) => el.classList.toggle("off", !secim[i].on));

    const kalan = 3 - adet;
    sumBox.innerHTML = `
      <div class="ls-row"><span>${adet} ürün seçili</span><span>${TL(brut)}</span></div>
      ${oran ? `<div class="ls-row disc"><span>Set indirimi · %${Math.round(oran * 100)}</span><span>−${TL(indirim)}</span></div>` : ""}
      <div class="ls-row kargo"><span>Kargo</span><span class="free">Ücretsiz</span></div>
      <div class="ls-row total"><span>Toplam</span><span>${TL(net)}</span></div>
      ${kalan > 0 && adet > 0
        ? `<div class="ls-nudge">${kalan} ürün daha ekle, indirim <b>%${Math.round(kademe(adet + kalan) * 100)}</b>'e çıksın</div>`
        : adet === 3 ? `<div class="ls-nudge won">Tam set — <b>${TL(indirim)}</b> kazandın</div>` : ""}`;

    document.getElementById("lookCta").disabled = adet === 0;
  }

  // Ürün kartı / beden / kutucuk etkileşimleri
  itemsBox.addEventListener("click", e => {
    const t = e.target.closest("[data-act]");
    if (!t) return;
    const i = +t.dataset.i;
    if (t.dataset.act === "tik") { secim[i].on = !secim[i].on; hesapla(); }
    if (t.dataset.act === "beden") {
      secim[i].beden = t.dataset.b;
      t.parentElement.querySelectorAll(".li-size").forEach(b => b.classList.remove("on"));
      t.classList.add("on");
    }
  });

  // Fotoğraftaki nokta ↔ ürün kartı vurgusu
  function vurgula(i, on) {
    hotsBox.querySelector(`.look-hot[data-i="${i}"]`)?.classList.toggle("hi", on);
    itemsBox.querySelector(`.look-item[data-i="${i}"]`)?.classList.toggle("hi", on);
  }
  hotsBox.addEventListener("mouseover", e => { const h = e.target.closest(".look-hot"); if (h) vurgula(h.dataset.i, true); });
  hotsBox.addEventListener("mouseout",  e => { const h = e.target.closest(".look-hot"); if (h) vurgula(h.dataset.i, false); });
  itemsBox.addEventListener("mouseover", e => { const it = e.target.closest(".look-item"); if (it) vurgula(it.dataset.i, true); });
  itemsBox.addEventListener("mouseout",  e => { const it = e.target.closest(".look-item"); if (it) vurgula(it.dataset.i, false); });
  hotsBox.addEventListener("click", e => {
    const h = e.target.closest(".look-hot");
    if (!h) return;
    const el = itemsBox.querySelector(`.look-item[data-i="${h.dataset.i}"]`);
    el?.scrollIntoView({ block: "nearest", behavior: "smooth" });
    el?.classList.add("flash");
    setTimeout(() => el?.classList.remove("flash"), 900);
  });

  document.getElementById("lookPrev").addEventListener("click", () => kur(aktif - 1));
  document.getElementById("lookNext").addEventListener("click", () => kur(aktif + 1));
  dotsBox.addEventListener("click", e => {
    const d = e.target.closest(".look-dot");
    if (d) kur(+d.dataset.d);
  });

  document.getElementById("lookCta").addEventListener("click", function () {
    const k = KOMBINLER[aktif];
    let n = 0;
    k.urunler.forEach((o, i) => {
      if (secim[i].on) { sepeteEkle(o.id, 1, secim[i].beden, false); n++; }
    });
    if (!n) return;
    flashBtn(this, `${n} ÜRÜN SEPETE EKLENDİ ✓`);
    sepetAc();
  });

  kur(0);
})();

/* ---------- Hero slider ---------- */
(function () {
  const root = document.getElementById("heroSlider");
  if (!root) return;
  const slides = [...root.querySelectorAll(".slide")];
  const dotsWrap = document.getElementById("sliderDots");
  let i = 0, timer;

  slides.forEach((_, n) => {
    const b = document.createElement("button");
    b.setAttribute("aria-label", `${n + 1}. görsel`);
    if (n === 0) b.classList.add("active");
    b.addEventListener("click", () => go(n));
    dotsWrap.appendChild(b);
  });
  const dots = [...dotsWrap.children];

  function go(n) {
    i = (n + slides.length) % slides.length;
    slides.forEach((s, k) => s.classList.toggle("active", k === i));
    dots.forEach((d, k) => d.classList.toggle("active", k === i));
    restart();
  }
  function restart() {
    clearInterval(timer);
    timer = setInterval(() => go(i + 1), 6000);
  }
  root.querySelector(".prev").addEventListener("click", () => go(i - 1));
  root.querySelector(".next").addEventListener("click", () => go(i + 1));
  document.addEventListener("keydown", e => {
    if (e.key === "ArrowLeft") go(i - 1);
    if (e.key === "ArrowRight") go(i + 1);
  });
  go(0);
})();

/* ---------- Header / yukarı çık ---------- */
const header = document.getElementById("siteHeader");
const toTop = document.getElementById("toTop");
function onScroll() {
  const y = window.scrollY;
  document.body.classList.toggle("scrolled", y > 40);
  if (header && !header.classList.contains("solid")) header.classList.toggle("scrolled", y > 40);
  if (toTop) toTop.classList.toggle("show", y > 600);
}
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();
toTop?.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

/* ---------- Rail okları ---------- */
document.querySelectorAll(".rail-arrow").forEach(btn => {
  btn.addEventListener("click", () => {
    const rail = document.getElementById(btn.dataset.rail);
    if (rail) rail.scrollBy({ left: btn.dataset.dir * (rail.clientWidth * 0.8), behavior: "smooth" });
  });
});

/* ---------- Reveal ---------- */
const io = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add("visible"); io.unobserve(e.target); } });
}, { threshold: 0.06 });
document.querySelectorAll(".reveal").forEach(el => io.observe(el));

/* ============================================================
   SEPET — durum, paket indirimi motoru ve yan çekmece
   ============================================================ */
const cartCount = document.getElementById("cartCount");
let SEPET = [];
try { SEPET = JSON.parse(sessionStorage.getItem("kb_sepet") || "[]"); } catch (e) { SEPET = []; }

function sepetKaydet() {
  try { sessionStorage.setItem("kb_sepet", JSON.stringify(SEPET)); } catch (e) {}
}
function sepetAdet() { return SEPET.reduce((t, s) => t + s.adet, 0); }

function sayacYenile(zipla) {
  if (!cartCount) return;
  cartCount.textContent = sepetAdet();
  if (!zipla) return;
  cartCount.style.transform = "scale(1.5)";
  setTimeout(() => (cartCount.style.transform = "scale(1)"), 250);
}

/* Sepete ürün ekle. id + beden aynıysa adet artar. */
function sepeteEkle(id, adet = 1, beden = null, ac = true) {
  const u = typeof urunBul === "function" ? urunBul(id) : null;
  if (!u) return;
  const b = beden || (u.bedenler ? u.bedenler[0] : "Tek Beden");
  const mevcut = SEPET.find(s => s.id === id && s.beden === b);
  if (mevcut) mevcut.adet += adet;
  else SEPET.push({ id, adet, beden: b });
  sepetKaydet();
  sayacYenile(true);
  cizSepet();
  if (ac) sepetAc();
}
function sepettenCikar(i) { SEPET.splice(i, 1); sepetKaydet(); sayacYenile(); cizSepet(); }
function adetDegistir(i, delta) {
  SEPET[i].adet += delta;
  if (SEPET[i].adet < 1) return sepettenCikar(i);
  sepetKaydet(); sayacYenile(); cizSepet();
}
/* Geriye dönük uyum: eski çağrılar hâlâ çalışsın */
function bumpCart(n = 1) { sayacYenile(true); }

/* ---------- Paket indirimi motoru ----------
   Her kural için, henüz başka pakette kullanılmamış satırlardan
   koşul başına birer ürün seçilir. Tüm koşullar dolarsa indirim uygulanır. */
function paketHesapla() {
  if (typeof BUNDLE_KURAL === "undefined") return { kazanilan: [], eksik: [], indirim: 0 };
  const satirlar = SEPET.map((s, i) => ({ ...s, i, u: urunBul(s.id) })).filter(x => x.u);
  const kullanildi = new Set();
  const kazanilan = [], eksik = [];

  BUNDLE_KURAL.forEach(k => {
    const secim = [];
    k.kosul.forEach(c => {
      const aday = satirlar
        .filter(x => !kullanildi.has(x.i) && !secim.includes(x) && c.esles(x.u))
        .sort((a, b) => a.u.fiyat - b.u.fiyat)[0];
      if (aday) secim.push(aday);
      else secim.push(null);
    });

    const tamam = secim.every(Boolean);
    if (tamam) {
      secim.forEach(x => kullanildi.add(x.i));
      const tutar = secim.reduce((t, x) => t + x.u.fiyat, 0);
      kazanilan.push({
        id: k.id, ad: k.ad, oran: k.oran,
        tutar: Math.round(tutar * k.oran),
        urunler: secim.map(x => x.u.ad),
      });
    } else if (secim.some(Boolean)) {
      // Yarısı sepette — tamamlaması için öneri göster
      const acik = k.kosul.filter((c, n) => !secim[n]);
      eksik.push({
        id: k.id, ad: k.ad, oran: k.oran, aciklama: k.aciklama,
        kalan: acik.map(c => ({ ad: c.ad, oner: c.oner })),
      });
    }
  });

  return { kazanilan, eksik, indirim: kazanilan.reduce((t, x) => t + x.tutar, 0) };
}

/* ---------- Çekmece kurulumu ---------- */
function sepetKur() {
  if (document.getElementById("cartDrawer")) return;
  const back = document.createElement("div");
  back.className = "cart-back";
  back.id = "cartBack";
  const dr = document.createElement("aside");
  dr.className = "cart-drawer";
  dr.id = "cartDrawer";
  dr.setAttribute("aria-label", "Sepetim");
  dr.innerHTML = `
    <header class="cd-head">
      <h3>Sepetim <span id="cdAdet"></span></h3>
      <button class="cd-close" id="cdClose" aria-label="Sepeti kapat">
        <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M5 5l10 10M15 5L5 15"/></svg>
      </button>
    </header>
    <div class="cd-body" id="cdBody"></div>
    <footer class="cd-foot" id="cdFoot"></footer>`;
  document.body.appendChild(back);
  document.body.appendChild(dr);
  back.addEventListener("click", sepetKapat);
  document.getElementById("cdClose").addEventListener("click", sepetKapat);
  document.addEventListener("keydown", e => { if (e.key === "Escape") sepetKapat(); });

  dr.addEventListener("click", e => {
    const t = e.target.closest("[data-cd]");
    if (!t) return;
    const i = +t.dataset.i;
    if (t.dataset.cd === "arti") adetDegistir(i, 1);
    if (t.dataset.cd === "eksi") adetDegistir(i, -1);
    if (t.dataset.cd === "sil") sepettenCikar(i);
    if (t.dataset.cd === "ekle") sepeteEkle(+t.dataset.id, 1, null, false);
  });
}

function sepetAc() {
  sepetKur();
  cizSepet();
  document.getElementById("cartDrawer").classList.add("open");
  document.getElementById("cartBack").classList.add("open");
  document.body.style.overflow = "hidden";
}
function sepetKapat() {
  document.getElementById("cartDrawer")?.classList.remove("open");
  document.getElementById("cartBack")?.classList.remove("open");
  if (!document.querySelector(".modal-back.open")) document.body.style.overflow = "";
}

function cizSepet() {
  const body = document.getElementById("cdBody");
  if (!body) return;
  const foot = document.getElementById("cdFoot");
  const adetEl = document.getElementById("cdAdet");
  const n = sepetAdet();
  if (adetEl) adetEl.textContent = n ? `(${n})` : "";

  if (!SEPET.length) {
    body.innerHTML = `
      <div class="cd-empty">
        <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
          <path d="M13 16h22l-2.5 19h-17L13 16z"/><path d="M19 16v-3a5 5 0 0 1 10 0v3"/>
        </svg>
        <p>Sepetin şu an boş.</p>
        <span>Formalar, tişörtler ve aksesuarlar seni bekliyor.</span>
        <a class="btn btn-red" href="formalar.html">Alışverişe Başla</a>
      </div>`;
    foot.innerHTML = "";
    return;
  }

  const hesap = paketHesapla();
  const araToplam = SEPET.reduce((t, s) => t + (urunBul(s.id)?.fiyat || 0) * s.adet, 0);
  const toplam = araToplam - hesap.indirim;

  const satirlar = SEPET.map((s, i) => {
    const u = urunBul(s.id);
    if (!u) return "";
    const paket = hesap.kazanilan.find(k => k.urunler.includes(u.ad));
    return `
      <article class="cd-line">
        <a class="cd-img" href="urun.html"><img src="${u.img}" alt="${u.ad}" loading="lazy"></a>
        <div class="cd-info">
          <a class="cd-name" href="urun.html">${u.ad}</a>
          <div class="cd-meta">Beden: ${s.beden}</div>
          ${paket ? `<span class="cd-tag">${paket.ad} · %${Math.round(paket.oran * 100)}</span>` : ""}
          <div class="cd-row">
            <div class="qty-mini">
              <button data-cd="eksi" data-i="${i}" aria-label="Azalt">−</button>
              <span>${s.adet}</span>
              <button data-cd="arti" data-i="${i}" aria-label="Artır">+</button>
            </div>
            <div class="cd-price">
              ${u.eski ? `<s>${TL(u.eski * s.adet)}</s>` : ""}
              <b>${TL(u.fiyat * s.adet)}</b>
            </div>
          </div>
        </div>
        <button class="cd-del" data-cd="sil" data-i="${i}" aria-label="Ürünü kaldır">
          <svg viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M4 5h10M7.5 5V3.6h3V5M6 5l.7 9.4h4.6L12 5"/></svg>
        </button>
      </article>`;
  }).join("");

  // En yakın 2 paketi göster — hepsini listelemek dikkati dağıtıyor
  const oneriler = hesap.eksik
    .slice()
    .sort((a, b) => a.kalan.length - b.kalan.length)
    .slice(0, 2)
    .map(e => {
    const kartlar = e.kalan.map(c => {
      const u = urunBul(c.oner);
      if (!u) return "";
      return `
        <div class="bs-item">
          <img src="${u.img}" alt="${u.ad}" loading="lazy">
          <div>
            <span class="bs-kat">${c.ad}</span>
            <b>${u.ad}</b>
            <span class="bs-fiyat">${TL(u.fiyat)}</span>
          </div>
          <button class="bs-add" data-cd="ekle" data-id="${u.id}">Ekle</button>
        </div>`;
    }).join("");
    return `
      <div class="bs-card">
        <div class="bs-head">
          <span class="bs-badge">%${Math.round(e.oran * 100)} indirim</span>
          <b>${e.ad}</b>
        </div>
        <p>${e.aciklama}</p>
        ${kartlar}
      </div>`;
  }).join("");

  body.innerHTML = `
    <div class="cd-lines">${satirlar}</div>
    ${hesap.kazanilan.length ? `
      <div class="bs-won">
        ${hesap.kazanilan.map(k => `
          <div class="bs-won-row">
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 8.4l3.2 3.2L13 4.8"/></svg>
            <span><b>${k.ad}</b> kazandın — %${Math.round(k.oran * 100)} indirim uygulandı</span>
            <em>−${TL(k.tutar)}</em>
          </div>`).join("")}
      </div>` : ""}
    ${oneriler ? `<div class="bs-wrap"><h4>Birlikte al, kazan</h4>${oneriler}</div>` : ""}`;

  foot.innerHTML = `
    <div class="cd-sum">
      <div class="row"><span>Ara toplam</span><span>${TL(araToplam)}</span></div>
      ${hesap.kazanilan.map(k => `<div class="row disc"><span>${k.ad} indirimi</span><span>−${TL(k.tutar)}</span></div>`).join("")}
      <div class="row"><span>Kargo</span><span class="free">Ücretsiz</span></div>
      <div class="row total"><span>Toplam</span><span>${TL(toplam)}</span></div>
    </div>
    ${hesap.indirim ? `<div class="cd-saved">Bu sepette <b>${TL(hesap.indirim)}</b> tasarruf ediyorsun.</div>` : ""}
    <button class="btn btn-red cd-cta" id="cdCta">Sepeti Onayla</button>
    <button class="cd-cont" id="cdCont">Alışverişe devam et</button>`;

  document.getElementById("cdCta")?.addEventListener("click", function () {
    flashBtn(this, "DEMO — ÖDEME ADIMI YOK");
  });
  document.getElementById("cdCont")?.addEventListener("click", sepetKapat);
}

document.getElementById("cartBtn")?.addEventListener("click", sepetAc);
sayacYenile(false);
function flashBtn(btn, text = "SEPETE EKLENDİ ✓") {
  const old = btn.textContent;
  btn.textContent = text;
  btn.disabled = true;
  setTimeout(() => { btn.textContent = old; btn.disabled = false; }, 1700);
}

/* ============================================================
   MODAL altyapısı
   ============================================================ */
function openModal(id) { document.getElementById(id)?.classList.add("open"); document.body.style.overflow = "hidden"; }
function closeModal(el) { el.classList.remove("open"); document.body.style.overflow = ""; }
document.querySelectorAll(".modal-back").forEach(back => {
  back.addEventListener("click", e => { if (e.target === back) closeModal(back); });
  back.querySelectorAll("[data-close]").forEach(b => b.addEventListener("click", () => closeModal(back)));
});
document.addEventListener("keydown", e => {
  if (e.key === "Escape") document.querySelectorAll(".modal-back.open").forEach(closeModal);
});

/* ---------- Beden tablosu içeriği ---------- */
const SIZE_MODAL_HTML = `
  <div class="tabs" id="sizeTabs">
    <button class="active" data-t="adult">Yetişkin</button>
    <button data-t="kid">Çocuk</button>
  </div>

  <div class="tab-panel active" data-p="adult">
    <table class="size-table">
      <thead><tr><th>Beden</th><th>Göğüs (cm)</th><th>Bel (cm)</th><th>Boy (cm)</th><th>Kol (cm)</th></tr></thead>
      <tbody>
        <tr><td>S</td><td>88-96</td><td>76-82</td><td>168-176</td><td>60-61</td></tr>
        <tr><td>M</td><td>96-104</td><td>82-88</td><td>176-183</td><td>62-63</td></tr>
        <tr><td>L</td><td>104-112</td><td>88-96</td><td>183-190</td><td>64-65</td></tr>
        <tr><td>XL</td><td>112-124</td><td>96-105</td><td>188-196</td><td>66-67</td></tr>
        <tr><td>2XL</td><td>124-132</td><td>105-115</td><td>194-200</td><td>68-69</td></tr>
      </tbody>
    </table>
  </div>

  <div class="tab-panel" data-p="kid">
    <table class="size-table">
      <thead><tr><th>Beden</th><th>Yaş</th><th>Boy (cm)</th><th>Göğüs (cm)</th></tr></thead>
      <tbody>
        <tr><td>4-5</td><td>4-5 yaş</td><td>104-110</td><td>56-58</td></tr>
        <tr><td>6-7</td><td>6-7 yaş</td><td>116-122</td><td>60-62</td></tr>
        <tr><td>8-9</td><td>8-9 yaş</td><td>128-134</td><td>64-67</td></tr>
        <tr><td>10-11</td><td>10-11 yaş</td><td>140-146</td><td>70-73</td></tr>
        <tr><td>12-13</td><td>12-13 yaş</td><td>152-158</td><td>76-80</td></tr>
      </tbody>
    </table>
  </div>

  <div class="measure">
    <svg viewBox="0 0 190 230" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M56 22 L78 10 Q95 22 112 10 L134 22 L170 44 L154 80 L134 68 L134 208 Q95 220 56 208 L56 68 L36 80 L20 44 Z"
        fill="#f2f2f2" stroke="#d10514" stroke-width="2.5" stroke-linejoin="round"/>
      <line x1="20" y1="96" x2="170" y2="96" stroke="#d10514" stroke-width="2" stroke-dasharray="5 5"/>
      <text x="95" y="90" text-anchor="middle" font-size="12" font-weight="700" fill="#d10514">1 · Göğüs</text>
      <line x1="56" y1="140" x2="134" y2="140" stroke="#0c0c0f" stroke-width="2" stroke-dasharray="5 5"/>
      <text x="95" y="134" text-anchor="middle" font-size="12" font-weight="700" fill="#0c0c0f">2 · Bel</text>
      <line x1="178" y1="22" x2="178" y2="212" stroke="#0c0c0f" stroke-width="2"/>
      <text x="184" y="120" font-size="12" font-weight="700" fill="#0c0c0f" transform="rotate(90 184 120)">3 · Boy</text>
      <line x1="134" y1="30" x2="164" y2="52" stroke="#0c0c0f" stroke-width="2" stroke-dasharray="4 4"/>
      <text x="150" y="26" font-size="11" font-weight="700" fill="#0c0c0f">4 · Kol</text>
    </svg>
    <div>
      <h4 style="font-size:15px;font-weight:700;margin-bottom:12px">Nasıl ölçülür?</h4>
      <ol>
        <li><b>Göğüs:</b> Kolların altından, göğsün en geniş yerinden mezurayı vücuda paralel geçirin.</li>
        <li><b>Bel:</b> Belin en ince bölgesinden, mezurayı sıkmadan ölçün.</li>
        <li><b>Boy:</b> Omuz dikişinin başladığı noktadan ürünün alt ucuna kadar ölçün.</li>
        <li><b>Kol:</b> Boyun ortasından omuz üzerinden bilek kemiğine kadar ölçün.</li>
      </ol>
      <p style="font-size:13px;color:#6e6e72;margin-top:10px">
        İki beden arasında kaldıysanız büyük bedeni tercih etmenizi öneririz. Maç formaları vücuda oturan kesimdir.
      </p>
    </div>
  </div>

  <div class="calc">
    <h4>Bedenim hangisi?</h4>
    <div class="calc-row">
      <input type="number" id="calcH" placeholder="Boy (cm)" min="120" max="220">
      <input type="number" id="calcW" placeholder="Kilo (kg)" min="30" max="180">
      <button id="calcBtn">Öner</button>
    </div>
    <div class="calc-out" id="calcOut"></div>
  </div>
`;

(function initSizeModal() {
  const body = document.getElementById("sizeModalBody");
  if (!body) return;
  body.innerHTML = SIZE_MODAL_HTML;

  body.querySelectorAll("#sizeTabs button").forEach(b => {
    b.addEventListener("click", () => {
      body.querySelectorAll("#sizeTabs button").forEach(x => x.classList.remove("active"));
      b.classList.add("active");
      body.querySelectorAll(".tab-panel").forEach(p => p.classList.toggle("active", p.dataset.p === b.dataset.t));
    });
  });

  body.querySelector("#calcBtn")?.addEventListener("click", () => {
    const h = +body.querySelector("#calcH").value;
    const w = +body.querySelector("#calcW").value;
    const out = body.querySelector("#calcOut");
    if (!h || !w) { out.textContent = "Lütfen boy ve kilo bilgini gir."; return; }
    const bmi = w / ((h / 100) ** 2);
    let s = "M";
    if (h < 170 && bmi < 23) s = "S";
    else if (bmi < 24 && h < 182) s = "M";
    else if (bmi < 27 || h < 188) s = "L";
    else if (bmi < 31) s = "XL";
    else s = "2XL";
    out.textContent = `Önerilen beden: ${s} — vücuda oturan kesim için bir beden büyüğünü de değerlendirebilirsin.`;
  });
})();

/* beden tablosu açan tüm bağlantılar */
document.querySelectorAll("[data-size-guide], #miySizeGuide, #bedenTabloLink").forEach(el => {
  el.addEventListener("click", e => { e.preventDefault(); openModal("sizeModal"); });
});

/* ---------- Stok bildirimi ---------- */
function openNotify(urun, beden) {
  const p = document.getElementById("notifyProduct");
  const s = document.getElementById("notifySize");
  if (p) p.textContent = urun;
  if (s) s.textContent = beden;
  document.getElementById("notifyOk")?.classList.remove("show");
  const f = document.getElementById("notifyForm");
  if (f) f.style.display = "";
  openModal("notifyModal");
}
document.getElementById("notifyForm")?.addEventListener("submit", function (e) {
  e.preventDefault();
  const mail = document.getElementById("notifyMail");
  if (!mail.value.includes("@")) { mail.focus(); return; }
  this.style.display = "none";
  document.getElementById("notifyOk").classList.add("show");
});

/* ============================================================
   MAKE IT YOURS — ana sayfa konfigüratörü
   ============================================================ */
(function () {
  const wrap = document.getElementById("kisisellestir");
  if (!wrap) return;

  const KITS = {
    ic:  { ad: "Türkiye Millî Takım İç Saha Maç Forması", fiyat: 8799,
           imgs: ["assets/products/forma-icsaha-mac.png", "assets/products/forma-icsaha-taraftar.png", "assets/products/polo-kirmizi.png"] },
    dep: { ad: "Türkiye Millî Takım 2026 Deplasman Forması", fiyat: 4099,
           imgs: ["assets/products/forma-deplasman.png", "assets/products/polo-beyaz.png", "assets/products/cubuklu-forma.png"] },
  };

  let kit = "ic", ekstra = 0, mode = "none";
  const img = document.getElementById("miyImg");
  const nameEl = document.getElementById("miyName");
  const priceEl = document.getElementById("miyPrice");
  const addEl = document.getElementById("miyAdd");
  const fields = document.getElementById("miyFields");
  const overlay = document.getElementById("miyOverlay");
  const ovName = document.getElementById("miyOvName");
  const ovNo = document.getElementById("miyOvNo");
  const inName = document.getElementById("miyInName");
  const inNo = document.getElementById("miyInNo");

  function refresh() {
    const k = KITS[kit];
    nameEl.textContent = k.ad;
    priceEl.textContent = TL(k.fiyat + ekstra);
    addEl.textContent = ekstra ? `(+${TL(ekstra)} kişiselleştirme)` : "";
    const on = mode !== "none" && (inName.value.trim() || inNo.value.trim());
    overlay.classList.toggle("show", !!on);
    ovName.textContent = inName.value.trim();
    ovNo.textContent = inNo.value.trim();
  }

  /* kit değiştir */
  document.querySelectorAll("#miyToggle button").forEach(b => {
    b.addEventListener("click", () => {
      document.querySelectorAll("#miyToggle button").forEach(x => x.classList.remove("active"));
      b.classList.add("active");
      kit = b.dataset.kit;
      const k = KITS[kit];
      img.src = k.imgs[0];
      document.querySelectorAll("#miyThumbs button").forEach((t, i) => {
        t.dataset.src = k.imgs[i];
        t.querySelector("img").src = k.imgs[i];
        t.classList.toggle("active", i === 0);
      });
      refresh();
    });
  });

  /* küçük görseller */
  document.querySelectorAll("#miyThumbs button").forEach(t => {
    t.addEventListener("click", () => {
      document.querySelectorAll("#miyThumbs button").forEach(x => x.classList.remove("active"));
      t.classList.add("active");
      img.src = t.dataset.src;
    });
  });

  /* beden */
  document.querySelectorAll("#miySizes .opt-pill").forEach(p => {
    p.addEventListener("click", () => {
      if (p.dataset.sold) { openNotify(KITS[kit].ad, p.textContent.trim()); return; }
      document.querySelectorAll("#miySizes .opt-pill").forEach(x => x.classList.remove("active"));
      p.classList.add("active");
    });
  });

  /* arma + isim seçenekleri */
  function pillGroup(sel, onPick) {
    document.querySelectorAll(sel + " .opt-pill").forEach(p => {
      p.addEventListener("click", () => {
        document.querySelectorAll(sel + " .opt-pill").forEach(x => x.classList.remove("active"));
        p.classList.add("active");
        onPick(p);
      });
    });
  }
  let badgeP = 0, nameP = 0;
  pillGroup("#miyBadge", p => { badgeP = +p.dataset.price; ekstra = badgeP + nameP; refresh(); });
  pillGroup("#miyName2", p => {
    nameP = +p.dataset.price;
    mode = p.dataset.mode;
    ekstra = badgeP + nameP;
    fields.classList.toggle("open", mode !== "none");
    if (mode === "player") { inName.value = "ÇALHANOĞLU"; inNo.value = "10"; }
    if (mode === "none") { inName.value = ""; inNo.value = ""; }
    refresh();
  });
  [inName, inNo].forEach(el => el.addEventListener("input", refresh));

  document.getElementById("miyCta").addEventListener("click", function () {
    const bd = document.querySelector("#miySizes .opt-pill.active")?.textContent.trim();
    sepeteEkle(1, 1, bd);
    flashBtn(this);
  });

  refresh();
})();

/* ============================================================
   ÜRÜN DETAY SAYFASI
   ============================================================ */
document.querySelectorAll(".gallery-thumbs button").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".gallery-thumbs button").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    const main = document.getElementById("galleryMain");
    if (main) main.src = btn.dataset.src;
  });
});

document.querySelectorAll(".size-chip").forEach(chip => {
  chip.addEventListener("click", () => {
    if (chip.classList.contains("disabled")) {
      openNotify(document.querySelector(".pdp h1")?.textContent.trim() || "Ürün", chip.textContent.trim());
      return;
    }
    document.querySelectorAll(".size-chip").forEach(c => c.classList.remove("active"));
    chip.classList.add("active");
  });
});

const qtyEl = document.getElementById("qtyVal");
document.querySelectorAll("[data-qty]").forEach(b => {
  b.addEventListener("click", () => {
    let q = parseInt(qtyEl.textContent, 10) + parseInt(b.dataset.qty, 10);
    qtyEl.textContent = Math.max(1, q);
  });
});

/* ürün sayfası kişiselleştirme */
const persoToggle = document.getElementById("persoToggle");
const persoFields = document.getElementById("persoFields");
const ovName2 = document.getElementById("ovName");
const ovNo2 = document.getElementById("ovNo");
const overlay2 = document.getElementById("jerseyOverlay");
function updateOverlay() {
  if (!overlay2) return;
  const name = (document.getElementById("persoName")?.value || "").trim();
  const no = (document.getElementById("persoNo")?.value || "").trim();
  const on = persoToggle?.checked && (name || no);
  overlay2.classList.toggle("show", !!on);
  if (ovName2) ovName2.textContent = name;
  if (ovNo2) ovNo2.textContent = no;
}
if (persoToggle) {
  persoToggle.addEventListener("change", () => {
    persoFields.classList.toggle("open", persoToggle.checked);
    const priceNote = document.getElementById("persoPrice");
    if (priceNote) priceNote.style.opacity = persoToggle.checked ? 1 : 0.55;
    updateOverlay();
  });
  ["persoName", "persoNo"].forEach(id => document.getElementById(id)?.addEventListener("input", updateOverlay));
}

document.getElementById("addCart")?.addEventListener("click", function () {
  const bd = document.querySelector(".size-row .size-chip.active")?.textContent.trim();
  sepeteEkle(1, parseInt(qtyEl?.textContent || "1", 10), bd);
  flashBtn(this);
});
document.getElementById("favBtn")?.addEventListener("click", function () { this.classList.toggle("active"); });

document.querySelectorAll(".acc-head").forEach(head => {
  head.addEventListener("click", () => {
    const acc = head.parentElement;
    const body = acc.querySelector(".acc-body");
    const isOpen = acc.classList.toggle("open");
    body.style.maxHeight = isOpen ? body.scrollHeight + "px" : "0";
  });
});

/* ---------- Birlikte tamamla (ürün sayfası bundle) ---------- */
(function () {
  const box = document.getElementById("btBox");
  if (!box) return;
  const valEl = document.getElementById("btVal");
  const wasEl = document.getElementById("btWas");
  const saveEl = document.getElementById("btSave");

  function recalc() {
    let toplam = 0, secili = 0;
    box.querySelectorAll(".bt-item").forEach(it => {
      if (it.classList.contains("base") || it.classList.contains("on")) {
        toplam += +it.dataset.price;
        secili++;
      }
    });
    const indirim = secili >= 3 ? 0.12 : secili === 2 ? 0.07 : 0;
    const net = Math.round(toplam * (1 - indirim));
    valEl.textContent = TL(net);
    wasEl.textContent = indirim ? TL(toplam) : "";
    saveEl.textContent = indirim ? `%${Math.round(indirim * 100)} paket indirimi` : "2 ürün seç, %7 indirim kazan";
  }
  box.querySelectorAll(".bt-item:not(.base)").forEach(it => {
    it.addEventListener("click", () => { it.classList.toggle("on"); recalc(); });
  });
  document.getElementById("btAdd")?.addEventListener("click", function () {
    const secilenler = [...box.querySelectorAll(".bt-item.base, .bt-item.on")];
    secilenler.forEach(it => sepeteEkle(+it.dataset.id, 1, null, false));
    flashBtn(this, `${secilenler.length} ÜRÜN SEPETE EKLENDİ ✓`);
    sepetAc();
  });
  recalc();
})();

/* ============================================================
   KATEGORİ SAYFASI
   ============================================================ */
(function () {
  const grid = document.getElementById("catGrid");
  if (!grid || typeof KATALOG === "undefined") return;

  const havuz = urunSuz({
    kat: grid.dataset.kat || null,
    tip: grid.dataset.tip || null,
    cins: grid.dataset.cins || null,
    indirim: grid.dataset.indirim === "1",
  });
  const secili = { beden: new Set(), cins: new Set(), renk: new Set(), fiyat: new Set() };
  const countEl = document.getElementById("catCount");
  const sortEl = document.getElementById("catSort");

  const FIYAT_ARALIK = {
    a: [0, 1000], b: [1000, 2500], c: [2500, 5000], d: [5000, 99999],
  };

  function uygun(u) {
    const bed = u.bedenler || [];
    if (secili.beden.size && ![...secili.beden].some(b => bed.includes(b) || b === "Tek Beden")) return false;
    if (secili.cins.size && u.cins !== "unisex" && !secili.cins.has(u.cins)) return false;
    if (secili.renk.size && !secili.renk.has(u.renk)) return false;
    if (secili.fiyat.size) {
      const ok = [...secili.fiyat].some(k => {
        const [lo, hi] = FIYAT_ARALIK[k];
        return u.fiyat >= lo && u.fiyat < hi;
      });
      if (!ok) return false;
    }
    return true;
  }

  function siralaDizi(arr) {
    const v = sortEl?.value || "onerilen";
    const c = [...arr];
    if (v === "artan") c.sort((a, b) => a.fiyat - b.fiyat);
    if (v === "azalan") c.sort((a, b) => b.fiyat - a.fiyat);
    if (v === "yorum") c.sort((a, b) => (b.yorum || 0) - (a.yorum || 0));
    if (v === "puan") c.sort((a, b) => (b.puan || 0) - (a.puan || 0));
    if (v === "indirim") c.sort((a, b) => indirimYuzde(b) - indirimYuzde(a));
    if (v === "yeni") c.sort((a, b) => (b.yeni ? 1 : 0) - (a.yeni ? 1 : 0));
    return c;
  }

  function render() {
    const liste = siralaDizi(havuz.filter(uygun));
    grid.innerHTML = "";
    if (!liste.length) {
      grid.innerHTML = '<div class="cat-empty">Seçtiğin filtrelere uygun ürün bulunamadı. Filtreleri temizleyip tekrar deneyebilirsin.</div>';
    } else {
      liste.forEach(u => grid.appendChild(productCard(u)));
    }
    if (countEl) countEl.innerHTML = `Toplam <b>${liste.length}</b> ürün listeleniyor`;
  }

  document.querySelectorAll("[data-f]").forEach(el => {
    const tur = el.dataset.f, deger = el.dataset.v;
    if (el.classList.contains("f-size")) {
      el.addEventListener("click", () => {
        el.classList.toggle("on");
        el.classList.contains("on") ? secili[tur].add(deger) : secili[tur].delete(deger);
        render();
      });
    } else {
      el.querySelector("input")?.addEventListener("change", e => {
        e.target.checked ? secili[tur].add(deger) : secili[tur].delete(deger);
        render();
      });
    }
  });

  sortEl?.addEventListener("change", render);
  document.getElementById("catClear")?.addEventListener("click", () => {
    Object.values(secili).forEach(s => s.clear());
    document.querySelectorAll(".f-size.on").forEach(x => x.classList.remove("on"));
    document.querySelectorAll(".f-opt input:checked").forEach(x => (x.checked = false));
    render();
  });

  render();
})();

/* ---------- Fırsat sayfası paket kartları ---------- */
(function () {
  const wrap = document.getElementById("paketGrid");
  if (!wrap || typeof PAKETLER === "undefined") return;
  PAKETLER.forEach(p => {
    const items = p.urunler.map(urunBul).filter(Boolean);
    const el = document.createElement("article");
    el.className = "bundle-card";
    el.innerHTML = `
      <span class="bundle-badge ${p.rozet.includes("AL") ? "hot" : ""}">${p.rozet}</span>
      <div class="bundle-media">
        ${items.map((u, i) => `${i ? '<span class="plus-i">+</span>' : ""}<span class="it"><img src="${u.img}" alt="${u.ad}" loading="lazy"></span>`).join("")}
      </div>
      <div class="bundle-body">
        <h3>${p.ad}</h3>
        <p>${p.aciklama}</p>
        <ul style="list-style:none;padding:0;margin:0 0 16px;font-size:13px;color:#6e6e72">
          ${items.map(u => `<li style="padding:3px 0">· ${u.ad}</li>`).join("")}
        </ul>
        <div class="bundle-price">
          <span class="now">${TL(p.fiyat)}</span>
          <span class="was">${TL(p.eski)}</span>
          <span class="save">${TL(p.eski - p.fiyat)} kazanç</span>
        </div>
        <button class="btn btn-red btn-sm paket-ekle">Seti Sepete Ekle</button>
      </div>`;
    wrap.appendChild(el);
  });
  wrap.querySelectorAll(".paket-ekle").forEach((b, n) => {
    b.addEventListener("click", function () {
      PAKETLER[n].urunler.forEach(id => sepeteEkle(id, 1, null, false));
      flashBtn(this, "SET SEPETE EKLENDİ ✓");
      sepetAc();
    });
  });
})();

/* ============================================================
   SSS — arama + akordeon + sekmeler
   ============================================================ */
(function () {
  const list = document.getElementById("faqList");
  if (!list) return;
  const items = [...list.querySelectorAll(".faq-item")];
  const search = document.getElementById("faqSearch");
  const none = document.getElementById("faqNone");
  let aktifKat = "hepsi";

  items.forEach(it => {
    const q = it.querySelector(".faq-q");
    const a = it.querySelector(".faq-a");
    q.addEventListener("click", () => {
      const open = it.classList.toggle("open");
      a.style.maxHeight = open ? a.scrollHeight + "px" : "0";
    });
  });

  function filtrele() {
    const s = (search?.value || "").toLocaleLowerCase("tr").trim();
    let gorunen = 0;
    items.forEach(it => {
      const metin = it.textContent.toLocaleLowerCase("tr");
      const katOk = aktifKat === "hepsi" || it.dataset.kat === aktifKat;
      const ara = !s || metin.includes(s);
      const goster = katOk && ara;
      it.classList.toggle("hide", !goster);
      if (goster) gorunen++;
    });
    none?.classList.toggle("show", gorunen === 0);
  }
  search?.addEventListener("input", filtrele);

  document.querySelectorAll(".faq-tab").forEach(t => {
    t.addEventListener("click", () => {
      document.querySelectorAll(".faq-tab").forEach(x => x.classList.remove("active"));
      t.classList.add("active");
      aktifKat = t.dataset.kat;
      filtrele();
    });
  });
})();

/* ============================================================
   SİPARİŞ TAKİP — demo sorgulama
   ============================================================ */
document.getElementById("trackForm")?.addEventListener("submit", function (e) {
  e.preventDefault();
  const no = document.getElementById("trackNo").value.trim();
  const mail = document.getElementById("trackMail").value.trim();
  if (!no || !mail.includes("@")) return;
  const res = document.getElementById("trackResult");
  document.getElementById("trackNoOut").textContent = "#" + no;
  res.classList.add("show");
  res.scrollIntoView({ behavior: "smooth", block: "start" });
});

/* ---------- Korsan ihbar formu ---------- */
document.getElementById("reportForm")?.addEventListener("submit", function (e) {
  e.preventDefault();
  this.style.display = "none";
  document.getElementById("reportOk").classList.add("show");
});
