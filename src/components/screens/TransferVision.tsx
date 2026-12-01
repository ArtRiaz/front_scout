"use client";

import { StepLayout } from "@/components/layout/StepLayout";
import { ClubBadge } from "@/components/ui/ClubBadge";
import { getTelegramUserId, getWebApp } from "@/lib/telegram";
import { trackEvent } from "@/lib/api";

const TELEGRAM_DM_URL = "https://t.me/ArtemRiaz22";

const HIGHLIGHTS = [
  {
    title: "Индивидуальный индекс — TVS Index (0–1000)",
    desc: "Оценка игровой эффективности с учётом вашей позиции, игровых функций и сравнения с аналогами в разных лигах.",
  },
  {
    title: "Физический, технический и тактический профили",
    desc: "Разбор скорости, интенсивности, работы с мячом, перемещений без мяча и принятия решений с привязкой к видео.",
  },
  {
    title: "Transfer Roadmap — трансферная карта",
    desc: "Предварительные ориентиры по странам, дивизионам и клубам, куда целесообразно отправлять резюме и ехать на просмотр.",
  },
  {
    title: "База и трансферные возможности",
    desc: "Шанс попасть в цифровую скаутинговую базу и рассматриваться под запросы клубов.",
  },
];

const PRODUCTS = [
  {
    name: "TVS BASIC",
    material: "1 матч",
    result: "Индекс и индивидуальный игровой профиль",
  },
  {
    name: "TVS PROFESSIONAL",
    material: "3 матча",
    result: "Комплексная оценка, позиционный бенчмаркинг и рекомендации",
  },
  {
    name: "TVS TRANSFER ROADMAP",
    material: "3–5 матчей",
    result: "Оценка + ориентиры по странам, лигам и клубам",
  },
];

const DEMO_ROADMAP = [
  { country: "🇲🇩 Молдова", league: "Super Liga", status: "Приоритет" },
  { country: "🇬🇪 Грузия", league: "Erovnuli Liga 2", status: "Приоритет" },
  { country: "🇺🇦 Украина", league: "Первая лига", status: "Перспектива" },
  { country: "🇵🇱 Польша", league: "II Liga", status: "Доп. оценка" },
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
      ctaLabel="Написать в Telegram"
      onCta={handleOpenTelegramDm}
    >
      <div className="space-y-5 pt-2 pb-4">
        <ClubBadge />

        <section className="rounded-2xl border border-border bg-surface p-5 shadow-sm">
          <p className="text-xs font-bold uppercase tracking-wider text-club-red">
            Transfer Vision System
          </p>
          <h2 className="mt-1 text-xl font-bold text-text-primary">
            Узнай свой уровень. Определи свой потенциал. Найди путь к следующему трансферу.
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-text-secondary">
            Система цифрового скаутинга, объединяющая ИИ, видеоаналитику и методологию
            профессиональной селекции. Помогает понять свой текущий уровень, подходящие
            чемпионаты и клубы, а также куда стоит ехать на просмотр.
          </p>
        </section>

        <section className="space-y-2.5">
          <h3 className="text-xs font-semibold uppercase tracking-wide text-text-tertiary">
            Что вы получите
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
                Пример отчёта · Правый вингер · 21 год · 3 матча
              </p>
              <h3 className="text-base font-bold text-text-primary">
                Демо-профиль TVS Index
              </h3>
            </div>
            <span className="rounded-full bg-brand/10 px-3 py-1 text-sm font-extrabold text-brand">
              684 / 1000
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2 text-xs">
            <div className="rounded-xl bg-surface-secondary p-2.5">
              <span className="text-text-tertiary block">Физика</span>
              <span className="font-bold text-text-primary">76 / 100</span>
            </div>
            <div className="rounded-xl bg-surface-secondary p-2.5">
              <span className="text-text-tertiary block">Техника</span>
              <span className="font-bold text-text-primary">72 / 100</span>
            </div>
            <div className="rounded-xl bg-surface-secondary p-2.5">
              <span className="text-text-tertiary block">Тактика</span>
              <span className="font-bold text-text-primary">65 / 100</span>
            </div>
            <div className="rounded-xl bg-surface-secondary p-2.5">
              <span className="text-text-tertiary block">Решения</span>
              <span className="font-bold text-text-primary">62 / 100</span>
            </div>
          </div>

          <div className="border-t border-border pt-3 space-y-2">
            <p className="text-xs font-semibold text-text-primary">
              Пример Transfer Roadmap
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
            Показатели и направления приведены условно для демонстрации формата продукта.
          </p>
        </section>

        <section className="space-y-2.5">
          <h3 className="text-xs font-semibold uppercase tracking-wide text-text-tertiary">
            Форматы анализа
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
            Чтобы подобрать формат анализа, отправить ссылки на матчи и получить детали,
            напишите напрямую в Telegram:
          </p>
          <a
            href={TELEGRAM_DM_URL}
            onClick={(e) => {
              e.preventDefault();
              handleOpenTelegramDm();
            }}
            className="flex h-12 w-full items-center justify-center rounded-xl bg-brand px-4 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-brand-light"
          >
            Перейти в личные сообщения (@ArtemRiaz22)
          </a>
          <button
            type="button"
            onClick={onBack}
            className="w-full py-1.5 text-xs font-medium text-text-secondary hover:text-text-primary"
          >
            Назад на главную
          </button>
        </section>
      </div>
    </StepLayout>
  );
}
