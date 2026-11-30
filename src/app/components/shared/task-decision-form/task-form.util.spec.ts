import { FormBuilder } from '@angular/forms';
import { buildTaskForm, decisionFieldView, parseTaskSchema, readTaskForm } from './task-form.util';

describe('task form util', () => {
  it('describes a free decision field as a column and rule for the shared record field', () => {
    const view = decisionFieldView({ name: 'Tutar', dataType: 'decimal', label: ' Onaylanan tutar ', isRequired: true, maxLength: null });

    expect(view.column).toEqual(jasmine.objectContaining({
      columnName: 'Tutar', dataType: 'decimal', isNullable: false, label: 'Onaylanan tutar'
    }));
    expect(view.rule).toEqual(jasmine.objectContaining({ name: 'Tutar', isRequired: true }));
  });

  it('keeps enum values and leaves an empty label to the field name', () => {
    const view = decisionFieldView({ name: 'Durum', dataType: 'enum', label: '  ', isRequired: false, enumValues: 'A|B' });

    expect(view.column.enumValues).toBe('A|B');
    expect(view.column.isNullable).toBeTrue();
    expect(view.column.label).toBeNull();
  });

  it('treats a broken schema as just the comment field, and an old one as rejectable', () => {
    expect(parseTaskSchema('{broken')).toEqual({ fields: [], recordFields: [], allowReject: true });
    expect(parseTaskSchema('{"fields":[]}').allowReject).toBeTrue();
  });

  it('reads the comment apart from the field values', () => {
    const fields = [{ name: 'Not', dataType: 'string', isRequired: false }];
    const form = buildTaskForm(new FormBuilder(), fields);
    form.patchValue({ comment: 'ok', Not: 'x' });

    expect(readTaskForm(form, fields)).toEqual({ comment: 'ok', formDataJson: '{"Not":"x"}' });
  });
});
