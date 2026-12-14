import Link from 'next/link';
import { ArrowRight, Brain, ShieldCheck, Sparkles } from 'lucide-react';
import PersonalityTest from '@/components/personality-test/PersonalityTest';

const faqs = [
  {
    question: 'ما هو اختبار الشخصية؟',
    answer:
      'اختبار الشخصية مجموعة من الأسئلة تساعدك على استكشاف بعض سماتك وتفضيلاتك وفهم جوانب مختلفة من شخصيتك.',
  },
  {
    question: 'هل اختبار الشخصية مجاني؟',
    answer:
      'نعم، يمكنك إكمال الاختبار مجانًا دون الحاجة إلى إنشاء حساب.',
  },
  {
    question: 'كم يستغرق اختبار الشخصية؟',
    answer:
      'يتكون الاختبار من 30 سؤالًا، ويستغرق إكماله عادةً نحو 5 إلى 7 دقائق.',
  },
  {
    question: 'ما السمات التي يستكشفها الاختبار؟',
    answer:
      'يستكشف الانفتاح على التجارب، والضمير والانضباط، والانبساطية، والتوافق والتعاون، والاستقرار الانفعالي.',
  },
  {
    question: 'هل نتائج الاختبار تشخيص نفسي؟',
    answer:
      'لا. الاختبار أداة لاستكشاف الذات مبنية على إطار السمات الخمس الكبرى، ولا يُعد تشخيصًا نفسيًا أو تقييمًا سريريًا معتمدًا.',
  },
];

