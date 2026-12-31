import type { EnvironmentProviders } from '@angular/core';
import {
  provideRouter,
  type Routes,
  withComponentInputBinding,
  withEnabledBlockingInitialNavigation,
  withInMemoryScrolling,
  withNavigationErrorHandler,
  withRouterConfig,
} from '@angular/router';
import { handleFailedNavigation } from './failed-navigation';

/**
 * The router with the features the app relies on. Apart from `app.config.ts` so
 * that a spec can start an app with them: the real routes import the generated
 * lessons, which unit tests must do without.
 */
export function provideAppRouter(routes: Routes): EnvironmentProviders {
  return provideRouter(
    routes,
    withComponentInputBinding(),
    // Children need the `lang` their parent route declares.
    withRouterConfig({ paramsInheritanceStrategy: 'always' }),
    withInMemoryScrolling({ scrollPositionRestoration: 'enabled', anchorScrolling: 'enabled' }),
    // The app starts, and takes over the prerendered page, only once that
    // page's scripts are here. If one fails to download the page is left
    // alone. (In development Angular warns that this contradicts hydration,
    // NG05001; it only makes hydration start later.)
    withEnabledBlockingInitialNavigation(),
    withNavigationErrorHandler(handleFailedNavigation),
  );
}
