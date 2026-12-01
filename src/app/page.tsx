"use client";

import { useEffect, useState } from "react";
import { useFormStore } from "@/store/useFormStore";
import { initTelegram, getWebApp, getTelegramUserId } from "@/lib/telegram";
import { getAgentProfile, getStatus } from "@/lib/api";
import { initLocale, getLocale, t } from "@/lib/i18n";
import { Welcome } from "@/components/screens/Welcome";
import { Registration } from "@/components/screens/Registration";
import { Video } from "@/components/screens/Video";
import { Payment } from "@/components/screens/Payment";
import { SocialVerification } from "@/components/screens/SocialVerification";
import { AgentRegistration } from "@/components/screens/AgentRegistration";
import { AgentMiniSummary } from "@/components/screens/AgentMiniSummary";
import { AgentPlayers } from "@/components/screens/AgentPlayers";
import { AgentPayment } from "@/components/screens/AgentPayment";
import { PenaltyGame } from "@/components/screens/PenaltyGame";
import { TransferVision } from "@/components/screens/TransferVision";

function FlowCompleteScreen() {
  // UK/RU scouts trigger a viewing-invite DM from Notion; that DM only
  // reaches players who have already started the bot. The English flow
  // doesn't use this surface, so the hint is intentionally empty there.
  const botHint = t("done.bot_hint_uk");
  return (
    <div className="flex flex-col items-center justify-center min-h-[100dvh] px-5">
      <div className="step-enter flex flex-col items-center text-center">
        <div className="h-20 w-20 rounded-full bg-success/10 flex items-center justify-center mb-6">
          <svg
            className="h-10 w-10 text-success"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M5 13l4 4L19 7"
            />
          </svg>
        </div>
        <h2 className="text-2xl font-bold text-text-primary mb-2">
          {t("done.title")}
        </h2>
        <p className="text-base text-text-secondary max-w-xs leading-relaxed">
          {t("done.desc")}
        </p>
        {botHint && (
          <p className="text-sm text-text-secondary max-w-sm leading-relaxed mt-4 rounded-xl border border-border bg-surface px-4 py-3">
            {botHint}
          </p>
        )}
        <p className="text-sm text-text-tertiary mt-6">
          {t("done.close")}
        </p>
      </div>
    </div>
  );
}

/**
 * Determine whether to use social verification flow.
 *
 * Priority:
 * 1. URL ?flow=payment → always Stars payment
 * 2. URL ?flow=social  → always social verification
 * 3. Default: locale uk → social, otherwise → payment
 */
function shouldUseSocialFlow(): boolean {
  if (typeof window !== "undefined") {
    const forcedFlow = new URLSearchParams(window.location.search)
      .get("flow")
      ?.trim()
      .toLowerCase();
    if (forcedFlow === "payment") return false;
    if (forcedFlow === "social") return true;
  }

  return getLocale() === "uk";
}

