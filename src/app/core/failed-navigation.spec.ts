import { Location } from '@angular/common';
import { provideLocationMocks } from '@angular/common/testing';
import { Component, ErrorHandler } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter, Router, withNavigationErrorHandler } from '@angular/router';
import { handleFailedNavigation, PageLoad, rescueFor } from './failed-navigation';
import { I18n } from './i18n';

@Component({ template: 'a page' })
class Page {}

const missing = new TypeError('Failed to fetch dynamically imported module: /chunk-x.js');

describe('rescueFor', () => {
  const extras = {};

  it('keeps the page of the first navigation, whatever started it', () => {
    expect(rescueFor({ id: 1, trigger: 'imperative', extras: { replaceUrl: true } })).toBe('keep');
    expect(rescueFor({ id: 1, trigger: 'popstate', extras })).toBe('keep');
  });

  it('loads the address of a link, as a new history entry or in place of one', () => {
    expect(rescueFor({ id: 2, trigger: 'imperative', extras })).toBe('assign');
    expect(rescueFor({ id: 2, trigger: 'imperative', extras: { replaceUrl: true } })).toBe(
      'replace',
    );
  });

  it('reloads on Back and Forward, which have changed the address already', () => {
    expect(rescueFor({ id: 2, trigger: 'popstate', extras: { replaceUrl: true } })).toBe('reload');
    expect(rescueFor({ id: 3, trigger: 'hashchange', extras })).toBe('reload');
  });
});

/**
 * These pin what the handler relies on in the router: that throwing leaves the
 * address alone, and that a router that is off stays off.
 */
describe('handleFailedNavigation', () => {
  const page = { assign: vi.fn(), replace: vi.fn(), reload: vi.fn() };
  const reported = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
    TestBed.configureTestingModule({
      providers: [
        provideRouter(
          [
            { path: 'here', component: Page },
            { path: 'gone', loadComponent: () => Promise.reject(missing) },
          ],
          withNavigationErrorHandler(handleFailedNavigation),
        ),
        provideLocationMocks(),
        { provide: PageLoad, useValue: page },
        { provide: ErrorHandler, useValue: { handleError: reported } },
      ],
    });
  });

  afterEach(() => {
    document.querySelector('app-load-failed')?.remove();
    document.documentElement.removeAttribute('lang');
  });

  it('keeps the first page and its address, reports the error and says so', async () => {
    const location = TestBed.inject(Location);
    // The served page is in Spanish; the address made the guard say English.
    document.documentElement.lang = 'es';
    TestBed.inject(I18n).set('en');
    location.replaceState('/gone?a=1#b');
    TestBed.inject(Router).initialNavigation();

    const notice = () => document.querySelector('app-load-failed');
    await vi.waitFor(() => expect(notice()?.textContent).toContain('no se cargó'));
    expect(document.documentElement.lang).toBe('es');
    expect(notice()?.getAttribute('role')).toBe('status');
    expect(location.path(true)).toBe('/gone?a=1#b');
    expect(reported.mock.calls).toEqual([[missing]]);

    await TestBed.inject(Router).navigateByUrl('/here');
    expect(location.path(true)).toBe('/gone?a=1#b');
    expect(page.assign).not.toHaveBeenCalled();
    expect(page.reload).not.toHaveBeenCalled();
  });

  it('loads the clicked address, and passes the error on', async () => {
    const router = TestBed.inject(Router);
    await router.navigateByUrl('/here');
    await expect(router.navigateByUrl('/gone?a=1#b')).rejects.toBe(missing);

    expect(page.assign.mock.calls).toEqual([['/gone?a=1#b']]);
    expect(TestBed.inject(Location).path()).toBe('/here');
    expect(document.querySelector('app-load-failed')).toBeNull();
  });
});
