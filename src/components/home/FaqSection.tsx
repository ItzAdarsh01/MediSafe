import { IconChevronDown } from '../icons';
import { SectionHeading } from './SectionHeading';

const FAQS = [
  {
    q: 'Who can report a side effect?',
    a: 'Anyone: patients, parents, carers, family members or healthcare professionals. You don’t need a prescription or a doctor’s confirmation.',
  },
  {
    q: 'Do I need to be sure the medicine caused it?',
    a: 'No. If you suspect a link, please report it. Assessing whether the medicine is responsible is our safety team’s job.',
  },
  {
    q: 'What happens after I submit?',
    a: 'You get a case reference immediately. A drug-safety specialist reviews the report, and we may email you for more information.',
  },
  {
    q: 'How is my information used?',
    a: 'Only to assess the report, follow up with you and meet our legal safety-reporting duties. This is a demo site, so please don’t enter real patient details.',
  },
  {
    q: 'Should I stop taking the medicine?',
    a: 'Don’t stop or change a prescribed medicine without talking to your doctor or pharmacist first, unless it’s an emergency.',
  },
] as const;

export function FaqSection() {
  return (
    <section aria-labelledby="faq" className="border-t border-white/10 bg-slate-900/40">
      <div className="mx-auto max-w-3xl px-4 py-24 sm:px-6">
        <SectionHeading id="faq" eyebrow="FAQ" title="Questions people often ask" />
        <div className="mt-12 space-y-3">
          {FAQS.map(({ q, a }) => (
            <details
              key={q}
              className="group rounded-2xl border border-white/10 bg-slate-950/60 open:border-teal-400/30"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-2xl p-5 font-medium text-white focus-visible:outline-2 focus-visible:outline-teal-400 [&::-webkit-details-marker]:hidden">
                {q}
                <IconChevronDown className="h-5 w-5 shrink-0 text-teal-400 transition-transform group-open:rotate-180" />
              </summary>
              <p className="px-5 pb-5 text-slate-400">{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
