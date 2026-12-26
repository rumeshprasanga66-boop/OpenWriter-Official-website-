import { c as createServerReference } from "./server-fns-runtime-B1yRqhZT.mjs";
import { gv as query, eT as createReferralFromCookie, ba as Referral } from "./entry-server.mjs";
import { w as withActor } from "./auth.withActor-DqiL5wyX.mjs";
import { q as queryLiteSubscription } from "./go-referral-CQAc7OOu.mjs";
import { j as json } from "./response-BxH_sred.mjs";
import "node:buffer";
import "../../index.mjs";
import "node:process";
import "node:async_hooks";
import "cloudflare:workers";
import "node:util";
import "./auth-CM5HiQLR.mjs";
import "./pkce.mjs";
import "./modal-BwNBoo2q.mjs";
import "./index-CW0XzkQI.mjs";
import "./U42ECMND-CpGP6a5I.mjs";
import "./workspace-ugMCZSWg.mjs";
import "./common-Nu0zwS-I.mjs";
import "./form-error-DkPInooP.mjs";
import "./format-reset-time-Cmk9MQ1k.mjs";
import "./request-country-JomdNP5v.mjs";
import "./icon-jPXYW3P4.mjs";
import "./createAsync-NuC5SOD6.mjs";
const queryGoReferral_query = createServerReference(async (workspaceID) => {
  return withActor(async () => {
    await createReferralFromCookie();
    return Referral.summary();
  }, workspaceID);
}, "2a0b2fef5fd2ec9eff0cb5d4955e4ada4eece21fac85591ed4c09630168d4844");
const queryGoReferral = query(queryGoReferral_query, "go.referral.get");
const queryGoReferralUsagePreview_query = createServerReference(async (workspaceID, referralID) => {
  if (!referralID) return null;
  return withActor(() => Referral.usagePreview({
    referralID
  }), workspaceID);
}, "46625df0aecf05f270f7ae4612cde374d11350c8abaf8649027572228b8af150");
const queryGoReferralUsagePreview = query(queryGoReferralUsagePreview_query, "go.referral.usagePreview");
const applyGoReferralReward_action = createServerReference(async (workspaceID, referralID) => {
  return json(await withActor(() => Referral.applyReward({
    referralID
  }), workspaceID), {
    revalidate: [queryGoReferral.key, queryGoReferralUsagePreview.key, queryLiteSubscription.key]
  });
}, "f386778c1b78eade3e6acff87c9284e02fcd86826463c080526143c4fe8fff23");
export {
  applyGoReferralReward_action,
  queryGoReferralUsagePreview_query,
  queryGoReferral_query
};
