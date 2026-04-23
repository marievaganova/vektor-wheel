import { patternByKey } from "@/lib/data";

type Props = {
  patternKey: string;
};

export default function PatternBadge({ patternKey }: Props) {
  const pattern = patternByKey[patternKey];
  if (!pattern) return null;
  const isDanger = pattern.isDanger;

  return (
    <span
      className={[
        "inline-flex items-center rounded-full px-4 py-1.5 text-sm font-semibold",
        isDanger
          ? "bg-danger-soft text-danger"
          : "bg-brand-soft text-brand",
      ].join(" ")}
    >
      {pattern.name}
    </span>
  );
}
