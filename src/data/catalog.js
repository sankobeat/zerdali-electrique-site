/**
 * Mock catalog — Zerdali Électrique & Placo Plâtre (Ksar El Boukhari, Médéa)
 * ~68 demo products. Prices in Algerian dinars (DA).
 */

export const categories = [
  { id: "electric", name: { ar: "الكهرباء", fr: "Électricité" }, icon: "bolt", color: "brand" },
  { id: "lighting", name: { ar: "الإنارة", fr: "Éclairage" }, icon: "bulb", color: "electric" },
  { id: "plaster", name: { ar: "الجبس البلاستيكي", fr: "Placo Plâtre" }, icon: "layers", color: "brand" },
  { id: "tools", name: { ar: "العدة والأدوات", fr: "Outillage" }, icon: "wrench", color: "electric" },
];

import photos from "./photos.json";

const SKU = (s) => "ZD-" + s.replace(/[^a-z0-9]/gi, "").slice(0, 7).toUpperCase();
const HAS_PHOTO = new Set(photos);

/* compact row builder:
   slug, cat, price, oldPrice, stock, brand, localSvg, arName, frName, arDesc, frDesc, badge, featured */
const row = (slug, category, price, oldPrice, stock, brand, img, nameAr, nameFr, descAr, descFr, badge, featured) => ({
  id: 0,
  slug,
  category,
  price,
  oldPrice: oldPrice || null,
  stock,
  brand,
  sku: SKU(slug),
  image: HAS_PHOTO.has(slug) ? "/products/" + slug + ".jpg" : "/products/" + img + ".svg",
  featured: Boolean(featured),
  badge: badge || null,
  name: { ar: nameAr, fr: nameFr },
  description: { ar: descAr, fr: descFr },
});

