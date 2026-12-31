import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import {
  provideRouter,
  withComponentInputBinding,
  withEnabledBlockingInitialNavigation,
  withInMemoryScrolling,
  withNavigationErrorHandler,
  withRouterConfig,
} from '@angular/router';
import { provideClientHydration, withEventReplay } from '@angular/platform-browser';
import { routes } from './app.routes';
import { handleFailedNavigation } from './core/failed-navigation';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(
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
    ),
    provideClientHydration(withEventReplay()),
  ],
};
