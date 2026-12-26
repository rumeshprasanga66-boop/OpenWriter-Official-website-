import { c as createServerReference } from "./server-fns-runtime-B1yRqhZT.mjs";
import { aU as Database, f4 as desc } from "./entry-server.mjs";
import { B as BenchmarkTable } from "./benchmark.sql-Lqhsq4nt.mjs";
import "node:buffer";
import "../../index.mjs";
import "node:process";
import "node:async_hooks";
import "cloudflare:workers";
import "node:util";
const getBenchmarks_1 = createServerReference(async function() {
  const rows = await Database.use((tx) => tx.select().from(BenchmarkTable).orderBy(desc(BenchmarkTable.timeCreated)).limit(100));
  return rows.map((row) => {
    const parsed = JSON.parse(row.result);
    const taskScores = {};
    for (const t of parsed.tasks) {
      taskScores[t.task.id] = t.averageScore;
    }
    return {
      id: row.id,
      agent: row.agent,
      model: row.model,
      averageScore: parsed.averageScore,
      taskScores
    };
  });
}, "66ddf056b9c610ba13b04fc149dd2f0774f779b6ebf695423522943d6f5df0cf");
export {
  getBenchmarks_1
};
