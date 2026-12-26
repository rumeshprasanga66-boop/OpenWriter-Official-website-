import { c as createServerReference } from "./server-fns-runtime-B1yRqhZT.mjs";
import { g as getActor, u as useAuthSession } from "./auth-CM5HiQLR.mjs";
import { w as withActor } from "./auth.withActor-DqiL5wyX.mjs";
import { aU as Database, aQ as BillingTable, ff as eq, bb as Resource, bl as WorkspaceTable, bk as UserTable, ex as and, fL as isNull, aN as Actor, aP as Billing } from "./entry-server.mjs";
import { f as formError } from "./form-error-DkPInooP.mjs";
import { r as redirect } from "./response-BxH_sred.mjs";
import "node:process";
import "./pkce.mjs";
import "node:buffer";
import "../../index.mjs";
import "node:async_hooks";
import "cloudflare:workers";
import "node:util";
const getEnabled_query = createServerReference(async () => {
  return Resource.App.stage !== "production";
}, "69bfe1093b0f601cc15f6a9891d46c5a96d19ede78a7b6bc55d7deb543bc8aed");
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
const createSetupIntent_1 = createServerReference(async (input) => {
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
const bookSubscription_1 = createServerReference(async (input) => {
  return withActor(() => Database.use((tx) => tx.update(BillingTable).set({
    paymentMethodID: input.paymentMethodID,
    paymentMethodType: input.paymentMethodType,
    paymentMethodLast4: input.paymentMethodLast4,
    subscriptionPlan: input.plan,
    timeSubscriptionBooked: /* @__PURE__ */ new Date()
  }).where(eq(BillingTable.workspaceID, input.workspaceID))), input.workspaceID);
}, "38be706cea4c24fa0e7d5e1471f551f98a040532207674b92fc5e15515f82318");
export {
  bookSubscription_1,
  createSetupIntent_1,
  getEnabled_query,
  getWorkspaces_query
};
