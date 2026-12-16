import type { Metadata } from "next";
import Link from "next/link";
import DalaTest from "@/components/dala-test/DalaTest";

export const metadata: Metadata = {
  title: "اختبار الدلع للبنات: اكتشفي نسبة الدلع في شخصيتك مجانًا | Intooly",
  description:
    "اختبري نسبة الدلع في شخصيتك عبر 20 سؤالًا مجانيًا، واكتشفي مدى حبك للاهتمام والتدليل والمفاجآت والاستقلالية مع تحليل مفصل لنتيجتك.",
  keywords: [
    "اختبار الدلع",
    "اختبار الدلع للبنات",
    "اختبار نسبة الدلع",
    "هل أنا مدللة",
    "اختبار الشخصية للبنات",
    "اختبار ترفيهي",
  ],
  alternates: {
    canonical: "https://intooly.com/tools/dala-test",
  },
  openGraph: {
    title: "اختبار الدلع: اكتشفي نسبة الدلع في شخصيتك | Intooly",
    description:
      "20 سؤالًا ممتعًا ومجانيًا لاكتشاف نمط الدلع والاهتمام والتدليل والمفاجآت والاستقلالية.",
    url: "https://intooly.com/tools/dala-test",
    siteName: "Intooly",
    locale: "ar_EG",
    type: "website",
  },
};

const faqs = [
  {
    question: "ما هو اختبار الدلع؟",
    answer:
      "اختبار الدلع هو اختبار ترفيهي يتكون من 20 سؤالًا يساعدك على استكشاف تفضيلاتك في الاهتمام والتدليل والرعاية والمفاجآت والاستقلالية، ثم يعرض لك نتيجة توضيحية.",
  },
  {
    question: "كيف أعرف نسبة الدلع في شخصيتي؟",
    answer:
      "أجيبي عن الأسئلة العشرين باختيار الإجابة الأقرب إلى شخصيتك. بعد الإجابة عن السؤال الأخير، يحسب الاختبار النتيجة كنسبة مئوية ويعرض تحليلًا للمحاور الخمسة.",
  },
  {
    question: "هل اختبار الدلع مجاني؟",
    answer:
      "نعم، اختبار الدلع على Intooly مجاني ولا يتطلب إنشاء حساب أو تسجيل الدخول.",
  },
  {
    question: "هل نتيجة اختبار الدلع تقييم نفسي أو علمي؟",
    answer:
      "لا، الاختبار ترفيهي للتسلية والتأمل في التفضيلات الشخصية، ولا يمثل مقياسًا نفسيًا معتمدًا أو تشخيصًا علميًا.",
  },
  {
    question: "هل يمكنني مشاركة نتيجة اختبار الدلع؟",
    answer:
      "نعم، بعد إكمال الاختبار يمكنك مشاركة النتيجة والرابط مع صديقاتك، كما يمكنك تنزيل بطاقة تحتوي على نتيجتك.",
  },
  {
    question: "هل يتم حفظ إجاباتي؟",
    answer:
      "يحفظ الاختبار تقدمك وإجاباتك محليًا على جهازك في المتصفح حتى تتمكني من العودة وإكمال الاختبار. يمكنك إعادة الاختبار لمسح التقدم المحفوظ.",
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.answer,
    },
  })),
};

