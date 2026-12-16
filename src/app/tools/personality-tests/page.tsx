import type { Metadata } from 'next';
import Link from 'next/link';
import {
  Brain,
  Sparkles,
  CheckCircle2,
  BookOpen,
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'اختبارات شخصية ممتعة وتفاعلية أونلاين مجانًا | Intooly',
  description:
    'اكتشف جوانب ممتعة من شخصيتك من خلال اختبارات شخصية تفاعلية وأسئلة متنوعة على Intooly. استعد لتجربة سهلة وممتعة باللغة العربية.',
  alternates: {
    canonical: 'https://intooly.com/tools/personality-tests',
  },
  openGraph: {
    title: 'اختبارات شخصية ممتعة وتفاعلية | Intooly',
    description:
      'اكتشف جوانب مختلفة من شخصيتك عبر اختبارات تفاعلية ممتعة باللغة العربية.',
    url: 'https://intooly.com/tools/personality-tests',
    siteName: 'Intooly',
    locale: 'ar_EG',
    type: 'website',
  },
};

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    {
      '@type': 'ListItem',
      position: 1,
      name: 'الرئيسية',
      item: 'https://intooly.com',
    },
    {
      '@type': 'ListItem',
      position: 2,
      name: 'اختبارات شخصية',
      item: 'https://intooly.com/tools/personality-tests',
    },
  ],
};

const faqs = [
  {
    q: 'ما المقصود باختبارات الشخصية؟',
    a: 'هي مجموعة من الأسئلة التفاعلية التي تساعدك على استكشاف بعض جوانب شخصيتك وتفضيلاتك بطريقة ممتعة.',
  },
  {
    q: 'هل ستكون اختبارات الشخصية مجانية؟',
    a: 'نهدف إلى توفير اختبارات شخصية مجانية يمكن استخدامها مباشرة عبر موقع Intooly.',
  },
  {
    q: 'هل أحتاج إلى تثبيت تطبيق؟',
    a: 'لا، ستكون الاختبارات متاحة عبر متصفح الإنترنت دون الحاجة إلى تثبيت تطبيق منفصل.',
  },
  {
    q: 'هل نتائج اختبارات الشخصية تشخيص علمي؟',
    a: 'الاختبارات الترفيهية مخصصة للاستكشاف والتسلية، ولا تُعد تقييمًا نفسيًا أو تشخيصًا علميًا.',
  },
];

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((faq) => ({
    '@type': 'Question',
    name: faq.q,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.a,
    },
  })),
};

