"use client";

import { StepLayout } from "@/components/layout/StepLayout";
import { ClubBadge } from "@/components/ui/ClubBadge";
import { getTelegramUserId, getWebApp } from "@/lib/telegram";
import { trackEvent } from "@/lib/api";
import { getLocale } from "@/lib/i18n";

const TELEGRAM_DM_URL = "https://t.me/ArtemRiaz22";

const COPY = {
  uk: {
    stepLabel: "Transfer Vision System",
    ctaLabel: "Написати в особисті",
    badge: "Transfer Vision System",
    headline:
      "Дізнайся свій рівень. Визнач свій потенціал. Знайди шлях до наступного трансферу.",
    intro:
      "Система цифрового скаутингу, яка поєднує штучний інтелект, відеоаналітику та методологію професійної футбольної селекції. Допомагає зрозуміти свій поточний рівень, відповідні чемпіонати та клуби, а також куди варто їхати на перегляд.",
    highlightsTitle: "Що ви отримаєте",
    highlights: [
      {
        title: "Індивідуальний індекс — TVS Index (0–1000)",
        desc: "Оцінка ігрової ефективності з урахуванням вашої позиції, ігрових функцій та порівняння з гравцями аналогічного амплуа в різних лігах.",
      },
      {
        title: "Фізичний, технічний і тактичний профілі",
        desc: "Розбір швидкості, інтенсивності, роботи з м'ячем, переміщень без м'яча та ухвалення рішень із прив'язкою до відео.",
      },
      {
        title: "Transfer Roadmap — трансферна карта",
        desc: "Попередні орієнтири щодо країн, дивізіонів і клубів, куди доцільно надсилати резюме та їхати на перегляд.",
      },
      {
        title: "База та трансферні можливості",
        desc: "Можливість потрапити до цифрової скаутингової бази та розглядатися під запити футбольних клубів.",
      },
    ],
    demoMeta: "Приклад звіту · Правий вінгер · 21 рік · 3 матчі",
    demoTitle: "Демо-профіль TVS Index",
    metrics: [
      { label: "Фізика", value: "76 / 100" },
      { label: "Техніка", value: "72 / 100" },
      { label: "Тактика", value: "65 / 100" },
      { label: "Рішення", value: "62 / 100" },
    ],
    roadmapTitle: "Приклад Transfer Roadmap",
    demoRoadmap: [
      { country: "🇲🇩 Молдова", league: "Super Liga", status: "Пріоритет" },
      { country: "🇬🇪 Грузія", league: "Erovnuli Liga 2", status: "Пріоритет" },
      { country: "🇺🇦 Україна", league: "Перша ліга", status: "Перспектива" },
      { country: "🇵🇱 Польща", league: "II Liga", status: "Дод. оцінка" },
    ],
    disclaimer:
      "Показники та напрямки наведені умовно для демонстрації формату продукту.",
    productsTitle: "Формати аналізу",
    products: [
      {
        name: "TVS BASIC",
        material: "1 матч",
        result: "Індекс та індивідуальний ігровий профіль",
      },
      {
        name: "TVS PROFESSIONAL",
        material: "3 матчі",
        result: "Комплексна оцінка, позиційний бенчмаркінг та рекомендації",
      },
      {
        name: "TVS TRANSFER ROADMAP",
        material: "3–5 матчів",
        result: "Оцінка + орієнтири щодо країн, ліг і клубів",
      },
    ],
    footerHint:
      "Щоб підібрати формат аналізу, надіслати посилання на матчі та дізнатися деталі, скористайтеся кнопкою «Написати в особисті».",
    backLabel: "Назад на головну",
  },
  en: {
    stepLabel: "Transfer Vision System",
    ctaLabel: "Message in DM",
    badge: "Transfer Vision System",
    headline:
      "Know Your Level. Define Your Potential. Find Your Path to the Next Transfer.",
    intro:
      "A digital scouting system combining artificial intelligence, video analytics, and professional football recruitment methodology. Helps you understand your current level, suitable leagues and clubs, and where to go for trials.",
    highlightsTitle: "What You Will Get",
    highlights: [
      {
        title: "Individual Index — TVS Index (0–1000)",
        desc: "Game effectiveness score tailored to your position, role functions, and comparison with players of the same position across leagues.",
      },
      {
        title: "Physical, Technical & Tactical Profiles",
        desc: "Breakdown of speed, intensity, ball work, off-ball movement, and decision-making linked to match footage.",
      },
      {
        title: "Transfer Roadmap",
        desc: "Preliminary guidance on countries, divisions, and clubs where it makes sense to send your football CV and go on trial.",
      },
      {
        title: "Database & Transfer Opportunities",
        desc: "Opportunity to join the digital scouting database and be considered for matching club requests.",
      },
    ],
    demoMeta: "Sample Report · Right Winger · 21 y/o · 3 Matches",
    demoTitle: "TVS Index Demo Profile",
    metrics: [
      { label: "Physical", value: "76 / 100" },
      { label: "Technical", value: "72 / 100" },
      { label: "Tactical", value: "65 / 100" },
      { label: "Decision-Making", value: "62 / 100" },
    ],
    roadmapTitle: "Transfer Roadmap Sample",
    demoRoadmap: [
      { country: "🇲🇩 Moldova", league: "Super Liga", status: "Priority" },
      { country: "🇬🇪 Georgia", league: "Erovnuli Liga 2", status: "Priority" },
      { country: "🇺🇦 Ukraine", league: "First League", status: "Prospect" },
      { country: "🇵🇱 Poland", league: "II Liga", status: "Further review" },
    ],
    disclaimer:
      "Metrics and destinations are illustrative examples to demonstrate the product format.",
    productsTitle: "Analysis Formats",
    products: [
      {
        name: "TVS BASIC",
        material: "1 match",
        result: "Index and individual playing profile",
      },
      {
        name: "TVS PROFESSIONAL",
        material: "3 matches",
        result: "Comprehensive assessment, positional benchmarking, and development tips",
      },
      {
        name: "TVS TRANSFER ROADMAP",
        material: "3–5 matches",
        result: "Assessment + guidance on countries, leagues, and clubs",
      },
    ],
    footerHint:
      "To choose an analysis format, send match links, and get full details, tap “Message in DM”.",
    backLabel: "Back to Home",
  },
} as const;

