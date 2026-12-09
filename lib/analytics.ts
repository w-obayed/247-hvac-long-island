export interface AnalyticsPayload {
  [key: string]: string | number | boolean | undefined;
}

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
    gtag?: (...args: unknown[]) => void;
  }
}

/**
 * Dispatches client-side analytics events to Google Tag Manager / gtag if available
 * and emits a custom DOM event for local inspection or listeners.
 */
export function trackLearningCenterEvent(
  eventName: string,
  payload: AnalyticsPayload = {}
): void {
  if (typeof window === 'undefined') return;

  const eventDetail = {
    event: eventName,
    feature: 'learning-center',
    timestamp: new Date().toISOString(),
    ...payload,
  };

  try {
    if (Array.isArray(window.dataLayer)) {
      window.dataLayer.push(eventDetail);
    }
    if (typeof window.gtag === 'function') {
      window.gtag('event', eventName, payload);
    }
    window.dispatchEvent(new CustomEvent('hvac:analytics', { detail: eventDetail }));
  } catch {
    // Non-blocking analytics failure
  }
}
