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

    trust1: "✔ Trusted by 100+ Businesses",
    trust2: "✔ Unlimited Support",
    trust3: "✔ 100% Satisfaction Guarantee",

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
    aboutTitle: "Design that makes your brand look stronger",
    aboutSubtitle:
      "We create modern visual content that helps brands appear more professional, memorable, and ready to grow online.",
    aboutText:
      "Webllr is a modern design studio specialized in social media content and visual identity for businesses. We help brands look more professional, attractive, and memorable across digital platforms.",
    aboutText2:
      "Our goal is to turn simple ideas into clean, modern visuals that help businesses build trust, improve their online presence, and stand out from competitors.",

    packagesTag: "Packages",
    packagesTitle: "Choose the package that fits your needs",
    priceStartsFrom: "Starts from",
    starterPrice: "$69",
    growthPrice: "$129",
    businessPrice: "$199",

    basicTitle: "Starter Package",
    basic1: "6 Social Media Post Designs",
    basic2: "Clean & Professional Style",
    basic3: "2 Revisions per design",
    basic4: "Optimized for Instagram & Facebook",
    basic5: "Delivery in 48 Hours",

    proTitle: "Growth Package",
    pro1: "12 Social Media Post Designs",
    pro2: "Multiple Design Styles",
    pro3: "4 Revisions per design",
    pro4: "Caption Suggestions",
    pro5: "Delivery in 48 Hours",

    premiumTitle: "Business Package",
    premium1: "20 Social Media Post Designs",
    premium2: "Premium Creative Concepts",
    premium3: "7 Revisions",
    premium4: "Priority delivery",
    premium5: "Caption Suggestions",
    premium6: "Source Files",

    popularBadge: "Best Value",
    getStarted: "Get Started",

    addonsTag: "Add-ons",
    addonsTitle: "Enhance Your Package",
    addon1Title: "Logo Design",
    addon1Text: "Professional logo for your brand",
    addon1Price: "+$70",
    addon2Title: "Brand Colors + Fonts",
    addon2Text: "Complete visual brand style",
    addon2Price: "+$59",
    addon3Title: "Extra 5 Posts",
    addon3Text: "Add more social media content",
    addon3Price: "+$35",
    addon4Title: "24H Delivery",
    addon4Text: "Get your designs faster",
    addon4Price: "+$25",
    addAddon: "Add Add-on",

    portfolioTag: "Portfolio",
    portfolioTitle: "Some of our design work",
    portfolio1Title: "Restaurant Promotion Post",
    portfolio2Title: "Gym Promotion Post",
    portfolio3Title: "Coffee Shop Promotion Post",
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

    trust1: "✔ موثوق من قبل أكثر من 100 شركة",
    trust2: "✔ دعم غير محدود",
    trust3: "✔ ضمان رضا 100٪",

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

    temporaryContact: "رقم التواصل:",

    floating1Title: "إبداعي",
    floating1Text: "تصاميم سوشال ميديا حديثة تساعد علامتك التجارية على التميز.",
    floating2Title: "بسيط",
    floating2Text: "تنسيق نظيف وتسلسل بصري قوي وهوية جذابة.",
    floating3Title: "احترافي",
    floating3Text: "هوية بصرية تبني الثقة وترفع قيمة نشاطك التجاري.",

    aboutTag: "من نحن",
    aboutTitle: "تصميم يرفع قوة علامتك التجارية",
    aboutSubtitle:
      "نصنع محتوى بصريًا حديثًا يساعد العلامات التجارية على الظهور بشكل أكثر احترافية، وأكثر ثباتًا في الذاكرة، وأكثر جاهزية للنمو عبر الإنترنت.",
    aboutText:
      "Webllr هو استوديو تصميم حديث متخصص في محتوى السوشال ميديا والهوية البصرية للشركات. نحن نساعد العلامات التجارية على الظهور بشكل أكثر احترافية وجاذبية وثباتًا في الذاكرة عبر المنصات الرقمية.",
    aboutText2:
      "هدفنا هو تحويل الأفكار البسيطة إلى تصاميم نظيفة وحديثة تساعد الشركات على بناء الثقة، وتحسين حضورها الرقمي، والتميّز عن المنافسين.",

    packagesTag: "الباقات",
    packagesTitle: "اختر الباقة التي تناسب احتياجاتك",
    priceStartsFrom: "تبدأ من",
    starterPrice: "$69",
    growthPrice: "$129",
    businessPrice: "$199",

    basicTitle: "باقة البداية",
    basic1: "6 تصاميم بوستات للسوشال ميديا",
    basic2: "ستايل نظيف واحترافي",
    basic3: "تعديلان لكل تصميم",
    basic4: "مهيأة لإنستغرام وفيسبوك",
    basic5: "التسليم خلال 48 ساعة",

    proTitle: "باقة النمو",
    pro1: "12 تصميم بوستات للسوشال ميديا",
    pro2: "أنماط تصميم متعددة",
    pro3: "4 تعديلات لكل تصميم",
    pro4: "اقتراحات للكابشن",
    pro5: "التسليم خلال 48 ساعة",

    premiumTitle: "باقة الأعمال",
    premium1: "20 تصميم بوستات للسوشال ميديا",
    premium2: "أفكار تصميم إبداعية احترافية",
    premium3: "7 تعديلات",
    premium4: "تسليم بأولوية",
    premium5: "اقتراحات للكابشن",
    premium6: "الملفات المصدرية",

    popularBadge: "أفضل قيمة",
    getStarted: "ابدأ الآن",

    addonsTag: "الإضافات",
    addonsTitle: "طوّر باقتك",
    addon1Title: "تصميم لوجو",
    addon1Text: "شعار احترافي لعلامتك التجارية",
    addon1Price: "+$70",
    addon2Title: "ألوان وخطوط العلامة التجارية",
    addon2Text: "ستايل بصري متكامل للعلامة التجارية",
    addon2Price: "+$59",
    addon3Title: "5 بوستات إضافية",
    addon3Text: "أضف المزيد من محتوى السوشال ميديا",
    addon3Price: "+$35",
    addon4Title: "تسليم خلال 24 ساعة",
    addon4Text: "احصل على تصاميمك بشكل أسرع",
    addon4Price: "+$25",
    addAddon: "أضف إضافة",

    portfolioTag: "الأعمال",
    portfolioTitle: "بعض من أعمالنا التصميمية",
    portfolio1Title: "بوست ترويجي للمطاعم",
    portfolio2Title: "بوست ترويجي للجيم",
    portfolio3Title: "بوست ترويجي لكوفي شوب",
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

    trust1: "✔ 100'den Fazla İşletme Tarafından Güveniliyor",
    trust2: "✔ Sınırsız Destek",
    trust3: "✔ %100 Memnuniyet Garantisi",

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
    aboutTitle: "Markanızı daha güçlü gösteren tasarım",
    aboutSubtitle:
      "Markaların internette daha profesyonel, daha akılda kalıcı ve büyümeye daha hazır görünmesine yardımcı olan modern görsel içerikler üretiyoruz.",
    aboutText:
      "Webllr, işletmeler için sosyal medya içerikleri ve görsel kimlik alanında uzmanlaşmış modern bir tasarım stüdyosudur. Markaların dijital platformlarda daha profesyonel, dikkat çekici ve akılda kalıcı görünmesine yardımcı oluyoruz.",
    aboutText2:
      "Hedefimiz, basit fikirleri işletmelerin güven oluşturmasına, çevrimiçi görünürlüğünü güçlendirmesine ve rakiplerinden ayrışmasına yardımcı olan temiz ve modern görsellere dönüştürmektir.",

    packagesTag: "Paketler",
    packagesTitle: "İhtiyacınıza uygun paketi seçin",
    priceStartsFrom: "Başlangıç fiyatı",
    starterPrice: "$69",
    growthPrice: "$129",
    businessPrice: "$199",

    basicTitle: "Başlangıç Paketi",
    basic1: "6 Sosyal Medya Post Tasarımı",
    basic2: "Temiz ve Profesyonel Stil",
    basic3: "Her tasarım için 2 revizyon",
    basic4: "Instagram ve Facebook için optimize edildi",
    basic5: "48 Saat İçinde Teslim",

    proTitle: "Büyüme Paketi",
    pro1: "12 Sosyal Medya Post Tasarımı",
    pro2: "Birden Fazla Tasarım Stili",
    pro3: "Her tasarım için 4 revizyon",
    pro4: "Açıklama Önerileri",
    pro5: "48 Saat İçinde Teslim",

    premiumTitle: "İşletme Paketi",
    premium1: "20 Sosyal Medya Post Tasarımı",
    premium2: "Premium Yaratıcı Tasarım Konseptleri",
    premium3: "7 Revizyon",
    premium4: "Öncelikli teslimat",
    premium5: "Açıklama Önerileri",
    premium6: "Kaynak Dosyaları",

    popularBadge: "En Avantajlı",
    getStarted: "Hemen Başla",

    addonsTag: "Ek Hizmetler",
    addonsTitle: "Paketinizi Geliştirin",
    addon1Title: "Logo Tasarımı",
    addon1Text: "Markanız için profesyonel logo",
    addon1Price: "+$70",
    addon2Title: "Marka Renkleri + Yazı Tipleri",
    addon2Text: "Tam görsel marka stili",
    addon2Price: "+$59",
    addon3Title: "Ekstra 5 Post",
    addon3Text: "Daha fazla sosyal medya içeriği ekleyin",
    addon3Price: "+$35",
    addon4Title: "24 Saatte Teslim",
    addon4Text: "Tasarımlarınızı daha hızlı alın",
    addon4Price: "+$25",
    addAddon: "Ek Hizmet Ekle",

    portfolioTag: "Portföy",
    portfolioTitle: "Tasarım çalışmalarımızdan bazıları",
    portfolio1Title: "Restoran Tanıtım Postu",
    portfolio2Title: "Spor Salonu Tanıtım Postu",
    portfolio3Title: "Kahve Dükkanı Tanıtım Postu",
    portfolio5Title: "Emlak Tanıtım Postu",
    portfolio6Title: "Moda / Giyim Tanıtım Postu",
    portfolio7Title: "İndirim / Kampanya Tanıtım Postu",
    bookNow: "Şimdi Rezervasyon Yap",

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

