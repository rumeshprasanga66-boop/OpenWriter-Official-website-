import { gm as parseLocale, b1 as LOCALE_HEADER, fY as localeFromCookieHeader, h4 as tag } from "./entry-server.mjs";
import "node:buffer";
import "../../index.mjs";
import "node:process";
import "node:async_hooks";
import "cloudflare:workers";
import "node:util";
async function handler(evt) {
  const req = evt.request.clone();
  const url = new URL(req.url);
  const targetUrl = `https://enterprise.openwriter.ai/${url.pathname}${url.search}`;
  const headers = new Headers(req.headers);
  const locale = parseLocale(req.headers.get(LOCALE_HEADER)) ?? localeFromCookieHeader(req.headers.get("cookie"));
  if (locale) headers.set("accept-language", tag(locale));
  const response = await fetch(targetUrl, {
    method: req.method,
    headers,
    body: req.body
  });
  return response;
}
const OPTIONS = handler;
export {
  OPTIONS
};
