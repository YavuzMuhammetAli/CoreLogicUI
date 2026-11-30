import { Injectable, computed, signal } from '@angular/core';

export type NotificationType = 'warn' | 'success' | 'danger' | 'info';

export interface Notification {
  type: NotificationType;
  message: string;
}

/** A notification on screen, with the id its own dismiss/auto-hide uses. */
export interface ShownNotification extends Notification {
  id: number;
}

/**
 * Global banner notifications (guards, interceptor, screens).
 *
 * A queue of at most {@link NotificationService.MAX_SHOWN} messages, each hiding after
 * {@link NotificationService.HIDE_AFTER_MS}. It used to be a single slot: a second message replaced the first
 * before it could be read (e.g. a save error followed by a rate-limit notice). The same message again does not
 * stack; it only restarts its timer.
 */
@Injectable({ providedIn: 'root' })
export class NotificationService {
  static readonly MAX_SHOWN = 3;
  static readonly HIDE_AFTER_MS = 5000;

  private readonly _items = signal<ShownNotification[]>([]);
  private readonly _timers = new Map<number, ReturnType<typeof setTimeout>>();
  private _nextId = 1;

  /** The notifications on screen, oldest first. */
  readonly items = this._items.asReadonly();

  /** The newest notification (single-slot readers). */
  readonly current = computed<Notification | null>(() => this._items().at(-1) ?? null);

  warn(message: string): void {
    this.show({ type: 'warn', message });
  }

  success(message: string): void {
    this.show({ type: 'success', message });
  }

  danger(message: string): void {
    this.show({ type: 'danger', message });
  }

  info(message: string): void {
    this.show({ type: 'info', message });
  }

  dismiss(id: number): void {
    const timer = this._timers.get(id);
    if (timer !== undefined) clearTimeout(timer);
    this._timers.delete(id);
    this._items.update(items => items.filter(n => n.id !== id));
  }

  clear(): void {
    for (const timer of this._timers.values()) clearTimeout(timer);
    this._timers.clear();
    this._items.set([]);
  }

  private show(notification: Notification): void {
    if (!notification.message) return;

    const same = this._items().find(n => n.type === notification.type && n.message === notification.message);
    if (same) {
      this.schedule(same.id);
      return;
    }

    const shown: ShownNotification = { ...notification, id: this._nextId++ };
    const items = [...this._items(), shown];
    // Over the limit: the oldest goes first.
    while (items.length > NotificationService.MAX_SHOWN) {
      const oldest = items.shift()!;
      const timer = this._timers.get(oldest.id);
      if (timer !== undefined) clearTimeout(timer);
      this._timers.delete(oldest.id);
    }
    this._items.set(items);
    this.schedule(shown.id);
  }

  private schedule(id: number): void {
    const previous = this._timers.get(id);
    if (previous !== undefined) clearTimeout(previous);
    this._timers.set(id, setTimeout(() => this.dismiss(id), NotificationService.HIDE_AFTER_MS));
  }
}
