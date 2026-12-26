import { hr as useParams, hn as useI18n, ho as useLanguage, gR as ssr, fg as escape, eO as createComponent, gU as ssrHydrationKey, bc as Show, gS as ssrAttribute, hk as useAction, hv as useSubmission, eV as createSignal, eS as createMemo, aX as For, ew as action, fq as getRequestEvent, ba as Referral, gW as ssrStyleProperty, gv as query, eT as createReferralFromCookie } from "./entry-server.mjs";
import { m as IconGo, e as IconCheck, i as IconCopy } from "./icon-jPXYW3P4.mjs";
import { c as createServerReference } from "./server-fns-runtime-B1yRqhZT.mjs";
import { w as withActor } from "./auth.withActor-DqiL5wyX.mjs";
import { M as Modal } from "./modal-BwNBoo2q.mjs";
import { f as formatResetTime, l as liteResetTimeKeys } from "./format-reset-time-Cmk9MQ1k.mjs";
import { L as LiteSection, q as queryLiteSubscription } from "./go-referral-CQAc7OOu.mjs";
import { j as json } from "./response-BxH_sred.mjs";
import { c as createAsync } from "./createAsync-NuC5SOD6.mjs";
import "node:buffer";
import "../../index.mjs";
import "node:process";
import "node:async_hooks";
import "cloudflare:workers";
import "node:util";
import "./auth-CM5HiQLR.mjs";
import "./pkce.mjs";
import "./index-CW0XzkQI.mjs";
import "./U42ECMND-CpGP6a5I.mjs";
import "./workspace-ugMCZSWg.mjs";
import "./common-Nu0zwS-I.mjs";
import "./form-error-DkPInooP.mjs";
import "./request-country-JomdNP5v.mjs";
var _tmpl$$1 = ["<div", ' data-slot="invite-link-box"><div><code', ">", '</code><button type="button">', "</button></div></div>"], _tmpl$2$1 = ["<div", ' data-slot="section-title"><h2>', "</h2><p>", "</p></div>"], _tmpl$3 = ["<div", ' data-component="go-referral-overview"><!--$-->', '<!--/--><div data-slot="instructions"><ol><li>', "</li><li>", "</li><li>", "</li></ol></div></div>"], _tmpl$4 = ["<div", ' data-slot="referrals-table"><table data-slot="referrals-table-element"><thead><tr><th>', "</th><th>", "</th><th>", "</th><th></th></tr></thead><tbody>", "</tbody></table></div>"], _tmpl$5 = ["<section", ' data-component="go-referral-section"><!--$-->', "<!--/--><!--$-->", "<!--/--></section>"], _tmpl$6 = ["<div", ' data-component="go-credit-confirm"><p>', "</p><!--$-->", '<!--/--><div data-slot="modal-actions"><button type="button">', '</button><button type="button" data-color="primary"', ">", "</button></div></div>"], _tmpl$7 = ["<tr", '><td data-slot="referral-amount">', '</td><td data-slot="referral-source">', '</td><td data-slot="referral-date"', ">", '</td><td data-slot="referral-action"><button type="button"', ">", "</button></td></tr>"], _tmpl$8 = ["<div", ' data-slot="usage-preview"><!--$-->', "<!--/--><!--$-->", "<!--/--><!--$-->", "<!--/--></div>"], _tmpl$9 = ["<div", ' data-slot="usage-preview-item"><div data-slot="usage-preview-header"><span data-slot="usage-preview-label">', '</span><span data-slot="usage-preview-value"><span><!--$-->', '<!--/-->%</span><span aria-hidden="true">-&gt;</span><span data-slot="usage-preview-after-value"><!--$-->', '<!--/-->%</span></span></div><div data-slot="usage-preview-progress"><div data-slot="usage-preview-before" style="', '"></div><div data-slot="usage-preview-after" style="', '"></div></div><span data-slot="usage-preview-reset"><!--$-->', "<!--/--> <!--$-->", "<!--/--></span></div>"];
const emptyUsagePreview = {
  rollingUsage: {
    beforePercent: 0,
    afterPercent: 0,
    resetInSec: 0
  },
  weeklyUsage: {
    beforePercent: 0,
    afterPercent: 0,
    resetInSec: 0
  },
  monthlyUsage: {
    beforePercent: 0,
    afterPercent: 0,
    resetInSec: 0
  }
};
const queryGoReferral_query = createServerReference(async (workspaceID) => {
  return withActor(async () => {
    await createReferralFromCookie();
    return Referral.summary();
  }, workspaceID);
}, "2a0b2fef5fd2ec9eff0cb5d4955e4ada4eece21fac85591ed4c09630168d4844");
const queryGoReferral = query(queryGoReferral_query, "go.referral.get");
const queryGoReferralUsagePreview_query = createServerReference(async (workspaceID, referralID) => {
  if (!referralID) return null;
  return withActor(() => Referral.usagePreview({
    referralID
  }), workspaceID);
}, "46625df0aecf05f270f7ae4612cde374d11350c8abaf8649027572228b8af150");
const queryGoReferralUsagePreview = query(queryGoReferralUsagePreview_query, "go.referral.usagePreview");
const applyGoReferralReward_action = createServerReference(async (workspaceID, referralID) => {
  return json(await withActor(() => Referral.applyReward({
    referralID
  }), workspaceID), {
    revalidate: [queryGoReferral.key, queryGoReferralUsagePreview.key, queryLiteSubscription.key]
  });
}, "f386778c1b78eade3e6acff87c9284e02fcd86826463c080526143c4fe8fff23");
const applyGoReferralReward = action(applyGoReferralReward_action, "go.referral.reward.apply");
function currentUsagePreview(usage) {
  return {
    beforePercent: usage.usagePercent,
    afterPercent: usage.usagePercent,
    resetInSec: usage.resetInSec
  };
}
function formatCurrency(amount) {
  if (amount % 100 === 0) return `$${amount / 100}`;
  return `$${(amount / 100).toFixed(2)}`;
}
function formatDate(value, locale) {
  return new Intl.DateTimeFormat(locale, {
    month: "short",
    day: "numeric",
    year: "numeric"
  }).format(new Date(value));
}
function rewardDescriptionKey(source) {
  if (source === "invitee") return "workspace.referral.reward.description.invitee";
  return "workspace.referral.reward.description.inviter";
}
function rewardActionKey(reward, hasActiveGo) {
  if (reward.status === "applied") return "workspace.referral.reward.action.applied";
  if (reward.status === "pending" && reward.source === "inviter") return "workspace.referral.reward.source.pendingInviter";
  if (reward.status === "pending" || !hasActiveGo) return "workspace.referral.reward.action.subscribeUnlock";
  return "workspace.referral.reward.action.view";
}
function CopyInviteLink(props) {
  const i18n = useI18n();
  const [copied, setCopied] = createSignal(false);
  const event = getRequestEvent();
  const origin = event ? new URL(event.request.url).origin : typeof window === "object" ? window.location.origin : void 0;
  const inviteUrl = createMemo(() => {
    const path = `/go?ref=${props.summary.referralCode}`;
    if (!origin) return path;
    return new URL(path, origin).toString();
  });
  return ssr(_tmpl$$1, ssrHydrationKey(), ssrAttribute("title", escape(inviteUrl(), true), false), escape(inviteUrl()), escape(createComponent(Show, {
    get when() {
      return copied();
    },
    get fallback() {
      return [createComponent(IconCopy, {
        style: {
          width: "16px",
          height: "16px"
        }
      }), " ", i18n.t("workspace.referral.copyLink")];
    },
    get children() {
      return [createComponent(IconCheck, {
        style: {
          width: "16px",
          height: "16px"
        }
      }), " ", i18n.t("workspace.referral.copied")];
    }
  })));
}
function GoReferralSection(props) {
  const i18n = useI18n();
  const language = useLanguage();
  useAction(applyGoReferralReward);
  const submission = useSubmission(applyGoReferralReward);
  const [selected, setSelected] = createSignal();
  const [preview, setPreview] = createSignal();
  const displayPreview = createMemo(() => {
    const loaded = preview();
    if (loaded) return loaded;
    const current = props.lite;
    if (!current) return emptyUsagePreview;
    return {
      rollingUsage: currentUsagePreview(current.rollingUsage),
      weeklyUsage: currentUsagePreview(current.weeklyUsage),
      monthlyUsage: currentUsagePreview(current.monthlyUsage)
    };
  });
  return [createComponent(Show, {
    get when() {
      return props.lite || props.summary.hasReferral;
    },
    get children() {
      return ssr(_tmpl$5, ssrHydrationKey(), escape(createComponent(Show, {
        get when() {
          return props.lite;
        },
        get children() {
          return [ssr(_tmpl$2$1, ssrHydrationKey(), escape(i18n.t("workspace.referral.overview.title")), escape(i18n.t("workspace.referral.overview.subtitle"))), ssr(_tmpl$3, ssrHydrationKey(), escape(createComponent(CopyInviteLink, {
            get summary() {
              return props.summary;
            }
          })), escape(i18n.t("workspace.referral.instructions.share")), escape(i18n.t("workspace.referral.instructions.subscribe")), escape(i18n.t("workspace.referral.instructions.claim")))];
        }
      })), escape(createComponent(Show, {
        get when() {
          return props.summary.hasReferral;
        },
        get children() {
          return [ssr(_tmpl$2$1, ssrHydrationKey(), escape(i18n.t("workspace.referral.rewards.title")), escape(i18n.t("workspace.referral.rewards.description"))), ssr(_tmpl$4, ssrHydrationKey(), escape(i18n.t("workspace.referral.table.reward")), escape(i18n.t("workspace.referral.table.referral")), escape(i18n.t("workspace.referral.table.date")), escape(createComponent(For, {
            get each() {
              return props.summary.rewards;
            },
            children: (reward) => {
              const earnedAt = () => formatDate(reward.timeCreated, language.tag(language.locale()));
              return ssr(_tmpl$7, ssrHydrationKey() + ssrAttribute("data-status", escape(reward.status, true), false) + ssrAttribute("data-source", escape(reward.source, true), false), escape(formatCurrency(reward.amount)), escape(i18n.t(rewardDescriptionKey(reward.source), {
                email: reward.email ?? ""
              })), ssrAttribute("title", escape(earnedAt(), true), false), escape(earnedAt()), ssrAttribute("disabled", reward.status !== "available" || !props.lite || submission.pending, true), escape(i18n.t(rewardActionKey(reward, !!props.lite))));
            }
          })))];
        }
      })));
    }
  }), createComponent(Modal, {
    get open() {
      return !!selected();
    },
    onClose: () => setSelected(void 0),
    get title() {
      return i18n.t("workspace.referral.apply.confirmTitle");
    },
    get children() {
      return ssr(_tmpl$6, ssrHydrationKey(), escape(i18n.t("workspace.referral.apply.confirmBody", {
        amount: formatCurrency(selected()?.amount ?? 0)
      })), escape(createComponent(GoReferralUsagePreview, {
        get preview() {
          return displayPreview();
        }
      })), escape(i18n.t("common.cancel")), ssrAttribute("disabled", submission.pending, true), submission.pending ? escape(i18n.t("workspace.lite.loading")) : escape(i18n.t("workspace.referral.apply.confirmAction")));
    }
  })];
}
function GoReferralUsagePreview(props) {
  const i18n = useI18n();
  return ssr(_tmpl$8, ssrHydrationKey(), escape(createComponent(GoReferralUsagePreviewRow, {
    get label() {
      return i18n.t("workspace.lite.subscription.rollingUsage");
    },
    get usage() {
      return props.preview.rollingUsage;
    }
  })), escape(createComponent(GoReferralUsagePreviewRow, {
    get label() {
      return i18n.t("workspace.lite.subscription.weeklyUsage");
    },
    get usage() {
      return props.preview.weeklyUsage;
    }
  })), escape(createComponent(GoReferralUsagePreviewRow, {
    get label() {
      return i18n.t("workspace.lite.subscription.monthlyUsage");
    },
    get usage() {
      return props.preview.monthlyUsage;
    }
  })));
}
function GoReferralUsagePreviewRow(props) {
  const i18n = useI18n();
  return ssr(_tmpl$9, ssrHydrationKey(), escape(props.label), escape(props.usage.beforePercent), escape(props.usage.afterPercent), ssrStyleProperty("width:", `${escape(props.usage.beforePercent, true)}%`), ssrStyleProperty("width:", `${escape(props.usage.afterPercent, true)}%`), escape(i18n.t("workspace.lite.subscription.resetsIn")), escape(formatResetTime(props.usage.resetInSec, i18n, liteResetTimeKeys)));
}
var _tmpl$ = ["<div", ' data-page="workspace-[id]"><section data-component="header-section"><!--$-->', "<!--/--><p><span><!--$-->", '<!--/--> <a target="_blank"', ">", '</a>.</span></p></section><div data-slot="sections"><!--$-->', "<!--/--><!--$-->", "<!--/--></div></div>"], _tmpl$2 = ["<section", ">", "</section>"];
const id$$ = "src/routes/workspace/[id]/go/index.tsx?pick=default&pick=$css";
function index() {
  const params = useParams();
  const i18n = useI18n();
  const language = useLanguage();
  const referral = createAsync(() => queryGoReferral(params.id));
  const lite = createAsync(() => queryLiteSubscription(params.id));
  return ssr(_tmpl$, ssrHydrationKey(), escape(createComponent(IconGo, {})), escape(i18n.t("workspace.lite.banner.beforeLink")), ssrAttribute("href", escape(language.route("/docs/go"), true), false), escape(i18n.t("common.learnMore")), escape(createComponent(LiteSection, {
    get lite() {
      return lite();
    }
  })), escape(createComponent(Show, {
    get when() {
      return referral();
    },
    get fallback() {
      return ssr(_tmpl$2, ssrHydrationKey(), escape(i18n.t("workspace.lite.loading")));
    },
    children: (summary) => createComponent(GoReferralSection, {
      get workspaceID() {
        return params.id;
      },
      get summary() {
        return summary();
      },
      get lite() {
        return lite();
      }
    })
  })));
}
export {
  index as default,
  id$$
};
