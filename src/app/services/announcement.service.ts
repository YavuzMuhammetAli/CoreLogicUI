import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpContext } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { ListResponseModel } from '../models/responseModelList';
import { SKIP_FORBIDDEN_REDIRECT } from '../interceptors/error.interceptor';

export type AnnouncementSeverity = 'Info' | 'Maintenance' | 'Incident';

/** A platform announcement published from the Console (backend TenantAnnouncementDto). */
export interface Announcement {
  id: number;
  title: string;
  body?: string | null;
  severity: AnnouncementSeverity | string;
  publishAt?: string | null;
  expiresAt?: string | null;
}

/**
 * /Announcement: platform announcements for the tenant app. Auxiliary requests: a failure only means no banner,
 * so they never redirect (SKIP_FORBIDDEN_REDIRECT).
 */
@Injectable({ providedIn: 'root' })
export class AnnouncementService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = `${environment.apiBaseUrl}/Announcement`;
  private readonly auxiliary = { context: new HttpContext().set(SKIP_FORBIDDEN_REDIRECT, true) };

  /** Live announcements for the signed-in user's company (or for everyone). */
  active(): Observable<ListResponseModel<Announcement>> {
    return this.http.get<ListResponseModel<Announcement>>(`${this.baseUrl}/active`, this.auxiliary);
  }

  /** Sign-in page: Maintenance/Incident notices addressed to everyone. */
  publicNotices(): Observable<ListResponseModel<Announcement>> {
    return this.http.get<ListResponseModel<Announcement>>(`${this.baseUrl}/public`, this.auxiliary);
  }
}
