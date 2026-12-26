import { c as createServerReference } from "./server-fns-runtime-B1yRqhZT.mjs";
import { w as withActor } from "./auth.withActor-DqiL5wyX.mjs";
import { aT as CouponType, aN as Actor, bj as User, aP as Billing } from "./entry-server.mjs";
import { q as queryBillingInfo } from "./common-Nu0zwS-I.mjs";
import { f as formError } from "./form-error-DkPInooP.mjs";
import { j as json } from "./response-BxH_sred.mjs";
import "./auth-CM5HiQLR.mjs";
import "node:process";
import "./pkce.mjs";
import "node:buffer";
import "../../index.mjs";
import "node:async_hooks";
import "cloudflare:workers";
import "node:util";
const redeem_action = createServerReference(async (form) => {
  const workspaceID = form.get("workspaceID");
  if (!workspaceID) return {
    error: formError.workspaceRequired
  };
  const code = form.get("code")?.trim().toUpperCase();
  if (!code) return {
    error: "Coupon code is required."
  };
  if (!CouponType.includes(code)) return {
    error: "Invalid coupon code."
  };
  return json(await withActor(async () => {
    const actor = Actor.assert("user");
    const email = await User.getAuthEmail(actor.properties.userID);
    if (!email) return {
      error: "No email on account."
    };
    return Billing.redeemCoupon(email, code).then(() => ({
      error: void 0,
      data: true
    })).catch((e) => ({
      error: e.message
    }));
  }, workspaceID), {
    revalidate: queryBillingInfo.key
  });
}, "c44650bb99a739c42a1802a25ccdf543b42d633c1e9f0cb92342798d41aee175");
export {
  redeem_action
};
