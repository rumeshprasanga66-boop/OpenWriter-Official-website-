import { fZ as localeFromRequest, bb as Resource, f6 as docs, h4 as tag, eN as cookie } from "./entry-server.mjs";
import "node:buffer";
import "../../index.mjs";
import "node:process";
import "node:async_hooks";
import "cloudflare:workers";
import "node:util";
async function handler(evt) {
  const req = evt.request.clone();
  const url = new URL(req.url);
  const locale = localeFromRequest(req);
  const host = Resource.App.stage === "production" ? "docs.openwriter.ai" : "docs.dev.openwriter.ai";
  const targetUrl = `https://${host}${docs(locale, `/docs${url.pathname}`)}${url.search}`;
  const headers = new Headers(req.headers);
  headers.set("accept-language", tag(locale));
  const response = await fetch(targetUrl, {
    method: req.method,
    headers,
    body: req.body
  });
  const next = new Response(response.body, response);
  next.headers.append("set-cookie", cookie(locale));
  return next;
}
const OPTIONS = handler;
export {
  OPTIONS
};
