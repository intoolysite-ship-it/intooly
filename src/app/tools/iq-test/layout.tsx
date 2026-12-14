import type { Metadata } from 'next';

const SITE_URL = 'https://intooly.com';
const PAGE_URL = `${SITE_URL}/tools/iq-test`;

export const metadata: Metadata = {
  title: 'اختبار الذكاء: اختبر قدراتك العقلية مجانًا | Intooly',
  description:
    'اختبار الذكاء المجاني من Intooly: أجب عن 40 سؤالًا في التفكير العددي والمنطقي واللفظي والبصري، واكتشف مؤشر أدائك مع تحليل المجالات وشرح الإجابات دون تسجيل.',
  keywords: [
    'اختبار الذكاء',
    'اختبار ذكاء',
    'اختبار معدل الذكاء',
    'اختبار IQ',
    'اختبار iq بالعربي',
    'اختبار الذكاء اون لاين',
    'اختبار الذكاء مجانا',
    'قياس الذكاء',
    'اختبار القدرات العقلية',
    'اختبار التفكير المنطقي',
    'اختبار التفكير العددي',
    'اختبار التفكير اللفظي',
    'اختبار التفكير البصري',
    'اختبار ذكاء للكبار',
    'أسئلة ذكاء',
    'ألغاز ذكاء',
    'اختبار الذكاء مع الإجابات',
    'اختبار الذكاء للبالغين',
  ],
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    type: 'website',
    locale: 'ar_EG',
    url: PAGE_URL,
    siteName: 'Intooly',
    title: 'اختبار الذكاء: اختبر قدراتك العقلية مجانًا | Intooly',
    description:
      'اختبر أداءك في 40 سؤالًا متنوعًا في أربعة مجالات عقلية، واحصل على تحليل مفصل وشرح للإجابات مجانًا.',
  },
  twitter: {
    card: 'summary',
    title: 'اختبار الذكاء مجانًا | Intooly',
    description:
      '40 سؤالًا في التفكير العددي والمنطقي واللفظي والبصري مع تحليل النتائج.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebApplication',
      name: 'اختبار الذكاء - Intooly',
      url: PAGE_URL,
      description:
        'اختبار تفاعلي مجاني يتكون من 40 سؤالًا في التفكير العددي والمنطقي واللفظي والبصري، مع تحليل أداء وشرح الإجابات.',
      applicationCategory: 'EducationalApplication',
      operatingSystem: 'Any',
      isAccessibleForFree: true,
      inLanguage: 'ar',
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD',
      },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'الرئيسية',
          item: SITE_URL,
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'الأدوات',
          item: `${SITE_URL}/tools`,
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: 'اختبار الذكاء',
          item: PAGE_URL,
        },
      ],
    },
    {
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'ما هو اختبار الذكاء؟',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'اختبار من الأسئلة العقلية المتنوعة لاستكشاف الأداء في التفكير العددي والمنطقي واللفظي والبصري والمكاني.',
          },
        },
        {
          '@type': 'Question',
          name: 'هل اختبار الذكاء مجاني؟',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'نعم، الاختبار مجاني ولا يحتاج إلى إنشاء حساب.',
          },
        },
        {
          '@type': 'Question',
          name: 'كم عدد أسئلة اختبار الذكاء؟',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'يتكون الاختبار من 40 سؤالًا موزعة بالتساوي على أربعة مجالات.',
          },
        },
        {
          '@type': 'Question',
          name: 'هل النتيجة تمثل معدل ذكاء IQ معتمدًا؟',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'لا، النتيجة مؤشر للأداء في أسئلة هذه الأداة وليست درجة IQ معيارية أو تقييمًا تشخيصيًا معتمدًا.',
          },
        },
        {
          '@type': 'Question',
          name: 'هل يؤثر الوقت في درجة الاختبار؟',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'لا، المؤقت اختياري ولا يؤثر الوقت في حساب النتيجة.',
          },
        },
      ],
    },
  ],
};

export default function IQTestLayout({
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
          __html: JSON.stringify(structuredData).replace(/</g, '\\u003c'),
        }}
      />
    </>
  );
}
