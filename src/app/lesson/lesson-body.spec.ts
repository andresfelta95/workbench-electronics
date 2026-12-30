import { TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { LessonBody } from './lesson-body';

describe('links in the prose', () => {
  /** Clicks a link; says where the router was sent and whether the browser was stopped. */
  function click(attributes: string, init: MouseEventInit = {}) {
    const router = { navigateByUrl: vi.fn() };
    TestBed.configureTestingModule({ providers: [{ provide: Router, useValue: router }] });
    const fixture = TestBed.createComponent(LessonBody);
    const html = `<p><a ${attributes}><em>text</em></a></p>`;
    fixture.componentRef.setInput('blocks', [{ kind: 'html', html }]);
    fixture.detectChanges();
    const event = new MouseEvent('click', { bubbles: true, cancelable: true, ...init });
    // jsdom cannot navigate; stop what the component leaves to the browser.
    let taken = false;
    const last = (e: Event) => {
      taken = e.defaultPrevented;
      e.preventDefault();
    };
    document.body.append(fixture.nativeElement);
    document.addEventListener('click', last, { once: true });
    fixture.nativeElement.querySelector('em').dispatchEvent(event);
    fixture.nativeElement.remove();
    return { to: router.navigateByUrl.mock.calls[0]?.[0], taken };
  }

  it.each(['/en/f/meter', '/es/f/meter#anchor', '/en'])('routes %s', (href) => {
    expect(click(`href="${href}"`)).toEqual({ to: href, taken: true });
  });

  it.each([
    'href="https://example.org/en/"',
    'href="//example.org/en/"',
    'href="/files/board.zip"',
    'href="/en/board.zip" download',
    'href="/en/f/meter" target="_blank"',
  ])('leaves %s to the browser', (attributes) => {
    expect(click(attributes)).toEqual({ to: undefined, taken: false });
  });

  it.each([{ ctrlKey: true }, { metaKey: true }, { shiftKey: true }, { altKey: true }])(
    'leaves a click with %j to the browser',
    (init) => {
      expect(click('href="/en/f/meter"', init)).toEqual({ to: undefined, taken: false });
    },
  );
});
