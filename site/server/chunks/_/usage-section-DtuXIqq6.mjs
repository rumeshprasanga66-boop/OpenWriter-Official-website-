import { c as createServerReference } from "./server-fns-runtime-B1yRqhZT.mjs";
import { aP as Billing } from "./entry-server.mjs";
import { w as withActor } from "./auth.withActor-DqiL5wyX.mjs";
import "node:buffer";
import "../../index.mjs";
import "node:process";
import "node:async_hooks";
import "cloudflare:workers";
import "node:util";
import "./auth-CM5HiQLR.mjs";
import "./pkce.mjs";
import "./response-BxH_sred.mjs";
const PAGE_SIZE = 50;
const getUsageInfo_1 = createServerReference(async function(workspaceID, page) {
  return withActor(async () => {
    return await Billing.usages(page, PAGE_SIZE);
  }, workspaceID);
}, "bfd684bfc2e4eed05cd0b518f5e4eafd3f3376e3938abb9e536e7c03df831e5c");
export {
  getUsageInfo_1
};
