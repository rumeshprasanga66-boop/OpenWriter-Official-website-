import { cZ as _enum, fl as fn, aN as Actor, aZ as Identifier, aU as Database, aM as AccountTable, ex as and, fL as isNull, ff as eq, bl as WorkspaceTable, bk as UserTable, aQ as BillingTable, a_ as Key, gd as object, gY as string, eE as boolean, ez as array, gQ as sql, et as _void } from "./entry-server.mjs";
var Workspace;
((Workspace2) => {
  Workspace2.Region = _enum(["us", "eu", "sg", "cn"]);
  Workspace2.create = fn(object({
    name: string().min(1)
  }), async ({
    name
  }) => {
    const account = Actor.assert("account");
    const workspaceID = Identifier.create("workspace");
    const userID = Identifier.create("user");
    await Database.transaction(async (tx) => {
      const active = await tx.select({
        id: AccountTable.id
      }).from(AccountTable).where(and(eq(AccountTable.id, account.properties.accountID), isNull(AccountTable.timeDeleted))).then((rows) => rows[0]);
      if (!active) throw new Error("Account is not active");
      await tx.insert(WorkspaceTable).values({
        id: workspaceID,
        name
      });
      await tx.insert(UserTable).values({
        workspaceID,
        id: userID,
        accountID: account.properties.accountID,
        name: "",
        role: "admin"
      });
      await tx.insert(BillingTable).values({
        workspaceID,
        id: Identifier.create("billing"),
        balance: 0
      });
    });
    await Actor.provide("system", {
      workspaceID
    }, () => Key.create({
      userID,
      name: "Default API Key"
    }));
    return workspaceID;
  });
  Workspace2.update = fn(object({
    name: string().min(1).max(255).optional(),
    region: array(Workspace2.Region).min(1).optional(),
    allow_training: boolean().optional()
  }), async (input) => {
    Actor.assertAdmin();
    const workspaceID = Actor.workspace();
    return await Database.use((tx) => tx.update(WorkspaceTable).set({
      ..."name" in input ? {
        name: input.name
      } : {},
      ..."region" in input ? {
        region: input.region
      } : {},
      ..."allow_training" in input ? {
        allow_training: input.allow_training
      } : {}
    }).where(eq(WorkspaceTable.id, workspaceID)));
  });
  Workspace2.setDefaultRegion = fn(object({
    country: string().optional()
  }), async (input) => {
    const region = input.country?.toUpperCase() === "CN" ? ["us", "eu", "sg", "cn"] : ["us", "eu", "sg"];
    await Database.use((tx) => tx.update(WorkspaceTable).set({
      region
    }).where(and(eq(WorkspaceTable.id, Actor.workspace()), isNull(WorkspaceTable.region))));
    return region;
  });
  Workspace2.remove = fn(_void(), async () => {
    await Database.use((tx) => tx.update(WorkspaceTable).set({
      timeDeleted: sql`now()`
    }).where(eq(WorkspaceTable.id, Actor.workspace())));
  });
})(Workspace || (Workspace = {}));
export {
  Workspace as W
};
