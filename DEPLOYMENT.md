# OpenWriter Deployment

## Current build

`site/` is a built Cloudflare Worker. It contains the public OpenWriter website.

The build does not include:

- Cloudflare credentials
- Stripe credentials
- Google OAuth credentials
- PlanetScale database credentials
- Production session secrets

Those values must be supplied by the account owner.

## 1. Cloudflare

Add these GitHub repository secrets:

```text
CLOUDFLARE_API_TOKEN
CLOUDFLARE_ACCOUNT_ID
```

Run the `Deploy OpenWriter Website` workflow.

The Worker is named `openwriter-official-website`.

## 2. Website runtime secrets

Set these in Cloudflare for the website Worker:

```text
ZEN_SESSION_SECRET
STRIPE_SECRET_KEY
STRIPE_WEBHOOK_SECRET
ZEN_LITE_PRICE
ZEN_BLACK_PRICE
ZEN_LIMITS
```

`ZEN_SESSION_SECRET` must be a long random value.

`ZEN_LITE_PRICE`, `ZEN_BLACK_PRICE`, and `ZEN_LIMITS` are JSON values copied from the Stripe and subscription configuration.

## 3. Stripe billing

Create the OpenWriter products and recurring prices in Stripe:

```text
Lite       $10 / month
Black 20   $20 / month
Black 100  $100 / month
Black 200  $200 / month
```

Create the webhook:

```text
https://<website-domain>/stripe/webhook
```

Subscribe it to the checkout, invoice, customer, and subscription events already defined in `infra/console.ts`.

Copy the webhook signing secret into `STRIPE_WEBHOOK_SECRET`.

The frontend Stripe build value is:

```text
VITE_STRIPE_PUBLISHABLE_KEY
```

## 4. Google login

Create a Google Cloud OAuth 2.0 Web application client.

Authorized redirect URI:

```text
https://auth.<website-domain>/google/callback
```

Set:

```text
GOOGLE_CLIENT_ID
```

The current website build has no `VITE_AUTH_URL`, so the login flow is not active yet. Rebuild the website with:

```text
VITE_AUTH_URL=https://auth.<website-domain>
VITE_STRIPE_PUBLISHABLE_KEY=<stripe publishable key>
```

## 5. Auth Worker

Login is handled by the separate auth Worker from:

```text
packages/console/function/src/auth.ts
```

It also requires:

```text
Database          PlanetScale connection details
AuthStorage       Cloudflare KV namespace
GOOGLE_CLIENT_ID
GITHUB_CLIENT_ID_CONSOLE
GITHUB_CLIENT_SECRET_CONSOLE
ZEN_SESSION_SECRET
```

The auth Worker must be deployed at:

```text
https://auth.<website-domain>
```

## 6. What is still required

To make login and billing usable, provide the account credentials through the deployment secret store. Do not paste secret values into chat.

Required before billing can be live:

- Stripe secret key
- Stripe publishable key
- Stripe price IDs
- Stripe webhook secret
- PlanetScale database connection

Required before Google login can be live:

- Google OAuth client ID
- Auth Worker deployment
- PlanetScale database connection
- Cloudflare KV namespace
