/**
 * @typedef {Object} ResentOptions
 * @property {string} [apiKey]
 * @property {string} [baseUrl]
 */

/**
 * @typedef {Object} SendEmailOptions
 * @property {string} from
 * @property {string|string[]} to
 * @property {string} subject
 * @property {string} [html]
 * @property {string} [text]
 * @property {string} [bodyHtml]
 * @property {string} [bodyText]
 * @property {string|string[]} [cc]
 * @property {string|string[]} [bcc]
 * @property {string} [replyTo]
 * @property {import('react').ReactElement} [react]
 */

class ResentError extends Error {
  /**
   * @param {string} message
   * @param {{ status?: number, code?: string, body?: unknown }} [meta]
   */
  constructor(message, meta = {}) {
    super(message);
    this.name = "ResentError";
    this.status = meta.status;
    this.code = meta.code;
    this.body = meta.body;
  }
}

function asList(value) {
  if (value == null || value === "") return undefined;
  if (Array.isArray(value)) return value.map(String).map((s) => s.trim()).filter(Boolean);
  return String(value)
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
}

async function renderReactElement(element) {
  try {
    const mod = await import("@react-email/render");
    const render = mod.render || mod.default?.render || mod.default;
    if (typeof render !== "function") {
      throw new Error("render export missing");
    }
    return await render(element);
  } catch (err) {
    throw new ResentError(
      "React email support requires `@react-email/render`. Install it with: npm i @react-email/render react",
      { body: { cause: String(err?.message || err) } }
    );
  }
}

/**
 * Official Resent Node.js SDK.
 *
 * ```js
 * import { Resent } from "resent.one";
 *
 * const resent = new Resent(process.env.RESENT_API_KEY);
 * await resent.emails.send({
 *   from: "Acme <noreply@yourdomain.com>",
 *   to: "you@example.com",
 *   subject: "Hello",
 *   html: "<p>Sent with Resent</p>",
 * });
 * ```
 */
class Resent {
  /**
   * @param {string|ResentOptions} [apiKeyOrOptions]
   * @param {ResentOptions} [maybeOptions]
   */
  constructor(apiKeyOrOptions, maybeOptions = {}) {
    /** @type {ResentOptions} */
    let options = {};
    if (typeof apiKeyOrOptions === "string") {
      options = { ...maybeOptions, apiKey: apiKeyOrOptions };
    } else if (apiKeyOrOptions && typeof apiKeyOrOptions === "object") {
      options = { ...apiKeyOrOptions };
    }

    this.apiKey = String(options.apiKey || process.env.RESENT_API_KEY || "").trim();
    this.baseUrl = String(options.baseUrl || "https://resent.one/api/v1").replace(/\/$/, "");

    if (!this.apiKey) {
      throw new ResentError(
        "Missing API key. Pass it to new Resent(key) or set RESENT_API_KEY."
      );
    }

    this.emails = {
      /**
       * Send a transactional email.
       * @param {SendEmailOptions} payload
       */
      send: (payload) => this.send(payload),
    };
  }

  /**
   * @param {SendEmailOptions} payload
   */
  async send(payload = {}) {
    const from = String(payload.from || "").trim();
    const subject = String(payload.subject || "").trim();
    const to = asList(payload.to) || [];
    let html = payload.html ?? payload.bodyHtml ?? payload.body_html;
    const text = payload.text ?? payload.bodyText ?? payload.body_text;
    const cc = asList(payload.cc);
    const bcc = asList(payload.bcc);
    const replyTo = payload.replyTo ?? payload.reply_to;

    if (payload.react && !html) {
      html = await renderReactElement(payload.react);
    }

    if (!from) throw new ResentError("from is required");
    if (!to.length) throw new ResentError("to is required");
    if (!subject) throw new ResentError("subject is required");
    if (!html && !text) throw new ResentError("html, text, or react body is required");

    /** @type {Record<string, unknown>} */
    const body = {
      from,
      to,
      subject,
    };
    if (html) body.html = html;
    if (text) body.text = text;
    if (cc?.length) body.cc = cc;
    if (bcc?.length) body.bcc = bcc;
    if (replyTo) body.reply_to = replyTo;

    const res = await fetch(`${this.baseUrl}/email/send`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${this.apiKey}`,
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(body),
    });

    const raw = await res.text();
    let data = null;
    try {
      data = raw ? JSON.parse(raw) : null;
    } catch {
      data = { error: raw };
    }

    if (!res.ok) {
      throw new ResentError(data?.error || `Resent API error (${res.status})`, {
        status: res.status,
        code: data?.code,
        body: data,
      });
    }

    return data;
  }
}



module.exports = { Resent, ResentError };
module.exports.Resent = Resent;
module.exports.ResentError = ResentError;
module.exports.default = Resent;
