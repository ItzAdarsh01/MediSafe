import { useWatch, type Control } from 'react-hook-form';
import { REACTION_MIN_LENGTH, type ReportFormInput, type ReportFormValues } from '../../lib/schema';

interface CharCountProps {
  control: Control<ReportFormInput, unknown, ReportFormValues>;
}

/** Isolated so that typing only re-renders this counter, not the whole form. */
export function CharCount({ control }: CharCountProps) {
  const value = useWatch({ control, name: 'reaction_description' }) ?? '';
  const length = value.trim().length;
  const remaining = REACTION_MIN_LENGTH - length;

  return (
    <span>
      {remaining > 0
        ? `At least ${REACTION_MIN_LENGTH} characters (${remaining} more needed).`
        : `${length} characters.`}
    </span>
  );
}
