"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  Heart,
  ArrowRight,
  Check,
  Sparkles,
  RotateCcw,
  Share2,
  Download,
  Crown,
  Star,
  Flower2,
} from "lucide-react";

type Question = {
  text: string;
  axis: number;
  reverse?: boolean;
};

const questions: Question[] = [
  { text: "عندما تكونين متعبة، هل تحبين أن يلاحظ أحد ذلك ويهتم بك دون أن تطلبي؟", axis: 0 },
  { text: "هل يسعدك أن يسأل عنك شخص تحبينه أكثر من مرة خلال اليوم؟", axis: 0 },
  { text: "عندما تجلسين مع صديقاتك، هل تحبين أن تكوني محط اهتمامهن؟", axis: 0 },
  { text: "هل تشعرين بالسعادة عندما يتذكر الآخرون تفاصيل صغيرة تخصك؟", axis: 0 },

  { text: "هل تحبين أن يقوم شخص قريب منك ببعض الأشياء نيابة عنك بدافع الاهتمام؟", axis: 1 },
  { text: "عندما يقدم لك أحدهم المساعدة، هل تحبين أن يتولى الأمر بدلًا منك؟", axis: 1 },
  { text: "هل تستمتعين عندما يهتم بك الآخرون ويحرصون على راحتك؟", axis: 1 },
  { text: "هل تحبين أن تجدي شخصًا يساندك حتى في الأمور البسيطة؟", axis: 1 },

  { text: "عندما تريدين شيئًا، هل تطلبينه ممن تحبين بوضوح؟", axis: 2 },
  { text: "هل تخبرين المقربين منك عندما تحتاجين إلى الاهتمام أو الدعم؟", axis: 2 },
  { text: "إذا شعرت بالضيق، هل تحبين أن يلاحظ الآخرون ذلك ويقتربوا منك؟", axis: 2 },
  { text: "هل تستطيعين التعبير عن رغبتك في الحصول على بعض الاهتمام دون حرج؟", axis: 2 },

  { text: "هل تسعدك الهدايا البسيطة حتى دون مناسبة؟", axis: 3 },
  { text: "هل تحبين أن يفاجئك شخص قريب منك بشيء تعرفين أنه يسعدك؟", axis: 3 },
  { text: "هل تفضلين أن يتذكر المقربون منك المناسبات والتفاصيل الخاصة بك؟", axis: 3 },
  { text: "هل تعتبرين الاهتمام بالتفاصيل الصغيرة دليلًا مهمًا على المحبة؟", axis: 3 },

  { text: "عندما تواجهين مشكلة، هل تفضلين حلها بنفسك قبل طلب المساعدة؟", axis: 4, reverse: true },
  { text: "هل تشعرين بالراحة عندما تنجزين أمورك دون الاعتماد على الآخرين؟", axis: 4, reverse: true },
  { text: "إذا لم يهتم بك أحد في موقف معين، هل تستطيعين التعامل مع الأمر دون انزعاج كبير؟", axis: 4, reverse: true },
  { text: "هل تفضلين اتخاذ قراراتك بنفسك حتى عندما يعرض الآخرون مساعدتك؟", axis: 4, reverse: true },
];

const axes = [
  "حب الاهتمام",
  "تقبل التدليل والرعاية",
  "التعبير عن الاحتياجات",
  "حب المفاجآت والاهتمام الخاص",
  "الاستقلالية والاعتماد على النفس",
];

const choices = [
  { label: "أبدًا", value: 0 },
  { label: "نادرًا", value: 1 },
  { label: "أحيانًا", value: 2 },
  { label: "في معظم الأحيان", value: 3 },
  { label: "دائمًا", value: 4 },
];

