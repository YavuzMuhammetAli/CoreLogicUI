import { TestBed } from '@angular/core/testing';
import { LeaveConfirmation } from './leave-confirmation';

describe('LeaveConfirmation', () => {
  it('lets a clean screen go without asking', () => {
    expect(new LeaveConfirmation().ask(false)).toBeTrue();
  });

  it('asks on a dirty screen and resolves with the answer', async () => {
    const leave = new LeaveConfirmation();
    const answer = leave.ask(true) as Promise<boolean>;

    expect(leave.open()).toBeTrue();
    leave.answer(false);

    expect(await answer).toBeFalse();
    expect(leave.open()).toBeFalse();
  });

  it('answers a still-open question with "stay" when asked again', async () => {
    const leave = new LeaveConfirmation();
    const first = leave.ask(true) as Promise<boolean>;
    leave.ask(true);

    expect(await first).toBeFalse();
    expect(leave.open()).toBeTrue();
  });

  it('skips exactly one navigation after skipNext', () => {
    const leave = new LeaveConfirmation();
    leave.skipNext();

    expect(leave.ask(true)).toBeTrue();
    expect(leave.ask(true) instanceof Promise).toBeTrue();
  });

  it('asks the browser to warn on unload only while dirty, and uses the dirty check by default', () => {
    // A real beforeunload on window would make Karma think the page reloaded: call the handler directly.
    let handler: ((event: BeforeUnloadEvent) => void) | undefined;
    spyOn(window, 'addEventListener').and.callFake(((type: string, fn: (event: BeforeUnloadEvent) => void) => {
      if (type === 'beforeunload') handler = fn;
    }) as typeof window.addEventListener);
    let dirty = false;
    const leave = TestBed.runInInjectionContext(() => new LeaveConfirmation(() => dirty));
    const unload = () => {
      const event = { preventDefault: jasmine.createSpy('preventDefault') } as unknown as BeforeUnloadEvent;
      handler!(event);
      return (event.preventDefault as jasmine.Spy).calls.any();
    };

    expect(unload()).toBeFalse();
    expect(leave.ask()).toBeTrue();

    dirty = true;
    expect(unload()).toBeTrue();
    expect(leave.ask() instanceof Promise).toBeTrue();
    leave.answer(false);
  });
});
