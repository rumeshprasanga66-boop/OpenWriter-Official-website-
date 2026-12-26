import { t as delegateEvents, a6 as useI18n, r as createStore, l as createEffect, v as getNextElement, w as getNextMarker, z as insert, i as createComponent, T as setAttribute, a4 as use, S as Show, C as memo, n as createRenderEffect, U as setProperty, Q as runHydrationEvents, F as For, q as createSignal, h as className, a2 as template } from "./i18n-DybgTfgx.js";
import { a as createServerReference, c as createAsync } from "./server-runtime-Mfs0mq9h.js";
import { e as IconCheck, i as IconCopy } from "./icon-DaAPixBy.js";
import { l as localizeError } from "./form-error-thufwPMD.js";
import { a as action, c as useSubmission } from "./action-CqPuzXS5.js";
import { q as query, p as useParams } from "./query-BzeN8g1a.js";
const root = "_root_gwojo_1";
const styles = {
  root
};
var _tmpl$$1 = /* @__PURE__ */ template(`<form method=post data-slot=create-form><div data-slot=input-container><input data-component=input name=name type=text><!$><!/></div><input type=hidden name=workspaceID><div data-slot=form-actions><button type=reset data-color=ghost></button><button type=submit data-color=primary>`), _tmpl$2 = /* @__PURE__ */ template(`<table data-slot=api-keys-table-element><thead><tr><th></th><th></th><th></th><th></th></tr></thead><tbody>`), _tmpl$3 = /* @__PURE__ */ template(`<section><div data-slot=section-title><h2></h2><div data-slot=title-row><p></p><button data-color=primary></button></div></div><!$><!/><div data-slot=api-keys-table>`), _tmpl$4 = /* @__PURE__ */ template(`<div data-slot=form-error>`), _tmpl$5 = /* @__PURE__ */ template(`<div data-component=empty-state><p>`), _tmpl$6 = /* @__PURE__ */ template(`<button data-color=ghost><span></span><!$><!/>`), _tmpl$7 = /* @__PURE__ */ template(`<tr><td data-slot=key-name></td><td data-slot=key-value></td><td data-slot=key-user-email></td><td data-slot=key-actions><form method=post><input type=hidden name=id><input type=hidden name=workspaceID><button data-color=ghost>`), _tmpl$8 = /* @__PURE__ */ template(`<span>`);
const removeKey_action = createServerReference("48baebd35f970b8dc3a658e6f9cc953efd731a7f8a6376012c9bc1802cec787d");
const removeKey = action(removeKey_action, "key.remove");
const createKey_action = createServerReference("444825072757feb3b2ec98a3260e2c32488cb05899076c0afb36b9eb5142bc62");
const createKey = action(createKey_action, "key.create");
const listKeys_query = createServerReference("c22cd964237ba79f2f9b95faa2a14b804f870d1bab49279463379cc6a0fd0c85");
const listKeys = query(listKeys_query, "key.list");
function KeySection() {
  const params = useParams();
  const i18n = useI18n();
  const keys = createAsync(() => listKeys(params.id));
  const submission = useSubmission(createKey);
  const [store, setStore] = createStore({
    show: false
  });
  let input;
  createEffect(() => {
    if (!submission.pending && submission.result && !submission.result.error) {
      setStore("show", false);
    }
  });
  function show() {
    while (true) {
      submission.clear();
      if (!submission.result) break;
    }
    setStore("show", true);
    setTimeout(() => input?.focus(), 0);
  }
  function hide() {
    setStore("show", false);
  }
  return (() => {
    var _el$ = getNextElement(_tmpl$3), _el$2 = _el$.firstChild, _el$3 = _el$2.firstChild, _el$4 = _el$3.nextSibling, _el$5 = _el$4.firstChild, _el$6 = _el$5.nextSibling, _el$22 = _el$2.nextSibling, [_el$23, _co$2] = getNextMarker(_el$22.nextSibling), _el$14 = _el$23.nextSibling;
    insert(_el$3, () => i18n.t("workspace.keys.title"));
    insert(_el$5, () => i18n.t("workspace.keys.subtitle"));
    _el$6.$$click = () => show();
    insert(_el$6, () => i18n.t("workspace.keys.create"));
    insert(_el$, createComponent(Show, {
      get when() {
        return store.show;
      },
      get children() {
        var _el$7 = getNextElement(_tmpl$$1), _el$8 = _el$7.firstChild, _el$9 = _el$8.firstChild, _el$0 = _el$9.nextSibling, [_el$1, _co$] = getNextMarker(_el$0.nextSibling), _el$10 = _el$8.nextSibling, _el$11 = _el$10.nextSibling, _el$12 = _el$11.firstChild, _el$13 = _el$12.nextSibling;
        setAttribute(_el$7, "action", createKey);
        use((r) => input = r, _el$9);
        insert(_el$8, createComponent(Show, {
          get when() {
            return memo(() => !!submission.result)() && submission.result.error;
          },
          children: (err) => (() => {
            var _el$24 = getNextElement(_tmpl$4);
            insert(_el$24, () => localizeError(i18n.t, err()));
            return _el$24;
          })()
        }), _el$1, _co$);
        _el$12.$$click = () => hide();
        insert(_el$12, () => i18n.t("common.cancel"));
        insert(_el$13, (() => {
          var _c$ = memo(() => !!submission.pending);
          return () => _c$() ? i18n.t("common.creating") : i18n.t("common.create");
        })());
        createRenderEffect((_p$) => {
          var _v$ = i18n.t("workspace.keys.placeholder"), _v$2 = submission.pending;
          _v$ !== _p$.e && setAttribute(_el$9, "placeholder", _p$.e = _v$);
          _v$2 !== _p$.t && setProperty(_el$13, "disabled", _p$.t = _v$2);
          return _p$;
        }, {
          e: void 0,
          t: void 0
        });
        createRenderEffect(() => setProperty(_el$10, "value", params.id));
        runHydrationEvents();
        return _el$7;
      }
    }), _el$23, _co$2);
    insert(_el$14, createComponent(Show, {
      get when() {
        return keys()?.length;
      },
      get fallback() {
        return (() => {
          var _el$25 = getNextElement(_tmpl$5), _el$26 = _el$25.firstChild;
          insert(_el$26, () => i18n.t("workspace.keys.empty"));
          return _el$25;
        })();
      },
      get children() {
        var _el$15 = getNextElement(_tmpl$2), _el$16 = _el$15.firstChild, _el$17 = _el$16.firstChild, _el$18 = _el$17.firstChild, _el$19 = _el$18.nextSibling, _el$20 = _el$19.nextSibling, _el$21 = _el$16.nextSibling;
        insert(_el$18, () => i18n.t("workspace.keys.table.name"));
        insert(_el$19, () => i18n.t("workspace.keys.table.key"));
        insert(_el$20, () => i18n.t("workspace.keys.table.createdBy"));
        insert(_el$21, createComponent(For, {
          get each() {
            return keys();
          },
          children: (key) => {
            const [copied, setCopied] = createSignal(false);
            return (() => {
              var _el$27 = getNextElement(_tmpl$7), _el$28 = _el$27.firstChild, _el$29 = _el$28.nextSibling, _el$34 = _el$29.nextSibling, _el$35 = _el$34.nextSibling, _el$36 = _el$35.firstChild, _el$37 = _el$36.firstChild, _el$38 = _el$37.nextSibling, _el$39 = _el$38.nextSibling;
              insert(_el$28, () => key.name);
              insert(_el$29, createComponent(Show, {
                get when() {
                  return key.key;
                },
                get fallback() {
                  return (() => {
                    var _el$40 = getNextElement(_tmpl$8);
                    insert(_el$40, () => key.keyDisplay);
                    return _el$40;
                  })();
                },
                get children() {
                  var _el$30 = getNextElement(_tmpl$6), _el$31 = _el$30.firstChild, _el$32 = _el$31.nextSibling, [_el$33, _co$3] = getNextMarker(_el$32.nextSibling);
                  _el$30.$$click = async () => {
                    await navigator.clipboard.writeText(key.key);
                    setCopied(true);
                    setTimeout(() => setCopied(false), 1e3);
                  };
                  insert(_el$31, () => key.keyDisplay);
                  insert(_el$30, createComponent(Show, {
                    get when() {
                      return copied();
                    },
                    get fallback() {
                      return createComponent(IconCopy, {
                        style: {
                          width: "14px",
                          height: "14px"
                        }
                      });
                    },
                    get children() {
                      return createComponent(IconCheck, {
                        style: {
                          width: "14px",
                          height: "14px"
                        }
                      });
                    }
                  }), _el$33, _co$3);
                  createRenderEffect((_p$) => {
                    var _v$3 = copied(), _v$4 = i18n.t("workspace.keys.copyApiKey");
                    _v$3 !== _p$.e && setProperty(_el$30, "disabled", _p$.e = _v$3);
                    _v$4 !== _p$.t && setAttribute(_el$30, "title", _p$.t = _v$4);
                    return _p$;
                  }, {
                    e: void 0,
                    t: void 0
                  });
                  runHydrationEvents();
                  return _el$30;
                }
              }));
              insert(_el$34, () => key.email);
              setAttribute(_el$36, "action", removeKey);
              insert(_el$39, () => i18n.t("workspace.keys.delete"));
              createRenderEffect(() => setProperty(_el$37, "value", key.id));
              createRenderEffect(() => setProperty(_el$38, "value", params.id));
              return _el$27;
            })();
          }
        }));
        return _el$15;
      }
    }));
    createRenderEffect(() => className(_el$, styles.root));
    runHydrationEvents();
    return _el$;
  })();
}
delegateEvents(["click"]);
var _tmpl$ = /* @__PURE__ */ template(`<div data-page=workspace-[id]><div data-slot=sections>`);
function index() {
  return (() => {
    var _el$ = getNextElement(_tmpl$), _el$2 = _el$.firstChild;
    insert(_el$2, createComponent(KeySection, {}));
    return _el$;
  })();
}
export {
  index as default
};
