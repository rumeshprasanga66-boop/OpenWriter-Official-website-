import { a as ModelTable, Z as ZenData } from "./model-C7w6Gsju.mjs";
import { aU as Database, a$ as KeyTable, bl as WorkspaceTable, ff as eq, ex as and, fL as isNull } from "./entry-server.mjs";
import { b as buildModelsResponse } from "./modelsHandler-1mPGzHnj.mjs";
import "node:buffer";
import "../../index.mjs";
import "node:process";
import "node:async_hooks";
import "cloudflare:workers";
import "node:util";
async function GET(input) {
  const disabledModels = await (() => {
    const apiKey = input.request.headers.get("authorization")?.split(" ")[1];
    if (!apiKey) return [];
    return Database.use((tx) => tx.select({
      model: ModelTable.model
    }).from(KeyTable).innerJoin(WorkspaceTable, eq(WorkspaceTable.id, KeyTable.workspaceID)).innerJoin(ModelTable, and(eq(ModelTable.workspaceID, KeyTable.workspaceID), isNull(ModelTable.timeDeleted))).where(and(eq(KeyTable.key, apiKey), isNull(KeyTable.timeDeleted))).then((rows) => rows.map((row) => row.model)));
  })();
  const models = Object.keys(ZenData.list("full").models).filter((id) => !id.endsWith(":global")).filter((id) => !disabledModels.includes(id));
  return buildModelsResponse(models);
}
export {
  GET
};
