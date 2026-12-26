import { c as createServerReference } from "./server-fns-runtime-B1yRqhZT.mjs";
import "./entry-server.mjs";
import "node:buffer";
import "../../index.mjs";
import "node:process";
import "node:async_hooks";
import "cloudflare:workers";
import "node:util";
async function loadChangelog() {
  const response = await fetch("https://api.github.com/repos/anomalyco/opencode/releases?per_page=20", {
    headers: {
      Accept: "application/vnd.github.v3+json",
      "User-Agent": "OpenWriter-Console"
    },
    cf: {
      // best-effort edge caching (ignored outside Cloudflare)
      cacheTtl: 60 * 5,
      cacheEverything: true
    }
  }).catch(() => void 0);
  if (!response?.ok) return {
    ok: false,
    releases: []
  };
  const data = await response.json().catch(() => void 0);
  if (!Array.isArray(data)) return {
    ok: false,
    releases: []
  };
  const releases = data.map((release) => {
    const parsed = parseMarkdown(release.body || "");
    return {
      tag: release.tag_name,
      name: release.name,
      date: release.published_at,
      url: release.html_url,
      highlights: parsed.highlights,
      sections: parsed.sections
    };
  });
  return {
    ok: true,
    releases
  };
}
const changelog_query = createServerReference(async () => {
  const result = await loadChangelog();
  return result.releases;
}, "19b64dfae6b9d973a68cf204d4b233b8cbc1fd64a65b9835a63fb833ea871c8a");
function parseHighlights(body) {
  const groups = /* @__PURE__ */ new Map();
  const regex = /<highlight\s+source="([^"]+)">([\s\S]*?)<\/highlight>/g;
  let match;
  while ((match = regex.exec(body)) !== null) {
    const source = match[1];
    const content = match[2];
    const titleMatch = content.match(/<h2>([^<]+)<\/h2>/);
    const pMatch = content.match(/<p(?:\s+short="([^"]*)")?>([^<]+)<\/p>/);
    const imgMatch = content.match(/<img\s+width="([^"]+)"\s+height="([^"]+)"\s+alt="[^"]*"\s+src="([^"]+)"/);
    const videoMatch = content.match(/^\s*(https:\/\/github\.com\/user-attachments\/assets\/[a-f0-9-]+)\s*$/m);
    const media = (() => {
      if (videoMatch) return {
        type: "video",
        src: videoMatch[1]
      };
      if (imgMatch) {
        return {
          type: "image",
          src: imgMatch[3],
          width: imgMatch[1],
          height: imgMatch[2]
        };
      }
    })();
    if (!titleMatch || !media) continue;
    const item = {
      title: titleMatch[1],
      description: pMatch?.[2] || "",
      shortDescription: pMatch?.[1],
      media
    };
    if (!groups.has(source)) groups.set(source, []);
    groups.get(source).push(item);
  }
  return Array.from(groups.entries()).map(([source, items]) => ({
    source,
    items
  }));
}
function parseMarkdown(body) {
  const lines = body.split("\n");
  const sections = [];
  let current = null;
  let skip = false;
  for (const line of lines) {
    if (line.startsWith("## ")) {
      if (current) sections.push(current);
      current = {
        title: line.slice(3).trim(),
        items: []
      };
      skip = false;
      continue;
    }
    if (line.startsWith("**Thank you")) {
      skip = true;
      continue;
    }
    if (line.startsWith("- ") && !skip) current?.items.push(line.slice(2).trim());
  }
  if (current) sections.push(current);
  return {
    sections,
    highlights: parseHighlights(body)
  };
}
export {
  changelog_query
};
