import { c as createServerReference } from "./server-fns-runtime-B1yRqhZT.mjs";
import { aY as H3Event, fq as getRequestEvent, hu as useSession$1, bb as Resource, aU as Database, bk as UserTable, ex as and, fC as inArray, fL as isNull, ff as eq, gQ as sql } from "./entry-server.mjs";
import process from "node:process";
import { g as JWKSInvalid, i as JWKSNoMatchingKey, h as JWKSMultipleMatchingKeys, d as JOSENotSupported, C as importJWK, K as isObject, l as JWTInvalid, v as decode, w as decoder, I as InvalidAccessTokenError, L as jwtVerify, c as InvalidSubjectError, k as JWTExpired, b as InvalidRefreshTokenError, a as InvalidAuthorizationCodeError, A as generatePKCE } from "./pkce.mjs";
import { r as redirect } from "./response-BxH_sred.mjs";
function getKtyFromAlg(alg) {
  switch (typeof alg === "string" && alg.slice(0, 2)) {
    case "RS":
    case "PS":
      return "RSA";
    case "ES":
      return "EC";
    case "Ed":
      return "OKP";
    default:
      throw new JOSENotSupported('Unsupported "alg" value for a JSON Web Key Set');
  }
}
function isJWKSLike(jwks) {
  return jwks && typeof jwks === "object" && Array.isArray(jwks.keys) && jwks.keys.every(isJWKLike);
}
function isJWKLike(key) {
  return isObject(key);
}
function clone(obj) {
  if (typeof structuredClone === "function") {
    return structuredClone(obj);
  }
  return JSON.parse(JSON.stringify(obj));
}
class LocalJWKSet {
  constructor(jwks) {
    this._cached = /* @__PURE__ */ new WeakMap();
    if (!isJWKSLike(jwks)) {
      throw new JWKSInvalid("JSON Web Key Set malformed");
    }
    this._jwks = clone(jwks);
  }
  async getKey(protectedHeader, token) {
    const {
      alg,
      kid
    } = {
      ...protectedHeader,
      ...token?.header
    };
    const kty = getKtyFromAlg(alg);
    const candidates = this._jwks.keys.filter((jwk2) => {
      let candidate = kty === jwk2.kty;
      if (candidate && typeof kid === "string") {
        candidate = kid === jwk2.kid;
      }
      if (candidate && typeof jwk2.alg === "string") {
        candidate = alg === jwk2.alg;
      }
      if (candidate && typeof jwk2.use === "string") {
        candidate = jwk2.use === "sig";
      }
      if (candidate && Array.isArray(jwk2.key_ops)) {
        candidate = jwk2.key_ops.includes("verify");
      }
      if (candidate && alg === "EdDSA") {
        candidate = jwk2.crv === "Ed25519" || jwk2.crv === "Ed448";
      }
      if (candidate) {
        switch (alg) {
          case "ES256":
            candidate = jwk2.crv === "P-256";
            break;
          case "ES256K":
            candidate = jwk2.crv === "secp256k1";
            break;
          case "ES384":
            candidate = jwk2.crv === "P-384";
            break;
          case "ES512":
            candidate = jwk2.crv === "P-521";
            break;
        }
      }
      return candidate;
    });
    const {
      0: jwk,
      length
    } = candidates;
    if (length === 0) {
      throw new JWKSNoMatchingKey();
    }
    if (length !== 1) {
      const error = new JWKSMultipleMatchingKeys();
      const {
        _cached
      } = this;
      error[Symbol.asyncIterator] = async function* () {
        for (const jwk2 of candidates) {
          try {
            yield await importWithAlgCache(_cached, jwk2, alg);
          } catch {
          }
        }
      };
      throw error;
    }
    return importWithAlgCache(this._cached, jwk, alg);
  }
}
async function importWithAlgCache(cache, jwk, alg) {
  const cached = cache.get(jwk) || cache.set(jwk, {}).get(jwk);
  if (cached[alg] === void 0) {
    const key = await importJWK({
      ...jwk,
      ext: true
    }, alg);
    if (key instanceof Uint8Array || key.type !== "public") {
      throw new JWKSInvalid("JSON Web Key Set members must be public keys");
    }
    cached[alg] = key;
  }
  return cached[alg];
}
function createLocalJWKSet(jwks) {
  const set = new LocalJWKSet(jwks);
  const localJWKSet = async (protectedHeader, token) => set.getKey(protectedHeader, token);
  Object.defineProperties(localJWKSet, {
    jwks: {
      value: () => clone(set._jwks),
      enumerable: true,
      configurable: false,
      writable: false
    }
  });
  return localJWKSet;
}
function decodeJwt(jwt) {
  if (typeof jwt !== "string") throw new JWTInvalid("JWTs must use Compact JWS serialization, JWT must be a string");
  const {
    1: payload,
    length
  } = jwt.split(".");
  if (length === 5) throw new JWTInvalid("Only JWTs using Compact JWS serialization can be decoded");
  if (length !== 3) throw new JWTInvalid("Invalid JWT");
  if (!payload) throw new JWTInvalid("JWTs must contain a payload");
  let decoded;
  try {
    decoded = decode(payload);
  } catch {
    throw new JWTInvalid("Failed to base64url decode the payload");
  }
  let result;
  try {
    result = JSON.parse(decoder.decode(decoded));
  } catch {
    throw new JWTInvalid("Failed to parse the decoded payload as JSON");
  }
  if (!isObject(result)) throw new JWTInvalid("Invalid JWT Claims Set");
  return result;
}
function createClient(input) {
  const jwksCache = /* @__PURE__ */ new Map();
  const issuerCache = /* @__PURE__ */ new Map();
  const issuer = process.env.OPENAUTH_ISSUER;
  if (!issuer) throw new Error("No issuer");
  const f = input.fetch ?? fetch;
  async function getIssuer() {
    const cached = issuerCache.get(issuer);
    if (cached) return cached;
    const wellKnown = await (f || fetch)(`${issuer}/.well-known/oauth-authorization-server`).then((r) => r.json());
    issuerCache.set(issuer, wellKnown);
    return wellKnown;
  }
  async function getJWKS() {
    const wk = await getIssuer();
    const cached = jwksCache.get(issuer);
    if (cached) return cached;
    const keyset = await (f || fetch)(wk.jwks_uri).then((r) => r.json());
    const result2 = createLocalJWKSet(keyset);
    jwksCache.set(issuer, result2);
    return result2;
  }
  const result = {
    async authorize(redirectURI, response, opts) {
      const result2 = new URL(issuer + "/authorize");
      const challenge = {
        state: crypto.randomUUID()
      };
      result2.searchParams.set("client_id", input.clientID);
      result2.searchParams.set("redirect_uri", redirectURI);
      result2.searchParams.set("response_type", response);
      result2.searchParams.set("state", challenge.state);
      if (opts?.provider) result2.searchParams.set("provider", opts.provider);
      if (opts?.pkce && response === "code") {
        const pkce = await generatePKCE();
        result2.searchParams.set("code_challenge_method", "S256");
        result2.searchParams.set("code_challenge", pkce.challenge);
        challenge.verifier = pkce.verifier;
      }
      return {
        challenge,
        url: result2.toString()
      };
    },
    async pkce(redirectURI, opts) {
      const result2 = new URL(issuer + "/authorize");
      if (opts?.provider) result2.searchParams.set("provider", opts.provider);
      result2.searchParams.set("client_id", input.clientID);
      result2.searchParams.set("redirect_uri", redirectURI);
      result2.searchParams.set("response_type", "code");
      const pkce = await generatePKCE();
      result2.searchParams.set("code_challenge_method", "S256");
      result2.searchParams.set("code_challenge", pkce.challenge);
      return [pkce.verifier, result2.toString()];
    },
    async exchange(code, redirectURI, verifier) {
      const tokens = await f(issuer + "/token", {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded"
        },
        body: new URLSearchParams({
          code,
          redirect_uri: redirectURI,
          grant_type: "authorization_code",
          client_id: input.clientID,
          code_verifier: verifier || ""
        }).toString()
      });
      const json = await tokens.json();
      if (!tokens.ok) {
        return {
          err: new InvalidAuthorizationCodeError()
        };
      }
      return {
        err: false,
        tokens: {
          access: json.access_token,
          refresh: json.refresh_token,
          expiresIn: json.expires_in
        }
      };
    },
    async refresh(refresh, opts) {
      if (opts && opts.access) {
        const decoded = decodeJwt(opts.access);
        if (!decoded) {
          return {
            err: new InvalidAccessTokenError()
          };
        }
        if ((decoded.exp || 0) > Date.now() / 1e3 + 30) {
          return {
            err: false
          };
        }
      }
      const tokens = await f(issuer + "/token", {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded"
        },
        body: new URLSearchParams({
          grant_type: "refresh_token",
          refresh_token: refresh
        }).toString()
      });
      const json = await tokens.json();
      if (!tokens.ok) {
        return {
          err: new InvalidRefreshTokenError()
        };
      }
      return {
        err: false,
        tokens: {
          access: json.access_token,
          refresh: json.refresh_token,
          expiresIn: json.expires_in
        }
      };
    },
    async verify(token, options) {
      const jwks = await getJWKS();
      try {
        const result2 = await jwtVerify(token, jwks, {
          issuer
        });
        let properties = result2.payload.properties;
        if (input.subjects) {
          const schema = input.subjects[result2.payload.type];
          const validation = await schema["~standard"].validate(properties);
          if (validation.issues) {
            throw new InvalidSubjectError();
          }
          properties = validation.value;
        }
        return {
          aud: result2.payload.aud,
          subject: {
            id: result2.payload.sub,
            type: result2.payload.type,
            properties
          }
        };
      } catch (e) {
        if (e instanceof JWTExpired && options?.refresh) {
          const refreshed = await this.refresh(options.refresh);
          if (refreshed.err) return refreshed;
          const verified = await result.verify(refreshed.tokens.access, {
            refresh: refreshed.tokens.refresh,
            issuer,
            fetch: options?.fetch
          });
          if (verified.err) return verified;
          verified.tokens = refreshed.tokens;
          return verified;
        }
        return {
          err: new InvalidAccessTokenError()
        };
      }
    },
    decode(token) {
      try {
        const payload = decodeJwt(token);
        if (!payload || typeof payload.type !== "string" || typeof payload.sub !== "string") {
          return {
            err: new InvalidAccessTokenError()
          };
        }
        const type = payload.type;
        return {
          err: false,
          subject: {
            id: payload.sub,
            type,
            properties: payload.properties
          }
        };
      } catch (e) {
        return {
          err: new InvalidAccessTokenError()
        };
      }
    }
  };
  return result;
}
function getEvent() {
  return getRequestEvent().nativeEvent;
}
const HTTPEventSymbol = Symbol("$HTTPEvent");
function isEvent(obj) {
  return typeof obj === "object" && (obj instanceof H3Event || obj?.[HTTPEventSymbol] instanceof H3Event || obj?.__is_event__ === true);
}
function createWrapperFunction(h3Function) {
  return (...args) => {
    const event = args[0];
    if (!isEvent(event)) {
      args.unshift(getEvent());
    } else {
      args[0] = event instanceof H3Event || event.__is_event__ ? event : event[HTTPEventSymbol];
    }
    return h3Function(...args);
  };
}
const useSession = createWrapperFunction(useSession$1);
const AuthClient = createClient({
  clientID: "app",
  issuer: void 0
});
function useAuthSession() {
  return useSession({
    password: Resource.ZEN_SESSION_SECRET.value,
    name: "auth",
    maxAge: 60 * 60 * 24 * 365,
    cookie: {
      secure: false,
      httpOnly: true
    }
  });
}
const getActor_1 = createServerReference(async (workspace) => {
  const evt = getRequestEvent();
  if (!evt) throw new Error("No request event");
  if (evt.locals.actor) return evt.locals.actor;
  evt.locals.actor = (async () => {
    const auth = await useAuthSession();
    if (!workspace) {
      const account = auth.data.account ?? {};
      const current = account[auth.data.current ?? ""];
      if (current) {
        return {
          type: "account",
          properties: {
            email: current.email,
            accountID: current.id
          }
        };
      }
      if (Object.keys(account).length > 0) {
        const current2 = Object.values(account)[0];
        await auth.update((val) => ({
          ...val,
          current: current2.id
        }));
        return {
          type: "account",
          properties: {
            email: current2.email,
            accountID: current2.id
          }
        };
      }
      return {
        type: "public",
        properties: {}
      };
    }
    const accounts = Object.keys(auth.data.account ?? {});
    if (accounts.length) {
      const user = await Database.use((tx) => tx.select().from(UserTable).where(and(eq(UserTable.workspaceID, workspace), isNull(UserTable.timeDeleted), inArray(UserTable.accountID, accounts))).limit(1).execute().then((x) => x[0]));
      if (user) {
        await Database.use((tx) => tx.update(UserTable).set({
          timeSeen: sql`now()`
        }).where(and(eq(UserTable.workspaceID, workspace), eq(UserTable.id, user.id))));
        return {
          type: "user",
          properties: {
            userID: user.id,
            workspaceID: user.workspaceID,
            accountID: user.accountID,
            role: user.role
          }
        };
      }
    }
    throw redirect("/auth/authorize");
  })();
  return evt.locals.actor;
}, "75937b11cace121636fcae2ded08c892e093bf87f23bcf5440ab9a8944f8adc7");
const getActor = getActor_1;
export {
  AuthClient as A,
  getActor as g,
  useAuthSession as u
};
