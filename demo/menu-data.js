/**
 * MenuLink — Client Menu Data
 * ---------------------------
 * Edit this file to launch a new venue menu in minutes:
 *   1. Update `brand` details, `whatsapp` (country code + digits), and `currencySymbol`.
 *   2. Place item photos in `assets/images/` and reference them by relative path.
 *   3. Deploy statically to GitHub Pages, Cloudflare Pages, or Netlify.
 */

window.MENU_DATA = {
  brand: {
    nameEn: "Roast & Crumb",
    nameAr: "روست آند كرامب",
    taglineEn: "Small-batch espresso bar & sourdough bakehouse",
    taglineAr: "بار قهوة مختصة ومخبز ساوردو طازج يومياً",
    addressEn: "74 Redchurch St, Shoreditch, London E2 7DP",
    addressAr: "74 شارع ريدتشرش، شورديتش، لندن",
    hoursEn: "Mon–Fri 7:00–18:00 · Sat–Sun 8:00–18:00",
    hoursAr: "الإثنين–الجمعة 7:00–18:00 · السبت–الأحد 8:00–18:00",
    roastNoteEn: "House Espresso: Colombia Huila, washed · Oat & almond milk +$0.75",
    roastNoteAr: "إسبريسو الدار: كولومبيا هويلا مغسول · حليب شوفان ولوز +$0.75",
    heroImage: "../assets/images/hero-cafe.jpg",
    orderChannel: "whatsapp", // "whatsapp" | "sms" | "email" | "view-only"
    whatsapp: "201270006499",
    smsNumber: "+201270006499",
    orderEmail: "sales@themenulink.net",
    currencySymbol: "$",
    currencyCode: "USD"
  },

  categories: [
    { id: "hot-coffee", nameEn: "Hot Coffee", nameAr: "قهوة ساخنة" },
    { id: "iced-cold-brew", nameEn: "Iced & Cold Brew", nameAr: "مشروبات باردة" },
    { id: "bakery", nameEn: "Bakehouse", nameAr: "المخبز" },
    { id: "sandwiches", nameEn: "Counter Sandwiches", nameAr: "ساندوتشات الكاونتر" }
  ],

  items: [
    // Hot Coffee
    {
      id: "double-espresso",
      categoryId: "hot-coffee",
      nameEn: "Double Espresso",
      nameAr: "دبل إسبريسو",
      descEn: "2oz single-origin pull with dark cocoa and toasted hazelnut notes.",
      descAr: "شوت مزدوج أحادي المصدر بنكهة الكاكاو الداكن والبندق المحمص.",
      price: 3.50,
      image: "../assets/images/espresso.jpg",
      tagsEn: ["Dairy-Free"],
      tagsAr: ["خالي من الألبان"]
    },
    {
      id: "velvet-flat-white",
      categoryId: "hot-coffee",
      nameEn: "Velvet Flat White",
      nameAr: "فلات وايت",
      descEn: "Double ristretto layered with silky micro-foamed whole milk (6oz).",
      descAr: "دبل ريستريتو مع فوم حليب ناعم وكريمي.",
      price: 4.75,
      image: "../assets/images/flat-white.jpg",
      tagsEn: ["House Favorite"],
      tagsAr: ["الأكثر طلباً"]
    },
    {
      id: "honey-cinnamon-latte",
      categoryId: "hot-coffee",
      nameEn: "Honey Cinnamon Latte",
      nameAr: "لاتيه بالعسل والقرفة",
      descEn: "Double espresso, raw wildflower honey, steamed milk, and Ceylon cinnamon.",
      descAr: "إسبريسو غني مع عسل الزهور البرية وقرفة سيلانية.",
      price: 5.50,
      image: "../assets/images/honey-latte.jpg",
      tagsEn: ["House Favorite"],
      tagsAr: ["مميز"]
    },
    {
      id: "cardamom-cortado",
      categoryId: "hot-coffee",
      nameEn: "Cardamom Cortado",
      nameAr: "كورتادو بالهيل",
      descEn: "Equal parts bold espresso and warm milk infused with crushed green cardamom.",
      descAr: "توازن بين الإسبريسو والحليب الدافئ بنكهة الهيل الأخضر.",
      price: 4.50,
      image: "../assets/images/cortado.jpg",
      tagsEn: ["Vegetarian"],
      tagsAr: ["نباتي"]
    },

    // Iced & Cold Brew
    {
      id: "iced-spanish-latte",
      categoryId: "iced-cold-brew",
      nameEn: "Iced Spanish Latte",
      nameAr: "آيس سبانش لاتيه",
      descEn: "Chilled double espresso over ice with cold milk and sweet condensed cream.",
      descAr: "دبل إسبريسو بارد مع الحليب المثلج وكريمة الحليب المحلاة.",
      price: 5.95,
      image: "../assets/images/iced-latte.jpg",
      tagsEn: ["House Favorite"],
      tagsAr: ["الأكثر طلباً"]
    },
    {
      id: "kyoto-cold-brew",
      categoryId: "iced-cold-brew",
      nameEn: "18-Hour Cold Brew",
      nameAr: "كولد برو 18 ساعة",
      descEn: "Slow-steeped washed Ethiopian beans served crisp over clear ice.",
      descAr: "بن إثيوبي منقوع ببطء لمدة 18 ساعة يقدم بارداً.",
      price: 5.25,
      image: "../assets/images/cold-brew.jpg",
      tagsEn: ["Dairy-Free"],
      tagsAr: ["خالي من الألبان"]
    },
    {
      id: "ceremonial-iced-matcha",
      categoryId: "iced-cold-brew",
      nameEn: "Iced Ceremonial Matcha",
      nameAr: "آيس ماتشا يابانية",
      descEn: "First-harvest Uji matcha whisked with chilled oat milk and light vanilla.",
      descAr: "ماتشا يابانية فاخرة مخفوقة مع حليب الشوفان البارد.",
      price: 6.50,
      image: "../assets/images/matcha.jpg",
      tagsEn: ["Dairy-Free Option"],
      tagsAr: ["متاح بحليب الشوفان"]
    },
    {
      id: "passion-hibiscus-cooler",
      categoryId: "iced-cold-brew",
      nameEn: "Hibiscus Berry Cooler",
      nameAr: "كركديه بالتوت البارد",
      descEn: "Cold-steeped hibiscus tea shaken with crushed berries and fresh garden mint.",
      descAr: "شاي كركديه بارد مع التوت وأوراق النعناع الطازجة.",
      price: 4.95,
      image: "../assets/images/hibiscus.jpg",
      tagsEn: ["Caffeine-Free"],
      tagsAr: ["خالي من الكافيين"]
    },

    // Bakehouse
    {
      id: "french-butter-croissant",
      categoryId: "bakery",
      nameEn: "Cultured Butter Croissant",
      nameAr: "كرواسون زبدة فرنسي",
      descEn: "Laminated 27-layer pastry baked at 6:30 AM daily with Normandy butter.",
      descAr: "عجينة مورقة مقرمشة مخبوزة كل صباح بالزبدة الفرنسية.",
      price: 4.25,
      image: "../assets/images/croissant.jpg",
      tagsEn: ["Baked Today"],
      tagsAr: ["مخبوز اليوم"]
    },
    {
      id: "pistachio-croissant",
      categoryId: "bakery",
      nameEn: "Filled Pastry Croissant",
      nameAr: "كرواسون محشو بالكريمة",
      descEn: "Twice-baked laminated croissant filled with rich praline cream.",
      descAr: "كرواسون مقرمش محشو بكريمة غنية ومخبوز مرتين.",
      price: 6.75,
      image: "../assets/images/pistachio-croissant.jpg",
      tagsEn: ["Contains Nuts", "House Favorite"],
      tagsAr: ["يحتوي على مكسرات", "الأكثر طلباً"]
    },
    {
      id: "brown-butter-cinnamon-roll",
      categoryId: "bakery",
      nameEn: "Warm Cinnamon Brioche Bun",
      nameAr: "سينابون بريوش دافئ",
      descEn: "Soft brioche swirl glazed with brown-butter vanilla bean icing.",
      descAr: "لفائف بريوش هشة بالقرفة مغطاة بكريمة الفانيليا.",
      price: 5.50,
      image: "../assets/images/cinnamon-roll.jpg",
      tagsEn: ["Vegetarian"],
      tagsAr: ["نباتي"]
    },
    {
      id: "basque-burnt-cheesecake",
      categoryId: "bakery",
      nameEn: "Baked Berry Cheesecake",
      nameAr: "تشيزكيك مخبوز بالتوت",
      descEn: "Velvety baked cream cheesecake finished with house berry compote.",
      descAr: "تشيزكيك كريمي مخبوز يقدم مع صوص التوت الطبيعي.",
      price: 7.95,
      image: "../assets/images/cheesecake.jpg",
      tagsEn: ["House Favorite"],
      tagsAr: ["مميز"]
    },

    // Counter Sandwiches
    {
      id: "smoked-turkey-ciabatta",
      categoryId: "sandwiches",
      nameEn: "Smoked Turkey & Cheddar Ciabatta",
      nameAr: "تركي مدخن وشيدر شاباتا",
      descEn: "Toasted ciabatta with smoked turkey, aged cheddar, peppery rocket, and Dijon mayo.",
      descAr: "خبز شاباتا محمص مع تركي مدخن، شيدر معتق، جرجير ومايونيز ديجون.",
      price: 10.50,
      image: "../assets/images/turkey-ciabatta.jpg",
      tagsEn: ["House Favorite"],
      tagsAr: ["الأكثر طلباً"]
    },
    {
      id: "grilled-halloumi-pesto",
      categoryId: "sandwiches",
      nameEn: "Grilled Halloumi & Pesto Panini",
      nameAr: "بانيني حلومي وبيستو",
      descEn: "Seared halloumi cheese, basil pesto, and slow-roasted tomatoes on pressed sourdough.",
      descAr: "جبنة حلومي مشوية مع بيستو الريحان وطماطم مشوية في خبز ساوردو.",
      price: 11.25,
      image: "../assets/images/halloumi-panini.jpg",
      tagsEn: ["Vegetarian"],
      tagsAr: ["نباتي"]
    },
    {
      id: "spicy-chicken-brioche",
      categoryId: "sandwiches",
      nameEn: "Chipotle Chicken Brioche",
      nameAr: "تشيكن شيبوتلي بريوش",
      descEn: "Herb-grilled chicken breast, smoky chipotle aioli, and crisp slaw on toasted brioche.",
      descAr: "دجاج مشوي بالأعشاب مع صوص الشيبوتلي وكول سلو في خبز بريوش.",
      price: 11.95,
      image: "../assets/images/chicken-brioche.jpg",
      tagsEn: ["High Protein"],
      tagsAr: ["غني بالبروتين"]
    },
    {
      id: "roast-beef-focaccia",
      categoryId: "sandwiches",
      nameEn: "Roast Beef & Onion Focaccia",
      nameAr: "روست بيف وبصل مكرمل",
      descEn: "Slow-roasted beef slices, melted provolone, and balsamic onions on rosemary focaccia.",
      descAr: "شرائح روست بيف مع جبنة بروفولون وبصل مكرمل على خبز فوكاشيا.",
      price: 12.50,
      image: "../assets/images/roast-beef-focaccia.jpg",
      tagsEn: ["Chef Special"],
      tagsAr: ["اختيار الشيف"]
    }
  ]
};
