import { DIMENSIONS, QUESTIONS } from './questions';
import type { PersonalityDimension } from './questions';

export interface DimensionResult {
  id: PersonalityDimension;
  name: string;
  description: string;
  score: number;
  percentage: number;
  level: 'low' | 'medium' | 'high';
  levelLabel: string;
}

export function calculatePersonalityResults(
  answers: Record<number, number>,
): DimensionResult[] {
  return DIMENSIONS.map((dimension) => {
    const dimensionQuestions = QUESTIONS.filter(
      (question) => question.dimension === dimension.id,
    );

    const total = dimensionQuestions.reduce((sum, question) => {
      const answer = answers[question.id];

      if (!Number.isInteger(answer) || answer < 1 || answer > 5) {
        throw new Error(`إجابة السؤال ${question.id} غير مكتملة أو غير صالحة.`);
      }

      return sum + (question.reverse ? 6 - answer : answer);
    }, 0);

    const score = total / dimensionQuestions.length;
    const percentage = Math.round(((total - 6) / 24) * 100);

    const level =
      percentage < 35 ? 'low' : percentage < 65 ? 'medium' : 'high';

    const levelLabel =
      level === 'low' ? 'منخفض' : level === 'medium' ? 'متوسط' : 'مرتفع';

    return {
      id: dimension.id,
      name: dimension.name,
      description: dimension.description,
      score: Number(score.toFixed(2)),
      percentage,
      level,
      levelLabel,
    };
  });
}