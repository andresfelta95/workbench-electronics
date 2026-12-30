import {
  afterNextRender,
  Component,
  computed,
  ElementRef,
  inject,
  input,
  linkedSignal,
  signal,
  viewChild,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NavigationEnd, NavigationSkipped, Router } from '@angular/router';
import { I18n } from '../core/i18n';
import type { BibEntry, LessonReference } from '../core/content.types';

const ENDS_IN_PUNCT = /[.?!]$/;

/** "Hill, W" -> "Hill, W." but leaves "Hill, W." and "Why?" alone. */
function sentence(text: string): string {
  return ENDS_IN_PUNCT.test(text) ? text : `${text}.`;
}

/**
 * Host and path only, so the link text says where it goes without the noise.
 * The build has already checked that the URL parses.
 */
function shortUrl(url: string): string {
  const parsed = new URL(url);
  const pathPart = parsed.pathname === '/' ? '' : parsed.pathname.replace(/\/$/, '');
  const text = `${parsed.host}${pathPart}`;
  try {
    // "Resource%20Library" reads as "Resource Library".
    return decodeURI(text);
  } catch {
    // A stray "%" that is not an escape: show it as written.
    return text;
  }
}

/**
 * One entry in the course's entry format (docs/BIBLIOGRAPHY.md):
 * Authors. *Title*. Container. Edition. Publisher, year. Identifier. URL
 * The title is italic or “quoted.” as the build resolved `titleStyle`.
 */
@Component({
  selector: 'app-citation',
  template: `<span [attr.lang]="entry().lang">{{ parts().lead }}<cite [class.quoted]="parts().quoted">{{ parts().title }}</cite>{{ parts().tail }}@if (entry().url; as url) {<a [href]="url">{{ parts().linkText }}</a>}</span>`,
  styles: `
    :host {
      display: inline;
    }

    cite {
      font-style: italic;
    }

    cite.quoted {
      font-style: normal;
    }

    a {
      overflow-wrap: anywhere;
    }
  `,
})
export class Citation {
  readonly entry = input.required<BibEntry>();

  protected readonly parts = computed(() => {
    const e = this.entry();
    const quoted = e.titleStyle === 'quoted';

    const rest: string[] = [];
    if (e.container) rest.push(e.container);
    if (e.edition) rest.push(e.edition);
    if (e.publisher) {
      rest.push(e.year ? `${e.publisher}, ${e.year}` : e.publisher);
    } else if (e.year) {
      // "Analog Dialogue 52-09, 2018." reads better than a lone "2018."
      if (rest.length) rest[rest.length - 1] += `, ${e.year}`;
      else rest.push(e.year);
    }
    if (e.identifier) rest.push(e.identifier);

    const after = rest.map(sentence).join(' ');
    const titleStop = ENDS_IN_PUNCT.test(e.title) ? '' : '.';

    return {
      quoted,
      lead: e.authors ? `${sentence(e.authors)} ` : '',
      title: quoted ? `“${e.title}${titleStop}”` : e.title,
      tail: `${quoted ? '' : titleStop}${after ? ` ${after}` : ''}${e.url ? ' ' : ''}`,
      linkText: e.url ? shortUrl(e.url) : '',
    };
  });
}

/** What decides whether the list is open. */
interface Source {
  references: LessonReference[];
  followed: boolean;
}

/**
 * "Sources and further reading": the lesson's references, after the body.
 * Closed until asked for, because a well-sourced lesson has a screenful of
 * them. The list is still in the static HTML, and following the heading's
 * anchor opens it.
 */
@Component({
  selector: 'app-lesson-sources',
  imports: [Citation],
  template: `
    <details #box class="prose sources" [open]="open()" (toggle)="open.set(box.open)">
      <summary>
        <h2 #heading tabindex="-1" [id]="t().lesson.sourcesId">
          {{ t().lesson.sources }} <span class="sources__count">({{ references().length }})</span>
        </h2>
      </summary>
      <ol class="sources__list">
        @for (ref of references(); track ref.id) {
          <li>
            <app-citation [entry]="ref" />
            @if (ref.note) {
              <p class="sources__note">{{ ref.note }}</p>
            }
            @if (ref.es; as alt) {
              <p class="sources__alt">{{ t().lesson.inSpanish }} <app-citation [entry]="alt" /></p>
            }
          </li>
        }
      </ol>
    </details>
  `,
  styles: `
    :host {
      display: block;
    }

    /* The heading's rule and space move to the summary, so the whole row is
       the target; the +/- takes the place of the native triangle. */
    summary {
      display: flex;
      align-items: baseline;
      gap: 0.5em;
      margin-top: 1.2em;
      padding: 0.9em 0;
      border-top: 1px solid var(--rule);
      cursor: pointer;
    }

    summary::-webkit-details-marker {
      display: none;
    }

    summary::before {
      content: '+' / '';
      flex: none;
      width: 0.7em;
      font-family: var(--mono);
      font-size: var(--step-2);
      line-height: 1;
      color: var(--copper);
    }

    details[open] > summary::before {
      content: '−' / '';
    }

    summary h2 {
      margin: 0;
      padding: 0;
      border: 0;
    }

    summary:hover h2 {
      color: var(--copper);
    }

    .sources__count {
      color: var(--muted);
      font-weight: 500;
    }

    .sources__list {
      margin-top: 0.4em;
      overflow-wrap: break-word;
    }

    .sources__note,
    .sources__alt {
      margin-top: 0.3em;
    }

    .sources__note {
      color: var(--muted);
    }
  `,
})
export class LessonSources {
  readonly references = input.required<LessonReference[]>();
  protected readonly t = inject(I18n).t;

  private readonly router = inject(Router);

  /** Whether the last navigation went to this heading's anchor. A new object
   *  per navigation, so following the same link twice counts twice. */
  private readonly followed = signal({ sources: this.isSources(this.router.url) });

  /**
   * On a new lesson the URL decides. On the same one, following the anchor
   * opens the list and nothing but the reader closes it. The two inputs arrive
   * in either order: the router ends a navigation before the page hands down
   * the new lesson's references, so neither may overwrite the other.
   */
  protected readonly open = linkedSignal<Source, boolean>({
    source: () => ({ references: this.references(), followed: this.followed().sources }),
    computation: ({ references, followed }, previous) =>
      followed || (previous?.source.references === references && previous.value),
  });

  private readonly heading = viewChild.required<ElementRef<HTMLElement>>('heading');

  constructor() {
    this.router.events.pipe(takeUntilDestroyed()).subscribe((event) => {
      // Skipped: the link was followed again while the URL already had it.
      if (event instanceof NavigationEnd || event instanceof NavigationSkipped) {
        this.followed.set({ sources: this.isSources(event.url) });
      }
    });
    // On a page opened at this anchor the browser has already scrolled, but
    // the closed list may have left too little page below to get there.
    afterNextRender(() => {
      if (this.open()) this.heading().nativeElement.scrollIntoView();
    });
  }

  private isSources(url: string): boolean {
    return this.router.parseUrl(url).fragment === this.t().lesson.sourcesId;
  }
}
