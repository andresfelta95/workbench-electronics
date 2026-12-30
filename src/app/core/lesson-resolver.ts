import { inject } from '@angular/core';
import type { ResolveFn } from '@angular/router';
import { loadWidget } from '../lesson/widget-registry';
import { Content } from './content';
import { isLang, type Lesson } from './content.types';

/** The longest the page waits for its instruments, ms. */
export const INSTRUMENT_WAIT = 3000;

/**
 * Resolving the lesson (rather than loading it inside the component) makes the
 * router wait for the content chunk, which is what guarantees the prerendered
 * HTML contains the whole lesson instead of an empty shell. Its instruments are
 * loaded alongside, so the page has its final height as soon as it is drawn.
 *
 * That second wait is a nicety, so it has a limit: an instrument that has not
 * arrived in INSTRUMENT_WAIT must not hold back the text. WidgetHost is then
 * created without it, waits for the same download and draws it when it comes
 * (its pending task makes the prerenderer wait too, so none is ever missing
 * from the static HTML).
 */
export const lessonResolver: ResolveFn<Lesson | null> = async (route) => {
  const content = inject(Content);
  const lang = isLang(route.data['lang']) ? route.data['lang'] : 'en';
  const { moduleSlug, lessonSlug } = route.params;
  const widgets = content.lessonBySlug(lang, moduleSlug, lessonSlug)?.lesson.widgets ?? [];

  let timer: ReturnType<typeof setTimeout> | undefined;
  const limit = new Promise<void>((resolve) => {
    timer = setTimeout(resolve, INSTRUMENT_WAIT);
  });
  try {
    const [lesson] = await Promise.all([
      content.loadLesson(lang, moduleSlug, lessonSlug),
      // One that fails to load must not take the lesson with it. WidgetHost
      // asks for it once more, but the browser remembers a failed module until
      // the page is reloaded (Chromium sends no second request), so what the
      // reader gets is WidgetHost's message in the instrument's place.
      Promise.race([Promise.allSettled(widgets.map(loadWidget)), limit]),
    ]);
    return lesson;
  } finally {
    clearTimeout(timer);
  }
};
