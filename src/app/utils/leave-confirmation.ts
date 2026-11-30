import { DestroyRef, inject, signal } from '@angular/core';

/**
 * State of the "leave without saving?" question for a screen guarded by unsavedChangesGuard.
 *
 * The screen keeps one instance, returns `ask()` from canLeave() and renders `<app-leave-dialog [leave]>`.
 * Right before navigating away on purpose (after a successful save or delete) it calls `skipNext()`, so the
 * user is not asked about changes that were just saved.
 *
 * Given a `dirty` check (and created in an injection context, e.g. a field initializer), it also asks the
 * browser to warn on tab close / reload — that path does not pass through the route guard.
 */
export class LeaveConfirmation {
  readonly open = signal(false);
  private resolve: ((leave: boolean) => void) | null = null;
  private skip = false;

  constructor(private readonly dirty?: () => boolean) {
    if (!dirty) return;
    const onUnload = (event: BeforeUnloadEvent): void => {
      if (!dirty()) return;
      event.preventDefault();
      event.returnValue = '';   // older browsers only warn when returnValue is set
    };
    window.addEventListener('beforeunload', onUnload);
    inject(DestroyRef).onDestroy(() => window.removeEventListener('beforeunload', onUnload));
  }

  ask(dirty = this.dirty?.() ?? false): boolean | Promise<boolean> {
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
