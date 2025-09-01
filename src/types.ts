export interface FnelEvent {
  name: string;
  step: number;
  funnel: string;
  [key: string]: any;
}

export interface FnelInitResult {
  success: boolean;
  userId: string;
  fromStorage?: boolean;
}

export interface FnelTrackResult {
  success: boolean;
  queued?: boolean;
  [key: string]: any;
}

export interface FnelContextValue {
  isInitialized: boolean;
  userId: string | null;
  track: (event: FnelEvent) => Promise<FnelTrackResult>;
  version: () => string;
  getUserId: () => string | null;
  isInitializedCheck: () => boolean;
  getQueueLength: () => number;
  clearQueue: () => void;
  clearStorage: () => void;
  reset: () => void;
}

export interface FnelProviderProps {
  apiToken: string;
  children: React.ReactNode;
  autoInit?: boolean;
  onInit?: (result: FnelInitResult) => void;
  onError?: (error: Error) => void;
}

export interface UseFnelReturn {
  isInitialized: boolean;
  userId: string | null;
  track: (event: FnelEvent) => Promise<FnelTrackResult>;
  version: string;
  getUserId: () => string | null;
  getQueueLength: () => number;
  clearQueue: () => void;
  clearStorage: () => void;
  reset: () => void;
}
