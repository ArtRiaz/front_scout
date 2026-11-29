"use client";

import { useEffect, useMemo, useState } from "react";
import { StepLayout } from "@/components/layout/StepLayout";
import { ClubBadge } from "@/components/ui/ClubBadge";
import {
  getAgentProfile,
  getAgentPrices,
  getAgentConfig,
  submitAgentFree,
} from "@/lib/api";
import { getTelegramUserId, getWebApp } from "@/lib/telegram";
import { t } from "@/lib/i18n";
import { useFormStore } from "@/store/useFormStore";

const FALLBACK_STANDARD = Number(
  process.env.NEXT_PUBLIC_AGENT_PRICE_STANDARD ?? 80,
);
const FALLBACK_PRIORITY = Number(
  process.env.NEXT_PUBLIC_AGENT_PRICE_PRIORITY ?? 150,
);

const AUTO_CLOSE_MS = 2500;

export function AgentPayment() {
  const {
    agentProfile,
    setAgentCheckout,
    setAgentProfile,
    setAgentSubStep,
  } = useFormStore();
  const [submissionType, setSubmissionType] = useState<"standard" | "priority">(
    "standard",
  );
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [paid, setPaid] = useState(false);
  const [prices, setPrices] = useState<{ standard: number; priority: number }>({
    standard: FALLBACK_STANDARD,
    priority: FALLBACK_PRIORITY,
  });
  const [pricesLoaded, setPricesLoaded] = useState(false);
  const [configLoaded, setConfigLoaded] = useState(false);

  const playersCount = agentProfile?.playersAdded ?? 0;
  const tariffs = useMemo(
    () =>
      [
        {
          key: "standard",
          price: prices.standard,
          labelKey: "agent.pay.tariff.standard",
        },
        {
          key: "priority",
          price: prices.priority,
          labelKey: "agent.pay.tariff.priority",
        },
      ] as const,
    [prices],
  );

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const cfg = await getAgentConfig();
        if (cancelled) return;
        setPrices({ standard: cfg.standard, priority: cfg.priority });
      } catch {
        try {
          const p = await getAgentPrices();
          if (cancelled) return;
          setPrices({ standard: p.standard, priority: p.priority });
        } catch {
          // keep fallback values
        }
      } finally {
        if (!cancelled) {
          setPricesLoaded(true);
          setConfigLoaded(true);
        }
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!paid) return;
    const tgId = getTelegramUserId();
    const timer = setTimeout(async () => {
      try {
        if (tgId) {
          const profile = await getAgentProfile(tgId);
          setAgentProfile({
            firstName: profile.first_name,
            lastName: profile.last_name,
            country: profile.country,
            agentRole: profile.agent_role,
            whatsappPhone: profile.whatsapp_phone ?? "",
            playersAdded: profile.players_count,
            paidPlayersCount: profile.paid_players_count ?? 0,
          });
        }
      } catch {
        // ignore — user can re-open
      }
      setAgentSubStep("players");
      setAgentCheckout(null);
      getWebApp()?.close?.();
    }, AUTO_CLOSE_MS);
    return () => clearTimeout(timer);
  }, [paid, setAgentProfile, setAgentSubStep, setAgentCheckout]);

  const handleManualClose = () => {
    const tgId = getTelegramUserId();
    (async () => {
      try {
        if (tgId) {
          const profile = await getAgentProfile(tgId);
          setAgentProfile({
            firstName: profile.first_name,
            lastName: profile.last_name,
            country: profile.country,
            agentRole: profile.agent_role,
            whatsappPhone: profile.whatsapp_phone ?? "",
            playersAdded: profile.players_count,
            paidPlayersCount: profile.paid_players_count ?? 0,
          });
        }
      } catch {
        // ignore
      }
      setAgentSubStep("players");
      setAgentCheckout(null);
      getWebApp()?.close?.();
    })();
  };

  const handleSubmitFree = async () => {
    setError("");
    const tgId = getTelegramUserId();
    if (!tgId) {
      setError(t("misc.open_from_tg"));
      return;
    }
    try {
      setIsSubmitting(true);
      await submitAgentFree({
        telegram_user_id: tgId,
        submission_type: submissionType,
      });
      setAgentCheckout({
        submissionType,
        unitPrice: 0,
        totalStars: 0,
      });
      setPaid(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : t("misc.something_wrong"));
    } finally {
      setIsSubmitting(false);
    }
  };

  if (paid) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[100dvh] px-5">
        <div className="step-enter flex flex-col items-center text-center">
          <div className="h-20 w-20 rounded-full bg-success/10 flex items-center justify-center mb-6">
            <svg
              className="h-10 w-10 text-success"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2.4}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-text-primary mb-2">
            {t("agent.pay.success_title")}
          </h2>
          <p className="text-sm text-text-secondary max-w-xs">
            {t("agent.pay.success_desc")}
          </p>
          <p className="mt-4 text-xs text-text-tertiary">
            {t("agent.pay.auto_close")}
          </p>
          <button
            type="button"
            onClick={handleManualClose}
            className="mt-6 inline-flex items-center justify-center rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white shadow-md transition-all duration-200 hover:bg-brand-light active:scale-[0.98]"
          >
            {t("agent.pay.success_close")}
          </button>
        </div>
      </div>
    );
  }

  return (
    <StepLayout
      step={2}
      stepLabelOverride={t("agent.step.payment")}
      ctaLabel={t("agent.pay.cta_free")}
      ctaLoading={isSubmitting}
      ctaDisabled={playersCount < 2 || !pricesLoaded || !configLoaded}
      onCta={handleSubmitFree}
    >
      <div className="space-y-5">
        <ClubBadge />
        <div className="rounded-2xl border border-border bg-surface p-4">
          <h2 className="text-lg font-bold text-text-primary">{t("agent.pay.title")}</h2>
          <p className="text-sm text-text-secondary mt-1">
            {t("agent.pay.subtitle")}
          </p>
        </div>

        <div className="rounded-xl border border-brand/30 bg-brand/5 px-4 py-3 text-sm text-text-primary">
          {t("agent.pay.free_note")}
        </div>

        <div className="space-y-3">
          {tariffs.map((tariff) => {
            const selected = submissionType === tariff.key;
            return (
              <button
                type="button"
                key={tariff.key}
                onClick={() => setSubmissionType(tariff.key)}
                className={`w-full rounded-xl border px-4 py-3 text-left ${
                  selected
                    ? "border-brand bg-brand/5"
                    : "border-border bg-white"
                }`}
              >
                <p className="font-semibold text-text-primary">{t(tariff.labelKey)}</p>
              </button>
            );
          })}
        </div>

        <div className="rounded-xl border border-border bg-white p-4 text-sm">
          <div className="flex justify-between">
            <span className="text-text-tertiary">{t("agent.summary.agent")}</span>
            <span className="font-medium text-text-primary">
              {agentProfile?.firstName} {agentProfile?.lastName}
            </span>
          </div>
          <div className="mt-2 flex justify-between">
            <span className="text-text-tertiary">{t("agent.summary.country")}</span>
            <span className="font-medium text-text-primary">{agentProfile?.country}</span>
          </div>
          {agentProfile?.whatsappPhone ? (
            <div className="mt-2 flex justify-between">
              <span className="text-text-tertiary">
                {t("agent.summary.whatsapp")}
              </span>
              <span className="font-medium text-text-primary">
                {agentProfile.whatsappPhone}
              </span>
            </div>
          ) : null}
          <div className="mt-2 flex justify-between">
            <span className="text-text-tertiary">{t("agent.pay.players")}</span>
            <span className="font-medium text-text-primary">{playersCount}</span>
          </div>
          <div className="mt-2 flex justify-between">
            <span className="text-text-tertiary">{t("agent.pay.type")}</span>
            <span className="font-medium text-text-primary">
              {submissionType === "priority"
                ? t("agent.pay.tariff.priority")
                : t("agent.pay.tariff.standard")}
            </span>
          </div>
        </div>

        {error ? (
          <p className="rounded-lg bg-red-50 px-3 py-2 text-center text-sm text-red-700">
            {error}
          </p>
        ) : null}
      </div>
    </StepLayout>
  );
}
