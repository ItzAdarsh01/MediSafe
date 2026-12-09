import { useEffect, useRef, type ReactNode } from 'react';

interface CenteredMessageProps {
  title: string;
  icon: ReactNode;
  children: ReactNode;
}

/** Shared layout for short status pages. Moves focus to the heading for screen readers. */
export function CenteredMessage({ title, icon, children }: CenteredMessageProps) {
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    headingRef.current?.focus();
  }, []);

  return (
    <div className="relative overflow-hidden">
      <div className="absolute -top-40 left-1/2 h-96 w-[40rem] -translate-x-1/2 rounded-full bg-teal-500/15 blur-3xl" aria-hidden="true" />
      <div className="relative mx-auto max-w-xl px-4 py-20 text-center sm:px-6 sm:py-28">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-teal-400 to-cyan-500 text-slate-950 shadow-lg shadow-teal-500/30">
          {icon}
        </div>
        <h1
          ref={headingRef}
          tabIndex={-1}
          className="mt-8 text-3xl font-bold tracking-tight text-white focus:outline-none sm:text-4xl"
        >
          {title}
        </h1>
        <div className="mt-5 space-y-5 text-slate-400">{children}</div>
      </div>
    </div>
  );
}

export const linkButtonClass =
  'inline-flex items-center justify-center rounded-full bg-gradient-to-r from-teal-400 to-cyan-400 px-6 py-3 font-semibold text-slate-950 shadow-lg shadow-teal-500/25 transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-300';
