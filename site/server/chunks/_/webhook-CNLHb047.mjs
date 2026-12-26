import { bb as Resource, f5 as discriminatedUnion, fX as literal, gd as object, gY as string, eE as boolean, hf as union, gc as number } from "./entry-server.mjs";
import { s as safeEqual } from "./crypto-Cxbn_fpY.mjs";
import "node:buffer";
import "../../index.mjs";
import "node:process";
import "node:async_hooks";
import "cloudflare:workers";
import "node:util";
import "node:crypto";
const DISCORD_ALERT_ROLE_ID = "1520924666359713863";
const basePayload = object({
  name: string().optional(),
  status: string().optional(),
  isTest: boolean().optional(),
  url: string()
});
const groups = object({
  result: union([number(), string()]).nullish(),
  group: object({
    key: string(),
    value: string()
  }).array()
}).array();
const honeycombWebhookPayload = discriminatedUnion("type", [basePayload.extend({
  type: literal("model_http_errors"),
  groups
}), basePayload.extend({
  type: literal("model_low_tps"),
  groups
}), basePayload.extend({
  type: literal("provider_http_errors"),
  groups
}), basePayload.extend({
  type: literal("custom")
})]);
const postDiscordMessage = async (payload) => {
  const names = payload.type === "custom" ? [] : payload.groups.flatMap((item) => item.group.map((g) => {
    const result = item.result == null ? void 0 : Number(item.result);
    return `- ${g.value}${result !== void 0 && Number.isFinite(result) ? payload.type === "model_low_tps" ? ` (${Math.round(result)} TPS)` : ` (${Math.round(result * 100)}% errors)` : ""}`;
  }));
  const content = [`[**${payload.isTest ? "[TEST] " : ""}${payload.name ?? "Honeycomb alert"}**](${payload.url})`, ...names, "", `<@&${DISCORD_ALERT_ROLE_ID}>`].filter((line) => line !== void 0).join("\n");
  return fetch(Resource.DISCORD_INCIDENT_WEBHOOK_URL.value, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      content,
      allowed_mentions: {
        roles: [DISCORD_ALERT_ROLE_ID]
      },
      flags: 4
    })
  });
};
async function POST(input) {
  const token = input.request.headers.get("X-Honeycomb-Webhook-Token");
  if (!safeEqual(token ?? "", Resource.HoneycombWebhookSecret.value)) {
    console.debug("Invalid Honeycomb webhook token");
    return Response.json({
      message: "invalid token"
    }, {
      status: 401
    });
  }
  const body = await input.request.json();
  console.log(body, JSON.stringify(body, null, 2));
  const parsed = honeycombWebhookPayload.safeParse(body);
  if (!parsed.success) {
    console.error(parsed.error);
    return Response.json({
      message: "invalid payload"
    }, {
      status: 400
    });
  }
  if (parsed.data.status !== "TRIGGERED") {
    console.debug("Skipping resolved alert Honeycomb webhook");
    return Response.json({
      message: "ignored"
    }, {
      status: 200
    });
  }
  const response = await postDiscordMessage(parsed.data);
  if (!response.ok) {
    return Response.json({
      message: "discord webhook failed"
    }, {
      status: 502
    });
  }
  return Response.json({
    message: "sent"
  }, {
    status: 200
  });
}
export {
  POST
};
