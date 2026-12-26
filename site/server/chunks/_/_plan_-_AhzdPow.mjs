import { hr as useParams, hn as useI18n, ho as useLanguage, eV as createSignal, eO as createComponent, bh as Title, gR as ssr, fg as escape, gU as ssrHydrationKey, aX as For, gS as ssrAttribute, bf as Switch, b5 as Match, g2 as mergeProps, bc as Show, eS as createMemo, eP as createComputed, eR as createEffect, ge as on, eQ as createContext, hl as useContext, bb as Resource, gv as query, aU as Database, aQ as BillingTable, bl as WorkspaceTable, bk as UserTable, ff as eq, ex as and, fL as isNull, aN as Actor, aP as Billing } from "./entry-server.mjs";
import { c as createServerReference } from "./server-fns-runtime-B1yRqhZT.mjs";
import { p as plans } from "./common-Djf8QbCu.mjs";
import { g as getActor, u as useAuthSession } from "./auth-CM5HiQLR.mjs";
import { w as withActor } from "./auth.withActor-DqiL5wyX.mjs";
import { l as list_default } from "./index-DXupGfxV.mjs";
import { M as Modal } from "./modal-BwNBoo2q.mjs";
import { f as formError } from "./form-error-DkPInooP.mjs";
import { c as createAsync } from "./createAsync-NuC5SOD6.mjs";
import { A } from "./components-CZQiyGKl.mjs";
import { r as redirect } from "./response-BxH_sred.mjs";
import "node:buffer";
import "../../index.mjs";
import "node:process";
import "node:async_hooks";
import "cloudflare:workers";
import "node:util";
import "./pkce.mjs";
import "./U42ECMND-CpGP6a5I.mjs";
import "./index-CW0XzkQI.mjs";
var RELEASE_TRAIN = "clover";
var runtimeVersionToUrlVersion = function runtimeVersionToUrlVersion2(version) {
  return version === 3 ? "v3" : version;
};
var ORIGIN = "https://js.stripe.com";
var STRIPE_JS_URL = "".concat(ORIGIN, "/").concat(RELEASE_TRAIN, "/stripe.js");
var V3_URL_REGEX = /^https:\/\/js\.stripe\.com\/v3\/?(\?.*)?$/;
var STRIPE_JS_URL_REGEX = /^https:\/\/js\.stripe\.com\/(v3|[a-z]+)\/stripe\.js(\?.*)?$/;
var EXISTING_SCRIPT_MESSAGE = "loadStripe.setLoadParameters was called but an existing Stripe.js script already exists in the document; existing script parameters will be used";
var isStripeJSURL = function isStripeJSURL2(url) {
  return V3_URL_REGEX.test(url) || STRIPE_JS_URL_REGEX.test(url);
};
var findScript = function findScript2() {
  var scripts = document.querySelectorAll('script[src^="'.concat(ORIGIN, '"]'));
  for (var i = 0; i < scripts.length; i++) {
    var script = scripts[i];
    if (!isStripeJSURL(script.src)) {
      continue;
    }
    return script;
  }
  return null;
};
var injectScript = function injectScript2(params) {
  var queryString = "";
  var script = document.createElement("script");
  script.src = "".concat(STRIPE_JS_URL).concat(queryString);
  var headOrBody = document.head || document.body;
  if (!headOrBody) {
    throw new Error("Expected document.body not to be null. Stripe.js requires a <body> element.");
  }
  headOrBody.appendChild(script);
  return script;
};
var registerWrapper = function registerWrapper2(stripe, startTime) {
  if (!stripe || !stripe._registerWrapper) {
    return;
  }
  stripe._registerWrapper({
    name: "stripe-js",
    version: "8.6.1",
    startTime
  });
};
var stripePromise$1 = null;
var onErrorListener = null;
var onLoadListener = null;
var onError = function onError2(reject) {
  return function(cause) {
    reject(new Error("Failed to load Stripe.js", {
      cause
    }));
  };
};
var onLoad = function onLoad2(resolve, reject) {
  return function() {
    if (window.Stripe) {
      resolve(window.Stripe);
    } else {
      reject(new Error("Stripe.js not available"));
    }
  };
};
var loadScript = function loadScript2(params) {
  if (stripePromise$1 !== null) {
    return stripePromise$1;
  }
  stripePromise$1 = new Promise(function(resolve, reject) {
    if (typeof window === "undefined" || typeof document === "undefined") {
      resolve(null);
      return;
    }
    if (window.Stripe) {
      resolve(window.Stripe);
      return;
    }
    try {
      var script = findScript();
      if (script && params) ;
      else if (!script) {
        script = injectScript(params);
      } else if (script && onLoadListener !== null && onErrorListener !== null) {
        var _script$parentNode;
        script.removeEventListener("load", onLoadListener);
        script.removeEventListener("error", onErrorListener);
        (_script$parentNode = script.parentNode) === null || _script$parentNode === void 0 ? void 0 : _script$parentNode.removeChild(script);
        script = injectScript(params);
      }
      onLoadListener = onLoad(resolve, reject);
      onErrorListener = onError(reject);
      script.addEventListener("load", onLoadListener);
      script.addEventListener("error", onErrorListener);
    } catch (error) {
      reject(error);
      return;
    }
  });
  return stripePromise$1["catch"](function(error) {
    stripePromise$1 = null;
    return Promise.reject(error);
  });
};
var initStripe = function initStripe2(maybeStripe, args, startTime) {
  if (maybeStripe === null) {
    return null;
  }
  var pk = args[0];
  var isTestKey = pk.match(/^pk_test/);
  var version = runtimeVersionToUrlVersion(maybeStripe.version);
  var expectedVersion = RELEASE_TRAIN;
  if (isTestKey && version !== expectedVersion) {
    console.warn("Stripe.js@".concat(version, " was loaded on the page, but @stripe/stripe-js@").concat("8.6.1", " expected Stripe.js@").concat(expectedVersion, ". This may result in unexpected behavior. For more information, see https://docs.stripe.com/sdks/stripejs-versioning"));
  }
  var stripe = maybeStripe.apply(void 0, args);
  registerWrapper(stripe, startTime);
  return stripe;
};
var stripePromise;
var loadCalled = false;
var getStripePromise = function getStripePromise2() {
  if (stripePromise) {
    return stripePromise;
  }
  stripePromise = loadScript(null)["catch"](function(error) {
    stripePromise = null;
    return Promise.reject(error);
  });
  return stripePromise;
};
Promise.resolve().then(function() {
  return getStripePromise();
})["catch"](function(error) {
  if (!loadCalled) {
    console.warn(error);
  }
});
var loadStripe = function loadStripe2() {
  for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
    args[_key] = arguments[_key];
  }
  loadCalled = true;
  var startTime = Date.now();
  return getStripePromise().then(function(maybeStripe) {
    return initStripe(maybeStripe, args, startTime);
  });
};
var _tmpl$$1 = ["<div", "></div>"];
var isUnknownObject = (raw) => {
  return raw !== null && typeof raw === "object";
};
var isPromise = (raw) => {
  return isUnknownObject(raw) && typeof raw.then === "function";
};
var isStripe = (raw) => {
  return isUnknownObject(raw) && typeof raw.elements === "function" && typeof raw.createToken === "function" && typeof raw.createPaymentMethod === "function" && typeof raw.confirmCardPayment === "function";
};
var INVALID_STRIPE_ERROR = "Invalid prop `stripe` supplied to `Elements`. We recommend using the `loadStripe` utility from `@stripe/stripe-js`. See https://stripe.com/docs/stripe-js/react#elements-props-stripe for details.";
var validateStripe = (maybeStripe, errorMsg = INVALID_STRIPE_ERROR) => {
  if (maybeStripe === null || isStripe(maybeStripe)) {
    return maybeStripe;
  }
  throw new Error(errorMsg);
};
var parseStripeProp = (raw, errorMsg = INVALID_STRIPE_ERROR) => {
  if (isPromise(raw)) {
    return {
      tag: "async",
      stripePromise: Promise.resolve(raw).then((result) => validateStripe(result, errorMsg))
    };
  }
  const stripe = validateStripe(raw, errorMsg);
  if (stripe === null) {
    return {
      tag: "empty"
    };
  }
  return {
    tag: "sync",
    stripe
  };
};
var ElementsContext = createContext(null);
var parseElementsContext = (ctx, useCase) => {
  if (!ctx) {
    throw new Error(`Could not find Elements context; You need to wrap the part of your app that ${useCase} in an <Elements> provider.`);
  }
  return ctx;
};
var Elements = (props) => {
  const parsed = createMemo(() => parseStripeProp(props.stripe));
  const [stripe, setStripe] = createSignal(parsed().tag === "sync" ? parsed().stripe : null);
  const [elements, setElements] = createSignal(parsed().tag === "sync" ? parsed().stripe.elements(props.options) : null);
  createComputed(() => {
    const parsedStripe = parsed();
    if (parsedStripe.tag === "async" && !stripe()) {
      parsedStripe.stripePromise.then((loadedStripe) => {
        if (loadedStripe) {
          setStripe(loadedStripe);
          setElements(loadedStripe.elements(props.options));
        }
      });
    } else if (parsedStripe.tag === "sync" && !stripe()) {
      setStripe(parsedStripe.stripe);
      setElements(parsedStripe.stripe.elements(props.options));
    }
  });
  createEffect(on(() => {
    const {
      clientSecret,
      fonts,
      ...rest
    } = props.options ?? {};
    return rest;
  }, (stripeElementUpdateOptions) => {
    elements()?.update(stripeElementUpdateOptions);
  }, {
    defer: true
  }));
  const value = {
    stripe,
    elements
  };
  return createComponent(ElementsContext.Provider, {
    value,
    get children() {
      return props.children;
    }
  });
};
var useElementsContextWithUseCase = (useCaseMessage) => {
  const ctx = useContext(ElementsContext);
  return parseElementsContext(ctx, useCaseMessage);
};
function useElements() {
  const {
    elements
  } = useElementsContextWithUseCase("calls useElements()");
  return elements;
}
var CheckoutSdkContext = createContext(null);
var parseCheckoutSdkContext = (ctx, useCase) => {
  if (!ctx) {
    throw new Error(`Could not find CheckoutProvider context; You need to wrap the part of your app that ${useCase} in an <CheckoutProvider> provider.`);
  }
  return ctx;
};
function useElementsOrCheckoutSdkContextWithUseCase(useCaseString) {
  const checkoutSdkContext = useContext(CheckoutSdkContext);
  const elementsContext = useContext(ElementsContext);
  if (checkoutSdkContext && elementsContext) {
    throw new Error(`You cannot wrap the part of your app that ${useCaseString} in both <CheckoutProvider> and <Elements> providers.`);
  }
  if (checkoutSdkContext) {
    return parseCheckoutSdkContext(checkoutSdkContext, useCaseString);
  }
  return parseElementsContext(elementsContext, useCaseString);
}
var capitalized = (str) => str.charAt(0).toUpperCase() + str.slice(1);
var createElementComponent = ({
  type
}) => {
  const displayName = `${capitalized(type)}Element`;
  const ServerElement = (props) => {
    useElementsOrCheckoutSdkContextWithUseCase(`mounts <${displayName}>`);
    return ssr(_tmpl$$1, ssrHydrationKey() + ssrAttribute("id", escape(props.id, true), false) + ssrAttribute("class", escape(props.class, true), false));
  };
  const Element = ServerElement;
  Element.__elementType = type;
  return Element;
};
function useStripe() {
  const {
    stripe
  } = useElementsOrCheckoutSdkContextWithUseCase("calls useStripe()");
  return stripe;
}
createElementComponent({
  type: "auBankAccount"
});
createElementComponent({
  type: "card"
});
createElementComponent({
  type: "cardNumber"
});
createElementComponent({
  type: "cardExpiry"
});
createElementComponent({
  type: "cardCvc"
});
createElementComponent({
  type: "fpxBank"
});
createElementComponent({
  type: "iban"
});
createElementComponent({
  type: "idealBank"
});
createElementComponent({
  type: "p24Bank"
});
createElementComponent({
  type: "epsBank"
});
var PaymentElement = createElementComponent({
  type: "payment"
});
createElementComponent({
  type: "expressCheckout"
});
createElementComponent({
  type: "paymentRequestButton"
});
createElementComponent({
  type: "linkAuthentication"
});
var AddressElement = createElementComponent({
  type: "address"
});
createElementComponent({
  type: "shippingAddress"
});
createElementComponent({
  type: "paymentMethodMessaging"
});
createElementComponent({
  type: "affirmMessage"
});
createElementComponent({
  type: "afterpayClearpayMessage"
});
var _tmpl$ = ["<div", ' data-slot="failure"><p data-slot="message"><!--$-->', "<!--/--> <!--$-->", "<!--/--></p></div>"], _tmpl$2 = ["<span", "><!--$-->", "<!--/--> - <!--$-->", "<!--/--></span>"], _tmpl$3 = ["<div", ' data-slot="success"><p data-slot="title">', '</p><dl data-slot="details"><div><dt>', "</dt><dd>", "</dd></div><div><dt>", "</dt><dd>", "</dd></div><div><dt>", "</dt><dd>", "</dd></div><div><dt>", "</dt><dd>", '</dd></div></dl><p data-slot="charge-notice">', "</p></div>"], _tmpl$4 = ["<span", ">", "</span>"], _tmpl$5 = ["<p", ' data-slot="error">', "</p>"], _tmpl$6 = ["<form", ' data-slot="checkout-form"><!--$-->', "<!--/--><!--$-->", "<!--/--><!--$-->", '<!--/--><button type="submit"', ' data-slot="submit-button">', '</button><p data-slot="charge-notice">', "</p></form>"], _tmpl$7 = ["<div", ' data-slot="plan-header"><p data-slot="title">', '</p><p data-slot="price"><span data-slot="amount">$<!--$-->', '<!--/--></span> <span data-slot="period">', "</span><!--$-->", "<!--/--></p></div>"], _tmpl$8 = ["<div", ' data-slot="divider"></div>'], _tmpl$9 = ["<p", ' data-slot="section-title">', "</p>"], _tmpl$0 = ["<div", ' data-component="black-workspace-picker-modal" data-slot="workspace-picker"><ul data-slot="workspace-list" tabindex="0">', "</ul></div>"], _tmpl$1 = ["<section", ' data-slot="subscribe-form"><div data-slot="form-card">', "</div><!--$-->", '<!--/--><p data-slot="fine-print"><!--$-->', "<!--/--> · <!--$-->", "<!--/--></p></section>"], _tmpl$10 = ["<span", ' data-slot="multiplier">', "</span>"], _tmpl$11 = ["<div", ' data-slot="loading"><p>', "</p></div>"], _tmpl$12 = ["<li", ' data-slot="workspace-item"', '><span data-slot="selected-icon">[*]</span><span>', "</span></li>"];
const id$$ = "src/routes/black/subscribe/[plan].tsx?pick=default&pick=$css";
const getEnabled_query = createServerReference(async () => {
  return Resource.App.stage !== "production";
}, "69bfe1093b0f601cc15f6a9891d46c5a96d19ede78a7b6bc55d7deb543bc8aed");
const getEnabled = query(getEnabled_query, "black.subscribe.enabled");
const plansMap = Object.fromEntries(plans.map((p) => [p.id, p]));
loadStripe(void 0);
const getWorkspaces_query = createServerReference(async (plan) => {
  const actor = await getActor();
  if (actor.type === "public") throw redirect("/auth/authorize?continue=/black/subscribe/" + plan);
  return withActor(async () => {
    return Database.use((tx) => tx.select({
      id: WorkspaceTable.id,
      name: WorkspaceTable.name,
      slug: WorkspaceTable.slug,
      billing: {
        customerID: BillingTable.customerID,
        paymentMethodID: BillingTable.paymentMethodID,
        paymentMethodType: BillingTable.paymentMethodType,
        paymentMethodLast4: BillingTable.paymentMethodLast4,
        subscriptionID: BillingTable.subscriptionID,
        timeSubscriptionBooked: BillingTable.timeSubscriptionBooked
      }
    }).from(UserTable).innerJoin(WorkspaceTable, eq(UserTable.workspaceID, WorkspaceTable.id)).innerJoin(BillingTable, eq(WorkspaceTable.id, BillingTable.workspaceID)).where(and(eq(UserTable.accountID, Actor.account()), isNull(WorkspaceTable.timeDeleted), isNull(UserTable.timeDeleted))));
  });
}, "e9cc590d6b3cc20debdfdcef27f0801696ac84f47188c42cb4348d0401f3eb44");
const getWorkspaces = query(getWorkspaces_query, "black.subscribe.workspaces");
createServerReference(async (input) => {
  const {
    plan,
    workspaceID
  } = input;
  if (!plan || !["20", "100", "200"].includes(plan)) return {
    error: formError.invalidPlan
  };
  if (!workspaceID) return {
    error: formError.workspaceRequired
  };
  return withActor(async () => {
    const session = await useAuthSession();
    const account = session.data.account?.[session.data.current ?? ""];
    const email = account?.email;
    const customer = await Database.use((tx) => tx.select({
      customerID: BillingTable.customerID,
      subscriptionID: BillingTable.subscriptionID
    }).from(BillingTable).where(eq(BillingTable.workspaceID, workspaceID)).then((rows) => rows[0]));
    if (customer?.subscriptionID) {
      return {
        error: formError.alreadySubscribed
      };
    }
    let customerID = customer?.customerID;
    if (!customerID) {
      const customer2 = await Billing.stripe().customers.create({
        email,
        metadata: {
          workspaceID
        }
      });
      customerID = customer2.id;
      await Database.use((tx) => tx.update(BillingTable).set({
        customerID
      }).where(eq(BillingTable.workspaceID, workspaceID)));
    }
    const intent = await Billing.stripe().setupIntents.create({
      customer: customerID,
      payment_method_types: ["card"],
      metadata: {
        workspaceID
      }
    });
    return {
      clientSecret: intent.client_secret ?? void 0
    };
  }, workspaceID);
}, "b9560796e59097f8a98253a2d02b3214734a07b6e49708f036dd97e5d246bac6");
createServerReference(async (input) => {
  return withActor(() => Database.use((tx) => tx.update(BillingTable).set({
    paymentMethodID: input.paymentMethodID,
    paymentMethodType: input.paymentMethodType,
    paymentMethodLast4: input.paymentMethodLast4,
    subscriptionPlan: input.plan,
    timeSubscriptionBooked: /* @__PURE__ */ new Date()
  }).where(eq(BillingTable.workspaceID, input.workspaceID))), input.workspaceID);
}, "38be706cea4c24fa0e7d5e1471f551f98a040532207674b92fc5e15515f82318");
function Failure(props) {
  const i18n = useI18n();
  return ssr(_tmpl$, ssrHydrationKey(), escape(i18n.t("black.subscribe.failurePrefix")), escape(props.message));
}
function Success(props) {
  const i18n = useI18n();
  return ssr(_tmpl$3, ssrHydrationKey(), escape(i18n.t("black.subscribe.success.title")), escape(i18n.t("black.subscribe.success.subscriptionPlan")), escape(i18n.t("black.subscribe.success.planName", {
    plan: props.plan
  })), escape(i18n.t("black.subscribe.success.amount")), escape(i18n.t("black.subscribe.success.amountValue", {
    plan: props.plan
  })), escape(i18n.t("black.subscribe.success.paymentMethod")), escape(createComponent(Show, {
    get when() {
      return props.paymentMethodLast4;
    },
    get fallback() {
      return ssr(_tmpl$4, ssrHydrationKey(), escape(props.paymentMethodType));
    },
    get children() {
      return ssr(_tmpl$2, ssrHydrationKey(), escape(props.paymentMethodType), escape(props.paymentMethodLast4));
    }
  })), escape(i18n.t("black.subscribe.success.dateJoined")), escape((/* @__PURE__ */ new Date()).toLocaleDateString(void 0, {
    month: "short",
    day: "numeric",
    year: "numeric"
  })), escape(i18n.t("black.subscribe.success.chargeNotice")));
}
function IntentForm(props) {
  const i18n = useI18n();
  const stripe = useStripe();
  const elements = useElements();
  const [error, setError] = createSignal(void 0);
  const [loading, setLoading] = createSignal(false);
  return ssr(_tmpl$6, ssrHydrationKey(), escape(createComponent(PaymentElement, {})), escape(createComponent(AddressElement, {
    options: {
      mode: "billing"
    }
  })), escape(createComponent(Show, {
    get when() {
      return error();
    },
    get children() {
      return ssr(_tmpl$5, ssrHydrationKey(), escape(error()));
    }
  })), ssrAttribute("disabled", loading() || !stripe() || !elements(), true), loading() ? escape(i18n.t("black.subscribe.processing")) : escape(i18n.t("black.subscribe.submit", {
    plan: props.plan
  })), escape(i18n.t("black.subscribe.form.chargeNotice")));
}
function BlackSubscribe() {
  const params = useParams();
  const i18n = useI18n();
  const language = useLanguage();
  const enabled = createAsync(() => getEnabled());
  const planData = plansMap[params.plan ?? "20"] ?? plansMap["20"];
  const plan = planData.id;
  const workspaces = createAsync(() => getWorkspaces(plan));
  const [selectedWorkspace, setSelectedWorkspace] = createSignal(void 0);
  const [success, setSuccess] = createSignal(void 0);
  const [failure, setFailure] = createSignal(void 0);
  const [clientSecret, setClientSecret] = createSignal(void 0);
  const [stripe, setStripe] = createSignal(void 0);
  const {
    active
  } = list_default({
    items: () => workspaces()?.map((w) => w.id) ?? [],
    initialActive: null
  });
  const showWorkspacePicker = () => {
    const ws = workspaces();
    return ws && ws.length > 1 && !selectedWorkspace();
  };
  return createComponent(Show, {
    get when() {
      return enabled();
    },
    get children() {
      return [createComponent(Title, {
        get children() {
          return i18n.t("black.subscribe.title");
        }
      }), ssr(_tmpl$1, ssrHydrationKey(), escape(createComponent(Switch, {
        get children() {
          return [createComponent(Match, {
            get when() {
              return success();
            },
            children: (data) => createComponent(Success, mergeProps(data))
          }), createComponent(Match, {
            get when() {
              return failure();
            },
            children: (data) => createComponent(Failure, {
              get message() {
                return data();
              }
            })
          }), createComponent(Match, {
            when: true,
            get children() {
              return [ssr(_tmpl$7, ssrHydrationKey(), escape(i18n.t("black.subscribe.title")), escape(planData.id), escape(i18n.t("black.price.perMonth")), escape(createComponent(Show, {
                get when() {
                  return planData.multiplier;
                },
                children: (multiplier) => ssr(_tmpl$10, ssrHydrationKey(), escape(i18n.t(multiplier())))
              }))), ssr(_tmpl$8, ssrHydrationKey()), ssr(_tmpl$9, ssrHydrationKey(), escape(i18n.t("black.subscribe.paymentMethod"))), createComponent(Show, {
                get when() {
                  return clientSecret() && selectedWorkspace() && stripe();
                },
                get fallback() {
                  return ssr(_tmpl$11, ssrHydrationKey(), selectedWorkspace() ? escape(i18n.t("black.subscribe.loadingPaymentForm")) : escape(i18n.t("black.subscribe.selectWorkspaceToContinue")));
                },
                get children() {
                  return createComponent(Elements, {
                    get stripe() {
                      return stripe();
                    },
                    get options() {
                      return {
                        clientSecret: clientSecret(),
                        appearance: {
                          theme: "night",
                          variables: {
                            colorPrimary: "#ffffff",
                            colorBackground: "#1a1a1a",
                            colorText: "#ffffff",
                            colorTextSecondary: "#999999",
                            colorDanger: "#ff6b6b",
                            fontFamily: "JetBrains Mono, monospace",
                            borderRadius: "4px",
                            spacingUnit: "4px"
                          },
                          rules: {
                            ".Input": {
                              backgroundColor: "#1a1a1a",
                              border: "1px solid rgba(255, 255, 255, 0.17)",
                              color: "#ffffff"
                            },
                            ".Input:focus": {
                              borderColor: "rgba(255, 255, 255, 0.35)",
                              boxShadow: "none"
                            },
                            ".Label": {
                              color: "rgba(255, 255, 255, 0.59)",
                              fontSize: "14px",
                              marginBottom: "8px"
                            }
                          }
                        }
                      };
                    },
                    get children() {
                      return createComponent(IntentForm, {
                        plan,
                        get workspaceID() {
                          return selectedWorkspace();
                        },
                        onSuccess: setSuccess
                      });
                    }
                  });
                }
              })];
            }
          })];
        }
      })), escape(createComponent(Modal, {
        get open() {
          return showWorkspacePicker() ?? false;
        },
        onClose: () => {
        },
        get title() {
          return i18n.t("black.workspace.selectPlan");
        },
        variant: "black",
        get children() {
          return ssr(_tmpl$0, ssrHydrationKey(), escape(createComponent(For, {
            get each() {
              return workspaces();
            },
            children: (workspace) => ssr(_tmpl$12, ssrHydrationKey(), ssrAttribute("data-active", escape(active(), true) === escape(workspace.id, true), false), escape(workspace.name || workspace.slug))
          })));
        }
      })), escape(i18n.t("black.finePrint.beforeTerms")), escape(createComponent(A, {
        get href() {
          return language.route("/legal/terms-of-service");
        },
        get children() {
          return i18n.t("black.finePrint.terms");
        }
      })))];
    }
  });
}
export {
  BlackSubscribe as default,
  id$$
};
