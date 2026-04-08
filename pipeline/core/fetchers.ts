import type { SourceRegistryItem } from "../../shared/contracts";
import { XMLParser } from "fast-xml-parser";
import { normalizeWhitespace, stripHtml } from "../../shared/helpers";

export interface RawFetchItem {
  title: string;
  url: string;
  publishedAt?: string;
  snippet: string;
}

interface FetchRuntime {
  fetchImpl?: typeof fetch;
  sleep?: (ms: number) => Promise<void>;
}

const DEFAULT_TIMEOUT_MS = 12_000;
const DEFAULT_HEADERS = { "User-Agent": "GlobalPulse/0.1 (+https://example.invalid)" };

const parser = new XMLParser({
  ignoreAttributes: false,
  trimValues: true,
  parseTagValue: true,
  processEntities: false
});

export async function fetchRssItems(source: SourceRegistryItem, limit = 20): Promise<RawFetchItem[]> {
  if (!source.feed_url) {
    return [];
  }

  const response = await fetchWithTimeout(source.feed_url, {
    headers: DEFAULT_HEADERS
  });

  if (!response.ok) {
    throw new Error(`RSS fetch failed for ${source.id}: ${response.status}`);
  }

  const xml = await response.text();
  const parsed = parser.parse(xml);
  const channelItems = toArray(parsed?.rss?.channel?.item ?? parsed?.feed?.entry ?? []);

  return channelItems
    .map((item: Record<string, unknown>) => {
      const link = extractLink(item);
      const summary =
        firstString(item.description, item.summary, item.content, item["content:encoded"]) ?? "";
      return {
        title: firstString(item.title) ?? "",
        url: link,
        publishedAt: firstString(item.pubDate, item.published, item.updated),
        snippet: stripHtml(summary)
      };
    })
    .filter((item) => item.title && item.url)
    .slice(0, limit);
}

export async function fetchGdeltItems(query: string, limit = 40): Promise<RawFetchItem[]> {
  const search = new URLSearchParams({
    query,
    mode: "ArtList",
    maxrecords: String(limit),
    format: "json",
    sort: "HybridRel"
  });

  const url = `https://api.gdeltproject.org/api/v2/doc/doc?${search.toString()}`;
  return fetchGdeltItemsWithRuntime(url, limit);
}

export async function fetchGdeltItemsWithRuntime(
  url: string,
  limit: number,
  runtime: FetchRuntime = {}
): Promise<RawFetchItem[]> {
  const fetchImpl = runtime.fetchImpl ?? fetch;
  const sleep = runtime.sleep ?? delay;
  const maxAttempts = 3;
  let lastStatus: number | undefined;

  for (let attempt = 0; attempt < maxAttempts; attempt += 1) {
    const response = await fetchWithTimeout(
      url,
      {
        headers: DEFAULT_HEADERS
      },
      fetchImpl
    );

    if (response.ok) {
      const payload = (await response.json()) as { articles?: Array<Record<string, unknown>> };
      return (payload.articles ?? [])
        .map((article) => ({
          title: normalizeWhitespace(String(article.title ?? "")),
          url: String(article.url ?? ""),
          publishedAt: String(article.seendate ?? article.socialimage ?? article.domain ?? ""),
          snippet: normalizeWhitespace(String(article.snippet ?? ""))
        }))
        .filter((item) => item.title && item.url)
        .slice(0, limit);
    }

    lastStatus = response.status;
    if (!isRetryableStatus(response.status) || attempt === maxAttempts - 1) {
      break;
    }

    await sleep(resolveRetryDelayMs(response, attempt));
  }

  throw new Error(
    `GDELT fetch failed after ${maxAttempts} attempts${lastStatus ? `: ${lastStatus}` : ""}`
  );
}

function toArray<T>(value: T | T[]): T[] {
  return Array.isArray(value) ? value : [value];
}

function firstString(...values: unknown[]): string | undefined {
  for (const value of values) {
    if (typeof value === "string" && value.trim()) {
      return normalizeWhitespace(value);
    }
  }
  return undefined;
}

function extractLink(item: Record<string, unknown>): string {
  const direct = firstString(item.link);
  if (direct) {
    return direct;
  }

  const linkObject = item.link as { "@_href"?: string } | Array<{ "@_href"?: string }> | undefined;
  if (Array.isArray(linkObject)) {
    return linkObject.find((entry) => entry["@_href"])?.["@_href"] ?? "";
  }
  return linkObject?.["@_href"] ?? "";
}

async function fetchWithTimeout(
  input: string,
  init: RequestInit,
  fetchImpl: typeof fetch = fetch
): Promise<Response> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), DEFAULT_TIMEOUT_MS);

  try {
    return await fetchImpl(input, {
      ...init,
      signal: controller.signal
    });
  } catch (error) {
    if (error instanceof Error && error.name === "AbortError") {
      throw new Error(`Request timed out after ${DEFAULT_TIMEOUT_MS}ms`);
    }
    throw error;
  } finally {
    clearTimeout(timeout);
  }
}

function isRetryableStatus(status: number): boolean {
  return status === 429 || status === 408 || status >= 500;
}

function resolveRetryDelayMs(response: Response, attempt: number): number {
  const retryAfter = response.headers.get("retry-after");
  if (retryAfter) {
    const seconds = Number(retryAfter);
    if (!Number.isNaN(seconds) && seconds >= 0) {
      return seconds * 1_000;
    }

    const dateTarget = new Date(retryAfter).getTime();
    if (!Number.isNaN(dateTarget)) {
      return Math.max(dateTarget - Date.now(), 0);
    }
  }

  return Math.min(1_000 * 2 ** attempt, 5_000);
}

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

