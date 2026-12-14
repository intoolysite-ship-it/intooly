import Link from 'next/link';
import {
  ArrowRight,
  Brain,
  ShieldCheck,
  Sparkles,
  Calculator,
  Lightbulb,
  Shapes,
  BookOpen,
  Target,
  Clock3,
} from 'lucide-react';
import IQTest from '@/components/iq-test/IQTest';

const faqs = [
  {
    question: 'ما هو اختبار الذكاء؟',
    answer:
      'اختبار الذكاء هنا مجموعة من الأسئلة العقلية المتنوعة التي تقيس أداءك في مهارات التفكير العددي والمنطقي واللفظي والبصري والمكاني، وتساعدك على استكشاف جوانب أدائك في هذه المجالات.',
  },
  {
    question: 'هل اختبار الذكاء مجاني؟',
    answer:
      'نعم، يمكنك إجراء اختبار الذكاء مجانًا بالكامل، دون إنشاء حساب أو تسجيل بيانات شخصية.',
  },
  {
    question: 'كم عدد أسئلة اختبار الذكاء؟',
    answer:
      'يتكون الاختبار من 40 سؤالًا موزعة بالتساوي على أربعة مجالات، بواقع 10 أسئلة لكل مجال.',
  },
  {
    question: 'كم يستغرق اختبار الذكاء؟',
    answer:
      'يستغرق الاختبار عادةً نحو 15 إلى 20 دقيقة، ويمكنك تشغيل المؤقت الاختياري لمتابعة مدة الإجابة دون أن يؤثر الوقت في نتيجتك.',
  },
  {
    question: 'ما المجالات التي يقيسها اختبار الذكاء؟',
    answer:
      'يتناول التفكير العددي، والتفكير المنطقي والاستنتاجي، والتفكير اللفظي، والتفكير البصري والمكاني.',
  },
  {
    question: 'هل يمكنني إعادة اختبار الذكاء؟',
    answer:
      'نعم، يمكنك إعادة الاختبار في أي وقت. سيظهر لك ترتيب مختلف للأسئلة والاختيارات في المحاولة الجديدة.',
  },
  {
    question: 'هل أحتاج إلى إنشاء حساب؟',
    answer:
      'لا. الاختبار مجاني ولا يتطلب تسجيلًا. كما يمكن حفظ تقدمك محليًا على جهازك للعودة إلى الاختبار لاحقًا.',
  },
  {
    question: 'هل النتيجة تمثل معدل ذكاء IQ معتمدًا؟',
    answer:
      'لا. النتيجة مؤشر لأدائك في أسئلة هذا الاختبار فقط، وليست درجة IQ معيارية أو تشخيصًا أو تقييمًا نفسيًا معتمدًا. قياس معدل الذكاء المعياري يحتاج إلى اختبارات مقننة وإجراءات تطبيق وتفسير متخصصة.',
  },
  {
    question: 'هل يؤثر الوقت في درجة الاختبار؟',
    answer:
      'لا. المؤقت اختياري ويعرض مدة إكمال الاختبار فقط. لا تُخصم أي درجات بسبب الوقت، ولا تدخل سرعة الإجابة في حساب النتيجة.',
  },
  {
    question: 'هل يمكنني مراجعة الإجابات بعد الانتهاء؟',
    answer:
      'نعم، يعرض الاختبار إجاباتك الصحيحة والخاطئة، مع توضيح الإجابة الصحيحة وشرح مختصر يساعدك على فهم طريقة الحل.',
  },
];

const dimensions = [
  {
    icon: Calculator,
    title: 'التفكير العددي',
    description:
      'يتناول الأنماط والتسلسلات العددية والعلاقات الحسابية والمسائل التي تتطلب تحليل الأرقام واكتشاف القواعد.',
  },
  {
    icon: Lightbulb,
    title: 'التفكير المنطقي والاستنتاجي',
    description:
      'يركز على تحليل المعطيات واستخلاص النتائج واكتشاف العلاقات والقواعد المنطقية وحل المشكلات.',
  },
  {
    icon: BookOpen,
    title: 'التفكير اللفظي',
    description:
      'يختبر فهم المفردات والعلاقات بين الكلمات والتشابه والاختلاف والاستدلال باستخدام اللغة.',
  },
  {
    icon: Shapes,
    title: 'التفكير البصري والمكاني',
    description:
      'يتناول الأنماط والأشكال والتصور المكاني والعلاقات بين العناصر وكيفية تخيلها وتحليلها.',
  },
];

