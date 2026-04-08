import { promises as fs } from "node:fs";
import path from "node:path";
import { analyzeCluster } from "./core/analyze";
import { clusterStories } from "./core/cluster";
import { collectNews } from "./core/collect";
import { createPipelineContext } from "./core/context";
import { publishDataset } from "./core/publish";
import { rankClusters } from "./core/rank";
import { SOURCE_REGISTRY } from "./sources/registry";

async function main() {
  const context = await createPipelineContext({
    triggeredBy: "codex-seed",
    triggerMode: "codex-manual",
    useMockData: true,
    runId: "sample-seed"
  });

  const { items, sourceCounts } = await collectNews(context);
  const ranked = rankClusters(clusterStories(items), SOURCE_REGISTRY).map((story) => {
    const analysis = analyzeCluster(story);
    return {
      ...story,
      summary: analysis.summary_facts[0]?.text ?? story.title_display,
      analysis,
      top_signal: story.country_spread.length >= 2 ? "cross-border spread" : "single-system coverage"
    };
  });

  await publishDataset(context, ranked, sourceCounts);
  await fs.writeFile(
    path.resolve("site/data/runs/bootstrap-empty.json"),
    JSON.stringify({ replaced_by: path.join("site/data/runs", "sample-seed.json") }, null, 2),
    "utf8"
  );
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