const rows = [
  /* ================= ÉLECTRICITÉ (17) ================= */
  row("cable-cuivre-25", "electric", 4200, 4900, 48, "Tunisie Câble", "cable-cu", "سلك نحاسي 2.5 مم²", "Câble cuivre 2,5 mm² (50 m)", "سلك نحاسي للاستعمال المنزلي والصناعي.", "Câble cuivre usage domestique et industriel.", "sale", true),
  row("cable-cuivre-15", "electric", 3100, null, 60, "Tunisie Câble", "cable-cu", "سلك نحاسي 1.5 مم²", "Câble cuivre 1,5 mm² (50 m)", "سلك نحاسي عازل للإضاءة.", "Câble cuivre isolé pour éclairage.", null, false),
  row("cable-cuivre-6", "electric", 8900, 9900, 22, "Tunisie Câble", "cable-cu", "سلك نحاسي 6 مم²", "Câble cuivre 6 mm² (50 m)", "سلك سميك للمعدات الكهربائية.", "Câble épais pour appareils de puissance.", "sale", true),
  row("disjoncteur-32a", "electric", 1250, null, 120, "Schneider", "breaker", "قاطع تلقائي 32 أمبير", "Disjoncteur 32 A (1P+N)", "حماية من التحميل الزائد والتماس.", "Protection surcharge et court-circuit.", "top", true),
  row("disjoncteur-16a", "electric", 980, null, 140, "Legrand", "breaker", "قاطع تلقائي 16 أمبير", "Disjoncteur 16 A (1P+N)", "قاطع للدوائر الخفيفة.", "Disjoncteur pour circuits légers.", null, false),
  row("prise-2pt", "electric", 480, null, 200, "Legrand", "socket", "مأخذ تيار مزدوج", "Prise de courant 2P+T", "مقبس أبيض بمعيار أوروبي.", "Prise blanche standard européen.", null, false),
  row("prise-etanche", "electric", 890, null, 90, "Legrand", "socket", "مأخذ تيار مقاوم للماء", "Prise étanche IP44", "مقبس مقاوم للماء والغبار.", "Prise résistante à l'eau et poussière.", null, false),
  row("interrupteur-simple", "electric", 390, null, 180, "Legrand", "switch", "مفتاح إنارة بسيط", "Interrupteur simple", "مفتاح أبيض بسيط.", "Interrupteur blanc simple.", null, false),
  row("va-et-vient", "electric", 520, null, 150, "Schneider", "switch", "مفتاح ذهاب وإياب", "Va-et-vient", "مفتاح للتحكم من نقطتين.", "Commande depuis deux points.", null, false),
  row("boite-derivation", "electric", 320, null, 260, "Legrand", "junction-box", "علبة توزيع كهربائية", "Boîte de dérivation étanche", "علبة مقاومة للماء والغبار.", "Boîte étanche eau et poussière.", null, false),
  row("ruban-isolant", "electric", 120, null, 500, "3M", "tape", "شريط عازل كهربائي", "Ruban isolant électrique", "شريط لاصق عازل مقاوم للحرارة.", "Ruban adhésif isolant résistant.", null, false),
  row("gaine-pvc-16", "electric", 210, null, 400, "Placo", "conduit", "أنبوب حماية 16 مم", "Gaine PVC 16 mm (2,5 m)", "أنبوب مرن لحماية الأسلاك.", "Gaine souple pour câbles.", null, false),
  row("tableau-12", "electric", 5400, 6200, 18, "Hager", "breaker", "لوحة توزيع 12 وحدة", "Tableau électrique 12 modules", "لوحة توزيع جاهزة للتركيب.", "Tableau de répartition prêt à poser.", "sale", true),
  row("rallonge-5m", "electric", 1450, null, 85, "Legrand", "cable-cu", "وصلة كهربائية 5 م", "Rallonge 5 m (3 prises)", "وصلة بثلاثة مقابس.", "Rallonge 3 prises avec interrupteur.", null, false),
  row("multiprise", "electric", 1190, 1390, 70, "Legrand", "socket", "مأخذ متعدد 4 مقابس", "Multiprise 4 prises", "متعدد بمؤشر إضاءة.", "Bloc 4 prises avec voyant.", "sale", false),
  row("goulotte-32", "electric", 260, null, 320, "Placo", "conduit", "مجرى بلاستيكي 32 مم", "Goulotte PVC 32 mm", "مجرى لإخفاء الأسلاك.", "Conduit pour dissimuler les câbles.", null, false),
  row("prise-industrielle", "electric", 1680, null, 40, "ABB", "socket", "مأخذ صناعي 16 أمبير", "Prise industrielle 16 A", "مقبس ثلاثي الأطوار.", "Prise triphasée pour chantier.", null, false),

  /* ================= ÉCLAIRAGE (17) ================= */
  row("ampoule-led-9w", "lighting", 350, 450, 300, "Osram", "led-bulb", "مصباح LED 9 واط", "Ampoule LED 9 W (E27)", "ضوء أبيض 6500K موفّر للطاقة.", "Lumière blanche 6500 K, basse consommation.", "sale", true),
  row("ampoule-led-12w", "lighting", 480, null, 250, "Philips", "led-bulb", "مصباح LED 12 واط", "Ampoule LED 12 W (E27)", "إضاءة أقوى للغرف الكبيرة.", "Éclairage puissant pour grandes pièces.", null, false),
  row("spot-encastrable", "lighting", 950, 1150, 140, "Philips", "spotlight", "سبوت LED مدمج 7 واط", "Spot encastrable LED 7 W", "سبوت دائري أبيض.", "Spot rond blanc encastrable.", "sale", true),
  row("bande-led-rgb", "lighting", 2400, 2900, 75, "Osram", "led-strip", "شريط LED ملون 5 م", "Ruban LED RGB 5 m", "شريط ملون بجهاز تحكم.", "Ruban multicolore télécommandé.", "sale", true),
  row("plafonnier-dimmable", "lighting", 1750, null, 60, "Philips", "downlight", "كشاف سقف LED", "Plafonnier LED dimmable", "إضاءة دافئة قابلة للتعتيم.", "Lumière chaude dimmable.", "new", false),
  row("reglette-120", "lighting", 1290, null, 95, "Osram", "led-strip", "وحدة إنارة 120 سم", "Réglette LED 120 cm", "إنارة خطية للمستودعات.", "Réglette linéaire pour entrepôts.", null, false),
  row("projecteur-50", "lighting", 3900, 4500, 34, "Philips", "spotlight", "كشاف LED 50 واط", "Projecteur LED 50 W", "كشاف خارجي مقاوم للماء.", "Projecteur extérieur étanche.", "sale", true),
  row("lampadaire", "lighting", 6800, null, 16, "Philips", "downlight", "مصباح أرضي", "Lampadaire sur pied", "مصباح أرضي بارتفاع 1.6 م.", "Lampadaire hauteur 1,6 m.", null, false),
  row("lampe-chevet", "lighting", 1950, null, 45, "Osram", "led-bulb", "مصباح طاولة", "Lampe de chevet", "مصباح صغير للمكتب.", "Petite lampe pour bureau.", null, false),
  row("halogene-70", "lighting", 320, null, 180, "Osram", "led-bulb", "مصباح هالوجين 70 واط", "Halogène 70 W (GU10)", "ضوء قوي مركز.", "Faisceau puissant concentré.", null, false),
  row("neon-18", "lighting", 790, null, 120, "Philips", "led-strip", "أنبوب نيون 18 واط", "Tube néon 18 W", "أنبوب نيون أبيض.", "Tube fluorescent blanc.", null, false),
  row("lustre-salon", "lighting", 12500, 14900, 7, "Philips", "downlight", "ثريا للصالون", "Lustre pour salon", "ثريا أنيقة بخمسة أضواء.", "Lustre élégant à cinq lumières.", "sale", true),
  row("applique-murale", "lighting", 2290, null, 52, "Osram", "spotlight", "مصباح حائط", "Applique murale", "إضاءة حائط عصرية.", "Éclairage mural moderne.", "new", false),
  row("rampe-led", "lighting", 3100, null, 38, "Philips", "led-strip", "شريط إنارة 1 م", "Rampe LED 1 m", "إضاءة موجهة.", "Éclairage directionnel.", null, false),
  row("guirlande-lumineuse", "lighting", 890, null, 110, "Osram", "led-strip", "سلسلة إنارة زينة", "Guirlande lumineuse", "زينة للمناسبات والحديقة.", "Décoration fête et jardin.", null, false),
  row("veilleuse", "lighting", 290, null, 210, "Philips", "led-bulb", "مصباح ليلي", "Veilleuse LED", "ضوء خفيف للغرفة.", "Petite lumière d'appoint.", null, false),
  row("lampe-solaire", "lighting", 3400, 3900, 28, "Philips", "spotlight", "مصباح بالطاقة الشمسية", "Lampe solaire extérieure", "مع لوح شمسي.", "Avec panneau solaire.", "sale", false),

  /* ================= PLACO PLÂTRE (17) ================= */
  row("plaque-ba13", "plaster", 1650, null, 90, "Placo", "plasterboard", "لوح جبس بلاستيكي 1.3 م", "Plaque de plâtre BA13 (2,5 m)", "مقاوم للحرارة والرطوبة.", "Résistante chaleur et humidité.", "top", true),
  row("plaque-hydro", "plaster", 2250, null, 60, "Placo", "plasterboard", "لوح جبس مقاوم للماء", "Plaque hydrofuge BA13", "للحمامات والمطابخ.", "Pour salles d'eau et cuisines.", null, false),
  row("rail-galva", "plaster", 480, null, 240, "Knauf", "conduit", "مسطرة معدنية 3 م", "Rail métallique 3 m", "للتثبيت على السقف.", "Pour ossature de plafond.", null, false),
  row("fourrure", "plaster", 390, null, 260, "Knauf", "conduit", "مدعم معدني 3 م", "Fourrure métallique 3 m", "دعامة للقواطع.", "Support de cloisons.", null, false),
  row("vis-placo", "plaster", 340, null, 400, "Placo", "tape", "براغي جبس (100 حبة)", "Vis placo (100 pièces)", "براغي أسود مغنطيسية.", "Vis noires phosphatées.", null, false),
  row("enduit", "plaster", 890, null, 130, "Knauf", "junction-box", "معجون الجبس 25 كغ", "Enduit de joint 25 kg", "للتلبيس والتشطيب.", "Pour lissage et finition.", null, false),
  row("bande-placo", "plaster", 520, null, 180, "Placo", "tape", "شريط الجبس 50 م", "Bande à joint 50 m", "شريط ورقي للفواصل.", "Bande papier pour joints.", null, false),
  row("corniche", "plaster", 690, null, 150, "Knauf", "plasterboard", "إطار زخرفي للسقف", "Corniche décorative 2 m", "بروز زخرفي أبيض.", "Moulure blanche décorative.", null, false),
  row("plafond-decoratif", "plaster", 1850, null, 40, "Placo", "plasterboard", "سقف زخرفي 60×60", "Dalle plafond décorative 60×60", "بلاطات جبس للسقف.", "Dalles de plafond en plâtre.", "new", false),
  row("cloison", "plaster", 3100, null, 30, "Knauf", "plasterboard", "قاطع جاهز 2.5 م", "Cloison prête à poser", "قاطع معزول للغرف.", "Cloison isolée pour pièces.", null, false),
  row("plaque-acoustique", "plaster", 2450, null, 35, "Knauf", "plasterboard", "لوح عازل للصوت", "Plaque acoustique", "تقليل الضجيج.", "Réduction du bruit.", null, false),
  row("cheville-placo", "plaster", 260, null, 320, "Placo", "tape", "خطاف جبس (50 حبة)", "Cheville Molly (50 pièces)", "للتثبيت في الجبس.", "Fixation dans le plâtre.", null, false),
  row("tasseau", "plaster", 450, null, 160, "Knauf", "conduit", "خشب تركيب 2 م", "Tasseau bois 2 m", "دعامة خشبية.", "Support en bois.", null, false),
  row("pate-joint", "plaster", 740, null, 145, "Knauf", "junction-box", "معجون فواصل 10 كغ", "Pâte à joint 10 kg", "جاهزة للاستعمال.", "Prête à l'emploi.", null, false),
  row("profile-angle", "plaster", 380, null, 220, "Placo", "conduit", "زاوية حماية معدنية", "Profilé d'angle métallique", "حماية الزوايا.", "Protection des angles.", null, false),
  row("plaque-ignifuge", "plaster", 2750, null, 26, "Placo", "plasterboard", "لوح جبس مقاوم للحريق", "Plaque coupe-feu BA13", "حماية من النيران.", "Protection contre le feu.", "top", false),
  row("corniere", "plaster", 420, null, 190, "Knauf", "conduit", "مدعم زاوية 2.5 م", "Cornière 2,5 m", "للتثبيت الجانبي.", "Support latéral.", null, false),

  /* ================= OUTILLAGE (17) ================= */
  row("perceuse-18v", "tools", 8900, 10500, 24, "Bosch", "drill-pack", "مثقابة 18 فولط", "Perceuse à percussion 18 V", "مع بطاريتين وشاحن.", "Avec deux batteries et chargeur.", "sale", true),
  row("meuleuse-125", "tools", 6400, 7200, 18, "Bosch", "drill-pack", "جلّاخة 125 مم", "Meuleuse d'angle 125 mm", "قدرة 900 واط.", "Puissance 900 W.", "sale", true),
  row("tournevis-set", "tools", 1490, null, 130, "Stanley", "drill-pack", "طقم مفكات (6 قطع)", "Set tournevis (6 pièces)", "مقابض مطاطية.", "Manches caoutchouc.", null, false),
  row("pince-coupante", "tools", 1150, null, 110, "Stanley", "drill-pack", "كلّاب قاطع", "Pince coupante 160 mm", "فولاذ عالي الجودة.", "Acier de haute qualité.", null, false),
  row("marteau", "tools", 980, null, 95, "Stanley", "drill-pack", "مطرقة نجار", "Marteau de charpentier", "مقبض خشبي.", "Manche en bois.", null, false),
  row("metre-ruban", "tools", 490, null, 170, "Stanley", "tape", "شريط قياس 5 م", "Mètre ruban 5 m", "مع قفل أوتوماتيكي.", "Avec blocage automatique.", null, false),
  row("testeur-tension", "tools", 1290, null, 70, "ABB", "breaker", "كاشف الجهد الكهربائي", "Testeur de tension", "كشف الأسلاك الحية.", "Détection des fils sous tension.", "top", false),
  row("niveau-bulle", "tools", 1090, null, 88, "Stanley", "drill-pack", "ميزان مائي 40 سم", "Niveau à bulle 40 cm", "ألمنيوم.", "Corps en aluminium.", null, false),
  row("scie-main", "tools", 860, null, 76, "Stanley", "drill-pack", "منشار يدوي", "Scie à main", "شفرة مقواة.", "Lame renforcée.", null, false),
  row("cutter", "tools", 320, null, 220, "Stanley", "tape", "سكين تقطيع", "Cutter", "شفرة قابلة للتغيير.", "Lame interchangeable.", null, false),
  row("pistolet-colle", "tools", 2450, null, 42, "Bosch", "drill-pack", "مسدس صمغ حراري", "Pistolet à colle chaude", "مع 5 أعواد صمغ.", "Avec 5 bâtons de colle.", null, false),
  row("cle-molette", "tools", 1380, null, 84, "Stanley", "drill-pack", "مفتاح قابل للتعديل", "Clé à molette 250 mm", "فتحة متغيرة.", "Ouverture réglable.", null, false),
  row("jeu-embouts", "tools", 2790, 3190, 55, "Bosch", "drill-pack", "طقم رؤوس (32 قطعة)", "Jeu d'embouts (32 pièces)", "للمثقابة اللاسلكية.", "Pour perceuse-visseuse.", "sale", false),
  row("disque-diamant", "tools", 1690, null, 62, "Makita", "tape", "قرص قطع ماسي 125", "Disque diamant 125 mm", "لقطع الخرسانة.", "Pour coupe du béton.", null, false),
  row("gants-protection", "tools", 420, null, 240, "3M", "tape", "قفازات الحماية", "Gants de protection", "مضادة للانزلاق.", "Antidérapants.", null, false),
  row("lunettes-protection", "tools", 380, null, 210, "3M", "tape", "نظارات الحماية", "Lunettes de protection", "مقاومة للصدمات.", "Résistantes aux chocs.", "new", false),
  row("coffret-complet", "tools", 15900, 18500, 9, "Stanley", "drill-pack", "حقيبة عدة متكاملة (60 قطعة)", "Coffret complet (60 pièces)", "مجموعة كاملة للمحترف.", "Kit complet pour professionnel.", "sale", true),
];

