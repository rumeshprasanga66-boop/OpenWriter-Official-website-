import { z } from "./external.mjs";
import { bb as Resource, fl as fn, aU as Database, aZ as Identifier, aM as AccountTable, gd as object, gY as string, aO as AuthTable, ff as eq, ex as and, bk as UserTable, a$ as KeyTable, gQ as sql, fC as inArray, aS as CouponTable, f8 as email } from "./entry-server.mjs";
import { s as safeEqual } from "./crypto-Cxbn_fpY.mjs";
import "node:buffer";
import "../../index.mjs";
import "node:process";
import "node:async_hooks";
import "cloudflare:workers";
import "node:util";
import "node:crypto";
var Account;
((Account2) => {
  Account2.create = fn(object({
    id: string().optional()
  }), async (input) => Database.use(async (tx) => {
    const id = input.id ?? Identifier.create("account");
    await tx.insert(AccountTable).values({
      id
    });
    return id;
  }));
  Account2.remove = fn(email(), async (email2) => {
    await Database.transaction(async (tx) => {
      const account = await tx.select({
        id: AccountTable.id
      }).from(AuthTable).innerJoin(AccountTable, eq(AccountTable.id, AuthTable.accountID)).where(and(eq(AuthTable.provider, "email"), eq(AuthTable.subject, email2))).then((rows) => rows[0]);
      if (!account) throw new Error("Account not found");
      const emails = await tx.select({
        email: AuthTable.subject
      }).from(AuthTable).where(and(eq(AuthTable.accountID, account.id), eq(AuthTable.provider, "email")));
      const users = await tx.select({
        id: UserTable.id
      }).from(UserTable).where(eq(UserTable.accountID, account.id));
      if (users.length > 0) {
        await tx.update(KeyTable).set({
          timeDeleted: sql`now()`
        }).where(inArray(KeyTable.userID, users.map((user) => user.id)));
      }
      await tx.update(UserTable).set({
        accountID: null,
        email: null,
        name: "",
        timeDeleted: sql`now()`
      }).where(eq(UserTable.accountID, account.id));
      if (emails.length > 0) {
        await tx.delete(CouponTable).where(inArray(CouponTable.email, emails.map((row) => row.email)));
      }
      await tx.delete(AuthTable).where(eq(AuthTable.accountID, account.id));
      await tx.update(AccountTable).set({
        timeDeleted: sql`now()`
      }).where(eq(AccountTable.id, account.id));
    });
  });
  Account2.fromID = fn(string(), async (id) => Database.use((tx) => tx.select().from(AccountTable).where(eq(AccountTable.id, id)).then((rows) => rows[0])));
})(Account || (Account = {}));
const Body = z.object({
  email: z.email()
});
async function DELETE(event) {
  if (!safeEqual(event.request.headers.get("authorization") ?? "", `Bearer ${Resource.SUPPORT_API_KEY.value}`)) {
    return Response.json({
      error: "Unauthorized"
    }, {
      status: 401
    });
  }
  const body = Body.safeParse(await event.request.json().catch(() => void 0));
  if (!body.success) {
    return Response.json({
      error: "Invalid request",
      issues: body.error.issues
    }, {
      status: 400
    });
  }
  return Account.remove(body.data.email).then(() => Response.json({
    success: true,
    message: "Account deleted"
  })).catch((error) => Response.json({
    error: error instanceof Error ? error.message : String(error)
  }, {
    status: 400
  }));
}
export {
  DELETE
};
