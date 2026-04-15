const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const revealElements = document.querySelectorAll(".reveal");
const langButtons = document.querySelectorAll(".lang-btn");

const translations = {
  en: {
    navAbout: "About Us",
    navPackages: "Packages",
    navAddons: "Add-ons",
    navPortfolio: "Portfolio",
    navContact: "Contact",

    heroBadge: "Creative Design Studio",
    heroTitle: "Modern Design Services for Your Brand",
    heroDesc:
      "Webllr helps businesses stand out online with clean, modern, and professional design solutions for social media and brand identity.",
    heroCta: "Start Your Design Today",
    heroSecondaryCta: "Explore Packages",

    proofOneValue: "Fast",
    proofOneText: "Delivery",
    proofTwoValue: "Modern",
    proofTwoText: "Visual Style",
    proofThreeValue: "Brand",
    proofThreeText: "Focused Design",

    temporaryContact: "Temporary Contact:",

    floating1Title: "Creative",
    floating1Text: "Modern social media visuals that make your brand stand out.",
    floating2Title: "Minimal",
    floating2Text: "Clean layouts, strong hierarchy, and attractive design systems.",
    floating3Title: "Professional",
    floating3Text: "Visual identity that builds trust and elevates your business.",

    aboutTag: "About Us",
    aboutTitle: "We create visuals that elevate brands",
    aboutText:
      "Webllr is a modern design company specialized in social media content design and visual identity for businesses. We help brands appear more professional, attractive, and memorable across digital platforms.",

    packagesTag: "Packages",
    packagesTitle: "Choose the package that fits your needs",
    priceStartsFrom: "Starts from",
    basicPrice: "$49",
    proPrice: "$89",
    premiumPrice: "$139",

    basicTitle: "Basic Package",
    basic1: "6 Social Media Post Designs",
    basic2: "Clean & Professional Design Style",
    basic3: "1 Revision per design",
    basic4: "Delivery in 48 Hours",

    proTitle: "Pro Package",
    pro1: "12 Social Media Post Designs",
    pro2: "Multiple design styles",
    pro3: "Up to 3 revisions",
    pro4: "Delivery in 48 Hours",

    premiumTitle: "Premium Package",
    premium1: "20 Social Media Post Designs",
    premium2: "Premium & creative design concepts",
    premium3: "7 revisions",
    premium4: "Priority delivery",

    popularBadge: "Best Value",
    getStarted: "Get Started",

    addonsTag: "Add-ons",
    addonsTitle: "Enhance Your Package",
    addon1Title: "Logo Design",
    addon1Text: "Professional logo for your brand",
    addon1Price: "+$49",
    addon2Title: "Brand Colors + Fonts",
    addon2Text: "Complete visual brand style",
    addon2Price: "+$39",
    addon3Title: "Extra 5 Posts",
    addon3Text: "Add more social media content",
    addon3Price: "+$25",
    addon4Title: "24H Delivery",
    addon4Text: "Get your designs faster",
    addon4Price: "+$20",
    addAddon: "Add Add-on",

    portfolioTag: "Portfolio",
    portfolioTitle: "Some of our design work",
    portfolio1Title: "Restaurant Promotion Post",
    portfolio2Title: "Gym Promotion Post",
    portfolio3Title: "Coffee Shop Promotion Post",
    portfolio4Title: "Fashion / Clothing",
    portfolio5Title: "Real Estate Promotion Post",
    portfolio6Title: "Fashion / Clothing Promotion Post",
    portfolio7Title: "Sale Discount Promotion Post",
    bookNow: "Book Now",

    contactTag: "Contact",
    contactTitle: "Ready to start your next design project?",
    contactText:
      "Contact Webllr today and let’s build a modern visual presence for your brand.",
    contactCta: "Contact Now: +31684957550",

    footerText: "Copyright 2024"
  },

  ar: {
    navAbout: "من نحن",
    navPackages: "الباقات",
    navAddons: "الإضافات",
    navPortfolio: "الأعمال",
    navContact: "تواصل",

    heroBadge: "استوديو تصميم إبداعي",
    heroTitle: "خدمات تصميم حديثة ترفع قيمة علامتك التجارية",
    heroDesc:
      "تساعد Webllr الشركات على الظهور بشكل احترافي وجذاب عبر الإنترنت من خلال تصاميم حديثة ونظيفة للسوشال ميديا والهوية البصرية.",
    heroCta: "ابدأ تصميمك الآن",
    heroSecondaryCta: "استعرض الباقات",

    proofOneValue: "سريع",
    proofOneText: "في التسليم",
    proofTwoValue: "حديث",
    proofTwoText: "في الأسلوب",
    proofThreeValue: "مبني",
    proofThreeText: "على قوة العلامة",

    temporaryContact: "رقم التواصل :",

    floating1Title: "إبداعي",
    floating1Text: "تصاميم سوشال ميديا حديثة تساعد علامتك التجارية على التميز.",
    floating2Title: "بسيط",
    floating2Text: "تنسيق نظيف وتسلسل بصري قوي وهوية جذابة.",
    floating3Title: "احترافي",
    floating3Text: "هوية بصرية تبني الثقة وترفع قيمة نشاطك التجاري.",

    aboutTag: "من نحن",
    aboutTitle: "نصنع تصاميم ترفع قيمة العلامات التجارية",
    aboutText:
      "Webllr هي شركة تصميم حديثة متخصصة في تصميم محتوى السوشال ميديا والهوية البصرية للشركات، حيث نساعد العلامات التجارية على الظهور بشكل احترافي وجذاب ولافت عبر المنصات الرقمية.",

    packagesTag: "الباقات",
    packagesTitle: "اختر الباقة المناسبة لاحتياجك",
    priceStartsFrom: "تبدأ من",
    basicPrice: "$49",
    proPrice: "$89",
    premiumPrice: "$139",

    basicTitle: "الباقة الأساسية",
    basic1: "6 تصاميم سوشال ميديا",
    basic2: "تصميم احترافي موحد",
    basic3: "تعديل واحد لكل تصميم",
    basic4: "التسليم خلال 48 ساعة",

    proTitle: "باقة برو",
    pro1: "12 تصميم سوشال ميديا",
    pro2: "تنوع بالتصاميم",
    pro3: "3 تعديلات",
    pro4: "التسليم خلال 48 ساعة",

    premiumTitle: "الباقة المميزة",
    premium1: "20 تصميم سوشال ميديا",
    premium2: "تصاميم احترافية متنوعة",
    premium3: "7 تعديلات",
    premium4: "تسليم سريع وأولوية بالتنفيذ",

    popularBadge: "الأفضل قيمة",
    getStarted: "ابدأ الآن",

    addonsTag: "الإضافات",
    addonsTitle: "طوّر باقتك بإضافات قوية",
    addon1Title: "تصميم لوجو",
    addon1Text: "شعار احترافي لعلامتك التجارية",
    addon1Price: "+$49",
    addon2Title: "ألوان وخطوط الهوية",
    addon2Text: "ستايل بصري متكامل للبراند",
    addon2Price: "+$39",
    addon3Title: "5 تصاميم إضافية",
    addon3Text: "محتوى أكثر للسوشال ميديا",
    addon3Price: "+$25",
    addon4Title: "تسليم خلال 24 ساعة",
    addon4Text: "احصل على التصاميم بشكل أسرع",
    addon4Price: "+$20",
    addAddon: "إضافة الخدمة",

    portfolioTag: "الأعمال",
    portfolioTitle: "بعض من أعمالنا التصميمية",
    portfolio1Title: "بوست ترويجي للمطاعم",
    portfolio2Title: "بوست ترويجي للجيم",
    portfolio3Title: "بوست ترويجي لكوفي شوب",
    portfolio4Title: "الأزياء / الملابس",
    portfolio5Title: "بوست ترويجي للعقارات",
    portfolio6Title: "بوست ترويجي للأزياء / الملابس",
    portfolio7Title: "بوست ترويجي للخصومات",
    bookNow: "احجز الآن",

    contactTag: "تواصل",
    contactTitle: "جاهز تبدأ مشروعك التصميمي القادم؟",
    contactText:
      "تواصل مع Webllr اليوم ودعنا نبني حضورًا بصريًا حديثًا وقويًا لعلامتك التجارية.",
    contactCta: "تواصل الآن: +31684957550",

    footerText: "جميع الحقوق محفوظة 2024"
  },

  tr: {
    navAbout: "Hakkımızda",
    navPackages: "Paketler",
    navAddons: "Ek Hizmetler",
    navPortfolio: "Portföy",
    navContact: "İletişim",

    heroBadge: "Yaratıcı Tasarım Stüdyosu",
    heroTitle: "Markanız İçin Modern Tasarım Hizmetleri",
    heroDesc:
      "Webllr, sosyal medya ve marka kimliği için temiz, modern ve profesyonel tasarım çözümleriyle işletmelerin internette öne çıkmasına yardımcı olur.",
    heroCta: "Tasarımına Hemen Başla",
    heroSecondaryCta: "Paketleri İncele",

    proofOneValue: "Hızlı",
    proofOneText: "Teslimat",
    proofTwoValue: "Modern",
    proofTwoText: "Görsel Stil",
    proofThreeValue: "Marka",
    proofThreeText: "Odaklı Tasarım",

    temporaryContact: "Geçici İletişim:",

    floating1Title: "Yaratıcı",
    floating1Text: "Markanızı öne çıkaran modern sosyal medya görselleri.",
    floating2Title: "Minimal",
    floating2Text: "Temiz düzenler, güçlü hiyerarşi ve çekici tasarım sistemleri.",
    floating3Title: "Profesyonel",
    floating3Text: "Güven oluşturan ve işinizi yükselten görsel kimlik.",

    aboutTag: "Hakkımızda",
    aboutTitle: "Markaları yükselten görseller tasarlıyoruz",
    aboutText:
      "Webllr, işletmeler için sosyal medya içerik tasarımı ve görsel kimlik alanında uzmanlaşmış modern bir tasarım şirketidir. Markaların dijital platformlarda daha profesyonel, çekici ve akılda kalıcı görünmesine yardımcı oluruz.",

    packagesTag: "Paketler",
    packagesTitle: "İhtiyacınıza uygun paketi seçin",
    priceStartsFrom: "Başlangıç fiyatı",
    basicPrice: "$49",
    proPrice: "$89",
    premiumPrice: "$139",

    basicTitle: "Basic Paket",
    basic1: "6 adet Sosyal Medya Post Tasarımı",
    basic2: "Temiz ve profesyonel tasarım stili",
    basic3: "Her tasarım için 1 revizyon",
    basic4: "48 saat içinde teslim",

    proTitle: "Pro Paket",
    pro1: "12 adet Sosyal Medya Post Tasarımı",
    pro2: "Farklı tasarım stilleri",
    pro3: "3 revizyona kadar",
    pro4: "48 saat içinde teslim",

    premiumTitle: "Premium Paket",
    premium1: "20 adet Sosyal Medya Post Tasarımı",
    premium2: "Premium ve yaratıcı tasarım konseptleri",
    premium3: "7 revizyon",
    premium4: "Öncelikli teslimat",

    popularBadge: "En İyi Değer",
    getStarted: "Hemen Başla",

    addonsTag: "Ek Hizmetler",
    addonsTitle: "Paketinizi Güçlendirin",
    addon1Title: "Logo Tasarımı",
    addon1Text: "Markanız için profesyonel logo",
    addon1Price: "+$49",
    addon2Title: "Marka Renkleri + Fontlar",
    addon2Text: "Tam görsel marka stili",
    addon2Price: "+$39",
    addon3Title: "Ekstra 5 Post",
    addon3Text: "Daha fazla sosyal medya içeriği",
    addon3Price: "+$25",
    addon4Title: "24 Saatte Teslim",
    addon4Text: "Tasarımlarınızı daha hızlı alın",
    addon4Price: "+$20",
    addAddon: "Ekle",

    portfolioTag: "Portföy",
    portfolioTitle: "Tasarım çalışmalarımızdan bazıları",
    portfolio1Title: "Restorant Tanıtım Postu",
    portfolio2Title: "Spor Salonu Tanıtım Postu",
    portfolio3Title: "Kahve Dükkanı Tanıtım Postu",
    portfolio5Title: "Emlak Tanıtım Postu",
    portfolio6Title: "Moda / Giyim Tanıtım Postu",
    portfolio7Title: "İndirim / Kampanya Tanıtım Postu",
    bookNow: "Book Now",

    contactTag: "İletişim",
    contactTitle: "Bir sonraki tasarım projenize hazır mısınız?",
    contactText:
      "Webllr ile bugün iletişime geçin ve markanız için modern bir görsel kimlik oluşturalım.",
    contactCta: "Şimdi İletişime Geç: +31684957550",

    footerText: "Telif Hakkı 2024"
  }
};

