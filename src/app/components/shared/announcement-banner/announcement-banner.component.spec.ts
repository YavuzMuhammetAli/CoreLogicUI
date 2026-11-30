import { TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { AnnouncementBannerComponent, announcementTone, dismissedStorageKey } from './announcement-banner.component';
import { Announcement, AnnouncementService } from '../../../services/announcement.service';
import { AuthService } from '../../../services/auth.service';

describe('AnnouncementBannerComponent', () => {
  const items: Announcement[] = [
    { id: 1, title: 'Maintenance tonight', severity: 'Maintenance' },
    { id: 2, title: 'New feature', severity: 'Info' }
  ];
  let service: jasmine.SpyObj<AnnouncementService>;

  beforeEach(() => {
    localStorage.removeItem(dismissedStorageKey(7));
    localStorage.removeItem(dismissedStorageKey(null));
    service = jasmine.createSpyObj<AnnouncementService>('AnnouncementService', ['active', 'publicNotices']);
    service.active.and.returnValue(of({ success: true, message: '', data: items }));
    service.publicNotices.and.returnValue(of({ success: true, message: '', data: [items[0]] }));
    TestBed.configureTestingModule({
      imports: [AnnouncementBannerComponent],
      providers: [
        { provide: AnnouncementService, useValue: service },
        { provide: AuthService, useValue: { getCurrentUserId: () => 7 } }
      ]
    });
  });

  afterEach(() => {
    localStorage.removeItem(dismissedStorageKey(7));
    localStorage.removeItem(dismissedStorageKey(null));
  });

  function create(mode: 'shell' | 'login') {
    const fixture = TestBed.createComponent(AnnouncementBannerComponent);
    fixture.componentRef.setInput('mode', mode);
    fixture.detectChanges();
    return fixture;
  }

  it('shows the company announcements in the shell', () => {
    const fixture = create('shell');
    expect(service.active).toHaveBeenCalled();
    expect(fixture.componentInstance.visible().map(a => a.id)).toEqual([1, 2]);
  });

  it('uses the public notices on the sign-in page', () => {
    const fixture = create('login');
    expect(service.publicNotices).toHaveBeenCalled();
    expect(fixture.componentInstance.visible().map(a => a.id)).toEqual([1]);
  });

  it('remembers a closed announcement for the same user', () => {
    create('shell').componentInstance.dismiss(1);

    const again = create('shell');
    expect(again.componentInstance.visible().map(a => a.id)).toEqual([2]);
    expect(JSON.parse(localStorage.getItem(dismissedStorageKey(7))!)).toEqual([1]);
  });

  it('maps severities to alert styles', () => {
    expect(announcementTone('Incident').alert).toBe('alert-danger');
    expect(announcementTone('Maintenance').alert).toBe('alert-warn');
    expect(announcementTone('Whatever').alert).toBe('alert-info');
  });
});
