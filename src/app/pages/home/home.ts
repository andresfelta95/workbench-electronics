import { Component, computed, effect, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Content } from '../../core/content';
import { formatCount } from '../../core/format';
import { I18n } from '../../core/i18n';
import { Seo } from '../../core/seo';
import type { Lang } from '../../core/content.types';
import { WidgetHost } from '../../lesson/widget-host';

@Component({
  selector: 'app-home',
  imports: [RouterLink, WidgetHost],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class HomePage {
  readonly lang = input.required<Lang>();

  private readonly content = inject(Content);
  private readonly i18n = inject(I18n);
  private readonly seo = inject(Seo);

  protected readonly t = this.i18n.t;
  protected readonly modules = computed(() => this.content.modules(this.lang()));
  protected readonly start = computed(() => this.content.firstLesson(this.lang()));
  protected readonly status = computed(() =>
    formatCount(this.t().home.status, this.content.lessonCount(this.lang())),
  );

  /** The hero's working instrument: lesson 00-01's, with the same values. */
  protected readonly demo = { v: '9', r: '470' };

  protected readonly startPath = computed(() => {
    const first = this.start();
    return first ? ['/', this.lang(), first.module.slug, first.lesson.slug] : ['/', this.lang()];
  });

  protected lessonsReady(count: number): string {
    return formatCount(this.t().home.lessonsReady, count);
  }

  constructor() {
    effect(() => {
      const strings = this.t();
      this.seo.apply({
        lang: this.lang(),
        title: strings.tagline,
        description: strings.home.lede,
      });
    });
  }
}
