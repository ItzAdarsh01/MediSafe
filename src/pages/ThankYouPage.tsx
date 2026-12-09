import { Link, useSearchParams } from 'react-router';
import { useDocumentTitle } from '../lib/useDocumentTitle';
import { CenteredMessage, linkButtonClass } from './CenteredMessage';

const checkIcon = (
  <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
    <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export function ThankYouPage() {
  useDocumentTitle('Form submitted successfully');
  const [searchParams] = useSearchParams();
  const caseRef = searchParams.get('ref')?.trim().slice(0, 64);

  return (
    <CenteredMessage title="Form submitted successfully" icon={checkIcon}>
      <p
        role="status"
        className="mx-auto inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-4 py-1.5 text-sm font-medium text-emerald-200"
      >
        <span className="h-2 w-2 rounded-full bg-emerald-400" aria-hidden="true" />
        Thank you, your report has been sent to our safety team.
      </p>
      {caseRef ? (
        <>
          <p>Please keep this case reference for any follow-up:</p>
          <p className="mx-auto inline-block rounded-lg border border-teal-400/30 bg-teal-400/10 px-6 py-4 font-mono text-2xl font-semibold tracking-wider text-teal-200">
            {caseRef}
          </p>
          <p>Our patient safety team may contact you by email if we need more information.</p>
        </>
      ) : null}
      <p className="pt-4">
        <Link to={{ pathname: '/', hash: '#report' }} className={linkButtonClass}>
          Submit another report
        </Link>
      </p>
    </CenteredMessage>
  );
}
