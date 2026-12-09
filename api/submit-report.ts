import type { VercelRequest, VercelResponse } from '@vercel/node';
import { randomInt } from 'node:crypto';
import { z } from 'zod';
// NodeNext ESM resolution: the .js extension resolves to schema.ts at build time.
import {
  reportPayloadSchema,
  type ReportPayload,
  type SubmitReportResponse,
} from '../src/lib/schema.js';

const N8N_TIMEOUT_MS = 15_000;
const FRIENDLY_UPSTREAM_ERROR =
  'We could not submit your report right now. Please try again in a moment.';

/** What we accept back from n8n. Anything else falls back to submission_id. */
const n8nResponseSchema = z.object({ case_ref: z.string().trim().min(1).max(64) });

function send(res: VercelResponse, status: number, body: SubmitReportResponse): void {
  res.setHeader('Cache-Control', 'no-store');
  res.status(status).json(body);
}

/** Vercel parses JSON bodies automatically; tolerate a raw string just in case. */
function readBody(req: VercelRequest): unknown {
  const body: unknown = req.body;
  if (typeof body !== 'string') return body;
  try {
    return JSON.parse(body) as unknown;
  } catch {
    return undefined;
  }
}

function mockCaseRef(): string {
  return `AE-DEMO-${String(randomInt(0, 10_000)).padStart(4, '0')}`;
}

async function forwardToN8n(
  url: string,
  secret: string | undefined,
  payload: ReportPayload,
): Promise<string> {
  const headers: Record<string, string> = { 'Content-Type': 'application/json' };
  if (secret) headers['X-Webhook-Secret'] = secret;

  const response = await fetch(url, {
    method: 'POST',
    headers,
    body: JSON.stringify(payload),
    signal: AbortSignal.timeout(N8N_TIMEOUT_MS),
  });

  if (!response.ok) {
    throw new Error(`n8n responded with HTTP ${response.status}`);
  }

  const data: unknown = await response.json().catch(() => undefined);
  const parsed = n8nResponseSchema.safeParse(data);
  return parsed.success ? parsed.data.case_ref : payload.submission_id;
}

export default async function handler(req: VercelRequest, res: VercelResponse): Promise<void> {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    send(res, 405, { error: 'Method not allowed' });
    return;
  }

  const result = reportPayloadSchema.safeParse(readBody(req));
  if (!result.success) {
    const { fieldErrors, formErrors } = z.flattenError(result.error);
    send(res, 400, {
      error: formErrors[0] ?? 'Some fields are invalid. Please check the form.',
      field_errors: fieldErrors,
    });
    return;
  }
  const payload = result.data;

  const webhookUrl = process.env.N8N_WEBHOOK_URL?.trim();
  if (!webhookUrl) {
    const caseRef = mockCaseRef();
    console.info('[submit-report] MOCK MODE (N8N_WEBHOOK_URL not set). Payload:', payload);
    send(res, 200, { case_ref: caseRef });
    return;
  }

  try {
    const caseRef = await forwardToN8n(webhookUrl, process.env.N8N_WEBHOOK_SECRET, payload);
    send(res, 200, { case_ref: caseRef });
  } catch (err) {
    // Log only the reason and the id — never the secret, URL or patient data.
    const reason =
      err instanceof Error && (err.name === 'TimeoutError' || err.name === 'AbortError')
        ? `timed out after ${N8N_TIMEOUT_MS} ms`
        : err instanceof Error
          ? err.message
          : 'unknown error';
    console.error(
      `[submit-report] Forwarding failed for submission ${payload.submission_id}: ${reason}`,
    );
    send(res, 502, { error: FRIENDLY_UPSTREAM_ERROR });
  }
}
