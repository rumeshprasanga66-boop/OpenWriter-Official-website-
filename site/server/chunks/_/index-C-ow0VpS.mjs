import { hr as useParams, hn as useI18n, ho as useLanguage, hk as useAction, hv as useSubmission, eS as createMemo, gR as ssr, fg as escape, eO as createComponent, bc as Show, gU as ssrHydrationKey, gS as ssrAttribute, aX as For, eV as createSignal, eW as createStore, ew as action, gv as query, aP as Billing, a_ as Key } from "./entry-server.mjs";
import { c as createServerReference } from "./server-fns-runtime-B1yRqhZT.mjs";
import { A as IconZen, s as IconStealth, c as IconArcee, q as IconNvidia, y as IconXiaomi, o as IconMiniMax, x as IconXai, I as IconAlibaba, z as IconZai, p as IconMoonshotAI, k as IconDeepSeek, l as IconGemini, b as IconAnthropic, r as IconOpenAI, e as IconCheck, i as IconCopy } from "./icon-jPXYW3P4.mjs";
import { w as withActor } from "./auth.withActor-DqiL5wyX.mjs";
import { c as createAsync } from "./createAsync-NuC5SOD6.mjs";
import { M as Model, Z as ZenData } from "./model-C7w6Gsju.mjs";
import { c as createCheckoutUrl, f as formatBalance, d as querySessionInfo, q as queryBillingInfo } from "./common-Nu0zwS-I.mjs";
import { l as localizeError, f as formError } from "./form-error-DkPInooP.mjs";
import { j as json } from "./response-BxH_sred.mjs";
import { P as Provider } from "./provider-J98pW6mG.mjs";
import "node:buffer";
import "../../index.mjs";
import "node:process";
import "node:async_hooks";
import "cloudflare:workers";
import "node:util";
import "./auth-CM5HiQLR.mjs";
import "./pkce.mjs";
import "./provider.sql-mH1aqrDS.mjs";
const root$1 = "_root_875c5_1";
const styles$2 = {
  root: root$1
};
var _tmpl$$3 = ["<div", ' data-slot="key-display"><div data-slot="key-container"><code data-slot="key-value">', '</code><button data-color="primary"', ">", "</button></div></div>"], _tmpl$2$3 = ["<div", '><div data-component="feature-grid"><div data-slot="feature"><h3>', "</h3><p>", '</p></div><div data-slot="feature"><h3>', "</h3><p>", '</p></div><div data-slot="feature"><h3>', "</h3><p>", '</p></div></div><div data-component="api-key-highlight">', '</div><div data-component="next-steps"><ol><li>', "</li><li><!--$-->", "<!--/--> <code>opencode auth login</code> <!--$-->", "<!--/--></li><li>", "</li><li><!--$-->", "<!--/--> <code>/models</code> <!--$-->", "<!--/--></li></ol></div></div>"];
const getUsageInfo_query = createServerReference(async (workspaceID) => {
  return withActor(async () => {
    return await Billing.usages();
  }, workspaceID);
}, "6262ba54bff26cd7ec162f93db420e0d19df9cd94b2233dfe3b6b24c3f990388");
const getUsageInfo = query(getUsageInfo_query, "usage.list");
const listKeys_query = createServerReference(async (workspaceID) => {
  return withActor(() => Key.list(), workspaceID);
}, "def2ab20a296ef06465b1c3cf86da4ea983c0696e7a5708b9468aaed85083d6b");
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
      return ssr(_tmpl$2$3, ssrHydrationKey() + ssrAttribute("class", escape(styles$2.root, true), false), escape(i18n.t("workspace.newUser.feature.tested.title")), escape(i18n.t("workspace.newUser.feature.tested.body")), escape(i18n.t("workspace.newUser.feature.quality.title")), escape(i18n.t("workspace.newUser.feature.quality.body")), escape(i18n.t("workspace.newUser.feature.lockin.title")), escape(i18n.t("workspace.newUser.feature.lockin.body")), escape(createComponent(Show, {
        get when() {
          return defaultKey();
        },
        get children() {
          return ssr(_tmpl$$3, ssrHydrationKey(), escape(defaultKey()?.masked), ssrAttribute("disabled", copiedKey(), true) + ssrAttribute("title", escape(i18n.t("workspace.newUser.copyApiKey"), true), false), escape(createComponent(Show, {
            get when() {
              return copiedKey();
            },
            get fallback() {
              return [createComponent(IconCopy, {
                style: {
                  width: "16px",
                  height: "16px"
                }
              }), " ", i18n.t("workspace.newUser.copyKey")];
            },
            get children() {
              return [createComponent(IconCheck, {
                style: {
                  width: "16px",
                  height: "16px"
                }
              }), " ", i18n.t("workspace.newUser.copied")];
            }
          })));
        }
      })), escape(i18n.t("workspace.newUser.step.enableBilling")), escape(i18n.t("workspace.newUser.step.login.before")), escape(i18n.t("workspace.newUser.step.login.after")), escape(i18n.t("workspace.newUser.step.pasteKey")), escape(i18n.t("workspace.newUser.step.models.before")), escape(i18n.t("workspace.newUser.step.models.after")));
    }
  });
}
const styles$1 = {};
var _tmpl$$2 = ["<div", ' data-slot="models-table"><table data-slot="models-table-element"><thead><tr><th>', "</th><th></th><th>", "</th></tr></thead><tbody>", "</tbody></table></div>"], _tmpl$2$2 = ["<section", '><div data-slot="section-title"><h2>', "</h2><p><!--$-->", "<!--/--> <a", ">", '</a>.</p></div><div data-slot="models-list">', "</div></section>"], _tmpl$3$2 = ["<tr", ' data-slot="model-row"', '><td data-slot="model-name"><div><!--$-->', "<!--/--><span>", '</span></div></td><td data-slot="model-lab">', '</td><td data-slot="model-toggle"><form', ' method="post"><input type="hidden" name="model"', '><input type="hidden" name="workspaceID"', '><input type="hidden" name="enabled"', '><label data-slot="model-toggle-label"><input type="checkbox"', "", "><span></span></label></form></td></tr>"];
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
const getModelsInfo_query = createServerReference(async (workspaceID) => {
  return withActor(async () => {
    return {
      all: Object.entries(ZenData.list("full").models).filter(([id, _model]) => !["claude-3-5-haiku"].includes(id)).filter(([id, _model]) => !id.startsWith("alpha-")).filter(([id, _model]) => !id.endsWith(":global")).sort(([idA, modelA], [idB, modelB]) => {
        const priority = ["big-pickle", "claude", "gpt", "gemini", "deepseek", "glm", "kimi", "qwen", "grok", "minimax", "mimo"];
        const getPriority = (id) => {
          const index2 = priority.findIndex((p) => id.startsWith(p));
          return index2 === -1 ? Infinity : index2;
        };
        const pA = getPriority(idA);
        const pB = getPriority(idB);
        if (pA !== pB) return pA - pB;
        const modelAName = Array.isArray(modelA) ? modelA[0].name : modelA.name;
        const modelBName = Array.isArray(modelB) ? modelB[0].name : modelB.name;
        return modelAName.localeCompare(modelBName);
      }).map(([id, model]) => ({
        id,
        name: Array.isArray(model) ? model[0].name : model.name
      })),
      disabled: await Model.listDisabled()
    };
  }, workspaceID);
}, "786c969e9459e8d6f87aa7b8a7833d844de0856f9288968b33768b50c323944a");
const getModelsInfo = query(getModelsInfo_query, "model.info");
const updateModel_action = createServerReference(async (form) => {
  const model = form.get("model");
  if (!model) return {
    error: formError.modelRequired
  };
  const workspaceID = form.get("workspaceID");
  if (!workspaceID) return {
    error: formError.workspaceRequired
  };
  const enabled = form.get("enabled") === "true";
  return json(withActor(async () => {
    if (enabled) {
      await Model.disable({
        model
      });
    } else {
      await Model.enable({
        model
      });
    }
  }, workspaceID), {
    revalidate: getModelsInfo.key
  });
}, "4b7d31148763b00094d17445f59208709dd7602a303282f08ad12a9a3c4d0a7b");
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
  return ssr(_tmpl$2$2, ssrHydrationKey() + ssrAttribute("class", escape(styles$1.root, true), false), escape(i18n.t("workspace.models.title")), escape(i18n.t("workspace.models.subtitle.beforeLink")), ssrAttribute("href", escape(language.route("/docs/zen#pricing"), true), false), escape(i18n.t("common.learnMore")), escape(createComponent(Show, {
    get when() {
      return modelsInfo();
    },
    get children() {
      return ssr(_tmpl$$2, ssrHydrationKey(), escape(i18n.t("workspace.models.table.model")), escape(i18n.t("workspace.models.table.enabled")), escape(createComponent(For, {
        get each() {
          return modelsWithLab();
        },
        children: ({
          id,
          name,
          lab
        }) => {
          const isEnabled = createMemo(() => !modelsInfo().disabled.includes(id));
          return ssr(_tmpl$3$2, ssrHydrationKey(), ssrAttribute("data-disabled", !isEnabled(), false), (() => {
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
          })(), escape(name), escape(lab), ssrAttribute("action", escape(updateModel, true), false), ssrAttribute("value", escape(id, true), false), ssrAttribute("value", escape(params.id, true), false), ssrAttribute("value", escape(String(isEnabled()), true), false), ssrAttribute("checked", isEnabled(), true), ssrAttribute("disabled", !userInfo()?.isAdmin, true));
        }
      })));
    }
  })));
}
const root = "_root_oyy9u_1";
const styles = {
  root
};
var _tmpl$$1 = ["<form", ' id="', '"', ' method="post" data-slot="edit-form"><div data-slot="input-wrapper"><input name="credentials" type="text"', ' autocomplete="off" data-form-type="other" data-lpignore="true"><!--$-->', '<!--/--></div><input type="hidden" name="provider"', '><input type="hidden" name="workspaceID"', "></form>"], _tmpl$2$1 = ["<button", ' type="reset" data-color="ghost">', "</button>"], _tmpl$3$1 = ["<div", ' data-slot="form-actions"><button type="submit" data-color="ghost"', ' form="', '">', "</button><!--$-->", "<!--/--></div>"], _tmpl$4$1 = ["<tr", ' data-slot="provider-row"><td data-slot="provider-name">', '</td><td data-slot="provider-key">', '</td><td data-slot="provider-action">', "</td></tr>"], _tmpl$5 = ["<span", ">", "</span>"], _tmpl$6 = ["<div", ' data-slot="form-error">', "</div>"], _tmpl$7 = ["<div", ' data-slot="configured-actions"><button data-color="ghost">', "</button><form", ' method="post" data-slot="delete-form"><input type="hidden" name="provider"', '><input type="hidden" name="workspaceID"', '><button data-color="ghost" type="submit"', ">", "</button></form></div>"], _tmpl$8 = ["<button", ' data-color="ghost">', "</button>"], _tmpl$9 = ["<section", '><div data-slot="section-title"><h2>', "</h2><p>", '</p></div><div data-slot="providers-table"><table data-slot="providers-table-element"><thead><tr><th>', "</th><th>", "</th><th></th></tr></thead><tbody>", "</tbody></table></div></section>"];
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
const removeProvider_action = createServerReference(async (form) => {
  const provider = form.get("provider");
  if (!provider) return {
    error: formError.providerRequired
  };
  const workspaceID = form.get("workspaceID");
  if (!workspaceID) return {
    error: formError.workspaceRequired
  };
  return json(await withActor(() => Provider.remove({
    provider
  }), workspaceID), {
    revalidate: listProviders.key
  });
}, "bf9f4d78a74a59a5ec2b5b40667253e210aba56ebd99fbb4dab9267f91f21c81");
const removeProvider = action(removeProvider_action, "provider.remove");
const saveProvider_action = createServerReference(async (form) => {
  const provider = form.get("provider");
  const credentials = form.get("credentials");
  if (!provider) return {
    error: formError.providerRequired
  };
  if (!credentials) return {
    error: formError.apiKeyRequired
  };
  const workspaceID = form.get("workspaceID");
  if (!workspaceID) return {
    error: formError.workspaceRequired
  };
  return json(await withActor(() => Provider.create({
    provider,
    credentials
  }).then(() => ({
    error: void 0
  })).catch((e) => ({
    error: e.message
  })), workspaceID), {
    revalidate: listProviders.key
  });
}, "07008d6d931bdeeaa286ea83f285bafcc76b68d73e96f28756edf48bff922e18");
const saveProvider = action(saveProvider_action, "provider.save");
const listProviders_query = createServerReference(async (workspaceID) => {
  return withActor(() => Provider.list(), workspaceID);
}, "d86de0192772606f23719f2768fb0c923e4cd787265b2d62a8f67bafa20b2613");
const listProviders = query(listProviders_query, "provider.list");
function ProviderRow(props) {
  const params = useParams();
  const i18n = useI18n();
  const providers = createAsync(() => listProviders(params.id));
  const saveSubmission = useSubmission(saveProvider, ([fd]) => fd.get("provider") === props.provider.key);
  const removeSubmission = useSubmission(removeProvider, ([fd]) => fd.get("provider") === props.provider.key);
  const [store] = createStore({
    editing: false
  });
  const providerData = () => providers()?.find((p) => p.provider === props.provider.key);
  return ssr(_tmpl$4$1, ssrHydrationKey(), escape(props.provider.name), escape(createComponent(Show, {
    get when() {
      return store.editing;
    },
    get fallback() {
      return ssr(_tmpl$5, ssrHydrationKey(), providerData() ? escape(maskCredentials(providerData().credentials)) : "-");
    },
    get children() {
      return ssr(_tmpl$$1, ssrHydrationKey(), `provider-form-${escape(props.provider.key, true)}`, ssrAttribute("action", escape(saveProvider, true), false), ssrAttribute("placeholder", escape(i18n.t("workspace.providers.placeholder", {
        provider: props.provider.name,
        prefix: props.provider.prefix
      }), true), false), escape(createComponent(Show, {
        get when() {
          return saveSubmission.result && saveSubmission.result.error;
        },
        children: (err) => ssr(_tmpl$6, ssrHydrationKey(), escape(localizeError(i18n.t, err())))
      })), ssrAttribute("value", escape(props.provider.key, true), false), ssrAttribute("value", escape(params.id, true), false));
    }
  })), escape(createComponent(Show, {
    get when() {
      return store.editing;
    },
    get fallback() {
      return createComponent(Show, {
        get when() {
          return !!providerData();
        },
        get fallback() {
          return ssr(_tmpl$8, ssrHydrationKey(), escape(i18n.t("workspace.providers.configure")));
        },
        get children() {
          return ssr(_tmpl$7, ssrHydrationKey(), escape(i18n.t("workspace.providers.edit")), ssrAttribute("action", escape(removeProvider, true), false), ssrAttribute("value", escape(props.provider.key, true), false), ssrAttribute("value", escape(params.id, true), false), ssrAttribute("disabled", removeSubmission.pending, true), escape(i18n.t("workspace.providers.delete")));
        }
      });
    },
    get children() {
      return ssr(_tmpl$3$1, ssrHydrationKey(), ssrAttribute("disabled", saveSubmission.pending, true), `provider-form-${escape(props.provider.key, true)}`, saveSubmission.pending ? escape(i18n.t("workspace.providers.saving")) : escape(i18n.t("workspace.providers.save")), escape(createComponent(Show, {
        get when() {
          return !saveSubmission.pending;
        },
        get children() {
          return ssr(_tmpl$2$1, ssrHydrationKey(), escape(i18n.t("common.cancel")));
        }
      })));
    }
  })));
}
function ProviderSection() {
  const i18n = useI18n();
  return ssr(_tmpl$9, ssrHydrationKey() + ssrAttribute("class", escape(styles.root, true), false), escape(i18n.t("workspace.providers.title")), escape(i18n.t("workspace.providers.subtitle")), escape(i18n.t("workspace.providers.table.provider")), escape(i18n.t("workspace.providers.table.apiKey")), escape(createComponent(For, {
    each: PROVIDERS,
    children: (provider) => createComponent(ProviderRow, {
      provider
    })
  })));
}
var _tmpl$ = ["<span", ' data-slot="balance"><!--$-->', "<!--/--> <b>$<!--$-->", "<!--/--></b></span>"], _tmpl$2 = ["<span", ' data-slot="billing-info">', "</span>"], _tmpl$3 = ["<div", ' data-page="workspace-[id]"><section data-component="header-section"><!--$-->', "<!--/--><p><span><!--$-->", '<!--/--> <a target="_blank"', ">", "</a>.</span><!--$-->", '<!--/--></p></section><div data-slot="sections"><!--$-->', "<!--/--><!--$-->", "<!--/--><!--$-->", "<!--/--></div></div>"], _tmpl$4 = ["<button", ' data-color="primary" data-size="sm"', ">", "</button>"];
const id$$ = "src/routes/workspace/[id]/index.tsx?pick=default&pick=$css";
function index() {
  const params = useParams();
  const i18n = useI18n();
  const language = useLanguage();
  const userInfo = createAsync(() => querySessionInfo(params.id));
  const billingInfo = createAsync(() => queryBillingInfo(params.id));
  useAction(createCheckoutUrl);
  const checkoutSubmission = useSubmission(createCheckoutUrl);
  const [store] = createStore({
    checkoutRedirecting: false
  });
  const balance = createMemo(() => formatBalance(billingInfo()?.balance ?? 0));
  return ssr(_tmpl$3, ssrHydrationKey(), escape(createComponent(IconZen, {})), escape(i18n.t("workspace.home.banner.beforeLink")), ssrAttribute("href", escape(language.route("/docs/zen"), true), false), escape(i18n.t("common.learnMore")), escape(createComponent(Show, {
    get when() {
      return userInfo()?.isAdmin;
    },
    get children() {
      return ssr(_tmpl$2, ssrHydrationKey(), escape(createComponent(Show, {
        get when() {
          return billingInfo()?.customerID;
        },
        get fallback() {
          return ssr(_tmpl$4, ssrHydrationKey(), ssrAttribute("disabled", checkoutSubmission.pending || store.checkoutRedirecting, true), checkoutSubmission.pending || store.checkoutRedirecting ? escape(i18n.t("workspace.home.billing.loading")) : escape(i18n.t("workspace.home.billing.enable")));
        },
        get children() {
          return ssr(_tmpl$, ssrHydrationKey(), escape(i18n.t("workspace.home.billing.currentBalance")), escape(balance()));
        }
      })));
    }
  })), escape(createComponent(NewUserSection, {})), escape(createComponent(ModelSection, {})), escape(createComponent(Show, {
    get when() {
      return userInfo()?.isAdmin;
    },
    get children() {
      return createComponent(ProviderSection, {});
    }
  })));
}
export {
  index as default,
  id$$
};