export const initialProducts = rows.map((r, i) => ({ ...r, id: i + 1 }));

export const brands = [
  { slug: "schneider", name: "Schneider", domain: "schneider-electric.com" },
  { slug: "legrand", name: "Legrand", domain: "legrand.com" },
  { slug: "philips", name: "Philips", domain: "philips.com" },
  { slug: "osram", name: "Osram", domain: "osram.com" },
  { slug: "bosch", name: "Bosch", domain: "bosch.com" },
  { slug: "siemens", name: "Siemens", domain: "siemens.com" },
  { slug: "hager", name: "Hager", domain: "hager.com" },
  { slug: "abb", name: "ABB", domain: "abb.com" },
  { slug: "stanley", name: "Stanley", domain: "stanleyblackanddecker.com" },
  { slug: "dewalt", name: "DeWalt", domain: "dewalt.com" },
  { slug: "makita", name: "Makita", domain: "makita.com" },
  { slug: "placo", name: "Placo", domain: "placo.fr" },
  { slug: "knauf", name: "Knauf", domain: "knauf.com" },
  { slug: "3m", name: "3M", domain: "3m.com" },
];

export const testimonials = [
  {
    id: 1,
    name: { ar: "عبد الرحمان", fr: "Abderrahmane" },
    city: { ar: "قصر البخاري", fr: "Ksar El Boukhari" },
    rating: 5,
    text: {
      ar: "تعاملت معهم في تجديد كهرباء المنزل، أسعار ممتازة ونصيحة صادقة. الله يبارك.",
      fr: "J'ai fait rénover l'électricité de ma maison : excellents prix et conseils sincères.",
    },
  },
  {
    id: 2,
    name: { ar: "يوسف", fr: "Youssef" },
    city: { ar: "المدية", fr: "Médéa" },
    rating: 4,
    text: {
      ar: "المنتجات متوفرة والخدمة سريعة، خصوصًا في مواد الجبس. أنصح به.",
      fr: "Produits disponibles et service rapide, surtout pour le plâtre. Je recommande.",
    },
  },
  {
    id: 3,
    name: { ar: "سارة", fr: "Sara" },
    city: { ar: "قصر البخاري", fr: "Ksar El Boukhari" },
    rating: 5,
    text: {
      ar: "اشتريت إنارة للمطبخ، الجودة فوق التوقعات والتوصيل كان سريعًا جدًا.",
      fr: "Éclairage pour ma cuisine : qualité au-delà des attentes et livraison très rapide.",
    },
  },
  {
    id: 4,
    name: { ar: "محمد الأمين", fr: "Mohamed Amine" },
    city: { ar: "عين القصير", fr: "Aïn El Ksar" },
    rating: 5,
    text: {
      ar: "أحسن محل للكهرباء في المنطقة، الأسعار مناسبة والاستقبال ممتاز.",
      fr: "Le meilleur magasin d'électricité de la région, prix corrects et excellent accueil.",
    },
  },
];

