import { z } from 'zod';

/**
 * Single source of truth for the adverse-event report.
 * Imported by the React form (src/) and the Vercel function (api/).
 */

export const PATIENT_SEX_OPTIONS = ['Male', 'Female', 'Other'] as const;

export const REACTION_MIN_LENGTH = 20;

const requiredText = (label: string, max: number) =>
  z
    .string({ error: `${label} is required` })
    .trim()
    .min(1, { error: `${label} is required` })
    .max(max, { error: `${label} must be at most ${max} characters` });

/** Fields the reporter fills in. Shared by the form and the payload. */
export const reportFieldsSchema = z.object({
  reporter_name: requiredText('Your name', 100),
  reporter_email: z
    .string({ error: 'Email is required' })
    .trim()
    .min(1, { error: 'Email is required' })
    .pipe(z.email({ error: 'Enter a valid email address' }).max(254)),
  patient_age: z
    .number({ error: 'Age is required' })
    .int({ error: 'Age must be a whole number' })
    .min(0, { error: 'Age must be between 0 and 120' })
    .max(120, { error: 'Age must be between 0 and 120' }),
  patient_sex: z.enum(PATIENT_SEX_OPTIONS, { error: 'Select the patient’s sex' }),
  drug_name: requiredText('Medicine name', 200),
  reaction_description: z
    .string({ error: 'Description is required' })
    .trim()
    .min(REACTION_MIN_LENGTH, {
      error: `Please describe the reaction in at least ${REACTION_MIN_LENGTH} characters`,
    })
    .max(5000, { error: 'Description must be at most 5000 characters' }),
});

/** Client-side form: the fields plus the consent checkbox. */
export const reportFormSchema = reportFieldsSchema.extend({
  consent: z.literal(true, { error: 'You must confirm before submitting' }),
});

/** JSON body sent from the browser to /api/submit-report and on to n8n. */
export const reportPayloadSchema = reportFieldsSchema.extend({
  submission_id: z.uuid({ error: 'Invalid submission_id' }),
  source: z.literal('web_form'),
  submitted_at: z.iso.datetime({ error: 'Invalid submitted_at timestamp' }),
});

export type ReportFormInput = z.input<typeof reportFormSchema>;
export type ReportFormValues = z.output<typeof reportFormSchema>;
export type ReportPayload = z.output<typeof reportPayloadSchema>;
export type PatientSex = (typeof PATIENT_SEX_OPTIONS)[number];

/** Successful API response. */
export interface SubmitReportSuccess {
  case_ref: string;
}

/** Error API response. `field_errors` is present on 400 validation failures. */
export interface SubmitReportError {
  error: string;
  field_errors?: Record<string, string[]>;
}

export type SubmitReportResponse = SubmitReportSuccess | SubmitReportError;
