import { fl as fn, aU as Database, ex as and, fL as isNull, ff as eq, aN as Actor, et as _void, aZ as Identifier, gd as object, gY as string } from "./entry-server.mjs";
import { P as ProviderTable } from "./provider.sql-mH1aqrDS.mjs";
var Provider;
((Provider2) => {
  Provider2.list = fn(_void(), () => Database.use((tx) => tx.select().from(ProviderTable).where(and(eq(ProviderTable.workspaceID, Actor.workspace()), isNull(ProviderTable.timeDeleted)))));
  Provider2.create = fn(object({
    provider: string().min(1).max(64),
    credentials: string()
  }), async ({
    provider,
    credentials
  }) => {
    Actor.assertAdmin();
    return Database.use((tx) => tx.insert(ProviderTable).values({
      id: Identifier.create("provider"),
      workspaceID: Actor.workspace(),
      provider,
      credentials
    }).onDuplicateKeyUpdate({
      set: {
        credentials,
        timeDeleted: null
      }
    }));
  });
  Provider2.remove = fn(object({
    provider: string()
  }), async ({
    provider
  }) => {
    Actor.assertAdmin();
    return Database.use((tx) => tx.delete(ProviderTable).where(and(eq(ProviderTable.provider, provider), eq(ProviderTable.workspaceID, Actor.workspace()))));
  });
})(Provider || (Provider = {}));
export {
  Provider as P
};
