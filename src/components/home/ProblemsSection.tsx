import { IconCheck, IconFile, IconHelp, IconMessage, IconUsers } from '../icons';
import { SectionHeading } from './SectionHeading';

const PROBLEMS = [
  {
    icon: IconHelp,
    problem: '“I’m not sure it was the medicine.”',
    detail: 'Many people stay silent because they can’t prove the drug caused the symptom.',
    fix: 'You don’t need proof. A suspicion is enough. Our safety experts do the assessment.',
  },
  {
    icon: IconMessage,
    problem: '“I don’t know who to tell.”',
    detail: 'Reporting channels are buried in leaflets, phone menus and long websites.',
    fix: 'One clear form, open 24/7, that works on any phone, tablet or computer.',
  },
  {
    icon: IconFile,
    problem: '“The forms are long and confusing.”',
    detail: 'Medical jargon and endless fields make people give up halfway.',
    fix: 'Six plain-language questions. Most people finish in about two minutes.',
  },
  {
    icon: IconUsers,
    problem: '“Nobody ever gets back to me.”',
    detail: 'Without any acknowledgement, people feel their report disappeared.',
    fix: 'You get a case reference instantly, and a specialist follows up if needed.',
  },
] as const;

export function ProblemsSection() {
  return (
    <section aria-labelledby="why" className="mx-auto max-w-6xl px-4 py-24 sm:px-6">
      <SectionHeading
        id="why"
        eyebrow="Why report"
        title="Reporting a side effect shouldn’t be this hard"
        intro="These are the most common reasons people never report a reaction, and what we’ve done about each one."
      />

      <ul className="mt-14 grid gap-6 md:grid-cols-2">
        {PROBLEMS.map(({ icon: Icon, problem, detail, fix }) => (
          <li
            key={problem}
            className="group relative rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.06] to-white/[0.02] p-6 transition hover:border-teal-400/40"
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-rose-500/10 text-rose-300">
              <Icon className="h-5 w-5" />
            </span>
            <h3 className="mt-5 text-lg font-semibold text-white">{problem}</h3>
            <p className="mt-2 text-slate-400">{detail}</p>
            <p className="mt-5 flex gap-2.5 border-t border-white/10 pt-5 text-slate-200">
              <IconCheck className="mt-0.5 h-5 w-5 shrink-0 text-teal-400" />
              <span>{fix}</span>
            </p>
          </li>
        ))}
      </ul>

      <figure className="relative mt-14 overflow-hidden rounded-3xl border border-teal-400/20 bg-gradient-to-br from-teal-500/15 via-slate-900 to-sky-500/10 p-8 sm:p-12">
        <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-teal-400/10 blur-3xl" aria-hidden="true" />
        <div className="relative grid items-center gap-8 md:grid-cols-[auto_1fr]">
          <p className="text-gradient text-6xl font-extrabold sm:text-7xl">90%+</p>
          <div>
            <blockquote className="text-xl font-medium text-white sm:text-2xl">
              of adverse drug reactions are estimated to go unreported.
            </blockquote>
            <figcaption className="mt-3 text-sm text-slate-400">
              Hazell &amp; Shakir, “Under-reporting of adverse drug reactions: a systematic review”, <i>Drug Safety</i>,
              2006. Every report closes that gap a little.
            </figcaption>
          </div>
        </div>
      </figure>
    </section>
  );
}
