/** ARIA attributes linking a control to its hint and error message. */
export function fieldA11y(id: string, hasError: boolean, hasHint = false) {
  const describedBy = [hasHint ? `${id}-hint` : null, hasError ? `${id}-error` : null]
    .filter(Boolean)
    .join(' ');
  return {
    id,
    'aria-invalid': hasError,
    'aria-describedby': describedBy || undefined,
  } as const;
}
