import type { ReportFormValues, ReportPayload, SubmitReportResponse } from './schema';

const GENERIC_ERROR = 'Something went wrong while sending your report. Please try again.';

export class SubmitReportError extends Error {
  readonly fieldErrors?: Record<string, string[]>;

  constructor(message: string, fieldErrors?: Record<string, string[]>) {
    super(message);
    this.name = 'SubmitReportError';
    this.fieldErrors = fieldErrors;
  }
}

export function buildPayload(values: ReportFormValues, submissionId: string): ReportPayload {
  return {
    submission_id: submissionId,
    source: 'web_form',
    submitted_at: new Date().toISOString(),
    reporter_name: values.reporter_name,
    reporter_email: values.reporter_email,
    patient_age: values.patient_age,
    patient_sex: values.patient_sex,
    drug_name: values.drug_name,
    reaction_description: values.reaction_description,
  };
}

/** POSTs the report to our own API proxy (never to n8n directly). Returns the case reference. */
export async function submitReport(payload: ReportPayload): Promise<string> {
  let response: Response;
  try {
    response = await fetch('/api/submit-report', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
  } catch {
    throw new SubmitReportError('Could not reach the server. Check your connection and try again.');
  }

  const data = (await response.json().catch(() => null)) as SubmitReportResponse | null;

  if (response.ok && data && 'case_ref' in data && data.case_ref) {
    return data.case_ref;
  }
  if (data && 'error' in data) {
    throw new SubmitReportError(data.error || GENERIC_ERROR, data.field_errors);
  }
  throw new SubmitReportError(GENERIC_ERROR);
}
