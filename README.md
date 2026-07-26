<p align="center">
  <a href="https://resent.one">
    <img alt="Send emails with Node.js — resent.one" src="https://raw.githubusercontent.com/resentmail/resent-node/main/assets/banner.jpg" width="100%" />
  </a>
</p>

# Resent Node.js SDK

The official Node.js library for [Resent](https://resent.one).

## Install

```bash
npm install resent.one
# or
yarn add resent.one
# or
pnpm add resent.one
```

## Setup

1. Verify a sending domain in the [Resent dashboard](https://resent.one/app/settings/domains/)
2. Create an API key under [Settings → API keys](https://resent.one/app/settings/api-keys/)
3. Store it as `RESENT_API_KEY`

```js
import { Resent } from "resent.one";

const resent = new Resent("re_123456789");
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

## Examples

- [Getting started](https://developers.resent.one)
- [Send transactional email](https://developers.resent.one)
- [Domain authentication](https://developers.resent.one)
- [API overview](https://developers.resent.one)

## License

MIT © [Resent](https://resent.one)
