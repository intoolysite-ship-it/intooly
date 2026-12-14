import type { Metadata } from 'next';
import type { ReactNode } from 'react';

const SITE_URL = 'https://intooly.com';
const PAGE_URL = `${SITE_URL}/tools/personality-tests/personality-test`;

export const metadata: Metadata = {
  title: 'اختبار الشخصية: اكتشف سمات شخصيتك ونقاط قوتك مجانًا | Intooly',
  description:
    'اكتشف سمات شخصيتك من خلال اختبار الشخصية المجاني المبني على نموذج السمات الخمس الكبرى. أجب عن 30 سؤالًا واحصل على تحليل تفصيلي لنتائجك دون تسجيل.',
  keywords: [
    'اختبار الشخصية',
    'اختبار الشخصية مجانا',
    'اختبار تحليل الشخصية',
    'اختبار سمات الشخصية',
    'اختبار شخصيتك',
    'تحليل الشخصية',
    'اكتشف شخصيتك',
    'اختبار الشخصية اون لاين',
    'اختبار الشخصية بالعربي',
    'Big Five personality test',
    'Personality test',
    'Intooly',
  ],
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    type: 'website',
    url: PAGE_URL,
    siteName: 'Intooly',
    title: 'اختبار الشخصية مجانًا – اكتشف سمات شخصيتك | Intooly',
    description:
      'أجب عن 30 سؤالًا واكتشف السمات الخمس لشخصيتك من خلال اختبار تفاعلي باللغة العربية.',
    locale: 'ar_EG',
  },
  twitter: {
    card: 'summary',
    title: 'اختبار الشخصية مجانًا | Intooly',
    description:
      'اكتشف سمات شخصيتك واحصل على تحليل تفصيلي لنتائجك من خلال 30 سؤالًا.',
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

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebApplication',
      '@id': `${PAGE_URL}#application`,
      name: 'اختبار الشخصية | Intooly',
      url: PAGE_URL,
      applicationCategory: 'EducationalApplication',
      operatingSystem: 'Any',
      inLanguage: 'ar',
      isAccessibleForFree: true,
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD',
      },
      description:
        'اختبار شخصية تفاعلي باللغة العربية يستكشف السمات الخمس الكبرى من خلال 30 سؤالًا، ويقدم تقريرًا وصفيًا للنتائج.',
      featureList: [
        '30 سؤالًا باللغة العربية',
        'استكشاف السمات الشخصية الخمس الكبرى',
        'تحليل تفصيلي للنتائج',
        'إمكانية الرجوع إلى الأسئلة السابقة',
        'تقرير مرئي قابل للمشاركة',
        'مجاني وبدون إنشاء حساب',
      ],
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${PAGE_URL}#breadcrumb`,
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
          name: 'اختبارات شخصية',
          item: `${SITE_URL}/tools/personality-tests`,
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: 'اختبار الشخصية',
          item: PAGE_URL,
        },
      ],
    },
    {
      '@type': 'FAQPage',
      '@id': `${PAGE_URL}#faq`,
      mainEntity: [
        {
          '@type': 'Question',
          name: 'ما هو اختبار الشخصية؟',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'اختبار الشخصية هو مجموعة من الأسئلة التي تساعدك على استكشاف بعض سماتك وتفضيلاتك وفهم جوانب مختلفة من شخصيتك.',
          },
        },
        {
          '@type': 'Question',
          name: 'هل اختبار الشخصية مجاني؟',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'نعم، يمكنك إكمال اختبار الشخصية على Intooly مجانًا دون الحاجة إلى إنشاء حساب.',
          },
        },
        {
          '@type': 'Question',
          name: 'كم يستغرق اختبار الشخصية؟',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'يتكون الاختبار من 30 سؤالًا، ويستغرق إكماله عادةً نحو 5 إلى 7 دقائق.',
          },
        },
        {
          '@type': 'Question',
          name: 'ما السمات التي يقيسها الاختبار؟',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'يستكشف الاختبار الانفتاح على التجارب، والضمير والانضباط، والانبساطية، والتوافق والتعاون، والاستقرار الانفعالي.',
          },
        },
        {
          '@type': 'Question',
          name: 'هل نتائج اختبار الشخصية تشخيص نفسي؟',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'لا. الاختبار أداة لاستكشاف الذات مبنية على إطار السمات الخمس الكبرى، ولا يُعد تشخيصًا نفسيًا أو تقييمًا سريريًا معتمدًا.',
          },
        },
      ],
    },
  ],
};

export default function PersonalityTestLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, '\\u003c'),
        }}
      />
      {children}
    </>
  );
}