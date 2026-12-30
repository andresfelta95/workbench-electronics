import { NgTemplateOutlet } from '@angular/common';
import { afterRenderEffect, Component, DOCUMENT, inject, input, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { anchorOffset } from '../core/anchors';
import type { LessonHeading } from '../core/content.types';
import { I18n } from '../core/i18n';

/** A heading counts as reached a little before it lands exactly on the line. */
const SLACK = 8;

/**
 * "On this page". The lesson page renders it twice and CSS shows one: a `rail`
 * beside the text on wide screens, which marks the current section, and a
 * closed disclosure (`inline`) under the header on narrower ones.
 *
 * The links are routerLinks with a fragment, so their href carries the page's
 * own path. A bare "#id" would resolve against `<base href="/">`.
 */
@Component({
  selector: 'app-lesson-toc',
  imports: [NgTemplateOutlet, RouterLink],
  template: `
    <ng-template #list>
      <ol>
        @for (heading of headings(); track heading.id) {
          <li>
            <a
              [routerLink]="[]"
              [fragment]="heading.id"
              [attr.aria-current]="current() === heading.id ? 'location' : null"
              >{{ heading.text }}</a
            >
          </li>
        }
      </ol>
    </ng-template>

    @if (variant() === 'rail') {
      <nav class="rail" [attr.aria-label]="t().lesson.onThisPage">
        <p class="label" aria-hidden="true">{{ t().lesson.onThisPage }}</p>
        <ng-container [ngTemplateOutlet]="list" />
      </nav>
    } @else {
      <details #box class="inline">
        <summary class="label">{{ t().lesson.onThisPage }}</summary>
        <!-- Closes once a link in it is followed (the router has then claimed the
             click), so the page keeps one height whether or not it was used, and
             Back can restore the scroll position. -->
        <nav
          [attr.aria-label]="t().lesson.onThisPage"
          (click)="box.open = !$event.defaultPrevented"
        >
          <ng-container [ngTemplateOutlet]="list" />
        </nav>
      </details>
    }
  `,
  styles: `
    :host {
      display: block;
    }

    .label {
      font-family: var(--mono);
      font-size: 11.5px;
      letter-spacing: 0.12em;
      text-transform: uppercase;
      color: var(--muted);
    }

    ol {
      list-style: none;
      margin: 0;
      padding: 0;
      font-family: var(--sans);
      font-weight: 500;
      font-size: 15px;
      line-height: 1.3;
    }

    a {
      display: block;
      color: var(--muted);
      text-decoration: none;
      text-wrap: balance;
    }

    a:hover {
      color: var(--copper);
    }

    .rail {
      position: sticky;
      top: var(--anchor-offset);
      max-height: calc(100vh - var(--anchor-offset) - 24px);
      overflow-y: auto;
    }

    .rail ol {
      margin-top: 10px;
      border-left: 1px solid var(--rule);
    }

    .rail a {
      padding: 6px 0 6px 14px;
      border-left: 3px solid transparent;
      margin-left: -2px;
    }

    .rail a:focus-visible {
      outline-offset: -2px;
    }

    .rail a[aria-current] {
      color: var(--ink);
      border-left-color: var(--copper);
    }

    .inline {
      max-width: var(--measure);
      border: 1px solid var(--rule);
      background: var(--surface);
    }

    .inline summary {
      padding: 12px 16px;
      cursor: pointer;
    }

    .inline summary:hover {
      color: var(--copper);
    }

    .inline ol {
      padding: 0 16px 8px;
    }

    .inline a {
      padding: 10px 0;
      border-top: 1px solid var(--rule);
      color: var(--ink);
    }
  `,
})
export class LessonToc {
  readonly headings = input.required<LessonHeading[]>();
  readonly variant = input.required<'rail' | 'inline'>();

  protected readonly t = inject(I18n).t;
  /** Id of the section being read; null above the first one, and in `inline`. */
  protected readonly current = signal<string | null>(null);

  constructor() {
    const document = inject(DOCUMENT);
    // Runs in the browser only, and again when the reader moves to another
    // lesson, because the router keeps this component and changes its inputs.
    afterRenderEffect((onCleanup) => {
      const window = document.defaultView;
      if (this.variant() !== 'rail' || !window) return;
      const ids = this.headings().map((heading) => heading.id);
      let frame = 0;
      const update = () => {
        frame = 0;
        this.current.set(currentSection(document, window, ids));
      };
      const schedule = () => (frame ||= window.requestAnimationFrame(update));
      window.addEventListener('scroll', schedule, { passive: true });
      window.addEventListener('resize', schedule);
      schedule();
      onCleanup(() => {
        window.cancelAnimationFrame(frame);
        window.removeEventListener('scroll', schedule);
        window.removeEventListener('resize', schedule);
      });
    });
  }
}

/** The last heading at or above the landing line; at the page's end, where a
 *  short last section cannot reach that line, the last heading in view. */
function currentSection(document: Document, window: Window, ids: string[]): string | null {
  const atEnd =
    window.scrollY > 0 &&
    window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
  const line = atEnd ? window.innerHeight : anchorOffset(document) + SLACK;
  let found: string | null = null;
  for (const id of ids) {
    const top = document.getElementById(id)?.getBoundingClientRect().top;
    if (top !== undefined && top <= line) found = id;
  }
  return found;
}
