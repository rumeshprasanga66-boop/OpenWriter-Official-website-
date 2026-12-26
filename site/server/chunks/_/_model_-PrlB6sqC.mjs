import { h as handler, a as parseGoogleVariant } from "./variant-Cu390H_z.mjs";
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
    format: "google",
    modelList: "full",
    parseApiKey: (headers) => headers.get("x-goog-api-key") ?? void 0,
    parseModel: (url, _body) => url.split("/").pop()?.split(":")?.[0] ?? "",
    parseVariant: (url, body) => parseGoogleVariant(body),
    parseIsStream: (url, _body) => (
      // ie. url: https://openwriter.ai/zen/v1/models/gemini-3-pro:streamGenerateContent?alt=sse'
      url.split("/").pop()?.split(":")?.[1]?.startsWith("streamGenerateContent") ?? false
    )
  });
}
export {
  POST
};