export const store = {
  facebook: "https://www.facebook.com/profile.php?id=100075276365763",
  instagram: "https://www.instagram.com/zerdali_electrique",
  phone: "+213 671 39 93 02",
  phoneRaw: "213671399302",
  address: { ar: "حي 148 مسكن (زيبوش)، قصر البخاري، المدية", fr: "Cité 148 logements (Zibouch), Ksar El Boukhari, Médéa" },
  stats: { products: "68", brands: "14", years: "5+", clients: "1.3K+" },
};

export const initialOrders = [
  {
    id: "ORD-1041", customer: "أمين بوزيد", phone: "0551 22 33 44", date: "2026-12-15", status: "pending", total: 11450,
    items: [
      { name: "سلك نحاسي 2.5 مم²", qty: 2, price: 4200 },
      { name: "قاطع تلقائي 32 أمبير", qty: 2, price: 1250 },
      { name: "مصباح LED 9 واط", qty: 1, price: 350 },
    ],
  },
  {
    id: "ORD-1042", customer: "Karim Zerrouki", phone: "0662 11 55 77", date: "2026-12-15", status: "confirmed", total: 7940,
    items: [
      { name: "لوح جبس بلاستيكي 1.3 م", qty: 4, price: 1650 },
      { name: "أنبوب حماية 16 مم", qty: 6, price: 210 },
    ],
  },
  {
    id: "ORD-1043", customer: "Sara Belkacem", phone: "0770 44 66 88", date: "2026-12-14", status: "delivered", total: 3760,
    items: [
      { name: "سبوت LED مدمج 7 واط", qty: 3, price: 950 },
      { name: "شريط عازل كهربائي", qty: 2, price: 120 },
    ],
  },
  {
    id: "ORD-1044", customer: "يوسف حمدان", phone: "0540 99 12 34", date: "2026-12-14", status: "cancelled", total: 2400,
    items: [{ name: "شريط LED ملون 5 م", qty: 1, price: 2400 }],
  },
  {
    id: "ORD-1045", customer: "Ibrahim Khelifi", phone: "0661 70 80 90", date: "2026-12-13", status: "delivered", total: 8900,
    items: [{ name: "مثقابة 18 فولط", qty: 1, price: 8900 }],
  },
];

