import { Link } from 'react-router';
import { IconArrowRight, IconClock, IconHash, IconShield } from '../icons';

const HIGHLIGHTS = [
  { icon: IconClock, title: '~2 minutes', text: 'Six simple questions' },
  { icon: IconHash, title: 'Instant reference', text: 'Track your case easily' },
  { icon: IconShield, title: 'Reviewed by experts', text: 'Our drug-safety team' },
] as const;

export function Hero() {
  return (
    <section className="relative overflow-hidden" aria-labelledby="hero-heading">
      <div className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]" aria-hidden="true" />
      <div className="absolute -top-40 left-1/2 h-[32rem] w-[52rem] -translate-x-1/2 rounded-full bg-teal-500/20 blur-3xl" aria-hidden="true" />
      <div className="absolute -right-40 top-40 h-72 w-72 rounded-full bg-sky-500/15 blur-3xl" aria-hidden="true" />

      <div className="relative mx-auto max-w-6xl px-4 pb-20 pt-20 text-center sm:px-6 sm:pt-28">
        <p className="inline-flex items-center gap-2 rounded-full border border-teal-400/30 bg-teal-400/10 px-4 py-1.5 text-sm font-medium text-teal-200">
          <span className="h-2 w-2 animate-pulse rounded-full bg-teal-400" aria-hidden="true" />
          Patient safety · Pharmacovigilance
        </p>
        <h1 id="hero-heading" className="mx-auto mt-6 max-w-4xl text-4xl font-extrabold tracking-tight text-white sm:text-6xl">
          Had a reaction to a medicine? <span className="text-gradient">Tell us.</span>
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-400 sm:text-xl">
          Unexpected side effects are often noticed first by patients, families and carers. Your report helps us
          spot problems early and keep our medicines safe for everyone.
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            to={{ pathname: '/', hash: '#report' }}
            className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-teal-400 to-cyan-400 px-7 py-3.5 font-semibold text-slate-950 shadow-xl shadow-teal-500/25 transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-300"
          >
            Report a side effect
            <IconArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
          </Link>
          <Link
            to={{ pathname: '/', hash: '#how' }}
            className="inline-flex items-center rounded-full border border-white/15 px-7 py-3.5 font-semibold text-slate-200 transition hover:border-white/30 hover:bg-white/5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-300"
          >
            How it works
          </Link>
        </div>

        <ul className="mx-auto mt-16 grid max-w-3xl gap-4 sm:grid-cols-3">
          {HIGHLIGHTS.map(({ icon: Icon, title, text }) => (
            <li key={title} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-4 text-left backdrop-blur">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-400/10 text-teal-300">
                <Icon className="h-5 w-5" />
              </span>
              <span>
                <span className="block font-semibold text-white">{title}</span>
                <span className="block text-sm text-slate-400">{text}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
