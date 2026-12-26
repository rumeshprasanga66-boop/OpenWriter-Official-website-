# OpenWriter Official Website

This repository contains the deployable OpenWriter website and its full source archive.

## Contents

- `site/` — production build of the OpenWriter website (Cloudflare Workers output).
- `source/openwriter-full-source.zip` — full OpenWriter source tree, excluding dependencies, build outputs, runtime data, and secrets.

## Deploy the website

The build in `site/` is a Cloudflare Workers application.

Add these repository secrets in GitHub:

```text
CLOUDFLARE_API_TOKEN
CLOUDFLARE_ACCOUNT_ID
```

Then run the **Deploy OpenWriter Website** workflow, or push to `main`.

Manual deploy:

```bash
npm install -g wrangler
npx wrangler --cwd site deploy
```

The worker name is `openwriter-official-website`. Configure the production auth, Stripe, database, and email bindings before exposing the site. The build was generated from the OpenWriter console application.

## Local preview

```bash
npx wrangler --cwd site dev
```

## Billing and login

See [DEPLOYMENT.md](DEPLOYMENT.md) for the Stripe, Google OAuth, PlanetScale, and Cloudflare setup.

## Source

Extract `source/openwriter-full-source.zip`, then follow the repository build instructions. The main website application is in `packages/console/app`; the documentation site is in `packages/web`.

## Notes

- The site build intentionally excludes large desktop installers from `site/`.
- Authentication, Stripe, database, and email integrations require their existing environment configuration.
- Desktop downloads are distributed separately.
