import type { ReactNode } from 'react';
import { Label } from './label';

type Props = { id: string; label: string; hint?: string; error?: string; children: ReactNode };

/** Label above the control; a hint (`${id}-hint`) and the error below it (design system §5 Input). */
export function FormField({ id, label, hint, error, children }: Props) {
  return (
    <div className="flex flex-col gap-1">
      <Label htmlFor={id}>{label}</Label>
      {children}
      {hint ? (
        <p id={`${id}-hint`} className="text-caption text-muted-foreground">
          {hint}
        </p>
      ) : null}
      {error ? (
        <p id={`${id}-error`} role="alert" className="text-caption text-destructive">
          {error}
        </p>
      ) : null}
    </div>
  );
}
