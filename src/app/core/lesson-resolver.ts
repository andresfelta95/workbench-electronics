import { inject } from '@angular/core';
import type { ResolveFn } from '@angular/router';
import { loadWidget } from '../lesson/widget-registry';
import { Content } from './content';
import { isLang, type Lesson } from './content.types';

/**
 * Resolving the lesson (rather than loading it inside the component) makes the
 * router wait for the content chunk, which is what guarantees the prerendered
 * HTML contains the whole lesson instead of an empty shell. Its instruments are
 * loaded alongside, so the page has its final height as soon as it is drawn.
 */
export const lessonResolver: ResolveFn<Lesson | null> = async (route) => {
  const content = inject(Content);
  const lang = isLang(route.data['lang']) ? route.data['lang'] : 'en';
  const { moduleSlug, lessonSlug } = route.params;
  const widgets = content.lessonBySlug(lang, moduleSlug, lessonSlug)?.lesson.widgets ?? [];
  const [lesson] = await Promise.all([
    content.loadLesson(lang, moduleSlug, lessonSlug),
    // One that fails to load must not take the lesson with it: WidgetHost
    // tries again and shows its own message.
    Promise.allSettled(widgets.map(loadWidget)),
  ]);
  return lesson;
};