export default function IQTestPage() {
  return (
    <main dir="rtl" className="min-h-screen bg-[#FFFCF7]">
      <div className="mx-auto max-w-5xl px-3 py-3 sm:px-4 sm:py-4 md:px-6 md:py-5">
        <nav
          aria-label="مسار التنقل"
          className="mb-3 flex flex-wrap items-center gap-2 text-xs text-[#7A8589] sm:text-sm"
        >
          <Link href="/" className="transition hover:text-[#176F6D]">
            الرئيسية
          </Link>
          <span aria-hidden="true">/</span>
          <Link href="/tools" className="transition hover:text-[#176F6D]">
            الأدوات
          </Link>
          <span aria-hidden="true">/</span>
          <span className="font-semibold text-[#1D2428]">اختبار الذكاء</span>
        </nav>

        <header className="mb-4 rounded-2xl border border-[#E9DFC9] bg-[#F7F0E2] px-4 py-4 text-center sm:px-5 sm:py-5 md:px-8 md:py-6">
          <div className="mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#B88936] shadow-sm sm:h-11 sm:w-11">
            <Brain size={30} />
          </div>

          <span className="mb-2 inline-flex items-center gap-2 rounded-full border border-[#E6D7B8] bg-white/70 px-3 py-1 text-xs font-semibold text-[#8B672B] sm:text-sm">
            <Sparkles size={15} />
            اكتشف قدراتك العقلية ومهارات التفكير
          </span>

          <h1 className="mb-2 text-2xl font-bold leading-tight text-[#1D2428] sm:text-3xl md:text-4xl">
            اختبار الذكاء – اختبر قدراتك العقلية واكتشف مستوى أدائك
          </h1>

          <p className="mx-auto max-w-2xl text-sm leading-6 text-[#59656B] sm:text-base sm:leading-7">
            أجب عن 40 سؤالًا متنوعًا في التفكير العددي والمنطقي واللفظي والبصري،
            واكتشف أداءك في كل مجال من خلال تحليل مفصل وشرح للإجابات الصحيحة.
          </p>

          <div className="mt-3 flex flex-wrap justify-center gap-2 text-xs font-medium text-[#72572E] sm:text-sm">
            <span className="rounded-full bg-white/80 px-3 py-1.5">
              40 سؤالًا
            </span>
            <span className="rounded-full bg-white/80 px-3 py-1.5">
              4 مجالات عقلية
            </span>
            <span className="rounded-full bg-white/80 px-3 py-1.5">
              15 إلى 20 دقيقة
            </span>
            <span className="rounded-full bg-white/80 px-3 py-1.5">
              مجاني وبدون تسجيل
            </span>
          </div>
        </header>

        <IQTest />

        <section className="mt-14">
          <div className="mb-6 text-center">
            <span className="mb-2 inline-flex items-center gap-2 text-sm font-semibold text-[#9A7437]">
              <Brain size={18} />
              مجالات الاختبار
            </span>
            <h2 className="mb-3 text-2xl font-bold text-[#1D2428]">
              ما المهارات التي يتناولها اختبار الذكاء؟
            </h2>
            <p className="mx-auto max-w-2xl leading-8 text-[#647078]">
              صممنا اختبار الذكاء ليقدم مجموعة متنوعة من التحديات العقلية،
              موزعة على أربعة مجالات تساعدك على التعرف على جوانب مختلفة من
              طريقة تفكيرك وتحليلك للمعلومات.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {dimensions.map((dimension, index) => {
              const Icon = dimension.icon;

              return (
                <article
                  key={dimension.title}
                  className="rounded-2xl border border-[#E9E1D3] bg-white p-5"
                >
                  <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-[#F7F0E2] text-[#B88936]">
                    <Icon size={23} />
                  </div>
                  <h3 className="mb-2 font-bold text-[#1D2428]">
                    {index + 1}. {dimension.title}
                  </h3>
                  <p className="text-sm leading-7 text-[#647078]">
                    {dimension.description}
                  </p>
                </article>
              );
            })}
          </div>
        </section>

        <section className="mt-12 rounded-2xl border border-[#E9DFC9] bg-[#F7F0E2] p-5 sm:p-7">
          <div className="mb-4 flex items-center gap-3">
            <Target className="text-[#B88936]" size={25} />
            <h2 className="text-xl font-bold text-[#1D2428]">
              مستويات صعوبة الأسئلة
            </h2>
          </div>
          <p className="mb-5 leading-8 text-[#59656B]">
            يتدرج اختبار الذكاء من الأسئلة المباشرة إلى التحديات التي تحتاج
            إلى مزيد من التحليل والتركيز، حتى تحصل على تجربة متنوعة لا تعتمد
            على نوع واحد من الأسئلة.
          </p>

          <div className="grid gap-3 sm:grid-cols-3">
            <div className="rounded-xl bg-white p-4">
              <h3 className="mb-2 font-bold text-[#176F6D]">المستوى السهل</h3>
              <p className="text-sm leading-7 text-[#647078]">
                12 سؤالًا لقياس المهارات الأساسية والتعرف على الأنماط والعلاقات الواضحة.
              </p>
            </div>
            <div className="rounded-xl bg-white p-4">
              <h3 className="mb-2 font-bold text-[#8B672B]">المستوى المتوسط</h3>
              <p className="text-sm leading-7 text-[#647078]">
                16 سؤالًا تتطلب الربط بين المعلومات واستخدام أكثر من خطوة في التفكير.
              </p>
            </div>
            <div className="rounded-xl bg-white p-4">
              <h3 className="mb-2 font-bold text-[#72572E]">المستوى المتقدم</h3>
              <p className="text-sm leading-7 text-[#647078]">
                12 سؤالًا تقدم تحديات أكثر تعقيدًا في التحليل والاستنتاج واكتشاف الأنماط.
              </p>
            </div>
          </div>
        </section>

        <section className="mt-12">
          <div className="mb-5 text-center">
            <h2 className="mb-3 text-2xl font-bold text-[#1D2428]">
              كيف يعمل اختبار الذكاء؟
            </h2>
            <p className="mx-auto max-w-2xl leading-8 text-[#647078]">
              يمكنك إجراء الاختبار بسهولة من الهاتف أو الكمبيوتر، دون تسجيل
              أو تثبيت أي برنامج.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {[
              {
                title: 'ابدأ الاختبار',
                description: 'اقرأ التعليمات واختر ما إذا كنت تريد تشغيل المؤقت الاختياري.',
              },
              {
                title: 'أجب عن الأسئلة',
                description: 'اختر إجابة واحدة لكل سؤال، وانتقل تلقائيًا بعد الاختيار.',
              },
              {
                title: 'اكتشف نتيجتك',
                description: 'تعرف على عدد الإجابات الصحيحة ونسبة أدائك الإجمالية.',
              },
              {
                title: 'راجع تحليلك',
                description: 'قارن أداءك في المجالات الأربعة، واطلع على شرح الإجابات.',
              },
            ].map((step, index) => (
              <article
                key={step.title}
                className="flex gap-3 rounded-xl border border-[#E9E1D3] bg-white p-4"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#E8F5F2] font-bold text-[#176F6D]">
                  {index + 1}
                </span>
                <div>
                  <h3 className="mb-1 font-bold text-[#1D2428]">{step.title}</h3>
                  <p className="text-sm leading-7 text-[#647078]">
                    {step.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-12 rounded-2xl border border-[#E9E1D3] bg-white p-5 sm:p-7">
          <div className="mb-4 flex items-center gap-3">
            <Clock3 className="text-[#B88936]" size={24} />
            <h2 className="text-xl font-bold text-[#1D2428]">
              هل الوقت مهم في اختبار الذكاء؟
            </h2>
          </div>
          <p className="leading-8 text-[#647078]">
            الوقت المقترح لإكمال الاختبار هو 15 إلى 20 دقيقة، لكنه ليس حدًا
            إلزاميًا. يمكنك تشغيل المؤقت لمتابعة المدة أو تركه متوقفًا.
            لا تؤثر سرعة الإجابة في النتيجة، ولا توجد عقوبة على التفكير
            بهدوء أو مراجعة السؤال قبل اختيار الإجابة.
          </p>
        </section>

        <section className="mt-12">
          <div className="mb-5 flex items-center gap-3">
            <ShieldCheck className="text-[#B88936]" size={25} />
            <h2 className="text-2xl font-bold text-[#1D2428]">
              كيف تفهم نتيجة اختبار الذكاء؟
            </h2>
          </div>
          <div className="rounded-2xl border border-[#E9E1D3] bg-white p-5 sm:p-6">
            <p className="leading-8 text-[#647078]">
              تعرض النتيجة عدد الإجابات الصحيحة من أصل 40، والنسبة المئوية
              للأداء، ومستوى وصفيًا للنتيجة. كما يعرض الاختبار تحليلًا مستقلًا
              لكل مجال من المجالات الأربعة، حتى تتمكن من معرفة الجوانب التي
              حققت فيها أداءً أعلى.
            </p>
            <p className="mt-3 leading-8 text-[#647078]">
              تذكر أن هذه النتيجة تصف أداءك في أسئلة Intooly الحالية فقط.
              لا تمثل رقم معدل ذكاء معياريًا، ولا ينبغي استخدامها للمقارنة
              العلمية بين الأشخاص أو لاتخاذ قرارات تشخيصية أو تعليمية أو مهنية.
            </p>
          </div>
        </section>

        <section className="mt-12">
          <div className="mb-5 text-center">
            <h2 className="mb-3 text-2xl font-bold text-[#1D2428]">
              نصائح قبل إجراء اختبار الذكاء
            </h2>
            <p className="mx-auto max-w-2xl leading-8 text-[#647078]">
              للحصول على تجربة أفضل، حاول الإجابة في مكان هادئ وبتركيز.
            </p>
          </div>

          <ul className="space-y-3 rounded-2xl border border-[#E9E1D3] bg-white p-5 sm:p-6">
            {[
              'اختر وقتًا مناسبًا لا تكون فيه مشتت الانتباه.',
              'اقرأ السؤال وجميع الاختيارات قبل تحديد إجابتك.',
              'حاول فهم النمط أو العلاقة بدلًا من التخمين السريع.',
              'استفد من شرح الإجابات بعد انتهاء الاختبار.',
              'تعامل مع النتيجة باعتبارها فرصة للتعلم والتدريب، لا حكمًا نهائيًا على قدراتك.',
            ].map((tip) => (
              <li key={tip} className="flex items-start gap-3 text-sm leading-7 text-[#59656B]">
                <CheckIcon />
                <span>{tip}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-12">
          <div className="mb-5 text-center">
            <h2 className="mb-3 text-2xl font-bold text-[#1D2428]">
              الأسئلة الشائعة حول اختبار الذكاء
            </h2>
            <p className="text-sm leading-7 text-[#647078]">
              إجابات عن أكثر الأسئلة شيوعًا قبل بدء الاختبار.
            </p>
          </div>

          <div className="space-y-3">
            {faqs.map((faq) => (
              <details
                key={faq.question}
                className="group rounded-xl border border-[#E9E1D3] bg-white p-4"
              >
                <summary className="cursor-pointer list-none font-semibold leading-7 text-[#1D2428] marker:hidden">
                  <span className="flex items-center justify-between gap-3">
                    {faq.question}
                    <span className="text-[#B88936] transition group-open:rotate-180">
                      <ArrowRight size={18} className="-rotate-90" />
                    </span>
                  </span>
                </summary>
                <p className="mt-3 border-t border-[#EEE9DF] pt-3 text-sm leading-8 text-[#647078]">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </section>

        <section className="mt-12 border-t border-[#EEE9DF] pt-8">
          <h2 className="mb-6 text-right text-xl font-black text-[#1D2428] md:text-2xl">
            أدوات ذات صلة
          </h2>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            <Link
              href="/tools/personality-tests/personality-test"
              className="group flex min-h-[128px] flex-col items-center justify-center rounded-xl border border-[#E5E7EB] bg-white px-3 py-4 text-center transition-all duration-200 hover:-translate-y-1 hover:border-[#B88936] hover:shadow-md"
            >
              <Brain className="mb-3 h-7 w-7 text-[#B88936] transition-transform group-hover:scale-110" />

              <h3 className="text-sm font-black text-[#1D2428]">
                اختبار الشخصية
              </h3>

              <p className="mt-1 text-xs leading-5 text-[#647078]">
                اكتشف السمات الخمس الكبرى
              </p>
            </Link>
          </div>
        </section>
        <p className="mt-8 text-center text-xs leading-7 text-[#899195]">
          اختبار الذكاء من Intooly أداة تعليمية وتدريبية مجانية. النتائج مؤشر
          لأدائك في أسئلة هذه الأداة وليست درجة IQ معيارية أو تقييمًا تشخيصيًا معتمدًا.
        </p>
      </div>
    </main>
  );
}

function CheckIcon() {
  return (
    <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#E8F5F2] text-[#176F6D]">
      <ShieldCheck size={14} />
    </span>
  );
}
