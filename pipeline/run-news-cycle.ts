import { analyzeCluster } from "./core/analyze";
import { clusterStories } from "./core/cluster";
import { collectNews } from "./core/collect";
import { createPipelineContext } from "./core/context";
import { publishDataset } from "./core/publish";
import { rankClusters } from "./core/rank";
import { SOURCE_REGISTRY } from "./sources/registry";

async function main() {
  const useMockData = process.argv.includes("--mock");
  const context = await createPipelineContext({
    triggeredBy: process.env.GLOBALPULSE_TRIGGERED_BY ?? "codex",
    triggerMode: "codex-manual",
    useMockData
  });

  const { items, sourceCounts } = await collectNews(context);
  const clustered = clusterStories(items);
  const ranked = rankClusters(clustered, SOURCE_REGISTRY)
    .slice(0, context.maxStories)
    .map((story) => {
      const analysis = analyzeCluster(story);
      return {
        ...story,
        summary: analysis.summary_facts[0]?.text ?? story.title_display,
        analysis,
        top_signal: story.country_spread.length >= 2 ? "cross-border spread" : "single-system coverage"
      };
    });

  const dataset = await publishDataset(context, ranked, sourceCounts);

  console.log(
    JSON.stringify(
      {
        runId: dataset.manifest.run_id,
        generatedAt: dataset.manifest.generated_at,
        stories: dataset.stories.length,
        warnings: dataset.manifest.warnings
      },
      null,
      2
    )
  );
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
