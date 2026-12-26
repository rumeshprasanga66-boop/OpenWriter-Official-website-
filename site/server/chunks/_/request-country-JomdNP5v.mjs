const MUSE_SPARK_BLOCKED_COUNTRIES = /* @__PURE__ */ new Set(["AD", "AF", "AT", "AU", "BE", "BG", "BR", "BY", "CA", "CH", "CN", "CU", "CY", "CZ", "DE", "DK", "EE", "EH", "ER", "ES", "ET", "FI", "FR", "GB", "GR", "HK", "HR", "HT", "HU", "IE", "IQ", "IR", "IS", "IT", "KH", "KP", "KR", "LI", "LT", "LU", "LV", "LY", "MC", "MM", "MO", "MT", "NI", "NL", "NO", "PK", "PL", "PT", "RO", "RU", "SE", "SI", "SK", "SM", "SO", "SY", "VA", "VE"]);
function countryFromRequest(request) {
  if (!request) return void 0;
  const cloudflareRequest = request;
  return cloudflareRequest.cf?.country ?? request.headers.get("cf-ipcountry") ?? void 0;
}
function isModelCountryRestricted(model, country) {
  return model === "muse-spark-1.2-contributor" && country !== void 0 && MUSE_SPARK_BLOCKED_COUNTRIES.has(country.toUpperCase());
}
export {
  countryFromRequest as c,
  isModelCountryRestricted as i
};
