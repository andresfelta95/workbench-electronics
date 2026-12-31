import { isPlatformBrowser } from '@angular/common';
import {
  ApplicationRef,
  createComponent,
  DOCUMENT,
  EnvironmentInjector,
  ErrorHandler,
  inject,
  PLATFORM_ID,
  Service,
} from '@angular/core';
import { type Navigation, type NavigationError, NavigationStart, Router } from '@angular/router';
import { I18n } from './i18n';
import { LoadFailed } from './load-failed';

/** Loading a page the plain way, without the router. */
@Service()
export class PageLoad {
  private readonly location = inject(DOCUMENT).location;

  assign(url: string): void {
    this.location.assign(url);
  }

  replace(url: string): void {
    this.location.replace(url);
  }

  reload(): void {
    this.location.reload();
  }
}

export type Rescue = 'keep' | 'assign' | 'replace' | 'reload';

/**
 * What to do when the router could not show a page, usually because one of its
 * script files did not download: every deploy replaces them, so a tab opened
 * before a deploy asks for files that are gone.
 *
 * - The first navigation of a page load is the prerendered page itself, which
 *   the reader already has in front of them: keep it. Never loading it again
 *   from here is also what makes a reload loop impossible.
 *   One exception: following an in-page link before the app has started counts
 *   as a second navigation. If the page's script is missing too, the page is
 *   then loaded again, once: the new load begins at its own first navigation.
 * - Any later one becomes a full page load of the address it was going to. On
 *   Back and Forward the browser is already at that address, so a reload gets
 *   it without adding to the history.
 */
export function rescueFor(
  navigation: Pick<Navigation, 'id' | 'trigger'> & { extras: { replaceUrl?: boolean } },
): Rescue {
  if (navigation.id === 1) return 'keep';
  if (navigation.trigger !== 'imperative') return 'reload';
  return navigation.extras.replaceUrl ? 'replace' : 'assign';
}

/**
 * For `withNavigationErrorHandler`. In the prerenderer it does nothing, so a
 * page that cannot be produced still fails the build.
 */
export function handleFailedNavigation({ url, error }: NavigationError): void {
  if (!isPlatformBrowser(inject(PLATFORM_ID))) return;

  const navigation = inject(Router).currentNavigation();
  const page = inject(PageLoad);
  switch (navigation ? rescueFor(navigation) : 'keep') {
    case 'keep':
      keepPage(error);
      break;
    case 'assign':
      page.assign(url);
      break;
    case 'replace':
      page.replace(url);
      break;
    case 'reload':
      page.reload();
      break;
  }

  // Throwing, not returning, sends the error on to the console and stops the
  // router from putting the previous address back.
  throw error;
}

/**
 * Leaves the prerendered page as it is and says that part of it is missing.
 *
 * The app starts only once the first page is ready (`app-router.ts`), so after
 * a failed download nothing has touched the page yet and its links are plain
 * links. Switching the router off keeps it that way.
 */
function keepPage(error: unknown): void {
  const app = inject(ApplicationRef);
  const router = inject(Router);
  const page = inject(PageLoad);
  const { body, location, defaultView: window } = inject(DOCUMENT);

  const notice = createComponent(LoadFailed, { environmentInjector: inject(EnvironmentInjector) });
  app.attachView(notice.hostView);
  body.append(notice.location.nativeElement);

  if (app.components.length > 0) {
    // The app did start, so this is a fault in a page component, not a failed
    // download. The header works, but the router would draw the next page into
    // this one: load it instead.
    router.events.subscribe((event) => {
      if (!(event instanceof NavigationStart)) return;
      if (event.navigationTrigger === 'imperative') page.assign(event.url);
      else page.reload();
    });
    return;
  }

  // An address nobody knows gets the language gate as its page (nginx.conf),
  // which is in English whatever language the address starts with.
  const i18n = inject(I18n);
  i18n.set(i18n.served);

  router.dispose();
  // A router that is off no longer reports its errors.
  inject(ErrorHandler).handleError(error);

  // Back and Forward between entries the router made in an earlier load of this
  // tab change the address without loading anything. An anchor does so too, but
  // stays on this page.
  const here = () => location.pathname + location.search;
  const shown = here();
  window?.addEventListener('popstate', () => {
    if (here() !== shown) page.reload();
  });
}