export default function DalaTestPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#FFFCF8]">
      <DalaTest />

      <article
        dir="rtl"
        className="mx-auto w-full max-w-4xl px-4 pb-14 sm:px-6 sm:pb-20"
      >
        <div className="rounded-2xl border border-pink-100 bg-white p-5 shadow-sm sm:rounded-3xl sm:p-8 md:p-10">
          <header className="mb-8 border-b border-pink-100 pb-6">
            <span className="inline-flex items-center gap-2 rounded-full bg-pink-50 px-3 py-2 text-xs font-bold text-pink-700">
              <span aria-hidden="true">🎀</span>
              دليلك لاكتشاف أسلوبك في الاهتمام
            </span>

            <h2 className="mt-4 text-2xl font-black leading-relaxed text-slate-800 sm:text-3xl">
              اختبار الدلع: اكتشفي نسبة الدلع في شخصيتك
            </h2>

            <p className="mt-4 text-sm leading-8 text-slate-600 sm:text-base">
              هل تحبين الاهتمام بالتفاصيل الصغيرة؟ هل تسعدك المفاجآت والهدايا
              البسيطة؟ أم تفضلين الاعتماد على نفسك وإنجاز أمورك بطريقتك الخاصة؟
              يساعدك اختبار الدلع من Intooly على استكشاف هذه الجوانب بطريقة
              ممتعة وسهلة من خلال مجموعة من الأسئلة القصيرة.
            </p>
          </header>

          <section className="mb-9">
            <h3 className="text-xl font-black text-slate-800 sm:text-2xl">
              ما هو اختبار الدلع للبنات؟
            </h3>

            <p className="mt-3 text-sm leading-8 text-slate-600 sm:text-base">
              اختبار الدلع للبنات والنساء هو تجربة ترفيهية تساعدك على التعرف
              على الطريقة التي تفضلين بها تلقي الاهتمام والتعبير عن احتياجاتك
              والتعامل مع المساعدة والرعاية. لا يتعلق الدلع بالمظهر أو
              المشتريات فقط؛ فقد يظهر في تقدير السؤال والاحتواء، أو الاستمتاع
              بالمفاجآت، أو الرغبة في وجود أشخاص قريبين يشاركونك تفاصيل يومك.
            </p>

            <p className="mt-3 text-sm leading-8 text-slate-600 sm:text-base">
              في المقابل، الاستقلالية والقدرة على اتخاذ القرار والاعتماد على
              النفس صفات مهمة أيضًا. لذلك لا يفترض الاختبار أن حب الاهتمام
              يتعارض مع القوة أو الاستقلال، بل يعرض مجموعة من الجوانب المختلفة
              التي قد تجتمع بنسب متفاوتة في الشخصية الواحدة.
            </p>
          </section>

          <section className="mb-9">
            <h3 className="text-xl font-black text-slate-800 sm:text-2xl">
              كيف يعمل اختبار نسبة الدلع؟
            </h3>

            <p className="mt-3 text-sm leading-8 text-slate-600 sm:text-base">
              يتكون الاختبار من 20 سؤالًا، ولكل سؤال خمس إجابات متدرجة:
              أبدًا، ونادرًا، وأحيانًا، وفي معظم الأحيان، ودائمًا.
              اختاري الإجابة التي تصف تصرفك المعتاد بصورة أقرب، وليس الإجابة
              التي تعتقدين أنها الأفضل أو التي يتوقعها الآخرون منك.
            </p>

            <div className="mt-5 grid grid-cols-1 gap-3 min-[480px]:grid-cols-2">
              {[
                ["أبدًا", "0 نقاط"],
                ["نادرًا", "نقطة واحدة"],
                ["أحيانًا", "نقطتان"],
                ["في معظم الأحيان", "3 نقاط"],
                ["دائمًا", "4 نقاط"],
              ].map(([label, score]) => (
                <div
                  key={label}
                  className="flex items-center justify-between gap-3 rounded-xl border border-pink-100 bg-[#FFFAFC] px-4 py-3 text-sm"
                >
                  <span className="font-bold text-slate-700">{label}</span>
                  <span className="font-bold text-pink-600">{score}</span>
                </div>
              ))}
            </div>

            <p className="mt-4 text-sm leading-8 text-slate-600 sm:text-base">
              بعد إكمال الأسئلة، يحسب الاختبار مجموع الإجابات ويحوّله إلى
              نسبة مئوية من 100%. كما يعرض تحليلًا منفصلًا للمحاور الخمسة،
              لتتعرفي على الجوانب التي حصلت على درجات أعلى في إجاباتك.
            </p>
          </section>

          <section className="mb-9">
            <h3 className="text-xl font-black text-slate-800 sm:text-2xl">
              المحاور الخمسة التي يقيسها الاختبار الترفيهي
            </h3>

            <p className="mt-3 text-sm leading-8 text-slate-600 sm:text-base">
              لا يعتمد اختبار الدلع على سؤال واحد، بل يجمع إجاباتك ضمن خمسة
              محاور مختلفة حتى تكون النتيجة أكثر تفصيلًا:
            </p>

            <div className="mt-5 space-y-4">
              {[
                [
                  "حب الاهتمام",
                  "يتناول مدى سعادتك بسؤال الآخرين عنك، وملاحظتهم لتفاصيلك، واهتمامهم بك دون الحاجة إلى طلب ذلك في كل مرة.",
                ],
                [
                  "تقبل التدليل والرعاية",
                  "يركز على مدى ارتياحك عندما يعرض المقربون المساعدة أو يشاركونك بعض المسؤوليات ويحرصون على راحتك.",
                ],
                [
                  "التعبير عن الاحتياجات",
                  "يستكشف مدى قدرتك على توضيح ما تحتاجينه من دعم أو اهتمام، والتحدث بصراحة مع الأشخاص المقربين منك.",
                ],
                [
                  "حب المفاجآت والاهتمام الخاص",
                  "يتناول تقديرك للهدايا البسيطة والمناسبات واللفتات غير المتوقعة والتفاصيل التي تشعرك بأن الآخرين يتذكرونك.",
                ],
                [
                  "الاستقلالية والاعتماد على النفس",
                  "يعرض مدى تفضيلك لحل المشكلات بنفسك واتخاذ قراراتك وإنجاز أمورك باستقلالية. وتُحتسب إجابات هذا المحور بطريقة عكسية حتى تدخل في النتيجة الكلية بصورة متوازنة.",
                ],
              ].map(([title, description], index) => (
                <div
                  key={title}
                  className="rounded-xl border border-pink-100 bg-[#FFFCFA] p-4 sm:p-5"
                >
                  <h4 className="font-black text-pink-700">
                    {index + 1}. {title}
                  </h4>
                  <p className="mt-2 text-sm leading-8 text-slate-600">
                    {description}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section className="mb-9">
            <h3 className="text-xl font-black text-slate-800 sm:text-2xl">
              ماذا تعني نتيجة اختبار الدلع؟
            </h3>

            <p className="mt-3 text-sm leading-8 text-slate-600 sm:text-base">
              النتيجة النهائية تساعدك على قراءة تفضيلاتك بصورة خفيفة وممتعة.
              قد تعكس النسبة المرتفعة تقديرًا أكبر للاهتمام والرعاية والمفاجآت،
              بينما قد تعكس النسبة الأقل ميلًا أكبر للاستقلالية والاعتماد على
              النفس. ولا تعني أي من النتيجتين أن شخصية أفضل من الأخرى.
            </p>

            <div className="mt-5 grid grid-cols-1 gap-3 min-[480px]:grid-cols-2">
              {[
                ["0% – 14%", "الشخصية المستقلة"],
                ["15% – 29%", "مستقلة مع لمسة حنان"],
                ["30% – 44%", "الدلع الهادئ"],
                ["45% – 59%", "محبة الاهتمام"],
                ["60% – 74%", "دلع لطيف"],
                ["75% – 89%", "مدللة بطبعها"],
                ["90% – 100%", "VIP الدلع"],
              ].map(([range, title]) => (
                <div
                  key={range}
                  className="flex items-center justify-between gap-3 rounded-xl border border-pink-100 bg-white px-4 py-3"
                >
                  <span className="text-sm font-bold text-pink-600">
                    {range}
                  </span>
                  <span className="text-sm font-bold text-slate-700">
                    {title}
                  </span>
                </div>
              ))}
            </div>
          </section>

          <section className="mb-9">
            <h3 className="text-xl font-black text-slate-800 sm:text-2xl">
              كيف تحصلين على نتيجة أقرب إلى إجاباتك؟
            </h3>

            <ul className="mt-4 space-y-3 text-sm leading-8 text-slate-600 sm:text-base">
              <li>
                <strong className="text-slate-800">أجيبي بعفوية:</strong>{" "}
                اختاري ما تفعلينه عادة، وليس ما تتمنين أن تكوني عليه.
              </li>
              <li>
                <strong className="text-slate-800">لا تبالغي في التفكير:</strong>{" "}
                الإجابة الأولى التي تشعرين أنها تصفك قد تكون الأنسب.
              </li>
              <li>
                <strong className="text-slate-800">لا تقارني نفسك بغيرك:</strong>{" "}
                لكل شخص طريقته الخاصة في التعبير عن الاهتمام وتقبله.
              </li>
              <li>
                <strong className="text-slate-800">راجعي المحاور:</strong>{" "}
                اقرئي تحليل كل محور بدلًا من التركيز على النسبة النهائية وحدها.
              </li>
            </ul>
          </section>

          <section className="mb-9">
            <h3 className="text-xl font-black text-slate-800 sm:text-2xl">
              الخصوصية وسهولة استخدام الاختبار
            </h3>

            <p className="mt-3 text-sm leading-8 text-slate-600 sm:text-base">
              يمكنك استخدام اختبار الدلع مجانًا دون إنشاء حساب. يحفظ الاختبار
              إجاباتك وتقدمك محليًا في متصفح جهازك حتى تتمكني من العودة إلى
              الأسئلة التي لم تكمليها. ويمكنك بدء اختبار جديد باستخدام زر
              إعادة الاختبار. بعد ظهور النتيجة، تستطيعين مشاركة رابط الاختبار
              أو تنزيل بطاقة نتيجتك.
            </p>
          </section>

          <section>
            <h3 className="text-xl font-black text-slate-800 sm:text-2xl">
              الأسئلة الشائعة حول اختبار الدلع
            </h3>

            <div className="mt-5 space-y-3">
              {faqs.map((faq) => (
                <details
                  key={faq.question}
                  className="group rounded-xl border border-pink-100 bg-[#FFFCFA] p-4 open:bg-pink-50/40 sm:p-5"
                >
                  <summary className="cursor-pointer list-none pr-1 text-sm font-bold leading-7 text-slate-800 marker:hidden sm:text-base">
                    <span className="inline-flex w-full items-center justify-between gap-3">
                      <span>{faq.question}</span>
                      <span className="shrink-0 text-xl text-pink-500 transition-transform group-open:rotate-45">
                        +
                      </span>
                    </span>
                  </summary>

                  <p className="mt-3 border-t border-pink-100 pt-3 text-sm leading-8 text-slate-600">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </section>

          <p className="mt-8 rounded-xl bg-amber-50/80 p-4 text-xs leading-7 text-amber-900">
            ملاحظة: اختبار الدلع تجربة ترفيهية عامة، ولا يمثل اختبارًا نفسيًا
            معتمدًا أو أداة لتشخيص الشخصية. النتيجة وسيلة للتسلية والتأمل في
            التفضيلات الشخصية فقط.
          </p>
        </div>

        <section className="mt-8 rounded-2xl border border-pink-100 bg-gradient-to-l from-[#fff0f5] to-[#fff9ed] p-5 sm:rounded-3xl sm:p-8">
          <h2 className="text-xl font-black text-slate-800 sm:text-2xl">
            اختبارات وأدوات أخرى قد تعجبك
          </h2>

          <p className="mt-2 text-sm leading-7 text-slate-600">
            تابعي اكتشاف جوانب مختلفة من شخصيتك وقدراتك من خلال هذه الاختبارات:
          </p>

          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
            <Link
              href="/tools/personality-tests/personality-test"
              className="group rounded-2xl border border-pink-100 bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-pink-300 hover:shadow-lg"
            >
              <span className="text-2xl" aria-hidden="true">🌸</span>
              <h3 className="mt-3 font-black text-slate-800 group-hover:text-pink-700">
                اختبار الشخصية
              </h3>
              <p className="mt-2 text-sm leading-7 text-slate-600">
                اكتشفي سمات شخصيتك وتعرّفي على جوانب مختلفة من أسلوبك وتفضيلاتك.
              </p>
              <span className="mt-4 inline-block text-sm font-bold text-pink-700">
                ابدئي الاختبار ←
              </span>
            </Link>

            <Link
              href="/tools/iq-test"
              className="group rounded-2xl border border-pink-100 bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-pink-300 hover:shadow-lg"
            >
              <span className="text-2xl" aria-hidden="true">🧠</span>
              <h3 className="mt-3 font-black text-slate-800 group-hover:text-pink-700">
                اختبار الذكاء
              </h3>
              <p className="mt-2 text-sm leading-7 text-slate-600">
                جرّبي أسئلة متنوعة في التفكير المنطقي والعددي واللفظي والمكاني.
              </p>
              <span className="mt-4 inline-block text-sm font-bold text-pink-700">
                ابدئي الاختبار ←
              </span>
            </Link>
          </div>
        </section>
      </article>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
    </main>
  );
}