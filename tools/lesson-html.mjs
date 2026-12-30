/**
 * The pure text steps of the content pipeline: Markdown to HTML, and the
 * numbers and anchors derived from a lesson. No file access, so the unit tests
 * (src/app/lesson/lesson-html.spec.ts) run the same code the build runs.
 */
import { Marked } from 'marked';
import { fenceStep } from './widget-props.mjs';

const marked = new Marked({
  gfm: true,
  breaks: false,
  renderer: {
    /**
     * A paragraph that is one code span and nothing else, not even a full
     * stop, is a display formula. CSS cannot make this call: `:only-child`
     * ignores text nodes, so it also matches a sentence with one inline code.
     */
    paragraph({ tokens }) {
      const formula = tokens.length === 1 && tokens[0].type === 'codespan';
      return `<p${formula ? ' class="formula"' : ''}>${this.parser.parseInline(tokens)}</p>\n`;
    },
  },
});

export function renderMarkdown(markdown) {
  return marked.parse(markdown);
}

/**
 * Renders Markdown cut at its `##` headings: `[{ heading?: { id, html, text },
 * html }]`. Headings come out as data rather than inside the HTML because
 * Angular's sanitiser drops `id` from anything bound through `innerHTML`.
 * `uniqueId` comes from `headingIds()`, one per lesson.
 */
export function renderSections(markdown, uniqueId) {
  const sections = [];
  let heading;
  let run = [];
  const close = () => {
    const html = marked.parser(run);
    if (heading || html.trim()) sections.push({ ...(heading && { heading }), html });
    run = [];
  };
  for (const token of marked.lexer(markdown)) {
    if (token.type === 'heading' && token.depth === 2) {
      close();
      const html = marked.Parser.parseInline(token.tokens, marked.defaults);
      const text = plainText(html);
      heading = { id: uniqueId(text), html, text };
    } else {
      run.push(token);
    }
  }
  close();
  return sections;
}

const ENTITIES = { '&amp;': '&', '&lt;': '<', '&gt;': '>', '&quot;': '"', '&#39;': "'" };

function plainText(html) {
  return html
    .replace(/<[^>]+>/g, '')
    .replace(/&(?:amp|lt|gt|quot|#39);/g, (entity) => ENTITIES[entity])
    .trim();
}

function escapeAttr(text) {
  return text
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

/** "¿Cuánta potencia puede dar?" -> "cuanta-potencia-puede-dar" */
export function slugify(text) {
  return (
    text
      .normalize('NFD')
      .replace(/\p{M}/gu, '')
      .toLowerCase()
      .replace(/['’]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '') || 'section'
  );
}

/** Ids the page itself uses: <main> and the Sources heading in each language. */
export const SOURCES_IDS = { en: 'sources', es: 'fuentes' };
const RESERVED_IDS = ['main', ...Object.values(SOURCES_IDS)];

/** One lesson's id maker: a repeated heading gets -2, -3, … */
export function headingIds() {
  const used = new Set(RESERVED_IDS);
  return (text) => {
    const base = slugify(text);
    let id = base;
    for (let n = 2; used.has(id); n++) id = `${base}-${n}`;
    used.add(id);
    return id;
  };
}

/** Elements whose text never gets a lesson link. */
const NO_LINKS_IN = /^(?:a|code|pre|h[1-6])$/;
const LESSON_ID = String.raw`\d{2}-\d{2}(?![\d-])`;
const LESSON_REF_RE = new RegExp(
  String.raw`(?<![\p{L}\p{N}-])((?:lessons?|lecci[oó]n(?:es)?)\s+)(${LESSON_ID})` +
    // "lessons 00-03, 00-05 and 00-07"
    String.raw`((?:(?:\s*,\s*(?:(?:and|or|y|o)\s+)?|\s+(?:and|or|to|y|o|a)\s+)${LESSON_ID})*)`,
  'giu',
);

/**
 * Turns "lesson 00-03" and "lección 00-03" into links. `lookup(id)` returns
 * `{ href, title }` for a published lesson and undefined for any other, which
 * stays plain text.
 */
export function linkLessons(html, lookup) {
  const link = (id, text) => {
    const target = lookup(id);
    return target
      ? `<a href="${escapeAttr(target.href)}" title="${escapeAttr(target.title)}">${text}</a>`
      : text;
  };
  let skip = 0;
  return html
    .split(/(<[^>]+>)/)
    .map((part) => {
      const tag = /^<(\/?)([a-z][a-z0-9]*)/i.exec(part);
      if (tag) {
        if (NO_LINKS_IN.test(tag[2].toLowerCase())) skip += tag[1] ? -1 : 1;
        return part;
      }
      if (skip > 0) return part;
      return part.replace(
        LESSON_REF_RE,
        (_, word, id, rest) =>
          link(id, word + id) + rest.replace(/\d{2}-\d{2}/g, (other) => link(other, other)),
      );
    })
    .join('');
}

/**
 * Points `[text](#heading)` at the lesson's own path. A bare fragment would
 * resolve against `<base href="/">` and leave the page. `ids` are the page's
 * anchors; a link to anything else throws.
 */
export function localAnchors(html, path, ids, where = 'link') {
  return html.replace(/(<a\b[^>]*?\shref=")#([^"]*)"/g, (_, before, id) => {
    if (!ids.includes(id)) {
      throw new Error(
        `${where}: "#${id}" is not a heading on this page; it has: ${ids.join(', ') || 'none'}`,
      );
    }
    return `${before}${path}#${id}"`;
  });
}

/**
 * Wraps a `linkLessons` lookup so each lesson is found only once. Take a new
 * one per section: a page that leans on one lesson then links it where the
 * reader first needs it, not twenty times over.
 */
export function firstMentions(lookup) {
  const seen = new Set();
  return (id) => {
    if (seen.has(id)) return undefined;
    seen.add(id);
    return lookup(id);
  };
}

/**
 * A lesson named without its module: "lesson 05", "lessons 00-03 and 05". The
 * leading zero is what tells it from a quantity ("in this lesson 12 V goes
 * in"), so a bare "lesson 12" gets through; no module is planned that long.
 */
const BARE_REF_RE = new RegExp(
  String.raw`(?<![\p{L}\p{N}-])(?:lessons?|lecci[oó]n(?:es)?)\s+` +
    String.raw`(?:${LESSON_ID}(?:\s*,\s*(?:(?:and|or|y|o)\s+)?|\s+(?:and|or|to|y|o|a)\s+))*` +
    String.raw`0\d(?![\d-])`,
  'giu',
);

/** Every such reference in a source file, as `[{ line, text }]`. */
export function bareLessonRefs(source) {
  return [...source.matchAll(BARE_REF_RE)].map((match) => ({
    line: source.slice(0, match.index).split('\n').length,
    text: match[0].replace(/\s+/g, ' '),
  }));
}

const WORDS_PER_MINUTE = 180;
const MINUTES_PER_INSTRUMENT = 2;

/** Words of prose in a lesson body: directive lines (`::widget`, `:::`) do not count. */
export function countWords(markdown) {
  let fence = null;
  let words = 0;
  for (const line of markdown.split(/\r?\n/)) {
    const wasFenced = fence;
    fence = fenceStep(line, fence);
    if (!wasFenced && !fence && /^\s*::/.test(line)) continue;
    words += line.split(/\s+/).filter((word) => /[\p{L}\p{N}]/u.test(word)).length;
  }
  return words;
}

export function readingMinutes(words, instruments) {
  return Math.max(1, Math.round(words / WORDS_PER_MINUTE + MINUTES_PER_INSTRUMENT * instruments));
}
