import { A as AuthClient } from "./auth-CM5HiQLR.mjs";
import "./server-fns-runtime-B1yRqhZT.mjs";
import "./entry-server.mjs";
import "node:buffer";
import "../../index.mjs";
import "node:process";
import "node:async_hooks";
import "cloudflare:workers";
import "node:util";
import "./pkce.mjs";
import "./response-BxH_sred.mjs";
async function GET(input) {
  const url = new URL(input.request.url);
  const forwardedProto = input.request.headers.get("x-forwarded-proto");
  if (forwardedProto) url.protocol = `${forwardedProto}:`;
  if (!["localhost", "127.0.0.1"].includes(url.hostname)) url.protocol = "https:";
  const cont = url.searchParams.get("continue") ?? "";
  const callbackUrl = new URL(`./callback${cont}`, url);
  const result = await AuthClient.authorize(callbackUrl.toString(), "code");
  return Response.redirect(result.url, 302);
}
export {
  GET
};
