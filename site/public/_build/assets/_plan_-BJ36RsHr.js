import { m as createMemo, q as createSignal, j as createComputed, l as createEffect, H as on, i as createComponent, k as createContext, a5 as useContext, J as onCleanup, v as getNextElement, a4 as use, n as createRenderEffect, T as setAttribute, h as className, a2 as template, a6 as useI18n, a7 as useLanguage, t as delegateEvents, w as getNextMarker, z as insert, c as Switch, M as Match, G as mergeProps, S as Show, C as memo, F as For, Q as runHydrationEvents, U as setProperty } from "./i18n-DybgTfgx.js";
import { c as createAsync, a as createServerReference } from "./server-runtime-Mfs0mq9h.js";
import { T as Title } from "./index-B1j_eqcs.js";
import { p as plans } from "./common-B37zjhAL.js";
import { l as list_default } from "./index-MiITI37N.js";
import { M as Modal } from "./modal-ENREEY1o.js";
import { f as formError } from "./form-error-thufwPMD.js";
import { p as useParams, q as query } from "./query-BzeN8g1a.js";
import { A } from "./components-UdgiSx56.js";
import "./U42ECMND-CpGP6a5I.js";
import "./index-BAuCaf7g.js";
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
var stripePromise$2;
var loadCalled = false;
var getStripePromise = function getStripePromise2() {
  if (stripePromise$2) {
    return stripePromise$2;
  }
  stripePromise$2 = loadScript(null)["catch"](function(error) {
    stripePromise$2 = null;
    return Promise.reject(error);
  });
  return stripePromise$2;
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
var _tmpl$$1 = /* @__PURE__ */ template(`<div>`);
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
  const ClientElement = (props) => {
    const ctx = useElementsOrCheckoutSdkContextWithUseCase(`mounts <${displayName}>`);
    const elements = "elements" in ctx ? ctx.elements : null;
    const checkoutSdk = "checkoutSdk" in ctx ? ctx.checkoutSdk : null;
    const [elementRef, setElementRef] = createSignal(null);
    const [domNode, setDomNode] = createSignal(null);
    createComputed(() => {
      if (elementRef() === null && domNode() !== null && (elements?.() || checkoutSdk?.())) {
        let newElement = null;
        if (checkoutSdk?.()) {
          switch (type) {
            case "payment":
              newElement = checkoutSdk().createPaymentElement(props.options);
              break;
            case "address":
              if ("mode" in props.options) {
                const {
                  mode,
                  ...restOptions
                } = props.options;
                if (mode === "shipping") {
                  newElement = checkoutSdk().createShippingAddressElement(restOptions);
                } else if (mode === "billing") {
                  newElement = checkoutSdk().createBillingAddressElement(restOptions);
                } else {
                  throw new Error("Invalid options.mode. mode must be 'billing' or 'shipping'.");
                }
              } else {
                throw new Error("You must supply options.mode. mode must be 'billing' or 'shipping'.");
              }
              break;
            case "expressCheckout":
              newElement = checkoutSdk().createExpressCheckoutElement(props.options);
              break;
            case "currencySelector":
              newElement = checkoutSdk().createCurrencySelectorElement();
              break;
            case "taxId":
              newElement = checkoutSdk().createTaxIdElement(props.options);
              break;
            default:
              throw new Error(`Invalid Element type ${displayName}. You must use either the <PaymentElement />, <AddressElement options={{mode: 'shipping'}} />, <AddressElement options={{mode: 'billing'}} />, or <ExpressCheckoutElement />.`);
          }
        } else if (elements?.()) {
          newElement = elements().create(type, props.options);
        }
        setElementRef(newElement);
        if (newElement) {
          newElement.mount(domNode());
        }
      }
    });
    createEffect(on(() => props.options, (options) => {
      if (!elementRef() || !options) {
        return;
      }
      elementRef().update(options);
    }, {
      defer: true
    }));
    useAttachEvent(elementRef, "blur", props.onBlur);
    useAttachEvent(elementRef, "focus", props.onFocus);
    useAttachEvent(elementRef, "escape", props.onEscape);
    useAttachEvent(elementRef, "click", props.onClick);
    useAttachEvent(elementRef, "loaderror", props.onLoadError);
    useAttachEvent(elementRef, "loaderstart", props.onLoaderStart);
    useAttachEvent(elementRef, "networkschange", props.onNetworksChange);
    useAttachEvent(elementRef, "confirm", props.onConfirm);
    useAttachEvent(elementRef, "cancel", props.onCancel);
    useAttachEvent(elementRef, "shippingaddresschange", props.onShippingAddressChange);
    useAttachEvent(elementRef, "shippingratechange", props.onShippingRateChange);
    useAttachEvent(elementRef, "change", props.onChange);
    let readyCallback;
    if (props.onReady) {
      if (type === "expressCheckout") {
        readyCallback = props.onReady;
      } else {
        readyCallback = () => {
          props.onReady?.(elementRef());
        };
      }
    }
    useAttachEvent(elementRef, "ready", readyCallback);
    onCleanup(() => {
      const currentElement = elementRef();
      if (currentElement && typeof currentElement.destroy === "function") {
        try {
          currentElement.destroy();
        } catch {
        }
      }
    });
    return (() => {
      var _el$ = getNextElement(_tmpl$$1);
      use(setDomNode, _el$);
      createRenderEffect((_p$) => {
        var _v$ = props.id, _v$2 = props.class;
        _v$ !== _p$.e && setAttribute(_el$, "id", _p$.e = _v$);
        _v$2 !== _p$.t && className(_el$, _p$.t = _v$2);
        return _p$;
      }, {
        e: void 0,
        t: void 0
      });
      return _el$;
    })();
  };
  const Element = ClientElement;
  Element.__elementType = type;
  return Element;
};
var useAttachEvent = (element, event, cb) => {
  createEffect(() => {
    if (!element() || !cb) {
      return;
    }
    element().on(event, cb);
    onCleanup(() => {
      element().off(event, cb);
    });
  });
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
var _tmpl$ = /* @__PURE__ */ template(`<div data-slot=failure><p data-slot=message><!$><!/> <!$><!/>`), _tmpl$2 = /* @__PURE__ */ template(`<span><!$><!/> - <!$><!/>`), _tmpl$3 = /* @__PURE__ */ template(`<div data-slot=success><p data-slot=title></p><dl data-slot=details><div><dt></dt><dd></dd></div><div><dt></dt><dd></dd></div><div><dt></dt><dd></dd></div><div><dt></dt><dd></dd></div></dl><p data-slot=charge-notice>`), _tmpl$4 = /* @__PURE__ */ template(`<span>`), _tmpl$5 = /* @__PURE__ */ template(`<p data-slot=error>`), _tmpl$6 = /* @__PURE__ */ template(`<form data-slot=checkout-form><!$><!/><!$><!/><!$><!/><button type=submit data-slot=submit-button></button><p data-slot=charge-notice>`), _tmpl$7 = /* @__PURE__ */ template(`<div data-slot=plan-header><p data-slot=title></p><p data-slot=price><span data-slot=amount>$<!$><!/></span> <span data-slot=period></span><!$><!/>`), _tmpl$8 = /* @__PURE__ */ template(`<div data-slot=divider>`), _tmpl$9 = /* @__PURE__ */ template(`<p data-slot=section-title>`), _tmpl$0 = /* @__PURE__ */ template(`<div data-component=black-workspace-picker-modal data-slot=workspace-picker><ul data-slot=workspace-list tabindex=0>`), _tmpl$1 = /* @__PURE__ */ template(`<section data-slot=subscribe-form><div data-slot=form-card></div><!$><!/><p data-slot=fine-print><!$><!/> · <!$><!/>`), _tmpl$10 = /* @__PURE__ */ template(`<span data-slot=multiplier>`), _tmpl$11 = /* @__PURE__ */ template(`<div data-slot=loading><p>`), _tmpl$12 = /* @__PURE__ */ template(`<li data-slot=workspace-item><span data-slot=selected-icon>[*]</span><span>`);
const getEnabled_query = createServerReference("69bfe1093b0f601cc15f6a9891d46c5a96d19ede78a7b6bc55d7deb543bc8aed");
const getEnabled = query(getEnabled_query, "black.subscribe.enabled");
const plansMap = Object.fromEntries(plans.map((p) => [p.id, p]));
const stripePromise = loadStripe(void 0);
const getWorkspaces_query = createServerReference("e9cc590d6b3cc20debdfdcef27f0801696ac84f47188c42cb4348d0401f3eb44");
const getWorkspaces = query(getWorkspaces_query, "black.subscribe.workspaces");
const createSetupIntent_1 = createServerReference("b9560796e59097f8a98253a2d02b3214734a07b6e49708f036dd97e5d246bac6");
const createSetupIntent = createSetupIntent_1;
const bookSubscription_1 = createServerReference("38be706cea4c24fa0e7d5e1471f551f98a040532207674b92fc5e15515f82318");
const bookSubscription = bookSubscription_1;
function Failure(props) {
  const i18n = useI18n();
  return (() => {
    var _el$ = getNextElement(_tmpl$), _el$2 = _el$.firstChild, _el$4 = _el$2.firstChild, [_el$5, _co$] = getNextMarker(_el$4.nextSibling), _el$3 = _el$5.nextSibling, _el$6 = _el$3.nextSibling, [_el$7, _co$2] = getNextMarker(_el$6.nextSibling);
    insert(_el$2, () => i18n.t("black.subscribe.failurePrefix"), _el$5, _co$);
    insert(_el$2, () => props.message, _el$7, _co$2);
    return _el$;
  })();
}
function Success(props) {
  const i18n = useI18n();
  return (() => {
    var _el$8 = getNextElement(_tmpl$3), _el$9 = _el$8.firstChild, _el$0 = _el$9.nextSibling, _el$1 = _el$0.firstChild, _el$10 = _el$1.firstChild, _el$11 = _el$10.nextSibling, _el$12 = _el$1.nextSibling, _el$13 = _el$12.firstChild, _el$14 = _el$13.nextSibling, _el$15 = _el$12.nextSibling, _el$16 = _el$15.firstChild, _el$17 = _el$16.nextSibling, _el$24 = _el$15.nextSibling, _el$25 = _el$24.firstChild, _el$26 = _el$25.nextSibling, _el$27 = _el$0.nextSibling;
    insert(_el$9, () => i18n.t("black.subscribe.success.title"));
    insert(_el$10, () => i18n.t("black.subscribe.success.subscriptionPlan"));
    insert(_el$11, () => i18n.t("black.subscribe.success.planName", {
      plan: props.plan
    }));
    insert(_el$13, () => i18n.t("black.subscribe.success.amount"));
    insert(_el$14, () => i18n.t("black.subscribe.success.amountValue", {
      plan: props.plan
    }));
    insert(_el$16, () => i18n.t("black.subscribe.success.paymentMethod"));
    insert(_el$17, createComponent(Show, {
      get when() {
        return props.paymentMethodLast4;
      },
      get fallback() {
        return (() => {
          var _el$28 = getNextElement(_tmpl$4);
          insert(_el$28, () => props.paymentMethodType);
          return _el$28;
        })();
      },
      get children() {
        var _el$18 = getNextElement(_tmpl$2), _el$20 = _el$18.firstChild, [_el$21, _co$3] = getNextMarker(_el$20.nextSibling), _el$19 = _el$21.nextSibling, _el$22 = _el$19.nextSibling, [_el$23, _co$4] = getNextMarker(_el$22.nextSibling);
        insert(_el$18, () => props.paymentMethodType, _el$21, _co$3);
        insert(_el$18, () => props.paymentMethodLast4, _el$23, _co$4);
        return _el$18;
      }
    }));
    insert(_el$25, () => i18n.t("black.subscribe.success.dateJoined"));
    insert(_el$26, () => (/* @__PURE__ */ new Date()).toLocaleDateString(void 0, {
      month: "short",
      day: "numeric",
      year: "numeric"
    }));
    insert(_el$27, () => i18n.t("black.subscribe.success.chargeNotice"));
    return _el$8;
  })();
}
function IntentForm(props) {
  const i18n = useI18n();
  const stripe = useStripe();
  const elements = useElements();
  const [error, setError] = createSignal(void 0);
  const [loading, setLoading] = createSignal(false);
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!stripe() || !elements()) return;
    setLoading(true);
    setError(void 0);
    const result = await elements().submit();
    if (result.error) {
      setError(result.error.message ?? i18n.t("black.subscribe.error.generic"));
      setLoading(false);
      return;
    }
    const {
      error: confirmError,
      setupIntent
    } = await stripe().confirmSetup({
      elements: elements(),
      confirmParams: {
        expand: ["payment_method"],
        payment_method_data: {
          allow_redisplay: "always"
        }
      },
      redirect: "if_required"
    });
    if (confirmError) {
      setError(confirmError.message ?? i18n.t("black.subscribe.error.generic"));
      setLoading(false);
      return;
    }
    if (setupIntent?.status === "succeeded") {
      const pm = setupIntent.payment_method;
      await bookSubscription({
        workspaceID: props.workspaceID,
        plan: props.plan,
        paymentMethodID: pm.id,
        paymentMethodType: pm.type,
        paymentMethodLast4: pm.card?.last4
      });
      props.onSuccess({
        plan: props.plan,
        paymentMethodType: pm.type,
        paymentMethodLast4: pm.card?.last4
      });
    }
    setLoading(false);
  };
  return (() => {
    var _el$29 = getNextElement(_tmpl$6), _el$33 = _el$29.firstChild, [_el$34, _co$5] = getNextMarker(_el$33.nextSibling), _el$35 = _el$34.nextSibling, [_el$36, _co$6] = getNextMarker(_el$35.nextSibling), _el$37 = _el$36.nextSibling, [_el$38, _co$7] = getNextMarker(_el$37.nextSibling), _el$31 = _el$38.nextSibling, _el$32 = _el$31.nextSibling;
    _el$29.addEventListener("submit", handleSubmit);
    insert(_el$29, createComponent(PaymentElement, {}), _el$34, _co$5);
    insert(_el$29, createComponent(AddressElement, {
      options: {
        mode: "billing"
      }
    }), _el$36, _co$6);
    insert(_el$29, createComponent(Show, {
      get when() {
        return error();
      },
      get children() {
        var _el$30 = getNextElement(_tmpl$5);
        insert(_el$30, error);
        return _el$30;
      }
    }), _el$38, _co$7);
    insert(_el$31, (() => {
      var _c$ = memo(() => !!loading());
      return () => _c$() ? i18n.t("black.subscribe.processing") : i18n.t("black.subscribe.submit", {
        plan: props.plan
      });
    })());
    insert(_el$32, () => i18n.t("black.subscribe.form.chargeNotice"));
    createRenderEffect(() => setProperty(_el$31, "disabled", loading() || !stripe() || !elements()));
    return _el$29;
  })();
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
  const formatError = (error) => {
    if (error === formError.invalidPlan) return i18n.t("black.subscribe.error.invalidPlan");
    if (error === formError.workspaceRequired) return i18n.t("black.subscribe.error.workspaceRequired");
    if (error === formError.alreadySubscribed) return i18n.t("black.subscribe.error.alreadySubscribed");
    if (error === "Invalid plan") return i18n.t("black.subscribe.error.invalidPlan");
    if (error === "Workspace ID is required") return i18n.t("black.subscribe.error.workspaceRequired");
    if (error === "This workspace already has a subscription") return i18n.t("black.subscribe.error.alreadySubscribed");
    return error;
  };
  createEffect(() => {
    void stripePromise.then((s) => {
      if (s) setStripe(s);
    });
  });
  createEffect(() => {
    const ws = workspaces();
    if (ws?.length === 1 && !selectedWorkspace()) {
      setSelectedWorkspace(ws[0].id);
    }
  });
  createEffect(async () => {
    const id = selectedWorkspace();
    if (!id) return;
    const ws = workspaces()?.find((w) => w.id === id);
    if (ws?.billing?.subscriptionID) {
      setFailure(i18n.t("black.subscribe.error.alreadySubscribed"));
      return;
    }
    if (ws?.billing?.paymentMethodID) {
      if (!ws?.billing?.timeSubscriptionBooked) {
        await bookSubscription({
          workspaceID: id,
          plan: planData.id,
          paymentMethodID: ws.billing.paymentMethodID,
          paymentMethodType: ws.billing.paymentMethodType,
          paymentMethodLast4: ws.billing.paymentMethodLast4 ?? void 0
        });
      }
      setSuccess({
        plan: planData.id,
        paymentMethodType: ws.billing.paymentMethodType,
        paymentMethodLast4: ws.billing.paymentMethodLast4 ?? void 0
      });
      return;
    }
    const result = await createSetupIntent({
      plan,
      workspaceID: id
    });
    if (result.error) {
      setFailure(formatError(result.error));
    } else if ("clientSecret" in result) {
      setClientSecret(result.clientSecret);
    }
  });
  const {
    active,
    setActive,
    onKeyDown
  } = list_default({
    items: () => workspaces()?.map((w) => w.id) ?? [],
    initialActive: null
  });
  const handleSelectWorkspace = (id) => {
    setSelectedWorkspace(id);
  };
  let listRef;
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
      }), (() => {
        var _el$39 = getNextElement(_tmpl$1), _el$40 = _el$39.firstChild, _el$63 = _el$40.nextSibling, [_el$64, _co$10] = getNextMarker(_el$63.nextSibling), _el$56 = _el$64.nextSibling, _el$59 = _el$56.firstChild, [_el$60, _co$0] = getNextMarker(_el$59.nextSibling), _el$57 = _el$60.nextSibling, _el$61 = _el$57.nextSibling, [_el$62, _co$1] = getNextMarker(_el$61.nextSibling);
        insert(_el$40, createComponent(Switch, {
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
                return [(() => {
                  var _el$41 = getNextElement(_tmpl$7), _el$42 = _el$41.firstChild, _el$43 = _el$42.nextSibling, _el$44 = _el$43.firstChild, _el$45 = _el$44.firstChild, _el$46 = _el$45.nextSibling, [_el$47, _co$8] = getNextMarker(_el$46.nextSibling), _el$48 = _el$44.nextSibling, _el$49 = _el$48.nextSibling, _el$50 = _el$49.nextSibling, [_el$51, _co$9] = getNextMarker(_el$50.nextSibling);
                  insert(_el$42, () => i18n.t("black.subscribe.title"));
                  insert(_el$44, () => planData.id, _el$47, _co$8);
                  insert(_el$49, () => i18n.t("black.price.perMonth"));
                  insert(_el$43, createComponent(Show, {
                    get when() {
                      return planData.multiplier;
                    },
                    children: (multiplier) => (() => {
                      var _el$65 = getNextElement(_tmpl$10);
                      insert(_el$65, () => i18n.t(multiplier()));
                      return _el$65;
                    })()
                  }), _el$51, _co$9);
                  return _el$41;
                })(), getNextElement(_tmpl$8), (() => {
                  var _el$53 = getNextElement(_tmpl$9);
                  insert(_el$53, () => i18n.t("black.subscribe.paymentMethod"));
                  return _el$53;
                })(), createComponent(Show, {
                  get when() {
                    return memo(() => !!(clientSecret() && selectedWorkspace()))() && stripe();
                  },
                  get fallback() {
                    return (() => {
                      var _el$66 = getNextElement(_tmpl$11), _el$67 = _el$66.firstChild;
                      insert(_el$67, (() => {
                        var _c$2 = memo(() => !!selectedWorkspace());
                        return () => _c$2() ? i18n.t("black.subscribe.loadingPaymentForm") : i18n.t("black.subscribe.selectWorkspaceToContinue");
                      })());
                      return _el$66;
                    })();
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
        }));
        insert(_el$39, createComponent(Modal, {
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
            var _el$54 = getNextElement(_tmpl$0), _el$55 = _el$54.firstChild;
            _el$55.$$keydown = (e) => {
              if (e.key === "Enter" && active()) {
                handleSelectWorkspace(active());
              } else {
                onKeyDown(e);
              }
            };
            var _ref$ = listRef;
            typeof _ref$ === "function" ? use(_ref$, _el$55) : listRef = _el$55;
            insert(_el$55, createComponent(For, {
              get each() {
                return workspaces();
              },
              children: (workspace) => (() => {
                var _el$68 = getNextElement(_tmpl$12), _el$69 = _el$68.firstChild, _el$70 = _el$69.nextSibling;
                _el$68.$$click = () => handleSelectWorkspace(workspace.id);
                _el$68.addEventListener("mouseenter", () => setActive(workspace.id));
                insert(_el$70, () => workspace.name || workspace.slug);
                createRenderEffect(() => setAttribute(_el$68, "data-active", active() === workspace.id));
                runHydrationEvents();
                return _el$68;
              })()
            }));
            runHydrationEvents();
            return _el$54;
          }
        }), _el$64, _co$10);
        insert(_el$56, () => i18n.t("black.finePrint.beforeTerms"), _el$60, _co$0);
        insert(_el$56, createComponent(A, {
          get href() {
            return language.route("/legal/terms-of-service");
          },
          get children() {
            return i18n.t("black.finePrint.terms");
          }
        }), _el$62, _co$1);
        return _el$39;
      })()];
    }
  });
}
delegateEvents(["keydown", "click"]);
export {
  BlackSubscribe as default
};