interface TransferVisionProps {
  onBack: () => void;
}

export function TransferVision({ onBack }: TransferVisionProps) {
  const isEnglish = getLocale() === "en";
  const content = isEnglish ? COPY.en : COPY.uk;

  const handleOpenTelegramDm = () => {
    const tgId = getTelegramUserId();
    if (tgId) {
      trackEvent(tgId, "tvs_telegram_dm_clicked").catch(() => {});
    }

    const webapp = getWebApp() as
      | { openTelegramLink?: (url: string) => void; openLink?: (url: string) => void }
      | undefined;

    if (webapp?.openTelegramLink) {
      webapp.openTelegramLink(TELEGRAM_DM_URL);
      return;
    }
    if (webapp?.openLink) {
      webapp.openLink(TELEGRAM_DM_URL);
      return;
    }
    window.open(TELEGRAM_DM_URL, "_blank", "noopener,noreferrer");
  };

  return (
    <StepLayout
      step={0}
      stepLabelOverride={content.stepLabel}
      ctaLabel={content.ctaLabel}
      onCta={handleOpenTelegramDm}
    >
      <div className="space-y-5 pt-2 pb-4">
        <ClubBadge />

        <section className="rounded-2xl border border-border bg-surface p-5 shadow-sm">
          <p className="text-xs font-bold uppercase tracking-wider text-club-red">
            {content.badge}
          </p>
          <h2 className="mt-1 text-xl font-bold text-text-primary">
            {content.headline}
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-text-secondary">
            {content.intro}
          </p>
        </section>

        <section className="space-y-2.5">
          <h3 className="text-xs font-semibold uppercase tracking-wide text-text-tertiary">
            {content.highlightsTitle}
          </h3>
          {content.highlights.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-border bg-surface p-4 shadow-sm"
            >
              <p className="text-sm font-semibold text-text-primary">{item.title}</p>
              <p className="mt-1 text-xs leading-relaxed text-text-secondary">
                {item.desc}
              </p>
            </div>
          ))}
        </section>

        <section className="rounded-2xl border border-border bg-surface p-4 shadow-sm space-y-3">
          <div className="flex items-baseline justify-between gap-2">
            <div>
              <p className="text-xs font-medium text-text-tertiary">
                {content.demoMeta}
              </p>
              <h3 className="text-base font-bold text-text-primary">
                {content.demoTitle}
              </h3>
            </div>
            <span className="rounded-full bg-brand/10 px-3 py-1 text-sm font-extrabold text-brand">
              684 / 1000
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2 text-xs">
            {content.metrics.map((metric) => (
              <div key={metric.label} className="rounded-xl bg-surface-secondary p-2.5">
                <span className="text-text-tertiary block">{metric.label}</span>
                <span className="font-bold text-text-primary">{metric.value}</span>
              </div>
            ))}
          </div>

          <div className="border-t border-border pt-3 space-y-2">
            <p className="text-xs font-semibold text-text-primary">
              {content.roadmapTitle}
            </p>
            {content.demoRoadmap.map((row) => (
              <div
                key={`${row.country}-${row.league}`}
                className="flex items-center justify-between text-xs"
              >
                <span className="font-medium text-text-primary">
                  {row.country} · {row.league}
                </span>
                <span className="text-text-secondary">{row.status}</span>
              </div>
            ))}
          </div>

          <p className="text-[11px] leading-snug text-text-tertiary">
            {content.disclaimer}
          </p>
        </section>

        <section className="space-y-2.5">
          <h3 className="text-xs font-semibold uppercase tracking-wide text-text-tertiary">
            {content.productsTitle}
          </h3>
          {content.products.map((p) => (
            <div
              key={p.name}
              className="rounded-2xl border border-border bg-surface p-4 shadow-sm"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm font-bold text-text-primary">{p.name}</span>
                <span className="rounded-md bg-surface-secondary px-2 py-0.5 text-xs font-medium text-text-secondary">
                  {p.material}
                </span>
              </div>
              <p className="mt-1 text-xs leading-relaxed text-text-secondary">
                {p.result}
              </p>
            </div>
          ))}
        </section>

        <section className="rounded-2xl border border-brand/25 bg-brand/5 p-4 text-center space-y-3">
          <p className="text-xs leading-relaxed text-text-secondary">
            {content.footerHint}
          </p>
          <button
            type="button"
            onClick={onBack}
            className="w-full py-1.5 text-xs font-medium text-text-secondary hover:text-text-primary"
          >
            {content.backLabel}
          </button>
        </section>
      </div>
    </StepLayout>
  );
}
