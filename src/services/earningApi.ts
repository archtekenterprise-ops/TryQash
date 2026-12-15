import {
  EarningActivity,
  EarningServiceType,
  LaunchSessionResponse,
  RewardLedgerItem,
  RewardsSummary,
} from '@/types/earning';

const USE_MOCK = process.env.NEXT_PUBLIC_USE_MOCK_EARNINGS === 'true';

const MOCK_ACTIVITIES: Record<EarningServiceType, EarningActivity[]> = {
  survey: [
    {
      id: 'cpx-surveys-main',
      provider: 'CPX Research',
      service: 'survey',
      title: 'Consumer & Tech Surveys',
      description: 'Answer eligible surveys from verified research partners.',
      rewardPoints: 150,
      isAvailable: true,
    },
  ],
  offerwall: [
    {
      id: 'lootably-wall-main',
      provider: 'Lootably',
      service: 'offerwall',
      title: 'Partner Tasks & App Discovery',
      description: 'Complete eligible partner offers and earn server-verified points.',
      rewardPoints: 300,
      isAvailable: true,
    },
  ],
};

const MOCK_HISTORY: RewardLedgerItem[] = [
  {
    id: 'ledg_001',
    service: 'survey',
    provider: 'CPX Research',
    activityTitle: 'Tech Habits Survey',
    points: 120,
    status: 'approved',
    createdAt: new Date().toISOString(),
  },
  {
    id: 'ledg_002',
    service: 'offerwall',
    provider: 'Lootably',
    activityTitle: 'Partner App Registration',
    points: 85,
    status: 'pending',
    createdAt: new Date().toISOString(),
  },
];

async function parseJsonResponse<T>(res: Response): Promise<T> {
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const error = new Error(data?.message || 'Erreur lors de la requête') as Error & {
      status?: number;
      code?: string;
    };
    error.status = res.status;
    error.code = data?.code;
    throw error;
  }
  return data as T;
}

export const earningApi = {
  async getActivities(
    service: EarningServiceType
  ): Promise<{ items: EarningActivity[]; available: boolean }> {
    if (USE_MOCK) {
      await new Promise((r) => setTimeout(r, 350));
      return { available: true, items: MOCK_ACTIVITIES[service] };
    }
    return parseJsonResponse(
      fetch(`/api/earnings/${service}/activities`, {
        method: 'GET',
        cache: 'no-store',
      })
    );
  },

  async createLaunchSession(
    service: EarningServiceType,
    activityId?: string
  ): Promise<LaunchSessionResponse> {
    if (USE_MOCK) {
      await new Promise((r) => setTimeout(r, 300));
      return {
        mode: 'external_url',
        launchUrl: 'https://example.com',
        sessionToken: `mock_${service}_${activityId ?? 'default'}`,
        provider: service === 'survey' ? 'CPX Research' : 'Lootably',
      };
    }
    return parseJsonResponse(
      fetch(`/api/earnings/${service}/launch`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ activityId }),
      })
    );
  },

  async getHistory(params?: {
    service?: EarningServiceType;
    page?: number;
  }): Promise<{ items: RewardLedgerItem[]; total?: number }> {
    if (USE_MOCK) {
      await new Promise((r) => setTimeout(r, 300));
      const filtered = params?.service
        ? MOCK_HISTORY.filter((item) => item.service === params.service)
        : MOCK_HISTORY;
      return { items: filtered, total: filtered.length };
    }
    const searchParams = new URLSearchParams();
    if (params?.service) searchParams.set('service', params.service);
    if (params?.page) searchParams.set('page', String(params.page));
    const query = searchParams.toString();
    return parseJsonResponse(
      fetch(`/api/earnings/history${query ? `?${query}` : ''}`, {
        method: 'GET',
        cache: 'no-store',
      })
    );
  },

  async getSummary(): Promise<RewardsSummary> {
    if (USE_MOCK) {
      return { confirmedPoints: 120, pendingPoints: 85 };
    }
    return parseJsonResponse(
      fetch('/api/earnings/summary', {
        method: 'GET',
        cache: 'no-store',
      })
    );
  },
};