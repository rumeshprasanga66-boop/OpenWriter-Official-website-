import { fA as i18n, fZ as localeFromRequest, aU as Database, aZ as Identifier } from "./entry-server.mjs";
import { B as BenchmarkTable } from "./benchmark.sql-Lqhsq4nt.mjs";
import "node:buffer";
import "../../index.mjs";
import "node:process";
import "node:async_hooks";
import "cloudflare:workers";
import "node:util";
async function POST(event) {
  const dict = i18n(localeFromRequest(event.request));
  const body = await event.request.json();
  if (!body.model || !body.agent || !body.result) {
    return Response.json({
      error: dict["bench.submission.error.allFieldsRequired"]
    }, {
      status: 400
    });
  }
  await Database.use((tx) => tx.insert(BenchmarkTable).values({
    id: Identifier.create("benchmark"),
    model: body.model,
    agent: body.agent,
    result: body.result
  }));
  return Response.json({
    success: true
  }, {
    status: 200
  });
}
export {
  POST
};
