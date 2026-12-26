import { c as createServerReference } from "./server-fns-runtime-B1yRqhZT.mjs";
import { bb as Resource } from "./entry-server.mjs";
import "node:buffer";
import "../../index.mjs";
import "node:process";
import "node:async_hooks";
import "cloudflare:workers";
import "node:util";
const getPaused_query = createServerReference(async () => {
  return Resource.App.stage === "production";
}, "d921a1afe29ef0539957cd5bd776921c92f072b6f5148f1d89f948836c693aa5");
export {
  getPaused_query
};
