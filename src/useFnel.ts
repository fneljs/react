import { useCallback } from 'react';
import { useFnelContext } from './FnelContext';
import { FnelEvent, FnelTrackResult, UseFnelReturn } from './types';

export const useFnel = (): UseFnelReturn => {
  const context = useFnelContext();

  const track = useCallback(async (event: FnelEvent): Promise<FnelTrackResult> => {
    return context.track(event);
  }, [context]);

  const getUserId = useCallback((): string | null => {
    return context.getUserId();
  }, [context]);

  const getQueueLength = useCallback((): number => {
    return context.getQueueLength();
  }, [context]);

  const clearQueue = useCallback((): void => {
    context.clearQueue();
  }, [context]);

  const clearStorage = useCallback((): void => {
    context.clearStorage();
  }, [context]);

  const reset = useCallback((): void => {
    context.reset();
  }, [context]);

  return {
    isInitialized: context.isInitialized,
    userId: context.userId,
    track,
    version: context.version(),
    getUserId,
    getQueueLength,
    clearQueue,
    clearStorage,
    reset
  };
};

// Convenience hook for tracking specific funnel steps
export const useFunnelTracking = (funnelId: string) => {
  const { track, isInitialized } = useFnel();

  const trackStep = useCallback(async (
    step: number,
    stepName?: string,
    additionalData?: Record<string, any>
  ): Promise<FnelTrackResult> => {
    if (!isInitialized) {
      throw new Error('fnel SDK not initialized');
    }

    const event: FnelEvent = {
      name: stepName || `step_${step}`,
      step,
      funnel: funnelId,
      ...additionalData
    };

    return track(event);
  }, [track, isInitialized, funnelId]);

  const trackLandingPage = useCallback(async (
    additionalData?: Record<string, any>
  ): Promise<FnelTrackResult> => {
    return trackStep(1, 'landing_page', additionalData);
  }, [trackStep]);

  const trackConversion = useCallback(async (
    additionalData?: Record<string, any>
  ): Promise<FnelTrackResult> => {
    return trackStep(999, 'conversion', additionalData);
  }, [trackStep]);

  return {
    trackStep,
    trackLandingPage,
    trackConversion,
    isInitialized
  };
};
