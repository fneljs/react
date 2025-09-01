// Main exports
export { FnelProvider } from './FnelContext';
export { useFnel, useFunnelTracking } from './useFnel';

// Types
export type {
    FnelContextValue, FnelEvent,
    FnelInitResult, FnelProviderProps, FnelTrackResult, UseFnelReturn
} from './types';

// SDK instance (for advanced usage)
export { fnelSDK } from './fnel-sdk';
