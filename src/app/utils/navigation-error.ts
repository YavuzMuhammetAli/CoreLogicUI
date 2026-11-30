import { inject } from '@angular/core';
import { NavigationError, RedirectCommand, Router } from '@angular/router';

/**
 * Whether an error is a failed dynamic import — after a deploy the open page (old index.html) asks for chunk
 * files of the previous build that are no longer on the server.
 */
export function isChunkLoadError(error: unknown): boolean {
  const message = error instanceof Error ? `${error.name} ${error.message}` : String(error ?? '');
  return /ChunkLoadError|Loading chunk [\w-]+ failed|Failed to fetch dynamically imported module|error loading dynamically imported module|Importing a module script failed/i
    .test(message);
}

/**
 * Router navigation error handler: a chunk that cannot be loaded leads to the "new version, reload" page
 * instead of a navigation that silently does nothing. Other errors keep the router's default behaviour.
 */
export function navigationErrorHandler(event: NavigationError): RedirectCommand | void {
  if (!isChunkLoadError(event.error))
    return;

  const router = inject(Router);
  return new RedirectCommand(router.parseUrl('/error?kind=update'), { skipLocationChange: true });
}
