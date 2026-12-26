import { t as delegateEvents, a6 as useI18n, q as createSignal, m as createMemo, i as createComponent, v as getNextElement, w as getNextMarker, z as insert, S as Show, C as memo, n as createRenderEffect, U as setProperty, T as setAttribute, Q as runHydrationEvents, h as className, a2 as template, a7 as useLanguage, F as For, r as createStore, l as createEffect, a4 as use } from "./i18n-DybgTfgx.js";
import { a as createServerReference, c as createAsync } from "./server-runtime-Mfs0mq9h.js";
import { e as IconCheck, i as IconCopy, s as IconStealth, c as IconArcee, q as IconNvidia, y as IconXiaomi, o as IconMiniMax, x as IconXai, I as IconAlibaba, z as IconZai, p as IconMoonshotAI, k as IconDeepSeek, l as IconGemini, b as IconAnthropic, r as IconOpenAI, A as IconZen } from "./icon-DaAPixBy.js";
import { q as query, p as useParams } from "./query-BzeN8g1a.js";
import { d as querySessionInfo, c as createCheckoutUrl, q as queryBillingInfo, f as formatBalance } from "./common-DFiIm3RU.js";
import { a as action, c as useSubmission, u as useAction } from "./action-CqPuzXS5.js";
import { l as localizeError } from "./form-error-thufwPMD.js";
const root$1 = "_root_875c5_1";
const styles$2 = {
  root: root$1
};
var _tmpl$$3 = /* @__PURE__ */ template(`<div data-slot=key-display><div data-slot=key-container><code data-slot=key-value></code><button data-color=primary>`), _tmpl$2$3 = /* @__PURE__ */ template(`<div><div data-component=feature-grid><div data-slot=feature><h3></h3><p></p></div><div data-slot=feature><h3></h3><p></p></div><div data-slot=feature><h3></h3><p></p></div></div><div data-component=api-key-highlight></div><div data-component=next-steps><ol><li></li><li><!$><!/> <code>opencode auth login</code> <!$><!/></li><li></li><li><!$><!/> <code>/models</code> <!$><!/>`);
const getUsageInfo_query = createServerReference("6262ba54bff26cd7ec162f93db420e0d19df9cd94b2233dfe3b6b24c3f990388");
const getUsageInfo = query(getUsageInfo_query, "usage.list");
const listKeys_query = createServerReference("def2ab20a296ef06465b1c3cf86da4ea983c0696e7a5708b9468aaed85083d6b");
const listKeys = query(listKeys_query, "key.list");
function NewUserSection() {
  const params = useParams();
  const i18n = useI18n();
  const [copiedKey, setCopiedKey] = createSignal(false);
  const keys = createAsync(() => listKeys(params.id));
  const usage = createAsync(() => getUsageInfo(params.id));
  const isNew = createMemo(() => {
    const keysList = keys();
    const usageList = usage();
    return keysList?.length === 1 && (!usageList || usageList.length === 0);
  });
  const defaultKey = createMemo(() => {
    const key = keys()?.at(-1)?.key;
    if (!key) return void 0;
    return {
      actual: key,
      masked: key.slice(0, 8) + "*".repeat(key.length - 12) + key.slice(-4)
    };
  });
  return createComponent(Show, {
    get when() {
      return isNew();
    },
    get children() {
      var _el$ = getNextElement(_tmpl$2$3), _el$2 = _el$.firstChild, _el$3 = _el$2.firstChild, _el$4 = _el$3.firstChild, _el$5 = _el$4.nextSibling, _el$6 = _el$3.nextSibling, _el$7 = _el$6.firstChild, _el$8 = _el$7.nextSibling, _el$9 = _el$6.nextSibling, _el$0 = _el$9.firstChild, _el$1 = _el$0.nextSibling, _el$10 = _el$2.nextSibling, _el$15 = _el$10.nextSibling, _el$16 = _el$15.firstChild, _el$17 = _el$16.firstChild, _el$18 = _el$17.nextSibling, _el$22 = _el$18.firstChild, [_el$23, _co$] = getNextMarker(_el$22.nextSibling), _el$19 = _el$23.nextSibling, _el$20 = _el$19.nextSibling, _el$21 = _el$20.nextSibling, _el$24 = _el$21.nextSibling, [_el$25, _co$2] = getNextMarker(_el$24.nextSibling), _el$26 = _el$18.nextSibling, _el$27 = _el$26.nextSibling, _el$31 = _el$27.firstChild, [_el$32, _co$3] = getNextMarker(_el$31.nextSibling), _el$28 = _el$32.nextSibling, _el$29 = _el$28.nextSibling, _el$30 = _el$29.nextSibling, _el$33 = _el$30.nextSibling, [_el$34, _co$4] = getNextMarker(_el$33.nextSibling);
      insert(_el$4, () => i18n.t("workspace.newUser.feature.tested.title"));
      insert(_el$5, () => i18n.t("workspace.newUser.feature.tested.body"));
      insert(_el$7, () => i18n.t("workspace.newUser.feature.quality.title"));
      insert(_el$8, () => i18n.t("workspace.newUser.feature.quality.body"));
      insert(_el$0, () => i18n.t("workspace.newUser.feature.lockin.title"));
      insert(_el$1, () => i18n.t("workspace.newUser.feature.lockin.body"));
      insert(_el$10, createComponent(Show, {
        get when() {
          return defaultKey();
        },
        get children() {
          var _el$11 = getNextElement(_tmpl$$3), _el$12 = _el$11.firstChild, _el$13 = _el$12.firstChild, _el$14 = _el$13.nextSibling;
          insert(_el$13, () => defaultKey()?.masked);
          _el$14.$$click = async () => {
            await navigator.clipboard.writeText(defaultKey()?.actual ?? "");
            setCopiedKey(true);
            setTimeout(() => setCopiedKey(false), 2e3);
          };
          insert(_el$14, createComponent(Show, {
            get when() {
              return copiedKey();
            },
            get fallback() {
              return [createComponent(IconCopy, {
                style: {
                  width: "16px",
                  height: "16px"
                }
              }), " ", memo(() => i18n.t("workspace.newUser.copyKey"))];
            },
            get children() {
              return [createComponent(IconCheck, {
                style: {
                  width: "16px",
                  height: "16px"
                }
              }), " ", memo(() => i18n.t("workspace.newUser.copied"))];
            }
          }));
          createRenderEffect((_p$) => {
            var _v$ = copiedKey(), _v$2 = i18n.t("workspace.newUser.copyApiKey");
            _v$ !== _p$.e && setProperty(_el$14, "disabled", _p$.e = _v$);
            _v$2 !== _p$.t && setAttribute(_el$14, "title", _p$.t = _v$2);
            return _p$;
          }, {
            e: void 0,
            t: void 0
          });
          runHydrationEvents();
          return _el$11;
        }
      }));
      insert(_el$17, () => i18n.t("workspace.newUser.step.enableBilling"));
      insert(_el$18, () => i18n.t("workspace.newUser.step.login.before"), _el$23, _co$);
      insert(_el$18, () => i18n.t("workspace.newUser.step.login.after"), _el$25, _co$2);
      insert(_el$26, () => i18n.t("workspace.newUser.step.pasteKey"));
      insert(_el$27, () => i18n.t("workspace.newUser.step.models.before"), _el$32, _co$3);
      insert(_el$27, () => i18n.t("workspace.newUser.step.models.after"), _el$34, _co$4);
      createRenderEffect(() => className(_el$, styles$2.root));
      return _el$;
    }
  });
}
delegateEvents(["click"]);
const styles$1 = {};
var _tmpl$$2 = /* @__PURE__ */ template(`<div data-slot=models-table><table data-slot=models-table-element><thead><tr><th></th><th></th><th></th></tr></thead><tbody>`), _tmpl$2$2 = /* @__PURE__ */ template(`<section><div data-slot=section-title><h2></h2><p><!$><!/> <a></a>.</p></div><div data-slot=models-list>`), _tmpl$3$2 = /* @__PURE__ */ template(`<tr data-slot=model-row><td data-slot=model-name><div><!$><!/><span></span></div></td><td data-slot=model-lab></td><td data-slot=model-toggle><form method=post><input type=hidden name=model><input type=hidden name=workspaceID><input type=hidden name=enabled><label data-slot=model-toggle-label><input type=checkbox><span>`);
const getModelLab = (modelId) => {
  if (modelId.startsWith("claude")) return "Anthropic";
  if (modelId.startsWith("gpt")) return "OpenAI";
  if (modelId.startsWith("gemini")) return "Google";
  if (modelId.startsWith("deepseek")) return "DeepSeek";
  if (modelId.startsWith("kimi")) return "Moonshot AI";
  if (modelId.startsWith("glm")) return "Z.ai";
  if (modelId.startsWith("qwen")) return "Alibaba";
  if (modelId.startsWith("minimax")) return "MiniMax";
  if (modelId.startsWith("grok")) return "xAI";
  if (modelId.startsWith("mimo")) return "Xiaomi";
  if (modelId.startsWith("nemotron")) return "NVIDIA";
  if (modelId.startsWith("trinity")) return "Arcee";
  return "Stealth";
};
const getModelsInfo_query = createServerReference("786c969e9459e8d6f87aa7b8a7833d844de0856f9288968b33768b50c323944a");
const getModelsInfo = query(getModelsInfo_query, "model.info");
const updateModel_action = createServerReference("4b7d31148763b00094d17445f59208709dd7602a303282f08ad12a9a3c4d0a7b");
const updateModel = action(updateModel_action, "model.toggle");
function ModelSection() {
  const params = useParams();
  const i18n = useI18n();
  const language = useLanguage();
  const modelsInfo = createAsync(() => getModelsInfo(params.id));
  const userInfo = createAsync(() => querySessionInfo(params.id));
  const modelsWithLab = createMemo(() => {
    const info = modelsInfo();
    if (!info) return [];
    return info.all.map((model) => ({
      ...model,
      lab: getModelLab(model.id)
    }));
  });
  return (() => {
    var _el$ = getNextElement(_tmpl$2$2), _el$2 = _el$.firstChild, _el$3 = _el$2.firstChild, _el$4 = _el$3.nextSibling, _el$7 = _el$4.firstChild, [_el$8, _co$] = getNextMarker(_el$7.nextSibling), _el$5 = _el$8.nextSibling, _el$6 = _el$5.nextSibling, _el$9 = _el$2.nextSibling;
    insert(_el$3, () => i18n.t("workspace.models.title"));
    insert(_el$4, () => i18n.t("workspace.models.subtitle.beforeLink"), _el$8, _co$);
    insert(_el$6, () => i18n.t("common.learnMore"));
    insert(_el$9, createComponent(Show, {
      get when() {
        return modelsInfo();
      },
      get children() {
        var _el$0 = getNextElement(_tmpl$$2), _el$1 = _el$0.firstChild, _el$10 = _el$1.firstChild, _el$11 = _el$10.firstChild, _el$12 = _el$11.firstChild, _el$13 = _el$12.nextSibling, _el$14 = _el$13.nextSibling, _el$15 = _el$10.nextSibling;
        insert(_el$12, () => i18n.t("workspace.models.table.model"));
        insert(_el$14, () => i18n.t("workspace.models.table.enabled"));
        insert(_el$15, createComponent(For, {
          get each() {
            return modelsWithLab();
          },
          children: ({
            id,
            name,
            lab
          }) => {
            const isEnabled = createMemo(() => !modelsInfo().disabled.includes(id));
            return (() => {
              var _el$16 = getNextElement(_tmpl$3$2), _el$17 = _el$16.firstChild, _el$18 = _el$17.firstChild, _el$20 = _el$18.firstChild, [_el$21, _co$2] = getNextMarker(_el$20.nextSibling), _el$19 = _el$21.nextSibling, _el$22 = _el$17.nextSibling, _el$23 = _el$22.nextSibling, _el$24 = _el$23.firstChild, _el$25 = _el$24.firstChild, _el$26 = _el$25.nextSibling, _el$27 = _el$26.nextSibling, _el$28 = _el$27.nextSibling, _el$29 = _el$28.firstChild;
              insert(_el$18, () => {
                switch (lab) {
                  case "OpenAI":
                    return createComponent(IconOpenAI, {
                      width: 16,
                      height: 16
                    });
                  case "Anthropic":
                    return createComponent(IconAnthropic, {
                      width: 16,
                      height: 16
                    });
                  case "Google":
                    return createComponent(IconGemini, {
                      width: 16,
                      height: 16
                    });
                  case "DeepSeek":
                    return createComponent(IconDeepSeek, {
                      width: 16,
                      height: 16
                    });
                  case "Moonshot AI":
                    return createComponent(IconMoonshotAI, {
                      width: 16,
                      height: 16
                    });
                  case "Z.ai":
                    return createComponent(IconZai, {
                      width: 16,
                      height: 16
                    });
                  case "Alibaba":
                    return createComponent(IconAlibaba, {
                      width: 16,
                      height: 16
                    });
                  case "xAI":
                    return createComponent(IconXai, {
                      width: 16,
                      height: 16
                    });
                  case "MiniMax":
                    return createComponent(IconMiniMax, {
                      width: 16,
                      height: 16
                    });
                  case "Xiaomi":
                    return createComponent(IconXiaomi, {
                      width: 16,
                      height: 16
                    });
                  case "NVIDIA":
                    return createComponent(IconNvidia, {
                      width: 16,
                      height: 16
                    });
                  case "Arcee":
                    return createComponent(IconArcee, {
                      width: 16,
                      height: 16
                    });
                  default:
                    return createComponent(IconStealth, {
                      width: 16,
                      height: 16
                    });
                }
              }, _el$21, _co$2);
              insert(_el$19, name);
              insert(_el$22, lab);
              setAttribute(_el$24, "action", updateModel);
              setProperty(_el$25, "value", id);
              _el$29.addEventListener("change", (e) => {
                const form = e.currentTarget.closest("form");
                if (form) form.requestSubmit();
              });
              createRenderEffect((_p$) => {
                var _v$3 = !isEnabled(), _v$4 = !userInfo()?.isAdmin;
                _v$3 !== _p$.e && setAttribute(_el$16, "data-disabled", _p$.e = _v$3);
                _v$4 !== _p$.t && setProperty(_el$29, "disabled", _p$.t = _v$4);
                return _p$;
              }, {
                e: void 0,
                t: void 0
              });
              createRenderEffect(() => setProperty(_el$26, "value", params.id));
              createRenderEffect(() => setProperty(_el$27, "value", String(isEnabled())));
              createRenderEffect(() => setProperty(_el$29, "checked", isEnabled()));
              return _el$16;
            })();
          }
        }));
        return _el$0;
      }
    }));
    createRenderEffect((_p$) => {
      var _v$ = styles$1.root, _v$2 = language.route("/docs/zen#pricing");
      _v$ !== _p$.e && className(_el$, _p$.e = _v$);
      _v$2 !== _p$.t && setAttribute(_el$6, "href", _p$.t = _v$2);
      return _p$;
    }, {
      e: void 0,
      t: void 0
    });
    return _el$;
  })();
}
const root = "_root_oyy9u_1";
const styles = {
  root
};
var _tmpl$$1 = /* @__PURE__ */ template(`<form method=post data-slot=edit-form><div data-slot=input-wrapper><input name=credentials type=text autocomplete=off data-form-type=other data-lpignore=true><!$><!/></div><input type=hidden name=provider><input type=hidden name=workspaceID>`), _tmpl$2$1 = /* @__PURE__ */ template(`<button type=reset data-color=ghost>`), _tmpl$3$1 = /* @__PURE__ */ template(`<div data-slot=form-actions><button type=submit data-color=ghost></button><!$><!/>`), _tmpl$4$1 = /* @__PURE__ */ template(`<tr data-slot=provider-row><td data-slot=provider-name></td><td data-slot=provider-key></td><td data-slot=provider-action>`), _tmpl$5 = /* @__PURE__ */ template(`<span>`), _tmpl$6 = /* @__PURE__ */ template(`<div data-slot=form-error>`), _tmpl$7 = /* @__PURE__ */ template(`<div data-slot=configured-actions><button data-color=ghost></button><form method=post data-slot=delete-form><input type=hidden name=provider><input type=hidden name=workspaceID><button data-color=ghost type=submit>`), _tmpl$8 = /* @__PURE__ */ template(`<button data-color=ghost>`), _tmpl$9 = /* @__PURE__ */ template(`<section><div data-slot=section-title><h2></h2><p></p></div><div data-slot=providers-table><table data-slot=providers-table-element><thead><tr><th></th><th></th><th></th></tr></thead><tbody>`);
const PROVIDERS = [{
  name: "OpenAI",
  key: "openai",
  prefix: "sk-"
}, {
  name: "Anthropic",
  key: "anthropic",
  prefix: "sk-ant-"
}, {
  name: "Google Gemini",
  key: "google",
  prefix: "AI"
}];
function maskCredentials(credentials) {
  return `${credentials.slice(0, 8)}...${credentials.slice(-8)}`;
}
const removeProvider_action = createServerReference("bf9f4d78a74a59a5ec2b5b40667253e210aba56ebd99fbb4dab9267f91f21c81");
const removeProvider = action(removeProvider_action, "provider.remove");
const saveProvider_action = createServerReference("07008d6d931bdeeaa286ea83f285bafcc76b68d73e96f28756edf48bff922e18");
const saveProvider = action(saveProvider_action, "provider.save");
const listProviders_query = createServerReference("d86de0192772606f23719f2768fb0c923e4cd787265b2d62a8f67bafa20b2613");
const listProviders = query(listProviders_query, "provider.list");
function ProviderRow(props) {
  const params = useParams();
  const i18n = useI18n();
  const providers = createAsync(() => listProviders(params.id));
  const saveSubmission = useSubmission(saveProvider, ([fd]) => fd.get("provider") === props.provider.key);
  const removeSubmission = useSubmission(removeProvider, ([fd]) => fd.get("provider") === props.provider.key);
  const [store, setStore] = createStore({
    editing: false
  });
  let input;
  const providerData = () => providers()?.find((p) => p.provider === props.provider.key);
  createEffect(() => {
    if (!saveSubmission.pending && saveSubmission.result && !saveSubmission.result.error) {
      hide();
    }
  });
  function show() {
    while (true) {
      saveSubmission.clear();
      if (!saveSubmission.result) break;
    }
    setStore("editing", true);
    setTimeout(() => input?.focus(), 0);
  }
  function hide() {
    setStore("editing", false);
  }
  return (() => {
    var _el$ = getNextElement(_tmpl$4$1), _el$2 = _el$.firstChild, _el$3 = _el$2.nextSibling, _el$1 = _el$3.nextSibling;
    insert(_el$2, () => props.provider.name);
    insert(_el$3, createComponent(Show, {
      get when() {
        return store.editing;
      },
      get fallback() {
        return (() => {
          var _el$15 = getNextElement(_tmpl$5);
          insert(_el$15, (() => {
            var _c$2 = memo(() => !!providerData());
            return () => _c$2() ? maskCredentials(providerData().credentials) : "-";
          })());
          return _el$15;
        })();
      },
      get children() {
        var _el$4 = getNextElement(_tmpl$$1), _el$5 = _el$4.firstChild, _el$6 = _el$5.firstChild, _el$7 = _el$6.nextSibling, [_el$8, _co$] = getNextMarker(_el$7.nextSibling), _el$9 = _el$5.nextSibling, _el$0 = _el$9.nextSibling;
        setAttribute(_el$4, "action", saveProvider);
        use((r) => input = r, _el$6);
        insert(_el$5, createComponent(Show, {
          get when() {
            return memo(() => !!saveSubmission.result)() && saveSubmission.result.error;
          },
          children: (err) => (() => {
            var _el$16 = getNextElement(_tmpl$6);
            insert(_el$16, () => localizeError(i18n.t, err()));
            return _el$16;
          })()
        }), _el$8, _co$);
        createRenderEffect((_p$) => {
          var _v$ = `provider-form-${props.provider.key}`, _v$2 = i18n.t("workspace.providers.placeholder", {
            provider: props.provider.name,
            prefix: props.provider.prefix
          });
          _v$ !== _p$.e && setAttribute(_el$4, "id", _p$.e = _v$);
          _v$2 !== _p$.t && setAttribute(_el$6, "placeholder", _p$.t = _v$2);
          return _p$;
        }, {
          e: void 0,
          t: void 0
        });
        createRenderEffect(() => setProperty(_el$9, "value", props.provider.key));
        createRenderEffect(() => setProperty(_el$0, "value", params.id));
        return _el$4;
      }
    }));
    insert(_el$1, createComponent(Show, {
      get when() {
        return store.editing;
      },
      get fallback() {
        return createComponent(Show, {
          get when() {
            return !!providerData();
          },
          get fallback() {
            return (() => {
              var _el$23 = getNextElement(_tmpl$8);
              _el$23.$$click = () => show();
              insert(_el$23, () => i18n.t("workspace.providers.configure"));
              runHydrationEvents();
              return _el$23;
            })();
          },
          get children() {
            var _el$17 = getNextElement(_tmpl$7), _el$18 = _el$17.firstChild, _el$19 = _el$18.nextSibling, _el$20 = _el$19.firstChild, _el$21 = _el$20.nextSibling, _el$22 = _el$21.nextSibling;
            _el$18.$$click = () => show();
            insert(_el$18, () => i18n.t("workspace.providers.edit"));
            setAttribute(_el$19, "action", removeProvider);
            insert(_el$22, () => i18n.t("workspace.providers.delete"));
            createRenderEffect(() => setProperty(_el$22, "disabled", removeSubmission.pending));
            createRenderEffect(() => setProperty(_el$20, "value", props.provider.key));
            createRenderEffect(() => setProperty(_el$21, "value", params.id));
            runHydrationEvents();
            return _el$17;
          }
        });
      },
      get children() {
        var _el$10 = getNextElement(_tmpl$3$1), _el$11 = _el$10.firstChild, _el$13 = _el$11.nextSibling, [_el$14, _co$2] = getNextMarker(_el$13.nextSibling);
        insert(_el$11, (() => {
          var _c$ = memo(() => !!saveSubmission.pending);
          return () => _c$() ? i18n.t("workspace.providers.saving") : i18n.t("workspace.providers.save");
        })());
        insert(_el$10, createComponent(Show, {
          get when() {
            return !saveSubmission.pending;
          },
          get children() {
            var _el$12 = getNextElement(_tmpl$2$1);
            _el$12.$$click = () => hide();
            insert(_el$12, () => i18n.t("common.cancel"));
            runHydrationEvents();
            return _el$12;
          }
        }), _el$14, _co$2);
        createRenderEffect((_p$) => {
          var _v$3 = saveSubmission.pending, _v$4 = `provider-form-${props.provider.key}`;
          _v$3 !== _p$.e && setProperty(_el$11, "disabled", _p$.e = _v$3);
          _v$4 !== _p$.t && setAttribute(_el$11, "form", _p$.t = _v$4);
          return _p$;
        }, {
          e: void 0,
          t: void 0
        });
        return _el$10;
      }
    }));
    return _el$;
  })();
}
function ProviderSection() {
  const i18n = useI18n();
  return (() => {
    var _el$24 = getNextElement(_tmpl$9), _el$25 = _el$24.firstChild, _el$26 = _el$25.firstChild, _el$27 = _el$26.nextSibling, _el$28 = _el$25.nextSibling, _el$29 = _el$28.firstChild, _el$30 = _el$29.firstChild, _el$31 = _el$30.firstChild, _el$32 = _el$31.firstChild, _el$33 = _el$32.nextSibling, _el$34 = _el$30.nextSibling;
    insert(_el$26, () => i18n.t("workspace.providers.title"));
    insert(_el$27, () => i18n.t("workspace.providers.subtitle"));
    insert(_el$32, () => i18n.t("workspace.providers.table.provider"));
    insert(_el$33, () => i18n.t("workspace.providers.table.apiKey"));
    insert(_el$34, createComponent(For, {
      each: PROVIDERS,
      children: (provider) => createComponent(ProviderRow, {
        provider
      })
    }));
    createRenderEffect(() => className(_el$24, styles.root));
    return _el$24;
  })();
}
delegateEvents(["click"]);
var _tmpl$ = /* @__PURE__ */ template(`<span data-slot=balance><!$><!/> <b>$<!$><!/>`), _tmpl$2 = /* @__PURE__ */ template(`<span data-slot=billing-info>`), _tmpl$3 = /* @__PURE__ */ template(`<div data-page=workspace-[id]><section data-component=header-section><!$><!/><p><span><!$><!/> <a target=_blank></a>.</span><!$><!/></p></section><div data-slot=sections><!$><!/><!$><!/><!$><!/>`), _tmpl$4 = /* @__PURE__ */ template(`<button data-color=primary data-size=sm>`);
function index() {
  const params = useParams();
  const i18n = useI18n();
  const language = useLanguage();
  const userInfo = createAsync(() => querySessionInfo(params.id));
  const billingInfo = createAsync(() => queryBillingInfo(params.id));
  const checkoutAction = useAction(createCheckoutUrl);
  const checkoutSubmission = useSubmission(createCheckoutUrl);
  const [store, setStore] = createStore({
    checkoutRedirecting: false
  });
  const balance = createMemo(() => formatBalance(billingInfo()?.balance ?? 0));
  async function onClickCheckout() {
    const baseUrl = window.location.href;
    const checkout = await checkoutAction(params.id, billingInfo().reloadAmount, baseUrl, baseUrl);
    if (checkout && checkout.data) {
      setStore("checkoutRedirecting", true);
      window.location.href = checkout.data;
    }
  }
  return (() => {
    var _el$ = getNextElement(_tmpl$3), _el$2 = _el$.firstChild, _el$18 = _el$2.firstChild, [_el$19, _co$5] = getNextMarker(_el$18.nextSibling), _el$3 = _el$19.nextSibling, _el$4 = _el$3.firstChild, _el$7 = _el$4.firstChild, [_el$8, _co$] = getNextMarker(_el$7.nextSibling), _el$5 = _el$8.nextSibling, _el$6 = _el$5.nextSibling, _el$16 = _el$4.nextSibling, [_el$17, _co$4] = getNextMarker(_el$16.nextSibling), _el$20 = _el$2.nextSibling, _el$21 = _el$20.firstChild, [_el$22, _co$6] = getNextMarker(_el$21.nextSibling), _el$23 = _el$22.nextSibling, [_el$24, _co$7] = getNextMarker(_el$23.nextSibling), _el$25 = _el$24.nextSibling, [_el$26, _co$8] = getNextMarker(_el$25.nextSibling);
    insert(_el$2, createComponent(IconZen, {}), _el$19, _co$5);
    insert(_el$4, () => i18n.t("workspace.home.banner.beforeLink"), _el$8, _co$);
    insert(_el$6, () => i18n.t("common.learnMore"));
    insert(_el$3, createComponent(Show, {
      get when() {
        return userInfo()?.isAdmin;
      },
      get children() {
        var _el$9 = getNextElement(_tmpl$2);
        insert(_el$9, createComponent(Show, {
          get when() {
            return billingInfo()?.customerID;
          },
          get fallback() {
            return (() => {
              var _el$27 = getNextElement(_tmpl$4);
              _el$27.$$click = onClickCheckout;
              insert(_el$27, (() => {
                var _c$ = memo(() => !!(checkoutSubmission.pending || store.checkoutRedirecting));
                return () => _c$() ? i18n.t("workspace.home.billing.loading") : i18n.t("workspace.home.billing.enable");
              })());
              createRenderEffect(() => setProperty(_el$27, "disabled", checkoutSubmission.pending || store.checkoutRedirecting));
              runHydrationEvents();
              return _el$27;
            })();
          },
          get children() {
            var _el$0 = getNextElement(_tmpl$), _el$14 = _el$0.firstChild, [_el$15, _co$3] = getNextMarker(_el$14.nextSibling), _el$1 = _el$15.nextSibling, _el$10 = _el$1.nextSibling, _el$11 = _el$10.firstChild, _el$12 = _el$11.nextSibling, [_el$13, _co$2] = getNextMarker(_el$12.nextSibling);
            insert(_el$0, () => i18n.t("workspace.home.billing.currentBalance"), _el$15, _co$3);
            insert(_el$10, balance, _el$13, _co$2);
            return _el$0;
          }
        }));
        return _el$9;
      }
    }), _el$17, _co$4);
    insert(_el$20, createComponent(NewUserSection, {}), _el$22, _co$6);
    insert(_el$20, createComponent(ModelSection, {}), _el$24, _co$7);
    insert(_el$20, createComponent(Show, {
      get when() {
        return userInfo()?.isAdmin;
      },
      get children() {
        return createComponent(ProviderSection, {});
      }
    }), _el$26, _co$8);
    createRenderEffect(() => setAttribute(_el$6, "href", language.route("/docs/zen")));
    return _el$;
  })();
}
delegateEvents(["click"]);
export {
  index as default
};
