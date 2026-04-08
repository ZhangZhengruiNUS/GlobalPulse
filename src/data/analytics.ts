export interface AnalyticsPayload {
  kind: "page_view" | "story_select" | "filter_change";
  path: string;
  storyId?: string;
  category?: string;
  countryHint?: string;
  referrer?: string;
  timestamp: string;
}

export interface RegionSummary {
  region: string;
  visits: number;
}

export interface AnalyticsAdapter {
  enabled: boolean;
  endpoint: string | null;
  track: (payload: Omit<AnalyticsPayload, "timestamp">) => void;
  fetchRegions: () => Promise<RegionSummary[]>;
}

function getEndpoint(): string | null {
  const env = import.meta.env as ImportMetaEnv & {
    VITE_GLOBALPULSE_ANALYTICS_ENDPOINT?: string;
    VITE_ANALYTICS_ENDPOINT?: string;
  };
  return env.VITE_GLOBALPULSE_ANALYTICS_ENDPOINT ?? env.VITE_ANALYTICS_ENDPOINT ?? null;
}

export function createAnalyticsAdapter(): AnalyticsAdapter {
  const endpoint = getEndpoint();
  const enabled = Boolean(endpoint);

  return {
    enabled,
    endpoint,
    track(payload) {
      if (!enabled || !endpoint) {
        return;
      }
      const body: AnalyticsPayload = { ...payload, timestamp: new Date().toISOString() };
      const serialized = JSON.stringify(body);
      if (typeof navigator !== "undefined" && "sendBeacon" in navigator) {
        navigator.sendBeacon(endpoint, new Blob([serialized], { type: "application/json" }));
        return;
      }
      void fetch(endpoint, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: serialized,
        keepalive: true
      });
    },
    async fetchRegions() {
      if (!enabled || !endpoint) {
        return [];
      }
      try {
        const response = await fetch(`${endpoint.replace(/\/$/, "")}/summary`, {
          headers: { accept: "application/json" }
        });
        if (!response.ok) {
          return [];
        }
        const payload = (await response.json()) as { regions?: RegionSummary[] };
        return Array.isArray(payload.regions) ? payload.regions : [];
      } catch {
        return [];
      }
    }
  };
}
