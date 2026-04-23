export function polar(r: number, deg: number): [number, number] {
  const rad = (deg * Math.PI) / 180;
  return [r * Math.cos(rad), r * Math.sin(rad)];
}

export function arcPath(r1: number, r2: number, a1: number, a2: number): string {
  const largeArc = a2 - a1 > 180 ? 1 : 0;
  const [x1o, y1o] = polar(r2, a1);
  const [x2o, y2o] = polar(r2, a2);
  if (r1 === 0) {
    return `M 0 0 L ${x1o} ${y1o} A ${r2} ${r2} 0 ${largeArc} 1 ${x2o} ${y2o} Z`;
  }
  const [x1i, y1i] = polar(r1, a2);
  const [x2i, y2i] = polar(r1, a1);
  return `M ${x2i} ${y2i} L ${x1o} ${y1o} A ${r2} ${r2} 0 ${largeArc} 1 ${x2o} ${y2o} L ${x1i} ${y1i} A ${r1} ${r1} 0 ${largeArc} 0 ${x2i} ${y2i} Z`;
}

export const N = 7;
export const SECTOR_ANGLE = 360 / N;
export const START_OFFSET = -90 - SECTOR_ANGLE / 2;
export const RADII = [0, 44, 88, 132] as const;
export const BRAND_COLOR = '#185FA5';
export const EMPTY_STROKE = '#E5E7EB';

export const RING_COLORS = [
  '#0D3B6E',
  '#185FA5',
  '#4A90D9',
] as const;

export const RING_LABELS = [
  'Делаю сам',
  'Управляю процессом',
  'Задаю направление',
] as const;
