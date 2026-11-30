import { ChangeDetectionStrategy, ChangeDetectorRef, Component, inject, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ReportService } from '../../services/report.service';
import { ReportDefinition } from '../../models/report.model';
import { PermissionService } from '../../services/permission.service';
import { LanguageService } from '../../services/language.service';
import { TranslatePipe } from '../../pipes/translate.pipe';
import { ModelLabelPipe } from '../../pipes/model-label.pipe';
import { markDirty } from '../../utils/change-detection';
import { IconComponent } from '../shared/icon/icon.component';
import { ConfirmDialogComponent } from '../shared/confirm-dialog/confirm-dialog.component';
import { NotificationService } from '../../services/notification.service';

@Component({
    selector: 'app-report-list',
    imports: [RouterLink, TranslatePipe, ModelLabelPipe, IconComponent, ConfirmDialogComponent],
    templateUrl: './report-list.component.html',
    styleUrls: ['./report-list.component.scss'],
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class ReportListComponent implements OnInit {
  /** OnPush: to mark the view dirty when async data arrives (see markDirty). */
  private readonly cdr = inject(ChangeDetectorRef);

  private readonly languageService = inject(LanguageService);
  private readonly notification = inject(NotificationService);

  /** Item waiting for delete confirmation; the dialog is open while set. */
  readonly pendingDelete = signal<{ id: number; name: string } | null>(null);
  readonly deleting = signal(false);

  askDelete(item: { id: number; name: string }): void {
    this.pendingDelete.set({ id: item.id, name: item.name });
  }

  confirmDelete(): void {
    const target = this.pendingDelete();
    if (!target) return;
    this.deleting.set(true);
    this.reportService.delete(target.id).pipe(markDirty(this.cdr)).subscribe({
      next: res => {
        this.deleting.set(false);
        this.pendingDelete.set(null);
        if (res.success) {
          this.notification.success(this.languageService.t('report.list.deleted', { name: target.name }));
          this.load();
        } else {
          this.notification.warn(res.message);
        }
      },
      error: (err: { error?: { message?: string } }) => {
        this.deleting.set(false);
        this.pendingDelete.set(null);
        this.notification.warn(err?.error?.message ?? this.languageService.t('report.list.deleteFailed'));
      }
    });
  }

  reports: ReportDefinition[] = [];
  loading = false;
  loadError: string | null = null;

  constructor(
    private reportService: ReportService,
    private permissionService: PermissionService
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** The "Silinmiş Raporlar" (Deleted reports) button is shown only to admins. */
  get isAdmin(): boolean {
    return this.permissionService.isAdmin();
  }

  load(): void {
    this.loading = true;
    this.loadError = null;
    this.reportService.list().pipe(markDirty(this.cdr)).subscribe({
      next: res => {
        this.loading = false;
        if (res.success) {
          this.reports = res.data ?? [];
        } else {
          this.loadError = res.message ?? this.languageService.t('report.list.loadFailed');
        }
      },
      error: (err: { error?: { message?: string } }) => {
        this.loading = false;
        this.loadError = err?.error?.message ?? this.languageService.t('report.list.serverError');
      }
    });
  }
}
