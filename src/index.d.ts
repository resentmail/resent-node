export class ResentError extends Error {
  status?: number;
  code?: string;
  body?: unknown;
  constructor(message: string, meta?: { status?: number; code?: string; body?: unknown });
}

export interface ResentOptions {
  apiKey?: string;
  baseUrl?: string;
}

export interface SendEmailOptions {
  from: string;
  to: string | string[];
  subject: string;
  html?: string;
  text?: string;
  bodyHtml?: string;
  bodyText?: string;
  body_html?: string;
  body_text?: string;
  cc?: string | string[];
  bcc?: string | string[];
  replyTo?: string;
  reply_to?: string;
  /** Requires optional peer deps: react + @react-email/render */
  react?: unknown;
}

export declare class Resent {
  apiKey: string;
  baseUrl: string;
  emails: {
    send(payload: SendEmailOptions): Promise<{
      id?: string | null;
      submission_id?: string | null;
      status?: string;
      [key: string]: unknown;
    }>;
  };
  constructor(apiKeyOrOptions?: string | ResentOptions, maybeOptions?: ResentOptions);
  send(payload: SendEmailOptions): Promise<{
    id?: string | null;
    submission_id?: string | null;
    status?: string;
    [key: string]: unknown;
  }>;
}

export default Resent;
