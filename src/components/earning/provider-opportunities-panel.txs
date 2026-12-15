"use client";

import {
  AlertCircle,
  ArrowUpRight,
  ExternalLink,
  Inbox,
  RefreshCw,
  X,
} from "lucide-react";
import { ParticipationAction } from "@/components/account/participation-action";
import { NotificationBanner } from "@/components/ui/notification-banner";
import { useEarningActivities } from "@/hooks/useEarningActivities";
import { useTranslation } from "@/i18n/context";
import type { TranslationKey } from "@/i18n/dictionaries";
import type { AccountAccessState } from "@/types/account";
import type { EarningServiceType } from "@/types/earning";

interface ProviderOpportunitiesPanelProps {
  serviceType: EarningServiceType;
  accountState: AccountAccessState;
  actionLabelKey: TranslationKey;
  directAction: boolean;
}

export function ProviderOpportunitiesPanel({
  serviceType,
  accountState,
  actionLabelKey,
  directAction,
}: ProviderOpportunitiesPanelProps) {
  const t = useTranslation();
  const isPending = accountState.accountStatus === "pending";
  const isActive = accountState.accountStatus === "active";

  const {
    activities,
    isLoading,
    isUnavailable,
    errorMessage,
    isLaunching,
    launchSession,
    closeLaunchSession,
    handleLaunch,
    reload,
  } = useEarningActivities(serviceType, accountState.accountStatus);

  return (
    <div className="space-y-4">
      {/* En-tête de la carte avec bouton d'actualisation */}
      <div className="flex items-center justify-between gap-2">
        <h2 className="text-base font-semibold text-heading">
          {t("service.opportunities")}
        </h2>
        <button
          type="button"
          onClick={() => void reload()}
          disabled={isLoading}
          className="inline-flex items-center gap-1.5 rounded-control border border-border bg-surface px-2.5 py-1.5 text-xs font-medium text-body transition hover:bg-surface-muted disabled:opacity-50"
        >
          <RefreshCw className={`size-3.5 ${isLoading ? "animate-spin" : ""}`} />
          <span>Refresh</span>
        </button>
      </div>

      {/* Affichage d'une session intégrée (iframe) si le provider utilise ce mode */}
      {launchSession?.mode === "iframe" && launchSession.launchUrl ? (
        <div className="space-y-3 rounded-control border border-border bg-surface p-3">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-semibold text-heading">
              {launchSession.provider}
            </span>
            <div className="flex items-center gap-2">
              <a
                href={launchSession.launchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline"
              >
                <span>Open tab</span>
                <ExternalLink className="size-3" />
              </a>
              <button
                type="button"
                onClick={closeLaunchSession}
                className="rounded-control p-1 text-muted hover:bg-surface-muted hover:text-heading"
                aria-label="Close session"
              >
                <X className="size-4" />
              </button>
            </div>
          </div>
          <iframe
            src={launchSession.launchUrl}
            title={`${launchSession.provider} ${serviceType}`}
            className="h-[520px] w-full rounded-control border border-border bg-white"
            sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
          />
        </div>
      ) : null}

      {/* Erreur réseau ou API */}
      {errorMessage && !isLoading ? (
        <NotificationBanner tone="error">
          <div className="flex items-center justify-between gap-2">
            <span>{errorMessage}</span>
            <button
              type="button"
              onClick={() => void reload()}
              className="shrink-0 font-semibold underline"
            >
              Retry
            </button>
          </div>
        </NotificationBanner>
      ) : null}

      {/* États : Loading / Unavailable / Empty / Liste d'activités */}
      {isLoading ? (
        <div className="space-y-2.5">
          {[1, 2].map((item) => (
            <div
              key={item}
              className="h-20 animate-pulse rounded-control border border-border/60 bg-surface-muted"
            />
          ))}
        </div>
      ) : isUnavailable ? (
        <div className="py-6 text-center">
          <div className="mx-auto flex size-10 items-center justify-center rounded-full bg-amber-50 text-amber-600">
            <AlertCircle className="size-5" />
          </div>
          <p className="mt-3 text-sm font-medium text-heading">
            Provider temporarily unavailable
          </p>
          <p className="mt-1 text-xs text-muted">
            {t("service.activeUnavailable")}
          </p>
        </div>
      ) : activities.length === 0 ? (
        <div className="py-5 text-center">
          <div className="mx-auto flex size-10 items-center justify-center rounded-full bg-surface-muted text-muted">
            <Inbox className="size-5" />
          </div>
          <p className="mt-3 text-sm font-medium text-heading">
            {t("service.noneTitle")}
          </p>
          <p className="mt-1 text-sm text-muted">{t("service.noneBody")}</p>

          {/* Conserve le bouton Sprint 2 pour permettre le test du flow d'activation */}
          <div className="mt-5">
            <ParticipationAction
              label={t(actionLabelKey)}
              onActiveAction={() => void handleLaunch()}
              directAction={directAction}
            />
          </div>
        </div>
      ) : (
        <div className="space-y-3">
          {activities.map((activity) => (
            <div
              key={activity.id}
              className="flex flex-col justify-between gap-3 rounded-control border border-border p-3.5 sm:flex-row sm:items-center"
            >
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded bg-primary-soft px-2 py-0.5 text-[11px] font-semibold text-primary-foreground">
                    {activity.provider}
                  </span>
                  {typeof activity.rewardPoints === "number" ? (
                    <span className="rounded bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-700">
                      {activity.rewardPoints} pts
                    </span>
                  ) : null}
                </div>
                <p className="text-sm font-medium text-heading">
                  {activity.title || t(actionLabelKey)}
                </p>
                {activity.description ? (
                  <p className="text-xs text-muted">{activity.description}</p>
                ) : null}
              </div>

              <div className="shrink-0">
                {isPending ? (
                  /* Réutilise exactement le parcours d'activation du Sprint 2 */
                  <ParticipationAction
                    label={t(actionLabelKey)}
                    onActiveAction={() => void handleLaunch(activity.id)}
                    directAction={directAction}
                  />
                ) : (
                  <button
                    type="button"
                    disabled={!isActive || isLaunching || !activity.isAvailable}
                    onClick={() => void handleLaunch(activity.id)}
                    className="inline-flex items-center justify-center gap-1.5 rounded-control bg-primary px-3.5 py-2 text-xs font-semibold text-primary-foreground transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    <span>{isLaunching ? "Launching..." : t(actionLabelKey)}</span>
                    <ArrowUpRight className="size-3.5" />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      <p className="text-xs text-subtle">
        {t(
          isActive
            ? "service.actionActiveHint"
            : "service.actionPendingHint",
        )}
      </p>
    </div>
  );
}