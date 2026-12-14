'use client';

import { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  ArrowLeft,
  Brain,
  CheckCircle2,
  Clock3,
  RotateCcw,
  Share2,
  Sparkles,
  Trophy,
  XCircle,
  Lightbulb,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';

import {
  IQ_QUESTIONS,
  IQ_DIMENSIONS,
  IQ_DIFFICULTIES,
  type IQQuestion,
} from '@/lib/iq-test/questions';

import {
  calculateIQResult,
  type IQAnswers,
  type IQTestResult,
} from '@/lib/iq-test/scoring';

const STORAGE_KEY = 'intooly-iq-test-v1';

interface SavedProgress {
  questions: IQQuestion[];
  answers: IQAnswers;
  currentQuestion: number;
  started: boolean;
  completed: boolean;
  timerEnabled: boolean;
  elapsedSeconds: number;
}

function shuffle<T>(items: T[]): T[] {
  const result = [...items];

  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }

  return result;
}

function createQuestionSet(): IQQuestion[] {
  return shuffle(IQ_QUESTIONS).map((question) => {
    const indexedChoices = question.choices.map((choice, index) => ({
      choice,
      isCorrect: index === question.correctIndex,
    }));

    const shuffledChoices = shuffle(indexedChoices);

    return {
      ...question,
      choices: shuffledChoices.map((item) => item.choice) as [
        string,
        string,
        string,
        string,
      ],
      correctIndex: shuffledChoices.findIndex((item) => item.isCorrect),
    };
  });
}

function formatTime(seconds: number): string {
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;

  return `${String(minutes).padStart(2, '0')}:${String(remainingSeconds).padStart(2, '0')}`;
}

