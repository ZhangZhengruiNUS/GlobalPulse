import { promises as fs } from "node:fs";
import path from "node:path";
import {
  CATEGORY_DEFINITIONS,
  type CategoryId,
  type PublishedDataset,
  type RunManifest,
  type StoryCluster
} from "../../shared/contracts";
import type { PipelineContext } from "./context";

export async function publishDataset(
  context: PipelineContext,
  stories: StoryCluster[],
  sourceCounts: Record<string, number>
): Promise<PublishedDataset> {
  const manifest: RunManifest = {
    run_id: context.runId,
    triggered_by: context.triggeredBy,
    trigger_mode: context.triggerMode,
    generated_at: context.generatedAt,
    source_counts: sourceCounts,
    story_counts: CATEGORY_DEFINITIONS.reduce<Record<CategoryId, number>>((counts, category) => {
      counts[category.id] = stories.filter((story) => story.category === category.id).length;
      return counts;
    }, {} as Record<CategoryId, number>),
    warnings: context.warnings,
    output_paths: {
      latest: "site/data/latest.json",
      run: `site/data/runs/${context.runId}.json`,
      stories: stories.map((story) => `site/data/stories/${story.story_id}.json`)
    }
  };

  const dataset: PublishedDataset = {
    manifest,
    categories: CATEGORY_DEFINITIONS,
    stories
  };

  await Promise.all([
    fs.writeFile(path.join(context.outputRoot, "latest.json"), JSON.stringify(dataset, null, 2), "utf8"),
    fs.writeFile(path.join(context.runOutputDir, `${context.runId}.json`), JSON.stringify(dataset, null, 2), "utf8"),
    ...stories.map((story) =>
      fs.writeFile(path.join(context.storyOutputDir, `${story.story_id}.json`), JSON.stringify(story, null, 2), "utf8")
    )
  ]);

  return dataset;
}
