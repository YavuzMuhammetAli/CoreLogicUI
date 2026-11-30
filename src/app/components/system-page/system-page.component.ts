import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';
import { TranslatePipe } from '../../pipes/translate.pipe';
import { IconComponent } from '../shared/icon/icon.component';
import { IconName } from '../shared/icon/icons.generated';

/** The system states this page can show (route data `kind`, or `?kind=` for /error). */
export type SystemPageKind = 'forbidden' | 'not-found' | 'error' | 'update';

const ICONS: Record<SystemPageKind, IconName> = {
  forbidden: 'lock',
  'not-found': 'search_off',
  error: 'error',
  update: 'update'
};

/**
 * One page for the states a signed-in user can land in: no permission (403), unknown address (404),
 * an unexpected client error (500) and "a new version was deployed" (a lazy chunk of the old build could
 * not be loaded). It replaces the old behaviour of silently redirecting to /login or /models, which looked
 * like being logged out or ignored.
 */
@Component({
  selector: 'app-system-page',
  imports: [RouterLink, TranslatePipe, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './system-page.component.html',
  styleUrl: './system-page.component.scss'
})
export class SystemPageComponent {
  private readonly route = inject(ActivatedRoute);

  private readonly queryKind = toSignal(this.route.queryParamMap.pipe(map(q => q.get('kind'))), { initialValue: null });

  readonly kind = computed<SystemPageKind>(() => {
    const fromData = this.route.snapshot.data['kind'] as SystemPageKind | undefined;
    const fromQuery = this.queryKind();
    return fromQuery === 'update' ? 'update' : fromData ?? 'not-found';
  });

  readonly icon = computed(() => ICONS[this.kind()]);

  reload(): void {
    window.location.reload();
  }
}
