import { h as handler, b as parseOpenAiVariant } from "./variant-Cu390H_z.mjs";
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
    format: "oa-compat",
    modelList: "lite",
    parseApiKey: (headers) => headers.get("authorization")?.split(" ")[1],
    parseModel: (url, body) => body.model,
    parseVariant: (url, body) => parseOpenAiVariant(body),
    parseIsStream: (url, body) => !!body.stream
  });
}
export {
  POST
};
