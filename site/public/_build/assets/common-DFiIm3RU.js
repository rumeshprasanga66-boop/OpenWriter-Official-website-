import { a as createServerReference } from "./server-runtime-Mfs0mq9h.js";
import { q as query } from "./query-BzeN8g1a.js";
import { a as action } from "./action-CqPuzXS5.js";
function formatDateForTable(date) {
  const options = {
    day: "numeric",
    month: "short",
    hour: "numeric",
    minute: "2-digit",
    hour12: true
  };
  return date.toLocaleDateString(void 0, options).replace(",", ",");
}
function formatDateUTC(date) {
  const options = {
    weekday: "short",
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
    second: "2-digit",
    timeZoneName: "short",
    timeZone: "UTC"
  };
  return date.toLocaleDateString(void 0, options);
}
function formatBalance(amount) {
  const balance = ((amount ?? 0) / 1e8).toFixed(2);
  return balance === "-0.00" ? "0.00" : balance;
}
createServerReference("9fdbb6999ed40a8d6d01af29d64df329cef4fb630829438ec5c4a32574887c4d");
const querySessionInfo_query = createServerReference("9bc4808361cdaee17059a8d3822b36ee8c9a0d93f1adc289fa1926998e3c9768");
const querySessionInfo = query(querySessionInfo_query, "session.get");
const createCheckoutUrl_action = createServerReference("044c805275dba47405a8cc91ab522f37862ccbd134d4a81608551df2ebf34ec6");
const createCheckoutUrl = action(createCheckoutUrl_action, "checkoutUrl");
const queryBillingInfo_query = createServerReference("c83b78a614689c38ebee981f9b39a8b377716db85c1fd7dbab604adc02d3313d");
const queryBillingInfo = query(queryBillingInfo_query, "billing.get");
export {
  formatDateForTable as a,
  formatDateUTC as b,
  createCheckoutUrl as c,
  querySessionInfo as d,
  formatBalance as f,
  queryBillingInfo as q
};
