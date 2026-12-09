const base =
  'block w-full rounded-xl border bg-slate-950/60 px-4 py-3 text-base text-slate-100 placeholder:text-slate-500 transition-colors focus:outline-none focus:ring-4 disabled:opacity-60 [&>option]:bg-slate-900';

export function controlClass(hasError: boolean): string {
  return hasError
    ? `${base} border-rose-500/70 focus:border-rose-400 focus:ring-rose-500/20`
    : `${base} border-slate-700 hover:border-slate-600 focus:border-teal-400 focus:ring-teal-400/20`;
}
