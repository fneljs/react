import { FnelEvent, FnelInitResult, FnelTrackResult } from './types';

declare global {
  interface Window {
    fnel: {
      init: (token: string) => Promise<FnelInitResult>;
      track: (event: FnelEvent) => Promise<FnelTrackResult>;
      version: () => string;
      getUserId: () => string | null;
      isInitialized: () => boolean;
      getQueueLength: () => number;
      clearQueue: () => void;
      clearStorage: () => void;
      reset: () => void;
    };
    _fnelDebug: {
      apiToken: () => string | null;
      userId: () => string | null;
      isInitialized: () => boolean;
      queue: () => FnelEvent[];
      version: string;
    };
  }
}

class FnelSDK {
  private isSDKLoaded = false;
  private initPromise: Promise<FnelInitResult> | null = null;

  constructor() {
    this.checkSDKLoaded();
  }

  private checkSDKLoaded(): void {
    if (typeof window !== 'undefined' && window.fnel) {
      this.isSDKLoaded = true;
    } else {
      // If SDK is not loaded, try to load it
      this.loadSDK();
    }
  }

  private loadSDK(): void {
    if (typeof window === 'undefined') return;

    const script = document.createElement('script');
    script.src = 'https://fnel.app/sdk.js';
    script.async = true;
    script.onload = () => {
      this.isSDKLoaded = true;
    };
    script.onerror = () => {
      console.error('[fnel-react] Failed to load fnel SDK');
    };
    document.head.appendChild(script);
  }

  private waitForSDK(): Promise<void> {
    return new Promise((resolve) => {
      if (this.isSDKLoaded) {
        resolve();
        return;
      }

      const checkInterval = setInterval(() => {
        if (this.isSDKLoaded) {
          clearInterval(checkInterval);
          resolve();
        }
      }, 100);

      // Timeout after 10 seconds
      setTimeout(() => {
        clearInterval(checkInterval);
        resolve();
      }, 10000);
    });
  }

  async init(apiToken: string): Promise<FnelInitResult> {
    if (this.initPromise) {
      return this.initPromise;
    }

    this.initPromise = this.performInit(apiToken);
    return this.initPromise;
  }

  private async performInit(apiToken: string): Promise<FnelInitResult> {
    await this.waitForSDK();

    if (!window.fnel) {
      throw new Error('fnel SDK not available');
    }

    try {
      const result = await window.fnel.init(apiToken);
      return result;
    } catch (error) {
      this.initPromise = null;
      throw error;
    }
  }

  async track(event: FnelEvent): Promise<FnelTrackResult> {
    await this.waitForSDK();

    if (!window.fnel) {
      throw new Error('fnel SDK not available');
    }

    return window.fnel.track(event);
  }

  version(): string {
    if (!this.isSDKLoaded || !window.fnel) {
      return 'SDK not loaded';
    }
    return window.fnel.version();
  }

  getUserId(): string | null {
    if (!this.isSDKLoaded || !window.fnel) {
      return null;
    }
    return window.fnel.getUserId();
  }

  isInitialized(): boolean {
    if (!this.isSDKLoaded || !window.fnel) {
      return false;
    }
    return window.fnel.isInitialized();
  }

  getQueueLength(): number {
    if (!this.isSDKLoaded || !window.fnel) {
      return 0;
    }
    return window.fnel.getQueueLength();
  }

  clearQueue(): void {
    if (!this.isSDKLoaded || !window.fnel) {
      return;
    }
    window.fnel.clearQueue();
  }

  clearStorage(): void {
    if (!this.isSDKLoaded || !window.fnel) {
      return;
    }
    window.fnel.clearStorage();
  }

  reset(): void {
    if (!this.isSDKLoaded || !window.fnel) {
      return;
    }
    window.fnel.reset();
    this.initPromise = null;
  }

  // Debug methods
  getDebugInfo() {
    if (typeof window !== 'undefined' && window._fnelDebug) {
      return window._fnelDebug;
    }
    return null;
  }
}

export const fnelSDK = new FnelSDK();
