import { IconActivity, IconHash, IconMessage, IconPen } from '../icons';
import { SectionHeading } from './SectionHeading';

const STEPS = [
  { icon: IconPen, title: 'Tell us what happened', text: 'Fill in the short form: the medicine, the reaction and a few details about the patient.' },
  { icon: IconHash, title: 'Get your case reference', text: 'You’ll see a reference number straight away. Keep it for any follow-up.' },
  { icon: IconActivity, title: 'Experts review it', text: 'Our drug-safety team assesses every report and looks for patterns across cases.' },
  { icon: IconMessage, title: 'We follow up if needed', text: 'If we need more detail, we’ll email you. Serious cases are shared with regulators.' },
] as const;

export function HowItWorks() {
  return (
    <section aria-labelledby="how" className="border-y border-white/10 bg-slate-900/40">
      <div className="mx-auto max-w-6xl px-4 py-24 sm:px-6">
        <SectionHeading id="how" eyebrow="How it works" title="From your report to safer medicines" />
        <ol className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map(({ icon: Icon, title, text }, index) => (
            <li key={title} className="relative rounded-2xl border border-white/10 bg-slate-950/60 p-6">
              <span className="absolute right-5 top-4 text-5xl font-extrabold text-white/5" aria-hidden="true">
                {index + 1}
              </span>
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-teal-400 to-cyan-500 text-slate-950">
                <Icon className="h-5 w-5" />
              </span>
              <h3 className="mt-5 font-semibold text-white">
                <span className="sr-only">Step {index + 1}: </span>
                {title}
              </h3>
              <p className="mt-2 text-sm text-slate-400">{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
