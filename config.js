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

  /* --- الأقسام --- */
  categories: [
    { id: "sharia",     name: "التفسير والعلوم الشرعية" },
    { id: "languages",  name: "تعليم اللغات" },
    { id: "coloring",   name: "كتب التلوين" },
    { id: "production", name: "الإنتاج والمونتاج" }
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
      price: 150,   /* ← 150 جنيه */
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
      price: null,  /* ← حط السعر هنا */
      cover: "cover-english-steps.jpg",
      flag: ""
    },
    {
      id: "coloring-kids",
      slug: "coloring-kids",
      category: "coloring",
      title: "أشكال وألوان",
      line: "الحروف والأرقام والحيوانات والأشكال، في كتاب تلوين للأطفال.",
      pages: 112,
      price: null,  /* ← حط السعر هنا */
      cover: "cover-coloring-kids.jpg",
      flag: ""
    },
    {
      id: "coloring-adults",
      slug: "coloring-adults",
      category: "coloring",
      title: "زخارف",
      line: "مئة زخرفة هندسية إسلامية للتلوين، للكبار.",
      pages: 101,
      price: null,  /* ← حط السعر هنا */
      cover: "cover-coloring-adults.jpg",
      flag: ""
    }
  ]
};
