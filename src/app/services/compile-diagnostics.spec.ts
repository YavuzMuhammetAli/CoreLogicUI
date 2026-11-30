import { compileDiagnosticsOf } from './published-table.service';

describe('compileDiagnosticsOf', () => {
  it('reads the compile errors a failed publish carries in data', () => {
    const body = {
      success: false, message: 'Compilation failed',
      data: [{ code: 'CS0246', model: 'Order', member: 'Total', line: 9, message: 'Unknown type' }]
    };
    expect(compileDiagnosticsOf(body)).toEqual([body.data[0]]);
  });

  it('returns nothing for a plain error or a non-array data', () => {
    expect(compileDiagnosticsOf({ success: false, message: 'x' })).toEqual([]);
    expect(compileDiagnosticsOf({ success: false, message: 'x', data: { added: [] } })).toEqual([]);
    expect(compileDiagnosticsOf(null)).toEqual([]);
  });

  it('ignores array items that are not diagnostics', () => {
    expect(compileDiagnosticsOf({ data: [1, 'x', null, { code: 'CS1', model: null, member: null, line: 0, message: 'm' }] }).length)
      .toBe(1);
  });
});
