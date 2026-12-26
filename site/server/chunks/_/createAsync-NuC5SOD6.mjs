import { eU as createResource, eF as catchError, hi as untrack } from "./entry-server.mjs";
function createAsync(fn, options) {
  let resource;
  let prev = () => !resource || resource.state === "unresolved" ? void 0 : resource.latest;
  [resource] = createResource(() => subFetch(fn, catchError(() => untrack(prev), () => void 0)), (v) => v, options);
  const resultAccessor = () => resource();
  Object.defineProperty(resultAccessor, "latest", {
    get() {
      return resource.latest;
    }
  });
  return resultAccessor;
}
function subFetch(fn, prev) {
  return fn(prev);
}
export {
  createAsync as c
};
