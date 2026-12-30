/** Types for the unit tests; the implementation is lesson-html.mjs. */
export interface Section {
  heading?: { id: string; html: string; text: string };
  html: string;
}
export function renderMarkdown(markdown: string): string;
export function renderSections(markdown: string, uniqueId: (text: string) => string): Section[];
export function headingIds(): (text: string) => string;
export function slugify(text: string): string;
export function linkLessons(
  html: string,
  lookup: (number: string) => { href: string; title: string } | undefined,
): string;
export function localAnchors(html: string, path: string, ids: string[], where?: string): string;
export function firstMentions<T>(
  lookup: (number: string) => T | undefined,
): (number: string) => T | undefined;
export function bareLessonRefs(source: string): { line: number; text: string }[];
export function countWords(markdown: string): number;
export function readingMinutes(words: number, instruments: number): number;
