import {
  IQ_QUESTIONS,
  IQ_DIMENSIONS,
  type IQQuestion,
  type IQDimension,
} from './questions';

export type IQAnswers = Record<number, number | null | undefined>;

export interface IQDimensionResult {
  id: IQDimension;
  name: string;
  correct: number;
  total: number;
  percentage: number;
}

export interface IQAnswerReview {
  question: IQQuestion;
  selectedIndex: number | null;
  correctIndex: number;
  isCorrect: boolean;
  isAnswered: boolean;
}

export interface IQTestResult {
  score: number;
  maxScore: number;
  percentage: number;
  answeredCount: number;
  unansweredCount: number;
  performanceLevel: string;
  dimensions: IQDimensionResult[];
  strongestDimensions: IQDimensionResult[];
  review: IQAnswerReview[];
}

function getPerformanceLevel(percentage: number): string {
  if (percentage >= 90) return 'متميز';
  if (percentage >= 75) return 'قوي';
  if (percentage >= 60) return 'جيد';
  if (percentage >= 40) return 'أداء نامٍ';
  return 'يحتاج إلى مزيد من التدريب';
}

export function calculateIQResult(
  answers: IQAnswers,
  questions: IQQuestion[] = IQ_QUESTIONS,
): IQTestResult {
  const review: IQAnswerReview[] = questions.map((question) => {
    const answer = answers[question.id];

    const isAnswered =
      typeof answer === 'number' &&
      Number.isInteger(answer) &&
      answer >= 0 &&
      answer < question.choices.length;

    const selectedIndex = isAnswered ? answer : null;

    return {
      question,
      selectedIndex,
      correctIndex: question.correctIndex,
      isCorrect: selectedIndex === question.correctIndex,
      isAnswered,
    };
  });

  const score = review.filter((item) => item.isCorrect).length;
  const answeredCount = review.filter((item) => item.isAnswered).length;
  const maxScore = questions.length;
  const unansweredCount = maxScore - answeredCount;

  const percentage =
    maxScore > 0 ? Math.round((score / maxScore) * 100) : 0;

  const dimensions: IQDimensionResult[] = IQ_DIMENSIONS.map((dimension) => {
    const dimensionQuestions = review.filter(
      (item) => item.question.dimension === dimension.id,
    );

    const correct = dimensionQuestions.filter(
      (item) => item.isCorrect,
    ).length;

    const total = dimensionQuestions.length;

    return {
      id: dimension.id,
      name: dimension.name,
      correct,
      total,
      percentage: total > 0 ? Math.round((correct / total) * 100) : 0,
    };
  });

  const highestPercentage = Math.max(
    0,
    ...dimensions.map((dimension) => dimension.percentage),
  );

  const strongestDimensions =
    highestPercentage > 0
      ? dimensions.filter(
          (dimension) => dimension.percentage === highestPercentage,
        )
      : [];

  return {
    score,
    maxScore,
    percentage,
    answeredCount,
    unansweredCount,
    performanceLevel: getPerformanceLevel(percentage),
    dimensions,
    strongestDimensions,
    review,
  };
}