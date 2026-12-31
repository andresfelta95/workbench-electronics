import { provideLocationMocks } from '@angular/common/testing';
import { type ApplicationRef, Component, ErrorHandler } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { RouterOutlet, type Routes } from '@angular/router';
import { provideAppRouter } from './app-router';

@Component({ template: 'a page' })
class Page {}

@Component({ selector: 'app-under-test', imports: [RouterOutlet], template: '<router-outlet />' })
class App {}

const missing = new TypeError('Failed to fetch dynamically imported module: /chunk-x.js');

/** Starts a real app, as main.ts does, on an element that holds a served page. */
describe('provideAppRouter', () => {
  let host: HTMLElement;
  let app: ApplicationRef | undefined;
  const reported = vi.fn();

  beforeEach(() => {
    reported.mockClear();
    host = document.createElement('app-under-test');
    host.textContent = 'the served page';
    document.body.append(host);
  });

  afterEach(() => {
    app?.destroy();
    app = undefined;
    host.remove();
    document.querySelector('app-load-failed')?.remove();
    document.documentElement.removeAttribute('lang');
  });

  function start(routes: Routes): void {
    void bootstrapApplication(App, {
      providers: [
        provideAppRouter(routes),
        provideLocationMocks(),
        { provide: ErrorHandler, useValue: { handleError: reported } },
      ],
    }).then((started) => (app = started));
  }

  const settle = () => new Promise((done) => setTimeout(done, 50));

  it('starts the app once the first page is here, and not before', async () => {
    let arrive!: (page: typeof Page) => void;
    const download = new Promise<typeof Page>((done) => (arrive = done));
    start([{ path: '', loadComponent: () => download }]);
    await settle();
    expect(app).toBeUndefined();
    expect(host.textContent).toBe('the served page');

    arrive(Page);
    await vi.waitFor(() => expect(app).toBeDefined());
    expect(host.textContent).toBe('a page');
    expect(document.querySelector('app-load-failed')).toBeNull();
  });

  it('never starts it when the first page fails, and leaves the served page', async () => {
    start([{ path: '', loadComponent: () => Promise.reject(missing) }]);
    await vi.waitFor(() => expect(document.querySelector('app-load-failed')).not.toBeNull());
    await settle();
    expect(app).toBeUndefined();
    expect(host.textContent).toBe('the served page');
    expect(reported.mock.calls).toEqual([[missing]]);
  });
});
