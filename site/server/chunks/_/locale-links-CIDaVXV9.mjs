import { ho as useLanguage, eO as createComponent, gB as route, b2 as Link, b0 as LOCALES, h4 as tag, aX as For, fq as getRequestEvent } from "./entry-server.mjs";
import { c as config } from "./config-CLn4Lrfx.mjs";
function skip(path) {
  const evt = getRequestEvent();
  if (!evt) return false;
  const key = "__locale_links_seen";
  const locals = evt.locals;
  const seen = locals[key] instanceof Set ? locals[key] : /* @__PURE__ */ new Set();
  locals[key] = seen;
  if (seen.has(path)) return true;
  seen.add(path);
  return false;
}
function LocaleLinks(props) {
  const language = useLanguage();
  if (skip(props.path)) return null;
  return [createComponent(Link, {
    rel: "canonical",
    get href() {
      return `${config.baseUrl}${route(language.locale(), props.path)}`;
    }
  }), createComponent(For, {
    each: LOCALES,
    children: (locale) => createComponent(Link, {
      rel: "alternate",
      get hreflang() {
        return tag(locale);
      },
      get href() {
        return `${config.baseUrl}${route(locale, props.path)}`;
      }
    })
  }), createComponent(Link, {
    rel: "alternate",
    hreflang: "x-default",
    get href() {
      return `${config.baseUrl}${props.path}`;
    }
  })];
}
export {
  LocaleLinks as L
};
