import { ChangeDetectionStrategy, Component, computed, input, output, signal } from '@angular/core';
import { TranslatePipe } from '../../../pipes/translate.pipe';

/** One row of the panel: the caller resolves the text (and the fix button's label) in its own vocabulary. */
export interface IssuePanelItem {
  severity: 'error' | 'warning' | 'info';
  text: string;
  /** Label of a one-click fix; no button when absent. */
  fixLabel?: string | null;
}

/**
 * Design issues of a layout document (screen designer, navigation designer): a header with error/warning
 * counts (or "no issues"), collapsible list below. Clicking a row selects its target (`picked`), the optional
 * button applies a quick fix (`fixed`); both report the row index. Errors block publishing in the caller.
 *
 * The two designers carried the same markup and styles; the workflow designer has its own, richer panel
 * (validation progress, node jumps).
 */
@Component({
  selector: 'app-issues-panel',
  imports: [TranslatePipe],
  templateUrl: './issues-panel.component.html',
  styleUrl: './issues-panel.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class IssuesPanelComponent {
  readonly items = input.required<IssuePanelItem[]>();

  readonly picked = output<number>();
  readonly fixed = output<number>();

  readonly open = signal(true);
  readonly errorCount = computed(() => this.items().filter(i => i.severity === 'error').length);
  /** Everything that is not an error (warnings and notes). */
  readonly otherCount = computed(() => this.items().length - this.errorCount());
}