const profiles = [
  {
    min: 0,
    max: 14,
    title: "الشخصية المستقلة",
    description: "تحبين الاعتماد على نفسك، وتجدين راحتك في إنجاز أمورك بطريقتك الخاصة. استقلاليتك جزء جميل من شخصيتك.",
    icon: "🌷",
  },
  {
    min: 15,
    max: 29,
    title: "مستقلة مع لمسة حنان",
    description: "توازنين بين الاعتماد على نفسك وتقدير اهتمام الآخرين. تحبين القرب، لكنك لا تتخلين عن مساحتك الخاصة.",
    icon: "🌸",
  },
  {
    min: 30,
    max: 44,
    title: "الدلع الهادئ",
    description: "تحبين الاهتمام اللطيف والتفاصيل الجميلة دون مبالغة. بالنسبة لك، أبسط لفتة قد تصنع يومًا سعيدًا.",
    icon: "💕",
  },
  {
    min: 45,
    max: 59,
    title: "محبة الاهتمام",
    description: "تقدّرين السؤال والاحتواء والكلمات الجميلة. يسعدك أن تشعري بأنك حاضرة في بال الأشخاص المقربين منك.",
    icon: "💗",
  },
  {
    min: 60,
    max: 74,
    title: "دلع لطيف",
    description: "تحبين أن تشعري بالاهتمام والرعاية، وتستمتعين بالمفاجآت واللفتات الرقيقة التي تجعلك مميزة.",
    icon: "🎀",
  },
  {
    min: 75,
    max: 89,
    title: "مدللة بطبعها",
    description: "تحبين الأجواء الدافئة والاهتمام الواضح، وتستمتعين عندما يحرص المقربون منك على إسعادك.",
    icon: "👑",
  },
  {
    min: 90,
    max: 100,
    title: "VIP الدلع",
    description: "الاهتمام والتفاصيل والمفاجآت الصغيرة تصنع عالمك الجميل. تحبين أن تعيشي لحظات مليئة بالحنان والتقدير.",
    icon: "✨",
  },
];

const storageKey = "intooly-dala-test-v1";

