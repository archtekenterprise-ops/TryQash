"use client";

import {
  CheckCircle2,
  Clock,
  RefreshCw,
  RotateCcw,
} from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { AccountRestriction } from "./account-restriction";
import { AccountStatusBanner } from "./account-status-banner";
import { ActivitySection } from "@/components/dashboard/activity-section";
import { DashboardTopBar } from "@/components/dashboard/dashboard-top-bar";
import { AppShell } from "@/components/layout/app-shell";
import { Container } from "@/components/layout/container";
import { PageHeader } from "@/components/layout/page-header";
import { Card } from "@/components/ui/card";
import { NotificationBanner } from "@/components/ui/notification-banner";
import { useTranslation } from "@/i18n/context";
import { earningApi } from "@/services/earningApi";
import type { AccountAccessState } from "@/types/account";
import type { EarningActivity } from "@/types/dashboard";
import type {
  EarningServiceType,
  RewardDisplayStatus,
  RewardLedgerItem,
  RewardsSummary,
} from "@/types/earning";

function LedgerStatusBadge({ status }: { status: RewardDisplayStatus }) {
  if (status === "approved") {
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700">
        <CheckCircle2 className="size-3.5" />
        <span>Confirmed</span>
      </span>
    );
  }
  if (status === "pending") {
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-700">
        <Clock className="size-3.5" />
        <span>Pending</span>
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-rose-50 px-2.5 py-1 text-xs font-semibold text-rose-700">
      <RotateCcw className="size-3.5" />
      <span>{status === "reversed" ? "Reversed" : "Rejected"}</span>
    </span>
  );
}

/** Earnings History view combining existing activity and server-verified Sprint 3 ledger items. */
export function EarningsHistoryView({
  state,
  activity,
}: {
  state: AccountAccessState;
  activity: EarningActivity[];
}) {
  const t = useTranslation();
  const restricted =
    state.accountStatus === "suspended" || state.accountStatus === "banned";

  const [filter, setFilter] = useState<"all" | EarningServiceType>("all");
  const [ledgerItems, setLedgerItems] = useState<RewardLedgerItem[]>([]);
  const [summary, setSummary] = useState<RewardsSummary>({
    confirmedPoints: 0,
    pendingPoints: 0,
  });
  const [isLoadingLedger, setIsLoadingLedger] = useState(false);
  const [ledgerError, setLedgerError] = useState<string | null>(null);

  const loadLedger = useCallback(async () => {
    if (restricted) return;
    setIsLoadingLedger(true);
    setLedgerError(null);
    try {
      const [historyRes, summaryRes] = await Promise.all([
        earningApi.getHistory(filter === "all" ? undefined : { service: filter }),
        earningApi.getSummary().catch(() => ({ confirmedPoints: 0, pendingPoints: 0 })),
      ]);
      setLedgerItems(historyRes.items ?? []);
      setSummary({
        confirmedPoints: summaryRes.confirmedPoints ?? 0,
        pendingPoints: summaryRes.pendingPoints,
      });
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : "Unable to load reward ledger.";
      setLedgerError(message);
    } finally {
      setIsLoadingLedger(false);
    }
  }, [filter, restricted]);

  useEffect(() => {
    void loadLedger();
  }, [loadLedger]);

  return (
    <AppShell accountState={state}>
      <DashboardTopBar
        title={t("earningsHistory.title")}
        username={null}
        email={null}
        canSignOut
      />
      <Container className="py-8">
        {restricted ? (
          <AccountRestriction
            status={state.accountStatus as "suspended" | "banned"}
          />
        ) : (
          <div className="space-y-6">
            <PageHeader
              title={t("earningsHistory.title")}
              description={t("earningsHistory.description")}
            />
            <AccountStatusBanner state={state} />

            {/* Résumé des points confirmés / en attente renvoyés par le backend */}
            <div className="grid gap-4 sm:grid-cols-2">
              <Card>
                <p className="text-xs font-semibold tracking-wider text-subtle uppercase">
                  Confirmed Points
                </p>
                <p className="mt-1 text-2xl font-bold text-heading">
                  {summary.confirmedPoints} pts
                </p>
              </Card>

              {typeof summary.pendingPoints === "number" ? (
                <Card>
                  <p className="text-xs font-semibold tracking-wider text-subtle uppercase">
                    Pending Verification
                  </p>
                  <p className="mt-1 text-2xl font-bold text-heading">
                    {summary.pendingPoints} pts
                  </p>
                </Card>
              ) : null}
            </div>

            {ledgerError ? (
              <NotificationBanner tone="error">{ledgerError}</NotificationBanner>
            ) : null}

            {/* Ledger Surveys & Offerwalls */}
            <Card>
              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                <div>
                  <h2 className="text-base font-semibold text-heading">
                    Surveys & Offerwalls Ledger
                  </h2>
                  <p className="text-xs text-muted">
                    Server-confirmed reward entries only.
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  {(["all", "survey", "offerwall"] as const).map((tab) => (
                    <button
                      key={tab}
                      type="button"
                      onClick={() => setFilter(tab)}
                      className={`rounded-control px-3 py-1.5 text-xs font-semibold transition ${
                        filter === tab
                          ? "bg-primary text-primary-foreground"
                          : "border border-border bg-surface text-body hover:bg-surface-muted"
                      }`}
                    >
                      {tab === "all"
                        ? "All"
                        : tab === "survey"
                          ? "Surveys"
                          : "Offerwalls"}
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={() => void loadLedger()}
                    disabled={isLoadingLedger}
                    className="inline-flex items-center rounded-control border border-border bg-surface p-2 text-body hover:bg-surface-muted disabled:opacity-50"
                    aria-label="Refresh ledger"
                  >
                    <RefreshCw
                      className={`size-3.5 ${isLoadingLedger ? "animate-spin" : ""}`}
                    />
                  </button>
                </div>
              </div>

              <div className="mt-4">
                {isLoadingLedger ? (
                  <div className="space-y-2.5">
                    {[1, 2].map((n) => (
                      <div
                        key={n}
                        className="h-14 animate-pulse rounded-control bg-surface-muted"
                      />
                    ))}
                  </div>
                ) : ledgerItems.length === 0 ? (
                  <p className="py-6 text-center text-sm text-muted">
                    No survey or offerwall reward entries yet.
                  </p>
                ) : (
                  <div className="divide-y divide-border">
                    {ledgerItems.map((entry) => (
                      <div
                        key={entry.id}
                        className="flex flex-col justify-between gap-2 py-3 sm:flex-row sm:items-center"
                      >
                        <div>
                          <p className="text-sm font-medium text-heading">
                            {entry.activityTitle ||
                              `${entry.provider} (${entry.service})`}
                          </p>
                          <p className="text-xs text-muted">
                            {entry.provider} ·{" "}
                            {entry.service === "survey" ? "Survey" : "Offerwall"} ·{" "}
                            {new Date(entry.createdAt).toLocaleDateString()}
                          </p>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="text-sm font-semibold text-heading">
                            +{entry.points} pts
                          </span>
                          <LedgerStatusBadge status={entry.status} />
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </Card>

            {/* Activité existante de la page */}
            <ActivitySection activity={activity} />
          </div>
        )}
      </Container>
    </AppShell>
  );
}