// Mobile menu
menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

// Close mobile menu on click
document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("active");
  });
});

// Scroll reveal
const revealOnScroll = () => {
  const windowHeight = window.innerHeight;

  revealElements.forEach((element) => {
    const elementTop = element.getBoundingClientRect().top;
    const revealPoint = 100;

    if (elementTop < windowHeight - revealPoint) {
      element.classList.add("active");
    }
  });
};

window.addEventListener("scroll", revealOnScroll);
window.addEventListener("load", revealOnScroll);

// Language switch
function setLanguage(lang) {
  const elements = document.querySelectorAll("[data-i18n]");
  const html = document.documentElement;

  elements.forEach((element) => {
    const key = element.getAttribute("data-i18n");
    if (translations[lang] && Object.prototype.hasOwnProperty.call(translations[lang], key)) {
      element.textContent = translations[lang][key];
    }
  });

  if (lang === "ar") {
    html.lang = "ar";
    html.dir = "rtl";
  } else if (lang === "tr") {
    html.lang = "tr";
    html.dir = "ltr";
  } else {
    html.lang = "en";
    html.dir = "ltr";
  }

  langButtons.forEach((button) => {
    button.classList.toggle("active", button.dataset.lang === lang);
  });

  localStorage.setItem("webllr-language", lang);
}

langButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const selectedLang = button.dataset.lang;
    setLanguage(selectedLang);
  });
});

const savedLanguage = localStorage.getItem("webllr-language") || "en";
setLanguage(savedLanguage);