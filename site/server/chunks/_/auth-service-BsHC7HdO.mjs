import process from "node:process";
import { t as crypto$1, d as JOSENotSupported, f as JWEInvalid, G as isCryptoKey, F as invalidKeyInput, W as types, n as checkEncCryptoKey, r as concat, e as JWEDecryptionFailed, Y as uint64be, X as uint32be, N as lengthAndInput, y as encoder$1, s as concatKdf, x as encode, Q as p2s, o as checkKeyLength, p as checkKeyType, P as normalize, u as decode, K as isObject, C as importJWK, w as decoder, H as isDisjoint, Z as validateCrit, J as JOSEAlgNotAllowed, T as toPKCS8, V as toSPKI, B as getCryptoKey$2, S as subtleDsa, j as JWSInvalid, q as checkKeyTypeWithJwk, z as epoch, R as secs, l as JWTInvalid, E as importSPKI, D as importPKCS8, _ as validatePKCE, M as MissingParameterError, U as UnauthorizedClientError, L as jwtVerify, m as UnknownStateError, O as OauthError } from "./pkce.mjs";
import { existsSync, readFileSync } from "node:fs";
import { writeFile } from "node:fs/promises";
import { Buffer } from "node:buffer";
import { timingSafeEqual as timingSafeEqual$1, scrypt, randomBytes } from "node:crypto";
import { gd as object, eE as boolean, gY as string } from "./entry-server.mjs";
const random = crypto$1.getRandomValues.bind(crypto$1);
function bitLength$1(alg) {
  switch (alg) {
    case "A128GCM":
    case "A128GCMKW":
    case "A192GCM":
    case "A192GCMKW":
    case "A256GCM":
    case "A256GCMKW":
      return 96;
    case "A128CBC-HS256":
    case "A192CBC-HS384":
    case "A256CBC-HS512":
      return 128;
    default:
      throw new JOSENotSupported(`Unsupported JWE Algorithm: ${alg}`);
  }
}
const generateIv = (alg) => random(new Uint8Array(bitLength$1(alg) >> 3));
const checkIvLength = (enc, iv) => {
  if (iv.length << 3 !== bitLength$1(enc)) {
    throw new JWEInvalid("Invalid Initialization Vector length");
  }
};
const checkCekLength = (cek, expected) => {
  const actual = cek.byteLength << 3;
  if (actual !== expected) {
    throw new JWEInvalid(`Invalid Content Encryption Key length. Expected ${expected} bits, got ${actual} bits`);
  }
};
const timingSafeEqual = (a, b) => {
  if (!(a instanceof Uint8Array)) {
    throw new TypeError("First argument must be a buffer");
  }
  if (!(b instanceof Uint8Array)) {
    throw new TypeError("Second argument must be a buffer");
  }
  if (a.length !== b.length) {
    throw new TypeError("Input buffers must have the same length");
  }
  const len = a.length;
  let out = 0;
  let i = -1;
  while (++i < len) {
    out |= a[i] ^ b[i];
  }
  return out === 0;
};
async function cbcDecrypt(enc, cek, ciphertext, iv, tag, aad) {
  if (!(cek instanceof Uint8Array)) {
    throw new TypeError(invalidKeyInput(cek, "Uint8Array"));
  }
  const keySize = parseInt(enc.slice(1, 4), 10);
  const encKey = await crypto$1.subtle.importKey("raw", cek.subarray(keySize >> 3), "AES-CBC", false, ["decrypt"]);
  const macKey = await crypto$1.subtle.importKey("raw", cek.subarray(0, keySize >> 3), {
    hash: `SHA-${keySize << 1}`,
    name: "HMAC"
  }, false, ["sign"]);
  const macData = concat(aad, iv, ciphertext, uint64be(aad.length << 3));
  const expectedTag = new Uint8Array((await crypto$1.subtle.sign("HMAC", macKey, macData)).slice(0, keySize >> 3));
  let macCheckPassed;
  try {
    macCheckPassed = timingSafeEqual(tag, expectedTag);
  } catch {
  }
  if (!macCheckPassed) {
    throw new JWEDecryptionFailed();
  }
  let plaintext;
  try {
    plaintext = new Uint8Array(await crypto$1.subtle.decrypt({
      iv,
      name: "AES-CBC"
    }, encKey, ciphertext));
  } catch {
  }
  if (!plaintext) {
    throw new JWEDecryptionFailed();
  }
  return plaintext;
}
async function gcmDecrypt(enc, cek, ciphertext, iv, tag, aad) {
  let encKey;
  if (cek instanceof Uint8Array) {
    encKey = await crypto$1.subtle.importKey("raw", cek, "AES-GCM", false, ["decrypt"]);
  } else {
    checkEncCryptoKey(cek, enc, "decrypt");
    encKey = cek;
  }
  try {
    return new Uint8Array(await crypto$1.subtle.decrypt({
      additionalData: aad,
      iv,
      name: "AES-GCM",
      tagLength: 128
    }, encKey, concat(ciphertext, tag)));
  } catch {
    throw new JWEDecryptionFailed();
  }
}
const decrypt$2 = async (enc, cek, ciphertext, iv, tag, aad) => {
  if (!isCryptoKey(cek) && !(cek instanceof Uint8Array)) {
    throw new TypeError(invalidKeyInput(cek, ...types, "Uint8Array"));
  }
  if (!iv) {
    throw new JWEInvalid("JWE Initialization Vector missing");
  }
  if (!tag) {
    throw new JWEInvalid("JWE Authentication Tag missing");
  }
  checkIvLength(enc, iv);
  switch (enc) {
    case "A128CBC-HS256":
    case "A192CBC-HS384":
    case "A256CBC-HS512":
      if (cek instanceof Uint8Array) checkCekLength(cek, parseInt(enc.slice(-3), 10));
      return cbcDecrypt(enc, cek, ciphertext, iv, tag, aad);
    case "A128GCM":
    case "A192GCM":
    case "A256GCM":
      if (cek instanceof Uint8Array) checkCekLength(cek, parseInt(enc.slice(1, 4), 10));
      return gcmDecrypt(enc, cek, ciphertext, iv, tag, aad);
    default:
      throw new JOSENotSupported("Unsupported JWE Content Encryption Algorithm");
  }
};
const bogusWebCrypto = [{
  hash: "SHA-256",
  name: "HMAC"
}, true, ["sign"]];
function checkKeySize(key, alg) {
  if (key.algorithm.length !== parseInt(alg.slice(1, 4), 10)) {
    throw new TypeError(`Invalid key size for alg: ${alg}`);
  }
}
function getCryptoKey$1(key, alg, usage) {
  if (isCryptoKey(key)) {
    checkEncCryptoKey(key, alg, usage);
    return key;
  }
  if (key instanceof Uint8Array) {
    return crypto$1.subtle.importKey("raw", key, "AES-KW", true, [usage]);
  }
  throw new TypeError(invalidKeyInput(key, ...types, "Uint8Array"));
}
const wrap$1 = async (alg, key, cek) => {
  const cryptoKey = await getCryptoKey$1(key, alg, "wrapKey");
  checkKeySize(cryptoKey, alg);
  const cryptoKeyCek = await crypto$1.subtle.importKey("raw", cek, ...bogusWebCrypto);
  return new Uint8Array(await crypto$1.subtle.wrapKey("raw", cryptoKeyCek, cryptoKey, "AES-KW"));
};
const unwrap$1 = async (alg, key, encryptedKey) => {
  const cryptoKey = await getCryptoKey$1(key, alg, "unwrapKey");
  checkKeySize(cryptoKey, alg);
  const cryptoKeyCek = await crypto$1.subtle.unwrapKey("raw", encryptedKey, cryptoKey, "AES-KW", ...bogusWebCrypto);
  return new Uint8Array(await crypto$1.subtle.exportKey("raw", cryptoKeyCek));
};
async function deriveKey$1(publicKey, privateKey, algorithm, keyLength, apu = new Uint8Array(0), apv = new Uint8Array(0)) {
  if (!isCryptoKey(publicKey)) {
    throw new TypeError(invalidKeyInput(publicKey, ...types));
  }
  checkEncCryptoKey(publicKey, "ECDH");
  if (!isCryptoKey(privateKey)) {
    throw new TypeError(invalidKeyInput(privateKey, ...types));
  }
  checkEncCryptoKey(privateKey, "ECDH", "deriveBits");
  const value = concat(lengthAndInput(encoder$1.encode(algorithm)), lengthAndInput(apu), lengthAndInput(apv), uint32be(keyLength));
  let length;
  if (publicKey.algorithm.name === "X25519") {
    length = 256;
  } else if (publicKey.algorithm.name === "X448") {
    length = 448;
  } else {
    length = Math.ceil(parseInt(publicKey.algorithm.namedCurve.substr(-3), 10) / 8) << 3;
  }
  const sharedSecret = new Uint8Array(await crypto$1.subtle.deriveBits({
    name: publicKey.algorithm.name,
    public: publicKey
  }, privateKey, length));
  return concatKdf(sharedSecret, keyLength, value);
}
async function generateEpk(key) {
  if (!isCryptoKey(key)) {
    throw new TypeError(invalidKeyInput(key, ...types));
  }
  return crypto$1.subtle.generateKey(key.algorithm, true, ["deriveBits"]);
}
function ecdhAllowed(key) {
  if (!isCryptoKey(key)) {
    throw new TypeError(invalidKeyInput(key, ...types));
  }
  return ["P-256", "P-384", "P-521"].includes(key.algorithm.namedCurve) || key.algorithm.name === "X25519" || key.algorithm.name === "X448";
}
function checkP2s(p2s2) {
  if (!(p2s2 instanceof Uint8Array) || p2s2.length < 8) {
    throw new JWEInvalid("PBES2 Salt Input must be 8 or more octets");
  }
}
function getCryptoKey(key, alg) {
  if (key instanceof Uint8Array) {
    return crypto$1.subtle.importKey("raw", key, "PBKDF2", false, ["deriveBits"]);
  }
  if (isCryptoKey(key)) {
    checkEncCryptoKey(key, alg, "deriveBits", "deriveKey");
    return key;
  }
  throw new TypeError(invalidKeyInput(key, ...types, "Uint8Array"));
}
async function deriveKey(p2s$1, alg, p2c, key) {
  checkP2s(p2s$1);
  const salt = p2s(alg, p2s$1);
  const keylen = parseInt(alg.slice(13, 16), 10);
  const subtleAlg = {
    hash: `SHA-${alg.slice(8, 11)}`,
    iterations: p2c,
    name: "PBKDF2",
    salt
  };
  const wrapAlg = {
    length: keylen,
    name: "AES-KW"
  };
  const cryptoKey = await getCryptoKey(key, alg);
  if (cryptoKey.usages.includes("deriveBits")) {
    return new Uint8Array(await crypto$1.subtle.deriveBits(subtleAlg, cryptoKey, keylen));
  }
  if (cryptoKey.usages.includes("deriveKey")) {
    return crypto$1.subtle.deriveKey(subtleAlg, cryptoKey, wrapAlg, false, ["wrapKey", "unwrapKey"]);
  }
  throw new TypeError('PBKDF2 key "usages" must include "deriveBits" or "deriveKey"');
}
const encrypt$2 = async (alg, key, cek, p2c = 2048, p2s2 = random(new Uint8Array(16))) => {
  const derived = await deriveKey(p2s2, alg, p2c, key);
  const encryptedKey = await wrap$1(alg.slice(-6), derived, cek);
  return {
    encryptedKey,
    p2c,
    p2s: encode(p2s2)
  };
};
const decrypt$1 = async (alg, key, encryptedKey, p2c, p2s2) => {
  const derived = await deriveKey(p2s2, alg, p2c, key);
  return unwrap$1(alg.slice(-6), derived, encryptedKey);
};
function subtleRsaEs(alg) {
  switch (alg) {
    case "RSA-OAEP":
    case "RSA-OAEP-256":
    case "RSA-OAEP-384":
    case "RSA-OAEP-512":
      return "RSA-OAEP";
    default:
      throw new JOSENotSupported(`alg ${alg} is not supported either by JOSE or your javascript runtime`);
  }
}
const encrypt$1 = async (alg, key, cek) => {
  if (!isCryptoKey(key)) {
    throw new TypeError(invalidKeyInput(key, ...types));
  }
  checkEncCryptoKey(key, alg, "encrypt", "wrapKey");
  checkKeyLength(alg, key);
  if (key.usages.includes("encrypt")) {
    return new Uint8Array(await crypto$1.subtle.encrypt(subtleRsaEs(alg), key, cek));
  }
  if (key.usages.includes("wrapKey")) {
    const cryptoKeyCek = await crypto$1.subtle.importKey("raw", cek, ...bogusWebCrypto);
    return new Uint8Array(await crypto$1.subtle.wrapKey("raw", cryptoKeyCek, key, subtleRsaEs(alg)));
  }
  throw new TypeError('RSA-OAEP key "usages" must include "encrypt" or "wrapKey" for this operation');
};
const decrypt = async (alg, key, encryptedKey) => {
  if (!isCryptoKey(key)) {
    throw new TypeError(invalidKeyInput(key, ...types));
  }
  checkEncCryptoKey(key, alg, "decrypt", "unwrapKey");
  checkKeyLength(alg, key);
  if (key.usages.includes("decrypt")) {
    return new Uint8Array(await crypto$1.subtle.decrypt(subtleRsaEs(alg), key, encryptedKey));
  }
  if (key.usages.includes("unwrapKey")) {
    const cryptoKeyCek = await crypto$1.subtle.unwrapKey("raw", encryptedKey, key, subtleRsaEs(alg), ...bogusWebCrypto);
    return new Uint8Array(await crypto$1.subtle.exportKey("raw", cryptoKeyCek));
  }
  throw new TypeError('RSA-OAEP key "usages" must include "decrypt" or "unwrapKey" for this operation');
};
function bitLength(alg) {
  switch (alg) {
    case "A128GCM":
      return 128;
    case "A192GCM":
      return 192;
    case "A256GCM":
    case "A128CBC-HS256":
      return 256;
    case "A192CBC-HS384":
      return 384;
    case "A256CBC-HS512":
      return 512;
    default:
      throw new JOSENotSupported(`Unsupported JWE Algorithm: ${alg}`);
  }
}
const generateCek = (alg) => random(new Uint8Array(bitLength(alg) >> 3));
async function cbcEncrypt(enc, plaintext, cek, iv, aad) {
  if (!(cek instanceof Uint8Array)) {
    throw new TypeError(invalidKeyInput(cek, "Uint8Array"));
  }
  const keySize = parseInt(enc.slice(1, 4), 10);
  const encKey = await crypto$1.subtle.importKey("raw", cek.subarray(keySize >> 3), "AES-CBC", false, ["encrypt"]);
  const macKey = await crypto$1.subtle.importKey("raw", cek.subarray(0, keySize >> 3), {
    hash: `SHA-${keySize << 1}`,
    name: "HMAC"
  }, false, ["sign"]);
  const ciphertext = new Uint8Array(await crypto$1.subtle.encrypt({
    iv,
    name: "AES-CBC"
  }, encKey, plaintext));
  const macData = concat(aad, iv, ciphertext, uint64be(aad.length << 3));
  const tag = new Uint8Array((await crypto$1.subtle.sign("HMAC", macKey, macData)).slice(0, keySize >> 3));
  return {
    ciphertext,
    tag,
    iv
  };
}
async function gcmEncrypt(enc, plaintext, cek, iv, aad) {
  let encKey;
  if (cek instanceof Uint8Array) {
    encKey = await crypto$1.subtle.importKey("raw", cek, "AES-GCM", false, ["encrypt"]);
  } else {
    checkEncCryptoKey(cek, enc, "encrypt");
    encKey = cek;
  }
  const encrypted = new Uint8Array(await crypto$1.subtle.encrypt({
    additionalData: aad,
    iv,
    name: "AES-GCM",
    tagLength: 128
  }, encKey, plaintext));
  const tag = encrypted.slice(-16);
  const ciphertext = encrypted.slice(0, -16);
  return {
    ciphertext,
    tag,
    iv
  };
}
const encrypt = async (enc, plaintext, cek, iv, aad) => {
  if (!isCryptoKey(cek) && !(cek instanceof Uint8Array)) {
    throw new TypeError(invalidKeyInput(cek, ...types, "Uint8Array"));
  }
  if (iv) {
    checkIvLength(enc, iv);
  } else {
    iv = generateIv(enc);
  }
  switch (enc) {
    case "A128CBC-HS256":
    case "A192CBC-HS384":
    case "A256CBC-HS512":
      if (cek instanceof Uint8Array) {
        checkCekLength(cek, parseInt(enc.slice(-3), 10));
      }
      return cbcEncrypt(enc, plaintext, cek, iv, aad);
    case "A128GCM":
    case "A192GCM":
    case "A256GCM":
      if (cek instanceof Uint8Array) {
        checkCekLength(cek, parseInt(enc.slice(1, 4), 10));
      }
      return gcmEncrypt(enc, plaintext, cek, iv, aad);
    default:
      throw new JOSENotSupported("Unsupported JWE Content Encryption Algorithm");
  }
};
async function wrap(alg, key, cek, iv) {
  const jweAlgorithm = alg.slice(0, 7);
  const wrapped = await encrypt(jweAlgorithm, cek, key, iv, new Uint8Array(0));
  return {
    encryptedKey: wrapped.ciphertext,
    iv: encode(wrapped.iv),
    tag: encode(wrapped.tag)
  };
}
async function unwrap(alg, key, encryptedKey, iv, tag) {
  const jweAlgorithm = alg.slice(0, 7);
  return decrypt$2(jweAlgorithm, key, encryptedKey, iv, tag, new Uint8Array(0));
}
async function decryptKeyManagement(alg, key, encryptedKey, joseHeader, options) {
  checkKeyType(alg, key, "decrypt");
  key = await normalize.normalizePrivateKey?.(key, alg) || key;
  switch (alg) {
    case "dir": {
      if (encryptedKey !== void 0) throw new JWEInvalid("Encountered unexpected JWE Encrypted Key");
      return key;
    }
    case "ECDH-ES":
      if (encryptedKey !== void 0) throw new JWEInvalid("Encountered unexpected JWE Encrypted Key");
    case "ECDH-ES+A128KW":
    case "ECDH-ES+A192KW":
    case "ECDH-ES+A256KW": {
      if (!isObject(joseHeader.epk)) throw new JWEInvalid(`JOSE Header "epk" (Ephemeral Public Key) missing or invalid`);
      if (!ecdhAllowed(key)) throw new JOSENotSupported("ECDH with the provided key is not allowed or not supported by your javascript runtime");
      const epk = await importJWK(joseHeader.epk, alg);
      let partyUInfo;
      let partyVInfo;
      if (joseHeader.apu !== void 0) {
        if (typeof joseHeader.apu !== "string") throw new JWEInvalid(`JOSE Header "apu" (Agreement PartyUInfo) invalid`);
        try {
          partyUInfo = decode(joseHeader.apu);
        } catch {
          throw new JWEInvalid("Failed to base64url decode the apu");
        }
      }
      if (joseHeader.apv !== void 0) {
        if (typeof joseHeader.apv !== "string") throw new JWEInvalid(`JOSE Header "apv" (Agreement PartyVInfo) invalid`);
        try {
          partyVInfo = decode(joseHeader.apv);
        } catch {
          throw new JWEInvalid("Failed to base64url decode the apv");
        }
      }
      const sharedSecret = await deriveKey$1(epk, key, alg === "ECDH-ES" ? joseHeader.enc : alg, alg === "ECDH-ES" ? bitLength(joseHeader.enc) : parseInt(alg.slice(-5, -2), 10), partyUInfo, partyVInfo);
      if (alg === "ECDH-ES") return sharedSecret;
      if (encryptedKey === void 0) throw new JWEInvalid("JWE Encrypted Key missing");
      return unwrap$1(alg.slice(-6), sharedSecret, encryptedKey);
    }
    case "RSA1_5":
    case "RSA-OAEP":
    case "RSA-OAEP-256":
    case "RSA-OAEP-384":
    case "RSA-OAEP-512": {
      if (encryptedKey === void 0) throw new JWEInvalid("JWE Encrypted Key missing");
      return decrypt(alg, key, encryptedKey);
    }
    case "PBES2-HS256+A128KW":
    case "PBES2-HS384+A192KW":
    case "PBES2-HS512+A256KW": {
      if (encryptedKey === void 0) throw new JWEInvalid("JWE Encrypted Key missing");
      if (typeof joseHeader.p2c !== "number") throw new JWEInvalid(`JOSE Header "p2c" (PBES2 Count) missing or invalid`);
      const p2cLimit = 1e4;
      if (joseHeader.p2c > p2cLimit) throw new JWEInvalid(`JOSE Header "p2c" (PBES2 Count) out is of acceptable bounds`);
      if (typeof joseHeader.p2s !== "string") throw new JWEInvalid(`JOSE Header "p2s" (PBES2 Salt) missing or invalid`);
      let p2s2;
      try {
        p2s2 = decode(joseHeader.p2s);
      } catch {
        throw new JWEInvalid("Failed to base64url decode the p2s");
      }
      return decrypt$1(alg, key, encryptedKey, joseHeader.p2c, p2s2);
    }
    case "A128KW":
    case "A192KW":
    case "A256KW": {
      if (encryptedKey === void 0) throw new JWEInvalid("JWE Encrypted Key missing");
      return unwrap$1(alg, key, encryptedKey);
    }
    case "A128GCMKW":
    case "A192GCMKW":
    case "A256GCMKW": {
      if (encryptedKey === void 0) throw new JWEInvalid("JWE Encrypted Key missing");
      if (typeof joseHeader.iv !== "string") throw new JWEInvalid(`JOSE Header "iv" (Initialization Vector) missing or invalid`);
      if (typeof joseHeader.tag !== "string") throw new JWEInvalid(`JOSE Header "tag" (Authentication Tag) missing or invalid`);
      let iv;
      try {
        iv = decode(joseHeader.iv);
      } catch {
        throw new JWEInvalid("Failed to base64url decode the iv");
      }
      let tag;
      try {
        tag = decode(joseHeader.tag);
      } catch {
        throw new JWEInvalid("Failed to base64url decode the tag");
      }
      return unwrap(alg, key, encryptedKey, iv, tag);
    }
    default: {
      throw new JOSENotSupported('Invalid or unsupported "alg" (JWE Algorithm) header value');
    }
  }
}
async function flattenedDecrypt(jwe, key, options) {
  if (!isObject(jwe)) {
    throw new JWEInvalid("Flattened JWE must be an object");
  }
  if (jwe.protected === void 0 && jwe.header === void 0 && jwe.unprotected === void 0) {
    throw new JWEInvalid("JOSE Header missing");
  }
  if (jwe.iv !== void 0 && typeof jwe.iv !== "string") {
    throw new JWEInvalid("JWE Initialization Vector incorrect type");
  }
  if (typeof jwe.ciphertext !== "string") {
    throw new JWEInvalid("JWE Ciphertext missing or incorrect type");
  }
  if (jwe.tag !== void 0 && typeof jwe.tag !== "string") {
    throw new JWEInvalid("JWE Authentication Tag incorrect type");
  }
  if (jwe.protected !== void 0 && typeof jwe.protected !== "string") {
    throw new JWEInvalid("JWE Protected Header incorrect type");
  }
  if (jwe.encrypted_key !== void 0 && typeof jwe.encrypted_key !== "string") {
    throw new JWEInvalid("JWE Encrypted Key incorrect type");
  }
  if (jwe.aad !== void 0 && typeof jwe.aad !== "string") {
    throw new JWEInvalid("JWE AAD incorrect type");
  }
  if (jwe.header !== void 0 && !isObject(jwe.header)) {
    throw new JWEInvalid("JWE Shared Unprotected Header incorrect type");
  }
  if (jwe.unprotected !== void 0 && !isObject(jwe.unprotected)) {
    throw new JWEInvalid("JWE Per-Recipient Unprotected Header incorrect type");
  }
  let parsedProt;
  if (jwe.protected) {
    try {
      const protectedHeader2 = decode(jwe.protected);
      parsedProt = JSON.parse(decoder.decode(protectedHeader2));
    } catch {
      throw new JWEInvalid("JWE Protected Header is invalid");
    }
  }
  if (!isDisjoint(parsedProt, jwe.header, jwe.unprotected)) {
    throw new JWEInvalid("JWE Protected, JWE Unprotected Header, and JWE Per-Recipient Unprotected Header Parameter names must be disjoint");
  }
  const joseHeader = {
    ...parsedProt,
    ...jwe.header,
    ...jwe.unprotected
  };
  validateCrit(JWEInvalid, /* @__PURE__ */ new Map(), options?.crit, parsedProt, joseHeader);
  if (joseHeader.zip !== void 0) {
    throw new JOSENotSupported('JWE "zip" (Compression Algorithm) Header Parameter is not supported.');
  }
  const {
    alg,
    enc
  } = joseHeader;
  if (typeof alg !== "string" || !alg) {
    throw new JWEInvalid("missing JWE Algorithm (alg) in JWE Header");
  }
  if (typeof enc !== "string" || !enc) {
    throw new JWEInvalid("missing JWE Encryption Algorithm (enc) in JWE Header");
  }
  if (alg.startsWith("PBES2")) {
    throw new JOSEAlgNotAllowed('"alg" (Algorithm) Header Parameter value not allowed');
  }
  let encryptedKey;
  if (jwe.encrypted_key !== void 0) {
    try {
      encryptedKey = decode(jwe.encrypted_key);
    } catch {
      throw new JWEInvalid("Failed to base64url decode the encrypted_key");
    }
  }
  let resolvedKey = false;
  if (typeof key === "function") {
    key = await key(parsedProt, jwe);
    resolvedKey = true;
  }
  let cek;
  try {
    cek = await decryptKeyManagement(alg, key, encryptedKey, joseHeader, options);
  } catch (err) {
    if (err instanceof TypeError || err instanceof JWEInvalid || err instanceof JOSENotSupported) {
      throw err;
    }
    cek = generateCek(enc);
  }
  let iv;
  let tag;
  if (jwe.iv !== void 0) {
    try {
      iv = decode(jwe.iv);
    } catch {
      throw new JWEInvalid("Failed to base64url decode the iv");
    }
  }
  if (jwe.tag !== void 0) {
    try {
      tag = decode(jwe.tag);
    } catch {
      throw new JWEInvalid("Failed to base64url decode the tag");
    }
  }
  const protectedHeader = encoder$1.encode(jwe.protected ?? "");
  let additionalData;
  if (jwe.aad !== void 0) {
    additionalData = concat(protectedHeader, encoder$1.encode("."), encoder$1.encode(jwe.aad));
  } else {
    additionalData = protectedHeader;
  }
  let ciphertext;
  try {
    ciphertext = decode(jwe.ciphertext);
  } catch {
    throw new JWEInvalid("Failed to base64url decode the ciphertext");
  }
  const plaintext = await decrypt$2(enc, cek, ciphertext, iv, tag, additionalData);
  const result = {
    plaintext
  };
  if (jwe.protected !== void 0) {
    result.protectedHeader = parsedProt;
  }
  if (jwe.aad !== void 0) {
    try {
      result.additionalAuthenticatedData = decode(jwe.aad);
    } catch {
      throw new JWEInvalid("Failed to base64url decode the aad");
    }
  }
  if (jwe.unprotected !== void 0) {
    result.sharedUnprotectedHeader = jwe.unprotected;
  }
  if (jwe.header !== void 0) {
    result.unprotectedHeader = jwe.header;
  }
  if (resolvedKey) {
    return {
      ...result,
      key
    };
  }
  return result;
}
async function compactDecrypt(jwe, key, options) {
  if (jwe instanceof Uint8Array) {
    jwe = decoder.decode(jwe);
  }
  if (typeof jwe !== "string") {
    throw new JWEInvalid("Compact JWE must be a string or Uint8Array");
  }
  const {
    0: protectedHeader,
    1: encryptedKey,
    2: iv,
    3: ciphertext,
    4: tag,
    length
  } = jwe.split(".");
  if (length !== 5) {
    throw new JWEInvalid("Invalid Compact JWE");
  }
  const decrypted = await flattenedDecrypt({
    ciphertext,
    iv: iv || void 0,
    protected: protectedHeader,
    tag: tag || void 0,
    encrypted_key: encryptedKey || void 0
  }, key, options);
  const result = {
    plaintext: decrypted.plaintext,
    protectedHeader: decrypted.protectedHeader
  };
  if (typeof key === "function") {
    return {
      ...result,
      key: decrypted.key
    };
  }
  return result;
}
const unprotected = Symbol();
const keyToJWK = async (key) => {
  if (key instanceof Uint8Array) {
    return {
      kty: "oct",
      k: encode(key)
    };
  }
  if (!isCryptoKey(key)) {
    throw new TypeError(invalidKeyInput(key, ...types, "Uint8Array"));
  }
  if (!key.extractable) {
    throw new TypeError("non-extractable CryptoKey cannot be exported as a JWK");
  }
  const {
    ext,
    key_ops,
    alg,
    use,
    ...jwk
  } = await crypto$1.subtle.exportKey("jwk", key);
  return jwk;
};
async function exportSPKI(key) {
  return toSPKI(key);
}
async function exportPKCS8(key) {
  return toPKCS8(key);
}
async function exportJWK(key) {
  return keyToJWK(key);
}
async function encryptKeyManagement(alg, enc, key, providedCek, providedParameters = {}) {
  let encryptedKey;
  let parameters;
  let cek;
  checkKeyType(alg, key, "encrypt");
  key = await normalize.normalizePublicKey?.(key, alg) || key;
  switch (alg) {
    case "dir": {
      cek = key;
      break;
    }
    case "ECDH-ES":
    case "ECDH-ES+A128KW":
    case "ECDH-ES+A192KW":
    case "ECDH-ES+A256KW": {
      if (!ecdhAllowed(key)) {
        throw new JOSENotSupported("ECDH with the provided key is not allowed or not supported by your javascript runtime");
      }
      const {
        apu,
        apv
      } = providedParameters;
      let {
        epk: ephemeralKey
      } = providedParameters;
      ephemeralKey || (ephemeralKey = (await generateEpk(key)).privateKey);
      const {
        x,
        y,
        crv,
        kty
      } = await exportJWK(ephemeralKey);
      const sharedSecret = await deriveKey$1(key, ephemeralKey, alg === "ECDH-ES" ? enc : alg, alg === "ECDH-ES" ? bitLength(enc) : parseInt(alg.slice(-5, -2), 10), apu, apv);
      parameters = {
        epk: {
          x,
          crv,
          kty
        }
      };
      if (kty === "EC") parameters.epk.y = y;
      if (apu) parameters.apu = encode(apu);
      if (apv) parameters.apv = encode(apv);
      if (alg === "ECDH-ES") {
        cek = sharedSecret;
        break;
      }
      cek = providedCek || generateCek(enc);
      const kwAlg = alg.slice(-6);
      encryptedKey = await wrap$1(kwAlg, sharedSecret, cek);
      break;
    }
    case "RSA1_5":
    case "RSA-OAEP":
    case "RSA-OAEP-256":
    case "RSA-OAEP-384":
    case "RSA-OAEP-512": {
      cek = providedCek || generateCek(enc);
      encryptedKey = await encrypt$1(alg, key, cek);
      break;
    }
    case "PBES2-HS256+A128KW":
    case "PBES2-HS384+A192KW":
    case "PBES2-HS512+A256KW": {
      cek = providedCek || generateCek(enc);
      const {
        p2c,
        p2s: p2s2
      } = providedParameters;
      ({
        encryptedKey,
        ...parameters
      } = await encrypt$2(alg, key, cek, p2c, p2s2));
      break;
    }
    case "A128KW":
    case "A192KW":
    case "A256KW": {
      cek = providedCek || generateCek(enc);
      encryptedKey = await wrap$1(alg, key, cek);
      break;
    }
    case "A128GCMKW":
    case "A192GCMKW":
    case "A256GCMKW": {
      cek = providedCek || generateCek(enc);
      const {
        iv
      } = providedParameters;
      ({
        encryptedKey,
        ...parameters
      } = await wrap(alg, key, cek, iv));
      break;
    }
    default: {
      throw new JOSENotSupported('Invalid or unsupported "alg" (JWE Algorithm) header value');
    }
  }
  return {
    cek,
    encryptedKey,
    parameters
  };
}
class FlattenedEncrypt {
  constructor(plaintext) {
    if (!(plaintext instanceof Uint8Array)) {
      throw new TypeError("plaintext must be an instance of Uint8Array");
    }
    this._plaintext = plaintext;
  }
  setKeyManagementParameters(parameters) {
    if (this._keyManagementParameters) {
      throw new TypeError("setKeyManagementParameters can only be called once");
    }
    this._keyManagementParameters = parameters;
    return this;
  }
  setProtectedHeader(protectedHeader) {
    if (this._protectedHeader) {
      throw new TypeError("setProtectedHeader can only be called once");
    }
    this._protectedHeader = protectedHeader;
    return this;
  }
  setSharedUnprotectedHeader(sharedUnprotectedHeader) {
    if (this._sharedUnprotectedHeader) {
      throw new TypeError("setSharedUnprotectedHeader can only be called once");
    }
    this._sharedUnprotectedHeader = sharedUnprotectedHeader;
    return this;
  }
  setUnprotectedHeader(unprotectedHeader) {
    if (this._unprotectedHeader) {
      throw new TypeError("setUnprotectedHeader can only be called once");
    }
    this._unprotectedHeader = unprotectedHeader;
    return this;
  }
  setAdditionalAuthenticatedData(aad) {
    this._aad = aad;
    return this;
  }
  setContentEncryptionKey(cek) {
    if (this._cek) {
      throw new TypeError("setContentEncryptionKey can only be called once");
    }
    this._cek = cek;
    return this;
  }
  setInitializationVector(iv) {
    if (this._iv) {
      throw new TypeError("setInitializationVector can only be called once");
    }
    this._iv = iv;
    return this;
  }
  async encrypt(key, options) {
    if (!this._protectedHeader && !this._unprotectedHeader && !this._sharedUnprotectedHeader) {
      throw new JWEInvalid("either setProtectedHeader, setUnprotectedHeader, or sharedUnprotectedHeader must be called before #encrypt()");
    }
    if (!isDisjoint(this._protectedHeader, this._unprotectedHeader, this._sharedUnprotectedHeader)) {
      throw new JWEInvalid("JWE Protected, JWE Shared Unprotected and JWE Per-Recipient Header Parameter names must be disjoint");
    }
    const joseHeader = {
      ...this._protectedHeader,
      ...this._unprotectedHeader,
      ...this._sharedUnprotectedHeader
    };
    validateCrit(JWEInvalid, /* @__PURE__ */ new Map(), options?.crit, this._protectedHeader, joseHeader);
    if (joseHeader.zip !== void 0) {
      throw new JOSENotSupported('JWE "zip" (Compression Algorithm) Header Parameter is not supported.');
    }
    const {
      alg,
      enc
    } = joseHeader;
    if (typeof alg !== "string" || !alg) {
      throw new JWEInvalid('JWE "alg" (Algorithm) Header Parameter missing or invalid');
    }
    if (typeof enc !== "string" || !enc) {
      throw new JWEInvalid('JWE "enc" (Encryption Algorithm) Header Parameter missing or invalid');
    }
    let encryptedKey;
    if (this._cek && (alg === "dir" || alg === "ECDH-ES")) {
      throw new TypeError(`setContentEncryptionKey cannot be called with JWE "alg" (Algorithm) Header ${alg}`);
    }
    let cek;
    {
      let parameters;
      ({
        cek,
        encryptedKey,
        parameters
      } = await encryptKeyManagement(alg, enc, key, this._cek, this._keyManagementParameters));
      if (parameters) {
        if (options && unprotected in options) {
          if (!this._unprotectedHeader) {
            this.setUnprotectedHeader(parameters);
          } else {
            this._unprotectedHeader = {
              ...this._unprotectedHeader,
              ...parameters
            };
          }
        } else if (!this._protectedHeader) {
          this.setProtectedHeader(parameters);
        } else {
          this._protectedHeader = {
            ...this._protectedHeader,
            ...parameters
          };
        }
      }
    }
    let additionalData;
    let protectedHeader;
    let aadMember;
    if (this._protectedHeader) {
      protectedHeader = encoder$1.encode(encode(JSON.stringify(this._protectedHeader)));
    } else {
      protectedHeader = encoder$1.encode("");
    }
    if (this._aad) {
      aadMember = encode(this._aad);
      additionalData = concat(protectedHeader, encoder$1.encode("."), encoder$1.encode(aadMember));
    } else {
      additionalData = protectedHeader;
    }
    const {
      ciphertext,
      tag,
      iv
    } = await encrypt(enc, this._plaintext, cek, this._iv, additionalData);
    const jwe = {
      ciphertext: encode(ciphertext)
    };
    if (iv) {
      jwe.iv = encode(iv);
    }
    if (tag) {
      jwe.tag = encode(tag);
    }
    if (encryptedKey) {
      jwe.encrypted_key = encode(encryptedKey);
    }
    if (aadMember) {
      jwe.aad = aadMember;
    }
    if (this._protectedHeader) {
      jwe.protected = decoder.decode(protectedHeader);
    }
    if (this._sharedUnprotectedHeader) {
      jwe.unprotected = this._sharedUnprotectedHeader;
    }
    if (this._unprotectedHeader) {
      jwe.header = this._unprotectedHeader;
    }
    return jwe;
  }
}
class CompactEncrypt {
  constructor(plaintext) {
    this._flattened = new FlattenedEncrypt(plaintext);
  }
  setContentEncryptionKey(cek) {
    this._flattened.setContentEncryptionKey(cek);
    return this;
  }
  setInitializationVector(iv) {
    this._flattened.setInitializationVector(iv);
    return this;
  }
  setProtectedHeader(protectedHeader) {
    this._flattened.setProtectedHeader(protectedHeader);
    return this;
  }
  setKeyManagementParameters(parameters) {
    this._flattened.setKeyManagementParameters(parameters);
    return this;
  }
  async encrypt(key, options) {
    const jwe = await this._flattened.encrypt(key, options);
    return [jwe.protected, jwe.encrypted_key, jwe.iv, jwe.ciphertext, jwe.tag].join(".");
  }
}
const sign = async (alg, key, data) => {
  const cryptoKey = await getCryptoKey$2(alg, key, "sign");
  checkKeyLength(alg, cryptoKey);
  const signature = await crypto$1.subtle.sign(subtleDsa(alg, cryptoKey.algorithm), cryptoKey, data);
  return new Uint8Array(signature);
};
class FlattenedSign {
  constructor(payload) {
    if (!(payload instanceof Uint8Array)) {
      throw new TypeError("payload must be an instance of Uint8Array");
    }
    this._payload = payload;
  }
  setProtectedHeader(protectedHeader) {
    if (this._protectedHeader) {
      throw new TypeError("setProtectedHeader can only be called once");
    }
    this._protectedHeader = protectedHeader;
    return this;
  }
  setUnprotectedHeader(unprotectedHeader) {
    if (this._unprotectedHeader) {
      throw new TypeError("setUnprotectedHeader can only be called once");
    }
    this._unprotectedHeader = unprotectedHeader;
    return this;
  }
  async sign(key, options) {
    if (!this._protectedHeader && !this._unprotectedHeader) {
      throw new JWSInvalid("either setProtectedHeader or setUnprotectedHeader must be called before #sign()");
    }
    if (!isDisjoint(this._protectedHeader, this._unprotectedHeader)) {
      throw new JWSInvalid("JWS Protected and JWS Unprotected Header Parameter names must be disjoint");
    }
    const joseHeader = {
      ...this._protectedHeader,
      ...this._unprotectedHeader
    };
    const extensions = validateCrit(JWSInvalid, /* @__PURE__ */ new Map([["b64", true]]), options?.crit, this._protectedHeader, joseHeader);
    let b64 = true;
    if (extensions.has("b64")) {
      b64 = this._protectedHeader.b64;
      if (typeof b64 !== "boolean") {
        throw new JWSInvalid('The "b64" (base64url-encode payload) Header Parameter must be a boolean');
      }
    }
    const {
      alg
    } = joseHeader;
    if (typeof alg !== "string" || !alg) {
      throw new JWSInvalid('JWS "alg" (Algorithm) Header Parameter missing or invalid');
    }
    checkKeyTypeWithJwk(alg, key, "sign");
    let payload = this._payload;
    if (b64) {
      payload = encoder$1.encode(encode(payload));
    }
    let protectedHeader;
    if (this._protectedHeader) {
      protectedHeader = encoder$1.encode(encode(JSON.stringify(this._protectedHeader)));
    } else {
      protectedHeader = encoder$1.encode("");
    }
    const data = concat(protectedHeader, encoder$1.encode("."), payload);
    const signature = await sign(alg, key, data);
    const jws = {
      signature: encode(signature),
      payload: ""
    };
    if (b64) {
      jws.payload = decoder.decode(payload);
    }
    if (this._unprotectedHeader) {
      jws.header = this._unprotectedHeader;
    }
    if (this._protectedHeader) {
      jws.protected = decoder.decode(protectedHeader);
    }
    return jws;
  }
}
class CompactSign {
  constructor(payload) {
    this._flattened = new FlattenedSign(payload);
  }
  setProtectedHeader(protectedHeader) {
    this._flattened.setProtectedHeader(protectedHeader);
    return this;
  }
  async sign(key, options) {
    const jws = await this._flattened.sign(key, options);
    if (jws.payload === void 0) {
      throw new TypeError("use the flattened module for creating JWS with b64: false");
    }
    return `${jws.protected}.${jws.payload}.${jws.signature}`;
  }
}
function validateInput(label, input2) {
  if (!Number.isFinite(input2)) {
    throw new TypeError(`Invalid ${label} input`);
  }
  return input2;
}
class ProduceJWT {
  constructor(payload = {}) {
    if (!isObject(payload)) {
      throw new TypeError("JWT Claims Set MUST be an object");
    }
    this._payload = payload;
  }
  setIssuer(issuer2) {
    this._payload = {
      ...this._payload,
      iss: issuer2
    };
    return this;
  }
  setSubject(subject) {
    this._payload = {
      ...this._payload,
      sub: subject
    };
    return this;
  }
  setAudience(audience) {
    this._payload = {
      ...this._payload,
      aud: audience
    };
    return this;
  }
  setJti(jwtId) {
    this._payload = {
      ...this._payload,
      jti: jwtId
    };
    return this;
  }
  setNotBefore(input2) {
    if (typeof input2 === "number") {
      this._payload = {
        ...this._payload,
        nbf: validateInput("setNotBefore", input2)
      };
    } else if (input2 instanceof Date) {
      this._payload = {
        ...this._payload,
        nbf: validateInput("setNotBefore", epoch(input2))
      };
    } else {
      this._payload = {
        ...this._payload,
        nbf: epoch(/* @__PURE__ */ new Date()) + secs(input2)
      };
    }
    return this;
  }
  setExpirationTime(input2) {
    if (typeof input2 === "number") {
      this._payload = {
        ...this._payload,
        exp: validateInput("setExpirationTime", input2)
      };
    } else if (input2 instanceof Date) {
      this._payload = {
        ...this._payload,
        exp: validateInput("setExpirationTime", epoch(input2))
      };
    } else {
      this._payload = {
        ...this._payload,
        exp: epoch(/* @__PURE__ */ new Date()) + secs(input2)
      };
    }
    return this;
  }
  setIssuedAt(input2) {
    if (typeof input2 === "undefined") {
      this._payload = {
        ...this._payload,
        iat: epoch(/* @__PURE__ */ new Date())
      };
    } else if (input2 instanceof Date) {
      this._payload = {
        ...this._payload,
        iat: validateInput("setIssuedAt", epoch(input2))
      };
    } else if (typeof input2 === "string") {
      this._payload = {
        ...this._payload,
        iat: validateInput("setIssuedAt", epoch(/* @__PURE__ */ new Date()) + secs(input2))
      };
    } else {
      this._payload = {
        ...this._payload,
        iat: validateInput("setIssuedAt", input2)
      };
    }
    return this;
  }
}
class SignJWT extends ProduceJWT {
  setProtectedHeader(protectedHeader) {
    this._protectedHeader = protectedHeader;
    return this;
  }
  async sign(key, options) {
    const sig = new CompactSign(encoder$1.encode(JSON.stringify(this._payload)));
    sig.setProtectedHeader(this._protectedHeader);
    if (Array.isArray(this._protectedHeader?.crit) && this._protectedHeader.crit.includes("b64") && this._protectedHeader.b64 === false) {
      throw new JWTInvalid("JWTs MUST NOT use unencoded payload");
    }
    return sig.sign(key, options);
  }
}
function getModulusLengthOption(options) {
  const modulusLength = options?.modulusLength ?? 2048;
  if (typeof modulusLength !== "number" || modulusLength < 2048) {
    throw new JOSENotSupported("Invalid or unsupported modulusLength option provided, 2048 bits or larger keys must be used");
  }
  return modulusLength;
}
async function generateKeyPair$1(alg, options) {
  let algorithm;
  let keyUsages;
  switch (alg) {
    case "PS256":
    case "PS384":
    case "PS512":
      algorithm = {
        name: "RSA-PSS",
        hash: `SHA-${alg.slice(-3)}`,
        publicExponent: new Uint8Array([1, 0, 1]),
        modulusLength: getModulusLengthOption(options)
      };
      keyUsages = ["sign", "verify"];
      break;
    case "RS256":
    case "RS384":
    case "RS512":
      algorithm = {
        name: "RSASSA-PKCS1-v1_5",
        hash: `SHA-${alg.slice(-3)}`,
        publicExponent: new Uint8Array([1, 0, 1]),
        modulusLength: getModulusLengthOption(options)
      };
      keyUsages = ["sign", "verify"];
      break;
    case "RSA-OAEP":
    case "RSA-OAEP-256":
    case "RSA-OAEP-384":
    case "RSA-OAEP-512":
      algorithm = {
        name: "RSA-OAEP",
        hash: `SHA-${parseInt(alg.slice(-3), 10) || 1}`,
        publicExponent: new Uint8Array([1, 0, 1]),
        modulusLength: getModulusLengthOption(options)
      };
      keyUsages = ["decrypt", "unwrapKey", "encrypt", "wrapKey"];
      break;
    case "ES256":
      algorithm = {
        name: "ECDSA",
        namedCurve: "P-256"
      };
      keyUsages = ["sign", "verify"];
      break;
    case "ES384":
      algorithm = {
        name: "ECDSA",
        namedCurve: "P-384"
      };
      keyUsages = ["sign", "verify"];
      break;
    case "ES512":
      algorithm = {
        name: "ECDSA",
        namedCurve: "P-521"
      };
      keyUsages = ["sign", "verify"];
      break;
    case "EdDSA": {
      keyUsages = ["sign", "verify"];
      const crv = options?.crv ?? "Ed25519";
      switch (crv) {
        case "Ed25519":
        case "Ed448":
          algorithm = {
            name: crv
          };
          break;
        default:
          throw new JOSENotSupported("Invalid or unsupported crv option provided");
      }
      break;
    }
    case "ECDH-ES":
    case "ECDH-ES+A128KW":
    case "ECDH-ES+A192KW":
    case "ECDH-ES+A256KW": {
      keyUsages = ["deriveKey", "deriveBits"];
      const crv = options?.crv ?? "P-256";
      switch (crv) {
        case "P-256":
        case "P-384":
        case "P-521": {
          algorithm = {
            name: "ECDH",
            namedCurve: crv
          };
          break;
        }
        case "X25519":
        case "X448":
          algorithm = {
            name: crv
          };
          break;
        default:
          throw new JOSENotSupported("Invalid or unsupported crv option provided, supported values are P-256, P-384, P-521, X25519, and X448");
      }
      break;
    }
    default:
      throw new JOSENotSupported('Invalid or unsupported JWK "alg" (Algorithm) Parameter value');
  }
  return crypto$1.subtle.generateKey(algorithm, options?.extractable ?? false, keyUsages);
}
async function generateKeyPair(alg, options) {
  return generateKeyPair$1(alg, options);
}
function createSubjects(types2) {
  return {
    ...types2
  };
}
var compose = (middleware, onError, onNotFound) => {
  return (context, next) => {
    let index = -1;
    return dispatch(0);
    async function dispatch(i) {
      if (i <= index) {
        throw new Error("next() called multiple times");
      }
      index = i;
      let res;
      let isError = false;
      let handler;
      if (middleware[i]) {
        handler = middleware[i][0][0];
        context.req.routeIndex = i;
      } else {
        handler = i === middleware.length && next || void 0;
      }
      if (handler) {
        try {
          res = await handler(context, () => dispatch(i + 1));
        } catch (err) {
          if (err instanceof Error && onError) {
            context.error = err;
            res = await onError(err, context);
            isError = true;
          } else {
            throw err;
          }
        }
      } else {
        if (context.finalized === false && onNotFound) {
          res = await onNotFound(context);
        }
      }
      if (res && (context.finalized === false || isError)) {
        context.res = res;
      }
      return context;
    }
  };
};
var GET_MATCH_RESULT = Symbol();
var parseBody = async (request, options = /* @__PURE__ */ Object.create(null)) => {
  const {
    all = false,
    dot = false
  } = options;
  const headers = request instanceof HonoRequest ? request.raw.headers : request.headers;
  const contentType = headers.get("Content-Type");
  if (contentType?.startsWith("multipart/form-data") || contentType?.startsWith("application/x-www-form-urlencoded")) {
    return parseFormData(request, {
      all,
      dot
    });
  }
  return {};
};
async function parseFormData(request, options) {
  const formData = await request.formData();
  if (formData) {
    return convertFormDataToBodyData(formData, options);
  }
  return {};
}
function convertFormDataToBodyData(formData, options) {
  const form2 = /* @__PURE__ */ Object.create(null);
  formData.forEach((value, key) => {
    const shouldParseAllValues = options.all || key.endsWith("[]");
    if (!shouldParseAllValues) {
      form2[key] = value;
    } else {
      handleParsingAllValues(form2, key, value);
    }
  });
  if (options.dot) {
    Object.entries(form2).forEach(([key, value]) => {
      const shouldParseDotValues = key.includes(".");
      if (shouldParseDotValues) {
        handleParsingNestedValues(form2, key, value);
        delete form2[key];
      }
    });
  }
  return form2;
}
var handleParsingAllValues = (form2, key, value) => {
  if (form2[key] !== void 0) {
    if (Array.isArray(form2[key])) {
      form2[key].push(value);
    } else {
      form2[key] = [form2[key], value];
    }
  } else {
    if (!key.endsWith("[]")) {
      form2[key] = value;
    } else {
      form2[key] = [value];
    }
  }
};
var handleParsingNestedValues = (form2, key, value) => {
  let nestedForm = form2;
  const keys = key.split(".");
  keys.forEach((key2, index) => {
    if (index === keys.length - 1) {
      nestedForm[key2] = value;
    } else {
      if (!nestedForm[key2] || typeof nestedForm[key2] !== "object" || Array.isArray(nestedForm[key2]) || nestedForm[key2] instanceof File) {
        nestedForm[key2] = /* @__PURE__ */ Object.create(null);
      }
      nestedForm = nestedForm[key2];
    }
  });
};
var tryDecode = (str, decoder2) => {
  try {
    return decoder2(str);
  } catch {
    return str.replace(/(?:%[0-9A-Fa-f]{2})+/g, (match) => {
      try {
        return decoder2(match);
      } catch {
        return match;
      }
    });
  }
};
var tryDecodeURI = (str) => tryDecode(str, decodeURI);
var getPath = (request) => {
  const url = request.url;
  const start = url.indexOf("/", url.indexOf(":") + 4);
  let i = start;
  for (; i < url.length; i++) {
    const charCode = url.charCodeAt(i);
    if (charCode === 37) {
      const queryIndex = url.indexOf("?", i);
      const path = url.slice(start, queryIndex === -1 ? void 0 : queryIndex);
      return tryDecodeURI(path.includes("%25") ? path.replace(/%25/g, "%2525") : path);
    } else if (charCode === 63) {
      break;
    }
  }
  return url.slice(start, i);
};
var getPathNoStrict = (request) => {
  const result = getPath(request);
  return result.length > 1 && result.at(-1) === "/" ? result.slice(0, -1) : result;
};
var mergePath = (base, sub, ...rest) => {
  if (rest.length) {
    sub = mergePath(sub, ...rest);
  }
  return `${base?.[0] === "/" ? "" : "/"}${base}${sub === "/" ? "" : `${base?.at(-1) === "/" ? "" : "/"}${sub?.[0] === "/" ? sub.slice(1) : sub}`}`;
};
var _decodeURI = (value) => {
  if (!/[%+]/.test(value)) {
    return value;
  }
  if (value.indexOf("+") !== -1) {
    value = value.replace(/\+/g, " ");
  }
  return value.indexOf("%") !== -1 ? tryDecode(value, decodeURIComponent_) : value;
};
var _getQueryParam = (url, key, multiple) => {
  let encoded;
  if (!multiple && key && !/[%+]/.test(key)) {
    let keyIndex2 = url.indexOf("?", 8);
    if (keyIndex2 === -1) {
      return void 0;
    }
    if (!url.startsWith(key, keyIndex2 + 1)) {
      keyIndex2 = url.indexOf(`&${key}`, keyIndex2 + 1);
    }
    while (keyIndex2 !== -1) {
      const trailingKeyCode = url.charCodeAt(keyIndex2 + key.length + 1);
      if (trailingKeyCode === 61) {
        const valueIndex = keyIndex2 + key.length + 2;
        const endIndex = url.indexOf("&", valueIndex);
        return _decodeURI(url.slice(valueIndex, endIndex === -1 ? void 0 : endIndex));
      } else if (trailingKeyCode == 38 || isNaN(trailingKeyCode)) {
        return "";
      }
      keyIndex2 = url.indexOf(`&${key}`, keyIndex2 + 1);
    }
    encoded = /[%+]/.test(url);
    if (!encoded) {
      return void 0;
    }
  }
  const results = {};
  encoded ??= /[%+]/.test(url);
  let keyIndex = url.indexOf("?", 8);
  while (keyIndex !== -1) {
    const nextKeyIndex = url.indexOf("&", keyIndex + 1);
    let valueIndex = url.indexOf("=", keyIndex);
    if (valueIndex > nextKeyIndex && nextKeyIndex !== -1) {
      valueIndex = -1;
    }
    let name = url.slice(keyIndex + 1, valueIndex === -1 ? nextKeyIndex === -1 ? void 0 : nextKeyIndex : valueIndex);
    if (encoded) {
      name = _decodeURI(name);
    }
    keyIndex = nextKeyIndex;
    if (name === "") {
      continue;
    }
    let value;
    if (valueIndex === -1) {
      value = "";
    } else {
      value = url.slice(valueIndex + 1, nextKeyIndex === -1 ? void 0 : nextKeyIndex);
      if (encoded) {
        value = _decodeURI(value);
      }
    }
    if (multiple) {
      if (!(results[name] && Array.isArray(results[name]))) {
        results[name] = [];
      }
      results[name].push(value);
    } else {
      results[name] ??= value;
    }
  }
  return key ? results[key] : results;
};
var getQueryParam = _getQueryParam;
var getQueryParams = (url, key) => {
  return _getQueryParam(url, key, true);
};
var decodeURIComponent_ = decodeURIComponent;
var tryDecodeURIComponent = (str) => tryDecode(str, decodeURIComponent_);
var HonoRequest = class {
  raw;
  #validatedData;
  #matchResult;
  routeIndex = 0;
  path;
  bodyCache = {};
  constructor(request, path = "/", matchResult = [[]]) {
    this.raw = request;
    this.path = path;
    this.#matchResult = matchResult;
    this.#validatedData = {};
  }
  param(key) {
    return key ? this.#getDecodedParam(key) : this.#getAllDecodedParams();
  }
  #getDecodedParam(key) {
    const paramKey = this.#matchResult[0][this.routeIndex][1][key];
    const param = this.#getParamValue(paramKey);
    return param && /\%/.test(param) ? tryDecodeURIComponent(param) : param;
  }
  #getAllDecodedParams() {
    const decoded = {};
    const keys = Object.keys(this.#matchResult[0][this.routeIndex][1]);
    for (const key of keys) {
      const value = this.#getParamValue(this.#matchResult[0][this.routeIndex][1][key]);
      if (value !== void 0) {
        decoded[key] = /\%/.test(value) ? tryDecodeURIComponent(value) : value;
      }
    }
    return decoded;
  }
  #getParamValue(paramKey) {
    return this.#matchResult[1] ? this.#matchResult[1][paramKey] : paramKey;
  }
  query(key) {
    return getQueryParam(this.url, key);
  }
  queries(key) {
    return getQueryParams(this.url, key);
  }
  header(name) {
    if (name) {
      return this.raw.headers.get(name) ?? void 0;
    }
    const headerData = {};
    this.raw.headers.forEach((value, key) => {
      headerData[key] = value;
    });
    return headerData;
  }
  async parseBody(options) {
    return this.bodyCache.parsedBody ??= await parseBody(this, options);
  }
  #cachedBody = (key) => {
    const {
      bodyCache,
      raw: raw2
    } = this;
    const cachedBody = bodyCache[key];
    if (cachedBody) {
      return cachedBody;
    }
    const anyCachedKey = Object.keys(bodyCache)[0];
    if (anyCachedKey) {
      return bodyCache[anyCachedKey].then((body) => {
        if (anyCachedKey === "json") {
          body = JSON.stringify(body);
        }
        return new Response(body)[key]();
      });
    }
    return bodyCache[key] = raw2[key]();
  };
  json() {
    return this.#cachedBody("text").then((text) => JSON.parse(text));
  }
  text() {
    return this.#cachedBody("text");
  }
  arrayBuffer() {
    return this.#cachedBody("arrayBuffer");
  }
  blob() {
    return this.#cachedBody("blob");
  }
  formData() {
    return this.#cachedBody("formData");
  }
  addValidatedData(target, data) {
    this.#validatedData[target] = data;
  }
  valid(target) {
    return this.#validatedData[target];
  }
  get url() {
    return this.raw.url;
  }
  get method() {
    return this.raw.method;
  }
  get [GET_MATCH_RESULT]() {
    return this.#matchResult;
  }
  get matchedRoutes() {
    return this.#matchResult[0].map(([[, route]]) => route);
  }
  get routePath() {
    return this.#matchResult[0].map(([[, route]]) => route)[this.routeIndex].path;
  }
};
var HtmlEscapedCallbackPhase = {
  Stringify: 1
};
var raw = (value, callbacks) => {
  const escapedString = new String(value);
  escapedString.isEscaped = true;
  escapedString.callbacks = callbacks;
  return escapedString;
};
var escapeRe = /[&<>'"]/;
var stringBufferToString = async (buffer, callbacks) => {
  let str = "";
  callbacks ||= [];
  const resolvedBuffer = await Promise.all(buffer);
  for (let i = resolvedBuffer.length - 1; ; i--) {
    str += resolvedBuffer[i];
    i--;
    if (i < 0) {
      break;
    }
    let r = resolvedBuffer[i];
    if (typeof r === "object") {
      callbacks.push(...r.callbacks || []);
    }
    const isEscaped = r.isEscaped;
    r = await (typeof r === "object" ? r.toString() : r);
    if (typeof r === "object") {
      callbacks.push(...r.callbacks || []);
    }
    if (r.isEscaped ?? isEscaped) {
      str += r;
    } else {
      const buf = [str];
      escapeToBuffer(r, buf);
      str = buf[0];
    }
  }
  return raw(str, callbacks);
};
var escapeToBuffer = (str, buffer) => {
  const match = str.search(escapeRe);
  if (match === -1) {
    buffer[0] += str;
    return;
  }
  let escape;
  let index;
  let lastIndex = 0;
  for (index = match; index < str.length; index++) {
    switch (str.charCodeAt(index)) {
      case 34:
        escape = "&quot;";
        break;
      case 39:
        escape = "&#39;";
        break;
      case 38:
        escape = "&amp;";
        break;
      case 60:
        escape = "&lt;";
        break;
      case 62:
        escape = "&gt;";
        break;
      default:
        continue;
    }
    buffer[0] += str.substring(lastIndex, index) + escape;
    lastIndex = index + 1;
  }
  buffer[0] += str.substring(lastIndex, index);
};
var resolveCallbackSync = (str) => {
  const callbacks = str.callbacks;
  if (!callbacks?.length) {
    return str;
  }
  const buffer = [str];
  const context = {};
  callbacks.forEach((c) => c({
    phase: HtmlEscapedCallbackPhase.Stringify,
    buffer,
    context
  }));
  return buffer[0];
};
var resolveCallback = async (str, phase, preserveCallbacks, context, buffer) => {
  if (typeof str === "object" && !(str instanceof String)) {
    if (!(str instanceof Promise)) {
      str = str.toString();
    }
    if (str instanceof Promise) {
      str = await str;
    }
  }
  const callbacks = str.callbacks;
  if (!callbacks?.length) {
    return Promise.resolve(str);
  }
  if (buffer) {
    buffer[0] += str;
  } else {
    buffer = [str];
  }
  const resStr = Promise.all(callbacks.map((c) => c({
    phase,
    buffer,
    context
  }))).then((res) => Promise.all(res.filter(Boolean).map((str2) => resolveCallback(str2, phase, false, context, buffer))).then(() => buffer[0]));
  {
    return resStr;
  }
};
var TEXT_PLAIN = "text/plain; charset=UTF-8";
var setDefaultContentType = (contentType, headers) => {
  return {
    "Content-Type": contentType,
    ...headers
  };
};
var Context = class {
  #rawRequest;
  #req;
  env = {};
  #var;
  finalized = false;
  error;
  #status;
  #executionCtx;
  #res;
  #layout;
  #renderer;
  #notFoundHandler;
  #preparedHeaders;
  #matchResult;
  #path;
  constructor(req, options) {
    this.#rawRequest = req;
    if (options) {
      this.#executionCtx = options.executionCtx;
      this.env = options.env;
      this.#notFoundHandler = options.notFoundHandler;
      this.#path = options.path;
      this.#matchResult = options.matchResult;
    }
  }
  get req() {
    this.#req ??= new HonoRequest(this.#rawRequest, this.#path, this.#matchResult);
    return this.#req;
  }
  get event() {
    if (this.#executionCtx && "respondWith" in this.#executionCtx) {
      return this.#executionCtx;
    } else {
      throw Error("This context has no FetchEvent");
    }
  }
  get executionCtx() {
    if (this.#executionCtx) {
      return this.#executionCtx;
    } else {
      throw Error("This context has no ExecutionContext");
    }
  }
  get res() {
    return this.#res ||= new Response(null, {
      headers: this.#preparedHeaders ??= new Headers()
    });
  }
  set res(_res) {
    if (this.#res && _res) {
      _res = new Response(_res.body, _res);
      for (const [k, v] of this.#res.headers.entries()) {
        if (k === "content-type") {
          continue;
        }
        if (k === "set-cookie") {
          const cookies = this.#res.headers.getSetCookie();
          _res.headers.delete("set-cookie");
          for (const cookie of cookies) {
            _res.headers.append("set-cookie", cookie);
          }
        } else {
          _res.headers.set(k, v);
        }
      }
    }
    this.#res = _res;
    this.finalized = true;
  }
  render = (...args) => {
    this.#renderer ??= (content) => this.html(content);
    return this.#renderer(...args);
  };
  setLayout = (layout) => this.#layout = layout;
  getLayout = () => this.#layout;
  setRenderer = (renderer) => {
    this.#renderer = renderer;
  };
  header = (name, value, options) => {
    if (this.finalized) {
      this.#res = new Response(this.#res.body, this.#res);
    }
    const headers = this.#res ? this.#res.headers : this.#preparedHeaders ??= new Headers();
    if (value === void 0) {
      headers.delete(name);
    } else if (options?.append) {
      headers.append(name, value);
    } else {
      headers.set(name, value);
    }
  };
  status = (status) => {
    this.#status = status;
  };
  set = (key, value) => {
    this.#var ??= /* @__PURE__ */ new Map();
    this.#var.set(key, value);
  };
  get = (key) => {
    return this.#var ? this.#var.get(key) : void 0;
  };
  get var() {
    if (!this.#var) {
      return {};
    }
    return Object.fromEntries(this.#var);
  }
  #newResponse(data, arg, headers) {
    const responseHeaders = this.#res ? new Headers(this.#res.headers) : this.#preparedHeaders ?? new Headers();
    if (typeof arg === "object" && "headers" in arg) {
      const argHeaders = arg.headers instanceof Headers ? arg.headers : new Headers(arg.headers);
      for (const [key, value] of argHeaders) {
        if (key.toLowerCase() === "set-cookie") {
          responseHeaders.append(key, value);
        } else {
          responseHeaders.set(key, value);
        }
      }
    }
    if (headers) {
      for (const [k, v] of Object.entries(headers)) {
        if (typeof v === "string") {
          responseHeaders.set(k, v);
        } else {
          responseHeaders.delete(k);
          for (const v2 of v) {
            responseHeaders.append(k, v2);
          }
        }
      }
    }
    const status = typeof arg === "number" ? arg : arg?.status ?? this.#status;
    return new Response(data, {
      status,
      headers: responseHeaders
    });
  }
  newResponse = (...args) => this.#newResponse(...args);
  body = (data, arg, headers) => this.#newResponse(data, arg, headers);
  text = (text, arg, headers) => {
    return !this.#preparedHeaders && !this.#status && !arg && !headers && !this.finalized ? new Response(text) : this.#newResponse(text, arg, setDefaultContentType(TEXT_PLAIN, headers));
  };
  json = (object2, arg, headers) => {
    return this.#newResponse(JSON.stringify(object2), arg, setDefaultContentType("application/json", headers));
  };
  html = (html, arg, headers) => {
    const res = (html2) => this.#newResponse(html2, arg, setDefaultContentType("text/html; charset=UTF-8", headers));
    return typeof html === "object" ? resolveCallback(html, HtmlEscapedCallbackPhase.Stringify, false, {}).then(res) : res(html);
  };
  redirect = (location, status) => {
    const locationString = String(location);
    this.header("Location", !/[^\x00-\xFF]/.test(locationString) ? locationString : encodeURI(locationString));
    return this.newResponse(null, status ?? 302);
  };
  notFound = () => {
    this.#notFoundHandler ??= () => new Response();
    return this.#notFoundHandler(this);
  };
};
var METHOD_NAME_ALL = "ALL";
var METHOD_NAME_ALL_LOWERCASE = "all";
var METHODS = ["get", "post", "put", "delete", "options", "patch"];
var UnsupportedPathError = class extends Error {
};
var COMPOSED_HANDLER = "__COMPOSED_HANDLER";
var notFoundHandler = (c) => {
  return c.text("404 Not Found", 404);
};
var errorHandler = (err, c) => {
  if ("getResponse" in err) {
    const res = err.getResponse();
    return c.newResponse(res.body, res);
  }
  console.error(err);
  return c.text("Internal Server Error", 500);
};
var Hono$1 = class Hono {
  get;
  post;
  put;
  delete;
  options;
  patch;
  all;
  on;
  use;
  router;
  getPath;
  _basePath = "/";
  #path = "/";
  routes = [];
  constructor(options = {}) {
    const allMethods = [...METHODS, METHOD_NAME_ALL_LOWERCASE];
    allMethods.forEach((method) => {
      this[method] = (args1, ...args) => {
        if (typeof args1 === "string") {
          this.#path = args1;
        } else {
          this.#addRoute(method, this.#path, args1);
        }
        args.forEach((handler) => {
          this.#addRoute(method, this.#path, handler);
        });
        return this;
      };
    });
    this.on = (method, path, ...handlers) => {
      for (const p of [path].flat()) {
        this.#path = p;
        for (const m of [method].flat()) {
          handlers.map((handler) => {
            this.#addRoute(m.toUpperCase(), this.#path, handler);
          });
        }
      }
      return this;
    };
    this.use = (arg1, ...handlers) => {
      if (typeof arg1 === "string") {
        this.#path = arg1;
      } else {
        this.#path = "*";
        handlers.unshift(arg1);
      }
      handlers.forEach((handler) => {
        this.#addRoute(METHOD_NAME_ALL, this.#path, handler);
      });
      return this;
    };
    const {
      strict,
      ...optionsWithoutStrict
    } = options;
    Object.assign(this, optionsWithoutStrict);
    this.getPath = strict ?? true ? options.getPath ?? getPath : getPathNoStrict;
  }
  #clone() {
    const clone = new Hono$1({
      router: this.router,
      getPath: this.getPath
    });
    clone.errorHandler = this.errorHandler;
    clone.#notFoundHandler = this.#notFoundHandler;
    clone.routes = this.routes;
    return clone;
  }
  #notFoundHandler = notFoundHandler;
  errorHandler = errorHandler;
  route(path, app) {
    const subApp = this.basePath(path);
    app.routes.map((r) => {
      let handler;
      if (app.errorHandler === errorHandler) {
        handler = r.handler;
      } else {
        handler = async (c, next) => (await compose([], app.errorHandler)(c, () => r.handler(c, next))).res;
        handler[COMPOSED_HANDLER] = r.handler;
      }
      subApp.#addRoute(r.method, r.path, handler);
    });
    return this;
  }
  basePath(path) {
    const subApp = this.#clone();
    subApp._basePath = mergePath(this._basePath, path);
    return subApp;
  }
  onError = (handler) => {
    this.errorHandler = handler;
    return this;
  };
  notFound = (handler) => {
    this.#notFoundHandler = handler;
    return this;
  };
  mount(path, applicationHandler, options) {
    let replaceRequest;
    let optionHandler;
    if (options) {
      if (typeof options === "function") {
        optionHandler = options;
      } else {
        optionHandler = options.optionHandler;
        if (options.replaceRequest === false) {
          replaceRequest = (request) => request;
        } else {
          replaceRequest = options.replaceRequest;
        }
      }
    }
    const getOptions = optionHandler ? (c) => {
      const options2 = optionHandler(c);
      return Array.isArray(options2) ? options2 : [options2];
    } : (c) => {
      let executionContext = void 0;
      try {
        executionContext = c.executionCtx;
      } catch {
      }
      return [c.env, executionContext];
    };
    replaceRequest ||= (() => {
      const mergedPath = mergePath(this._basePath, path);
      const pathPrefixLength = mergedPath === "/" ? 0 : mergedPath.length;
      return (request) => {
        const url = new URL(request.url);
        url.pathname = url.pathname.slice(pathPrefixLength) || "/";
        return new Request(url, request);
      };
    })();
    const handler = async (c, next) => {
      const res = await applicationHandler(replaceRequest(c.req.raw), ...getOptions(c));
      if (res) {
        return res;
      }
      await next();
    };
    this.#addRoute(METHOD_NAME_ALL, mergePath(path, "*"), handler);
    return this;
  }
  #addRoute(method, path, handler) {
    method = method.toUpperCase();
    path = mergePath(this._basePath, path);
    const r = {
      basePath: this._basePath,
      path,
      method,
      handler
    };
    this.router.add(method, path, [handler, r]);
    this.routes.push(r);
  }
  #handleError(err, c) {
    if (err instanceof Error) {
      return this.errorHandler(err, c);
    }
    throw err;
  }
  #dispatch(request, executionCtx, env, method) {
    if (method === "HEAD") {
      return (async () => new Response(null, await this.#dispatch(request, executionCtx, env, "GET")))();
    }
    const path = this.getPath(request, {
      env
    });
    const matchResult = this.router.match(method, path);
    const c = new Context(request, {
      path,
      matchResult,
      env,
      executionCtx,
      notFoundHandler: this.#notFoundHandler
    });
    if (matchResult[0].length === 1) {
      let res;
      try {
        res = matchResult[0][0][0][0](c, async () => {
          c.res = await this.#notFoundHandler(c);
        });
      } catch (err) {
        return this.#handleError(err, c);
      }
      return res instanceof Promise ? res.then((resolved) => resolved || (c.finalized ? c.res : this.#notFoundHandler(c))).catch((err) => this.#handleError(err, c)) : res ?? this.#notFoundHandler(c);
    }
    const composed = compose(matchResult[0], this.errorHandler, this.#notFoundHandler);
    return (async () => {
      try {
        const context = await composed(c);
        if (!context.finalized) {
          throw new Error("Context is not finalized. Did you forget to return a Response object or `await next()`?");
        }
        return context.res;
      } catch (err) {
        return this.#handleError(err, c);
      }
    })();
  }
  fetch = (request, ...rest) => {
    return this.#dispatch(request, rest[1], rest[0], request.method);
  };
  request = (input2, requestInit, Env, executionCtx) => {
    if (input2 instanceof Request) {
      return this.fetch(requestInit ? new Request(input2, requestInit) : input2, Env, executionCtx);
    }
    input2 = input2.toString();
    return this.fetch(new Request(/^https?:\/\//.test(input2) ? input2 : `http://localhost${mergePath("/", input2)}`, requestInit), Env, executionCtx);
  };
  fire = () => {
    addEventListener("fetch", (event) => {
      event.respondWith(this.#dispatch(event.request, event, void 0, event.request.method));
    });
  };
};
var emptyParams = /* @__PURE__ */ Object.create(null);
var PatternRouter = class {
  name = "PatternRouter";
  #routes = [];
  add(method, path, handler) {
    const endsWithWildcard = path.at(-1) === "*";
    if (endsWithWildcard) {
      path = path.slice(0, -2);
    }
    if (path.at(-1) === "?") {
      path = path.slice(0, -1);
      this.add(method, path.replace(/\/[^/]+$/, ""), handler);
    }
    const parts = (path.match(/\/?(:\w+(?:{(?:(?:{[\d,]+})|[^}])+})?)|\/?[^\/\?]+/g) || []).map((part) => {
      const match = part.match(/^\/:([^{]+)(?:{(.*)})?/);
      return match ? `/(?<${match[1]}>${match[2] || "[^/]+"})` : part === "/*" ? "/[^/]+" : part.replace(/[.\\+*[^\]$()]/g, "\\$&");
    });
    try {
      this.#routes.push([new RegExp(`^${parts.join("")}${endsWithWildcard ? "" : "/?$"}`), method, handler]);
    } catch {
      throw new UnsupportedPathError();
    }
  }
  match(method, path) {
    const handlers = [];
    for (let i = 0, len = this.#routes.length; i < len; i++) {
      const [pattern, routeMethod, handler] = this.#routes[i];
      if (routeMethod === method || routeMethod === METHOD_NAME_ALL) {
        const match = pattern.exec(path);
        if (match) {
          handlers.push([handler, match.groups || emptyParams]);
        }
      }
    }
    return [handlers];
  }
};
var Hono2 = class extends Hono$1 {
  constructor(options = {}) {
    super(options);
    this.router = new PatternRouter();
  }
};
var validCookieNameRegEx = /^[\w!#$%&'*.^`|~+-]+$/;
var validCookieValueRegEx = /^[ !#-:<-[\]-~]*$/;
var parse = (cookie, name) => {
  if (name && cookie.indexOf(name) === -1) {
    return {};
  }
  const pairs = cookie.trim().split(";");
  const parsedCookie = {};
  for (let pairStr of pairs) {
    pairStr = pairStr.trim();
    const valueStartPos = pairStr.indexOf("=");
    if (valueStartPos === -1) {
      continue;
    }
    const cookieName = pairStr.substring(0, valueStartPos).trim();
    if (name && name !== cookieName || !validCookieNameRegEx.test(cookieName)) {
      continue;
    }
    let cookieValue = pairStr.substring(valueStartPos + 1).trim();
    if (cookieValue.startsWith('"') && cookieValue.endsWith('"')) {
      cookieValue = cookieValue.slice(1, -1);
    }
    if (validCookieValueRegEx.test(cookieValue)) {
      parsedCookie[cookieName] = cookieValue.indexOf("%") !== -1 ? tryDecode(cookieValue, decodeURIComponent_) : cookieValue;
      if (name) {
        break;
      }
    }
  }
  return parsedCookie;
};
var _serialize = (name, value, opt = {}) => {
  let cookie = `${name}=${value}`;
  if (name.startsWith("__Secure-") && !opt.secure) {
    throw new Error("__Secure- Cookie must have Secure attributes");
  }
  if (name.startsWith("__Host-")) {
    if (!opt.secure) {
      throw new Error("__Host- Cookie must have Secure attributes");
    }
    if (opt.path !== "/") {
      throw new Error('__Host- Cookie must have Path attributes with "/"');
    }
    if (opt.domain) {
      throw new Error("__Host- Cookie must not have Domain attributes");
    }
  }
  if (opt && typeof opt.maxAge === "number" && opt.maxAge >= 0) {
    if (opt.maxAge > 3456e4) {
      throw new Error("Cookies Max-Age SHOULD NOT be greater than 400 days (34560000 seconds) in duration.");
    }
    cookie += `; Max-Age=${opt.maxAge | 0}`;
  }
  if (opt.domain && opt.prefix !== "host") {
    cookie += `; Domain=${opt.domain}`;
  }
  if (opt.path) {
    cookie += `; Path=${opt.path}`;
  }
  if (opt.expires) {
    if (opt.expires.getTime() - Date.now() > 3456e7) {
      throw new Error("Cookies Expires SHOULD NOT be greater than 400 days (34560000 seconds) in the future.");
    }
    cookie += `; Expires=${opt.expires.toUTCString()}`;
  }
  if (opt.httpOnly) {
    cookie += "; HttpOnly";
  }
  if (opt.secure) {
    cookie += "; Secure";
  }
  if (opt.sameSite) {
    cookie += `; SameSite=${opt.sameSite.charAt(0).toUpperCase() + opt.sameSite.slice(1)}`;
  }
  if (opt.priority) {
    cookie += `; Priority=${opt.priority.charAt(0).toUpperCase() + opt.priority.slice(1)}`;
  }
  if (opt.partitioned) {
    if (!opt.secure) {
      throw new Error("Partitioned Cookie must have Secure attributes");
    }
    cookie += "; Partitioned";
  }
  return cookie;
};
var serialize = (name, value, opt) => {
  value = encodeURIComponent(value);
  return _serialize(name, value, opt);
};
var getCookie = (c, key, prefix2) => {
  const cookie = c.req.raw.headers.get("Cookie");
  if (typeof key === "string") {
    if (!cookie) {
      return void 0;
    }
    let finalKey = key;
    const obj2 = parse(cookie, finalKey);
    return obj2[finalKey];
  }
  if (!cookie) {
    return {};
  }
  const obj = parse(cookie);
  return obj;
};
var generateCookie = (name, value, opt) => {
  let cookie;
  if (opt?.prefix === "secure") {
    cookie = serialize("__Secure-" + name, value, {
      path: "/",
      ...opt,
      secure: true
    });
  } else if (opt?.prefix === "host") {
    cookie = serialize("__Host-" + name, value, {
      ...opt,
      path: "/",
      secure: true,
      domain: void 0
    });
  } else {
    cookie = serialize(name, value, {
      path: "/",
      ...opt
    });
  }
  return cookie;
};
var setCookie = (c, name, value, opt) => {
  const cookie = generateCookie(name, value, opt);
  c.header("Set-Cookie", cookie, {
    append: true
  });
};
var deleteCookie = (c, name, opt) => {
  const deletedCookie = getCookie(c, name);
  setCookie(c, name, "", {
    ...opt,
    maxAge: 0
  });
  return deletedCookie;
};
var SEPERATOR = String.fromCharCode(31);
function joinKey(key) {
  return key.join(SEPERATOR);
}
function splitKey(key) {
  return key.split(SEPERATOR);
}
var Storage;
((Storage2) => {
  function encode2(key) {
    return key.map((k) => k.replaceAll(SEPERATOR, ""));
  }
  function get(adapter, key) {
    return adapter.get(encode2(key));
  }
  Storage2.get = get;
  function set(adapter, key, value, ttl) {
    const expiry = ttl ? new Date(Date.now() + ttl * 1e3) : void 0;
    return adapter.set(encode2(key), value, expiry);
  }
  Storage2.set = set;
  function remove(adapter, key) {
    return adapter.remove(encode2(key));
  }
  Storage2.remove = remove;
  function scan(adapter, key) {
    return adapter.scan(encode2(key));
  }
  Storage2.scan = scan;
})(Storage ||= {});
var signingAlg = "ES256";
var encryptionAlg = "RSA-OAEP-512";
async function legacySigningKeys(storage) {
  const alg = "RS512";
  const results = [];
  const scanner = Storage.scan(storage, ["oauth:key"]);
  for await (const [_key, value] of scanner) {
    const publicKey = await importSPKI(value.publicKey, alg, {
      extractable: true
    });
    const privateKey = await importPKCS8(value.privateKey, alg);
    const jwk = await exportJWK(publicKey);
    jwk.kid = value.id;
    results.push({
      id: value.id,
      alg,
      created: new Date(value.created),
      public: publicKey,
      private: privateKey,
      expired: /* @__PURE__ */ new Date(1735858114e3),
      jwk
    });
  }
  return results;
}
async function signingKeys(storage) {
  const results = [];
  const scanner = Storage.scan(storage, ["signing:key"]);
  for await (const [_key, value] of scanner) {
    const publicKey = await importSPKI(value.publicKey, value.alg, {
      extractable: true
    });
    const privateKey = await importPKCS8(value.privateKey, value.alg);
    const jwk = await exportJWK(publicKey);
    jwk.kid = value.id;
    jwk.use = "sig";
    results.push({
      id: value.id,
      alg: signingAlg,
      created: new Date(value.created),
      expired: value.expired ? new Date(value.expired) : void 0,
      public: publicKey,
      private: privateKey,
      jwk
    });
  }
  results.sort((a, b) => b.created.getTime() - a.created.getTime());
  if (results.filter((item) => !item.expired).length) return results;
  const key = await generateKeyPair(signingAlg, {
    extractable: true
  });
  const serialized = {
    id: crypto.randomUUID(),
    publicKey: await exportSPKI(key.publicKey),
    privateKey: await exportPKCS8(key.privateKey),
    created: Date.now(),
    alg: signingAlg
  };
  await Storage.set(storage, ["signing:key", serialized.id], serialized);
  return signingKeys(storage);
}
async function encryptionKeys(storage) {
  const results = [];
  const scanner = Storage.scan(storage, ["encryption:key"]);
  for await (const [_key, value] of scanner) {
    const publicKey = await importSPKI(value.publicKey, value.alg, {
      extractable: true
    });
    const privateKey = await importPKCS8(value.privateKey, value.alg);
    const jwk = await exportJWK(publicKey);
    jwk.kid = value.id;
    results.push({
      id: value.id,
      alg: encryptionAlg,
      created: new Date(value.created),
      expired: value.expired ? new Date(value.expired) : void 0,
      public: publicKey,
      private: privateKey,
      jwk
    });
  }
  results.sort((a, b) => b.created.getTime() - a.created.getTime());
  if (results.filter((item) => !item.expired).length) return results;
  const key = await generateKeyPair(encryptionAlg, {
    extractable: true
  });
  const serialized = {
    id: crypto.randomUUID(),
    publicKey: await exportSPKI(key.publicKey),
    privateKey: await exportPKCS8(key.privateKey),
    created: Date.now(),
    alg: encryptionAlg
  };
  await Storage.set(storage, ["encryption:key", serialized.id], serialized);
  return encryptionKeys(storage);
}
var DOM_RENDERER = Symbol("RENDERER");
var DOM_ERROR_HANDLER = Symbol("ERROR_HANDLER");
var DOM_INTERNAL_TAG = Symbol("INTERNAL");
var PERMALINK = Symbol("PERMALINK");
var setInternalTagFlag = (fn) => {
  fn[DOM_INTERNAL_TAG] = true;
  return fn;
};
var createContextProviderFunction = (values) => ({
  value,
  children
}) => {
  if (!children) {
    return void 0;
  }
  const props = {
    children: [{
      tag: setInternalTagFlag(() => {
        values.push(value);
      }),
      props: {}
    }]
  };
  if (Array.isArray(children)) {
    props.children.push(...children.flat());
  } else {
    props.children.push(children);
  }
  props.children.push({
    tag: setInternalTagFlag(() => {
      values.pop();
    }),
    props: {}
  });
  const res = {
    tag: "",
    props,
    type: ""
  };
  res[DOM_ERROR_HANDLER] = (err) => {
    values.pop();
    throw err;
  };
  return res;
};
var globalContexts = [];
var createContext = (defaultValue) => {
  const values = [defaultValue];
  const context = (props) => {
    values.push(props.value);
    let string2;
    try {
      string2 = props.children ? (Array.isArray(props.children) ? new JSXFragmentNode("", {}, props.children) : props.children).toString() : "";
    } finally {
      values.pop();
    }
    if (string2 instanceof Promise) {
      return string2.then((resString) => raw(resString, resString.callbacks));
    } else {
      return raw(string2);
    }
  };
  context.values = values;
  context.Provider = context;
  context[DOM_RENDERER] = createContextProviderFunction(values);
  globalContexts.push(context);
  return context;
};
var useContext = (context) => {
  return context.values.at(-1);
};
var deDupeKeyMap = {
  title: [],
  script: ["src"],
  style: ["data-href"],
  link: ["href"],
  meta: ["name", "httpEquiv", "charset", "itemProp"]
};
var domRenderers = {};
var dataPrecedenceAttr = "data-precedence";
var toArray = (children) => Array.isArray(children) ? children : [children];
var metaTagMap = /* @__PURE__ */ new WeakMap();
var insertIntoHead = (tagName, tag, props, precedence) => ({
  buffer,
  context
}) => {
  if (!buffer) {
    return;
  }
  const map = metaTagMap.get(context) || {};
  metaTagMap.set(context, map);
  const tags = map[tagName] ||= [];
  let duped = false;
  const deDupeKeys = deDupeKeyMap[tagName];
  if (deDupeKeys.length > 0) {
    LOOP: for (const [, tagProps] of tags) {
      for (const key of deDupeKeys) {
        if ((tagProps?.[key] ?? null) === props?.[key]) {
          duped = true;
          break LOOP;
        }
      }
    }
  }
  if (duped) {
    buffer[0] = buffer[0].replaceAll(tag, "");
  } else if (deDupeKeys.length > 0) {
    tags.push([tag, props, precedence]);
  } else {
    tags.unshift([tag, props, precedence]);
  }
  if (buffer[0].indexOf("</head>") !== -1) {
    let insertTags;
    if (precedence === void 0) {
      insertTags = tags.map(([tag2]) => tag2);
    } else {
      const precedences = [];
      insertTags = tags.map(([tag2, , precedence2]) => {
        let order = precedences.indexOf(precedence2);
        if (order === -1) {
          precedences.push(precedence2);
          order = precedences.length - 1;
        }
        return [tag2, order];
      }).sort((a, b) => a[1] - b[1]).map(([tag2]) => tag2);
    }
    insertTags.forEach((tag2) => {
      buffer[0] = buffer[0].replaceAll(tag2, "");
    });
    buffer[0] = buffer[0].replace(/(?=<\/head>)/, insertTags.join(""));
  }
};
var returnWithoutSpecialBehavior = (tag, children, props) => raw(new JSXNode(tag, props, toArray(children ?? [])).toString());
var documentMetadataTag = (tag, children, props, sort) => {
  if ("itemProp" in props) {
    return returnWithoutSpecialBehavior(tag, children, props);
  }
  let {
    precedence,
    blocking,
    ...restProps
  } = props;
  precedence = sort ? precedence ?? "" : void 0;
  if (sort) {
    restProps[dataPrecedenceAttr] = precedence;
  }
  const string2 = new JSXNode(tag, restProps, toArray(children || [])).toString();
  if (string2 instanceof Promise) {
    return string2.then((resString) => raw(string2, [...resString.callbacks || [], insertIntoHead(tag, resString, restProps, precedence)]));
  } else {
    return raw(string2, [insertIntoHead(tag, string2, restProps, precedence)]);
  }
};
var title = ({
  children,
  ...props
}) => {
  const nameSpaceContext2 = getNameSpaceContext();
  if (nameSpaceContext2) {
    const context = useContext(nameSpaceContext2);
    if (context === "svg" || context === "head") {
      return new JSXNode("title", props, toArray(children ?? []));
    }
  }
  return documentMetadataTag("title", children, props, false);
};
var script = ({
  children,
  ...props
}) => {
  const nameSpaceContext2 = getNameSpaceContext();
  if (["src", "async"].some((k) => !props[k]) || nameSpaceContext2 && useContext(nameSpaceContext2) === "head") {
    return returnWithoutSpecialBehavior("script", children, props);
  }
  return documentMetadataTag("script", children, props, false);
};
var style = ({
  children,
  ...props
}) => {
  if (!["href", "precedence"].every((k) => k in props)) {
    return returnWithoutSpecialBehavior("style", children, props);
  }
  props["data-href"] = props.href;
  delete props.href;
  return documentMetadataTag("style", children, props, true);
};
var link = ({
  children,
  ...props
}) => {
  if (["onLoad", "onError"].some((k) => k in props) || props.rel === "stylesheet" && (!("precedence" in props) || "disabled" in props)) {
    return returnWithoutSpecialBehavior("link", children, props);
  }
  return documentMetadataTag("link", children, props, "precedence" in props);
};
var meta = ({
  children,
  ...props
}) => {
  const nameSpaceContext2 = getNameSpaceContext();
  if (nameSpaceContext2 && useContext(nameSpaceContext2) === "head") {
    return returnWithoutSpecialBehavior("meta", children, props);
  }
  return documentMetadataTag("meta", children, props, false);
};
var newJSXNode = (tag, {
  children,
  ...props
}) => new JSXNode(tag, props, toArray(children ?? []));
var form = (props) => {
  if (typeof props.action === "function") {
    props.action = PERMALINK in props.action ? props.action[PERMALINK] : void 0;
  }
  return newJSXNode("form", props);
};
var formActionableElement = (tag, props) => {
  if (typeof props.formAction === "function") {
    props.formAction = PERMALINK in props.formAction ? props.formAction[PERMALINK] : void 0;
  }
  return newJSXNode(tag, props);
};
var input = (props) => formActionableElement("input", props);
var button = (props) => formActionableElement("button", props);
const intrinsicElementTags = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  button,
  form,
  input,
  link,
  meta,
  script,
  style,
  title
}, Symbol.toStringTag, { value: "Module" }));
var normalizeElementKeyMap = /* @__PURE__ */ new Map([["className", "class"], ["htmlFor", "for"], ["crossOrigin", "crossorigin"], ["httpEquiv", "http-equiv"], ["itemProp", "itemprop"], ["fetchPriority", "fetchpriority"], ["noModule", "nomodule"], ["formAction", "formaction"]]);
var normalizeIntrinsicElementKey = (key) => normalizeElementKeyMap.get(key) || key;
var styleObjectForEach = (style2, fn) => {
  for (const [k, v] of Object.entries(style2)) {
    const key = k[0] === "-" || !/[A-Z]/.test(k) ? k : k.replace(/[A-Z]/g, (m) => `-${m.toLowerCase()}`);
    fn(key, v == null ? null : typeof v === "number" ? !key.match(/^(?:a|border-im|column(?:-c|s)|flex(?:$|-[^b])|grid-(?:ar|[^a])|font-w|li|or|sca|st|ta|wido|z)|ty$/) ? `${v}px` : `${v}` : v);
  }
};
var nameSpaceContext = void 0;
var getNameSpaceContext = () => nameSpaceContext;
var toSVGAttributeName = (key) => /[A-Z]/.test(key) && key.match(/^(?:al|basel|clip(?:Path|Rule)$|co|do|fill|fl|fo|gl|let|lig|i|marker[EMS]|o|pai|pointe|sh|st[or]|text[^L]|tr|u|ve|w)/) ? key.replace(/([A-Z])/g, "-$1").toLowerCase() : key;
var emptyTags = ["area", "base", "br", "col", "embed", "hr", "img", "input", "keygen", "link", "meta", "param", "source", "track", "wbr"];
var booleanAttributes = ["allowfullscreen", "async", "autofocus", "autoplay", "checked", "controls", "default", "defer", "disabled", "download", "formnovalidate", "hidden", "inert", "ismap", "itemscope", "loop", "multiple", "muted", "nomodule", "novalidate", "open", "playsinline", "readonly", "required", "reversed", "selected"];
var childrenToStringToBuffer = (children, buffer) => {
  for (let i = 0, len = children.length; i < len; i++) {
    const child = children[i];
    if (typeof child === "string") {
      escapeToBuffer(child, buffer);
    } else if (typeof child === "boolean" || child === null || child === void 0) {
      continue;
    } else if (child instanceof JSXNode) {
      child.toStringToBuffer(buffer);
    } else if (typeof child === "number" || child.isEscaped) {
      buffer[0] += child;
    } else if (child instanceof Promise) {
      buffer.unshift("", child);
    } else {
      childrenToStringToBuffer(child, buffer);
    }
  }
};
var JSXNode = class {
  tag;
  props;
  key;
  children;
  isEscaped = true;
  localContexts;
  constructor(tag, props, children) {
    this.tag = tag;
    this.props = props;
    this.children = children;
  }
  get type() {
    return this.tag;
  }
  get ref() {
    return this.props.ref || null;
  }
  toString() {
    const buffer = [""];
    this.localContexts?.forEach(([context, value]) => {
      context.values.push(value);
    });
    try {
      this.toStringToBuffer(buffer);
    } finally {
      this.localContexts?.forEach(([context]) => {
        context.values.pop();
      });
    }
    return buffer.length === 1 ? "callbacks" in buffer ? resolveCallbackSync(raw(buffer[0], buffer.callbacks)).toString() : buffer[0] : stringBufferToString(buffer, buffer.callbacks);
  }
  toStringToBuffer(buffer) {
    const tag = this.tag;
    const props = this.props;
    let {
      children
    } = this;
    buffer[0] += `<${tag}`;
    const normalizeKey = nameSpaceContext && useContext(nameSpaceContext) === "svg" ? (key) => toSVGAttributeName(normalizeIntrinsicElementKey(key)) : (key) => normalizeIntrinsicElementKey(key);
    for (let [key, v] of Object.entries(props)) {
      key = normalizeKey(key);
      if (key === "children") ;
      else if (key === "style" && typeof v === "object") {
        let styleStr = "";
        styleObjectForEach(v, (property, value) => {
          if (value != null) {
            styleStr += `${styleStr ? ";" : ""}${property}:${value}`;
          }
        });
        buffer[0] += ' style="';
        escapeToBuffer(styleStr, buffer);
        buffer[0] += '"';
      } else if (typeof v === "string") {
        buffer[0] += ` ${key}="`;
        escapeToBuffer(v, buffer);
        buffer[0] += '"';
      } else if (v === null || v === void 0) ;
      else if (typeof v === "number" || v.isEscaped) {
        buffer[0] += ` ${key}="${v}"`;
      } else if (typeof v === "boolean" && booleanAttributes.includes(key)) {
        if (v) {
          buffer[0] += ` ${key}=""`;
        }
      } else if (key === "dangerouslySetInnerHTML") {
        if (children.length > 0) {
          throw new Error("Can only set one of `children` or `props.dangerouslySetInnerHTML`.");
        }
        children = [raw(v.__html)];
      } else if (v instanceof Promise) {
        buffer[0] += ` ${key}="`;
        buffer.unshift('"', v);
      } else if (typeof v === "function") {
        if (!key.startsWith("on") && key !== "ref") {
          throw new Error(`Invalid prop '${key}' of type 'function' supplied to '${tag}'.`);
        }
      } else {
        buffer[0] += ` ${key}="`;
        escapeToBuffer(v.toString(), buffer);
        buffer[0] += '"';
      }
    }
    if (emptyTags.includes(tag) && children.length === 0) {
      buffer[0] += "/>";
      return;
    }
    buffer[0] += ">";
    childrenToStringToBuffer(children, buffer);
    buffer[0] += `</${tag}>`;
  }
};
var JSXFunctionNode = class extends JSXNode {
  toStringToBuffer(buffer) {
    const {
      children
    } = this;
    const props = {
      ...this.props
    };
    if (children.length) {
      props.children = children.length === 1 ? children[0] : children;
    }
    const res = this.tag.call(null, props);
    if (typeof res === "boolean" || res == null) {
      return;
    } else if (res instanceof Promise) {
      if (globalContexts.length === 0) {
        buffer.unshift("", res);
      } else {
        const currentContexts = globalContexts.map((c) => [c, c.values.at(-1)]);
        buffer.unshift("", res.then((childRes) => {
          if (childRes instanceof JSXNode) {
            childRes.localContexts = currentContexts;
          }
          return childRes;
        }));
      }
    } else if (res instanceof JSXNode) {
      res.toStringToBuffer(buffer);
    } else if (typeof res === "number" || res.isEscaped) {
      buffer[0] += res;
      if (res.callbacks) {
        buffer.callbacks ||= [];
        buffer.callbacks.push(...res.callbacks);
      }
    } else {
      escapeToBuffer(res, buffer);
    }
  }
};
var JSXFragmentNode = class extends JSXNode {
  toStringToBuffer(buffer) {
    childrenToStringToBuffer(this.children, buffer);
  }
};
var initDomRenderer = false;
var jsxFn = (tag, props, children) => {
  if (!initDomRenderer) {
    for (const k in domRenderers) {
      intrinsicElementTags[k][DOM_RENDERER] = domRenderers[k];
    }
    initDomRenderer = true;
  }
  if (typeof tag === "function") {
    return new JSXFunctionNode(tag, props, children);
  } else if (intrinsicElementTags[tag]) {
    return new JSXFunctionNode(intrinsicElementTags[tag], props, children);
  } else if (tag === "svg" || tag === "head") {
    nameSpaceContext ||= createContext("");
    return new JSXNode(tag, props, [new JSXFunctionNode(nameSpaceContext, {
      value: tag
    }, children)]);
  } else {
    return new JSXNode(tag, props, children);
  }
};
var Fragment = ({
  children
}) => {
  return new JSXFragmentNode("", {
    children
  }, Array.isArray(children) ? children : children ? [children] : []);
};
function jsxDEV(tag, props, key) {
  let node;
  if (!props || !("children" in props)) {
    node = jsxFn(tag, props, []);
  } else {
    const children = props.children;
    node = Array.isArray(children) ? jsxFn(tag, props, children) : jsxFn(tag, props, [children]);
  }
  node.key = key;
  return node;
}
var ui_default = `@import url("https://unpkg.com/tailwindcss@3.4.15/src/css/preflight.css");

:root {
  --color-background-dark: #0e0e11;
  --color-background-light: #ffffff;
  --color-primary-dark: #6772e5;
  --color-primary-light: #6772e5;

  --color-background-success-dark: oklch(0.3 0.04 172);
  --color-background-success-light: oklch(from var(--color-background-success-dark) 0.83 c h);
  --color-success-dark: oklch(from var(--color-background-success-dark) 0.92 c h);
  --color-success-light: oklch(from var(--color-background-success-dark) 0.25 c h);

  --color-background-error-dark: oklch(0.32 0.07 15);
  --color-background-error-light: oklch(from var(--color-background-error-dark) 0.92 c h);
  --color-error-dark: oklch(from var(--color-background-error-dark) 0.92 c h);
  --color-error-light: oklch(from var(--color-background-error-dark) 0.25 c h);

  --border-radius: 0;

  --color-background: var(--color-background-dark);
  --color-primary: var(--color-primary-dark);

  --color-background-success: var(--color-background-success-dark);
  --color-success: var(--color-success-dark);
  --color-background-error: var(--color-background-error-dark);
  --color-error: var(--color-error-dark);

  @media (prefers-color-scheme: light) {
    --color-background: var(--color-background-light);
    --color-primary: var(--color-primary-light);

    --color-background-success: var(--color-background-success-light);
    --color-success: var(--color-success-light);
    --color-background-error: var(--color-background-error-light);
    --color-error: var(--color-error-light);
  }

  --color-high: oklch(
    from var(--color-background) clamp(0, calc((l - 0.714) * -1000), 1) 0 0
  );
  --color-low: oklch(from var(--color-background) clamp(0, calc((l - 0.714) * 1000), 1) 0 0);
  --lightness-high: color-mix(
    in oklch,
    var(--color-high) 0%,
    oklch(var(--color-high) 0 0)
  );
  --lightness-low: color-mix(
    in oklch,
    var(--color-low) 0%,
    oklch(var(--color-low) 0 0)
  );
  --font-family: ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji",
    "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji";
  --font-scale: 1;

  --font-size-xs: calc(0.75rem * var(--font-scale));
  --font-size-sm: calc(0.875rem * var(--font-scale));
  --font-size-md: calc(1rem * var(--font-scale));
  --font-size-lg: calc(1.125rem * var(--font-scale));
  --font-size-xl: calc(1.25rem * var(--font-scale));
  --font-size-2xl: calc(1.5rem * var(--font-scale));
}

[data-component="root"] {
  font-family: var(--font-family);
  background-color: var(--color-background);
  padding: 1rem;
  color: white;
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-direction: column;
  user-select: none;
  color: var(--color-high);
}

[data-component="center"] {
  width: 380px;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;

  &[data-size="small"] {
    width: 300px;
  }
}

[data-component="link"] {
  text-decoration: underline;
  text-underline-offset: 0.125rem;
  font-weight: 600;
}

[data-component="label"] {
  display: flex;
  gap: 0.75rem;
  flex-direction: column;
  font-size: var(--font-size-xs);
}

[data-component="logo"] {
  margin: 0 auto;
  height: 2.5rem;
  width: auto;
  display: none;

  @media (prefers-color-scheme: light) {
    &[data-mode="light"] {
      display: block;
    }
  }

  @media (prefers-color-scheme: dark) {
    &[data-mode="dark"] {
      display: block;
    }
  }
}

[data-component="logo-default"] {
  margin: 0 auto;
  height: 2.5rem;
  width: auto;

  @media (prefers-color-scheme: light) {
    color: var(--color-high);
  }

  @media (prefers-color-scheme: dark) {
    color: var(--color-high);
  }
}

[data-component="input"] {
  width: 100%;
  height: 2.5rem;
  padding: 0 1rem;
  border: 1px solid transparent;
  --background: oklch(
    from var(--color-background) calc(l + (-0.06 * clamp(0, calc((l - 0.714) * 1000), 1) + 0.03)) c h

  );
  background: var(--background);
  border-color: oklch(
    from var(--color-background)
      calc(clamp(0.22, l + (-0.12 * clamp(0, calc((l - 0.714) * 1000), 1) + 0.06), 0.88)) c h
  );
  border-radius: calc(var(--border-radius) * 0.25rem);
  font-size: var(--font-size-sm);
  outline: none;

  &:focus {
    border-color: oklch(
      from var(--color-background)
        calc(clamp(0.3, l + (-0.2 * clamp(0, calc((l - 0.714) * 1000), 1) + 0.1), 0.7)) c h
    );
  }

  &:user-invalid:not(:focus) {
    border-color: oklch(0.4 0.09 7.91);
  }
}

[data-component="button"] {
  height: 2.5rem;
  cursor: pointer;
  border: 0;
  font-weight: 500;
  font-size: var(--font-size-sm);
  border-radius: calc(var(--border-radius) * 0.25rem);
  display: flex;
  gap: 0.75rem;
  align-items: center;
  justify-content: center;
  background: var(--color-primary);
  color: oklch(from var(--color-primary) clamp(0, calc((l - 0.714) * -1000), 1) 0 0);

  &[data-color="ghost"] {
    background: transparent;
    color: var(--color-high);
    border: 1px solid
      oklch(
        from var(--color-background)
          calc(clamp(0.22, l + (-0.12 * clamp(0, calc((l - 0.714) * 1000), 1) + 0.06), 0.88)) c h
      );
  }

  [data-slot="icon"] {
    width: 16px;
    height: 16px;

    svg {
      width: 100%;
      height: 100%;
    }
  }
}

[data-component="form"] {
  max-width: 100%;
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin: 0;
}

[data-component="form-alert"] {
  height: 2.5rem;
  display: flex;
  align-items: center;
  padding: 0 1rem;
  border-radius: calc(var(--border-radius) * 0.25rem);
  background: var(--color-background-error);
  color: var(--color-error);
  text-align: left;
  font-size: 0.75rem;
  gap: 0.5rem;

  &[data-color="success"] {
    background: var(--color-background-success);
    color: var(--color-success);

    [data-slot="icon-success"] { display: block; }
    [data-slot="icon-danger"] { display: none; }
  }

  &:has([data-slot="message"]:empty) {
    display: none;
  }

  [data-slot="icon-success"],
  [data-slot="icon-danger"] {
    width: 1rem;
    height: 1rem;
  }
  [data-slot="icon-success"] { display: none; }
}

[data-component="form-footer"] {
  display: flex;
  gap: 1rem;
  font-size: 0.75rem;
  align-items: center;
  justify-content: center;

  &:has(> :nth-child(2)) {
    justify-content: space-between;
  }
}
`;
var THEME_OPENAUTH = {
  title: "OpenAuth",
  radius: "none",
  background: {
    dark: "black",
    light: "white"
  },
  primary: {
    dark: "white",
    light: "black"
  },
  font: {
    family: "IBM Plex Sans, sans-serif"
  },
  css: `
    @import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@100;200;300;400;500;600;700&display=swap');
  `
};
function getTheme() {
  return globalThis.OPENAUTH_THEME || THEME_OPENAUTH;
}
function Layout(props) {
  const theme = getTheme();
  function get(key, mode) {
    if (!theme) return;
    if (!theme[key]) return;
    if (typeof theme[key] === "string") return theme[key];
    return theme[key][mode];
  }
  const radius = (() => {
    if (theme?.radius === "none") return "0";
    if (theme?.radius === "sm") return "1";
    if (theme?.radius === "md") return "1.25";
    if (theme?.radius === "lg") return "1.5";
    if (theme?.radius === "full") return "1000000000001";
    return "1";
  })();
  const hasLogo = get("logo", "light") && get("logo", "dark");
  return /* @__PURE__ */ jsxDEV("html", {
    style: {
      "--color-background-light": get("background", "light"),
      "--color-background-dark": get("background", "dark"),
      "--color-primary-light": get("primary", "light"),
      "--color-primary-dark": get("primary", "dark"),
      "--font-family": theme?.font?.family,
      "--font-scale": theme?.font?.scale,
      "--border-radius": radius
    },
    children: [/* @__PURE__ */ jsxDEV("head", {
      children: [/* @__PURE__ */ jsxDEV("title", {
        children: theme?.title || "OpenAuthJS"
      }, void 0, false, void 0, this), /* @__PURE__ */ jsxDEV("meta", {
        charset: "utf-8"
      }, void 0, false, void 0, this), /* @__PURE__ */ jsxDEV("meta", {
        name: "viewport",
        content: "width=device-width, initial-scale=1"
      }, void 0, false, void 0, this), theme?.favicon ? /* @__PURE__ */ jsxDEV("link", {
        rel: "icon",
        href: theme?.favicon
      }, void 0, false, void 0, this) : /* @__PURE__ */ jsxDEV(Fragment, {
        children: [/* @__PURE__ */ jsxDEV("link", {
          rel: "icon",
          href: "https://openauth.js.org/favicon.ico",
          sizes: "48x48"
        }, void 0, false, void 0, this), /* @__PURE__ */ jsxDEV("link", {
          rel: "icon",
          href: "https://openauth.js.org/favicon.svg",
          media: "(prefers-color-scheme: light)"
        }, void 0, false, void 0, this), /* @__PURE__ */ jsxDEV("link", {
          rel: "icon",
          href: "https://openauth.js.org/favicon-dark.svg",
          media: "(prefers-color-scheme: dark)"
        }, void 0, false, void 0, this), /* @__PURE__ */ jsxDEV("link", {
          rel: "shortcut icon",
          href: "https://openauth.js.org/favicon.svg",
          type: "image/svg+xml"
        }, void 0, false, void 0, this)]
      }, void 0, true, void 0, this), /* @__PURE__ */ jsxDEV("style", {
        dangerouslySetInnerHTML: {
          __html: ui_default
        }
      }, void 0, false, void 0, this), theme?.css && /* @__PURE__ */ jsxDEV("style", {
        dangerouslySetInnerHTML: {
          __html: theme.css
        }
      }, void 0, false, void 0, this)]
    }, void 0, true, void 0, this), /* @__PURE__ */ jsxDEV("body", {
      children: /* @__PURE__ */ jsxDEV("div", {
        "data-component": "root",
        children: /* @__PURE__ */ jsxDEV("div", {
          "data-component": "center",
          "data-size": props.size,
          children: [hasLogo ? /* @__PURE__ */ jsxDEV(Fragment, {
            children: [/* @__PURE__ */ jsxDEV("img", {
              "data-component": "logo",
              src: get("logo", "light"),
              "data-mode": "light"
            }, void 0, false, void 0, this), /* @__PURE__ */ jsxDEV("img", {
              "data-component": "logo",
              src: get("logo", "dark"),
              "data-mode": "dark"
            }, void 0, false, void 0, this)]
          }, void 0, true, void 0, this) : ICON_OPENAUTH, props.children]
        }, void 0, true, void 0, this)
      }, void 0, false, void 0, this)
    }, void 0, false, void 0, this)]
  }, void 0);
}
var ICON_OPENAUTH = /* @__PURE__ */ jsxDEV("svg", {
  "data-component": "logo-default",
  width: "51",
  height: "51",
  viewBox: "0 0 51 51",
  fill: "none",
  xmlns: "http://www.w3.org/2000/svg",
  children: /* @__PURE__ */ jsxDEV("path", {
    d: "M0 50.2303V0.12854H50.1017V50.2303H0ZM3.08002 11.8326H11.7041V3.20856H3.08002V11.8326ZM14.8526 11.8326H23.4766V3.20856H14.8526V11.8326ZM26.5566 11.8326H35.1807V3.20856H26.5566V11.8326ZM38.3292 11.8326H47.0217V3.20856H38.3292V11.8326ZM3.08002 23.6052H11.7041V14.9811H3.08002V23.6052ZM14.8526 23.6052H23.4766V14.9811H14.8526V23.6052ZM26.5566 23.6052H35.1807V14.9811H26.5566V23.6052ZM38.3292 23.6052H47.0217V14.9811H38.3292V23.6052ZM3.08002 35.3092H11.7041V26.6852H3.08002V35.3092ZM14.8526 35.3092H23.4766V26.6852H14.8526V35.3092ZM26.5566 35.3092H35.1807V26.6852H26.5566V35.3092ZM38.3292 35.3092H47.0217V26.6852H38.3292V35.3092ZM3.08002 47.1502H11.7041V38.3893H3.08002V47.1502ZM14.8526 47.1502H23.4766V38.3893H14.8526V47.1502ZM26.5566 47.1502H35.1807V38.3893H26.5566V47.1502ZM38.3292 47.1502H47.0217V38.3893H38.3292V47.1502Z",
    fill: "currentColor"
  }, void 0, false, void 0, void 0)
}, void 0);
function Select(props) {
  return async (providers, _req) => {
    const jsx = /* @__PURE__ */ jsxDEV(Layout, {
      children: /* @__PURE__ */ jsxDEV("div", {
        "data-component": "form",
        children: Object.entries(providers).map(([key, type]) => {
          const icon = ICON[key];
          return /* @__PURE__ */ jsxDEV("a", {
            href: `/${key}/authorize`,
            "data-component": "button",
            "data-color": "ghost",
            children: [icon && /* @__PURE__ */ jsxDEV("i", {
              "data-slot": "icon",
              children: icon
            }, void 0, false, void 0, this), "Continue with ", DISPLAY[type] || type]
          }, void 0, true, void 0, this);
        })
      }, void 0, false, void 0, this)
    }, void 0);
    return new Response(jsx.toString(), {
      headers: {
        "Content-Type": "text/html"
      }
    });
  };
}
var DISPLAY = {
  twitch: "Twitch",
  google: "Google",
  github: "GitHub",
  apple: "Apple",
  x: "X",
  facebook: "Facebook",
  microsoft: "Microsoft",
  slack: "Slack"
};
var ICON = {
  code: /* @__PURE__ */ jsxDEV("svg", {
    fill: "currentColor",
    viewBox: "0 0 52 52",
    "data-name": "Layer 1",
    xmlns: "http://www.w3.org/2000/svg",
    children: /* @__PURE__ */ jsxDEV("path", {
      d: "M8.55,36.91A6.55,6.55,0,1,1,2,43.45,6.54,6.54,0,0,1,8.55,36.91Zm17.45,0a6.55,6.55,0,1,1-6.55,6.54A6.55,6.55,0,0,1,26,36.91Zm17.45,0a6.55,6.55,0,1,1-6.54,6.54A6.54,6.54,0,0,1,43.45,36.91ZM8.55,19.45A6.55,6.55,0,1,1,2,26,6.55,6.55,0,0,1,8.55,19.45Zm17.45,0A6.55,6.55,0,1,1,19.45,26,6.56,6.56,0,0,1,26,19.45Zm17.45,0A6.55,6.55,0,1,1,36.91,26,6.55,6.55,0,0,1,43.45,19.45ZM8.55,2A6.55,6.55,0,1,1,2,8.55,6.54,6.54,0,0,1,8.55,2ZM26,2a6.55,6.55,0,1,1-6.55,6.55A6.55,6.55,0,0,1,26,2ZM43.45,2a6.55,6.55,0,1,1-6.54,6.55A6.55,6.55,0,0,1,43.45,2Z",
      "fill-rule": "evenodd"
    }, void 0, false, void 0, void 0)
  }, void 0),
  password: /* @__PURE__ */ jsxDEV("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 24 24",
    fill: "currentColor",
    children: /* @__PURE__ */ jsxDEV("path", {
      "fill-rule": "evenodd",
      d: "M12 1.5a5.25 5.25 0 0 0-5.25 5.25v3a3 3 0 0 0-3 3v6.75a3 3 0 0 0 3 3h10.5a3 3 0 0 0 3-3v-6.75a3 3 0 0 0-3-3v-3c0-2.9-2.35-5.25-5.25-5.25Zm3.75 8.25v-3a3.75 3.75 0 1 0-7.5 0v3h7.5Z",
      "clip-rule": "evenodd"
    }, void 0, false, void 0, void 0)
  }, void 0),
  twitch: /* @__PURE__ */ jsxDEV("svg", {
    role: "img",
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 448 512",
    children: /* @__PURE__ */ jsxDEV("path", {
      fill: "currentColor",
      d: "M40.1 32L10 108.9v314.3h107V480h60.2l56.8-56.8h87l117-117V32H40.1zm357.8 254.1L331 353H224l-56.8 56.8V353H76.9V72.1h321v214zM331 149v116.9h-40.1V149H331zm-107 0v116.9h-40.1V149H224z"
    }, void 0, false, void 0, void 0)
  }, void 0),
  google: /* @__PURE__ */ jsxDEV("svg", {
    role: "img",
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 488 512",
    children: /* @__PURE__ */ jsxDEV("path", {
      fill: "currentColor",
      d: "M488 261.8C488 403.3 391.1 504 248 504 110.8 504 0 393.2 0 256S110.8 8 248 8c66.8 0 123 24.5 166.3 64.9l-67.5 64.9C258.5 52.6 94.3 116.6 94.3 256c0 86.5 69.1 156.6 153.7 156.6 98.2 0 135-70.4 140.8-106.9H248v-85.3h236.1c2.3 12.7 3.9 24.9 3.9 41.4z"
    }, void 0, false, void 0, void 0)
  }, void 0),
  github: /* @__PURE__ */ jsxDEV("svg", {
    role: "img",
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 496 512",
    children: /* @__PURE__ */ jsxDEV("path", {
      fill: "currentColor",
      d: "M165.9 397.4c0 2-2.3 3.6-5.2 3.6-3.3.3-5.6-1.3-5.6-3.6 0-2 2.3-3.6 5.2-3.6 3-.3 5.6 1.3 5.6 3.6zm-31.1-4.5c-.7 2 1.3 4.3 4.3 4.9 2.6 1 5.6 0 6.2-2s-1.3-4.3-4.3-5.2c-2.6-.7-5.5.3-6.2 2.3zm44.2-1.7c-2.9.7-4.9 2.6-4.6 4.9.3 2 2.9 3.3 5.9 2.6 2.9-.7 4.9-2.6 4.6-4.6-.3-1.9-3-3.2-5.9-2.9zM244.8 8C106.1 8 0 113.3 0 252c0 110.9 69.8 205.8 169.5 239.2 12.8 2.3 17.3-5.6 17.3-12.1 0-6.2-.3-40.4-.3-61.4 0 0-70 15-84.7-29.8 0 0-11.4-29.1-27.8-36.6 0 0-22.9-15.7 1.6-15.4 0 0 24.9 2 38.6 25.8 21.9 38.6 58.6 27.5 72.9 20.9 2.3-16 8.8-27.1 16-33.7-55.9-6.2-112.3-14.3-112.3-110.5 0-27.5 7.6-41.3 23.6-58.9-2.6-6.5-11.1-33.3 2.6-67.9 20.9-6.5 69 27 69 27 20-5.6 41.5-8.5 62.8-8.5s42.8 2.9 62.8 8.5c0 0 48.1-33.6 69-27 13.7 34.7 5.2 61.4 2.6 67.9 16 17.7 25.8 31.5 25.8 58.9 0 96.5-58.9 104.2-114.8 110.5 9.2 7.9 17 22.9 17 46.4 0 33.7-.3 75.4-.3 83.6 0 6.5 4.6 14.4 17.3 12.1C428.2 457.8 496 362.9 496 252 496 113.3 383.5 8 244.8 8zM97.2 352.9c-1.3 1-1 3.3.7 5.2 1.6 1.6 3.9 2.3 5.2 1 1.3-1 1-3.3-.7-5.2-1.6-1.6-3.9-2.3-5.2-1zm-10.8-8.1c-.7 1.3.3 2.9 2.3 3.9 1.6 1 3.6.7 4.3-.7.7-1.3-.3-2.9-2.3-3.9-2-.6-3.6-.3-4.3.7zm32.4 35.6c-1.6 1.3-1 4.3 1.3 6.2 2.3 2.3 5.2 2.6 6.5 1 1.3-1.3.7-4.3-1.3-6.2-2.2-2.3-5.2-2.6-6.5-1zm-11.4-14.7c-1.6 1-1.6 3.6 0 5.9 1.6 2.3 4.3 3.3 5.6 2.3 1.6-1.3 1.6-3.9 0-6.2-1.4-2.3-4-3.3-5.6-2z"
    }, void 0, false, void 0, void 0)
  }, void 0),
  apple: /* @__PURE__ */ jsxDEV("svg", {
    role: "img",
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 814 1000",
    children: /* @__PURE__ */ jsxDEV("path", {
      fill: "currentColor",
      d: "M788.1 340.9c-5.8 4.5-108.2 62.2-108.2 190.5 0 148.4 130.3 200.9 134.2 202.2-.6 3.2-20.7 71.9-68.7 141.9-42.8 61.6-87.5 123.1-155.5 123.1s-85.5-39.5-164-39.5c-76.5 0-103.7 40.8-165.9 40.8s-105.6-57-155.5-127C46.7 790.7 0 663 0 541.8c0-194.4 126.4-297.5 250.8-297.5 66.1 0 121.2 43.4 162.7 43.4 39.5 0 101.1-46 176.3-46 28.5 0 130.9 2.6 198.3 99.2zm-234-181.5c31.1-36.9 53.1-88.1 53.1-139.3 0-7.1-.6-14.3-1.9-20.1-50.6 1.9-110.8 33.7-147.1 75.8-28.5 32.4-55.1 83.6-55.1 135.5 0 7.8 1.3 15.6 1.9 18.1 3.2.6 8.4 1.3 13.6 1.3 45.4 0 102.5-30.4 135.5-71.3z "
    }, void 0, false, void 0, void 0)
  }, void 0),
  x: /* @__PURE__ */ jsxDEV("svg", {
    role: "img",
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 1200 1227",
    children: /* @__PURE__ */ jsxDEV("path", {
      fill: "currentColor",
      d: "M714.163 519.284 1160.89 0h-105.86L667.137 450.887 357.328 0H0l468.492 681.821L0 1226.37h105.866l409.625-476.152 327.181 476.152H1200L714.137 519.284h.026ZM569.165 687.828l-47.468-67.894-377.686-540.24h162.604l304.797 435.991 47.468 67.894 396.2 566.721H892.476L569.165 687.854v-.026Z"
    }, void 0, false, void 0, void 0)
  }, void 0),
  microsoft: /* @__PURE__ */ jsxDEV("svg", {
    role: "img",
    viewBox: "0 0 256 256",
    xmlns: "http://www.w3.org/2000/svg",
    preserveAspectRatio: "xMidYMid",
    children: [/* @__PURE__ */ jsxDEV("path", {
      fill: "#F1511B",
      d: "M121.666 121.666H0V0h121.666z"
    }, void 0, false, void 0, void 0), /* @__PURE__ */ jsxDEV("path", {
      fill: "#80CC28",
      d: "M256 121.666H134.335V0H256z"
    }, void 0, false, void 0, void 0), /* @__PURE__ */ jsxDEV("path", {
      fill: "#00ADEF",
      d: "M121.663 256.002H0V134.336h121.663z"
    }, void 0, false, void 0, void 0), /* @__PURE__ */ jsxDEV("path", {
      fill: "#FBBC09",
      d: "M256 256.002H134.335V134.336H256z"
    }, void 0, false, void 0, void 0)]
  }, void 0),
  facebook: /* @__PURE__ */ jsxDEV("svg", {
    role: "img",
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 36 36",
    fill: "url(#a)",
    children: [/* @__PURE__ */ jsxDEV("defs", {
      children: /* @__PURE__ */ jsxDEV("linearGradient", {
        x1: "50%",
        x2: "50%",
        y1: "97.078%",
        y2: "0%",
        id: "a",
        children: [/* @__PURE__ */ jsxDEV("stop", {
          offset: "0%",
          "stop-color": "#0062E0"
        }, void 0, false, void 0, void 0), /* @__PURE__ */ jsxDEV("stop", {
          offset: "100%",
          "stop-color": "#19AFFF"
        }, void 0, false, void 0, void 0)]
      }, void 0, true, void 0, void 0)
    }, void 0, false, void 0, void 0), /* @__PURE__ */ jsxDEV("path", {
      d: "M15 35.8C6.5 34.3 0 26.9 0 18 0 8.1 8.1 0 18 0s18 8.1 18 18c0 8.9-6.5 16.3-15 17.8l-1-.8h-4l-1 .8z"
    }, void 0, false, void 0, void 0), /* @__PURE__ */ jsxDEV("path", {
      fill: "#FFF",
      d: "m25 23 .8-5H21v-3.5c0-1.4.5-2.5 2.7-2.5H26V7.4c-1.3-.2-2.7-.4-4-.4-4.1 0-7 2.5-7 7v4h-4.5v5H15v12.7c1 .2 2 .3 3 .3s2-.1 3-.3V23h4z"
    }, void 0, false, void 0, void 0)]
  }, void 0),
  slack: /* @__PURE__ */ jsxDEV("svg", {
    role: "img",
    "enable-background": "new 0 0 2447.6 2452.5",
    viewBox: "0 0 2447.6 2452.5",
    xmlns: "http://www.w3.org/2000/svg",
    children: /* @__PURE__ */ jsxDEV("g", {
      "clip-rule": "evenodd",
      "fill-rule": "evenodd",
      children: [/* @__PURE__ */ jsxDEV("path", {
        d: "m897.4 0c-135.3.1-244.8 109.9-244.7 245.2-.1 135.3 109.5 245.1 244.8 245.2h244.8v-245.1c.1-135.3-109.5-245.1-244.9-245.3.1 0 .1 0 0 0m0 654h-652.6c-135.3.1-244.9 109.9-244.8 245.2-.2 135.3 109.4 245.1 244.7 245.3h652.7c135.3-.1 244.9-109.9 244.8-245.2.1-135.4-109.5-245.2-244.8-245.3z",
        fill: "#36c5f0"
      }, void 0, false, void 0, void 0), /* @__PURE__ */ jsxDEV("path", {
        d: "m2447.6 899.2c.1-135.3-109.5-245.1-244.8-245.2-135.3.1-244.9 109.9-244.8 245.2v245.3h244.8c135.3-.1 244.9-109.9 244.8-245.3zm-652.7 0v-654c.1-135.2-109.4-245-244.7-245.2-135.3.1-244.9 109.9-244.8 245.2v654c-.2 135.3 109.4 245.1 244.7 245.3 135.3-.1 244.9-109.9 244.8-245.3z",
        fill: "#2eb67d"
      }, void 0, false, void 0, void 0), /* @__PURE__ */ jsxDEV("path", {
        d: "m1550.1 2452.5c135.3-.1 244.9-109.9 244.8-245.2.1-135.3-109.5-245.1-244.8-245.2h-244.8v245.2c-.1 135.2 109.5 245 244.8 245.2zm0-654.1h652.7c135.3-.1 244.9-109.9 244.8-245.2.2-135.3-109.4-245.1-244.7-245.3h-652.7c-135.3.1-244.9 109.9-244.8 245.2-.1 135.4 109.4 245.2 244.7 245.3z",
        fill: "#ecb22e"
      }, void 0, false, void 0, void 0), /* @__PURE__ */ jsxDEV("path", {
        d: "m0 1553.2c-.1 135.3 109.5 245.1 244.8 245.2 135.3-.1 244.9-109.9 244.8-245.2v-245.2h-244.8c-135.3.1-244.9 109.9-244.8 245.2zm652.7 0v654c-.2 135.3 109.4 245.1 244.7 245.3 135.3-.1 244.9-109.9 244.8-245.2v-653.9c.2-135.3-109.4-245.1-244.7-245.3-135.4 0-244.9 109.8-244.8 245.1 0 0 0 .1 0 0",
        fill: "#e01e5a"
      }, void 0, false, void 0, void 0)]
    }, void 0, true, void 0, void 0)
  }, void 0)
};
function setTheme(value) {
  globalThis.OPENAUTH_THEME = value;
}
function getRelativeUrl(ctx, path) {
  const result = new URL(path, ctx.req.url);
  result.host = ctx.req.header("x-forwarded-host") || result.host;
  result.protocol = ctx.req.header("x-forwarded-proto") || result.protocol;
  result.port = ctx.req.header("x-forwarded-port") || result.port;
  return result.toString();
}
var twoPartTlds = ["co.uk", "co.jp", "co.kr", "co.nz", "co.za", "co.in", "com.au", "com.br", "com.cn", "com.mx", "com.tw", "net.au", "org.uk", "ne.jp", "ac.uk", "gov.uk", "edu.au", "gov.au"];
function isDomainMatch(a, b) {
  if (a === b) return true;
  const partsA = a.split(".");
  const partsB = b.split(".");
  const hasTwoPartTld = twoPartTlds.some((tld) => a.endsWith("." + tld) || b.endsWith("." + tld));
  const numParts = hasTwoPartTld ? -3 : -2;
  const min = Math.min(partsA.length, partsB.length, numParts);
  const tailA = partsA.slice(min).join(".");
  const tailB = partsB.slice(min).join(".");
  return tailA === tailB;
}
function lazy(fn) {
  let value;
  return () => {
    if (value === void 0) {
      value = fn();
    }
    return value;
  };
}
/**
 * @license MIT <https://opensource.org/licenses/MIT>
 * @copyright Michael Hart 2024
 */
const encoder = new TextEncoder();
const HOST_SERVICES = {
  appstream2: "appstream",
  cloudhsmv2: "cloudhsm",
  email: "ses",
  marketplace: "aws-marketplace",
  mobile: "AWSMobileHubService",
  pinpoint: "mobiletargeting",
  queue: "sqs",
  "git-codecommit": "codecommit",
  "mturk-requester-sandbox": "mturk-requester",
  "personalize-runtime": "personalize"
};
const UNSIGNABLE_HEADERS = /* @__PURE__ */ new Set([
  "authorization",
  "content-type",
  "content-length",
  "user-agent",
  "presigned-expires",
  "expect",
  "x-amzn-trace-id",
  "range",
  "connection"
]);
class AwsClient {
  constructor({ accessKeyId, secretAccessKey, sessionToken, service, region, cache, retries, initRetryMs }) {
    if (accessKeyId == null) throw new TypeError("accessKeyId is a required option");
    if (secretAccessKey == null) throw new TypeError("secretAccessKey is a required option");
    this.accessKeyId = accessKeyId;
    this.secretAccessKey = secretAccessKey;
    this.sessionToken = sessionToken;
    this.service = service;
    this.region = region;
    this.cache = cache || /* @__PURE__ */ new Map();
    this.retries = retries != null ? retries : 10;
    this.initRetryMs = initRetryMs || 50;
  }
  async sign(input2, init) {
    if (input2 instanceof Request) {
      const { method, url, headers, body } = input2;
      init = Object.assign({ method, url, headers }, init);
      if (init.body == null && headers.has("Content-Type")) {
        init.body = body != null && headers.has("X-Amz-Content-Sha256") ? body : await input2.clone().arrayBuffer();
      }
      input2 = url;
    }
    const signer = new AwsV4Signer(Object.assign({ url: input2.toString() }, init, this, init && init.aws));
    const signed = Object.assign({}, init, await signer.sign());
    delete signed.aws;
    try {
      return new Request(signed.url.toString(), signed);
    } catch (e) {
      if (e instanceof TypeError) {
        return new Request(signed.url.toString(), Object.assign({ duplex: "half" }, signed));
      }
      throw e;
    }
  }
  async fetch(input2, init) {
    for (let i = 0; i <= this.retries; i++) {
      const fetched = fetch(await this.sign(input2, init));
      if (i === this.retries) {
        return fetched;
      }
      const res = await fetched;
      if (res.status < 500 && res.status !== 429) {
        return res;
      }
      await new Promise((resolve) => setTimeout(resolve, Math.random() * this.initRetryMs * Math.pow(2, i)));
    }
    throw new Error("An unknown error occurred, ensure retries is not negative");
  }
}
class AwsV4Signer {
  constructor({ method, url, headers, body, accessKeyId, secretAccessKey, sessionToken, service, region, cache, datetime, signQuery, appendSessionToken, allHeaders, singleEncode }) {
    if (url == null) throw new TypeError("url is a required option");
    if (accessKeyId == null) throw new TypeError("accessKeyId is a required option");
    if (secretAccessKey == null) throw new TypeError("secretAccessKey is a required option");
    this.method = method || (body ? "POST" : "GET");
    this.url = new URL(url);
    this.headers = new Headers(headers || {});
    this.body = body;
    this.accessKeyId = accessKeyId;
    this.secretAccessKey = secretAccessKey;
    this.sessionToken = sessionToken;
    let guessedService, guessedRegion;
    if (!service || !region) {
      [guessedService, guessedRegion] = guessServiceRegion(this.url, this.headers);
    }
    this.service = service || guessedService || "";
    this.region = region || guessedRegion || "us-east-1";
    this.cache = cache || /* @__PURE__ */ new Map();
    this.datetime = datetime || (/* @__PURE__ */ new Date()).toISOString().replace(/[:-]|\.\d{3}/g, "");
    this.signQuery = signQuery;
    this.appendSessionToken = appendSessionToken || this.service === "iotdevicegateway";
    this.headers.delete("Host");
    if (this.service === "s3" && !this.signQuery && !this.headers.has("X-Amz-Content-Sha256")) {
      this.headers.set("X-Amz-Content-Sha256", "UNSIGNED-PAYLOAD");
    }
    const params = this.signQuery ? this.url.searchParams : this.headers;
    params.set("X-Amz-Date", this.datetime);
    if (this.sessionToken && !this.appendSessionToken) {
      params.set("X-Amz-Security-Token", this.sessionToken);
    }
    this.signableHeaders = ["host", ...this.headers.keys()].filter((header) => allHeaders || !UNSIGNABLE_HEADERS.has(header)).sort();
    this.signedHeaders = this.signableHeaders.join(";");
    this.canonicalHeaders = this.signableHeaders.map((header) => header + ":" + (header === "host" ? this.url.host : (this.headers.get(header) || "").replace(/\s+/g, " "))).join("\n");
    this.credentialString = [this.datetime.slice(0, 8), this.region, this.service, "aws4_request"].join("/");
    if (this.signQuery) {
      if (this.service === "s3" && !params.has("X-Amz-Expires")) {
        params.set("X-Amz-Expires", "86400");
      }
      params.set("X-Amz-Algorithm", "AWS4-HMAC-SHA256");
      params.set("X-Amz-Credential", this.accessKeyId + "/" + this.credentialString);
      params.set("X-Amz-SignedHeaders", this.signedHeaders);
    }
    if (this.service === "s3") {
      try {
        this.encodedPath = decodeURIComponent(this.url.pathname.replace(/\+/g, " "));
      } catch (e) {
        this.encodedPath = this.url.pathname;
      }
    } else {
      this.encodedPath = this.url.pathname.replace(/\/+/g, "/");
    }
    if (!singleEncode) {
      this.encodedPath = encodeURIComponent(this.encodedPath).replace(/%2F/g, "/");
    }
    this.encodedPath = encodeRfc3986(this.encodedPath);
    const seenKeys = /* @__PURE__ */ new Set();
    this.encodedSearch = [...this.url.searchParams].filter(([k]) => {
      if (!k) return false;
      if (this.service === "s3") {
        if (seenKeys.has(k)) return false;
        seenKeys.add(k);
      }
      return true;
    }).map((pair) => pair.map((p) => encodeRfc3986(encodeURIComponent(p)))).sort(([k1, v1], [k2, v2]) => k1 < k2 ? -1 : k1 > k2 ? 1 : v1 < v2 ? -1 : v1 > v2 ? 1 : 0).map((pair) => pair.join("=")).join("&");
  }
  async sign() {
    if (this.signQuery) {
      this.url.searchParams.set("X-Amz-Signature", await this.signature());
      if (this.sessionToken && this.appendSessionToken) {
        this.url.searchParams.set("X-Amz-Security-Token", this.sessionToken);
      }
    } else {
      this.headers.set("Authorization", await this.authHeader());
    }
    return {
      method: this.method,
      url: this.url,
      headers: this.headers,
      body: this.body
    };
  }
  async authHeader() {
    return [
      "AWS4-HMAC-SHA256 Credential=" + this.accessKeyId + "/" + this.credentialString,
      "SignedHeaders=" + this.signedHeaders,
      "Signature=" + await this.signature()
    ].join(", ");
  }
  async signature() {
    const date = this.datetime.slice(0, 8);
    const cacheKey = [this.secretAccessKey, date, this.region, this.service].join();
    let kCredentials = this.cache.get(cacheKey);
    if (!kCredentials) {
      const kDate = await hmac("AWS4" + this.secretAccessKey, date);
      const kRegion = await hmac(kDate, this.region);
      const kService = await hmac(kRegion, this.service);
      kCredentials = await hmac(kService, "aws4_request");
      this.cache.set(cacheKey, kCredentials);
    }
    return buf2hex(await hmac(kCredentials, await this.stringToSign()));
  }
  async stringToSign() {
    return [
      "AWS4-HMAC-SHA256",
      this.datetime,
      this.credentialString,
      buf2hex(await hash(await this.canonicalString()))
    ].join("\n");
  }
  async canonicalString() {
    return [
      this.method.toUpperCase(),
      this.encodedPath,
      this.encodedSearch,
      this.canonicalHeaders + "\n",
      this.signedHeaders,
      await this.hexBodyHash()
    ].join("\n");
  }
  async hexBodyHash() {
    let hashHeader = this.headers.get("X-Amz-Content-Sha256") || (this.service === "s3" && this.signQuery ? "UNSIGNED-PAYLOAD" : null);
    if (hashHeader == null) {
      if (this.body && typeof this.body !== "string" && !("byteLength" in this.body)) {
        throw new Error("body must be a string, ArrayBuffer or ArrayBufferView, unless you include the X-Amz-Content-Sha256 header");
      }
      hashHeader = buf2hex(await hash(this.body || ""));
    }
    return hashHeader;
  }
}
async function hmac(key, string2) {
  const cryptoKey = await crypto.subtle.importKey(
    "raw",
    typeof key === "string" ? encoder.encode(key) : key,
    { name: "HMAC", hash: { name: "SHA-256" } },
    false,
    ["sign"]
  );
  return crypto.subtle.sign("HMAC", cryptoKey, encoder.encode(string2));
}
async function hash(content) {
  return crypto.subtle.digest("SHA-256", typeof content === "string" ? encoder.encode(content) : content);
}
const HEX_CHARS = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "a", "b", "c", "d", "e", "f"];
function buf2hex(arrayBuffer) {
  const buffer = new Uint8Array(arrayBuffer);
  let out = "";
  for (let idx = 0; idx < buffer.length; idx++) {
    const n = buffer[idx];
    out += HEX_CHARS[n >>> 4 & 15];
    out += HEX_CHARS[n & 15];
  }
  return out;
}
function encodeRfc3986(urlEncodedStr) {
  return urlEncodedStr.replace(/[!'()*]/g, (c) => "%" + c.charCodeAt(0).toString(16).toUpperCase());
}
function guessServiceRegion(url, headers) {
  const { hostname, pathname } = url;
  if (hostname.endsWith(".on.aws")) {
    const match2 = hostname.match(/^[^.]{1,63}\.lambda-url\.([^.]{1,63})\.on\.aws$/);
    return match2 != null ? ["lambda", match2[1] || ""] : ["", ""];
  }
  if (hostname.endsWith(".r2.cloudflarestorage.com")) {
    return ["s3", "auto"];
  }
  if (hostname.endsWith(".backblazeb2.com")) {
    const match2 = hostname.match(/^(?:[^.]{1,63}\.)?s3\.([^.]{1,63})\.backblazeb2\.com$/);
    return match2 != null ? ["s3", match2[1] || ""] : ["", ""];
  }
  const match = hostname.replace("dualstack.", "").match(/([^.]{1,63})\.(?:([^.]{0,63})\.)?amazonaws\.com(?:\.cn)?$/);
  let service = match && match[1] || "";
  let region = match && match[2];
  if (region === "us-gov") {
    region = "us-gov-west-1";
  } else if (region === "s3" || region === "s3-accelerate") {
    region = "us-east-1";
    service = "s3";
  } else if (service === "iot") {
    if (hostname.startsWith("iot.")) {
      service = "execute-api";
    } else if (hostname.startsWith("data.jobs.iot.")) {
      service = "iot-jobs-data";
    } else {
      service = pathname === "/mqtt" ? "iotdevicegateway" : "iotdata";
    }
  } else if (service === "autoscaling") {
    const targetPrefix = (headers.get("X-Amz-Target") || "").split(".")[0];
    if (targetPrefix === "AnyScaleFrontendService") {
      service = "application-autoscaling";
    } else if (targetPrefix === "AnyScaleScalingPlannerFrontendService") {
      service = "autoscaling-plans";
    }
  } else if (region == null && service.startsWith("s3-")) {
    region = service.slice(3).replace(/^fips-|^external-1/, "");
    service = "s3";
  } else if (service.endsWith("-fips")) {
    service = service.slice(0, -5);
  } else if (region && /-\d$/.test(service) && !/-\d$/.test(region)) {
    [service, region] = [region, service];
  }
  return [HOST_SERVICES[service] || service, region || ""];
}
var cachedCredentials = null;
async function getCredentials(url) {
  if (cachedCredentials) {
    const currentTime = /* @__PURE__ */ new Date();
    const fiveMinutesFromNow = new Date(currentTime.getTime() + 5 * 6e4);
    const expirationTime = new Date(cachedCredentials.Expiration);
    if (expirationTime > fiveMinutesFromNow) {
      return cachedCredentials;
    }
  }
  const credentials = await fetch(url).then((res) => res.json());
  cachedCredentials = credentials;
  return credentials;
}
async function client() {
  if (process.env.AWS_ACCESS_KEY_ID && process.env.AWS_SECRET_ACCESS_KEY) {
    return new AwsClient({
      accessKeyId: process.env.AWS_ACCESS_KEY_ID,
      secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
      sessionToken: process.env.AWS_SESSION_TOKEN,
      region: process.env.AWS_REGION
    });
  }
  if (process.env.AWS_CONTAINER_CREDENTIALS_RELATIVE_URI) {
    const credentials = await getCredentials("http://169.254.170.2" + process.env.AWS_CONTAINER_CREDENTIALS_RELATIVE_URI);
    return new AwsClient({
      accessKeyId: credentials.AccessKeyId,
      secretAccessKey: credentials.SecretAccessKey,
      sessionToken: credentials.Token,
      region: process.env.AWS_REGION
    });
  }
  throw new Error("No AWS credentials found");
}
function DynamoStorage(options) {
  const pk = options.pk || "pk";
  const sk = options.sk || "sk";
  const ttl = options.ttl || "expiry";
  const tableName = options.table;
  function parseKey(key) {
    if (key.length === 2) {
      return {
        pk: key[0],
        sk: key[1]
      };
    }
    return {
      pk: joinKey(key.slice(0, 2)),
      sk: joinKey(key.slice(2))
    };
  }
  async function dynamo(action, payload) {
    const c = await client();
    const endpoint = options.endpoint || `https://dynamodb.${c.region}.amazonaws.com`;
    const response = await c.fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/x-amz-json-1.0",
        "X-Amz-Target": `DynamoDB_20120810.${action}`
      },
      body: JSON.stringify(payload)
    });
    if (!response.ok) {
      throw new Error(`DynamoDB request failed: ${response.statusText}`);
    }
    return response.json();
  }
  return {
    async get(key) {
      const {
        pk: keyPk,
        sk: keySk
      } = parseKey(key);
      const params = {
        TableName: tableName,
        Key: {
          [pk]: {
            S: keyPk
          },
          [sk]: {
            S: keySk
          }
        }
      };
      const result = await dynamo("GetItem", params);
      if (!result.Item) return;
      if (result.Item[ttl] && result.Item[ttl].N < Date.now() / 1e3) {
        return;
      }
      return JSON.parse(result.Item.value.S);
    },
    async set(key, value, expiry) {
      const parsed = parseKey(key);
      const params = {
        TableName: tableName,
        Item: {
          [pk]: {
            S: parsed.pk
          },
          [sk]: {
            S: parsed.sk
          },
          ...expiry ? {
            [ttl]: {
              N: Math.floor(expiry.getTime() / 1e3).toString()
            }
          } : {},
          value: {
            S: JSON.stringify(value)
          }
        }
      };
      await dynamo("PutItem", params);
    },
    async remove(key) {
      const {
        pk: keyPk,
        sk: keySk
      } = parseKey(key);
      const params = {
        TableName: tableName,
        Key: {
          [pk]: {
            S: keyPk
          },
          [sk]: {
            S: keySk
          }
        }
      };
      await dynamo("DeleteItem", params);
    },
    async *scan(prefix2) {
      const prefixPk = prefix2.length >= 2 ? joinKey(prefix2.slice(0, 2)) : prefix2[0];
      const prefixSk = prefix2.length > 2 ? joinKey(prefix2.slice(2)) : "";
      let lastEvaluatedKey = void 0;
      const now = Date.now() / 1e3;
      while (true) {
        const params = {
          TableName: tableName,
          ExclusiveStartKey: lastEvaluatedKey,
          KeyConditionExpression: prefixSk ? `#pk = :pk AND begins_with(#sk, :sk)` : `#pk = :pk`,
          ExpressionAttributeNames: {
            "#pk": pk,
            ...prefixSk && {
              "#sk": sk
            }
          },
          ExpressionAttributeValues: {
            ":pk": {
              S: prefixPk
            },
            ...prefixSk && {
              ":sk": {
                S: prefixSk
              }
            }
          }
        };
        const result = await dynamo("Query", params);
        for (const item of result.Items || []) {
          if (item[ttl] && item[ttl].N < now) {
            continue;
          }
          yield [[item[pk].S, item[sk].S], JSON.parse(item.value.S)];
        }
        if (!result.LastEvaluatedKey) break;
        lastEvaluatedKey = result.LastEvaluatedKey;
      }
    }
  };
}
function MemoryStorage(input2) {
  const store = [];
  if (input2?.persist) {
    if (existsSync(input2.persist)) {
      const file = readFileSync(input2?.persist);
      store.push(...JSON.parse(file.toString()));
    }
  }
  async function save() {
    if (!input2?.persist) return;
    const file = JSON.stringify(store);
    await writeFile(input2.persist, file);
  }
  function search(key) {
    let left = 0;
    let right = store.length - 1;
    while (left <= right) {
      const mid = Math.floor((left + right) / 2);
      const comparison = key.localeCompare(store[mid][0]);
      if (comparison === 0) {
        return {
          found: true,
          index: mid
        };
      } else if (comparison < 0) {
        right = mid - 1;
      } else {
        left = mid + 1;
      }
    }
    return {
      found: false,
      index: left
    };
  }
  return {
    async get(key) {
      const match = search(joinKey(key));
      if (!match.found) return;
      const entry = store[match.index][1];
      if (entry.expiry && Date.now() >= entry.expiry) {
        store.splice(match.index, 1);
        await save();
        return;
      }
      return entry.value;
    },
    async set(key, value, expiry) {
      const joined = joinKey(key);
      const match = search(joined);
      const entry = [joined, {
        value,
        expiry: expiry ? expiry.getTime() : expiry
      }];
      if (!match.found) {
        store.splice(match.index, 0, entry);
      } else {
        store[match.index] = entry;
      }
      await save();
    },
    async remove(key) {
      const joined = joinKey(key);
      const match = search(joined);
      if (match.found) {
        store.splice(match.index, 1);
        await save();
      }
    },
    async *scan(prefix2) {
      const now = Date.now();
      const prefixStr = joinKey(prefix2);
      for (const [key, entry] of store) {
        if (!key.startsWith(prefixStr)) continue;
        if (entry.expiry && now >= entry.expiry) continue;
        yield [splitKey(key), entry.value];
      }
    }
  };
}
var cors = (options) => {
  const defaults = {
    origin: "*",
    allowMethods: ["GET", "HEAD", "PUT", "POST", "DELETE", "PATCH"],
    allowHeaders: [],
    exposeHeaders: []
  };
  const opts = {
    ...defaults,
    ...options
  };
  const findAllowOrigin = ((optsOrigin) => {
    if (typeof optsOrigin === "string") {
      if (optsOrigin === "*") {
        return () => optsOrigin;
      } else {
        return (origin) => optsOrigin === origin ? origin : null;
      }
    } else if (typeof optsOrigin === "function") {
      return optsOrigin;
    } else {
      return (origin) => optsOrigin.includes(origin) ? origin : null;
    }
  })(opts.origin);
  const findAllowMethods = ((optsAllowMethods) => {
    if (typeof optsAllowMethods === "function") {
      return optsAllowMethods;
    } else if (Array.isArray(optsAllowMethods)) {
      return () => optsAllowMethods;
    } else {
      return () => [];
    }
  })(opts.allowMethods);
  return async function cors2(c, next) {
    function set(key, value) {
      c.res.headers.set(key, value);
    }
    const allowOrigin = await findAllowOrigin(c.req.header("origin") || "", c);
    if (allowOrigin) {
      set("Access-Control-Allow-Origin", allowOrigin);
    }
    if (opts.credentials) {
      set("Access-Control-Allow-Credentials", "true");
    }
    if (opts.exposeHeaders?.length) {
      set("Access-Control-Expose-Headers", opts.exposeHeaders.join(","));
    }
    if (c.req.method === "OPTIONS") {
      if (opts.origin !== "*") {
        set("Vary", "Origin");
      }
      if (opts.maxAge != null) {
        set("Access-Control-Max-Age", opts.maxAge.toString());
      }
      const allowMethods = await findAllowMethods(c.req.header("origin") || "", c);
      if (allowMethods.length) {
        set("Access-Control-Allow-Methods", allowMethods.join(","));
      }
      let headers = opts.allowHeaders;
      if (!headers?.length) {
        const requestHeaders = c.req.header("Access-Control-Request-Headers");
        if (requestHeaders) {
          headers = requestHeaders.split(/\s*,\s*/);
        }
      }
      if (headers?.length) {
        set("Access-Control-Allow-Headers", headers.join(","));
        c.res.headers.append("Vary", "Access-Control-Request-Headers");
      }
      c.res.headers.delete("Content-Length");
      c.res.headers.delete("Content-Type");
      return new Response(null, {
        headers: c.res.headers,
        status: 204,
        statusText: "No Content"
      });
    }
    await next();
    if (opts.origin !== "*") {
      c.header("Vary", "Origin", {
        append: true
      });
    }
  };
};
function getColorEnabled() {
  const {
    process: process2,
    Deno
  } = globalThis;
  const isNoColor = typeof Deno?.noColor === "boolean" ? Deno.noColor : process2 !== void 0 ? "NO_COLOR" in process2?.env : false;
  return !isNoColor;
}
async function getColorEnabledAsync() {
  const {
    navigator
  } = globalThis;
  const cfWorkers = "cloudflare:workers";
  const isNoColor = navigator !== void 0 && navigator.userAgent === "Cloudflare-Workers" ? await (async () => {
    try {
      return "NO_COLOR" in ((await import(cfWorkers)).env ?? {});
    } catch {
      return false;
    }
  })() : !getColorEnabled();
  return !isNoColor;
}
var humanize = (times) => {
  const [delimiter, separator] = [",", "."];
  const orderTimes = times.map((v) => v.replace(/(\d)(?=(\d\d\d)+(?!\d))/g, "$1" + delimiter));
  return orderTimes.join(separator);
};
var time = (start) => {
  const delta = Date.now() - start;
  return humanize([delta < 1e3 ? delta + "ms" : Math.round(delta / 1e3) + "s"]);
};
var colorStatus = async (status) => {
  const colorEnabled = await getColorEnabledAsync();
  if (colorEnabled) {
    switch (status / 100 | 0) {
      case 5:
        return `\x1B[31m${status}\x1B[0m`;
      case 4:
        return `\x1B[33m${status}\x1B[0m`;
      case 3:
        return `\x1B[36m${status}\x1B[0m`;
      case 2:
        return `\x1B[32m${status}\x1B[0m`;
    }
  }
  return `${status}`;
};
async function log(fn, prefix2, method, path, status = 0, elapsed) {
  const out = prefix2 === "<--" ? `${prefix2} ${method} ${path}` : `${prefix2} ${method} ${path} ${await colorStatus(status)} ${elapsed}`;
  fn(out);
}
var logger = (fn = console.log) => {
  return async function logger2(c, next) {
    const {
      method,
      url
    } = c.req;
    const path = url.slice(url.indexOf("/", 8));
    await log(fn, "<--", method, path);
    const start = Date.now();
    await next();
    await log(fn, "-->", method, path, c.res.status, time(start));
  };
};
function issuer(input2) {
  const error = input2.error ?? function(err) {
    return new Response(err.message, {
      status: 400,
      headers: {
        "Content-Type": "text/plain"
      }
    });
  };
  const ttlAccess = input2.ttl?.access ?? 60 * 60 * 24 * 30;
  const ttlRefresh = input2.ttl?.refresh ?? 60 * 60 * 24 * 365;
  const ttlRefreshReuse = input2.ttl?.reuse ?? 60;
  const ttlRefreshRetention = input2.ttl?.retention ?? 0;
  if (input2.theme) {
    setTheme(input2.theme);
  }
  const select = lazy(() => input2.select ?? Select());
  const allow = lazy(() => input2.allow ?? (async (input22, req) => {
    const redir = new URL(input22.redirectURI).hostname;
    if (redir === "localhost" || redir === "127.0.0.1") {
      return true;
    }
    const forwarded = req.headers.get("x-forwarded-host");
    const host = forwarded ? new URL(`https://${forwarded}`).hostname : new URL(req.url).hostname;
    return isDomainMatch(redir, host);
  }));
  let storage = input2.storage;
  if (process.env.OPENAUTH_STORAGE) {
    const parsed = JSON.parse(process.env.OPENAUTH_STORAGE);
    if (parsed.type === "dynamo") storage = DynamoStorage(parsed.options);
    if (parsed.type === "memory") storage = MemoryStorage();
    if (parsed.type === "cloudflare") throw new Error("Cloudflare storage cannot be configured through env because it requires bindings.");
  }
  if (!storage) throw new Error("Store is not configured. Either set the `storage` option or set `OPENAUTH_STORAGE` environment variable.");
  const allSigning = lazy(() => Promise.all([signingKeys(storage), legacySigningKeys(storage)]).then(([a, b]) => [...a, ...b]));
  const allEncryption = lazy(() => encryptionKeys(storage));
  const signingKey = lazy(() => allSigning().then((all) => all[0]));
  const encryptionKey = lazy(() => allEncryption().then((all) => all[0]));
  const auth = {
    async success(ctx, properties, successOpts) {
      return await input2.success({
        async subject(type, id, unvalidated, subjectOpts) {
          const authorization = await getAuthorization(ctx);
          let properties2 = unvalidated;
          const validator = input2.subjects?.[type];
          if (validator) {
            const validated = await validator["~standard"].validate(properties2);
            if (validated.issues) {
              throw new Error(validated.issues.map((i) => i.message).join(`
`));
            }
            properties2 = validated.value;
          }
          await successOpts?.invalidate?.(id);
          if (authorization.response_type === "token") {
            const location = new URL(authorization.redirect_uri);
            const tokens = await generateTokens(ctx, {
              subject: id,
              type,
              properties: properties2,
              clientID: authorization.client_id,
              ttl: {
                access: subjectOpts?.ttl?.access ?? ttlAccess,
                refresh: subjectOpts?.ttl?.refresh ?? ttlRefresh
              }
            });
            location.hash = new URLSearchParams({
              access_token: tokens.access,
              refresh_token: tokens.refresh,
              state: authorization.state || ""
            }).toString();
            await auth.unset(ctx, "authorization");
            return ctx.redirect(location.toString(), 302);
          }
          if (authorization.response_type === "code") {
            const code = crypto.randomUUID();
            await Storage.set(storage, ["oauth:code", code], {
              type,
              properties: properties2,
              subject: id,
              redirectURI: authorization.redirect_uri,
              clientID: authorization.client_id,
              pkce: authorization.pkce,
              ttl: {
                access: subjectOpts?.ttl?.access ?? ttlAccess,
                refresh: subjectOpts?.ttl?.refresh ?? ttlRefresh
              }
            }, 60);
            const location = new URL(authorization.redirect_uri);
            location.searchParams.set("code", code);
            location.searchParams.set("state", authorization.state || "");
            await auth.unset(ctx, "authorization");
            return ctx.redirect(location.toString(), 302);
          }
          throw new OauthError("invalid_request", `Unsupported response_type: ${authorization.response_type}`);
        }
      }, {
        provider: ctx.get("provider"),
        ...properties
      }, ctx.req.raw);
    },
    forward(ctx, response) {
      return ctx.newResponse(response.body, response.status, Object.fromEntries(response.headers.entries()));
    },
    async set(ctx, key, maxAge, value) {
      setCookie(ctx, key, await encrypt2(value), {
        maxAge,
        httpOnly: true,
        ...ctx.req.url.startsWith("https://") ? {
          secure: true,
          sameSite: "None"
        } : {}
      });
    },
    async get(ctx, key) {
      const raw2 = getCookie(ctx, key);
      if (!raw2) return;
      return decrypt2(raw2).catch((ex) => {
        console.error("failed to decrypt", key, ex);
      });
    },
    async unset(ctx, key) {
      deleteCookie(ctx, key);
    },
    async invalidate(subject) {
      const keys = await Array.fromAsync(Storage.scan(this.storage, ["oauth:refresh", subject]));
      for (const [key] of keys) {
        await Storage.remove(this.storage, key);
      }
    },
    storage
  };
  async function getAuthorization(ctx) {
    const match = await auth.get(ctx, "authorization") || ctx.get("authorization");
    if (!match) throw new UnknownStateError();
    return match;
  }
  async function encrypt2(value) {
    return await new CompactEncrypt(new TextEncoder().encode(JSON.stringify(value))).setProtectedHeader({
      alg: "RSA-OAEP-512",
      enc: "A256GCM"
    }).encrypt(await encryptionKey().then((k) => k.public));
  }
  async function generateTokens(ctx, value, opts) {
    const refreshToken = value.nextToken ?? crypto.randomUUID();
    if (opts?.generateRefreshToken ?? true) {
      const refreshValue = {
        ...value,
        nextToken: crypto.randomUUID()
      };
      delete refreshValue.timeUsed;
      await Storage.set(storage, ["oauth:refresh", value.subject, refreshToken], refreshValue, value.ttl.refresh);
    }
    const expiry = Math.floor((value.timeUsed ?? Date.now()) / 1e3) + value.ttl.access;
    return {
      access: await new SignJWT({
        mode: "access",
        type: value.type,
        properties: value.properties,
        aud: value.clientID,
        iss: issuer2(ctx),
        sub: value.subject
      }).setExpirationTime(expiry).setProtectedHeader(await signingKey().then((k) => ({
        alg: k.alg,
        kid: k.id,
        typ: "JWT"
      }))).sign(await signingKey().then((item) => item.private)),
      expiresIn: Math.floor(expiry - Date.now() / 1e3),
      refresh: [value.subject, refreshToken].join(":")
    };
  }
  async function decrypt2(value) {
    return JSON.parse(new TextDecoder().decode(await compactDecrypt(value, await encryptionKey().then((v) => v.private)).then((value2) => value2.plaintext)));
  }
  function issuer2(ctx) {
    return new URL(getRelativeUrl(ctx, "/")).origin;
  }
  const app = new Hono2().use(logger());
  for (const [name, value] of Object.entries(input2.providers)) {
    const route = new Hono2();
    route.use(async (c, next) => {
      c.set("provider", name);
      await next();
    });
    value.init(route, {
      name,
      ...auth
    });
    app.route(`/${name}`, route);
  }
  app.get("/.well-known/jwks.json", cors({
    origin: "*",
    allowHeaders: ["*"],
    allowMethods: ["GET"],
    credentials: false
  }), async (c) => {
    const all = await allSigning();
    return c.json({
      keys: all.map((item) => ({
        ...item.jwk,
        alg: item.alg,
        exp: item.expired ? Math.floor(item.expired.getTime() / 1e3) : void 0
      }))
    });
  });
  app.get("/.well-known/oauth-authorization-server", cors({
    origin: "*",
    allowHeaders: ["*"],
    allowMethods: ["GET"],
    credentials: false
  }), async (c) => {
    const iss = issuer2(c);
    return c.json({
      issuer: iss,
      authorization_endpoint: `${iss}/authorize`,
      token_endpoint: `${iss}/token`,
      jwks_uri: `${iss}/.well-known/jwks.json`,
      response_types_supported: ["code", "token"]
    });
  });
  app.post("/token", cors({
    origin: "*",
    allowHeaders: ["*"],
    allowMethods: ["POST"],
    credentials: false
  }), async (c) => {
    const form2 = await c.req.formData();
    const grantType = form2.get("grant_type");
    if (grantType === "authorization_code") {
      const code = form2.get("code");
      if (!code) return c.json({
        error: "invalid_request",
        error_description: "Missing code"
      }, 400);
      const key = ["oauth:code", code.toString()];
      const payload = await Storage.get(storage, key);
      if (!payload) {
        return c.json({
          error: "invalid_grant",
          error_description: "Authorization code has been used or expired"
        }, 400);
      }
      await Storage.remove(storage, key);
      if (payload.redirectURI !== form2.get("redirect_uri")) {
        return c.json({
          error: "invalid_redirect_uri",
          error_description: "Redirect URI mismatch"
        }, 400);
      }
      if (payload.clientID !== form2.get("client_id")) {
        return c.json({
          error: "unauthorized_client",
          error_description: "Client is not authorized to use this authorization code"
        }, 403);
      }
      if (payload.pkce) {
        const codeVerifier = form2.get("code_verifier")?.toString();
        if (!codeVerifier) return c.json({
          error: "invalid_grant",
          error_description: "Missing code_verifier"
        }, 400);
        if (!await validatePKCE(codeVerifier, payload.pkce.challenge, payload.pkce.method)) {
          return c.json({
            error: "invalid_grant",
            error_description: "Code verifier does not match"
          }, 400);
        }
      }
      const tokens = await generateTokens(c, payload);
      return c.json({
        access_token: tokens.access,
        expires_in: tokens.expiresIn,
        refresh_token: tokens.refresh
      });
    }
    if (grantType === "refresh_token") {
      const refreshToken = form2.get("refresh_token");
      if (!refreshToken) return c.json({
        error: "invalid_request",
        error_description: "Missing refresh_token"
      }, 400);
      const splits = refreshToken.toString().split(":");
      const token = splits.pop();
      const subject = splits.join(":");
      const key = ["oauth:refresh", subject, token];
      const payload = await Storage.get(storage, key);
      if (!payload) {
        return c.json({
          error: "invalid_grant",
          error_description: "Refresh token has been used or expired"
        }, 400);
      }
      const generateRefreshToken = !payload.timeUsed;
      if (ttlRefreshReuse <= 0) {
        await Storage.remove(storage, key);
      } else if (!payload.timeUsed) {
        payload.timeUsed = Date.now();
        await Storage.set(storage, key, payload, ttlRefreshReuse + ttlRefreshRetention);
      } else if (Date.now() > payload.timeUsed + ttlRefreshReuse * 1e3) {
        await auth.invalidate(subject);
        return c.json({
          error: "invalid_grant",
          error_description: "Refresh token has been used or expired"
        }, 400);
      }
      const tokens = await generateTokens(c, payload, {
        generateRefreshToken
      });
      return c.json({
        access_token: tokens.access,
        refresh_token: tokens.refresh,
        expires_in: tokens.expiresIn
      });
    }
    if (grantType === "client_credentials") {
      const provider = form2.get("provider");
      if (!provider) return c.json({
        error: "missing `provider` form value"
      }, 400);
      const match = input2.providers[provider.toString()];
      if (!match) return c.json({
        error: "invalid `provider` query parameter"
      }, 400);
      if (!match.client) return c.json({
        error: "this provider does not support client_credentials"
      }, 400);
      const clientID = form2.get("client_id");
      const clientSecret = form2.get("client_secret");
      if (!clientID) return c.json({
        error: "missing `client_id` form value"
      }, 400);
      if (!clientSecret) return c.json({
        error: "missing `client_secret` form value"
      }, 400);
      const response = await match.client({
        clientID: clientID.toString(),
        clientSecret: clientSecret.toString(),
        params: Object.fromEntries(form2)
      });
      return input2.success({
        async subject(type, id, properties, opts) {
          const tokens = await generateTokens(c, {
            type,
            subject: id,
            properties,
            clientID: clientID.toString(),
            ttl: {
              access: opts?.ttl?.access ?? ttlAccess,
              refresh: opts?.ttl?.refresh ?? ttlRefresh
            }
          });
          return c.json({
            access_token: tokens.access,
            refresh_token: tokens.refresh
          });
        }
      }, {
        provider: provider.toString(),
        ...response
      }, c.req.raw);
    }
    throw new Error("Invalid grant_type");
  });
  app.get("/authorize", async (c) => {
    const provider = c.req.query("provider");
    const response_type = c.req.query("response_type");
    const redirect_uri = c.req.query("redirect_uri");
    const state = c.req.query("state");
    const client_id = c.req.query("client_id");
    const audience = c.req.query("audience");
    const code_challenge = c.req.query("code_challenge");
    const code_challenge_method = c.req.query("code_challenge_method");
    const authorization = {
      response_type,
      redirect_uri,
      state,
      client_id,
      audience,
      pkce: code_challenge && code_challenge_method ? {
        challenge: code_challenge,
        method: code_challenge_method
      } : void 0
    };
    c.set("authorization", authorization);
    if (!redirect_uri) {
      return c.text("Missing redirect_uri", {
        status: 400
      });
    }
    if (!response_type) {
      throw new MissingParameterError("response_type");
    }
    if (!client_id) {
      throw new MissingParameterError("client_id");
    }
    if (input2.start) {
      await input2.start(c.req.raw);
    }
    if (!await allow()({
      clientID: client_id,
      redirectURI: redirect_uri,
      audience
    }, c.req.raw)) throw new UnauthorizedClientError(client_id, redirect_uri);
    await auth.set(c, "authorization", 60 * 60 * 24, authorization);
    if (provider) return c.redirect(`/${provider}/authorize`);
    const providers = Object.keys(input2.providers);
    if (providers.length === 1) return c.redirect(`/${providers[0]}/authorize`);
    return auth.forward(c, await select()(Object.fromEntries(Object.entries(input2.providers).map(([key, value]) => [key, value.type])), c.req.raw));
  });
  app.get("/userinfo", async (c) => {
    const header = c.req.header("Authorization");
    if (!header) {
      return c.json({
        error: "invalid_request",
        error_description: "Missing Authorization header"
      }, 400);
    }
    const [type, token] = header.split(" ");
    if (type !== "Bearer") {
      return c.json({
        error: "invalid_request",
        error_description: "Missing or invalid Authorization header"
      }, 400);
    }
    if (!token) {
      return c.json({
        error: "invalid_request",
        error_description: "Missing token"
      }, 400);
    }
    const result = await jwtVerify(token, () => signingKey().then((item) => item.public), {
      issuer: issuer2(c)
    });
    let validated = result.payload.properties;
    const schema = input2.subjects?.[result.payload.type];
    if (schema) {
      const result2 = await schema["~standard"].validate(validated);
      if (result2.issues) {
        return c.json({
          error: "invalid_token",
          error_description: "Invalid token"
        });
      }
      validated = result2.value;
    }
    return c.json(validated);
  });
  app.onError(async (err, c) => {
    console.error(err);
    if (err instanceof UnknownStateError) {
      return auth.forward(c, await error(err, c.req.raw));
    }
    const authorization = await getAuthorization(c);
    const url = new URL(authorization.redirect_uri);
    const oauth = err instanceof OauthError ? err : new OauthError("server_error", err.message);
    url.searchParams.set("error", oauth.error);
    url.searchParams.set("error_description", oauth.description);
    return c.redirect(url.toString());
  });
  return app;
}
function generateUnbiasedDigits(length) {
  const result = [];
  while (result.length < length) {
    const buffer = crypto.getRandomValues(new Uint8Array(length * 2));
    for (const byte of buffer) {
      if (byte < 250 && result.length < length) {
        result.push(byte % 10);
      }
    }
  }
  return result.join("");
}
function timingSafeCompare(a, b) {
  if (typeof a !== "string" || typeof b !== "string") {
    return false;
  }
  if (a.length !== b.length) {
    return false;
  }
  return timingSafeEqual$1(Buffer.from(a), Buffer.from(b));
}
function PasswordProvider(config) {
  const hasher = config.hasher ?? ScryptHasher();
  function generate() {
    return generateUnbiasedDigits(6);
  }
  return {
    type: "password",
    init(routes, ctx) {
      routes.get("/authorize", async (c) => ctx.forward(c, await config.login(c.req.raw)));
      routes.post("/authorize", async (c) => {
        const fd = await c.req.formData();
        async function error(err) {
          return ctx.forward(c, await config.login(c.req.raw, fd, err));
        }
        const email = fd.get("email")?.toString()?.toLowerCase();
        if (!email) return error({
          type: "invalid_email"
        });
        const hash2 = await Storage.get(ctx.storage, ["email", email, "password"]);
        const password = fd.get("password")?.toString();
        if (!password || !hash2 || !await hasher.verify(password, hash2)) return error({
          type: "invalid_password"
        });
        return ctx.success(c, {
          email
        }, {
          invalidate: async (subject) => {
            await Storage.set(ctx.storage, ["email", email, "subject"], subject);
          }
        });
      });
      routes.get("/register", async (c) => {
        const state = {
          type: "start"
        };
        await ctx.set(c, "provider", 60 * 60 * 24, state);
        return ctx.forward(c, await config.register(c.req.raw, state));
      });
      routes.post("/register", async (c) => {
        const fd = await c.req.formData();
        const email = fd.get("email")?.toString()?.toLowerCase();
        const action = fd.get("action")?.toString();
        const provider = await ctx.get(c, "provider");
        async function transition(next, err) {
          await ctx.set(c, "provider", 60 * 60 * 24, next);
          return ctx.forward(c, await config.register(c.req.raw, next, fd, err));
        }
        if (action === "register" && provider.type === "start") {
          const password = fd.get("password")?.toString();
          const repeat = fd.get("repeat")?.toString();
          if (!email) return transition(provider, {
            type: "invalid_email"
          });
          if (!password) return transition(provider, {
            type: "invalid_password"
          });
          if (password !== repeat) return transition(provider, {
            type: "password_mismatch"
          });
          if (config.validatePassword) {
            let validationError;
            try {
              if (typeof config.validatePassword === "function") {
                validationError = await config.validatePassword(password);
              } else {
                const res = await config.validatePassword["~standard"].validate(password);
                if (res.issues?.length) {
                  throw new Error(res.issues.map((issue) => issue.message).join(", "));
                }
              }
            } catch (error) {
              validationError = error instanceof Error ? error.message : void 0;
            }
            if (validationError) return transition(provider, {
              type: "validation_error",
              message: validationError
            });
          }
          const existing = await Storage.get(ctx.storage, ["email", email, "password"]);
          if (existing) return transition(provider, {
            type: "email_taken"
          });
          const code = generate();
          await config.sendCode(email, code);
          return transition({
            type: "code",
            code,
            password: await hasher.hash(password),
            email
          });
        }
        if (action === "register" && provider.type === "code") {
          const code = generate();
          await config.sendCode(provider.email, code);
          return transition({
            type: "code",
            code,
            password: provider.password,
            email: provider.email
          });
        }
        if (action === "verify" && provider.type === "code") {
          const code = fd.get("code")?.toString();
          if (!code || !timingSafeCompare(code, provider.code)) return transition(provider, {
            type: "invalid_code"
          });
          const existing = await Storage.get(ctx.storage, ["email", provider.email, "password"]);
          if (existing) return transition({
            type: "start"
          }, {
            type: "email_taken"
          });
          await Storage.set(ctx.storage, ["email", provider.email, "password"], provider.password);
          return ctx.success(c, {
            email: provider.email
          });
        }
        return transition({
          type: "start"
        });
      });
      routes.get("/change", async (c) => {
        let redirect = c.req.query("redirect_uri") || getRelativeUrl(c, "./authorize");
        const state = {
          type: "start",
          redirect
        };
        await ctx.set(c, "provider", 60 * 60 * 24, state);
        return ctx.forward(c, await config.change(c.req.raw, state));
      });
      routes.post("/change", async (c) => {
        const fd = await c.req.formData();
        const action = fd.get("action")?.toString();
        const provider = await ctx.get(c, "provider");
        if (!provider) throw new UnknownStateError();
        async function transition(next, err) {
          await ctx.set(c, "provider", 60 * 60 * 24, next);
          return ctx.forward(c, await config.change(c.req.raw, next, fd, err));
        }
        if (action === "code") {
          const email = fd.get("email")?.toString()?.toLowerCase();
          if (!email) return transition({
            type: "start",
            redirect: provider.redirect
          }, {
            type: "invalid_email"
          });
          const code = generate();
          await config.sendCode(email, code);
          return transition({
            type: "code",
            code,
            email,
            redirect: provider.redirect
          });
        }
        if (action === "verify" && provider.type === "code") {
          const code = fd.get("code")?.toString();
          if (!code || !timingSafeCompare(code, provider.code)) return transition(provider, {
            type: "invalid_code"
          });
          return transition({
            type: "update",
            email: provider.email,
            redirect: provider.redirect
          });
        }
        if (action === "update" && provider.type === "update") {
          const existing = await Storage.get(ctx.storage, ["email", provider.email, "password"]);
          if (!existing) return c.redirect(provider.redirect, 302);
          const password = fd.get("password")?.toString();
          const repeat = fd.get("repeat")?.toString();
          if (!password) return transition(provider, {
            type: "invalid_password"
          });
          if (password !== repeat) return transition(provider, {
            type: "password_mismatch"
          });
          if (config.validatePassword) {
            let validationError;
            try {
              if (typeof config.validatePassword === "function") {
                validationError = await config.validatePassword(password);
              } else {
                const res = await config.validatePassword["~standard"].validate(password);
                if (res.issues?.length) {
                  throw new Error(res.issues.map((issue) => issue.message).join(", "));
                }
              }
            } catch (error) {
              validationError = error instanceof Error ? error.message : void 0;
            }
            if (validationError) return transition(provider, {
              type: "validation_error",
              message: validationError
            });
          }
          await Storage.set(ctx.storage, ["email", provider.email, "password"], await hasher.hash(password));
          const subject = await Storage.get(ctx.storage, ["email", provider.email, "subject"]);
          if (subject) await ctx.invalidate(subject);
          return c.redirect(provider.redirect, 302);
        }
        return transition({
          type: "start",
          redirect: provider.redirect
        });
      });
    }
  };
}
function ScryptHasher(opts) {
  const N = 16384;
  const r = 8;
  const p = 1;
  return {
    async hash(password) {
      const salt = randomBytes(16);
      const keyLength = 32;
      const derivedKey = await new Promise((resolve, reject) => {
        scrypt(password, salt, keyLength, {
          N,
          r,
          p
        }, (err, derivedKey2) => {
          if (err) reject(err);
          else resolve(derivedKey2);
        });
      });
      const hashBase64 = derivedKey.toString("base64");
      const saltBase64 = salt.toString("base64");
      return {
        hash: hashBase64,
        salt: saltBase64,
        N,
        r,
        p
      };
    },
    async verify(password, compare) {
      const salt = Buffer.from(compare.salt, "base64");
      const keyLength = 32;
      const derivedKey = await new Promise((resolve, reject) => {
        scrypt(password, salt, keyLength, {
          N: compare.N,
          r: compare.r,
          p: compare.p
        }, (err, derivedKey2) => {
          if (err) reject(err);
          else resolve(derivedKey2);
        });
      });
      return timingSafeEqual$1(derivedKey, Buffer.from(compare.hash, "base64"));
    }
  };
}
function FormAlert(props) {
  return /* @__PURE__ */ jsxDEV("div", {
    "data-component": "form-alert",
    "data-color": props.color,
    children: [/* @__PURE__ */ jsxDEV("svg", {
      "data-slot": "icon-success",
      xmlns: "http://www.w3.org/2000/svg",
      fill: "none",
      viewBox: "0 0 24 24",
      "stroke-width": "1.5",
      stroke: "currentColor",
      children: /* @__PURE__ */ jsxDEV("path", {
        "stroke-linecap": "round",
        "stroke-linejoin": "round",
        d: "M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
      }, void 0, false, void 0, this)
    }, void 0, false, void 0, this), /* @__PURE__ */ jsxDEV("svg", {
      "data-slot": "icon-danger",
      xmlns: "http://www.w3.org/2000/svg",
      fill: "none",
      viewBox: "0 0 24 24",
      "stroke-width": "1.5",
      stroke: "currentColor",
      children: /* @__PURE__ */ jsxDEV("path", {
        "stroke-linecap": "round",
        "stroke-linejoin": "round",
        d: "M12 9v3.75m9-.75a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 3.75h.008v.008H12v-.008Z"
      }, void 0, false, void 0, this)
    }, void 0, false, void 0, this), /* @__PURE__ */ jsxDEV("span", {
      "data-slot": "message",
      children: props.message
    }, void 0, false, void 0, this)]
  }, void 0);
}
var DEFAULT_COPY = {
  error_email_taken: "There is already an account with this email.",
  error_invalid_code: "Code is incorrect.",
  error_invalid_email: "Email is not valid.",
  error_invalid_password: "Password is incorrect.",
  error_password_mismatch: "Passwords do not match.",
  error_validation_error: "Password does not meet requirements.",
  register_title: "Welcome to the app",
  register_description: "Sign in with your email",
  login_title: "Welcome to the app",
  login_description: "Sign in with your email",
  register: "Register",
  register_prompt: "Don't have an account?",
  login_prompt: "Already have an account?",
  login: "Login",
  change_prompt: "Forgot password?",
  code_resend: "Resend code",
  code_return: "Back to",
  logo: "A",
  input_email: "Email",
  input_password: "Password",
  input_code: "Code",
  input_repeat: "Repeat password",
  button_continue: "Continue"
};
function PasswordUI(input2) {
  const copy = {
    ...DEFAULT_COPY,
    ...input2.copy
  };
  return {
    validatePassword: input2.validatePassword,
    sendCode: input2.sendCode,
    login: async (_req, form2, error) => {
      const jsx = /* @__PURE__ */ jsxDEV(Layout, {
        children: /* @__PURE__ */ jsxDEV("form", {
          "data-component": "form",
          method: "post",
          children: [/* @__PURE__ */ jsxDEV(FormAlert, {
            message: error?.type && copy?.[`error_${error.type}`]
          }, void 0, false, void 0, this), /* @__PURE__ */ jsxDEV("input", {
            "data-component": "input",
            type: "email",
            name: "email",
            required: true,
            placeholder: copy.input_email,
            autofocus: !error,
            value: form2?.get("email")?.toString()
          }, void 0, false, void 0, this), /* @__PURE__ */ jsxDEV("input", {
            "data-component": "input",
            autofocus: error?.type === "invalid_password",
            required: true,
            type: "password",
            name: "password",
            placeholder: copy.input_password,
            autoComplete: "current-password"
          }, void 0, false, void 0, this), /* @__PURE__ */ jsxDEV("button", {
            "data-component": "button",
            children: copy.button_continue
          }, void 0, false, void 0, this), /* @__PURE__ */ jsxDEV("div", {
            "data-component": "form-footer",
            children: [/* @__PURE__ */ jsxDEV("span", {
              children: [copy.register_prompt, " ", /* @__PURE__ */ jsxDEV("a", {
                "data-component": "link",
                href: "register",
                children: copy.register
              }, void 0, false, void 0, this)]
            }, void 0, true, void 0, this), /* @__PURE__ */ jsxDEV("a", {
              "data-component": "link",
              href: "change",
              children: copy.change_prompt
            }, void 0, false, void 0, this)]
          }, void 0, true, void 0, this)]
        }, void 0, true, void 0, this)
      }, void 0);
      return new Response(jsx.toString(), {
        status: error ? 401 : 200,
        headers: {
          "Content-Type": "text/html"
        }
      });
    },
    register: async (_req, state, form2, error) => {
      const emailError = ["invalid_email", "email_taken"].includes(error?.type || "");
      const passwordError = ["invalid_password", "password_mismatch", "validation_error"].includes(error?.type || "");
      const jsx = /* @__PURE__ */ jsxDEV(Layout, {
        children: /* @__PURE__ */ jsxDEV("form", {
          "data-component": "form",
          method: "post",
          children: [/* @__PURE__ */ jsxDEV(FormAlert, {
            message: error?.type ? error.type === "validation_error" ? error.message ?? copy?.[`error_${error.type}`] : copy?.[`error_${error.type}`] : void 0
          }, void 0, false, void 0, this), state.type === "start" && /* @__PURE__ */ jsxDEV(Fragment, {
            children: [/* @__PURE__ */ jsxDEV("input", {
              type: "hidden",
              name: "action",
              value: "register"
            }, void 0, false, void 0, this), /* @__PURE__ */ jsxDEV("input", {
              "data-component": "input",
              autofocus: !error || emailError,
              type: "email",
              name: "email",
              value: !emailError ? form2?.get("email")?.toString() : "",
              required: true,
              placeholder: copy.input_email
            }, void 0, false, void 0, this), /* @__PURE__ */ jsxDEV("input", {
              "data-component": "input",
              autofocus: passwordError,
              type: "password",
              name: "password",
              placeholder: copy.input_password,
              required: true,
              value: !passwordError ? form2?.get("password")?.toString() : "",
              autoComplete: "new-password"
            }, void 0, false, void 0, this), /* @__PURE__ */ jsxDEV("input", {
              "data-component": "input",
              type: "password",
              name: "repeat",
              required: true,
              autofocus: passwordError,
              placeholder: copy.input_repeat,
              autoComplete: "new-password"
            }, void 0, false, void 0, this), /* @__PURE__ */ jsxDEV("button", {
              "data-component": "button",
              children: copy.button_continue
            }, void 0, false, void 0, this), /* @__PURE__ */ jsxDEV("div", {
              "data-component": "form-footer",
              children: /* @__PURE__ */ jsxDEV("span", {
                children: [copy.login_prompt, " ", /* @__PURE__ */ jsxDEV("a", {
                  "data-component": "link",
                  href: "authorize",
                  children: copy.login
                }, void 0, false, void 0, this)]
              }, void 0, true, void 0, this)
            }, void 0, false, void 0, this)]
          }, void 0, true, void 0, this), state.type === "code" && /* @__PURE__ */ jsxDEV(Fragment, {
            children: [/* @__PURE__ */ jsxDEV("input", {
              type: "hidden",
              name: "action",
              value: "verify"
            }, void 0, false, void 0, this), /* @__PURE__ */ jsxDEV("input", {
              "data-component": "input",
              autofocus: true,
              name: "code",
              minLength: 6,
              maxLength: 6,
              required: true,
              placeholder: copy.input_code,
              autoComplete: "one-time-code"
            }, void 0, false, void 0, this), /* @__PURE__ */ jsxDEV("button", {
              "data-component": "button",
              children: copy.button_continue
            }, void 0, false, void 0, this)]
          }, void 0, true, void 0, this)]
        }, void 0, true, void 0, this)
      }, void 0);
      return new Response(jsx.toString(), {
        headers: {
          "Content-Type": "text/html"
        }
      });
    },
    change: async (_req, state, form2, error) => {
      const passwordError = ["invalid_password", "password_mismatch", "validation_error"].includes(error?.type || "");
      const jsx = /* @__PURE__ */ jsxDEV(Layout, {
        children: [/* @__PURE__ */ jsxDEV("form", {
          "data-component": "form",
          method: "post",
          replace: true,
          children: [/* @__PURE__ */ jsxDEV(FormAlert, {
            message: error?.type ? error.type === "validation_error" ? error.message ?? copy?.[`error_${error.type}`] : copy?.[`error_${error.type}`] : void 0
          }, void 0, false, void 0, this), state.type === "start" && /* @__PURE__ */ jsxDEV(Fragment, {
            children: [/* @__PURE__ */ jsxDEV("input", {
              type: "hidden",
              name: "action",
              value: "code"
            }, void 0, false, void 0, this), /* @__PURE__ */ jsxDEV("input", {
              "data-component": "input",
              autofocus: true,
              type: "email",
              name: "email",
              required: true,
              value: form2?.get("email")?.toString(),
              placeholder: copy.input_email
            }, void 0, false, void 0, this)]
          }, void 0, true, void 0, this), state.type === "code" && /* @__PURE__ */ jsxDEV(Fragment, {
            children: [/* @__PURE__ */ jsxDEV("input", {
              type: "hidden",
              name: "action",
              value: "verify"
            }, void 0, false, void 0, this), /* @__PURE__ */ jsxDEV("input", {
              "data-component": "input",
              autofocus: true,
              name: "code",
              minLength: 6,
              maxLength: 6,
              required: true,
              placeholder: copy.input_code,
              autoComplete: "one-time-code"
            }, void 0, false, void 0, this)]
          }, void 0, true, void 0, this), state.type === "update" && /* @__PURE__ */ jsxDEV(Fragment, {
            children: [/* @__PURE__ */ jsxDEV("input", {
              type: "hidden",
              name: "action",
              value: "update"
            }, void 0, false, void 0, this), /* @__PURE__ */ jsxDEV("input", {
              "data-component": "input",
              autofocus: true,
              type: "password",
              name: "password",
              placeholder: copy.input_password,
              required: true,
              value: !passwordError ? form2?.get("password")?.toString() : "",
              autoComplete: "new-password"
            }, void 0, false, void 0, this), /* @__PURE__ */ jsxDEV("input", {
              "data-component": "input",
              type: "password",
              name: "repeat",
              required: true,
              value: !passwordError ? form2?.get("password")?.toString() : "",
              placeholder: copy.input_repeat,
              autoComplete: "new-password"
            }, void 0, false, void 0, this)]
          }, void 0, true, void 0, this), /* @__PURE__ */ jsxDEV("button", {
            "data-component": "button",
            children: copy.button_continue
          }, void 0, false, void 0, this)]
        }, void 0, true, void 0, this), state.type === "code" && /* @__PURE__ */ jsxDEV("form", {
          method: "post",
          children: [/* @__PURE__ */ jsxDEV("input", {
            type: "hidden",
            name: "action",
            value: "code"
          }, void 0, false, void 0, this), /* @__PURE__ */ jsxDEV("input", {
            type: "hidden",
            name: "email",
            value: state.email
          }, void 0, false, void 0, this), state.type === "code" && /* @__PURE__ */ jsxDEV("div", {
            "data-component": "form-footer",
            children: [/* @__PURE__ */ jsxDEV("span", {
              children: [copy.code_return, " ", /* @__PURE__ */ jsxDEV("a", {
                "data-component": "link",
                href: "authorize",
                children: copy.login.toLowerCase()
              }, void 0, false, void 0, this)]
            }, void 0, true, void 0, this), /* @__PURE__ */ jsxDEV("button", {
              "data-component": "link",
              children: copy.code_resend
            }, void 0, false, void 0, this)]
          }, void 0, true, void 0, this)]
        }, void 0, true, void 0, this)]
      }, void 0);
      return new Response(jsx.toString(), {
        status: error ? 400 : 200,
        headers: {
          "Content-Type": "text/html"
        }
      });
    }
  };
}
const prefix = "/auth-service";
const subjects = createSubjects({
  account: object({
    accountID: string(),
    email: string(),
    newAccount: boolean().optional()
  })
});
async function accountID(email) {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(email));
  const hex = [...new Uint8Array(digest)].map((byte) => byte.toString(16).padStart(2, "0")).join("");
  return `acc_${hex.slice(0, 24)}`;
}
function createIssuer() {
  return issuer({
    theme: {
      title: "OpenWriter",
      primary: "#111111",
      logo: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='32' viewBox='0 0 160 32'%3E%3Crect width='32' height='32' rx='8' fill='%23111111'/%3E%3Ctext x='16' y='22' font-family='monospace' font-size='15' font-weight='700' fill='white' text-anchor='middle'%3EOW%3C/text%3E%3Ctext x='42' y='21' font-family='monospace' font-size='15' font-weight='700' fill='%23111111'%3EOpenWriter%3C/text%3E%3C/svg%3E"
    },
    providers: {
      password: PasswordProvider(PasswordUI({
        copy: {
          login_title: "Sign in to OpenWriter",
          login_description: "Use your email and password.",
          register_title: "Create your OpenWriter account",
          register_description: "Start writing with the open source AI writing agent.",
          login: "Sign in",
          register: "Create account",
          register_prompt: "New to OpenWriter?",
          login_prompt: "Already have an account?",
          button_continue: "Continue"
        },
        validatePassword: (password) => password.length < 8 ? "Password must be at least 8 characters." : void 0,
        sendCode: async (email, code) => {
          console.log(`[OpenWriter auth] verification code for ${email}: ${code}`);
        }
      }))
    },
    storage: MemoryStorage({
      persist: process.env.OPENWRITER_AUTH_STORE ?? "/tmp/openwriter-auth-store.json"
    }),
    subjects,
    async success(ctx, response) {
      if (response.provider !== "password") throw new Error("Unsupported provider");
      const email = response.email;
      const id = await accountID(email);
      return ctx.subject("account", id, {
        accountID: id,
        email
      });
    }
  });
}
const globalState = globalThis;
const issuerApp = globalState.__openwriterAuthIssuer ??= createIssuer();
const AuthService = {
  async fetch(request) {
    const url = new URL(request.url);
    url.pathname = url.pathname.slice(prefix.length) || "/";
    const body = request.method === "GET" || request.method === "HEAD" ? void 0 : await request.arrayBuffer();
    const response = await issuerApp.fetch(new Request(url, {
      method: request.method,
      headers: request.headers,
      body,
      redirect: request.redirect
    }));
    if (response.status >= 400) console.error("[OpenWriter auth]", await response.clone().text());
    const location = response.headers.get("location");
    if (!location || location.startsWith("http://") || location.startsWith("https://")) return response;
    const headers = new Headers(response.headers);
    headers.set("location", `${prefix}${location}`);
    return new Response(response.body, {
      status: response.status,
      statusText: response.statusText,
      headers
    });
  }
};
export {
  AuthService as A
};