export default function PersonalityTestPage() {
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
          <Link
            href="/tools/personality-tests"
            className="transition hover:text-[#176F6D]"
          >
            اختبارات شخصية
          </Link>
          <span aria-hidden="true">/</span>
          <span className="font-semibold text-[#1D2428]">اختبار الشخصية</span>
        </nav>

        <header className="mb-4 rounded-2xl border border-[#E9DFC9] bg-[#F7F0E2] px-4 py-4 text-center sm:px-5 sm:py-5 md:px-8 md:py-6">
          <div className="mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#B88936] shadow-sm sm:h-11 sm:w-11">
            <Brain size={30} />
          </div>

          <span className="mb-2 inline-flex items-center gap-2 rounded-full border border-[#E6D7B8] bg-white/70 px-3 py-1 text-xs font-semibold text-[#8B672B] sm:text-sm">
            <Sparkles size={15} />
            اكتشف جوانب جديدة من شخصيتك
          </span>

          <h1 className="mb-2 text-2xl font-bold leading-tight text-[#1D2428] sm:text-3xl md:text-4xl">
            اختبار الشخصية
          </h1>

          <p className="mx-auto max-w-2xl text-sm leading-6 text-[#59656B] sm:text-base sm:leading-7">
            أجب عن 30 سؤالًا للتعرف على السمات الخمس الكبرى لشخصيتك،
            واكتشف قراءة وصفية لنقاط قوتك والجوانب التي يمكنك استكشافها
            وتطويرها.
          </p>

          <div className="mt-3 flex flex-wrap justify-center gap-2 text-xs font-medium text-[#72572E] sm:text-sm">
            <span className="rounded-full bg-white/80 px-3 py-1.5">
              30 سؤالًا
            </span>
            <span className="rounded-full bg-white/80 px-3 py-1.5">
              5 إلى 7 دقائق
            </span>
            <span className="rounded-full bg-white/80 px-3 py-1.5">
              مجاني وبدون تسجيل
            </span>
          </div>
        </header>

        <PersonalityTest />

        <section className="mt-14">
          <div className="mb-6 text-center">
            <h2 className="mb-3 text-2xl font-bold text-[#1D2428]">
              ما السمات التي يستكشفها اختبار الشخصية؟
            </h2>
            <p className="mx-auto max-w-2xl leading-8 text-[#647078]">
              يعتمد الاختبار على إطار السمات الخمس الكبرى (Big Five)،
              وهو إطار شائع في دراسة الفروق الفردية في الشخصية.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                name: 'الانفتاح على التجارب',
                description: 'الفضول وتقبل الأفكار والتجارب الجديدة.',
              },
              {
                name: 'الضمير والانضباط',
                description: 'التنظيم والالتزام وتحمل المسؤولية.',
              },
              {
                name: 'الانبساطية',
                description: 'التفاعل الاجتماعي والحيوية والتعبير عن النفس.',
              },
              {
                name: 'التوافق والتعاون',
                description: 'التفهم والتعاطف والتعاون مع الآخرين.',
              },
              {
                name: 'الاستقرار الانفعالي',
                description: 'التعامل مع الضغوط والمواقف المزعجة.',
              },
            ].map((dimension) => (
              <article
                key={dimension.name}
                className="rounded-2xl border border-[#E9E1D3] bg-white p-5"
              >
                <h3 className="mb-2 font-bold text-[#1D2428]">
                  {dimension.name}
                </h3>
                <p className="text-sm leading-7 text-[#647078]">
                  {dimension.description}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-12 rounded-2xl border border-[#DCEBE7] bg-[#F1F8F6] p-5 md:p-7">
          <div className="mb-3 flex items-center gap-2">
            <ShieldCheck className="shrink-0 text-[#176F6D]" size={22} />
            <h2 className="text-lg font-bold text-[#1D2428]">
              كيف تتعامل مع نتائج الاختبار؟
            </h2>
          </div>
          <p className="leading-8 text-[#59656B]">
            النتائج مؤشرات وصفية تساعدك على التأمل في سلوكك وتفضيلاتك،
            وليست تصنيفًا نهائيًا لشخصيتك. الأسئلة المستخدمة في هذه الأداة
            صياغة استكشافية خاصة بـ Intooly، ولم تخضع حتى الآن للتحقق
            السيكومتري أو المعايرة على عينة سكانية. لذلك لا تُستخدم النتائج
            للتشخيص النفسي أو لاتخاذ قرارات مهنية أو طبية.
          </p>
        </section>

        <section className="mt-14 rounded-2xl border border-[#E9E1D3] bg-white p-5 md:p-7">
          <h2 className="mb-4 text-2xl font-bold text-[#1D2428]">
            ما هو اختبار الشخصية وكيف يساعدك على اكتشاف ذاتك؟
          </h2>
          <div className="space-y-4 leading-8 text-[#59656B]">
            <p>
              اختبار الشخصية هو وسيلة منظمة لاستكشاف الأنماط التي تظهر في
              طريقة تفكيرك وتعاملك مع الآخرين واستجابتك للمواقف اليومية.
              ومن خلال الإجابة عن مجموعة من الأسئلة، يمكنك تكوين صورة أوضح
              عن بعض تفضيلاتك وسلوكياتك والجوانب التي تميز أسلوبك الشخصي.
            </p>
            <p>
              يتيح لك اختبار الشخصية المجاني من Intooly إجراء اختبار الشخصية
              بالعربي عبر الإنترنت دون تسجيل أو إنشاء حساب. يتكون الاختبار
              من 30 سؤالًا، وتساعد إجاباتك على استكشاف خمس سمات رئيسية
              مستوحاة من إطار السمات الخمس الكبرى المعروف باسم Big Five.
            </p>
            <p>
              إذا كنت تبحث عن اختبار تحليل الشخصية أو اختبار سمات الشخصية،
              فمن المهم أن تتذكر أن الشخصية متعددة الجوانب، ولا يمكن اختزال
              الإنسان في وصف واحد أو نتيجة ثابتة. الهدف من هذا الاختبار هو
              تقديم نقطة بداية للتأمل وفهم بعض أنماطك، وليس وضع تصنيف نهائي لك.
            </p>
          </div>
        </section>

        <section className="mt-12">
          <h2 className="mb-4 text-2xl font-bold text-[#1D2428]">
            كيف يعمل اختبار الشخصية أونلاين؟
          </h2>
          <div className="rounded-2xl border border-[#E9E1D3] bg-[#FFFCF7] p-5 md:p-7">
            <p className="mb-4 leading-8 text-[#59656B]">
              صُمم اختبار الشخصية ليكون سهل الاستخدام على الهاتف والكمبيوتر.
              أجب عن الأسئلة وفق ما ينطبق عليك عادةً، وليس وفق ما تتمنى
              أن تكون عليه. بعد إكمال الإجابات، تُحسب درجات وصفية لكل سمة
              وتظهر لك قراءة تساعدك على فهم النتيجة.
            </p>
            <ol className="list-decimal space-y-3 pr-6 leading-8 text-[#59656B]">
              <li>ابدأ الاختبار واقرأ كل عبارة بهدوء.</li>
              <li>اختر الإجابة الأقرب إلى سلوكك المعتاد.</li>
              <li>انتقل تلقائيًا إلى السؤال التالي بعد اختيار الإجابة.</li>
              <li>أكمل الأسئلة الثلاثين للحصول على ملخص السمات الخمس.</li>
              <li>راجع النتيجة وتأمل في الجوانب التي قد ترغب في تطويرها.</li>
            </ol>
          </div>
        </section>

        <section className="mt-12">
          <h2 className="mb-4 text-2xl font-bold text-[#1D2428]">
            شرح السمات الخمس الكبرى في تحليل الشخصية
          </h2>
          <p className="mb-5 leading-8 text-[#647078]">
            يُعرف نموذج Big Five بأنه إطار لوصف الشخصية من خلال خمسة أبعاد
            واسعة. لا تعني هذه الأبعاد أن هناك شخصية أفضل من أخرى؛ فلكل
            سمة جوانب قد تكون مفيدة بحسب الموقف والظروف.
          </p>
          <div className="grid gap-4 sm:grid-cols-2">
            <article className="rounded-2xl border border-[#E9E1D3] bg-white p-5">
              <h3 className="mb-2 font-bold text-[#1D2428]">الانفتاح على التجارب</h3>
              <p className="leading-7 text-[#647078]">
                يرتبط بالفضول الفكري والخيال والاستعداد للتعرف على أفكار
                وثقافات وتجارب مختلفة. قد يظهر في حب التعلم وتجربة طرق
                جديدة في حل المشكلات.
              </p>
            </article>
            <article className="rounded-2xl border border-[#E9E1D3] bg-white p-5">
              <h3 className="mb-2 font-bold text-[#1D2428]">الضمير والانضباط</h3>
              <p className="leading-7 text-[#647078]">
                يتصل بالتنظيم والالتزام وتحمل المسؤولية والمثابرة.
                يظهر في التخطيط للمهام والحرص على إنجازها واحترام المواعيد.
              </p>
            </article>
            <article className="rounded-2xl border border-[#E9E1D3] bg-white p-5">
              <h3 className="mb-2 font-bold text-[#1D2428]">الانبساطية</h3>
              <p className="leading-7 text-[#647078]">
                تتعلق بدرجة الميل إلى التفاعل الاجتماعي والمبادرة
                والتعبير عن النفس. ولا يعني انخفاضها بالضرورة ضعف
                المهارات الاجتماعية أو عدم القدرة على التواصل.
              </p>
            </article>
            <article className="rounded-2xl border border-[#E9E1D3] bg-white p-5">
              <h3 className="mb-2 font-bold text-[#1D2428]">التوافق والتعاون</h3>
              <p className="leading-7 text-[#647078]">
                يرتبط بالتعاطف والتفهم والثقة والتعاون مع الآخرين،
                وكيفية التعامل مع الاختلافات والخلافات في العلاقات اليومية.
              </p>
            </article>
            <article className="rounded-2xl border border-[#E9E1D3] bg-white p-5 sm:col-span-2">
              <h3 className="mb-2 font-bold text-[#1D2428]">الاستقرار الانفعالي</h3>
              <p className="leading-7 text-[#647078]">
                يصف بعض الفروق في التعامل مع الضغوط والمواقف المزعجة
                والتغيرات غير المتوقعة. ارتفاعه في هذا الاختبار يشير
                إلى إجابات تميل إلى الهدوء والتعافي من المواقف الصعبة،
                وليس إلى غياب المشاعر أو القلق تمامًا.
              </p>
            </article>
          </div>
        </section>

        <section className="mt-12 rounded-2xl border border-[#DCEBE7] bg-[#F1F8F6] p-5 md:p-7">
          <h2 className="mb-4 text-2xl font-bold text-[#1D2428]">
            كيف تفهم نتيجة اختبار الشخصية؟
          </h2>
          <div className="space-y-4 leading-8 text-[#59656B]">
            <p>
              يعرض التقرير درجة وصفية لكل واحدة من السمات الخمس، حتى تتمكن
              من ملاحظة الأبعاد التي حصلت على درجات أعلى أو أقل نسبيًا
              ضمن إجاباتك. اقرأ كل بُعد على حدة، ثم انظر إلى الصورة العامة
              بدل التركيز على رقم واحد فقط.
            </p>
            <p>
              الدرجة المرتفعة أو المتوسطة أو المنخفضة ليست حكمًا على قيمتك
              أو نجاحك، ولا تعني أن عليك تغيير شخصيتك. قد تكون بعض السمات
              مفيدة في مواقف معينة، بينما تحتاج مواقف أخرى إلى سلوك مختلف.
            </p>
            <p>
              تذكّر أن هذه النتيجة ناتجة عن أسئلة استكشافية أعدتها Intooly،
              وليست تقريرًا معياريًا معتمدًا أو مقارنة بنتائج مجموعة سكانية.
              استخدمها للتأمل الشخصي فقط.
            </p>
          </div>
        </section>

        <section className="mt-12">
          <h2 className="mb-4 text-2xl font-bold text-[#1D2428]">
            نصائح قبل إجراء اختبار تحليل الشخصية
          </h2>
          <ul className="list-disc space-y-3 pr-6 leading-8 text-[#59656B]">
            <li>أجب بناءً على سلوكك المعتاد خلال الفترة الأخيرة.</li>
            <li>لا تختَر الإجابة التي تبدو مثالية؛ اختر ما يصفك بصدق.</li>
            <li>لا تستغرق وقتًا طويلًا في تحليل كل عبارة.</li>
            <li>تذكر أن اختلاف تصرفاتك بين العمل والمنزل والمواقف الاجتماعية أمر طبيعي.</li>
            <li>لا تقارن نتيجتك بنتائج الآخرين؛ فلكل شخص ظروف وتجارب مختلفة.</li>
            <li>إذا أعدت الاختبار، فقد تتغير إجاباتك مع تغير الظروف أو طريقة فهمك للأسئلة.</li>
          </ul>
        </section>
        <section className="mt-14">
          <h2 className="mb-6 text-center text-2xl font-bold text-[#1D2428]">
            الأسئلة الشائعة حول اختبار الشخصية
          </h2>

          <div className="space-y-3">
            {faqs.map((faq) => (
              <details
                key={faq.question}
                className="group rounded-2xl border border-[#E9E1D3] bg-white p-5"
              >
                <summary className="cursor-pointer list-none font-bold leading-7 text-[#1D2428] marker:hidden">
                  <span className="flex items-center justify-between gap-4">
                    {faq.question}
                    <span className="text-xl text-[#B88936] transition-transform group-open:rotate-45">
                      +
                    </span>
                  </span>
                </summary>
                <p className="mt-4 border-t border-[#EEE9DF] pt-4 leading-8 text-[#647078]">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </section>

        <section className="mt-14 rounded-2xl border border-[#E9DFC9] bg-[#F7F0E2] p-5 text-center md:p-7">
          <h2 className="mb-3 text-2xl font-bold text-[#1D2428]">
            استكشف المزيد من اختبارات الشخصية
          </h2>
          <p className="mx-auto mb-5 max-w-2xl leading-8 text-[#59656B]">
            تفضل بزيارة قسم اختبارات شخصية في Intooly للتعرف على الاختبار
            المتاح حاليًا ومتابعة الاختبارات الجديدة عند إضافتها.
          </p>
          <Link
            href="/tools/personality-tests"
            className="inline-flex items-center gap-2 rounded-xl bg-[#176F6D] px-5 py-3 font-semibold text-white transition hover:bg-[#125B59]"
          >
            تصفح قسم اختبارات شخصية
            <ArrowRight size={18} />
          </Link>
        </section>
        <div className="mt-12 text-center">
          <Link
            href="/tools/personality-tests"
            className="inline-flex items-center gap-2 font-semibold text-[#176F6D] transition hover:underline"
          >
            <ArrowRight size={18} />
            العودة إلى قسم اختبارات شخصية
          </Link>
        </div>
      </div>
    </main>
  );
}