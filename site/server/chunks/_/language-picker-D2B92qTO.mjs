import { ho as useLanguage, hq as useNavigate, hp as useLocation, eV as createSignal, gR as ssr, fg as escape, eO as createComponent, aX as For, gB as route, h0 as strip, gU as ssrHydrationKey } from "./entry-server.mjs";
import { a as DropdownItem, D as Dropdown } from "./dropdown-siW1he_u.mjs";
var _tmpl$ = ["<div", ' data-component="language-picker">', "</div>"];
function LanguagePicker(props = {}) {
  const language = useLanguage();
  const navigate = useNavigate();
  const location = useLocation();
  const [open, setOpen] = createSignal(false);
  return ssr(_tmpl$, ssrHydrationKey(), escape(createComponent(Dropdown, {
    get trigger() {
      return language.label(language.locale());
    },
    get align() {
      return props.align ?? "left";
    },
    get open() {
      return open();
    },
    onOpenChange: setOpen,
    get children() {
      return createComponent(For, {
        get each() {
          return language.locales;
        },
        children: (locale) => createComponent(DropdownItem, {
          get selected() {
            return locale === language.locale();
          },
          onClick: () => {
            language.setLocale(locale);
            const href = `${route(locale, strip(location.pathname))}${location.search}${location.hash}`;
            if (href !== `${location.pathname}${location.search}${location.hash}`) navigate(href);
            setOpen(false);
          },
          get children() {
            return language.label(locale);
          }
        })
      });
    }
  })));
}
export {
  LanguagePicker as L
};
