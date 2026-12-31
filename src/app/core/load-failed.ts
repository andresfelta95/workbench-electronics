import {
  afterNextRender,
  Component,
  DOCUMENT,
  inject,
  signal,
  ViewEncapsulation,
} from '@angular/core';
import { I18n } from './i18n';

/** Screen readers announce what appears in a live region they already know. */
const ANNOUNCE_AFTER = 150;

/**
 * Says that part of the page did not load. It sits at the bottom of the window
 * without taking focus, and at the end of the page it has room of its own, so it
 * covers nothing for good. `failed-navigation.ts` puts it on the page.
 *
 * Its styles are global because one of them belongs to the page: the room kept
 * free when the browser scrolls a focused link into view.
 */
@Component({
  selector: 'app-load-failed',
  encapsulation: ViewEncapsulation.None,
  host: { role: 'status' },
  template: `
    @if (shown()) {
      <div class="page load-failed">
        <p>{{ i18n.t().loadFailed.message }}</p>
        <button type="button" (click)="reload()">{{ i18n.t().loadFailed.reload }}</button>
      </div>
    }
  `,
  styles: `
    html:has(app-load-failed) {
      scroll-padding-bottom: 170px;
    }

    app-load-failed {
      display: block;
      position: sticky;
      bottom: 0;
      z-index: 20;
      background: var(--surface);
      border-top: 2px solid var(--warn);
    }

    /* A very low window, such as 400 % zoom: leave it to the text. */
    @media (max-height: 300px) {
      html:has(app-load-failed) {
        scroll-padding-bottom: 0;
      }

      app-load-failed {
        position: static;
      }
    }

    .load-failed {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 10px 20px;
      padding-block: 12px;
      font-family: var(--sans);
      font-size: 15px;
      line-height: 1.4;
      color: var(--ink);
    }

    .load-failed button {
      font-family: var(--mono);
      font-size: 12.5px;
      background: transparent;
      color: var(--ink);
      border: 1px solid var(--rule-strong);
      padding: 8px 14px;
      cursor: pointer;
    }

    .load-failed button:hover {
      border-color: var(--copper);
      color: var(--copper-ink);
    }
  `,
})
export class LoadFailed {
  protected readonly i18n = inject(I18n);
  protected readonly shown = signal(false);
  private readonly location = inject(DOCUMENT).location;

  constructor() {
    afterNextRender(() => setTimeout(() => this.shown.set(true), ANNOUNCE_AFTER));
  }

  protected reload(): void {
    this.location.reload();
  }
}