export default function IQTest() {
  const [questions, setQuestions] = useState<IQQuestion[]>([]);
  const [answers, setAnswers] = useState<IQAnswers>({});
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [started, setStarted] = useState(false);
  const [completed, setCompleted] = useState(false);
  const [timerEnabled, setTimerEnabled] = useState(false);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [loaded, setLoaded] = useState(false);
  const [copied, setCopied] = useState(false);
  const [autoAdvanceQuestion, setAutoAdvanceQuestion] = useState<number | null>(null);
  const [showReview, setShowReview] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);

      if (saved) {
        const progress = JSON.parse(saved) as SavedProgress;

        const validQuestions =
          Array.isArray(progress.questions) &&
          progress.questions.length === IQ_QUESTIONS.length &&
          progress.questions.every((question) =>
            IQ_QUESTIONS.some((original) => original.id === question.id),
          );

        if (validQuestions) {
          setQuestions(progress.questions);
        }

        if (
          progress.answers &&
          typeof progress.answers === 'object' &&
          !Array.isArray(progress.answers)
        ) {
          const validAnswers: IQAnswers = {};

          for (const question of IQ_QUESTIONS) {
            const value = progress.answers[question.id];

            if (
              Number.isInteger(value) &&
              typeof value === 'number' &&
              value >= 0 &&
              value < 4
            ) {
              validAnswers[question.id] = value;
            }
          }

          setAnswers(validAnswers);
        }

        const savedIndex = Number.isInteger(progress.currentQuestion)
          ? progress.currentQuestion
          : 0;

        setCurrentQuestion(
          Math.min(Math.max(savedIndex, 0), IQ_QUESTIONS.length - 1),
        );

        setStarted(progress.started === true);
        setCompleted(
          progress.completed === true &&
          Object.keys(progress.answers || {}).length === IQ_QUESTIONS.length,
        );
        setTimerEnabled(progress.timerEnabled === true);
        setElapsedSeconds(
          Number.isFinite(progress.elapsedSeconds)
            ? Math.max(0, progress.elapsedSeconds)
            : 0,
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
      questions,
      answers,
      currentQuestion,
      started,
      completed,
      timerEnabled,
      elapsedSeconds,
    };

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // يستمر الاختبار حتى عند تعذر الحفظ المحلي.
    }
  }, [
    loaded,
    questions,
    answers,
    currentQuestion,
    started,
    completed,
    timerEnabled,
    elapsedSeconds,
  ]);

  useEffect(() => {
    if (!started || completed || !timerEnabled) return;

    const interval = window.setInterval(() => {
      setElapsedSeconds((previous) => previous + 1);
    }, 1000);

    return () => window.clearInterval(interval);
  }, [started, completed, timerEnabled]);

  const question = questions[currentQuestion];
  const selectedAnswer = question ? answers[question.id] : undefined;
  const answeredCount = Object.keys(answers).length;

  const progressPercentage =
    questions.length > 0
      ? (answeredCount / questions.length) * 100
      : 0;

  useEffect(() => {
    if (
      !loaded ||
      !started ||
      completed ||
      !question ||
      autoAdvanceQuestion !== question.id ||
      selectedAnswer === undefined
    ) {
      return;
    }

    const timeout = window.setTimeout(() => {
      setAutoAdvanceQuestion(null);

      if (currentQuestion === questions.length - 1) {
        if (answeredCount === questions.length) {
          setCompleted(true);
        }
      } else {
        setCurrentQuestion((previous) => previous + 1);
      }
    }, 850);

    return () => window.clearTimeout(timeout);
  }, [
    loaded,
    started,
    completed,
    question,
    autoAdvanceQuestion,
    selectedAnswer,
    currentQuestion,
    questions.length,
    answeredCount,
  ]);

  const results = useMemo<IQTestResult | null>(() => {
    if (!completed || questions.length === 0) return null;

    try {
      return calculateIQResult(answers, questions);
    } catch {
      return null;
    }
  }, [answers, completed, questions]);

  function startTest() {
    const newQuestions = createQuestionSet();

    setQuestions(newQuestions);
    setAnswers({});
    setCurrentQuestion(0);
    setElapsedSeconds(0);
    setCompleted(false);
    setStarted(true);
    setCopied(false);
    setShowReview(false);
    setAutoAdvanceQuestion(null);
  }

  function selectAnswer(value: number) {
    if (!question) return;

    setAnswers((previous) => ({
      ...previous,
      [question.id]: value,
    }));

    setAutoAdvanceQuestion(question.id);
  }

  function goNext() {
    setAutoAdvanceQuestion(null);

    if (selectedAnswer === undefined) return;

    if (currentQuestion === questions.length - 1) {
      if (answeredCount === questions.length) {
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
    setQuestions([]);
    setCurrentQuestion(0);
    setStarted(false);
    setCompleted(false);
    setElapsedSeconds(0);
    setCopied(false);
    setShowReview(false);
    setAutoAdvanceQuestion(null);
  }

  async function shareResults() {
    if (!results) return;

    const summary = [
      'نتيجتي في اختبار الذكاء من Intooly',
      `النتيجة: ${results.score} من ${results.maxScore}`,
      `نسبة الإجابات الصحيحة: ${results.percentage}%`,
      `مستوى الأداء: ${results.performanceLevel}`,
      '',
      ...results.dimensions.map(
        (item) => `${item.name}: ${item.correct}/${item.total} (${item.percentage}%)`,
      ),
      '',
      'جرّب الاختبار: https://intooly.com/tools/iq-test',
    ].join('\n');

    try {
      if (navigator.share) {
        await navigator.share({
          title: 'نتيجتي في اختبار الذكاء',
          text: summary,
        });
      } else {
        await navigator.clipboard.writeText(summary);
        setCopied(true);
      }
    } catch {
      try {
        await navigator.clipboard.writeText(summary);
        setCopied(true);
      } catch {
        setCopied(false);
      }
    }
  }

  if (!loaded) {
    return (
      <div
        dir="rtl"
        className="mx-auto flex min-h-[300px] items-center justify-center"
      >
        <div className="text-center">
          <div className="mx-auto mb-3 h-9 w-9 animate-spin rounded-full border-4 border-[#E8D9BA] border-t-[#B88936]" />
          <p className="text-sm text-[#647078]">جارٍ تجهيز اختبار الذكاء...</p>
        </div>
      </div>
    );
  }

  if (!started) {
    return (
      <section dir="rtl" className="mx-auto w-full max-w-3xl">
        <div className="rounded-2xl border border-[#E9E1D3] bg-white p-5 shadow-sm sm:p-7">
          <div className="mb-5 text-center">
            <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F7F0E2] text-[#B88936]">
              <Brain size={30} />
            </div>

            <h2 className="mb-2 text-2xl font-bold text-[#1D2428]">
              هل أنت مستعد لاختبار قدراتك؟
            </h2>

            <p className="mx-auto max-w-xl leading-8 text-[#647078]">
              أجب عن 40 سؤالًا متنوعًا، واكتشف أداءك في التفكير العددي
              والمنطقي واللفظي والبصري والمكاني.
            </p>
          </div>

          <div className="mb-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              { value: '40', label: 'سؤالًا' },
              { value: '4', label: 'مجالات عقلية' },
              { value: '15–20', label: 'دقيقة تقريبًا' },
              { value: 'مجاني', label: 'دون تسجيل' },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-xl bg-[#FFFCF7] p-3 text-center"
              >
                <p className="text-lg font-bold text-[#176F6D]">{item.value}</p>
                <p className="mt-1 text-xs text-[#647078]">{item.label}</p>
              </div>
            ))}
          </div>

          <div className="mb-5 space-y-3">
            <h3 className="font-bold text-[#1D2428]">المجالات التي ستختبرها</h3>

            {IQ_DIMENSIONS.map((dimension) => (
              <div
                key={dimension.id}
                className="rounded-xl border border-[#EEE9DF] bg-[#FFFCF7] p-3"
              >
                <h4 className="mb-1 font-semibold text-[#176F6D]">
                  {dimension.name}
                </h4>
                <p className="text-sm leading-6 text-[#647078]">
                  {dimension.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mb-5 rounded-xl border border-[#E9DFC9] bg-[#F7F0E2] p-4">
            <label className="flex cursor-pointer items-start gap-3">
              <input
                type="checkbox"
                checked={timerEnabled}
                onChange={(event) => setTimerEnabled(event.target.checked)}
                className="mt-1 h-4 w-4 accent-[#176F6D]"
              />
              <span>
                <span className="flex items-center gap-2 font-semibold text-[#72572E]">
                  <Clock3 size={17} />
                  تشغيل المؤقت الاختياري
                </span>
                <span className="mt-1 block text-sm leading-6 text-[#796B54]">
                  يعرض مدة إكمال الاختبار فقط، ولا يؤثر على درجتك أو تقييمك.
                </span>
              </span>
            </label>
          </div>

          <button
            type="button"
            onClick={startTest}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#176F6D] px-5 py-4 font-bold text-white transition hover:bg-[#125B59]"
          >
            <Sparkles size={19} />
            ابدأ اختبار الذكاء
            <ArrowLeft size={18} />
          </button>

          <p className="mt-4 text-center text-xs leading-6 text-[#7A8589]">
            لا تحتاج إلى إنشاء حساب. يُحفظ تقدمك على جهازك لتتمكن من المتابعة لاحقًا.
          </p>
        </div>
      </section>
    );
  }

  if (completed && results) {
    return (
      <section dir="rtl" className="mx-auto w-full max-w-3xl">
        <div className="mb-6 rounded-2xl border border-[#E9DFC9] bg-[#F7F0E2] p-5 text-center sm:p-7">
          <div className="mx-auto mb-3 flex h-16 w-16 items-center justify-center rounded-full bg-white text-[#B88936]">
            <Trophy size={34} />
          </div>

          <span className="mb-3 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-[#8B672B]">
            <CheckCircle2 size={16} />
            اكتمل اختبار الذكاء
          </span>

          <h2 className="mb-2 text-2xl font-bold text-[#1D2428] sm:text-3xl">
            نتيجتك في اختبار الذكاء
          </h2>

          <div className="my-5">
            <p className="text-5xl font-extrabold tabular-nums text-[#176F6D]">
              {results.score}
              <span className="text-2xl text-[#7A8589]"> / {results.maxScore}</span>
            </p>
            <p className="mt-2 text-sm text-[#647078]">إجابة صحيحة</p>
          </div>

          <div className="mb-3 text-2xl font-bold text-[#72572E]">
            {results.percentage}%
          </div>

          <span className="inline-flex rounded-full bg-white px-5 py-2 font-bold text-[#176F6D]">
            {results.performanceLevel}
          </span>

          {timerEnabled && (
            <p className="mt-4 text-sm text-[#647078]">
              مدة إكمال الاختبار: {formatTime(elapsedSeconds)}
            </p>
          )}
        </div>

        <div className="mb-6 rounded-2xl border border-[#E9E1D3] bg-white p-5 sm:p-6">
          <h3 className="mb-4 text-lg font-bold text-[#1D2428]">
            تحليل أدائك في المجالات الأربعة
          </h3>

          <div className="space-y-5">
            {results.dimensions.map((dimension) => (
              <div key={dimension.id}>
                <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                  <span className="font-semibold text-[#374247]">
                    {dimension.name}
                  </span>
                  <span className="text-sm font-bold tabular-nums text-[#176F6D]">
                    {dimension.correct} من {dimension.total} ({dimension.percentage}%)
                  </span>
                </div>

                <div
                  className="h-3 overflow-hidden rounded-full bg-[#EEE9DF]"
                  role="progressbar"
                  aria-label={dimension.name}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={dimension.percentage}
                >
                  <div
                    className="h-full rounded-full bg-[#1F928F] transition-all duration-500"
                    style={{ width: `${dimension.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {results.strongestDimensions.length > 0 && (
          <div className="mb-6 rounded-2xl border border-[#DCEBE7] bg-[#F1F8F6] p-5">
            <h3 className="mb-2 flex items-center gap-2 font-bold text-[#176F6D]">
              <Sparkles size={19} />
              المجالات الأعلى أداءً
            </h3>
            <p className="leading-8 text-[#59656B]">
              حققت أعلى نسبة في:{' '}
              <strong>
                {results.strongestDimensions.map((item) => item.name).join('، ')}
              </strong>
              . يمكنك مراجعة إجاباتك لمعرفة نقاط القوة والجوانب التي تستحق المزيد من التدريب.
            </p>
          </div>
        )}

        <div className="mb-6 overflow-hidden rounded-2xl border border-[#E9E1D3] bg-white">
          <button
            type="button"
            onClick={() => setShowReview((previous) => !previous)}
            className="flex w-full items-center justify-between gap-3 p-5 text-right font-bold text-[#1D2428]"
            aria-expanded={showReview}
          >
            <span className="flex items-center gap-2">
              <Lightbulb size={20} className="text-[#B88936]" />
              مراجعة الإجابات الصحيحة وشرحها
            </span>
            {showReview ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
          </button>

          {showReview && (
            <div className="space-y-4 border-t border-[#EEE9DF] p-4 sm:p-5">
              {results.review.map((item, index) => (
                <article
                  key={item.question.id}
                  className="rounded-xl border border-[#EEE9DF] bg-[#FFFCF7] p-4"
                >
                  <div className="mb-2 flex items-start justify-between gap-3">
                    <h4 className="font-bold leading-7 text-[#1D2428]">
                      {index + 1}. {item.question.text}
                    </h4>
                    {item.isCorrect ? (
                      <CheckCircle2 className="mt-1 shrink-0 text-[#1F928F]" size={20} />
                    ) : (
                      <XCircle className="mt-1 shrink-0 text-[#B76B58]" size={20} />
                    )}
                  </div>

                  <p className="mb-2 text-sm leading-7 text-[#647078]">
                    إجابتك:{' '}
                    <span className={item.isCorrect ? 'font-semibold text-[#176F6D]' : 'font-semibold text-[#B76B58]'}>
                      {item.isAnswered && item.selectedIndex !== null
                        ? item.question.choices[item.selectedIndex]
                        : 'لم تتم الإجابة'}
                    </span>
                  </p>

                  {!item.isCorrect && (
                    <p className="mb-2 text-sm leading-7 text-[#176F6D]">
                      الإجابة الصحيحة: {item.question.choices[item.correctIndex]}
                    </p>
                  )}

                  <p className="rounded-lg bg-white p-3 text-sm leading-7 text-[#647078]">
                    <strong className="text-[#72572E]">التفسير: </strong>
                    {item.question.explanation}
                  </p>
                </article>
              ))}
            </div>
          )}
        </div>

        <div className="mb-6 rounded-2xl border border-[#E9E1D3] bg-[#FFFCF7] p-5">
          <h3 className="mb-2 font-bold text-[#1D2428]">كيف تفهم نتيجتك؟</h3>
          <p className="leading-8 text-[#59656B]">
            تعكس هذه النتيجة أداءك في الأسئلة الأربعين ضمن هذا الاختبار،
            وتوضح المجالات التي أجبت فيها بصورة صحيحة أكثر. لا تمثل النسبة
            معدل ذكاء معياريًا أو تشخيصًا أو تقييمًا علميًا معتمدًا، ولا
            تُقارن بمعايير سكانية. استخدمها للتعرف على أدائك والتدرب على
            مهارات التفكير المختلفة.
          </p>
        </div>

        <div className="mb-5 flex flex-col gap-3 sm:flex-row">
          <button
            type="button"
            onClick={shareResults}
            className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#176F6D] px-5 py-3.5 font-semibold text-white transition hover:bg-[#125B59]"
          >
            <Share2 size={18} />
            {copied ? 'تم نسخ النتائج' : 'مشاركة النتائج'}
          </button>

          <button
            type="button"
            onClick={restartTest}
            className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-[#DCCBAA] bg-white px-5 py-3.5 font-semibold text-[#72572E] transition hover:bg-[#F7F0E2]"
          >
            <RotateCcw size={18} />
            اختبار جديد
          </button>
        </div>

        <p className="text-center text-xs leading-7 text-[#7A8589]">
          اختبار الذكاء في Intooly أداة تعليمية وتدريبية لاستكشاف أداء التفكير،
          وليس اختبار IQ معياريًا أو مقياسًا تشخيصيًا معتمدًا.
        </p>
      </section>
    );
  }

  if (completed && !results) {
    return (
      <div dir="rtl" className="mx-auto max-w-2xl rounded-2xl border border-red-200 bg-white p-6 text-center">
        <p className="mb-4 text-[#1D2428]">تعذر حساب النتائج. يرجى إعادة الاختبار.</p>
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

  if (!question) return null;

  return (
    <section dir="rtl" className="mx-auto w-full max-w-3xl">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="text-sm font-semibold text-[#9A7437]">
            اختبار الذكاء
          </span>
          <p className="mt-1 text-sm text-[#647078]">
            السؤال {currentQuestion + 1} من {questions.length}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {timerEnabled && (
            <span className="inline-flex items-center gap-2 rounded-full bg-[#E8F5F2] px-3 py-2 text-sm font-semibold tabular-nums text-[#176F6D]">
              <Clock3 size={16} />
              {formatTime(elapsedSeconds)}
            </span>
          )}

          <span className="rounded-full bg-[#F7F0E2] px-3 py-2 text-sm font-semibold text-[#8B672B]">
            {answeredCount} من {questions.length} إجابة
          </span>
        </div>
      </div>

      <div
        className="mb-4 h-2.5 overflow-hidden rounded-full bg-[#EEE9DF]"
        role="progressbar"
        aria-label="تقدم الاختبار"
        aria-valuemin={0}
        aria-valuemax={questions.length}
        aria-valuenow={answeredCount}
      >
        <div
          className="h-full rounded-full bg-[#1F928F] transition-all duration-300"
          style={{ width: `${progressPercentage}%` }}
        />
      </div>

      <div className="rounded-2xl border border-[#E9E1D3] bg-white p-4 shadow-sm sm:p-5 md:p-6">
        <div className="mb-4 flex flex-wrap items-center gap-2">
          <span className="rounded-lg bg-[#E8F5F2] px-3 py-1.5 text-xs font-semibold text-[#176F6D]">
            {IQ_DIMENSIONS.find((item) => item.id === question.dimension)?.name}
          </span>

          <span className="rounded-lg bg-[#F7F0E2] px-3 py-1.5 text-xs font-semibold text-[#8B672B]">
            مستوى {IQ_DIFFICULTIES[question.difficulty]}
          </span>
        </div>

        <h2
          key={question.id}
          className="mb-5 text-lg font-bold leading-8 text-[#1D2428] sm:text-xl md:text-2xl"
        >
          {question.text}
        </h2>

        <div className="space-y-2" role="radiogroup" aria-label="خيارات الإجابة">
          {question.choices.map((choice, index) => {
            const isSelected = selectedAnswer === index;

            return (
              <button
                key={`${question.id}-${index}`}
                type="button"
                role="radio"
                aria-checked={isSelected}
                onClick={() => selectAnswer(index)}
                disabled={autoAdvanceQuestion === question.id}
                className={`flex w-full items-center gap-3 rounded-xl border px-3 py-3 text-right transition sm:p-3.5 ${
                  autoAdvanceQuestion === question.id && index === question.correctIndex
                    ? 'border-[#16A34A] bg-[#DCFCE7] text-[#166534] ring-2 ring-[#22C55E] shadow-md shadow-green-200 animate-[pulse_800ms_ease-in-out_1]'
                    : autoAdvanceQuestion === question.id && isSelected
                      ? 'border-[#DC2626] bg-[#FEE2E2] text-[#991B1B] ring-2 ring-[#EF4444] shadow-md shadow-red-200'
                      : isSelected
                        ? 'border-[#1F928F] bg-[#EAF6F4] text-[#176F6D] ring-1 ring-[#1F928F]'
                        : 'border-[#E9E5DD] bg-[#FFFCF7] text-[#374247] hover:border-[#B88936] hover:bg-[#FBF7EF]'
                }`}
              >
                <span
                  className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border text-xs font-bold ${
                    autoAdvanceQuestion === question.id && index === question.correctIndex
                      ? 'border-[#16A34A] bg-[#16A34A] text-white'
                      : autoAdvanceQuestion === question.id && isSelected
                        ? 'border-[#DC2626] bg-[#DC2626] text-white'
                        : isSelected
                          ? 'border-[#1F928F] bg-[#1F928F] text-white'
                          : 'border-[#C9C4BA] bg-white text-[#647078]'
                  }`}
                >
                  {['أ', 'ب', 'ج', 'د'][index]}
                </span>

                <span className="font-medium leading-7">{choice}</span>
              </button>
            );
          })}
        </div>

        <div className="mt-5 flex items-center justify-between gap-3 border-t border-[#EEE9DF] pt-4">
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
            disabled={selectedAnswer === undefined}
            className="inline-flex items-center gap-2 rounded-xl bg-[#176F6D] px-5 py-3 font-semibold text-white transition hover:bg-[#125B59] disabled:cursor-not-allowed disabled:opacity-40"
          >
            {currentQuestion === questions.length - 1 ? 'عرض النتائج' : 'التالي'}
            <ArrowLeft size={17} />
          </button>
        </div>
      </div>

      <div className="mt-3 flex items-center justify-center gap-2 text-center text-xs leading-6 text-[#7A8589]">
        <CheckCircle2 size={15} className="shrink-0 text-[#1F928F]" />
        يُحفظ تقدمك تلقائيًا على هذا الجهاز. يمكنك العودة وإكمال الاختبار لاحقًا.
      </div>
    </section>
  );
}