// Lightbox
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const portfolioImages = document.querySelectorAll(".portfolio-image");
const closeBtn = document.querySelector(".lightbox-close");
const prevBtn = document.querySelector(".lightbox-arrow.left");
const nextBtn = document.querySelector(".lightbox-arrow.right");

let currentIndex = 0;

portfolioImages.forEach((img, index) => {
  img.addEventListener("click", () => {
    lightbox.style.display = "flex";
    lightboxImg.src = img.src;
    currentIndex = index;
  });
});

closeBtn.addEventListener("click", () => {
  lightbox.style.display = "none";
});

lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) {
    lightbox.style.display = "none";
  }
});

prevBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  currentIndex = (currentIndex - 1 + portfolioImages.length) % portfolioImages.length;
  lightboxImg.src = portfolioImages[currentIndex].src;
});

nextBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  currentIndex = (currentIndex + 1) % portfolioImages.length;
  lightboxImg.src = portfolioImages[currentIndex].src;
});

document.addEventListener("keydown", (e) => {
  if (lightbox.style.display === "flex") {
    if (e.key === "Escape") {
      lightbox.style.display = "none";
    }
    if (e.key === "ArrowLeft") {
      currentIndex = (currentIndex - 1 + portfolioImages.length) % portfolioImages.length;
      lightboxImg.src = portfolioImages[currentIndex].src;
    }
    if (e.key === "ArrowRight") {
      currentIndex = (currentIndex + 1) % portfolioImages.length;
      lightboxImg.src = portfolioImages[currentIndex].src;
    }
  }
});