import { zodResolver } from '@hookform/resolvers/zod';
import { useEffect, useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router';
import { buildPayload, submitReport, SubmitReportError } from '../../lib/api';
import { generateId } from '../../lib/id';
import {
  PATIENT_SEX_OPTIONS,
  reportFormSchema,
  type ReportFormInput,
  type ReportFormValues,
} from '../../lib/schema';
import { Spinner } from '../Spinner';
import { CharCount } from './CharCount';
import { ErrorBanner } from './ErrorBanner';
import { fieldA11y } from './fieldA11y';
import { FormField } from './FormField';
import { controlClass } from './styles';

type FieldName = keyof ReportFormInput;

function isFieldName(name: string): name is FieldName {
  return name in reportFormSchema.shape;
}

export function ReportForm() {
  const navigate = useNavigate();
  const [submitError, setSubmitError] = useState<string | null>(null);
  // Reused across retries of unchanged data so n8n can de-duplicate on submission_id.
  const submissionIdRef = useRef<string | null>(null);
  const inFlightRef = useRef(false);

  const {
    register,
    handleSubmit,
    control,
    watch,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<ReportFormInput, unknown, ReportFormValues>({
    resolver: zodResolver(reportFormSchema),
    mode: 'onTouched',
    defaultValues: {
      reporter_name: '',
      reporter_email: '',
      drug_name: '',
      reaction_description: '',
    },
  });

  // Any edit makes it a new submission.
  useEffect(() => {
    const subscription = watch(() => {
      submissionIdRef.current = null;
    });
    return () => subscription.unsubscribe();
  }, [watch]);

  const onSubmit = async (values: ReportFormValues) => {
    if (inFlightRef.current) return;
    inFlightRef.current = true;
    setSubmitError(null);
    submissionIdRef.current ??= generateId();

    try {
      const caseRef = await submitReport(buildPayload(values, submissionIdRef.current));
      submissionIdRef.current = null;
      navigate(`/thank-you?ref=${encodeURIComponent(caseRef)}`);
    } catch (err) {
      if (err instanceof SubmitReportError) {
        for (const [name, messages] of Object.entries(err.fieldErrors ?? {})) {
          if (isFieldName(name) && messages[0]) setError(name, { message: messages[0] });
        }
        setSubmitError(err.message);
      } else {
        setSubmitError('Something unexpected went wrong. Please try again.');
      }
    } finally {
      inFlightRef.current = false;
    }
  };

  const submit = handleSubmit(onSubmit);

  return (
    <form onSubmit={submit} noValidate className="space-y-6" aria-describedby="form-required-note">
      <p id="form-required-note" className="text-sm text-slate-400">
        Fields marked <span className="text-rose-400">*</span> are required.
      </p>

      <fieldset className="space-y-5 border-t border-white/10 pt-6 first-of-type:border-0 first-of-type:pt-0">
        <legend className="mb-3 text-xs font-semibold uppercase tracking-widest text-teal-400">About you</legend>
        <div className="grid gap-5 sm:grid-cols-2">
          <FormField id="reporter_name" label="Your name" error={errors.reporter_name?.message}>
            <input
              type="text"
              autoComplete="name"
              className={controlClass(!!errors.reporter_name)}
              {...fieldA11y('reporter_name', !!errors.reporter_name)}
              {...register('reporter_name')}
            />
          </FormField>
          <FormField id="reporter_email" label="Email address" error={errors.reporter_email?.message}>
            <input
              type="email"
              autoComplete="email"
              inputMode="email"
              className={controlClass(!!errors.reporter_email)}
              {...fieldA11y('reporter_email', !!errors.reporter_email)}
              {...register('reporter_email')}
            />
          </FormField>
        </div>
      </fieldset>

      <fieldset className="space-y-5 border-t border-white/10 pt-6 first-of-type:border-0 first-of-type:pt-0">
        <legend className="mb-3 text-xs font-semibold uppercase tracking-widest text-teal-400">About the patient</legend>
        <div className="grid gap-5 sm:grid-cols-2">
          <FormField id="patient_age" label="Age (years)" error={errors.patient_age?.message}>
            <input
              type="number"
              inputMode="numeric"
              min={0}
              max={120}
              step={1}
              className={controlClass(!!errors.patient_age)}
              {...fieldA11y('patient_age', !!errors.patient_age)}
              {...register('patient_age', { valueAsNumber: true })}
            />
          </FormField>
          <FormField id="patient_sex" label="Sex" error={errors.patient_sex?.message}>
            <select
              defaultValue=""
              className={controlClass(!!errors.patient_sex)}
              {...fieldA11y('patient_sex', !!errors.patient_sex)}
              {...register('patient_sex')}
            >
              <option value="" disabled>
                Select…
              </option>
              {PATIENT_SEX_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </FormField>
        </div>
      </fieldset>

      <fieldset className="space-y-5 border-t border-white/10 pt-6 first-of-type:border-0 first-of-type:pt-0">
        <legend className="mb-3 text-xs font-semibold uppercase tracking-widest text-teal-400">About the side effect</legend>
        <FormField id="drug_name" label="Medicine name, dose and frequency" error={errors.drug_name?.message}>
          <input
            type="text"
            placeholder="e.g. Paracetamol 650 mg twice daily"
            className={controlClass(!!errors.drug_name)}
            {...fieldA11y('drug_name', !!errors.drug_name)}
            {...register('drug_name')}
          />
        </FormField>
        <FormField
          id="reaction_description"
          label="What happened?"
          error={errors.reaction_description?.message}
          hint={<CharCount control={control} />}
        >
          <textarea
            rows={6}
            placeholder="Describe what happened, when it started, and how the patient is now"
            className={`${controlClass(!!errors.reaction_description)} resize-y`}
            {...fieldA11y('reaction_description', !!errors.reaction_description, true)}
            {...register('reaction_description')}
          />
        </FormField>
      </fieldset>

      <div>
        <div className="flex items-start gap-3">
          <input
            type="checkbox"
            className="mt-0.5 h-5 w-5 shrink-0 rounded border-slate-600 accent-teal-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-400"
            {...fieldA11y('consent', !!errors.consent)}
            {...register('consent')}
          />
          <label htmlFor="consent" className="text-sm text-slate-300">
            I confirm this information is accurate and agree to be contacted.
            <span className="ml-0.5 text-rose-400" aria-hidden="true">*</span>
          </label>
        </div>
        {errors.consent && (
          <p id="consent-error" className="mt-1.5 text-sm font-medium text-rose-400">
            {errors.consent.message}
          </p>
        )}
      </div>

      {submitError && (
        <ErrorBanner
          message={submitError}
          onRetry={() => void submit()}
          retryDisabled={isSubmitting}
        />
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        aria-busy={isSubmitting}
        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-teal-400 to-cyan-400 px-8 py-3.5 text-base font-semibold text-slate-950 shadow-lg shadow-teal-500/25 transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-300 disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
      >
        {isSubmitting && <Spinner />}
        {isSubmitting ? 'Submitting…' : 'Submit report'}
      </button>
    </form>
  );
}
