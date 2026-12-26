# OpenWriter Official Website

This repository contains the deployable OpenWriter website and its full source archive.

## Contents

- `site/` — production build of the OpenWriter website (Cloudflare Workers output).
- `source/openwriter-full-source.zip` — full OpenWriter source tree, excluding dependencies, build outputs, runtime data, and secrets.

## Deploy the website

The build in `site/` is a Cloudflare Workers application.

```bash
npm install -g wrangler
npx wrangler --cwd site deploy
```

Configure the production secrets and bindings in Cloudflare before exposing the site. The build was generated from the OpenWriter console application.

## Local preview

```bash
npx wrangler --cwd site dev
```

## Source

Extract `source/openwriter-full-source.zip`, then follow the repository build instructions. The main website application is in `packages/console/app`; the documentation site is in `packages/web`.

## Notes

- The site build intentionally excludes large desktop installers from `site/`.
- Authentication, Stripe, database, and email integrations require their existing environment configuration.
- Desktop downloads are distributed separately.
