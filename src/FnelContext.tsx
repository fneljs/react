import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { fnelSDK } from './fnel-sdk';
import { FnelContextValue, FnelEvent, FnelProviderProps, FnelTrackResult } from './types';

const FnelContext = createContext<FnelContextValue | undefined>(undefined);

export const FnelProvider: React.FC<FnelProviderProps> = ({
  apiToken,
  children,
  autoInit = true,
  onInit,
  onError
}) => {
  const [isInitialized, setIsInitialized] = useState(false);
  const [userId, setUserId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const initialize = useCallback(async () => {
    if (isLoading || isInitialized) return;

    setIsLoading(true);
    try {
      const result = await fnelSDK.init(apiToken);
      setIsInitialized(true);
      setUserId(result.userId);
      onInit?.(result);
    } catch (error) {
      const errorObj = error instanceof Error ? error : new Error('Unknown error occurred');
      onError?.(errorObj);
      console.error('[fnel-react] Initialization failed:', errorObj);
    } finally {
      setIsLoading(false);
    }
  }, [apiToken, isLoading, isInitialized, onInit, onError]);

  const track = useCallback(async (event: FnelEvent): Promise<FnelTrackResult> => {
    try {
      const result = await fnelSDK.track(event);
      
      // Update user ID if it changed
      const currentUserId = fnelSDK.getUserId();
      if (currentUserId !== userId) {
        setUserId(currentUserId);
      }
      
      return result;
    } catch (error) {
      const errorObj = error instanceof Error ? error : new Error('Unknown error occurred');
      onError?.(errorObj);
      throw errorObj;
    }
  }, [userId, onError]);

  const version = useCallback(() => {
    return fnelSDK.version();
  }, []);

  const getUserId = useCallback(() => {
    return fnelSDK.getUserId();
  }, []);

  const isInitializedCheck = useCallback(() => {
    return fnelSDK.isInitialized();
  }, []);

  const getQueueLength = useCallback(() => {
    return fnelSDK.getQueueLength();
  }, []);

  const clearQueue = useCallback(() => {
    fnelSDK.clearQueue();
  }, []);

  const clearStorage = useCallback(() => {
    fnelSDK.clearStorage();
    setIsInitialized(false);
    setUserId(null);
  }, []);

  const reset = useCallback(() => {
    fnelSDK.reset();
    setIsInitialized(false);
    setUserId(null);
  }, []);

  // Auto-initialize if enabled
  useEffect(() => {
    if (autoInit && apiToken) {
      initialize();
    }
  }, [autoInit, apiToken, initialize]);

  // Sync state with SDK
  useEffect(() => {
    const syncState = () => {
      const sdkInitialized = fnelSDK.isInitialized();
      const sdkUserId = fnelSDK.getUserId();
      
      if (sdkInitialized !== isInitialized) {
        setIsInitialized(sdkInitialized);
      }
      
      if (sdkUserId !== userId) {
        setUserId(sdkUserId);
      }
    };

    // Initial sync
    syncState();

    // Set up interval to sync state
    const interval = setInterval(syncState, 1000);

    return () => clearInterval(interval);
  }, [isInitialized, userId]);

  const contextValue: FnelContextValue = {
    isInitialized,
    userId,
    track,
    version,
    getUserId,
    isInitializedCheck,
    getQueueLength,
    clearQueue,
    clearStorage,
    reset
  };

  return (
    <FnelContext.Provider value={contextValue}>
      {children}
    </FnelContext.Provider>
  );
};

export const useFnelContext = (): FnelContextValue => {
  const context = useContext(FnelContext);
  if (context === undefined) {
    throw new Error('useFnelContext must be used within a FnelProvider');
  }
  return context;
};
