import type { WidgetType } from '../lesson/widget-registry';

export type Lang = 'en' | 'es';

export const LANGS: readonly Lang[] = ['en', 'es'] as const;

export function isLang(value: unknown): value is Lang {
  return value === 'en' || value === 'es';
}

/** A block of rendered prose. A block that opens a section carries its heading
 *  separately, so the template can give it an id (innerHTML drops ids). */
export interface HtmlBlock {
  kind: 'html';
  heading?: { id: string; html: string };
  html: string;
}

/** An interactive instrument or a figure, resolved through the widget registry. */
export interface WidgetBlock {
  kind: 'widget';
  type: WidgetType;
  props: Record<string, string>;
}

/** An aside: note, warning, key idea, or an electrical-safety warning. */
export interface CalloutBlock {
  kind: 'callout';
  tone: 'note' | 'warning' | 'key' | 'safety';
  title: string;
  html: string;
}

export type LessonBlock = HtmlBlock | WidgetBlock | CalloutBlock;

/** Bibliography section, as in docs/BIBLIOGRAPHY.md §1–§6. */
export type ReferenceSection = 'textbook' | 'note' | 'standard' | 'datasheet' | 'web' | 'es';

/** One entry of content/bibliography.yaml, resolved at build time. */
export interface BibEntry {
  id: string;
  section: ReferenceSection;
  /** Already formatted, e.g. "Horowitz, P.; Hill, W." */
  authors?: string;
  title: string;
  /**
   * Resolved at build time: the entry's `titleStyle:` if set, otherwise
   * italic for textbook/standard/datasheet/es and quoted for note/web.
   */
  titleStyle: 'italic' | 'quoted';
  /** Journal, series or report number. */
  container?: string;
  edition?: string;
  publisher?: string;
  year?: string;
  /** ISBN, DOI or document number, with its label. */
  identifier?: string;
  url?: string;
  /** Language the work is written in. */
  lang: Lang;
}

/** A source a lesson cites, with the lesson's own note about why. */
export interface LessonReference extends BibEntry {
  /** In the lesson's language. */
  note?: string;
  /** Spanish-language alternate edition; only present on ES lessons. */
  es?: BibEntry;
}

/** A section heading, for "On this page". `id` is its anchor. */
export interface LessonHeading {
  id: string;
  text: string;
}

/** Lesson metadata as it appears in the in-bundle curriculum index. */
export interface LessonMeta {
  id: string;
  /** The number the prose and the UI use: module, then lesson, "00-03". */
  number: string;
  slug: string;
  title: string;
  summary: string;
  /** Computed at build from the EN text and the instruments. */
  minutes: number;
  /** Types of the instruments and figures on the page, without repeats. */
  widgets: WidgetType[];
}

/** A full lesson, fetched on demand from public/content/. */
export interface Lesson extends LessonMeta {
  lang: Lang;
  moduleId: string;
  moduleSlug: string;
  moduleTitle: string;
  /** The body's `##` headings, in order; Sources is added by the page. */
  headings: LessonHeading[];
  blocks: LessonBlock[];
  /** "Sources and further reading", in front-matter order; may be empty. */
  references: LessonReference[];
}

export interface ModuleMeta {
  id: string;
  number: string;
  slug: string;
  title: string;
  summary: string;
  intro: string;
  lessons: LessonMeta[];
}

export interface Curriculum {
  lang: Lang;
  modules: ModuleMeta[];
}