export default function PersonalityTestsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <main dir="rtl" className="min-h-screen bg-gradient-to-b from-ink-50 to-white">
        <section className="relative overflow-hidden border-b border-ink-100 shadow-[0_8px_30px_-8px_rgba(31,41,55,0.1)]">
          <div
            className="absolute inset-0 opacity-20"
            style={{
              backgroundImage: 'radial-gradient(circle, #1f2937 1px, transparent 1px)',
              backgroundSize: '24px 24px',
            }}
          />
          <div className="absolute top-1/2 left-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-teal-400/10 blur-3xl pointer-events-none" />

          <div className="container relative mx-auto px-4 py-12 md:py-16">
            <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-teal-300 bg-teal-50 px-3 py-1 text-sm font-bold text-teal-700">
              <Brain className="h-4 w-4" />
              Intooly Personality Tests
            </span>

            <h1 className="text-xl font-black tracking-tight text-ink-900 sm:text-2xl md:text-3xl">
              اختبارات شخصية ممتعة وتفاعلية
            </h1>

            <p className="mt-4 max-w-3xl text-base leading-8 text-ink-600 sm:text-lg">
              اكتشف جوانب ممتعة من شخصيتك وتعرّف على تفضيلاتك واهتماماتك من خلال
              اختبارات شخصية تفاعلية باللغة العربية. استمتع بتجربة بسيطة وسهلة
              مباشرة عبر المتصفح.
            </p>
          </div>
        </section>

        <section className="container mx-auto px-4 py-10 md:py-14">
          <div className="mb-8 text-center">
            <span className="mb-3 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
              <Sparkles className="h-6 w-6" />
            </span>
            <h2 className="text-xl font-black text-ink-900 md:text-2xl">
              اكتشف اختبارات الشخصية
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-base leading-8 text-ink-600">
              سنوفر هنا مجموعة من الاختبارات التفاعلية التي تمنحك تجربة ممتعة
              وتساعدك على استكشاف اهتماماتك وتفضيلاتك.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <Link
              href="/tools/personality-tests/personality-test"
              className="group block rounded-2xl border border-teal-100 bg-white p-7 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-teal-300 hover:shadow-lg md:p-8"
            >
              <span className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-teal-50 text-teal-700 transition-colors group-hover:bg-teal-100">
                <Brain className="h-8 w-8" />
              </span>
              <h3 className="text-lg font-black text-ink-900 md:text-xl">
                اختبار الشخصية
              </h3>
              <p className="mx-auto mt-3 max-w-lg leading-8 text-ink-600">
                اكتشف السمات الخمس الكبرى لشخصيتك من خلال 30 سؤالًا تفاعليًا،
                واحصل على تقرير يوضح أبرز سماتك ونقاط قوتك وجوانب يمكنك تطويرها.
              </p>
              <div className="mt-6 inline-flex items-center gap-2 rounded-lg bg-teal-50 px-4 py-2 text-sm font-bold text-teal-800">
                <CheckCircle2 className="h-4 w-4" />
                مجاني · دون تسجيل
              </div>
              <span className="mt-6 inline-flex items-center justify-center rounded-xl bg-teal-700 px-7 py-3 font-bold text-white transition-colors group-hover:bg-teal-800">
                ابدأ اختبار الشخصية
              </span>
            </Link>

            <Link
              href="/tools/iq-test"
              className="group block rounded-2xl border border-teal-100 bg-white p-7 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-teal-300 hover:shadow-lg md:p-8"
            >
              <span className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-teal-50 text-teal-700 transition-colors group-hover:bg-teal-100">
                <Brain className="h-8 w-8" />
              </span>
              <h3 className="text-lg font-black text-ink-900 md:text-xl">
                اختبار الذكاء
              </h3>
              <p className="mx-auto mt-3 max-w-lg leading-8 text-ink-600">
                اختبر قدراتك في التفكير العددي والمنطقي واللفظي والبصري من خلال
                40 سؤالًا تفاعليًا، واكتشف مستوى أدائك في المجالات المختلفة.
              </p>
              <div className="mt-6 inline-flex items-center gap-2 rounded-lg bg-teal-50 px-4 py-2 text-sm font-bold text-teal-800">
                <CheckCircle2 className="h-4 w-4" />
                مجاني · دون تسجيل
              </div>
              <span className="mt-6 inline-flex items-center justify-center rounded-xl bg-teal-700 px-7 py-3 font-bold text-white transition-colors group-hover:bg-teal-800">
                ابدأ اختبار الذكاء
              </span>
            </Link>
            <Link
              href="/tools/dala-test"
              className="group block rounded-2xl border border-pink-100 bg-white p-7 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-pink-300 hover:shadow-lg md:p-8"
            >
              <span className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-pink-50 text-pink-600 transition-colors group-hover:bg-pink-100">
                <Sparkles className="h-8 w-8" />
              </span>
              <h3 className="text-lg font-black text-ink-900 md:text-xl">
                اختبار الدلع
              </h3>
              <p className="mx-auto mt-3 max-w-lg leading-8 text-ink-600">
                اكتشفي نسبة الدلع في شخصيتك من خلال 20 سؤالًا ممتعًا، وتعرّفي على
                أسلوبك في الاهتمام والتدليل والمفاجآت والاستقلالية.
              </p>
              <div className="mt-6 inline-flex items-center gap-2 rounded-lg bg-pink-50 px-4 py-2 text-sm font-bold text-pink-800">
                <CheckCircle2 className="h-4 w-4" />
                مجاني · دون تسجيل
              </div>
              <span className="mt-6 inline-flex items-center justify-center rounded-xl bg-pink-600 px-7 py-3 font-bold text-white transition-colors group-hover:bg-pink-700">
                ابدئي اختبار الدلع
              </span>
            </Link>
          </div>
        </section>

        <section className="border-t border-ink-100 bg-white">
          <article className="container mx-auto max-w-4xl px-4 py-12 md:py-16">
            <h2 className="mb-5 text-xl font-black text-ink-900 md:text-2xl">
              اختبارات الشخصية عبر الإنترنت
            </h2>
            <p className="mb-5 leading-8 text-ink-700">
              تمنحك اختبارات الشخصية التفاعلية فرصة للتعرف على بعض اهتماماتك
              وتفضيلاتك بطريقة بسيطة وممتعة. وتعتمد هذه الاختبارات على أسئلة
              متنوعة تساعدك على التفكير في اختياراتك والتعرف على نتائج مرتبطة
              بإجاباتك.
            </p>
            <p className="mb-5 leading-8 text-ink-700">
              نعمل على تطوير هذا القسم ليضم اختبارات شخصية باللغة العربية،
              بواجهة سهلة الاستخدام ونتائج واضحة يمكن استكشافها مباشرة من
              المتصفح دون الحاجة إلى تثبيت برامج.
            </p>
            <p className="mb-5 leading-8 text-ink-700">
              تذكّر أن الاختبارات الترفيهية وسيلة للاستكشاف والتسلية، ولا
              تُستخدم بديلًا عن التقييمات النفسية المتخصصة أو التشخيص العلمي.
            </p>

            <h3 className="mb-5 mt-10 flex items-center gap-2 text-xl font-bold text-ink-900 md:text-2xl">
              <BookOpen className="h-5 w-5 text-teal-700" />
              الأسئلة الشائعة
            </h3>
            <div className="space-y-6">
              {faqs.map((faq) => (
                <div key={faq.q}>
                  <h4 className="mb-2 text-base font-bold text-ink-900 md:text-lg">
                    {faq.q}
                  </h4>
                  <p className="leading-8 text-ink-700">{faq.a}</p>
                </div>
              ))}
            </div>
          </article>
        </section>
      </main>
    </>
  );
}
