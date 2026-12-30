import { Component, computed, effect, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Content } from '../../core/content';
import { I18n } from '../../core/i18n';
import { Seo } from '../../core/seo';
import type { Lang, Lesson, LessonHeading } from '../../core/content.types';
import { LessonBody } from '../../lesson/lesson-body';
import { LessonSources } from '../../lesson/lesson-sources';
import { LessonToc } from '../../lesson/lesson-toc';

@Component({
  selector: 'app-lesson',
  imports: [RouterLink, LessonBody, LessonSources, LessonToc],
  templateUrl: './lesson-page.html',
  styleUrl: './lesson-page.scss',
})
export class LessonPage {
  readonly lang = input.required<Lang>();
  readonly moduleSlug = input.required<string>();
  readonly lessonSlug = input.required<string>();
  readonly lesson = input.required<Lesson | null>();

  private readonly content = inject(Content);
  private readonly i18n = inject(I18n);
  private readonly seo = inject(Seo);

  protected readonly t = this.i18n.t;

  protected readonly module = computed(() =>
    this.content.moduleBySlug(this.lang(), this.moduleSlug()),
  );

  /** The body's sections, then Sources, which is chrome rather than content. */
  protected readonly headings = computed<LessonHeading[]>(() => {
    const lesson = this.lesson();
    if (!lesson) return [];
    const { sources, sourcesId } = this.t().lesson;
    return lesson.references.length > 0
      ? [...lesson.headings, { id: sourcesId, text: sources }]
      : lesson.headings;
  });

  protected readonly neighbours = computed(() =>
    this.content.neighbours(this.lang(), this.moduleSlug(), this.lessonSlug()),
  );

  constructor() {
    effect(() => {
      const lesson = this.lesson();
      if (!lesson) return;
      this.seo.apply({
        lang: this.lang(),
        title: lesson.title,
        description: lesson.summary,
        moduleSlug: lesson.moduleSlug,
        lessonSlug: lesson.slug,
      });
    });
  }
}
