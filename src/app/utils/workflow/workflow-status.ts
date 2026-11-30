/** Badge class of a process (instance) status: Running / Completed / Rejected / Failed. */
export function instanceStatusBadge(status: string): string {
  switch (status) {
    case 'Completed': return 'badge-success';
    case 'Rejected':
    case 'Failed':    return 'badge-danger';
    case 'Running':   return 'badge-warn';
    default:          return 'badge-meta';
  }
}

/** Badge class of a definition status: Draft / Published / Archived. */
export function definitionStatusBadge(status: string): string {
  switch (status) {
    case 'Published': return 'badge-success';
    case 'Draft':     return 'badge-warn';
    default:          return 'badge-meta';
  }
}

/**
 * Server times are written in UTC but come back without a time zone marker (SQL datetime2) —
 * an unmarked value is read as UTC, otherwise the shown times would shift.
 */
export function parseServerTime(value: string): Date {
  return new Date(/[zZ]$|[+-]\d{2}:?\d{2}$/.test(value) ? value : value + 'Z');
}
