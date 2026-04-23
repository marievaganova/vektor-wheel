import { modules } from '@/lib/data';
import {
  EMPTY_STROKE,
  N,
  RADII,
  RING_COLORS,
  SECTOR_ANGLE,
  START_OFFSET,
  arcPath,
  polar,
} from '@/lib/wheel';
import type { WheelRing } from '@/types';

type Props = {
  wheelData: WheelRing[];
  size?: number;
  showLabels?: boolean;
};

export default function WheelSVG({ wheelData, size = 400, showLabels = true }: Props) {
  const cx = 200;
  const cy = 200;

  const segments: React.ReactElement[] = [];
  for (let i = 0; i < N; i++) {
    const a1 = START_OFFSET + i * SECTOR_ANGLE;
    const a2 = a1 + SECTOR_ANGLE;
    for (let ring = 0; ring < 3; ring++) {
      const filled = wheelData[i]?.[ring] ?? false;
      const d = arcPath(RADII[ring], RADII[ring + 1], a1, a2);
      segments.push(
        <path
          key={`s-${i}-${ring}`}
          d={d}
          fill={filled ? RING_COLORS[ring] : 'transparent'}
          stroke={filled ? 'white' : EMPTY_STROKE}
          strokeWidth={filled ? 1.5 : 1}
          strokeLinejoin="round"
        />,
      );
    }
  }

  const dividers: React.ReactElement[] = [];
  for (let i = 0; i < N; i++) {
    const angle = START_OFFSET + i * SECTOR_ANGLE;
    const [x, y] = polar(RADII[3], angle);
    dividers.push(
      <line
        key={`d-${i}`}
        x1={0}
        y1={0}
        x2={x}
        y2={y}
        stroke="white"
        strokeWidth={1.5}
        strokeLinecap="round"
      />,
    );
  }

  const labels: React.ReactElement[] = [];
  if (showLabels) {
    const labelRadius = RADII[3] + 22;
    for (let i = 0; i < N; i++) {
      const centerAngle = START_OFFSET + i * SECTOR_ANGLE + SECTOR_ANGLE / 2;
      const [x, y] = polar(labelRadius, centerAngle);
      labels.push(
        <text
          key={`l-${i}`}
          x={x}
          y={y}
          textAnchor="middle"
          dominantBaseline="middle"
          fontSize={13}
          fontWeight={500}
          fill="#374151"
        >
          {modules[i].shortName}
        </text>,
      );
    }
  }

  return (
    <svg
      viewBox="0 0 400 400"
      width={size}
      height={size}
      role="img"
      aria-label="Колесо баланса управления клиникой"
      style={{ maxWidth: '100%', height: 'auto' }}
    >
      <g transform={`translate(${cx} ${cy})`}>
        {segments}
        {dividers}
        {labels}
      </g>
    </svg>
  );
}
