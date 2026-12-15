'use client';

import { useCallback, useEffect, useState } from 'react';
import { earningApi } from '@/services/earningApi';
import {
  AccountStatus,
  EarningActivity,
  EarningServiceType,
  LaunchSessionResponse,
} from '@/types/earning';

export function useEarningActivities(
  service: EarningServiceType,
  accountStatus: AccountStatus
) {
  const [activities, setActivities] = useState<EarningActivity[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isUnavailable, setIsUnavailable] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const [isLaunching, setIsLaunching] = useState(false);
  const [launchSession, setLaunchSession] = useState<LaunchSessionResponse | null>(null);
  const [showActivationPrompt, setShowActivationPrompt] = useState(false);

  const loadActivities = useCallback(async () => {
    setIsLoading(true);
    setErrorMessage(null);
    setIsUnavailable(false);

    try {
      const data = await earningApi.getActivities(service);
      setIsUnavailable(!data.available);
      setActivities(data.items ?? []);
    } catch (err: any) {
      if (err?.status === 503) {
        setIsUnavailable(true);
      } else {
        setErrorMessage(
          err?.message || 'Impossible de charger les activités pour le moment.'
        );
      }
    } finally {
      setIsLoading(false);
    }
  }, [service]);

  useEffect(() => {
    void loadActivities();
  }, [loadActivities]);

  const handleLaunch = async (activityId?: string) => {
    setErrorMessage(null);

    if (accountStatus === 'pending') {
      setShowActivationPrompt(true);
      return;
    }

    if (accountStatus !== 'active') {
      setErrorMessage('Votre compte ne permet pas de lancer cette activité.');
      return;
    }

    setIsLaunching(true);
    try {
      const session = await earningApi.createLaunchSession(service, activityId);

      if (session.mode === 'external_url' && session.launchUrl) {
        window.open(session.launchUrl, '_blank', 'noopener,noreferrer');
      } else {
        setLaunchSession(session);
      }
    } catch (err: any) {
      if (err?.status === 403 && err?.code === 'ACCOUNT_PENDING') {
        setShowActivationPrompt(true);
      } else {
        setErrorMessage(err?.message || 'Impossible de démarrer la session.');
      }
    } finally {
      setIsLaunching(false);
    }
  };

  return {
    activities,
    isLoading,
    isUnavailable,
    errorMessage,
    isLaunching,
    launchSession,
    showActivationPrompt,
    setShowActivationPrompt,
    closeLaunchSession: () => setLaunchSession(null),
    handleLaunch,
    reload: loadActivities,
  };
}