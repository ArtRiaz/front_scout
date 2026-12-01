"use client";

import { StepLayout } from "@/components/layout/StepLayout";
import { ClubBadge } from "@/components/ui/ClubBadge";
import { getTelegramUserId, getWebApp } from "@/lib/telegram";
import { trackEvent } from "@/lib/api";

const TELEGRAM_DM_URL = "https://t.me/ArtemRiaz22";

const HIGHLIGHTS = [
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
];

const PRODUCTS = [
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
];

const DEMO_ROADMAP = [
  { country: "🇲🇩 Молдова", league: "Super Liga", status: "Пріоритет" },
  { country: "🇬🇪 Грузія", league: "Erovnuli Liga 2", status: "Пріоритет" },
  { country: "🇺🇦 Україна", league: "Перша ліга", status: "Перспектива" },
  { country: "🇵🇱 Польща", league: "II Liga", status: "Дод. оцінка" },
];

interface TransferVisionProps {
  onBack: () => void;
}

export function TransferVision({ onBack }: TransferVisionProps) {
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
      stepLabelOverride="Transfer Vision System"
      ctaLabel="Написати в особисті"
      onCta={handleOpenTelegramDm}
    >
      <div className="space-y-5 pt-2 pb-4">
        <ClubBadge />

        <section className="rounded-2xl border border-border bg-surface p-5 shadow-sm">
          <p className="text-xs font-bold uppercase tracking-wider text-club-red">
            Transfer Vision System
          </p>
          <h2 className="mt-1 text-xl font-bold text-text-primary">
            Дізнайся свій рівень. Визнач свій потенціал. Знайди шлях до наступного трансферу.
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-text-secondary">
            Система цифрового скаутингу, яка поєднує штучний інтелект, відеоаналітику та
            методологію професійної футбольної селекції. Допомагає зрозуміти свій поточний
            рівень, відповідні чемпіонати та клуби, а також куди варто їхати на перегляд.
          </p>
        </section>

        <section className="space-y-2.5">
          <h3 className="text-xs font-semibold uppercase tracking-wide text-text-tertiary">
            Що ви отримаєте
          </h3>
          {HIGHLIGHTS.map((item) => (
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
                Приклад звіту · Правий вінгер · 21 рік · 3 матчі
              </p>
              <h3 className="text-base font-bold text-text-primary">
                Демо-профіль TVS Index
              </h3>
            </div>
            <span className="rounded-full bg-brand/10 px-3 py-1 text-sm font-extrabold text-brand">
              684 / 1000
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2 text-xs">
            <div className="rounded-xl bg-surface-secondary p-2.5">
              <span className="text-text-tertiary block">Фізика</span>
              <span className="font-bold text-text-primary">76 / 100</span>
            </div>
            <div className="rounded-xl bg-surface-secondary p-2.5">
              <span className="text-text-tertiary block">Техніка</span>
              <span className="font-bold text-text-primary">72 / 100</span>
            </div>
            <div className="rounded-xl bg-surface-secondary p-2.5">
              <span className="text-text-tertiary block">Тактика</span>
              <span className="font-bold text-text-primary">65 / 100</span>
            </div>
            <div className="rounded-xl bg-surface-secondary p-2.5">
              <span className="text-text-tertiary block">Рішення</span>
              <span className="font-bold text-text-primary">62 / 100</span>
            </div>
          </div>

          <div className="border-t border-border pt-3 space-y-2">
            <p className="text-xs font-semibold text-text-primary">
              Приклад Transfer Roadmap
            </p>
            {DEMO_ROADMAP.map((row) => (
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
            Показники та напрямки наведені умовно для демонстрації формату продукту.
          </p>
        </section>

        <section className="space-y-2.5">
          <h3 className="text-xs font-semibold uppercase tracking-wide text-text-tertiary">
            Формати аналізу
          </h3>
          {PRODUCTS.map((p) => (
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
            Щоб підібрати формат аналізу, надіслати посилання на матчі та дізнатися
            деталі, скористайтеся кнопкою «Написати в особисті».
          </p>
          <button
            type="button"
            onClick={onBack}
            className="w-full py-1.5 text-xs font-medium text-text-secondary hover:text-text-primary"
          >
            Назад на головну
          </button>
        </section>
      </div>
    </StepLayout>
  );
}
