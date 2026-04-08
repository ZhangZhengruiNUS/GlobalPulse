import { CATEGORY_DEFINITIONS, type CategoryId } from "./contracts";

export function slugify(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

export function unique<T>(values: T[]): T[] {
  return [...new Set(values)];
}

export function normalizeWhitespace(value: string): string {
  return value.replace(/\s+/g, " ").trim();
}

export function stripHtml(value: string): string {
  return normalizeWhitespace(value.replace(/<[^>]+>/g, " "));
}

export function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

export function buildBasePath(pathname: string, baseUrl = "/"): string {
  const base = baseUrl.endsWith("/") ? baseUrl : `${baseUrl}/`;
  const path = pathname.startsWith("/") ? pathname.slice(1) : pathname;
  return `${base}${path}`;
}

export function inferCategoryFromText(value: string): CategoryId {
  const normalized = value.toLowerCase();
  if (/(war|missile|army|troop|ceasefire|conflict|attack|defense|defence|military|nato|airstrike|israel|iran|ukraine|gaza)/.test(normalized)) {
    return "conflict";
  }
  if (/(ai|artificial intelligence|chip|semiconductor|openai|anthropic|google|microsoft|apple|tesla|startup|robot|tech|software|model)/.test(normalized)) {
    return "ai-tech";
  }
  if (/(inflation|gdp|economy|market|stocks|oil|bank|trade|tariff|currency|rates|employment|earnings)/.test(normalized)) {
    return "economy";
  }
  if (/(climate|energy|emissions|solar|wind|power grid|electricity|oil spill|weather|heatwave|wildfire)/.test(normalized)) {
    return "climate-energy";
  }
  if (/(election|policy|president|prime minister|parliament|congress|minister|cabinet|court|diplomacy|summit|government|vote)/.test(normalized)) {
    return "politics";
  }
  return "global-hot";
}

export function sortCategoriesForNavigation(): typeof CATEGORY_DEFINITIONS {
  return [...CATEGORY_DEFINITIONS];
}
