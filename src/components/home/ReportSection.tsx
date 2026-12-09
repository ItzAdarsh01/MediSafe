import { ReportForm } from '../form/ReportForm';
import { IconAlert, IconCheck } from '../icons';
import { SectionHeading } from './SectionHeading';

const CHECKLIST = [
  'Name, strength and dose of the medicine',
  'When the reaction started',
  'Patient’s age and sex',
  'How the patient is doing now',
];

export function ReportSection() {
  return (
    <section aria-labelledby="report" className="relative mx-auto max-w-6xl px-4 py-24 sm:px-6">
      <SectionHeading
        id="report"
        eyebrow="Report a side effect"
        title="Tell us what happened"
        intro="You can report for yourself or on behalf of someone you care for."
      />

      <div className="mt-14 grid gap-8 lg:grid-cols-[1fr_2fr]">
        <aside className="space-y-6 lg:sticky lg:top-28 lg:self-start">
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
            <h3 className="font-semibold text-white">Before you start</h3>
            <p className="mt-1 text-sm text-slate-400">It helps to have these to hand:</p>
            <ul className="mt-4 space-y-3 text-sm text-slate-300">
              {CHECKLIST.map((item) => (
                <li key={item} className="flex gap-2.5">
                  <IconCheck className="mt-0.5 h-4 w-4 shrink-0 text-teal-400" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border border-rose-500/30 bg-rose-500/10 p-6">
            <h3 className="flex items-center gap-2 font-semibold text-rose-200">
              <IconAlert className="h-5 w-5" /> Is it an emergency?
            </h3>
            <p className="mt-2 text-sm text-rose-100/80">
              If there is difficulty breathing, swelling of the face or throat, or fainting, call your local
              emergency number first. Report afterwards.
            </p>
          </div>
        </aside>

        <div className="relative">
          <div className="absolute -inset-px rounded-3xl bg-gradient-to-br from-teal-400/40 via-transparent to-sky-500/30" aria-hidden="true" />
          <div className="relative rounded-3xl bg-slate-900 p-6 shadow-2xl shadow-black/40 sm:p-10">
            <ReportForm />
          </div>
        </div>
      </div>
    </section>
  );
}
