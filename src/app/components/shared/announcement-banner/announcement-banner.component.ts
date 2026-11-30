import { Component, OnInit, computed, inject, input, signal } from '@angular/core';
import { Announcement, AnnouncementService } from '../../../services/announcement.service';
import { AuthService } from '../../../services/auth.service';
import { TranslatePipe } from '../../../pipes/translate.pipe';
import { IconComponent } from '../icon/icon.component';

/** Remembers which announcements a viewer closed (per user, or "public" on the sign-in page). */
export function dismissedStorageKey(userId: number | null): string {
  return `announcements.dismissed.${userId ?? 'public'}`;
}

/** Alert style and icon per severity; an unknown severity reads as Info. */
export function announcementTone(severity: string): { alert: string; icon: 'info' | 'warning' | 'error' } {
  switch (severity) {
    case 'Maintenance': return { alert: 'alert-warn', icon: 'warning' };
    case 'Incident': return { alert: 'alert-danger', icon: 'error' };
    default: return { alert: 'alert-info', icon: 'info' };
  }
}

/**
 * Platform announcements (Console → Announcements) as banners: in the app shell for the signed-in user
 * (`mode="shell"`), and Maintenance/Incident notices on the sign-in page (`mode="login"`). Each can be closed;
 * the choice is kept in this browser per user and announcement, so a new announcement shows again.
 */
@Component({
  selector: 'app-announcement-banner',
  imports: [TranslatePipe, IconComponent],
  templateUrl: './announcement-banner.component.html',
  styleUrl: './announcement-banner.component.scss'
})
export class AnnouncementBannerComponent implements OnInit {
  private readonly service = inject(AnnouncementService);
  private readonly auth = inject(AuthService);

  readonly mode = input<'shell' | 'login'>('shell');

  private readonly all = signal<Announcement[]>([]);
  private readonly dismissed = signal<ReadonlySet<number>>(new Set());

  readonly visible = computed(() => this.all().filter(a => !this.dismissed().has(a.id)));
  readonly tone = announcementTone;

  ngOnInit(): void {
    this.dismissed.set(this.readDismissed());
    const request = this.mode() === 'login' ? this.service.publicNotices() : this.service.active();
    request.subscribe({
      next: res => { if (res.success) this.all.set(res.data ?? []); },
      // Auxiliary: without the list there is simply no banner.
      error: () => {}
    });
  }

  dismiss(id: number): void {
    const next = new Set(this.dismissed());
    next.add(id);
    this.dismissed.set(next);
    // Only ids still published are kept, so the stored list does not grow forever.
    const live = new Set(this.all().map(a => a.id));
    try {
      localStorage.setItem(this.storageKey(), JSON.stringify([...next].filter(x => live.has(x))));
    } catch { /* storage unavailable: closed for this page view only */ }
  }

  private storageKey(): string {
    return dismissedStorageKey(this.mode() === 'login' ? null : this.auth.getCurrentUserId());
  }

  private readDismissed(): Set<number> {
    try {
      const raw = JSON.parse(localStorage.getItem(this.storageKey()) ?? '[]');
      return new Set(Array.isArray(raw) ? raw.filter((x): x is number => typeof x === 'number') : []);
    } catch {
      return new Set();
    }
  }
}
