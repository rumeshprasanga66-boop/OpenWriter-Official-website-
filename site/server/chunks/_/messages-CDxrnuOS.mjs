import { h as handler, p as parseAnthropicVariant } from "./variant-Cu390H_z.mjs";
import "./entry-server.mjs";
import "node:buffer";
import "../../index.mjs";
import "node:process";
import "node:async_hooks";
import "cloudflare:workers";
import "node:util";
import "./model-C7w6Gsju.mjs";
import "./provider.sql-mH1aqrDS.mjs";
import "./workspace-ugMCZSWg.mjs";
import "./request-country-JomdNP5v.mjs";
function POST(input) {
  return handler(input, {
    format: "anthropic",
    modelList: "lite",
    parseApiKey: (headers) => headers.get("x-api-key") ?? void 0,
    parseModel: (url, body) => body.model,
    parseVariant: (url, body) => parseAnthropicVariant(body),
    parseIsStream: (url, body) => !!body.stream
  });
}
export {
  POST
};
