import {
  Component,
  ComponentRef,
  computed,
  effect,
  inject,
  input,
  PendingTasks,
  signal,
  type Type,
  ViewContainerRef,
} from '@angular/core';
import { I18n } from '../core/i18n';
import { isFigure, loadedWidget, loadWidget, WIDGETS, type WidgetType } from './widget-registry';

/**
 * Resolves a `::widget{type="…"}` directive to a component and instantiates it.
 * Runs during prerender too, so the instrument's initial state is in the static
 * HTML rather than appearing only after hydration.
 */
@Component({
  selector: 'app-widget-host',
  template: `
    @if (failed()) {
      <p class="widget-host__error">{{ message() }}</p>
    }
  `,
  styles: `
    :host {
      display: block;
    }
    .widget-host__error {
      font-family: var(--mono);
      font-size: 12px;
      color: var(--muted);
      border: 1px dashed var(--rule-strong);
      padding: 14px;
    }
  `,
})
export class WidgetHost {
  readonly type = input.required<WidgetType>();
  readonly props = input<Record<string, string>>({});

  protected readonly i18n = inject(I18n);
  private readonly container = inject(ViewContainerRef);
  private readonly pendingTasks = inject(PendingTasks);

  protected readonly failed = signal(false);
  protected readonly message = computed(() => {
    const { unavailable, figureUnavailable } = this.i18n.t().widget;
    return isFigure(this.type()) ? figureUnavailable : unavailable;
  });
  private created: ComponentRef<unknown> | null = null;

  constructor() {
    effect(() => {
      const type = this.type();
      const props = this.props();
      this.created?.destroy();
      this.created = null;

      if (!(type in WIDGETS)) {
        this.failed.set(true);
        return;
      }

      // A lesson's resolver has loaded its instruments already. Creating them
      // now, not a moment later, gives the page its full height before the
      // router restores a scroll position or looks for an anchor.
      const ready = loadedWidget(type);
      if (ready) {
        this.create(ready, props);
        return;
      }

      // Registering the load as a pending task is what makes prerendering wait
      // for it: without this the instrument is missing from the static HTML and
      // only appears once the page hydrates.
      void this.pendingTasks.run(async () => {
        try {
          this.create(await loadWidget(type), props);
        } catch {
          this.failed.set(true);
        }
      });
    });
  }

  private create(component: Type<unknown>, props: Record<string, string>): void {
    this.created = this.container.createComponent(component);
    this.created.setInput('props', props);
    this.failed.set(false);
  }
}
