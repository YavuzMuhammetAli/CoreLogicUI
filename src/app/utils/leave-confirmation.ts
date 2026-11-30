import { signal } from '@angular/core';

/**
 * State of the "leave without saving?" question for a screen guarded by unsavedChangesGuard.
 *
 * The screen keeps one instance, returns `ask(dirty)` from canLeave(), binds `open` to an app-confirm-dialog
 * and calls `answer(...)` from its buttons. Right before navigating away on purpose (after a successful save
 * or delete) it calls `skipNext()`, so the user is not asked about changes that were just saved.
 */
export class LeaveConfirmation {
  readonly open = signal(false);
  private resolve: ((leave: boolean) => void) | null = null;
  private skip = false;

  ask(dirty: boolean): boolean | Promise<boolean> {
    if (this.skip) {
      this.skip = false;
      return true;
    }
    if (!dirty) return true;

    // A question left unanswered (two navigations in a row) counts as "stay".
    this.resolve?.(false);
    this.open.set(true);
    return new Promise<boolean>(resolve => { this.resolve = resolve; });
  }

  answer(leave: boolean): void {
    this.open.set(false);
    this.resolve?.(leave);
    this.resolve = null;
  }

  /** The next navigation leaves without asking (call right before an intended navigate). */
  skipNext(): void {
    this.skip = true;
  }
}
