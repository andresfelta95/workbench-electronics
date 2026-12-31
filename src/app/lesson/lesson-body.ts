import { Component, inject, input } from '@angular/core';
import { Router } from '@angular/router';
import { I18n } from '../core/i18n';
import { LANGS, type LessonBlock } from '../core/content.types';
import { WidgetHost } from './widget-host';
import { isFigure } from './widget-registry';

/** Every page lives under its language: /en/…, /es/…. */
const PAGE_PATH = new RegExp(`^/(?:${LANGS.join('|')})(?:[/#?]|$)`);

@Component({
  selector: 'app-lesson-body',
  imports: [WidgetHost],
  host: { '(click)': 'followLink($event)' },
  template: `
    @for (block of blocks(); track $index) {
      @switch (block.kind) {
        @case ('html') {
          @if (block.heading; as heading) {
            <div class="prose section">
              <!-- Focusable from script only: following an anchor moves focus here. -->
              <h2 tabindex="-1" [id]="heading.id" [innerHTML]="heading.html"></h2>
              @if (block.html) {
                <div class="prose" [innerHTML]="block.html"></div>
              }
            </div>
          } @else {
            <div class="prose" [innerHTML]="block.html"></div>
          }
        }
        @case ('callout') {
          <div class="callout" role="note" [attr.data-tone]="block.tone">
            <p class="callout__label">
              {{ block.title || i18n.t().callout[block.tone] }}
            </p>
            <div class="prose callout__body" [innerHTML]="block.html"></div>
          </div>
        }
        @case ('widget') {
          <figure class="instrument">
            <figcaption class="instrument__label">
              <span class="instrument__dot"></span>
              {{ isFigure(block.type) ? i18n.t().lesson.figure : i18n.t().lesson.interactive }}
              <span class="instrument__name">{{ i18n.t().instruments[block.type] }}</span>
            </figcaption>
            <app-widget-host [type]="block.type" [props]="block.props" />
          </figure>
        }
      }
    }
  `,
  styles: `
    :host {
      display: flex;
      flex-direction: column;
      gap: 26px;
    }

    /* The gap above already gives a section 26 px of its 1.9em. */
    .section h2 {
      margin-top: calc(1.9em - 26px);
    }

    .callout {
      max-width: var(--measure);
      border: 1px solid var(--rule);
      border-left: 3px solid var(--signal);
      background: var(--surface);
      padding: 18px 20px;
      display: flex;
      flex-direction: column;
      gap: 8px;
    }

    .callout__label {
      font-family: var(--mono);
      font-size: 10.5px;
      letter-spacing: 0.14em;
      text-transform: uppercase;
      color: var(--signal);
    }

    .callout[data-tone='warning'] {
      border-left-color: var(--warn);
      background: var(--warn-soft);
    }

    .callout[data-tone='warning'] .callout__label {
      color: var(--warn);
    }

    .callout[data-tone='safety'] {
      border-left-color: var(--danger);
      background: var(--danger-soft);
    }

    .callout[data-tone='safety'] .callout__label {
      color: var(--danger);
    }

    .callout[data-tone='key'] {
      border-left-color: var(--copper);
      background: var(--copper-soft);
    }

    .callout[data-tone='key'] .callout__label {
      color: var(--copper-ink);
    }

    .instrument {
      margin: 6px 0;
      max-width: 780px;
    }

    .instrument__label {
      display: flex;
      align-items: center;
      gap: 8px;
      font-family: var(--mono);
      font-size: 10.5px;
      letter-spacing: 0.12em;
      text-transform: uppercase;
      color: var(--faint);
      padding-bottom: 8px;
    }

    .instrument__name {
      color: var(--copper);
      font-size: 12px;
      text-transform: none;
      letter-spacing: 0.02em;
    }

    .instrument__dot {
      width: 7px;
      height: 7px;
      border-radius: 50%;
      background: var(--signal);
      flex: none;
    }
  `,
})
export class LessonBody {
  readonly blocks = input.required<LessonBlock[]>();
  protected readonly i18n = inject(I18n);
  protected readonly isFigure = isFigure;
  private readonly router = inject(Router);

  /**
   * Links inside the rendered prose are plain HTML, so a click on one would
   * reload the app. Links to the site's own pages go through the router
   * instead; files, downloads and clicks the browser gives another meaning (a
   * new tab) are left alone.
   */
  protected followLink(event: MouseEvent): void {
    if (event.defaultPrevented || event.button !== 0) return;
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    const link = event.target instanceof Element ? event.target.closest('.prose a[href]') : null;
    const href = link?.getAttribute('href');
    if (!link || !href || !PAGE_PATH.test(href)) return;
    if (link.hasAttribute('target') || link.hasAttribute('download')) return;
    event.preventDefault();
    void this.router.navigateByUrl(href);
  }
}
