import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';
import { pageWindow } from '../../../utils/pagination';
import { TranslatePipe } from '../../../pipes/translate.pipe';
import { IconComponent } from '../icon/icon.component';

/**
 * Page number buttons for a paged table (`.table-footer` > `.pagination`): previous/next, the first and last
 * page, and a sliding window of at most 5 in between (`pageWindow`). Hidden when there is a single page.
 * The record-count text and the page-size selector stay with each screen.
 *
 * The same markup used to be copied into five screens (record list, audit log, process list, role and user
 * permission matrices).
 */
@Component({
  selector: 'app-pager',
  imports: [TranslatePipe, IconComponent],
  templateUrl: './pager.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { style: 'display: contents' }
})
export class PagerComponent {
  /** Current page, 1-based. */
  readonly page = input.required<number>();
  readonly totalPages = input.required<number>();
  /** Accessible name of the navigation; defaults to the shared "Pages" text. */
  readonly ariaLabel = input<string | null>(null);

  readonly pageChange = output<number>();

  readonly window = computed(() => pageWindow(this.page(), this.totalPages()));
  readonly first = computed(() => this.window()[0] ?? 1);
  readonly last = computed(() => this.window().at(-1) ?? this.totalPages());

  go(page: number): void {
    if (page < 1 || page > this.totalPages() || page === this.page()) return;
    this.pageChange.emit(page);
  }
}
