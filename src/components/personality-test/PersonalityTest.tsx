'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  RotateCcw,
  Share2,
  Sparkles,
} from 'lucide-react';

import {
  ANSWER_OPTIONS,
  QUESTIONS,
} from '@/lib/personality-test/questions';

import { calculatePersonalityResults } from '@/lib/personality-test/scoring';

import type { DimensionResult } from '@/lib/personality-test/scoring';

const STORAGE_KEY = 'intooly-personality-test-v1';

interface SavedProgress {
  answers: Record<number, number>;
  currentQuestion: number;
  completed: boolean;
}

export default function PersonalityTest() {
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [completed, setCompleted] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [copied, setCopied] = useState(false);
  const [autoAdvanceQuestion, setAutoAdvanceQuestion] = useState<number | null>(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);

      if (saved) {
        const progress = JSON.parse(saved) as SavedProgress;

        const validAnswers: Record<number, number> = {};

        if (
          progress.answers &&
          typeof progress.answers === 'object' &&
          !Array.isArray(progress.answers)
        ) {
          for (const question of QUESTIONS) {
            const value = progress.answers[question.id];

            if (Number.isInteger(value) && value >= 1 && value <= 5) {
              validAnswers[question.id] = value;
            }
          }
        }

        setAnswers(validAnswers);

        const savedIndex = Number.isInteger(progress.currentQuestion)
          ? progress.currentQuestion
          : 0;

        setCurrentQuestion(
          Math.min(Math.max(savedIndex, 0), QUESTIONS.length - 1),
        );

        setCompleted(
          progress.completed === true &&
          Object.keys(validAnswers).length === QUESTIONS.length,
        );
      }
    } catch {
      localStorage.removeItem(STORAGE_KEY);
    }

    setLoaded(true);
  }, []);

  useEffect(() => {
    if (!loaded) return;

    const progress: SavedProgress = {
      answers,
      currentQuestion,
      completed,
    };

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // يستمر الاختبار حتى إذا تعذر حفظ التقدم في المتصفح.
    }
  }, [answers, currentQuestion, completed, loaded]);

  const question = QUESTIONS[currentQuestion];
  const selectedAnswer = answers[question.id];
  const answeredCount = Object.keys(answers).length;

  useEffect(() => {
    if (
      !loaded ||
      completed ||
      autoAdvanceQuestion !== question.id ||
      selectedAnswer === undefined
    ) {
      return;
    }

    const timer = window.setTimeout(() => {
      setAutoAdvanceQuestion(null);

      if (currentQuestion === QUESTIONS.length - 1) {
        if (answeredCount === QUESTIONS.length) {
          setCompleted(true);
        }
      } else {
        setCurrentQuestion((previous) => previous + 1);
      }
    }, 350);

    return () => window.clearTimeout(timer);
  }, [
    autoAdvanceQuestion,
    answeredCount,
    completed,
    currentQuestion,
    loaded,
    question.id,
    selectedAnswer,
  ]);
  const progressPercentage = (answeredCount / QUESTIONS.length) * 100;

  const results = useMemo<DimensionResult[] | null>(() => {
    if (!completed) return null;

    try {
      return calculatePersonalityResults(answers);
    } catch {
      return null;
    }
  }, [answers, completed]);

  function selectAnswer(value: number) {
    setAnswers((previous) => ({
      ...previous,
      [question.id]: value,
    }));
    setAutoAdvanceQuestion(question.id);
  }

  function goNext() {
    setAutoAdvanceQuestion(null);
    if (!selectedAnswer) return;

    if (currentQuestion === QUESTIONS.length - 1) {
      if (answeredCount === QUESTIONS.length) {
        setCompleted(true);
      }
      return;
    }

    setCurrentQuestion((previous) => previous + 1);
  }

  function goPrevious() {
    setAutoAdvanceQuestion(null);
    if (currentQuestion > 0) {
      setCurrentQuestion((previous) => previous - 1);
    }
  }

  function restartTest() {
    setAnswers({});
    setCurrentQuestion(0);
    setCompleted(false);
    setCopied(false);
  }

  async function shareResults() {
    if (!results) return;

    const summary = results
      .map((result) => `${result.name}: ${result.percentage}%`)
      .join('\n');

    const shareText =
      `نتائجي في اختبار الشخصية من Intooly:\n\n${summary}\n\nاكتشف سمات شخصيتك: https://intooly.com/tools/personality-tests/personality-test`;

    try {
      if (navigator.share) {
        await navigator.share({
          title: 'نتائجي في اختبار الشخصية',
          text: shareText,
        });
      } else {
        await navigator.clipboard.writeText(shareText);
        setCopied(true);
      }
    } catch {
      try {
        await navigator.clipboard.writeText(shareText);
        setCopied(true);
      } catch {
        setCopied(false);
      }
    }
  }

  if (!loaded) {
    return (
      <div
        className="mx-auto flex min-h-[320px] max-w-3xl items-center justify-center"
        dir="rtl"
      >
        <div className="text-center">
          <div className="mx-auto mb-3 h-9 w-9 animate-spin rounded-full border-4 border-[#E8D9BA] border-t-[#B88936]" />
          <p className="text-sm text-[#647078]">جارٍ تجهيز اختبار الشخصية...</p>
        </div>
      </div>
    );
  }

  if (completed && results) {
    return (
      <section dir="rtl" className="mx-auto w-full max-w-3xl">
        <div className="mb-6 text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#E8F5F2] text-[#176F6D]">
            <CheckCircle2 size={34} />
          </div>

          <span className="mb-2 inline-flex items-center gap-2 rounded-full bg-[#F7F0E2] px-4 py-2 text-sm font-semibold text-[#8B672B]">
            <Sparkles size={16} />
            اكتمل الاختبار
          </span>

          <h2 className="mb-3 text-2xl font-bold text-[#1D2428] md:text-3xl">
            ملامح شخصيتك في السمات الخمس
          </h2>

          <p className="mx-auto max-w-xl leading-8 text-[#647078]">
            هذه قراءة وصفية لإجاباتك تساعدك على استكشاف بعض جوانب شخصيتك.
            لا توجد نتيجة أفضل من الأخرى.
          </p>
        </div>

        <div className="mb-6 space-y-4">
          {results.map((result) => (
            <ResultCard key={result.id} result={result} />
          ))}
        </div>

        <div className="mb-6 rounded-2xl border border-[#E9E1D3] bg-[#FFFCF7] p-5 md:p-6">
          <h3 className="mb-2 text-lg font-bold text-[#1D2428]">
            كيف تستفيد من نتائجك؟
          </h3>
          <p className="leading-8 text-[#59656B]">
            استخدم هذه النتائج كنقطة بداية للتأمل في عاداتك وتفضيلاتك.
            قد تتغير بعض إجاباتك مع اختلاف تجاربك وظروف حياتك، لذلك لا
            تتعامل مع النتيجة باعتبارها وصفًا ثابتًا أو نهائيًا لشخصيتك.
          </p>
        </div>

        <div className="mb-6 flex flex-col gap-3 sm:flex-row">
          <button
            type="button"
            onClick={shareResults}
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#176F6D] px-5 py-3.5 font-semibold text-white transition hover:bg-[#125C5A]"
          >
            <Share2 size={18} />
            {copied ? 'تم نسخ النتائج' : 'مشاركة النتائج'}
          </button>

          <button
            type="button"
            onClick={restartTest}
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-[#DCCBAA] bg-white px-5 py-3.5 font-semibold text-[#72572E] transition hover:bg-[#F7F0E2]"
          >
            <RotateCcw size={18} />
            إعادة الاختبار
          </button>
        </div>

        <p className="mb-5 text-center text-sm leading-7 text-[#7A8589]">
          هذا الاختبار أداة ترفيهية واستكشافية مبنية على إطار السمات الخمس
          الكبرى، ولا يُعد اختبارًا نفسيًا تشخيصيًا أو مقياسًا سريريًا
          معتمدًا.
        </p>

        <div className="text-center">
          <Link
            href="/tools/personality-tests"
            className="inline-flex items-center gap-2 font-semibold text-[#176F6D] hover:underline"
          >
            <ArrowRight size={17} />
            العودة إلى اختبارات شخصية
          </Link>
        </div>
      </section>
    );
  }

  if (completed && !results) {
    return (
      <div dir="rtl" className="mx-auto max-w-2xl rounded-2xl border border-red-200 bg-white p-6 text-center">
        <p className="mb-4 text-[#1D2428]">
          تعذر حساب النتائج. يرجى إعادة الاختبار.
        </p>
        <button
          type="button"
          onClick={restartTest}
          className="rounded-xl bg-[#176F6D] px-5 py-3 font-semibold text-white"
        >
          إعادة الاختبار
        </button>
      </div>
    );
  }

  return (
    <section dir="rtl" className="mx-auto w-full max-w-3xl">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="text-sm font-semibold text-[#9A7437]">
            اختبار الشخصية
          </span>
          <p className="mt-1 text-sm text-[#647078]">
            السؤال {currentQuestion + 1} من {QUESTIONS.length}
          </p>
        </div>

        <span className="rounded-full bg-[#F7F0E2] px-3 py-2 text-sm font-semibold text-[#8B672B]">
          {answeredCount} من {QUESTIONS.length} إجابة
        </span>
      </div>

      <div
        className="mb-4 h-2.5 overflow-hidden rounded-full bg-[#EEE9DF]"
        role="progressbar"
        aria-label="تقدم الاختبار"
        aria-valuemin={0}
        aria-valuemax={QUESTIONS.length}
        aria-valuenow={answeredCount}
      >
        <div
          className="h-full rounded-full bg-[#1F928F] transition-all duration-300"
          style={{ width: `${progressPercentage}%` }}
        />
      </div>

      <div className="rounded-2xl border border-[#E9E1D3] bg-white p-4 shadow-sm sm:p-5 md:p-6">
        <div className="mb-4">
          <span className="mb-2 inline-flex rounded-lg bg-[#E8F5F2] px-3 py-1.5 text-xs font-semibold text-[#176F6D]">
            اختر الإجابة الأقرب إليك
          </span>

          <h2
            key={question.id}
            className="text-lg font-bold leading-8 text-[#1D2428] sm:text-xl md:text-2xl"
          >
            {question.text}
          </h2>

          <p className="mt-3 text-sm leading-7 text-[#7A8589]">
            أجب بناءً على ما تشعر به عادةً، وليس على ما تتمنى أن تكون عليه.
          </p>
        </div>

        <div className="space-y-2" role="radiogroup" aria-label="خيارات الإجابة">
          {ANSWER_OPTIONS.map((option) => {
            const isSelected = selectedAnswer === option.value;

            return (
              <button
                key={option.value}
                type="button"
                role="radio"
                aria-checked={isSelected}
                onClick={() => selectAnswer(option.value)}
                className={`flex w-full items-center gap-3 rounded-xl border px-3 py-2.5 text-right transition sm:p-3 ${
                  isSelected
                    ? 'border-[#1F928F] bg-[#EAF6F4] text-[#176F6D] ring-1 ring-[#1F928F]'
                    : 'border-[#E9E5DD] bg-[#FFFCF7] text-[#374247] hover:border-[#B88936] hover:bg-[#FBF7EF]'
                }`}
              >
                <span
                  className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border ${
                    isSelected
                      ? 'border-[#1F928F] bg-[#1F928F]'
                      : 'border-[#C9C4BA] bg-white'
                  }`}
                >
                  {isSelected && (
                    <span className="h-2 w-2 rounded-full bg-white" />
                  )}
                </span>

                <span className="font-medium leading-7">{option.label}</span>
              </button>
            );
          })}
        </div>

        <div className="mt-4 flex items-center justify-between gap-3 border-t border-[#EEE9DF] pt-4">
          <button
            type="button"
            onClick={goPrevious}
            disabled={currentQuestion === 0}
            className="inline-flex items-center gap-2 rounded-xl border border-[#DCD5C9] px-4 py-3 font-semibold text-[#59656B] transition hover:bg-[#F7F4EE] disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ArrowRight size={17} />
            السابق
          </button>

          <button
            type="button"
            onClick={goNext}
            disabled={!selectedAnswer}
            className="inline-flex items-center gap-2 rounded-xl bg-[#176F6D] px-5 py-3 font-semibold text-white transition hover:bg-[#125C5A] disabled:cursor-not-allowed disabled:opacity-40"
          >
            {currentQuestion === QUESTIONS.length - 1
              ? 'عرض النتائج'
              : 'التالي'}
            <ArrowLeft size={17} />
          </button>
        </div>
      </div>

      <div className="mt-3 flex items-center justify-center gap-2 text-center text-xs leading-5 text-[#7A8589]">
        <CheckCircle2 size={15} className="shrink-0 text-[#1F928F]" />
        يتم حفظ تقدمك على هذا الجهاز في المتصفح لمتابعة الاختبار لاحقًا.
      </div>
    </section>
  );
}

function ResultCard({ result }: { result: DimensionResult }) {
  const barColor =
    result.level === 'high'
      ? '#1F928F'
      : result.level === 'medium'
        ? '#B88936'
        : '#8A969B';

  return (
    <article className="rounded-2xl border border-[#E9E1D3] bg-white p-5 shadow-sm">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <h3 className="font-bold text-[#1D2428]">{result.name}</h3>
        <span className="rounded-full bg-[#F7F0E2] px-3 py-1.5 text-sm font-semibold text-[#72572E]">
          {result.levelLabel}
        </span>
      </div>

      <p className="mb-4 text-sm leading-7 text-[#647078]">
        {result.description}
      </p>

      <div className="flex items-center gap-3">
        <div
          className="h-3 flex-1 overflow-hidden rounded-full bg-[#EEE9DF]"
          role="progressbar"
          aria-label={`نسبة ${result.name}`}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={result.percentage}
        >
          <div
            className="h-full rounded-full transition-all duration-500"
            style={{
              width: `${result.percentage}%`,
              backgroundColor: barColor,
            }}
          />
        </div>

        <span className="min-w-12 text-left text-sm font-bold tabular-nums text-[#1D2428]">
          {result.percentage}%
        </span>
      </div>
    </article>
  );
}