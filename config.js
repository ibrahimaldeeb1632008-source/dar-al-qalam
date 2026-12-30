/* ============================================================
   دار القلم — ملف الإعدادات الوحيد
   ------------------------------------------------------------
   كل حاجة بتتغير من هنا: الأسعار، أرقام الواتساب وفودافون كاش،
   وعناوين الكتب ووصفها. عدّل الرقم وبس — الموقع كله هيقرأ من هنا.
   ============================================================ */

window.DAR_AL_QALAM = {

  /* --- أرقام الطلب --- */
  whatsapp: "201004796054",          // بصيغة دولية: كود مصر 20 وبعدها الرقم بدون 0
  whatsappDisplay: "0100 479 6054",  // زي ما بيتكتب في الشاشة
  vodafoneCash: "01004796054",       // رقم فودافون كاش للتحويل

  currency: "ج.م",
  format: "PDF",

  /* --- العرض --- */
  offer: {
    single: 100,
    multi: 50,
    text: "الكتاب بـ100 ج.م — والكتاب بـ50 ج.م لو طلبت أكتر من واحد",
    short: "ولو طلبت أكتر من كتاب، الكتاب بـ50 ج.م"
  },

  /* --- الأقسام --- */
  categories: [
    { id: "sharia",      name: "التفسير والعلوم الشرعية" },
    { id: "languages",   name: "تعليم اللغات" },
    { id: "programming", name: "البرمجة" },
    { id: "production",  name: "الإنتاج والمونتاج" },
    { id: "coloring",    name: "كتب التلوين" }
  ],

  /* --- الكتب ---
     price: السعر بالجنيه. لو سيبتها null هيظهر «يُعلَن قريبًا».
     pages: عدد الصفحات الحقيقي.
     cover: مسار صورة الغلاف.
  ------------------------------------------------ */
  books: [
    {
      id: "qabl-alkhalq",
      slug: "qabl-alkhalq",
      category: "sharia",
      title: "قبل الخلق",
      line: "رحلة في خلق السماوات والأرض كما جاء في القرآن الكريم، من الفيلم الوثائقي إلى الكتاب.",
      pages: 241,
      price: 100,
      cover: "cover-qabl-alkhalq.jpg",
      flag: "الكتاب الرئيسي"
    },
    {
      id: "english-steps",
      slug: "english-steps",
      category: "languages",
      title: "خطوات في الإنجليزية",
      line: "عشرون درسًا لبناء الكلمة والجملة، للناطقين بالعربية.",
      pages: 106,
      price: 100,
      cover: "cover-english-steps.jpg",
      flag: ""
    },
    {
      id: "python",
      slug: "python",
      category: "programming",
      title: "البرمجة بلغة بايثون",
      line: "بايثون بالعربي: من الصفر إلى الاحتراف.",
      pages: 297,
      price: 100,
      cover: "cover-python.jpg",
      flag: ""
    },
    {
      id: "cpp",
      slug: "cpp",
      category: "programming",
      title: "البرمجة بلغة سي بلس بلس",
      line: "سي بلس بلس بالعربي: من الصفر إلى الاحتراف.",
      pages: 327,
      price: 100,
      cover: "cover-cpp.jpg",
      flag: ""
    },
    {
      id: "montage",
      slug: "montage",
      category: "production",
      title: "المونتاج",
      line: "دليل عملي لتحرير الفيديو: القرار، والإيقاع، والصوت، واللون، والتسليم.",
      pages: 24,
      price: 100,
      cover: "cover-montage.jpg",
      flag: ""
    },
    {
      id: "screenwriting",
      slug: "screenwriting",
      category: "production",
      title: "الكتابة للشاشة",
      line: "دليل السيناريو، مع فيلم قصير كامل مطبوع بالتنسيق المهني.",
      pages: 22,
      price: 100,
      cover: "cover-screenwriting.jpg",
      flag: ""
    },
    {
      id: "zarf",
      slug: "zarf",
      category: "coloring",
      title: "زخارف ونور",
      line: "مئة زخرفة هندسية إسلامية للتلوين، للكبار.",
      pages: 101,
      price: 100,
      cover: "cover-zarf.jpg",
      flag: ""
    },
    {
      id: "kids",
      slug: "kids",
      category: "coloring",
      title: "أشكال وألوان",
      line: "الحروف والأرقام والحيوانات والأشكال، في كتاب تلوين للأطفال.",
      pages: 112,
      price: 100,
      cover: "cover-kids.jpg",
      flag: ""
    }
  ]
};
