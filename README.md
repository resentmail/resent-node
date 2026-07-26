<p align="center">
  <img
    alt="Send emails with Node.js — Resent"
    src="https://raw.githubusercontent.com/resentmail/resent-node/main/assets/banner.jpg?v=0.1.8"
    width="100%"
  />
</p>

<p align="center">
  <a href="https://developers.resent.one">Documentation</a>
  ·
  <a href="https://resent.one">Website</a>
  ·
  <a href="https://github.com/resentmail/resent-node">GitHub</a>
</p>

# Resent Node.js SDK

The official Node.js library for [Resent](https://resent.one).

<p align="center"><strong>Quickstart Docs</strong></p>
<p align="center">Framework guides</p>
<p align="center">
  <a href="https://developers.resent.one/guides/frameworks/nodejs">Node.js</a>
  ·
  <a href="https://developers.resent.one/guides/frameworks/nextjs">Next.js</a>
  ·
  <a href="https://developers.resent.one/guides/frameworks/remix">Remix</a>
  ·
  <a href="https://developers.resent.one/guides/frameworks/nuxt">Nuxt</a>
  ·
  <a href="https://developers.resent.one/guides/frameworks/astro">Astro</a>
  ·
  <a href="https://developers.resent.one/guides/frameworks/sveltekit">SvelteKit</a>
  ·
  <a href="https://developers.resent.one/guides/frameworks/react">React</a>
  ·
  <a href="https://developers.resent.one/guides/frameworks/vue">Vue</a>
  ·
  <a href="https://developers.resent.one/guides/frameworks/express">Express</a>
  ·
  <a href="https://developers.resent.one/guides/frameworks/fastify">Fastify</a>
  ·
  <a href="https://developers.resent.one/guides/frameworks/hono">Hono</a>
  ·
  <a href="https://developers.resent.one/guides/frameworks/koa">Koa</a>
  ·
  <a href="https://developers.resent.one/guides/frameworks/nestjs">NestJS</a>
  ·
  <a href="https://developers.resent.one/guides/frameworks/redwoodjs">RedwoodJS</a>
  ·
  <a href="https://developers.resent.one/guides/frameworks/bun">Bun</a>
  ·
  <a href="https://developers.resent.one/guides/frameworks/cloudflare-workers">Cloudflare Workers</a>
  ·
  <a href="https://developers.resent.one/guides/frameworks/vercel-functions">Vercel</a>
  ·
  <a href="https://developers.resent.one/guides/frameworks/aws-lambda">AWS Lambda</a>
  ·
  <a href="https://developers.resent.one/guides/frameworks/deno">Deno</a>
  ·
  <a href="https://developers.resent.one/guides/frameworks/electron">Electron</a>
</p>

<p align="center">
  <a href="https://developers.resent.one/guides/frameworks"><strong>All framework guides →</strong></a>
</p>

## Install

```bash
npm install resent.one
# or
yarn add resent.one
# or
pnpm add resent.one
# or
bun add resent.one
```

## Setup

1. Verify a sending domain in the [Resent dashboard](https://resent.one/app/settings/domains/)
2. Create an API key under [Settings → API keys](https://resent.one/app/settings/api-keys/)
3. Store it as `RESENT_API_KEY`

```js
import { Resent } from "resent.one";

const resent = new Resent(process.env.RESENT_API_KEY);
```

## Usage

```js
import { Resent } from "resent.one";

const resent = new Resent(process.env.RESENT_API_KEY);

await resent.emails.send({
  from: "Acme <noreply@yourdomain.com>",
  to: "you@example.com",
  subject: "Hello World",
  html: "<p>Congrats on sending your <strong>first email</strong> with Resent!</p>",
});
```

## Send email using HTML

```js
import { Resent } from "resent.one";

const resent = new Resent(process.env.RESENT_API_KEY);

const result = await resent.emails.send({
  from: "Acme <noreply@yourdomain.com>",
  to: ["you@example.com"],
  subject: "Hello World",
  html: "<strong>It works!</strong>",
});

console.log(result.submission_id);
```

## Send email using React

Requires optional peer packages:

```bash
npm i react @react-email/render
```

```jsx
import * as React from "react";
import { Resent } from "resent.one";

function EmailTemplate({ firstName }) {
  return (
    <div>
      <h1>Welcome, {firstName}!</h1>
    </div>
  );
}

const resent = new Resent(process.env.RESENT_API_KEY);

await resent.emails.send({
  from: "Acme <noreply@yourdomain.com>",
  to: ["you@example.com"],
  subject: "Hello World",
  react: <EmailTemplate firstName="John" />,
});
```

## Docs

- [Getting started](https://developers.resent.one)
- [Framework guides](https://developers.resent.one/guides/frameworks)
- [Send transactional email](https://developers.resent.one/guides/send-transactional-email)
- [Domain authentication](https://developers.resent.one/guides/add-a-domain)
- [API overview](https://developers.resent.one)

## License

MIT © [Resent](https://resent.one)
