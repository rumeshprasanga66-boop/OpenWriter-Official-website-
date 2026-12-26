import { c as createServerReference } from "./server-fns-runtime-B1yRqhZT.mjs";
import { aU as Database, ff as eq } from "./entry-server.mjs";
import { B as BenchmarkTable } from "./benchmark.sql-Lqhsq4nt.mjs";
import "node:buffer";
import "../../index.mjs";
import "node:process";
import "node:async_hooks";
import "cloudflare:workers";
import "node:util";
const getTaskDetail_1 = createServerReference(async function(benchmarkId, taskId) {
  const rows = await Database.use((tx) => tx.select().from(BenchmarkTable).where(eq(BenchmarkTable.id, benchmarkId)).limit(1));
  if (!rows[0]) return null;
  const parsed = JSON.parse(rows[0].result);
  const task = parsed.tasks.find((t) => t.task.id === taskId);
  return task ?? null;
}, "71dcab102cd01eae0bad0e34c9e790e2221a63cfbf26fe8a0943e7b64307bb1a");
export {
  getTaskDetail_1
};
