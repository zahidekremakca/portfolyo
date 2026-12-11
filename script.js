(() => {
  const works = [
    {
      id: "karakoy-galata",
      index: "00",
      categoryLabel: "SOKAK &middot; İSTANBUL",
      title: "Karaköy’den Galata",
      image: "assets/photos/karakoy-galata.jpg",
      alt: "Karaköy iskelesi önünden Galata Kulesi ve pastel tonlu binalara bakan sokak karesi",
      description:
        "Karaköy vapur iskelesi çevresindeki akşamüstü hareketliliği içinde, katmanlı şehir cephelerinin arasından yükselen Galata Kulesi.",
      specs: [
        ["Kamera", "Fujifilm X-T4"],
        ["Objektif", "TTArtisan 25mm f/2"],
        ["Kategori", "Sokak"],
        ["Konum", "Karaköy, İstanbul"]
      ]
    },
    {
      id: "duvar-ve-guvercinler",
      index: "01",
      categoryLabel: "SOKAK &middot; SİYAH BEYAZ",
      title: "Duvar Boyunca",
      image: "assets/photos/duvar-ve-guvercinler.jpg",
      alt: "Tarihi taş duvar boyunca sıralanmış güvercinlerin önünde yürüyen tek figür, siyah beyaz",
      description:
        "Taş duvar boyunca sıralanan güvercinler ve kendi ritminde yürüyen tek bir figür. Şehrin kalabalığı içinde yakalanan dingin bir aralık.",
      specs: [
        ["Kamera", "Fujifilm X-T4"],
        ["Objektif", "TTArtisan 25mm f/2"],
        ["Kategori", "Sokak / Siyah Beyaz"],
        ["Konum", "Tarihi Yarımada, İstanbul"]
      ]
    },
    {
      id: "tas-aralik",
      index: "02",
      categoryLabel: "MİMARİ &middot; SİYAH BEYAZ",
      title: "Taş Aralık",
      image: "assets/photos/tas-aralik.jpg",
      alt: "İki yüksek taş duvar arasındaki dar Arnavut kaldırımlı geçidin sonunda ışık içinde siluet",
      description:
        "İki yüksek taş duvarın daralttığı Arnavut kaldırımlı geçidin sonunda, gün ışığına açılan eşikte beliren yalnız siluet.",
      specs: [
        ["Kamera", "Fujifilm X-T4"],
        ["Objektif", "TTArtisan 25mm f/2"],
        ["Kategori", "Mimari / Siyah Beyaz"],
        ["Konum", "İstanbul"]
      ]
    },
    {
      id: "halic-balikcisi",
      index: "03",
      categoryLabel: "BELGESEL &middot; SİYAH BEYAZ",
      title: "Haliç Kıyısında",
      image: "assets/photos/halic-balikcisi.jpg",
      alt: "Haliç kıyısında oltasıyla duran balıkçı silueti ve arka planda şehir hatları vapuru",
      description:
        "Vapur iskelesi açıklarında, oltası ve gölgesiyle kentin suyuna bakan balıkçı. İstanbul kıyılarının gündelik ritminden bir kesit.",
      specs: [
        ["Kamera", "Fujifilm X-T4"],
        ["Objektif", "TTArtisan 25mm f/2"],
        ["Kategori", "Belgesel / Siyah Beyaz"],
        ["Konum", "Haliç, İstanbul"]
      ]
    },
    {
      id: "suleymaniye-revak",
      index: "04",
      categoryLabel: "MİMARİ &middot; SİYAH BEYAZ",
      title: "Süleymaniye Revakları",
      image: "assets/photos/suleymaniye-revak.jpg",
      alt: "Süleymaniye Camii avlu revakları, hat kitabesi ve bulutlu gökyüzü altında yükselen kubbeler",
      description:
        "Kemerlerin ritmi, taş işçiliği ve kapalı gökyüzü altında kademeli olarak yükselen kubbeler. Mimar Sinan’ın geometrisine sade bir bakış.",
      specs: [
        ["Kamera", "Fujifilm X-T4"],
        ["Objektif", "TTArtisan 25mm f/2"],
        ["Kategori", "Mimari / Siyah Beyaz"],
        ["Konum", "Süleymaniye, İstanbul"]
      ]
    },
    {
      id: "kanat-sesi",
      index: "05",
      categoryLabel: "BELGESEL &middot; SOKAK",
      title: "Kanat Sesi",
      image: "assets/photos/kanat-sesi.jpg",
      alt: "Yosunlu taş duvar önünde havalanan güvercinleri izleyen siyah paltolu figür",
      description:
        "Avlu duvarından bir anda havalanan güvercinler karşısında hareketsiz duran izleyici. Taşın yosunlu tonlarıyla kurulmuş sakin bir renk dengesi.",
      specs: [
        ["Kamera", "Fujifilm X-T4"],
        ["Objektif", "TTArtisan 25mm f/2"],
        ["Kategori", "Belgesel / Sokak"],
        ["Konum", "Tarihi Yarımada, İstanbul"]
      ]
    },
    {
      id: "halic-aynasi",
      index: "06",
      categoryLabel: "SİYAH BEYAZ &middot; BELGESEL",
      title: "Haliç Aynası",
      image: "assets/photos/halic-aynasi.jpg",
      alt: "Haliç su yüzeyinde tersine dönen köprü ve İstanbul silueti, siyah beyaz",
      description:
        "Su yüzeyinde tersine dönen köprü ve şehir silueti. Gerçeklik ile yansıma arasındaki sınırın inceldiği bir gözlem.",
      specs: [
        ["Kamera", "Fujifilm X-T4"],
        ["Objektif", "TTArtisan 25mm f/2"],
        ["Kategori", "Siyah Beyaz / Belgesel"],
        ["Konum", "Haliç, İstanbul"]
      ]
    },
    {
      id: "tespihci-onunde",
      index: "07",
      categoryLabel: "BELGESEL &middot; SOKAK",
      title: "Çarşı Eşiği",
      image: "assets/photos/tespihci-onunde.jpg",
      alt: "Tespih dükkânı önünde sohbet eden iki kişi, siyah beyaz sokak belgeseli",
      description:
        "Tarihi yarımadada bir tespih dükkânının eşiğinde süren gündelik sohbet. Eski zanaatın ve mahalle kültürünün sade bir kaydı.",
      specs: [
        ["Kamera", "Fujifilm X-T4"],
        ["Objektif", "TTArtisan 25mm f/2"],
        ["Kategori", "Belgesel / Sokak"],
        ["Konum", "Eminönü, İstanbul"]
      ]
    },
    {
      id: "isiga-gecit",
      index: "08",
      categoryLabel: "MİMARİ &middot; SOKAK &middot; SİYAH BEYAZ",
      title: "Işığa Geçit",
      image: "assets/photos/isiga-gecit.jpg",
      alt: "Karanlık pasaj koridorunun sonunda gün ışığına yürüyen iki siluet",
      description:
        "Karanlık bir pasajın perspektifi sonunda aydınlığa doğru yürüyen iki figür. Sert gölge ile gün ışığı arasındaki mimari denge.",
      specs: [
        ["Kamera", "Fujifilm X-T4"],
        ["Objektif", "TTArtisan 25mm f/2"],
        ["Kategori", "Mimari / Sokak"],
        ["Konum", "İstanbul"]
      ]
    },
    {
      id: "bogaz-durbunu",
      index: "09",
      categoryLabel: "BELGESEL &middot; SOKAK",
      title: "Kıyıdan Bakış",
      image: "assets/photos/bogaz-durbunu.jpg",
      alt: "Boğaz kıyısında dürbünden karşı sahili izleyen çocuk ve ailesi",
      description:
        "Sisli bir günde sahil kenarındaki seyir dürbününden karşı kıyıya uzanan meraklı bir bakış.",
      specs: [
        ["Kamera", "Fujifilm X-T4"],
        ["Objektif", "TTArtisan 25mm f/2"],
        ["Kategori", "Belgesel / Sokak"],
        ["Konum", "İstanbul"]
      ]
    },
    {
      id: "yagmur-sonrasi",
      index: "10",
      categoryLabel: "SOKAK &middot; SİYAH BEYAZ",
      title: "Yağmur Sonrası",
      image: "assets/photos/yagmur-sonrasi.jpg",
      alt: "Yağmur sonrası ıslak meydan taşlarında yansıyan yürüyüş adımları, alçak açı siyah beyaz",
      description:
        "Yağmurun ardından parlayan meydan taşlarında, kalabalığın aceleci adımları ve zemine düşen yansımalar.",
      specs: [
        ["Kamera", "Fujifilm X-T4"],
        ["Objektif", "TTArtisan 25mm f/2"],
        ["Kategori", "Sokak / Siyah Beyaz"],
        ["Konum", "Eminönü, İstanbul"]
      ]
    },
    {
      id: "yukaridan-carsi",
      index: "11",
      categoryLabel: "SOKAK &middot; BELGESEL",
      title: "Yukarıdan Çarşı",
      image: "assets/photos/yukaridan-carsi.jpg",
      alt: "Arnavut kaldırımlı dar çarşı sokağına ve esnaf dükkânlarına yukarıdan bakış",
      description:
        "Arnavut kaldırımlı dar çarşı sokağına yüksekten bir bakış; tezgâhlar, dükkân önleri ve sokağın ortasından geçen günlük hayat.",
      specs: [
        ["Kamera", "Fujifilm X-T4"],
        ["Objektif", "TTArtisan 25mm f/2"],
        ["Kategori", "Sokak / Belgesel"],
        ["Konum", "Tarihi Yarımada, İstanbul"]
      ]
    }
  ];

  const films = {
    istanbul: {
      format: "2.39:1 SİNEMA ORANI · FUJIFILM X-T4",
      title: "İstanbul",
      image: "assets/films/istanbul.jpg",
      alt: "İstanbul görsel denemesinden vapur güvertesi karesi",
      vertical: false,
      desc: "Boğaz geçişleri, vapur demirleri arasından görünen kıyı şeridi ve kentin suya vuran ritmini odağına alan kısa görsel deneme.",
      credits: "Çekim: İstanbul · Renk & Kurgu: DaVinci Resolve"
    },
    "orhan-veli": {
      format: "2.39:1 SİNEMA ORANI · GÖRSEL ŞİİR",
      title: "Orhan Veli",
      image: "assets/films/orhan-veli.jpg",
      alt: "Orhan Veli görsel şiirinden taş duvar ve sonbahar yaprakları karesi",
      vertical: false,
      desc: "Eski yapılar, sonbahar dalları ve sessiz sokak dokuları üzerinden kurulan kısa bir görsel şiir denemesi.",
      credits: "Yönetmen & Renk: Zahid Ekrem Akça · DaVinci Resolve"
    },
    mindon: {
      format: "2.39:1 SİNEMA ORANI · KISA FİLM",
      title: "MindOn",
      image: "assets/films/mindon.jpg",
      alt: "MindOn kısa filminden merdiven boşluğunda ilerleyen karakter karesi",
      vertical: false,
      desc: "İç mekân ışığı, beton dokular ve soğuk ton geçişleriyle şekillenen atmosfer odaklı kısa film çalışması.",
      credits: "Görüntü & Kurgu: Zahid Ekrem Akça · DaVinci Resolve"
    },
    "itu-mtal-24-kasim": {
      format: "2.39:1 SİNEMA ORANI · KISA BELGESEL",
      title: "24 Kasım — İTÜ MTAL",
      image: "assets/films/itu-mtal-24-kasim.jpg",
      alt: "24 Kasım İTÜ MTAL kısa belgeselinden sınıf kapısı ve pencere ışığı karesi",
      vertical: false,
      desc: "24 Kasım Öğretmenler Günü için İTÜ MTAL koridorlarında ve sınıflarında doğal ışıkla çekilen kısa belgesel.",
      credits: "Kamera & Renk: Zahid Ekrem Akça · İstanbul"
    },
    cambaz: {
      format: "PERFORMANS KAYDI · 03:15",
      title: "Cambaz",
      image: "assets/films/cambaz.jpg",
      alt: "Cambaz performans kaydından piyano tuşları karesi",
      vertical: true,
      desc: "Düşük ışıkta piyano performansı üzerine kurulu, yakın plan ve sade ritimli müzik videosu çalışması.",
      credits: "Kamera & Kurgu: Zahid Ekrem Akça · DaVinci Resolve"
    }
  };

  // Gallery Filtering (supports multi-category works)
  const filterButtons = document.querySelectorAll(".filter-btn");
  const workCards = document.querySelectorAll(".work-card");

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;
      filterButtons.forEach((item) => {
        const active = item === btn;
        item.classList.toggle("is-active", active);
        item.setAttribute("aria-selected", active ? "true" : "false");
      });

      workCards.forEach((card) => {
        const cats = (card.dataset.category || "").split(/\s+/);
        const show = filter === "all" || cats.includes(filter);
        card.classList.toggle("is-hidden", !show);
      });
    });
  });

  // Filmography Preview Switcher
  const filmRows = document.querySelectorAll(".film-row");
  const previewImg = document.getElementById("filmPreviewImg");
  const previewFormat = document.getElementById("filmPreviewFormat");
  const previewTitle = document.getElementById("filmPreviewTitle");
  const previewDesc = document.getElementById("filmPreviewDesc");
  const previewCredits = document.getElementById("filmPreviewCredits");

  filmRows.forEach((row) => {
    row.addEventListener("click", () => {
      const id = row.dataset.filmId;
      const data = films[id];
      if (!data) return;

      filmRows.forEach((r) => r.classList.remove("is-selected"));
      row.classList.add("is-selected");

      previewImg.src = data.image;
      previewImg.alt = data.alt;
      previewImg.classList.toggle("is-vertical", Boolean(data.vertical));
      previewFormat.textContent = data.format;
      previewTitle.textContent = data.title;
      previewDesc.textContent = data.desc;
      previewCredits.textContent = data.credits;
    });
  });

  // Lightbox Modal
  const lightbox = document.getElementById("lightbox");
  const lightboxCounter = document.getElementById("lightboxCounter");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxCategory = document.getElementById("lightboxCategory");
  const lightboxTitle = document.getElementById("lightboxTitle");
  const lightboxDesc = document.getElementById("lightboxDesc");
  const lightboxSpecs = document.getElementById("lightboxSpecs");
  const prevBtn = document.getElementById("lightboxPrev");
  const nextBtn = document.getElementById("lightboxNext");

  let activeIndex = 0;
  let lastFocusedTrigger = null;

  function renderLightbox(index) {
    activeIndex = (index + works.length) % works.length;
    const item = works[activeIndex];
    const totalLabel = String(works.length - 1).padStart(2, "0");
    lightboxCounter.textContent = `${item.index} / ${totalLabel}`;
    lightboxImg.src = item.image;
    lightboxImg.alt = item.alt;
    lightboxCategory.innerHTML = item.categoryLabel;
    lightboxTitle.textContent = item.title;
    lightboxDesc.textContent = item.description;

    lightboxSpecs.innerHTML = item.specs
      .map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`)
      .join("");
  }

  function openLightbox(workId, trigger) {
    const idx = works.findIndex((w) => w.id === workId);
    if (idx === -1) return;
    lastFocusedTrigger = trigger || document.activeElement;
    renderLightbox(idx);
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
    lightbox.querySelector(".lightbox-close").focus();
  }

  function closeLightbox() {
    lightbox.hidden = true;
    document.body.style.overflow = "";
    if (lastFocusedTrigger && typeof lastFocusedTrigger.focus === "function") {
      lastFocusedTrigger.focus();
    }
  }

  document.querySelectorAll(".plate-trigger").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      openLightbox(trigger.dataset.workId, trigger);
    });
  });

  document.querySelectorAll("[data-close-lightbox]").forEach((el) => {
    el.addEventListener("click", closeLightbox);
  });

  prevBtn.addEventListener("click", () => renderLightbox(activeIndex - 1));
  nextBtn.addEventListener("click", () => renderLightbox(activeIndex + 1));

  document.addEventListener("keydown", (event) => {
    if (lightbox.hidden) return;
    if (event.key === "Escape") closeLightbox();
    if (event.key === "ArrowLeft") renderLightbox(activeIndex - 1);
    if (event.key === "ArrowRight") renderLightbox(activeIndex + 1);
  });

  // Copy Instagram Handle
  const copyBtn = document.getElementById("copyHandleBtn");
  const copyStatus = document.getElementById("copyStatus");

  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      const handle = copyBtn.dataset.handle;
      try {
        await navigator.clipboard.writeText(handle);
        copyStatus.textContent = "Kopyalandı";
      } catch {
        copyStatus.textContent = handle;
      }
      window.setTimeout(() => {
        copyStatus.textContent = "";
      }, 2400);
    });
  }

  // Footer year
  const yearEl = document.getElementById("currentYear");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();
