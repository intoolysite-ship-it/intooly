import type { Metadata } from 'next';

const SITE_URL = 'https://intooly.com';
const PAGE_URL = `${SITE_URL}/tools/magic-eraser`;

export const metadata: Metadata = {
  title: 'إزالة الأشياء من الصور بالذكاء الاصطناعي مجاناً | Intooly',
  description:
    'أزل الأشياء والعناصر غير المرغوبة من الصور بسهولة باستخدام الذكاء الاصطناعي. حرّر صورك مجاناً، مع معالجة محلية داخل المتصفح و10 محاولات ناجحة يومياً.',
  keywords: [
    'إزالة الأشياء من الصور',
    'تحرير الصورة',
    'تحرير صور',
    'تحرير الصور',
    'الممحاة السحرية',
    'magic-eraser',
    'برنامج إزالة الأشياء من الصور',
    'ازالة العنصر من الصور',
    'إزالة العناصر من الصور بالذكاء الاصطناعي',
  ],
  alternates: { canonical: PAGE_URL },
  openGraph: {
    type: 'website',
    url: PAGE_URL,
    siteName: 'Intooly',
    title: 'إزالة الأشياء من الصور بالذكاء الاصطناعي مجاناً | Intooly',
    description:
      'احذف العناصر غير المرغوبة من صورك بسهولة. معالجة الصور محلياً داخل المتصفح دون رفعها إلى خوادمنا.',
    locale: 'ar_EG',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'إزالة الأشياء من الصور مجاناً | Intooly',
    description:
      'أزل العناصر غير المرغوبة من الصور بالذكاء الاصطناعي، مجاناً وداخل متصفحك.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

const softwareAppSchema = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'إزالة الأشياء من الصور — Intooly',
  url: PAGE_URL,
  applicationCategory: 'MultimediaApplication',
  operatingSystem: 'Any',
  offers: {
    '@type': 'Offer',
    price: '0',
    priceCurrency: 'USD',
  },
  description:
    'أداة مجانية لإزالة الأشياء والعناصر غير المرغوبة من الصور باستخدام الذكاء الاصطناعي، مع معالجة محلية داخل المتصفح.',
  inLanguage: 'ar',
};

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'الرئيسية', item: SITE_URL },
    { '@type': 'ListItem', position: 2, name: 'الأدوات', item: `${SITE_URL}/tools` },
    {
      '@type': 'ListItem',
      position: 3,
      name: 'أدوات الصور',
      item: `${SITE_URL}/tools/images`,
    },
    {
      '@type': 'ListItem',
      position: 4,
      name: 'إزالة الأشياء من الصور',
      item: PAGE_URL,
    },
  ],
};

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'كيف أزيل الأشياء غير المرغوبة من الصور؟',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'ارفع الصورة، ثم استخدم فرشاة التحديد للرسم فوق العنصر الذي تريد إزالته، واضغط على زر المعالجة ليقوم الذكاء الاصطناعي بإعادة بناء المنطقة المحددة.',
      },
    },
    {
      '@type': 'Question',
      name: 'هل تتم معالجة الصور على الخادم؟',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'لا، تتم معالجة الصور داخل متصفحك باستخدام نموذج ذكاء اصطناعي محلي، ولا يتم إرسال محتوى الصورة إلى خوادم Intooly.',
      },
    },
    {
      '@type': 'Question',
      name: 'هل أداة إزالة الأشياء من الصور مجانية؟',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'نعم، الأداة مجانية دون اشتراك أو دفع، وتتيح 10 عمليات معالجة ناجحة يومياً لكل زائر.',
      },
    },
    {
      '@type': 'Question',
      name: 'هل تُحسب المحاولة إذا فشلت المعالجة؟',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'لا، لا تُخصم المحاولة عند فشل المعالجة بسبب خطأ تقني.',
      },
    },
    {
      '@type': 'Question',
      name: 'هل يمكن تنزيل الصورة بعد إزالة العنصر؟',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'نعم، يمكنك تنزيل الصورة الناتجة بعد المعالجة مع الحفاظ على أبعاد الصورة الأصلية.',
      },
    },
  ],
};

export default function MagicEraserLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      {children}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            softwareAppSchema,
            breadcrumbSchema,
            faqSchema,
          ]).replace(/</g, '\\u003c'),
        }}
      />
    </>
  );
}
