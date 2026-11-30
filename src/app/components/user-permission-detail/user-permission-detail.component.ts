import { ChangeDetectionStrategy, ChangeDetectorRef, Component, computed, inject, OnInit, signal } from '@angular/core';
import { LeaveConfirmation } from '../../utils/leave-confirmation';
import { HasUnsavedChanges } from '../../guards/unsaved-changes.guard';

import { ActivatedRoute, RouterLink } from '@angular/router';
import { forkJoin } from 'rxjs';

import { PermissionAdminService, toActionInt } from '../../services/permission-admin.service';
import { UserAdminService } from '../../services/user-admin.service';
import { PublishedModelService } from '../../services/published-model.service';
import { AppUser } from '../../models/appUser';
import { TranslatePipe } from '../../pipes/translate.pipe';
import { LanguageService } from '../../services/language.service';
import { markDirty } from '../../utils/change-detection';
import { IconComponent } from '../shared/icon/icon.component';
import { PermissionMatrixComponent, PermissionRow, buildPermissionRows, hasAnyPermission } from '../shared/permission-matrix/permission-matrix.component';
import { LeaveDialogComponent } from '../shared/leave-dialog/leave-dialog.component';

@Component({
    selector: 'app-user-permission-detail',
    imports: [LeaveDialogComponent, PermissionMatrixComponent, RouterLink, TranslatePipe, IconComponent],
    templateUrl: './user-permission-detail.component.html',
    styleUrls: ['./user-permission-detail.component.scss'],
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class UserPermissionDetailComponent implements OnInit, HasUnsavedChanges {
  /** "Leave without saving?" for unsavedChangesGuard and the browser's own unload prompt. */
  readonly leave = new LeaveConfirmation(() => this.hasUnsavedChanges);

  private get hasUnsavedChanges(): boolean {
    return this.permRows().some(r => r.dirty);
  }

  canLeave(): boolean | Promise<boolean> {
    return this.leave.ask();
  }


  /** OnPush: to mark the view dirty when async data arrives (see markDirty). */
  private readonly cdr = inject(ChangeDetectorRef);

  private readonly route        = inject(ActivatedRoute);
  private readonly adminService = inject(PermissionAdminService);
  private readonly userAdmin = inject(UserAdminService);
  private readonly modelService = inject(PublishedModelService);
  private readonly languageService = inject(LanguageService);

  userId = 0;

  /* ── User ── */
  user        = signal<AppUser | null>(null);
  userLoading = signal(true);
  userError   = signal('');

  /* ── Admin toggle ── */
  adminSaving  = signal(false);
  adminMsg     = signal('');
  adminMsgType = signal<'success'|'danger'>('success');

  /* ── Permission matrix ── */
  permRows    = signal<PermissionRow[]>([]);
  permLoading = signal(false);
  permError   = signal('');

  /** Number of models with at least one permission */
  readonly permittedModelCount = computed(() => this.permRows().filter(hasAnyPermission).length);

  /** Saves one model's permissions (the matrix calls it). */
  readonly savePermission = (row: PermissionRow) =>
    this.adminService.setPermission(this.userId, row.modelName, toActionInt(row));

  ngOnInit(): void {
    this.userId = Number(this.route.snapshot.paramMap.get('id'));
    this.loadUser();
  }

  /* ──────────────── User loading ──────────────── */

  private loadUser(): void {
    this.userLoading.set(true);
    this.userError.set('');

    this.userAdmin.getUsers().pipe(markDirty(this.cdr)).subscribe({
      next: res => {
        if (!res.success) {
          this.userError.set(res.message);
          this.userLoading.set(false);
          return;
        }
        const found = (res.data ?? []).find(u => u.id === this.userId);
        if (!found) {
          this.userError.set(this.languageService.t('permission.detail.notFound'));
          this.userLoading.set(false);
          return;
        }
        this.user.set(found);
        this.userLoading.set(false);
        this.loadUserPermissions(found.id);
      },
      error: () => {
        this.userError.set(this.languageService.t('permission.detail.loadError'));
        this.userLoading.set(false);
      }
    });
  }

  /* ──────────────── Admin toggle ──────────────── */

  toggleAdmin(makeAdmin: boolean): void {
    const user = this.user();
    if (!user) return;

    this.adminSaving.set(true);
    this.adminMsg.set('');

    this.userAdmin.setAdmin(user.id, makeAdmin).pipe(markDirty(this.cdr)).subscribe({
      next: res => {
        this.adminMsg.set(res.message);
        this.adminMsgType.set(res.success ? 'success' : 'danger');
        if (res.success) {
          this.user.set({ ...user, isAdmin: makeAdmin });
        }
        this.adminSaving.set(false);
      },
      error: () => {
        this.adminMsg.set(this.languageService.t('permission.detail.adminUpdateError'));
        this.adminMsgType.set('danger');
        this.adminSaving.set(false);
      }
    });
  }

  /* ──────────────── Permission matrix ──────────────── */

  private loadUserPermissions(userId: number): void {
    this.permLoading.set(true);
    this.permError.set('');
    this.permRows.set([]);

    forkJoin([
      this.modelService.getModels(),
      this.adminService.getUserPermissions(userId)
    ]).pipe(markDirty(this.cdr)).subscribe({
      next: ([modelsRes, permsRes]) => {
        this.permRows.set(buildPermissionRows(
          modelsRes.success ? (modelsRes.data ?? []) : [],
          permsRes.success ? (permsRes.data ?? []) : []));
        this.permLoading.set(false);
      },
      error: () => {
        this.permError.set(this.languageService.t('permission.detail.permissionsLoadError'));
        this.permLoading.set(false);
      }
    });
  }

  /** The user's full name */
  fullName(user: AppUser): string {
    return `${user.firstName} ${user.lastName}`.trim() || user.email;
  }
}
