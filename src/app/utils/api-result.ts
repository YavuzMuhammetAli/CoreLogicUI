import { HttpErrorResponse } from '@angular/common/http';
import { Observable, firstValueFrom } from 'rxjs';

/**
 * Awaits a request. An HTTP error resolves to the server's response body (it carries the message
 * and, for designs, the conflict flag), or null when there is none — the caller shows the message.
 */
export async function settle<T>(request: Observable<T>): Promise<T | null> {
  try {
    return await firstValueFrom(request);
  } catch (e) {
    return ((e as HttpErrorResponse)?.error ?? null) as T | null;
  }
}
