import { ImageResponse } from "next/og";
import { NextRequest } from "next/server";
import { modules, patternByKey } from "@/lib/data";
import { supabase } from "@/lib/supabase";
import {
  BRAND_COLOR,
  EMPTY_STROKE,
  N,
  RADII,
  RING_COLORS,
  RING_LABELS,
  SECTOR_ANGLE,
  START_OFFSET,
  arcPath,
  polar,
} from "@/lib/wheel";
import type { ResponseRow, WheelRing } from "@/types";

export const runtime = "nodejs";

const WIDTH = 1200;
const HEIGHT = 630;

function renderWheel(wheelData: WheelRing[]) {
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
          fill={filled ? RING_COLORS[ring] : "transparent"}
          stroke={filled ? "white" : EMPTY_STROKE}
          strokeWidth={filled ? 1.5 : 1}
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
      />,
    );
  }

  const labels: React.ReactElement[] = [];
  const labelRadius = RADII[3] + 28;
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
        fontSize={16}
        fontWeight={600}
        fill="#374151"
      >
        {modules[i].shortName}
      </text>,
    );
  }

  return (
    <svg width={500} height={500} viewBox="-200 -200 400 400">
      {segments}
      {dividers}
      {labels}
    </svg>
  );
}

export async function GET(req: NextRequest) {
  const id = req.nextUrl.searchParams.get("id");
  if (!id) {
    return new Response("Missing id", { status: 400 });
  }

  const { data, error } = await supabase
    .from("responses")
    .select("wheel_data, pattern_key")
    .eq("id", id)
    .maybeSingle();

  const row = (data ?? null) as Pick<ResponseRow, "wheel_data" | "pattern_key"> | null;

  if (error || !row) {
    return new Response("Not found", { status: 404 });
  }

  const pattern = patternByKey[row.pattern_key];
  const patternName = pattern?.name ?? "Ваш результат";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: "#FFFFFF",
          fontFamily: "sans-serif",
          padding: 56,
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            width: 520,
            height: "100%",
          }}
        >
          {renderWheel(row.wheel_data)}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 6,
              marginTop: 16,
              fontSize: 15,
              color: "#6B7280",
            }}
          >
            {RING_LABELS.map((label, i) => (
              <div
                key={label}
                style={{ display: "flex", alignItems: "center", gap: 10 }}
              >
                <div
                  style={{
                    width: 14,
                    height: 14,
                    borderRadius: 3,
                    background: RING_COLORS[i],
                  }}
                />
                <div>{label}</div>
              </div>
            ))}
          </div>
        </div>
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            paddingLeft: 40,
          }}
        >
          <div
            style={{
              fontSize: 20,
              color: BRAND_COLOR,
              fontWeight: 700,
              letterSpacing: 2,
              textTransform: "uppercase",
              marginBottom: 16,
            }}
          >
            Школа ВЕКТОР
          </div>
          <div
            style={{
              fontSize: 52,
              fontWeight: 800,
              color: "#111827",
              lineHeight: 1.1,
              marginBottom: 24,
            }}
          >
            Моё колесо управления клиникой
          </div>
          <div
            style={{
              display: "inline-flex",
              alignSelf: "flex-start",
              padding: "10px 20px",
              background: "#EAF2FB",
              color: BRAND_COLOR,
              borderRadius: 999,
              fontSize: 24,
              fontWeight: 700,
            }}
          >
            {patternName}
          </div>
          <div
            style={{
              marginTop: 32,
              fontSize: 18,
              color: "#6B7280",
            }}
          >
            7 вопросов · 5 минут · Честное зеркало
          </div>
        </div>
      </div>
    ),
    { width: WIDTH, height: HEIGHT },
  );
}
