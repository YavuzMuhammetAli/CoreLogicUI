import { fakeAsync, tick } from '@angular/core/testing';
import { NotificationService } from './notification.service';

describe('NotificationService', () => {
  it('keeps several messages instead of replacing the previous one', () => {
    const service = new NotificationService();
    service.warn('first');
    service.success('second');

    expect(service.items().map(n => n.message)).toEqual(['first', 'second']);
    expect(service.current()?.message).toBe('second');
  });

  it('does not stack the same message twice', () => {
    const service = new NotificationService();
    service.warn('rate limited');
    service.warn('rate limited');

    expect(service.items().length).toBe(1);
  });

  it('drops the oldest beyond the limit', () => {
    const service = new NotificationService();
    ['a', 'b', 'c', 'd'].forEach(m => service.warn(m));

    expect(service.items().map(n => n.message)).toEqual(['b', 'c', 'd']);
  });

  it('hides each message on its own timer and on dismiss', fakeAsync(() => {
    const service = new NotificationService();
    service.warn('first');
    tick(3000);
    service.warn('second');
    tick(2001);

    expect(service.items().map(n => n.message)).toEqual(['second']);
    service.dismiss(service.items()[0].id);
    expect(service.items().length).toBe(0);
  }));
});
