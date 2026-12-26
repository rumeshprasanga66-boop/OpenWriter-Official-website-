import { timingSafeEqual } from "node:crypto";
function safeEqual(a, b) {
  const encoder = new TextEncoder();
  const aBytes = encoder.encode(a);
  const bBytes = encoder.encode(b);
  return aBytes.length === bBytes.length && timingSafeEqual(aBytes, bBytes);
}
export {
  safeEqual as s
};
