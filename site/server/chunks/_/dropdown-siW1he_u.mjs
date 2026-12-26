import { gR as ssr, fg as escape, gS as ssrAttribute, gU as ssrHydrationKey, eW as createStore, eO as createComponent, bc as Show } from "./entry-server.mjs";
import { f as IconChevron } from "./icon-jPXYW3P4.mjs";
var _tmpl$ = ["<div", ' data-slot="dropdown"', ">", "</div>"], _tmpl$2 = ["<div", ' data-component="dropdown"', '><button data-slot="trigger" type="button"><!--$-->', "<!--/--><!--$-->", "<!--/--></button><!--$-->", "<!--/--></div>"], _tmpl$3 = ["<span", ">", "</span>"], _tmpl$4 = ["<button", ' data-slot="item"', ">", "</button>"];
function Dropdown(props) {
  const [store] = createStore({
    isOpen: props.open ?? false
  });
  return ssr(_tmpl$2, ssrHydrationKey(), ssrAttribute("class", escape(props.class, true), false), typeof props.trigger === "string" ? ssr(_tmpl$3, ssrHydrationKey(), escape(props.trigger)) : escape(props.trigger), escape(createComponent(IconChevron, {
    "data-slot": "chevron"
  })), escape(createComponent(Show, {
    get when() {
      return store.isOpen;
    },
    get children() {
      return ssr(_tmpl$, ssrHydrationKey(), ssrAttribute("data-align", escape(props.align ?? "left", true), false), escape(props.children));
    }
  })));
}
function DropdownItem(props) {
  return ssr(_tmpl$4, ssrHydrationKey(), ssrAttribute("data-selected", escape(props.selected ?? false, true), false) + ssrAttribute("type", escape(props.type ?? "button", true), false), escape(props.children));
}
export {
  Dropdown as D,
  DropdownItem as a
};
