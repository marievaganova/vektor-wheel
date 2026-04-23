import {
  moduleToVulnKey,
  modules,
  patternByKey,
  patternTexts,
  roleTexts,
  roles,
  vulnTexts,
} from "@/lib/data";
import type { ResponseRow } from "@/types";
import LeadForm from "./LeadForm";
import PatternBadge from "./PatternBadge";
import ShareButtons from "./ShareButtons";
import VulnerabilityCard from "./VulnerabilityCard";
import WheelLegend from "./WheelLegend";
import WheelSVG from "./WheelSVG";

type Props = {
  response: ResponseRow;
};

export default function ResultView({ response }: Props) {
  const pattern = patternByKey[response.pattern_key];
  const role = roles.find((r) => r.key === response.role_key);
  const patternText = patternTexts[response.pattern_key] ?? "";
  const roleText = roleTexts[response.role_key] ?? "";
  const vulnerabilities = response.weakest_modules
    .map((moduleId, idx) => {
      const key = moduleToVulnKey[moduleId];
      const v = vulnTexts[key];
      const mod = modules.find((m) => m.id === moduleId);
      if (!v || !mod) return null;
      return { idx: idx + 1, title: v.title, text: v.text, moduleName: mod.name };
    })
    .filter((x): x is NonNullable<typeof x> => x !== null);

  return (
    <main className="flex-1 flex flex-col">
      <section className="px-4 py-10 sm:py-14 border-b border-gray-100">
        <div className="max-w-2xl mx-auto text-center">
          <p className="text-sm font-medium text-brand uppercase tracking-wider mb-2">
            Ваш результат
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 leading-tight">
            Колесо баланса
          </h1>

          <div className="mt-8 flex justify-center">
            <WheelSVG wheelData={response.wheel_data} size={360} />
          </div>

          <div className="mt-6">
            <WheelLegend />
          </div>

          <div className="mt-6">
            <PatternBadge patternKey={response.pattern_key} />
          </div>

          {pattern && (
            <h2 className="mt-4 text-xl sm:text-2xl font-bold text-gray-900">
              {pattern.name}
            </h2>
          )}
          <p className="mt-4 text-gray-700 leading-relaxed text-[15px] sm:text-base text-left sm:text-center">
            {patternText}
          </p>
        </div>
      </section>

      {role && (
        <section className="px-4 py-10 border-b border-gray-100">
          <div className="max-w-2xl mx-auto">
            <div className="text-xs font-semibold text-brand uppercase tracking-wider">
              Ваша роль
            </div>
            <h2 className="mt-2 text-xl sm:text-2xl font-bold text-gray-900">
              {role.name}
            </h2>
            <p className="mt-3 text-gray-700 leading-relaxed text-[15px] sm:text-base">
              {roleText}
            </p>
          </div>
        </section>
      )}

      <section className="px-4 py-10 border-b border-gray-100">
        <div className="max-w-2xl mx-auto">
          <div className="text-xs font-semibold text-brand uppercase tracking-wider">
            Две главные уязвимости
          </div>
          <h2 className="mt-2 text-xl sm:text-2xl font-bold text-gray-900">
            Где клиника «протекает» прямо сейчас
          </h2>
          <div className="mt-5 space-y-4">
            {vulnerabilities.map((v) => (
              <VulnerabilityCard
                key={v.idx}
                index={v.idx}
                title={v.title}
                text={v.text}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-10 border-b border-gray-100 bg-brand-soft/40">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">
            Хотите разобраться глубже?
          </h2>
          <p className="mt-3 text-gray-700 leading-relaxed text-[15px] sm:text-base">
            В сентябре мы запускаем первую группу курса ВЕКТОР — 20 мест,
            специальная цена. За два месяца вы получите полную диагностику, три
            инструмента анализа бизнеса и персональный план развития. Оставьте
            контакт — пришлём программу и условия.
          </p>
          <div className="mt-6">
            <LeadForm responseId={response.id} />
          </div>
        </div>
      </section>

      <section className="px-4 py-10">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">
            Поделиться результатом
          </h2>
          <ShareButtons resultId={response.id} />
        </div>
      </section>
    </main>
  );
}