export default function Home() {
  const {
    step,
    setStep,
    setStagedVideo,
    setApplicationComplete,
    applicationComplete,
    flowKind,
    agentSubStep,
    setFlowKind,
    setAgentSubStep,
    setAgentProfile,
    appView,
    setAppView,
  } = useFormStore();
  const [hydrated, setHydrated] = useState(false);
  const [statusLoadError, setStatusLoadError] = useState<string | null>(null);
  const [showWelcome, setShowWelcome] = useState(false);
  const [isSocialFlow, setIsSocialFlow] = useState(false);

  useEffect(() => {
    initTelegram();
    initLocale();
    setIsSocialFlow(shouldUseSocialFlow());
  }, []);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const tgId = getTelegramUserId();
      if (!tgId) {
        if (!cancelled) setHydrated(true);
        return;
      }
      setStatusLoadError(null);
      try {
        const s = await getStatus(tgId);
        if (cancelled) return;

        const socialFlow = shouldUseSocialFlow();
        setIsSocialFlow(socialFlow);

        if (s.has_registration) {
          if (socialFlow && s.social_flow_completed) {
            setApplicationComplete(true);
          } else if (s.status === "video_uploaded") {
            setApplicationComplete(true);
          } else if (s.staged_video_id) {
            setStagedVideo(String(s.staged_video_id), "Your video");
            setApplicationComplete(false);
            setStep(2);
          } else {
            setApplicationComplete(false);
            setStep(1);
          }
          setShowWelcome(false);
        } else if (s.has_agent_registration) {
          try {
            const p = await getAgentProfile(tgId);
            if (cancelled) return;
            setAgentProfile({
              firstName: p.first_name,
              lastName: p.last_name,
              country: p.country,
              agentRole: p.agent_role,
              whatsappPhone: p.whatsapp_phone ?? "",
              playersAdded: p.players_count,
              paidPlayersCount: p.paid_players_count ?? 0,
            });
            setFlowKind("agent");
            setAgentSubStep("players");
            setShowWelcome(false);
            setApplicationComplete(false);
          } catch {
            if (!cancelled) {
              setShowWelcome(true);
              setStep(0);
              setApplicationComplete(false);
            }
          }
        } else {
          setShowWelcome(true);
          setStep(0);
          setApplicationComplete(false);
        }
      } catch (e) {
        if (!cancelled) {
          const msg = e instanceof Error ? e.message : "Request failed";
          console.error("[scout] getStatus failed:", e);
          setStatusLoadError(msg);
          setHydrated(true);
        }
        return;
      }
      if (!cancelled) setHydrated(true);
    })();
    return () => {
      cancelled = true;
    };
  }, [
    setStep,
    setStagedVideo,
    setApplicationComplete,
    setFlowKind,
    setAgentSubStep,
    setAgentProfile,
  ]);

  useEffect(() => {
    const webapp = getWebApp();
    if (!webapp) return;

    if (appView === "game" || appView === "tvs") {
      webapp.BackButton.show();
      const backToFlow = () => setAppView("flow");
      webapp.BackButton.onClick(backToFlow);
      return () => {
        webapp.BackButton.offClick(backToFlow);
      };
    }

    if (applicationComplete) {
      webapp.BackButton.hide();
      return;
    }

    if (showWelcome) {
      webapp.BackButton.hide();
      return;
    }

    webapp.BackButton.show();
    const handleBack = () => {
      if (flowKind === "agent") {
        if (agentSubStep === "payment") {
          setAgentSubStep("players");
        } else if (agentSubStep === "players") {
          setAgentSubStep("register");
        } else if (agentSubStep === "summary") {
          setAgentSubStep("register");
        } else {
          setShowWelcome(true);
          setFlowKind("player");
          setAgentSubStep("register");
          setAgentProfile(null);
        }
        return;
      }
      if (step === 0 && !showWelcome) {
        setShowWelcome(true);
      } else {
        setStep((step - 1) as 0 | 1);
      }
    };
    webapp.BackButton.onClick(handleBack);
    return () => {
      webapp.BackButton.offClick(handleBack);
    };
  }, [
    step,
    setStep,
    applicationComplete,
    showWelcome,
    flowKind,
    agentSubStep,
    setAgentSubStep,
    setFlowKind,
    setAgentProfile,
    appView,
    setAppView,
  ]);

  if (!hydrated) {
    return (
      <div className="flex min-h-[100dvh] items-center justify-center bg-background">
        <div className="h-10 w-10 animate-spin rounded-full border-2 border-accent border-t-transparent" />
      </div>
    );
  }

  if (statusLoadError && getTelegramUserId()) {
    return (
      <div className="flex min-h-[100dvh] flex-col items-center justify-center gap-4 bg-background px-6 text-center">
        <p className="text-base font-medium text-text-primary max-w-sm">
          {t("misc.status_error")}
        </p>
        <p className="text-xs text-text-tertiary max-w-sm break-words">
          {statusLoadError}
        </p>
        <p className="text-xs text-text-tertiary max-w-sm">
          If this keeps happening, the app URL may be missing the API address:
          set{" "}
          <code className="rounded bg-black/10 px-1">API_PROXY_ORIGIN</code> on
          Vercel or open the mini app with{" "}
          <code className="rounded bg-black/10 px-1">?api=</code> pointing to
          your backend.
        </p>
        <button
          type="button"
          className="rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white"
          onClick={() => window.location.reload()}
        >
          {t("misc.retry")}
        </button>
      </div>
    );
  }

  if (appView === "game") {
    return <PenaltyGame onExit={() => setAppView("flow")} />;
  }

  if (appView === "tvs") {
    return <TransferVision onBack={() => setAppView("flow")} />;
  }

  if (applicationComplete) {
    return <FlowCompleteScreen />;
  }

  if (showWelcome) {
    return (
      <Welcome
        onStartPlayer={() => {
          setFlowKind("player");
          setShowWelcome(false);
        }}
        onStartAgent={() => {
          setFlowKind("agent");
          setAgentSubStep("register");
          setAgentProfile(null);
          setShowWelcome(false);
        }}
        onStartGame={() => setAppView("game")}
        onStartTvs={() => setAppView("tvs")}
      />
    );
  }

  if (flowKind === "agent") {
    if (agentSubStep === "register") {
      return <AgentRegistration />;
    }
    if (agentSubStep === "summary") {
      return <AgentMiniSummary />;
    }
    if (agentSubStep === "players") {
      return <AgentPlayers />;
    }
    return <AgentPayment />;
  }

  switch (step) {
    case 0:
      return <Registration />;
    case 1:
      return <Video />;
    case 2:
      return isSocialFlow ? <SocialVerification /> : <Payment />;
    default:
      return <Registration />;
  }
}

