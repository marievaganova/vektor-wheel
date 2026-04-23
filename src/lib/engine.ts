import type { WheelRing } from '@/types';
import { vulnPriority } from './data';

export function detectPattern(answers: number[]): string {
  const avg = answers.reduce((a, b) => a + b, 0) / answers.length;
  const countD = answers.filter((a) => a === 3).length;
  const countA = answers.filter((a) => a === 0).length;
  const countCorD = answers.filter((a) => a >= 2).length;
  const countB = answers.filter((a) => a === 1).length;

  if (countD >= 3 && avg < 2.0) return 'broken_strategy';
  if (countD >= 5 && countA >= 2) return 'inverted_pyramid';
  if (countCorD >= 5 && countA === 0) return 'harmonious';
  if (countB >= 4 && countCorD <= 1) return 'even_base';
  return 'mosaic';
}

export function answersToWheelData(answers: number[]): WheelRing[] {
  return answers.map((score) => [score >= 1, score >= 2, score >= 3]);
}

export function findWeakestModules(answers: number[]): number[] {
  const indexed = answers.map((score, i) => ({ moduleId: i + 1, score }));
  indexed.sort((a, b) => {
    if (a.score !== b.score) return a.score - b.score;
    return vulnPriority.indexOf(a.moduleId) - vulnPriority.indexOf(b.moduleId);
  });
  return [indexed[0].moduleId, indexed[1].moduleId];
}
