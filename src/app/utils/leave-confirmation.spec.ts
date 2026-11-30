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
});
