import { FormControl, FormGroup, Validators } from '@angular/forms';
import { applyServerFieldErrors, serverFieldErrorsOf } from './server-field-errors';

describe('server field errors', () => {
  it('reads fieldErrors from an HTTP error body and ignores malformed entries', () => {
    const err = { status: 400, error: { message: 'x', fieldErrors: [{ field: 'Ad', code: 'maxLength', message: 'too long' }, { nope: 1 }] } };
    expect(serverFieldErrorsOf(err)).toEqual([{ field: 'Ad', code: 'maxLength', message: 'too long' }]);
    expect(serverFieldErrorsOf({ error: { message: 'x' } })).toEqual([]);
    expect(serverFieldErrorsOf(null)).toEqual([]);
  });

  it('marks the matching control case-insensitively', () => {
    const form = new FormGroup({ Ad: new FormControl('x'), Kod: new FormControl('y') });
    const applied = applyServerFieldErrors(form, [
      { field: 'ad', code: 'maxLength', message: 'too long' },
      { field: 'Missing', code: 'required', message: 'gone' }
    ]);

    expect(applied).toBe(1);
    expect(form.controls.Ad.errors).toEqual({ server: 'too long' });
    expect(form.controls.Ad.touched).toBeTrue();
    expect(form.controls.Kod.errors).toBeNull();
  });

  it('is replaced by the control validators on the next edit', () => {
    const form = new FormGroup({ Ad: new FormControl('x', Validators.maxLength(5)) });
    applyServerFieldErrors(form, [{ field: 'Ad', code: 'format', message: 'bad' }]);
    form.controls.Ad.setValue('ok');
    expect(form.controls.Ad.errors).toBeNull();
  });
});
