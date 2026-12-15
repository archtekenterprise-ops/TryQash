export type AccountStatus = "pending" | "active" | "suspended" | "banned";

export type EarningServiceType = "survey" | "offerwall";

export type RewardDisplayStatus =
  | "pending"
  | "approved"
  | "rejected"
  | "reversed";

export type LaunchMode = "external_url" | "iframe" | "sdk";

export interface EarningActivity {
  id: string;
  provider: string;
  service: EarningServiceType;
  title?: string;
  description?: string;
  rewardPoints?: number;
  isAvailable: boolean;
}

export interface LaunchSessionResponse {
  mode: LaunchMode;
  launchUrl?: string;
  sessionToken?: string;
  provider: string;
}

export interface RewardLedgerItem {
  id: string;
  service: EarningServiceType;
  provider: string;
  activityTitle?: string;
  points: number;
  status: RewardDisplayStatus;
  createdAt: string;
  updatedAt?: string;
}

export interface RewardsSummary {
  confirmedPoints: number;
  pendingPoints?: number;
}