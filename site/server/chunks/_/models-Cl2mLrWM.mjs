import { Z as ZenData } from "./model-C7w6Gsju.mjs";
import { b as buildModelsResponse } from "./modelsHandler-1mPGzHnj.mjs";
import "./entry-server.mjs";
import "node:buffer";
import "../../index.mjs";
import "node:process";
import "node:async_hooks";
import "cloudflare:workers";
import "node:util";
async function GET(_input) {
  const models = Object.keys(ZenData.list("lite").models);
  return buildModelsResponse(models);
}
export {
  GET
};
