// MUNCH BAKERY (منش بيكري) — QR menü konsepti (v2). Gerçek zincir, resmi bağlantı yok.
// Ürün adı, açıklama ve fiyat kaynağı: Ninja teslimat menüsü (23.12.2026). Uydurma fiyat yok.
// Telefon, adres, saat ve puan: Google Maps (26.12.2026), Riyad'da en çok yorumu olan şube.
// Logo, renk ve font: brands/munch/site/ (markanın kendi sitesinden doğrulandı). Ürün görselleri: Google Flow, referans markanın kendi ürün fotoğrafları.
// Düzen: sq/ = 600 px, sq/t/ = 320 px, hepsi aynı zemin + daire. QR menü: qr.html?b=munch (sadece Arapça)
// Ürün: [ad, fiyat, null, görsel, açıklama, kalori]
document.documentElement.dataset.hcase = "normal";
document.head.insertAdjacentHTML("beforeend", '<link rel="stylesheet" href="brands/munch/qr-fonts.css"><link rel="icon" href="brands/munch/sq/t/choco.webp">');
document.querySelector('meta[name="theme-color"]')?.setAttribute("content", "#0b1140");
window.BRAND = {
  name: "منش بيكري",
  langs: ["ar"], defaultLang: "ar", baseLang: "ar",
  currency: { ar: "ر.س", symbol: "sar", decimals: 2 },
  colors: {"bg": "#f4f2ec", "fg": "#1d1d1b", "ink": "#1d1d1b", "muted": "#6b625a", "accent": "#0b1140", "accent2": "#f3f1ea", "line": "rgba(29,29,27,.1)"},
  fonts: {},
  contact: {"phone": "+966 9200 15010", "address": {"ar": "التخصصي الفرعي، المحمدية، الرياض 12364"}, "mapsUrl": "https://maps.google.com/?cid=17972095057491871112", "rating": {"score": "4.7", "count": 1306}, "hours": {"ar": [["السبت – الخميس", "10:00 ص – 11:00 م"], ["الجمعة", "2:00 م – 11:00 م"]]}},
  menu: {
    "c0": [
      ["كيك الشوكولاتة وسط", 125, null, "choco.webp", {"ar": "كيكة الشوكولاتة المميزة من منش. تكفي 7 اشخاص"}],
      ["دريم كيك وسط", 125, null, "dreamc.webp", {"ar": "كيكة دريم كيك بطبقات متنوّعة، تتميز كل طبقة منها بنكهة لذيذة ومختلفة. تكفي 7 اشخاص"}],
      ["رد فلفت كيك وسط", 125, null, "velvet.webp", {"ar": "كيكة ريد فلفت طرية مع تغطية كريمية ناعمة. تكفي 7 أشخاص"}],
      ["كيكة بلوبيري وليمون وسط", 129, null, "blueberry.webp", {"ar": "كيكة ليمون طرية ومنعشة، ممزوجة بحبات البلوبيري اللذيذة. تكفي 7 أشخاص"}],
      ["كيكة الجزر بالبيكان كبير", 175, null, "carrot.webp", {"ar": "كيكة جزر طرية مع تغطية كريمية بالجبن الكريمي وبيكان محمّص تكفي 10 أشخاص"}]
    ],
    "c1": [
      ["فنتج كيك", 170, null, "vintage.webp", {"ar": "كيكة فانيلا، تكفي 7 اشخاص"}],
      ["رد فينتج كيك", 170, null, "redvintage.webp", {"ar": "كيكة شوكلاته، تكفي 7 أشخاص"}],
      ["كيكة الفيونكا", 175, null, "bow.webp", {"ar": "كيكة ريد فلفت مزينة بشرائط سوداء أنيقة، لأجمل لحظاتكم. تكفي 7 اشخاص"}],
      ["كيكة الدبدوب", 69, null, "bear.webp", {"ar": "كيكة دبدوب، بنكهة الشوكلاتة، تكفي لشخصين"}]
    ],
    "c2": [
      ["جار كيك الشوكولاتة", 22, null, "jarchoco.webp", {"ar": "طبقات من كيكة الشوكولاتة"}],
      ["دريم جار كيك", 22, null, "jardream.webp", {"ar": "طبقات من الدريم كيك"}],
      ["ردفلفت جار كيك", 22, null, "jarvelvet.webp", {"ar": "طبقات من كيكة الرد فلفت"}],
      ["تيراميسو جار كيك", 22, null, "jartira.webp", {"ar": "طبقات من كيكة التراميسو"}],
      ["تشوكليت بوش أب", 9, null, "pushup.webp", {"ar": "طبقات من كيكة الشوكولاتة"}]
    ],
    "c3": [
      ["علبة الكوكيز 6 قطع", 78, null, "cookies.webp", {"ar": "6 قطع كوكيز طازجة من اختيارك"}],
      ["ميني منش ملت", 7, null, "melt.webp", {"ar": "قطع تشيز كيك غنيه، بقاعدة دايجستف يعلوها طبقة من الشوكلاته بالحليب اللذيذه"}],
      ["علبة الجمعات", 45, null, "cupbox.webp", {"ar": "علبة تحتوي على 6 قطع كب كيك من اختيارك"}],
      ["ميني كب كيك بوكس 6 قطع", 27, null, "minicups.webp", {"ar": "6 قطع من اختيارك"}]
    ]
  },
  qr: {
    theme: "clean", feedback: {}, defaultView: "list", hideCount: true,
    imgDir: "sq/", thumbDir: "sq/t/",
    cover: "cover-qr.webp", coverRatio: "1/1",
    logo: "site/logo.webp",
    title: {"ar": "منش بيكري"},
    subtitle: {"ar": "كيك لكل مناسبة"},
    note: {"ar": "الأسعار كما ظهرت في تطبيق نينجا للتوصيل، ديسمبر 2026، وقد تختلف في الفروع. · العنوان والتقييم من خرائط Google لأحد فروع الرياض. · تصميم تجريبي غير رسمي · الصور مولّدة بالذكاء الاصطناعي"},
    cats: [
      {"ar": "الكيك", "from": ["c0"], "icon": "choco.webp"},
      {"ar": "كيك بتصميم جديد", "from": ["c1"], "icon": "vintage.webp"},
      {"ar": "جار كيك وبوش أب", "from": ["c2"], "icon": "jarchoco.webp"},
      {"ar": "الكوكيز والكب كيك", "from": ["c3"], "icon": "cookies.webp"}
    ]
  },
  footerNote: "Konsept çalışma — markayla resmi bağlantısı yoktur."
};
