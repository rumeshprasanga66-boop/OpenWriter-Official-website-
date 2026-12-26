import { u as useAuthSession } from "./auth-CM5HiQLR.mjs";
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
async function GET(_input) {
  const session = await useAuthSession();
  return Response.json(session.data);
}
export {
  GET
};
