import { TestBed } from '@angular/core/testing';
import { DefaultUrlSerializer, NavigationEnd, Router } from '@angular/router';
import { Subject } from 'rxjs';
import type { LessonReference } from '../core/content.types';
import { LessonSources } from './lesson-sources';

const source = (id: string): LessonReference[] => [
  { id, section: 'web', title: id, titleStyle: 'quoted', lang: 'en' },
];

describe('the sources list', () => {
  const lessonA = source('a');
  const lessonB = source('b');

  function open(url: string, references: LessonReference[]) {
    const events = new Subject<unknown>();
    const router = { url, events, parseUrl: (u: string) => new DefaultUrlSerializer().parse(u) };
    TestBed.configureTestingModule({ providers: [{ provide: Router, useValue: router }] });
    // jsdom has no scrollIntoView.
    Element.prototype.scrollIntoView = vi.fn();
    const fixture = TestBed.createComponent(LessonSources);
    const show = (refs: LessonReference[]) => {
      fixture.componentRef.setInput('references', refs);
      fixture.detectChanges();
    };
    show(references);
    const details: HTMLDetailsElement = fixture.nativeElement.querySelector('details');
    return {
      details,
      show,
      /** The router ends the navigation first; the new lesson follows. */
      navigate(to: string, refs = references) {
        events.next(new NavigationEnd(1, to, to));
        show(refs);
      },
      toggle(value: boolean) {
        details.open = value;
        details.dispatchEvent(new Event('toggle'));
        fixture.detectChanges();
      },
    };
  }

  it('starts closed, or open when the page is opened at its anchor', () => {
    expect(open('/en/f/a', lessonA).details.open).toBe(false);
    TestBed.resetTestingModule();
    expect(open('/en/f/a#sources', lessonA).details.open).toBe(true);
  });

  it('opens on Back to its anchor, and is closed again on Forward', () => {
    const page = open('/en/f/b', lessonB);
    page.navigate('/en/f/a#sources', lessonA);
    expect(page.details.open).toBe(true);
    page.navigate('/en/f/b', lessonB);
    expect(page.details.open).toBe(false);
  });

  it('opens each time the anchor is followed', () => {
    const page = open('/en/f/a', lessonA);
    page.navigate('/en/f/a#sources');
    page.toggle(false);
    expect(page.details.open).toBe(false);
    page.navigate('/en/f/a#sources');
    expect(page.details.open).toBe(true);
  });

  it('stays as the reader left it on a jump inside the lesson', () => {
    const page = open('/en/f/a', lessonA);
    page.toggle(true);
    page.navigate('/en/f/a#the-law');
    expect(page.details.open).toBe(true);
  });
});
