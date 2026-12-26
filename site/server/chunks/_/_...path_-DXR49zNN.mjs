import process from "node:process";
import { A as AuthService } from "./auth-service-BsHC7HdO.mjs";
import "./pkce.mjs";
import "node:fs";
import "node:fs/promises";
import "node:buffer";
import "node:crypto";
import "./entry-server.mjs";
import "../../index.mjs";
import "node:async_hooks";
import "cloudflare:workers";
import "node:util";
async function POST(event) {
  if (process.env.OPENWRITER_LOCAL_AUTH !== "true") return new Response("Not Found", {
    status: 404
  });
  return AuthService.fetch(event.request);
}
export {
  POST
};
