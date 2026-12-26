import { bb as Resource, ba as Referral } from "./entry-server.mjs";
import { s as safeEqual } from "./crypto-Cxbn_fpY.mjs";
import { z } from "./external.mjs";
import "node:buffer";
import "../../index.mjs";
import "node:process";
import "node:async_hooks";
import "cloudflare:workers";
import "node:util";
import "node:crypto";
const Body = z.object({
  inviterWorkspaceID: z.string().startsWith("wrk_"),
  inviteeWorkspaceID: z.string().startsWith("wrk_")
});
async function POST(event) {
  if (!safeEqual(event.request.headers.get("authorization") ?? "", `Bearer ${Resource.SUPPORT_API_KEY.value}`)) {
    return Response.json({
      error: "Unauthorized"
    }, {
      status: 401
    });
  }
  const body = Body.safeParse(await event.request.json().catch(() => void 0));
  if (!body.success) {
    return Response.json({
      error: "Invalid request",
      issues: body.error.issues
    }, {
      status: 400
    });
  }
  return Referral.create(body.data).then((result) => Response.json({
    success: true,
    message: "Referral created",
    result
  })).catch((error) => Response.json({
    error: error instanceof Error ? error.message : String(error)
  }, {
    status: 400
  }));
}
export {
  POST
};