export default function DalaTest() {
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [current, setCurrent] = useState(0);
  const [finished, setFinished] = useState(false);
  const [hydrated, setHydrated] = useState(false);
  const [isAdvancing, setIsAdvancing] = useState(false);

  const cardRef = useRef<HTMLDivElement>(null);
  const advanceTimer = useRef<number | null>(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(storageKey);

      if (saved) {
        const data = JSON.parse(saved);

        if (data && typeof data.answers === "object") {
          setAnswers(data.answers);
          setCurrent(
            Math.min(
              Math.max(Number(data.current) || 0, 0),
              questions.length - 1
            )
          );
          setFinished(Boolean(data.finished));
        }
      }
    } catch {
      localStorage.removeItem(storageKey);
    }

    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) {
      localStorage.setItem(
        storageKey,
        JSON.stringify({ answers, current, finished })
      );
    }
  }, [answers, current, finished, hydrated]);

  useEffect(() => {
    return () => {
      if (advanceTimer.current !== null) {
        window.clearTimeout(advanceTimer.current);
      }
    };
  }, []);

  const total = useMemo(
    () =>
      questions.reduce((sum, question, index) => {
        const value = answers[index];

        return (
          sum +
          (value === undefined
            ? 0
            : question.reverse
              ? 4 - value
              : value)
        );
      }, 0),
    [answers]
  );

  const percentage = Math.round((total / 80) * 100);

  const axisScores = axes.map((name, axis) => {
    const score = questions.reduce((sum, question, index) => {
      if (question.axis !== axis || answers[index] === undefined) {
        return sum;
      }

      return (
        sum +
        (question.reverse ? 4 - answers[index] : answers[index])
      );
    }, 0);

    return {
      name,
      score,
      percentage: Math.round((score / 16) * 100),
    };
  });

  const profile =
    profiles.find(
      (item) => percentage >= item.min && percentage <= item.max
    ) ?? profiles[0];

  const progress = Object.keys(answers).length;

  const choose = (value: number) => {
    if (isAdvancing) return;

    if (advanceTimer.current !== null) {
      window.clearTimeout(advanceTimer.current);
    }

    setAnswers((previous) => ({
      ...previous,
      [current]: value,
    }));

    setIsAdvancing(true);

    advanceTimer.current = window.setTimeout(() => {
      if (current === questions.length - 1) {
        setFinished(true);
      } else {
        setCurrent((previous) =>
          Math.min(questions.length - 1, previous + 1)
        );
      }

      setIsAdvancing(false);
      advanceTimer.current = null;
    }, 420);
  };

  const reset = () => {
    if (advanceTimer.current !== null) {
      window.clearTimeout(advanceTimer.current);
      advanceTimer.current = null;
    }

    setAnswers({});
    setCurrent(0);
    setFinished(false);
    setIsAdvancing(false);
    localStorage.removeItem(storageKey);
  };

  const share = async () => {
    const resultText =
      `نتيجتي في اختبار الدلع: ${percentage}% 💗\n` +
      `${profile.title}\n` +
      "جربي الاختبار واكتشفي نتيجتك!";

    const url = window.location.origin + "/tools/dala-test";

    try {
      if (navigator.share) {
        await navigator.share({
          title: "نتيجتي في اختبار الدلع",
          text: resultText,
          url,
        });
      } else if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(`${resultText}\n${url}`);
        alert("تم نسخ النتيجة والرابط، يمكنك مشاركتهما مع صديقاتك.");
      } else {
        window.prompt("انسخي النتيجة والرابط:", `${resultText}\n${url}`);
      }
    } catch {
      // تجاهل إلغاء نافذة المشاركة من المستخدم.
    }
  };

  const downloadCard = async () => {
    if (!cardRef.current) return;

    try {
      const html2canvas = (await import("html2canvas")).default;

      const canvas = await html2canvas(cardRef.current, {
        scale: 2,
        backgroundColor: "#fff9fc",
        useCORS: true,
      });

      const link = document.createElement("a");
      link.download = "intooly-dala-result.png";
      link.href = canvas.toDataURL("image/png");
      link.click();
    } catch {
      alert("تعذر إنشاء الصورة حاليًا. يمكنك استخدام زر مشاركة النتيجة.");
    }
  };

  if (!hydrated) {
    return (
      <div className="mx-auto w-full max-w-3xl px-4 py-16 text-center text-pink-700">
        جاري تجهيز الاختبار...
      </div>
    );
  }

  return (
    <>
      <style>{`
        @keyframes dalaFadeUp {
          from { opacity: 0; transform: translateY(12px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes dalaGradient {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }

        @keyframes dalaPop {
          0% { transform: scale(.96); }
          65% { transform: scale(1.025); }
          100% { transform: scale(1); }
        }

        .dala-question-enter {
          animation: dalaFadeUp .38s ease-out both;
        }

        .dala-hero-gradient {
          background-size: 200% 200%;
          animation: dalaGradient 10s ease infinite;
        }

        .dala-answer-selected {
          animation: dalaPop .32s ease-out both;
        }

        @media (prefers-reduced-motion: reduce) {
          .dala-question-enter,
          .dala-hero-gradient,
          .dala-answer-selected {
            animation: none !important;
          }
        }
      `}</style>

      <div
        dir="rtl"
        className="mx-auto w-full max-w-4xl overflow-hidden px-3 py-6 sm:px-5 sm:py-10 md:px-6"
      >
        {!finished ? (
          <section className="overflow-hidden rounded-2xl border border-pink-100 bg-white shadow-[0_18px_60px_-25px_rgba(190,90,130,0.28)] sm:rounded-[2rem]">
            <div className="dala-hero-gradient relative isolate overflow-hidden bg-gradient-to-l from-[#fff0f5] via-[#fff8f8] to-[#fff4df] px-4 py-8 text-center sm:px-8 sm:py-10 md:px-12">
              <div className="pointer-events-none absolute -right-12 -top-12 -z-10 h-40 w-40 rounded-full bg-pink-200/30 blur-2xl" />
              <div className="pointer-events-none absolute -bottom-16 -left-12 -z-10 h-44 w-44 rounded-full bg-amber-200/40 blur-2xl" />

              <span className="inline-flex items-center gap-2 rounded-full border border-pink-100 bg-white/80 px-4 py-2 text-xs font-bold text-pink-700 shadow-sm sm:text-sm">
                <Sparkles className="h-4 w-4" />
                اختبار ترفيهي خفيف ولطيف
              </span>

              <h1 className="mt-5 flex flex-wrap items-center justify-center gap-2 text-2xl font-black leading-relaxed text-slate-800 sm:gap-3 sm:text-3xl md:text-4xl">
                <Heart
                  aria-hidden="true"
                  className="h-6 w-6 shrink-0 drop-shadow-sm sm:h-7 sm:w-7"
                  fill="#EC4899"
                  stroke="#DB2777"
                  strokeWidth={1.8}
                />
                <span>اختبار الدلع</span>
                <Sparkles className="h-5 w-5 text-amber-500 sm:h-6 sm:w-6" />
              </h1>

              <p className="mx-auto mt-3 max-w-2xl text-sm leading-8 text-slate-600 sm:text-base">
                اكتشفي نسبة الدلع في شخصيتك من خلال 20 سؤالًا بسيطًا،
                وتعرّفي على أسلوبك في الاهتمام والتدليل والمفاجآت والاستقلالية.
              </p>

              <div className="mt-6 flex flex-wrap items-center justify-center gap-2 text-xs font-bold sm:gap-3 sm:text-sm">
                <span className="rounded-full border border-white/80 bg-white/75 px-3 py-2 text-pink-700 shadow-sm">
                  20 سؤالًا
                </span>
                <span className="rounded-full border border-white/80 bg-white/75 px-3 py-2 text-pink-700 shadow-sm">
                  مجاني
                </span>
                <span className="rounded-full border border-white/80 bg-white/75 px-3 py-2 text-pink-700 shadow-sm">
                  دون تسجيل
                </span>
              </div>
            </div>

            <div className="px-4 py-6 sm:px-8 sm:py-9 md:px-10">
              <div className="mb-5 flex flex-wrap items-center justify-between gap-2 text-xs font-bold text-slate-500 sm:text-sm">
                <span>
                  السؤال {current + 1} من {questions.length}
                </span>
                <span className="text-pink-600">
                  {Math.round((progress / questions.length) * 100)}% مكتمل
                </span>
              </div>

              <div
                className="mb-8 h-2.5 overflow-hidden rounded-full bg-pink-50"
                role="progressbar"
                aria-label="تقدم الاختبار"
                aria-valuemin={0}
                aria-valuemax={questions.length}
                aria-valuenow={progress}
              >
                <div
                  className="h-full rounded-full bg-gradient-to-l from-pink-500 via-rose-400 to-amber-400 transition-all duration-500"
                  style={{
                    width: `${(progress / questions.length) * 100}%`,
                  }}
                />
              </div>

              <div key={current} className="dala-question-enter">
                <div className="mb-3 flex items-center gap-2 text-sm font-bold text-amber-700">
                  <Sparkles className="h-4 w-4 shrink-0" />
                  <span>{axes[questions[current].axis]}</span>
                </div>

                <h2 className="min-h-0 break-words text-lg font-extrabold leading-9 text-slate-800 sm:min-h-20 sm:text-2xl">
                  {questions[current].text}
                </h2>

                <p className="mb-5 mt-3 text-sm leading-7 text-slate-500">
                  اختاري الإجابة الأقرب إلى شخصيتك:
                </p>

                <div className="grid grid-cols-1 gap-3 min-[420px]:grid-cols-2">
                  {choices.map((choice) => {
                    const selected = answers[current] === choice.value;

                    return (
                      <button
                        key={choice.value}
                        type="button"
                        disabled={isAdvancing}
                        aria-pressed={selected}
                        onClick={() => choose(choice.value)}
                        className={`flex min-h-14 min-w-0 items-center justify-between gap-3 rounded-2xl border px-4 py-3 text-right text-sm font-bold transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md active:scale-[0.98] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-pink-200 disabled:cursor-wait sm:text-base ${
                          selected
                            ? "dala-answer-selected border-pink-400 bg-gradient-to-l from-pink-50 to-rose-50 text-pink-700 ring-2 ring-pink-100"
                            : "border-slate-200 bg-white text-slate-700 hover:border-pink-300 hover:bg-pink-50/60"
                        }`}
                      >
                        <span>{choice.label}</span>

                        <span
                          className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition-all ${
                            selected
                              ? "border-pink-500 bg-pink-500 text-white"
                              : "border-slate-300 bg-white"
                          }`}
                        >
                          {selected && <Check className="h-4 w-4" />}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div className="mt-7 flex min-h-12 flex-wrap items-center justify-between gap-3 border-t border-pink-50 pt-5">
                  <button
                    type="button"
                    disabled={current === 0 || isAdvancing}
                    onClick={() =>
                      setCurrent((value) => Math.max(0, value - 1))
                    }
                    className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-bold text-slate-600 transition-all hover:border-pink-200 hover:bg-pink-50 hover:text-pink-700 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-pink-100 disabled:cursor-not-allowed disabled:opacity-40 sm:px-5"
                  >
                    <ArrowRight className="h-4 w-4" />
                    السابق
                  </button>

                  <span
                    aria-live="polite"
                    className="text-center text-xs font-medium text-pink-600 sm:text-sm"
                  >
                    {isAdvancing
                      ? "رائع! ننتقل للسؤال التالي..."
                      : "انتقلي تلقائيًا بعد اختيار الإجابة"}
                  </span>
                </div>
              </div>

              <p className="mt-6 text-center text-xs leading-6 text-slate-400">
                إجاباتك محفوظة على جهازك، ويمكنك العودة لإكمال الاختبار في أي وقت.
              </p>
            </div>
          </section>
        ) : (
          <section className="space-y-5 sm:space-y-6">
            <div
              ref={cardRef}
              className="overflow-hidden rounded-2xl border border-pink-100 bg-gradient-to-br from-[#fff7fa] via-white to-[#fff8e9] p-4 text-center shadow-[0_18px_50px_-30px_rgba(190,90,130,0.3)] sm:rounded-[2rem] sm:p-8 md:p-10"
            >
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-white text-amber-500 shadow-sm">
                <Crown className="h-8 w-8" />
              </div>

              <p className="mt-5 text-sm font-bold text-pink-600">
                نتيجتك في اختبار الدلع
              </p>

              <div className="my-3 text-5xl font-black text-pink-600 sm:text-6xl">
                {percentage}%
              </div>

              <div className="break-words text-xl font-black leading-relaxed text-slate-800 sm:text-2xl">
                {profile.icon} {profile.title}
              </div>

              <p className="mx-auto mt-4 max-w-2xl text-sm leading-8 text-slate-600 sm:text-base">
                {profile.description}
              </p>

              <div className="mx-auto mt-7 max-w-xl rounded-2xl border border-pink-100 bg-white/85 p-4 text-right sm:p-5">
                <h3 className="mb-5 flex items-center gap-2 font-black text-slate-800">
                  <Flower2 className="h-5 w-5 shrink-0 text-pink-500" />
                  تفاصيل شخصيتك
                </h3>

                <div className="space-y-5">
                  {axisScores.map((axis) => (
                    <div key={axis.name}>
                      <div className="mb-2 flex flex-wrap justify-between gap-2 text-xs font-bold text-slate-600 sm:text-sm">
                        <span>{axis.name}</span>
                        <span className="text-pink-600">
                          {axis.percentage}%
                        </span>
                      </div>

                      <div className="h-2.5 overflow-hidden rounded-full bg-pink-50">
                        <div
                          className="h-full rounded-full bg-gradient-to-l from-pink-500 to-amber-400 transition-all duration-700"
                          style={{ width: `${axis.percentage}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-7 text-sm font-bold text-amber-700">
                اختبار الدلع · Intooly
              </div>
            </div>

            <div className="rounded-2xl border border-amber-100 bg-amber-50/70 p-4 text-sm leading-8 text-amber-900 sm:p-5">
              <strong>تذكير لطيف:</strong> هذا الاختبار ترفيهي للتسلية واكتشاف
              التفضيلات الشخصية، وليس تقييمًا نفسيًا أو تشخيصًا علميًا. لا توجد
              نتيجة أفضل من الأخرى؛ لكل شخصية طريقتها الجميلة.
            </div>

            <div className="flex flex-col justify-center gap-3 min-[480px]:flex-row min-[480px]:flex-wrap">
              <button
                type="button"
                onClick={downloadCard}
                className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-l from-pink-600 to-rose-500 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-pink-100 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-pink-200 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-pink-200 active:scale-[0.98] min-[480px]:w-auto"
              >
                <Download className="h-4 w-4" />
                تحميل بطاقة النتيجة
              </button>

              <button
                type="button"
                onClick={share}
                className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl border border-pink-200 bg-white px-5 py-3 text-sm font-bold text-pink-700 transition-all duration-300 hover:-translate-y-1 hover:border-pink-400 hover:bg-pink-50 hover:shadow-lg focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-pink-100 active:scale-[0.98] min-[480px]:w-auto"
              >
                <Share2 className="h-4 w-4" />
                شاركي النتيجة
              </button>

              <button
                type="button"
                onClick={reset}
                className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-bold text-slate-600 transition-all duration-300 hover:-translate-y-1 hover:border-slate-300 hover:bg-slate-50 hover:shadow-md focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-slate-100 active:scale-[0.98] min-[480px]:w-auto"
              >
                <RotateCcw className="h-4 w-4" />
                إعادة الاختبار
              </button>
            </div>

            <div className="text-center text-sm leading-7 text-slate-500">
              <Star className="mb-1 inline h-4 w-4 text-amber-500" />
              أرسلي الاختبار لصديقاتك واكتشفن نتائجكن معًا!
            </div>
          </section>
        )}
      </div>
    </>
  );
}