import { getAnalytics, logEvent, type Analytics } from 'firebase/analytics';
import { app } from '@/lib/firebase';

let analytics: Analytics | null = null;

export function initAnalytics(): void {
  if (!app || typeof window === 'undefined') {
    return;
  }

  analytics = getAnalytics(app);
}

export function trackEvent(
  eventName: string,
  params?: Record<string, string | number>
): void {
  if (!analytics) return;
  logEvent(analytics, eventName, params);
}
