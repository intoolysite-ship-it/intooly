export type SearchTool = {
  name: string;
  href: string;
  keywords: string[];
};

export const SEARCH_TOOLS: SearchTool[] = [
  // أدوات الصور
  { name: "قارئ بيانات الصور EXIF", href: "/tools/exif-viewer", keywords: ["exif", "image metadata", "بيانات الصورة", "معلومات الصورة"] },
  { name: "تحويل HEIC إلى JPG", href: "/tools/heic-to-jpg", keywords: ["heic to jpg", "heic converter", "تحويل heic"] },
  { name: "مولّد لوحات الألوان", href: "/tools/color-palette-generator", keywords: ["color palette", "palette generator", "ألوان"] },
  { name: "استخراج الألوان من الصور", href: "/tools/image-color-picker", keywords: ["image color picker", "extract colors", "استخراج لون"] },
  { name: "تحويل الصور إلى نص", href: "/tools/convert-image-to-text", keywords: ["image to text", "ocr", "استخراج النص من الصورة"] },
  { name: "إزالة خلفية الصور", href: "/tools/background-remover", keywords: ["background remover", "remove background", "حذف الخلفية"] },
  { name: "إزالة الأشياء من الصور", href: "/tools/magic-eraser", keywords: ["magic eraser", "magic-eraser", "object remover", "remove objects", "إزالة الأشياء من الصور", "تحرير الصورة", "تحرير صور", "تحرير الصور", "الممحاة السحرية", "برنامج إزالة الأشياء من الصور", "ازالة العنصر من الصور"] },
  { name: "ضغط الصور", href: "/tools/image-compressor", keywords: ["image compressor", "compress image", "تقليل حجم الصور"] },
  { name: "استوديو صور المنتجات", href: "/tools/product-photo-studio", keywords: ["product photo studio", "product photography", "صور المنتجات"] },
  { name: "قص الصور", href: "/tools/image-cropper", keywords: ["image cropper", "crop image", "اقتطاع الصور"] },
  { name: "تحويل صيغ الصور", href: "/tools/image-converter", keywords: ["image converter", "jpg png webp", "تحويل الصور"] },
  { name: "تغيير حجم الصور", href: "/tools/image-resizer", keywords: ["image resizer", "resize image", "تكبير تصغير الصور"] },

  // أدوات الفيديو
  { name: "تنزيل فيديوهات تيك توك", href: "/tools/tiktok-downloader", keywords: ["tiktok downloader", "download tiktok", "تحميل تيك توك"] },
  { name: "قص الفيديو", href: "/tools/video-trimmer", keywords: ["video trimmer", "trim video", "تقطيع الفيديو"] },
  { name: "ضغط الفيديو", href: "/tools/video-compressor", keywords: ["video compressor", "compress video", "تقليل حجم الفيديو"] },
  { name: "تحويل صيغ الفيديو", href: "/tools/video-converter", keywords: ["video converter", "convert video", "محول الفيديو"] },
  { name: "تحويل الفيديو إلى صوت", href: "/tools/video-to-audio", keywords: ["video to audio", "extract audio", "استخراج الصوت"] },
  { name: "تحويل الفيديو إلى GIF", href: "/tools/video-to-gif", keywords: ["video to gif", "gif converter", "صنع gif"] },
  { name: "صانع الصور المصغرة للفيديو", href: "/tools/video-thumbnail-maker", keywords: ["video thumbnail maker", "thumbnail creator", "صور مصغرة"] },

  // أدوات PDF والمستندات
  { name: "دمج PDF", href: "/tools/merge-pdf", keywords: ["merge pdf", "combine pdf", "جمع ملفات pdf"] },
  { name: "تقسيم PDF", href: "/tools/split-pdf", keywords: ["split pdf", "separate pdf", "تجزئة pdf"] },
  { name: "ضغط PDF", href: "/tools/compress-pdf", keywords: ["compress pdf", "pdf compressor", "تقليل حجم pdf"] },
  { name: "تدوير PDF", href: "/tools/rotate-pdf", keywords: ["rotate pdf", "pdf rotation", "تدوير صفحات pdf"] },
  { name: "تحويل الصور إلى PDF", href: "/tools/jpg-to-pdf", keywords: ["jpg to pdf", "image to pdf", "صور إلى pdf"] },
  { name: "تحويل PDF إلى JPG", href: "/tools/pdf-to-jpg", keywords: ["pdf to jpg", "pdf to image", "تحويل pdf لصورة"] },
  { name: "تحويل Word إلى PDF", href: "/tools/word-to-pdf", keywords: ["word to pdf", "docx to pdf", "تحويل وورد"] },
  { name: "حذف صفحات PDF", href: "/tools/delete-pdf-pages", keywords: ["delete pdf pages", "remove pdf pages", "مسح صفحات"] },
  { name: "استخراج صفحات PDF", href: "/tools/extract-pdf-pages", keywords: ["extract pdf pages", "pdf page extractor", "استخراج صفحات"] },
  { name: "تنظيم PDF", href: "/tools/organize-pdf", keywords: ["organize pdf", "rearrange pdf pages", "ترتيب صفحات pdf"] },
  { name: "إضافة علامة مائية إلى PDF", href: "/tools/watermark-pdf", keywords: ["watermark pdf", "add watermark", "علامة مائية"] },
  { name: "تحويل PDF إلى Word", href: "/tools/pdf-to-word", keywords: ["pdf to word", "pdf to docx", "تحويل إلى وورد"] },
  { name: "تحويل PDF إلى Excel", href: "/tools/pdf-to-excel", keywords: ["pdf to excel", "pdf to xlsx", "تحويل إلى اكسل"] },
  { name: "تحويل PDF إلى PowerPoint", href: "/tools/pdf-to-ppt", keywords: ["pdf to powerpoint", "pdf to ppt", "تحويل إلى بوربوينت"] },
  { name: "توقيع PDF", href: "/tools/sign-pdf", keywords: ["sign pdf", "pdf signature", "التوقيع الإلكتروني"] },
  { name: "حماية PDF بكلمة مرور", href: "/tools/protect-pdf", keywords: ["protect pdf", "password protect pdf", "قفل pdf"] },
  { name: "إزالة كلمة مرور PDF", href: "/tools/unlock-pdf", keywords: ["unlock pdf", "remove pdf password", "فك حماية pdf"] },
  { name: "تحويل JPG إلى Word واستخراج النص OCR", href: "/tools/jpg-to-word", keywords: ["jpg to word", "image to word", "ocr", "تحويل صورة إلى وورد"] },

  // أدوات الصوت
  { name: "قص الأغاني", href: "/tools/song-cutter", keywords: ["song cutter", "cut songs", "تقطيع الأغاني"] },
  { name: "قص ودمج الملفات الصوتية", href: "/tools/audio-trimmer", keywords: ["audio trimmer", "audio cutter", "قص الصوت", "دمج الصوت"] },
  { name: "تحويل الصوت إلى نص", href: "/tools/audio-to-text", keywords: ["audio to text", "speech to text", "transcription", "تفريغ صوتي"] },

  // أدوات SEO والإنتاجية
  { name: "فاحص الروابط المعطلة", href: "/tools/broken-link-checker", keywords: ["broken link checker", "check broken links", "فحص الروابط"] },
  { name: "مولّد الكلمات المفتاحية", href: "/tools/keyword-generator", keywords: ["keyword generator", "keywords", "اقتراح كلمات مفتاحية"] },
  { name: "عدّاد الكلمات", href: "/tools/word-counter", keywords: ["word counter", "count words", "حساب الكلمات"] },
  { name: "أداة Meta Tags", href: "/tools/seo-meta-tags", keywords: ["meta tags generator", "seo meta tags", "ميتا تاج"] },
  { name: "فاحص SEO", href: "/tools/seo-checker", keywords: ["seo checker", "website seo analysis", "تحليل السيو"] },
  { name: "قارئ الباركود", href: "/tools/barcode-reader", keywords: ["barcode reader", "scan barcode", "قراءة باركود"] },
  { name: "مولّد QR Code", href: "/tools/qr-generator", keywords: ["qr code generator", "create qr", "إنشاء qr"] },
  { name: "ما هو عنوان IP الخاص بي؟", href: "/tools/what-is-my-ip", keywords: ["what is my ip", "ip address", "عنوان ip"] },
  { name: "عجلة الحظ", href: "/tools/picker-wheel", keywords: ["picker wheel", "spin wheel", "random wheel", "اختيار عشوائي"] },
  { name: "مولّد روابط UTM", href: "/tools/utm-builder", keywords: ["utm builder", "utm generator", "campaign url", "روابط التتبع"] },
  { name: "تحميل الصور المصغرة من يوتيوب", href: "/tools/youtube-thumbnail-downloader", keywords: ["youtube thumbnail downloader", "download youtube thumbnail", "صورة يوتيوب"] },

  // اختبارات الشخصية
  { name: "اختبار الشخصية", href: "/tools/personality-tests/personality-test", keywords: ["اختبار الشخصية", "اختبارات الشخصية", "اختبار تحليل الشخصية", "تحليل الشخصية", "اختبار سمات الشخصية", "سمات الشخصية", "personality test", "personality quiz", "big five personality test"] },

  { name: "اختبار الذكاء", href: "/tools/iq-test", keywords: ["اختبار الذكاء", "اختبار ذكاء", "اختبار معدل الذكاء", "اختبار IQ", "اختبار iq بالعربي", "اختبار الذكاء اون لاين", "اختبار الذكاء مجانا", "قياس الذكاء", "اختبار القدرات العقلية", "أسئلة ذكاء", "اختبار ذكاء للكبار", "iq test", "intelligence test"] },
  { name: "اختبار الدلع", href: "/tools/dala-test", keywords: ["اختبار الدلع", "اختبار الدلع للبنات", "اختبار نسبة الدلع", "هل أنا مدللة", "هل انا مدللة", "اختبار مدللة", "اختبار الدلع اون لاين", "اختبار الدلع مجانا", "دلعي", "اختبار البنات", "dala test"] },
  // الحاسبات والتقويم
  { name: "حاسبة العمر", href: "/tools/age-calculator", keywords: ["age calculator", "calculate age", "حساب السن"] },
  { name: "حاسبة السعرات الحرارية", href: "/tools/calorie-calculator", keywords: ["calorie calculator", "daily calories", "السعرات"] },
  { name: "حاسبة النسبة المئوية", href: "/tools/percentage-calculator", keywords: ["percentage calculator", "percent calculator", "النسبة"] },
  { name: "محول التاريخ الهجري والميلادي", href: "/tools/hijri-to-gregorian", keywords: ["hijri gregorian converter", "islamic date converter", "تحويل التاريخ"] },
  { name: "حاسبة الذهب", href: "/tools/gold-calculator", keywords: ["gold calculator", "gold price calculator", "حساب الذهب"] },
  { name: "حاسبة المواريث الشرعية", href: "/tools/inheritance-calculator", keywords: ["inheritance calculator", "islamic inheritance", "الميراث"] },
  { name: "حاسبة الحمل", href: "/tools/pregnancy-calculator", keywords: ["pregnancy calculator", "due date calculator", "موعد الولادة"] },
  { name: "حاسبة التبويض", href: "/tools/ovulation-calculator", keywords: ["ovulation calculator", "fertility calculator", "أيام التبويض"] },
  { name: "حاسبة مؤشر كتلة الجسم BMI", href: "/tools/bmi-calculator", keywords: ["bmi calculator", "body mass index", "مؤشر كتلة الجسم"] },
  { name: "إضافة وطرح أيام من التاريخ", href: "/tools/hijri-to-gregorian/add-days", keywords: ["add days to date", "date calculator", "طرح أيام", "إضافة أيام"] },
  { name: "حساب العمر بالهجري والميلادي", href: "/tools/hijri-to-gregorian/age-calculator", keywords: ["hijri age calculator", "gregorian age", "العمر الهجري"] },
  { name: "تحويل تاريخ الميلاد بين الهجري والميلادي", href: "/tools/hijri-to-gregorian/birth-date", keywords: ["birth date converter", "hijri birth date", "تاريخ الميلاد"] },
  { name: "الفرق بين التقويم الهجري والميلادي", href: "/tools/hijri-to-gregorian/comparison", keywords: ["hijri gregorian comparison", "islamic calendar comparison", "مقارنة التقويم"] },
  { name: "حساب الفرق بين تاريخين", href: "/tools/hijri-to-gregorian/date-difference", keywords: ["date difference calculator", "days between dates", "فرق التواريخ"] },
  { name: "التاريخ الهجري اليوم", href: "/tools/hijri-to-gregorian/hijri-today", keywords: ["hijri date today", "islamic date today", "التاريخ الإسلامي"] },
  { name: "المناسبات الإسلامية 1447", href: "/tools/hijri-to-gregorian/islamic-events", keywords: ["islamic events 1447", "hijri events", "المناسبات الهجرية"] },
  { name: "الأشهر الهجرية بالترتيب", href: "/tools/hijri-to-gregorian/months", keywords: ["hijri months", "islamic months", "الشهور الهجرية"] },
];