export const initialMessages = [
  { id: 1, name: "Amine Bouzid", phone: "0551 22 33 44", subject: "طلب عرض سعر — تجديد كهرباء", message: "السلام عليكم، أريد عرض سعر لتجديد كهرباء منزل كامل (4 غرف + مطبخ + حمام). شكرًا.", date: "2026-12-15 14:22", status: "unread", replies: [] },
  { id: 2, name: "Karim Zerrouki", phone: "0662 11 55 77", subject: "توفر ألواح الجبس", message: "هل لديكم ألواح جبس بلاستيكي 1.3م بكميات كبيرة؟ وما هو سعر الجملة؟", date: "2026-12-15 09:10", status: "read", replies: [] },
  { id: 3, name: "Sara Belkacem", phone: "0770 44 66 88", subject: "Delivery question", message: "Do you deliver to Médéa city? What is the delivery cost?", date: "2026-12-14 18:45", status: "replied", replies: [{ date: "2026-12-14 19:05", text: "مرحبًا سارة، نعم لدينا توصيل إلى المدية. التوصيل مجاني للطلبات فوق 5000 دج." }] },
  { id: 4, name: "يوسف حمدان", phone: "0540 99 12 34", subject: "مشكلة في منتج", message: "الجزء الأمامي من الشريط LED وصلني مخدوشًا قليلًا في التغليف، أريد استبداله.", date: "2026-12-13 11:30", status: "unread", replies: [] },
];

export function formatPrice(value) {
  return new Intl.NumberFormat("fr-DZ", { maximumFractionDigits: 0 }).format(value);
}