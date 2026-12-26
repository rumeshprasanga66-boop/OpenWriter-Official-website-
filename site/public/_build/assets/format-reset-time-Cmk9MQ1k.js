const liteResetTimeKeys = {
  day: "workspace.lite.time.day",
  days: "workspace.lite.time.days",
  hour: "workspace.lite.time.hour",
  hours: "workspace.lite.time.hours",
  minute: "workspace.lite.time.minute",
  minutes: "workspace.lite.time.minutes",
  fewSeconds: "workspace.lite.time.fewSeconds"
};
const blackResetTimeKeys = {
  day: "workspace.black.time.day",
  days: "workspace.black.time.days",
  hour: "workspace.black.time.hour",
  hours: "workspace.black.time.hours",
  minute: "workspace.black.time.minute",
  minutes: "workspace.black.time.minutes",
  fewSeconds: "workspace.black.time.fewSeconds"
};
function formatResetTime(seconds, i18n, keys) {
  const days = Math.floor(seconds / 86400);
  if (days >= 1) {
    const hours2 = Math.floor(seconds % 86400 / 3600);
    return `${days} ${days === 1 ? i18n.t(keys.day) : i18n.t(keys.days)} ${hours2} ${hours2 === 1 ? i18n.t(keys.hour) : i18n.t(keys.hours)}`;
  }
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor(seconds % 3600 / 60);
  if (hours >= 1) return `${hours} ${hours === 1 ? i18n.t(keys.hour) : i18n.t(keys.hours)} ${minutes} ${minutes === 1 ? i18n.t(keys.minute) : i18n.t(keys.minutes)}`;
  if (minutes === 0) return i18n.t(keys.fewSeconds);
  return `${minutes} ${minutes === 1 ? i18n.t(keys.minute) : i18n.t(keys.minutes)}`;
}
export {
  blackResetTimeKeys as b,
  formatResetTime as f,
  liteResetTimeKeys as l
};
