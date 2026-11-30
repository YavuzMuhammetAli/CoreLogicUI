import { AbstractControl, FormGroup } from '@angular/forms';

/** A server-side rule violation tied to one field (backend FieldError). */
export interface ServerFieldError {
  field: string;
  code: string;
  message: string;
}

/** Reads `fieldErrors` from an HTTP error or a result body; empty when there are none. */
export function serverFieldErrorsOf(source: unknown): ServerFieldError[] {
  const body = (source as { error?: unknown })?.error ?? source;
  const list = (body as { fieldErrors?: unknown } | null)?.fieldErrors;
  return Array.isArray(list)
    ? list.filter((e): e is ServerFieldError =>
        !!e && typeof e === 'object' && typeof (e as ServerFieldError).field === 'string'
        && typeof (e as ServerFieldError).message === 'string')
    : [];
}

/**
 * Puts the server's field errors on the matching controls as `{ server: message }` and marks them touched, so
 * the field shows the server's text (fieldErrorText). The control's own validators replace it on the next edit.
 * Field names match case-insensitively (the server uses the column name). Returns how many were applied.
 */
export function applyServerFieldErrors(form: FormGroup | null | undefined, errors: ServerFieldError[]): number {
  if (!form || errors.length === 0) return 0;
  const byName = new Map<string, AbstractControl>();
  for (const [name, control] of Object.entries(form.controls)) byName.set(name.toLowerCase(), control);

  let applied = 0;
  for (const error of errors) {
    const control = byName.get(error.field.toLowerCase());
    if (!control) continue;
    control.setErrors({ ...(control.errors ?? {}), server: error.message });
    control.markAsTouched();
    applied++;
  }
  return applied;
}
