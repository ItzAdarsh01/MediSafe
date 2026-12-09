import { useEffect, useRef } from 'react';
import { IconAlert } from '../icons';

interface ErrorBannerProps {
  message: string;
  onRetry: () => void;
  retryDisabled?: boolean;
}

export function ErrorBanner({ message, onRetry, retryDisabled = false }: ErrorBannerProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    ref.current?.focus();
  }, [message]);

  return (
    <div
      ref={ref}
      role="alert"
      tabIndex={-1}
      className="flex flex-col gap-4 rounded-xl border border-rose-500/40 bg-rose-500/10 p-4 text-rose-100 focus:outline-2 focus:outline-offset-2 focus:outline-rose-400 sm:flex-row sm:items-center sm:justify-between"
    >
      <div className="flex gap-3">
        <IconAlert className="mt-0.5 h-5 w-5 shrink-0 text-rose-300" />
        <div>
          <p className="font-semibold text-rose-200">Your report was not sent</p>
          <p className="text-sm text-rose-100/80">{message} Your answers have been kept.</p>
        </div>
      </div>
      <button
        type="button"
        onClick={onRetry}
        disabled={retryDisabled}
        className="shrink-0 rounded-lg border border-rose-400/50 px-4 py-2 text-sm font-semibold text-rose-100 hover:bg-rose-500/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-300 disabled:opacity-60"
      >
        Retry
      </button>
    </div>
  );
}
