import { ChangeDetectionStrategy, ChangeDetectorRef, Component, computed, inject, input, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Observable } from 'rxjs';
import { ResponseModel } from '../../../models/responseModel';
import { PublishedModel } from '../../../services/published-model.service';
import { ModelPermission } from '../../../services/permission.service';
import { LanguageService } from '../../../services/language.service';
import { TranslatePipe } from '../../../pipes/translate.pipe';
import { markDirty } from '../../../utils/change-detection';
import { HelpHintComponent } from '../help-hint/help-hint.component';
import { IconComponent } from '../icon/icon.component';
import { PagerComponent } from '../pager/pager.component';

/** One model's permissions while editing; only `dirty` rows have unsaved changes. */
export interface PermissionRow {
  modelName:    string;
  canRead:      boolean;
  canCreate:    boolean;
  canUpdate:    boolean;
  canDelete:    boolean;
  /** Should the model appear in the sidebar navigation? */
  canShowInNav: boolean;
  /** Only the records the person created can be seen/changed. */
  canOwnOnly:   boolean;
  /** Can the record's workflow (path taken + who approved / is pending) be seen? */
  canViewWorkflow: boolean;
  dirty: boolean;
}

/** Permission flags in display order, with the summary badge's i18n key. */
const FLAGS: readonly [keyof Omit<PermissionRow, 'modelName' | 'dirty'>, string][] = [
  ['canRead', 'summaryRead'], ['canCreate', 'summaryCreate'], ['canUpdate', 'summaryUpdate'],
  ['canDelete', 'summaryDelete'], ['canShowInNav', 'summaryNav'], ['canOwnOnly', 'summaryOwn'],
  ['canViewWorkflow', 'summaryWorkflow']
];

/** One row per published model; the existing permissions are matched by name (case-insensitive). */
export function buildPermissionRows(models: PublishedModel[], existing: ModelPermission[]): PermissionRow[] {
  return models.map(m => {
    const p = existing.find(e => e.modelName.toLowerCase() === m.typeName.toLowerCase());
    return {
      modelName:    m.typeName,
      canRead:      p?.canRead      ?? false,
      canCreate:    p?.canCreate    ?? false,
      canUpdate:    p?.canUpdate    ?? false,
      canDelete:    p?.canDelete    ?? false,
      canShowInNav: p?.canShowInNav ?? false,
      canOwnOnly:   p?.canOwnOnly   ?? false,
      canViewWorkflow: p?.canViewWorkflow ?? false,
      dirty: false
    };
  });
}

export function hasAnyPermission(row: PermissionRow): boolean {
  return FLAGS.some(([flag]) => row[flag]);
}

/**
 * Model permission matrix of a role or a user: searchable, paged model list (master) → one model's
 * checkboxes (detail), saved one model at a time. The parent supplies the rows and how a row is saved.
 */
@Component({
  selector: 'app-permission-matrix',
  imports: [FormsModule, TranslatePipe, HelpHintComponent, IconComponent, PagerComponent],
  templateUrl: './permission-matrix.component.html',
  styleUrls: ['./permission-matrix.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class PermissionMatrixComponent {
  private readonly cdr = inject(ChangeDetectorRef);
  private readonly language = inject(LanguageService);

  readonly rows = input.required<PermissionRow[]>();
  readonly loading = input(false);
  readonly error = input('');
  /** Saves one row (role or user permission endpoint). */
  readonly saveRow = input.required<(row: PermissionRow) => Observable<ResponseModel>>();

  readonly pageSize = 10;
  readonly searchTerm = signal('');
  readonly pageIndex = signal(1);
  readonly selected = signal<PermissionRow | null>(null);
  readonly saving = signal(false);
  readonly message = signal('');
  readonly messageType = signal<'success' | 'danger'>('success');

  readonly filtered = computed(() => {
    const term = this.searchTerm().trim().toLowerCase();
    const rows = this.rows();
    return term ? rows.filter(r => r.modelName.toLowerCase().includes(term)) : rows;
  });
  readonly totalPages = computed(() => Math.max(1, Math.ceil(this.filtered().length / this.pageSize)));
  readonly paged = computed(() => {
    const start = (this.pageIndex() - 1) * this.pageSize;
    return this.filtered().slice(start, start + this.pageSize);
  });
  readonly rangeStart = computed(() => this.filtered().length === 0 ? 0 : (this.pageIndex() - 1) * this.pageSize + 1);
  readonly rangeEnd = computed(() => Math.min(this.pageIndex() * this.pageSize, this.filtered().length));

  search(term: string): void {
    this.searchTerm.set(term);
    this.pageIndex.set(1);
  }

  select(row: PermissionRow | null): void {
    this.message.set('');
    this.selected.set(row);
  }

  /** Active permissions of the row as badge labels. */
  summary(row: PermissionRow): string[] {
    return FLAGS.filter(([flag]) => row[flag]).map(([, key]) => this.language.t(`permission.matrix.${key}`));
  }

  save(row: PermissionRow): void {
    this.saving.set(true);
    this.message.set('');
    this.saveRow()(row).pipe(markDirty(this.cdr)).subscribe({
      next: res => {
        if (res.success) row.dirty = false;
        this.message.set(res.success ? this.language.t('permission.matrix.permissionsSaved') : res.message);
        this.messageType.set(res.success ? 'success' : 'danger');
        this.saving.set(false);
      },
      error: () => {
        this.message.set(this.language.t('permission.matrix.permissionsSaveError', { modelName: row.modelName }));
        this.messageType.set('danger');
        this.saving.set(false);
      }
    });
  }
}
