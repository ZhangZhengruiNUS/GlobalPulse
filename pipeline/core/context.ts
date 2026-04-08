import { promises as fs } from "node:fs";
import path from "node:path";

export interface PipelineOptions {
  runId?: string;
  triggeredBy?: string;
  triggerMode?: "codex-manual" | "github-actions-manual" | "scheduled";
  maxStories?: number;
  useMockData?: boolean;
}

export interface PipelineContext {
  runId: string;
  generatedAt: string;
  triggeredBy: string;
  triggerMode: "codex-manual" | "github-actions-manual" | "scheduled";
  warnings: string[];
  outputRoot: string;
  storyOutputDir: string;
  runOutputDir: string;
  maxStories: number;
  useMockData: boolean;
}

export async function createPipelineContext(options: PipelineOptions): Promise<PipelineContext> {
  const runId = options.runId ?? buildRunId();
  const outputRoot = path.resolve("site/data");
  const storyOutputDir = path.join(outputRoot, "stories");
  const runOutputDir = path.join(outputRoot, "runs");

  await Promise.all([
    fs.mkdir(outputRoot, { recursive: true }),
    fs.mkdir(storyOutputDir, { recursive: true }),
    fs.mkdir(runOutputDir, { recursive: true })
  ]);

  return {
    runId,
    generatedAt: new Date().toISOString(),
    triggeredBy: options.triggeredBy ?? "codex",
    triggerMode: options.triggerMode ?? "codex-manual",
    warnings: [],
    outputRoot,
    storyOutputDir,
    runOutputDir,
    maxStories: options.maxStories ?? 20,
    useMockData: options.useMockData ?? false
  };
}

function buildRunId(): string {
  const now = new Date();
  const compact = now.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}Z$/, "Z");
  return `run-${compact.toLowerCase()}`;
}
