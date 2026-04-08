import type { SourceRegistryItem } from "../../shared/contracts";

export const SOURCE_REGISTRY: SourceRegistryItem[] = [
  {
    id: "gdelt-global",
    name: "GDELT DOC 2.0",
    country: "INTL",
    language: "multi",
    type: "aggregator",
    ownership_or_affiliation: "GDELT Project",
    access_mode: "gdelt-doc",
    risk_level: "low",
    enabled: true,
    homepage_url: "https://www.gdeltproject.org/",
    weight: 0.75,
    notes: "Wide discovery layer for multi-language international coverage."
  },
  {
    id: "bbc-world",
    name: "BBC World",
    country: "GB",
    language: "en",
    type: "public-broadcaster",
    ownership_or_affiliation: "BBC",
    access_mode: "rss",
    risk_level: "low",
    enabled: true,
    homepage_url: "https://www.bbc.com/news/world",
    feed_url: "https://feeds.bbci.co.uk/news/world/rss.xml",
    weight: 1
  },
  {
    id: "npr-world",
    name: "NPR World",
    country: "US",
    language: "en",
    type: "public-broadcaster",
    ownership_or_affiliation: "NPR",
    access_mode: "rss",
    risk_level: "low",
    enabled: true,
    homepage_url: "https://www.npr.org/sections/world/",
    feed_url: "https://feeds.npr.org/1004/rss.xml",
    weight: 0.95
  },
  {
    id: "guardian-world",
    name: "The Guardian World",
    country: "GB",
    language: "en",
    type: "private-media",
    ownership_or_affiliation: "Guardian Media Group",
    access_mode: "rss",
    risk_level: "low",
    enabled: true,
    homepage_url: "https://www.theguardian.com/world",
    feed_url: "https://www.theguardian.com/world/rss",
    weight: 0.92
  },
  {
    id: "aljazeera-all",
    name: "Al Jazeera",
    country: "QA",
    language: "en",
    type: "private-media",
    ownership_or_affiliation: "Al Jazeera Media Network",
    access_mode: "rss",
    risk_level: "low",
    enabled: true,
    homepage_url: "https://www.aljazeera.com/",
    feed_url: "https://www.aljazeera.com/xml/rss/all.xml",
    weight: 0.9
  }
];

export const GDELT_DISCOVERY_QUERY = [
  "\"United States\"",
  "China",
  "Europe",
  "Ukraine",
  "Gaza",
  "\"artificial intelligence\"",
  "economy",
  "election",
  "climate",
  "tariff"
].join(" OR ");
