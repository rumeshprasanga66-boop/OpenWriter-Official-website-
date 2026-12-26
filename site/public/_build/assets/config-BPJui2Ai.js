import { a as createServerReference } from "./server-runtime-Mfs0mq9h.js";
import { q as query } from "./query-BzeN8g1a.js";
const github_query = createServerReference("5f3655166e77161465875e230adace812b67199fb07ba2d0b86efe33995d51f4");
const github = query(github_query, "github");
const config = {
  // Base URL
  baseUrl: "https://openwriter.ai",
  // GitHub
  github: {
    repoUrl: "https://github.com/rumeshprasanga66-boop/opencode",
    starsFormatted: {
      compact: "OSS",
      full: "open source"
    }
  },
  // Social links
  social: {
    twitter: "https://x.com/openwriter"
  },
  // Static stats (used on landing page)
  stats: {
    contributors: "75+",
    commits: "open source",
    monthlyUsers: "Local"
  }
};
export {
  config as c,
  github as g
};
