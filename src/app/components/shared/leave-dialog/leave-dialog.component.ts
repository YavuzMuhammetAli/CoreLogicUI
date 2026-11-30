import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { ConfirmDialogComponent } from '../confirm-dialog/confirm-dialog.component';
import { TranslatePipe } from '../../../pipes/translate.pipe';
import { LeaveConfirmation } from '../../../utils/leave-confirmation';

/** "Leave without saving?" dialog bound to a screen's LeaveConfirmation. */
@Component({
  selector: 'app-leave-dialog',
  imports: [ConfirmDialogComponent, TranslatePipe],
  template: `
    <app-confirm-dialog
      [open]="leave().open()"
      [title]="'common.leaveTitle' | t"
      [message]="message() | t"
      [confirmLabel]="'common.leaveConfirm' | t"
      (confirmed)="leave().answer(true)"
      (cancelled)="leave().answer(false)" />
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class LeaveDialogComponent {
  readonly leave = input.required<LeaveConfirmation>();
  /** i18n key of the message; designers explain what exactly is lost. */
  readonly message = input('common.leaveMessage');
}
