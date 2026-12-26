import { A as AuthClient, u as useAuthSession } from "./auth-CM5HiQLR.mjs";
import { fZ as localeFromRequest, fA as i18n, gB as route } from "./entry-server.mjs";
import { r as redirect } from "./response-BxH_sred.mjs";
import "./server-fns-runtime-B1yRqhZT.mjs";
import "node:process";
import "./pkce.mjs";
import "node:buffer";
import "../../index.mjs";
import "node:async_hooks";
import "cloudflare:workers";
import "node:util";
async function GET(input) {
  const url = new URL(input.request.url);
  if (!["localhost", "127.0.0.1"].includes(url.hostname)) url.protocol = "https:";
  const locale = localeFromRequest(input.request);
  const dict = i18n(locale);
  try {
    const code = url.searchParams.get("code");
    if (!code) throw new Error(dict["auth.callback.error.codeMissing"]);
    const result = await AuthClient.exchange(code, `${url.origin}${url.pathname}`);
    if (result.err) throw new Error(result.err.message);
    const decoded = AuthClient.decode(result.tokens.access, {});
    if (decoded.err) throw new Error(decoded.err.message);
    const session = await useAuthSession();
    const id = decoded.subject.properties.accountID;
    await session.update((value) => {
      return {
        ...value,
        account: {
          ...value.account,
          [id]: {
            id,
            email: decoded.subject.properties.email
          }
        },
        current: id
      };
    });
    const next = url.pathname === "/auth/callback" ? "/auth" : url.pathname.replace("/auth/callback", "");
    return redirect(route(locale, next));
  } catch (e) {
    return new Response(JSON.stringify({
      error: e.message,
      cause: Object.fromEntries(url.searchParams.entries())
    }), {
      status: 500
    });
  }
}
export {
  GET
};
