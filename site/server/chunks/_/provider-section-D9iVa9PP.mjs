import { c as createServerReference } from "./server-fns-runtime-B1yRqhZT.mjs";
import { P as Provider } from "./provider-J98pW6mG.mjs";
import { w as withActor } from "./auth.withActor-DqiL5wyX.mjs";
import { f as formError } from "./form-error-DkPInooP.mjs";
import { j as json } from "./response-BxH_sred.mjs";
import { gv as query } from "./entry-server.mjs";
import "./provider.sql-mH1aqrDS.mjs";
import "./auth-CM5HiQLR.mjs";
import "node:process";
import "./pkce.mjs";
import "node:buffer";
import "../../index.mjs";
import "node:async_hooks";
import "cloudflare:workers";
import "node:util";
const removeProvider_action = createServerReference(async (form) => {
  const provider = form.get("provider");
  if (!provider) return {
    error: formError.providerRequired
  };
  const workspaceID = form.get("workspaceID");
  if (!workspaceID) return {
    error: formError.workspaceRequired
  };
  return json(await withActor(() => Provider.remove({
    provider
  }), workspaceID), {
    revalidate: listProviders.key
  });
}, "bf9f4d78a74a59a5ec2b5b40667253e210aba56ebd99fbb4dab9267f91f21c81");
const saveProvider_action = createServerReference(async (form) => {
  const provider = form.get("provider");
  const credentials = form.get("credentials");
  if (!provider) return {
    error: formError.providerRequired
  };
  if (!credentials) return {
    error: formError.apiKeyRequired
  };
  const workspaceID = form.get("workspaceID");
  if (!workspaceID) return {
    error: formError.workspaceRequired
  };
  return json(await withActor(() => Provider.create({
    provider,
    credentials
  }).then(() => ({
    error: void 0
  })).catch((e) => ({
    error: e.message
  })), workspaceID), {
    revalidate: listProviders.key
  });
}, "07008d6d931bdeeaa286ea83f285bafcc76b68d73e96f28756edf48bff922e18");
const listProviders_query = createServerReference(async (workspaceID) => {
  return withActor(() => Provider.list(), workspaceID);
}, "d86de0192772606f23719f2768fb0c923e4cd787265b2d62a8f67bafa20b2613");
const listProviders = query(listProviders_query, "provider.list");
export {
  listProviders_query,
  removeProvider_action,
  saveProvider_action
};
