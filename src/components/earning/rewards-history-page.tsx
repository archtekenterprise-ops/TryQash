"use client";

import {
  AlertCircle,
  CheckCircle2,
  ClipboardList,
  Clock,
  History,
  Package,
  RefreshCw,
  RotateCcw,
  Sparkles,
} from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { AccountRestriction } from "@/components/account/account-restriction";
import { AccountStatusBanner } from "@/components/account/account-status-banner";
import { DashboardTopBar } from "@/components/dashboard/dashboard-top-bar";
import { AppShell } from "@/components/layout/app-shell";
import { Container } from "@/components/layout/container";
import { PageHeader } from "@/components/layout/page-header";
import { Card } from "@/components/ui/card";
import { NotificationBanner } from "@/components/ui/notification-banner";
import { earningApi } from "@/services/earningApi";
import type { AccountAccessState } from "@/types/account";
import type {
  EarningServiceType,
  RewardDisplayStatus,
  RewardLedgerItem,
  RewardsSummary,
} from "@/types/earning";

function RewardStatusBadge({ status }: { status: RewardDisplayStatus }) {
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

export function RewardsHistoryPage({
  accountState,
}: {
  accountState: AccountAccessState;
}) {
  const [filter, setFilter] = useState<"all" | EarningServiceType>("all");
  const [items, setItems] = useState<RewardLedgerItem[]>([]);
  const [summary, setSummary] = useState<RewardsSummary>({
    confirmedPoints: 0,
    pendingPoints: 0,
  });
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const restricted =
    accountState.accountStatus === "suspended" ||
    accountState.accountStatus === "banned";

  const loadHistory = useCallback(async () => {
    setIsLoading(true);
    setErrorMessage(null);

    try {
      const [historyRes, summaryRes] = await Promise.all([
        earningApi.getHistory(
          filter === "all" ? undefined : { service: filter },
        ),
        earningApi.getSummary(),
      ]);

      setItems(historyRes.items ?? []);
      setSummary({
        confirmedPoints: summaryRes.confirmedPoints ?? 0,
        pendingPoints: summaryRes.pendingPoints,
      });
    } catch (err: any) {
      setErrorMessage(
        err?.message || "Unable to load your reward history right now.",
      );
    } finally {
      setIsLoading(false);
    }
  }, [filter]);

  useEffect(() => {
    if (!restricted) {
      void loadHistory();
    }
  }, [loadHistory, restricted]);

  return (
    <AppShell accountState={accountState}>
      <DashboardTopBar
        title="Earnings History"
        username={null}
        email={null}
        canSignOut={true}
      />
      <Container className="py-8">
        {restricted ? (
          <AccountRestriction
            status={accountState.accountStatus as "suspended" | "banned"}
          />
        ) : (
          <div className="space-y-6">
            <AccountStatusBanner state={accountState} />

            <PageHeader
              eyebrow="Referrago"
              title="Earnings History"
              description="Track your server-verified survey and offerwall rewards and their current ledger status."
            />

            {/* Cartes de résumé : points confirmés vs en attente */}
            <div className="grid gap-4 sm:grid-cols-2">
              <Card>
                <div className="flex items-center gap-4">
                  <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-control bg-emerald-50 text-emerald-600">
                    <CheckCircle2 aria-hidden="true" className="size-5" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold tracking-wider text-subtle uppercase">
                      Confirmed Points
                    </p>
                    <p className="mt-0.5 text-2xl font-bold text-heading">
                      {summary.confirmedPoints} pts
                    </p>
                  </div>
                </div>
              </Card>

              {typeof summary.pendingPoints === "number" ? (
                <Card>
                  <div className="flex items-center gap-4">
                    <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-control bg-amber-50 text-amber-600">
                      <Clock aria-hidden="true" className="size-5" />
                    </span>
                    <div>
                      <p className="text-xs font-semibold tracking-wider text-subtle uppercase">
                        Pending Verification
                      </p>
                      <p className="mt-0.5 text-2xl font-bold text-heading">
                        {summary.pendingPoints} pts
                      </p>
                    </div>
                  </div>
                </Card>
              ) : null}
            </div>

            {errorMessage && !isLoading ? (
              <NotificationBanner tone="error">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <AlertCircle className="size-4 shrink-0" />
                    <span>{errorMessage}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => void loadHistory()}
                    className="shrink-0 font-semibold underline"
                  >
                    Retry
                  </button>
                </div>
              </NotificationBanner>
            ) : null}

            {/* Liste du ledger utilisateur */}
            <Card>
              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                <div className="flex items-center gap-3">
                  <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-control bg-surface-muted text-heading">
                    <History aria-hidden="true" className="size-4" />
                  </span>
                  <div>
                    <h2 className="text-base font-semibold text-heading">
                      Reward Records
                    </h2>
                    <p className="text-xs text-muted">
                      Only backend-confirmed ledger entries are shown here.
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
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
                    onClick={() => void loadHistory()}
                    disabled={isLoading}
                    className="inline-flex items-center gap-1.5 rounded-control border border-border bg-surface px-2.5 py-1.5 text-xs font-medium text-body transition hover:bg-surface-muted disabled:opacity-50"
                    aria-label="Refresh history"
                  >
                    <RefreshCw
                      className={`size-3.5 ${isLoading ? "animate-spin" : ""}`}
                    />
                  </button>
                </div>
              </div>

              <div className="mt-5">
                {isLoading ? (
                  <div className="space-y-3">
                    {[1, 2, 3].map((row) => (
                      <div
                        key={row}
                        className="h-16 animate-pulse rounded-control border border-border/60 bg-surface-muted"
                      />
                    ))}
                  </div>
                ) : items.length === 0 ? (
                  <div className="py-10 text-center">
                    <div className="mx-auto flex size-10 items-center justify-center rounded-full bg-surface-muted text-muted">
                      <Sparkles className="size-4" />
                    </div>
                    <p className="mt-3 text-sm font-medium text-heading">
                      No reward records yet
                    </p>
                    <p className="mt-1 text-xs text-muted">
                      Completed surveys and offerwall tasks verified by the server will appear here.
                    </p>
                  </div>
                ) : (
                  <div className="divide-y divide-border">
                    {items.map((entry) => {
                      const isSurvey = entry.service === "survey";
                      const ServiceIcon = isSurvey ? ClipboardList : Package;

                      return (
                        <div
                          key={entry.id}
                          className="flex flex-col justify-between gap-3 py-3.5 sm:flex-row sm:items-center"
                        >
                          <div className="flex items-start gap-3">
                            <span
                              className={`mt-0.5 inline-flex size-8 shrink-0 items-center justify-center rounded-control text-white ${
                                isSurvey ? "bg-accent-sky" : "bg-accent-teal"
                              }`}
                            >
                              <ServiceIcon className="size-4" />
                            </span>
                            <div>
                              <p className="text-sm font-medium text-heading">
                                {entry.activityTitle ||
                                  `${entry.provider} (${isSurvey ? "Survey" : "Offerwall"})`}
                              </p>
                              <p className="text-xs text-muted">
                                {entry.provider} ·{" "}
                                {isSurvey ? "Survey" : "Offerwall"} ·{" "}
                                {new Date(entry.createdAt).toLocaleDateString()}
                              </p>
                            </div>
                          </div>

                          <div className="flex items-center justify-between gap-3 sm:justify-end">
                            <span className="text-sm font-semibold text-heading">
                              {entry.status === "reversed" ||
                              entry.status === "rejected"
                                ? `${entry.points} pts`
                                : `+${entry.points} pts`}
                            </span>
                            <RewardStatusBadge status={entry.status} />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </Card>
          </div>
        )}
      </Container>
    </AppShell>
  );
}