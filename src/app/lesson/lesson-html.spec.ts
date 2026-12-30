/// <reference types="node" />
import { readFileSync } from 'node:fs';
import {
  bareLessonRefs,
  countWords,
  firstMentions,
  headingIds,
  linkLessons,
  localAnchors,
  readingMinutes,
  renderMarkdown,
  renderSections,
  slugify,
} from '../../../tools/lesson-html.mjs';

describe('display formulas', () => {
  it('marks a paragraph that is one code span', () => {
    expect(renderMarkdown('`V = I × R`')).toBe('<p class="formula"><code>V = I × R</code></p>\n');
  });

  it.each([
    'The output is `9 V / 2 = 4.5 V`. Is it?',
    'So `V = I × R`',
    '`V = I × R`.',
    '`V` `I`',
    '**`V = I × R`**',
  ])('leaves %s inline', (markdown) => {
    expect(renderMarkdown(markdown)).not.toContain('formula');
  });

  // The bug this guards: `p > code:only-child` matched every sentence holding
  // one code span, because :only-child ignores text, and cut it in three.
  it('only the marked paragraphs are styled as display formulas', () => {
    const css = readFileSync('src/styles.scss', 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
    const selectors = [...css.matchAll(/([^{};]*\bcode\b[^{};]*)\{[^}]*display:\s*block/g)];
    expect(selectors.map((m) => m[1].trim())).toEqual(['.prose p.formula > code']);
    expect(css).not.toContain('only-child');
  });
});

describe('sections', () => {
  it('cuts at ## headings and gives each an id', () => {
    const sections = renderSections('Intro.\n\n## The law\n\nA.\n\n### Detail\n\nB.', headingIds());
    expect(sections).toHaveLength(2);
    expect(sections[0]).toEqual({ html: '<p>Intro.</p>\n' });
    expect(sections[1].heading).toEqual({ id: 'the-law', html: 'The law', text: 'The law' });
    expect(sections[1].html).toContain('<h3>Detail</h3>');
  });

  it('keeps a heading that has no text under it', () => {
    expect(renderSections('## Alone', headingIds())).toHaveLength(1);
  });

  it('gives plain text for the contents list', () => {
    const [section] = renderSections('## Where `θ` & *you* meet', headingIds());
    expect(section.heading?.text).toBe('Where θ & you meet');
  });

  it('makes readable ids in both languages', () => {
    expect(slugify('¿Cuánta potencia puede dar?')).toBe('cuanta-potencia-puede-dar');
    expect(slugify('Any two terminals: Thévenin')).toBe('any-two-terminals-thevenin');
    expect(slugify('θ')).toBe('section');
  });

  it('never repeats an id, or takes one the page uses', () => {
    const id = headingIds();
    expect([id('The law'), id('The law'), id('Sources'), id('Fuentes')]).toEqual([
      'the-law',
      'the-law-2',
      'sources-2',
      'fuentes-2',
    ]);
  });
});

describe('lesson links', () => {
  const published = new Map([
    ['00-03', { href: '/en/f/divider', title: 'The "divider" & load' }],
    ['00-05', { href: '/en/f/meter', title: 'Meter' }],
  ]);
  const link = (html: string) => linkLessons(html, (number) => published.get(number));

  it('links a published lesson, with its title', () => {
    expect(link('<p>See lesson 00-03.</p>')).toBe(
      '<p>See <a href="/en/f/divider" title="The &quot;divider&quot; &amp; load">lesson 00-03</a>.</p>',
    );
  });

  it.each(['Lesson 00-05', 'lección 00-05', 'Lección\n00-05'])('links %s', (text) => {
    expect(link(text)).toBe(`<a href="/en/f/meter" title="Meter">${text}</a>`);
  });

  it.each(['lessons 00-03, 00-05 and 01-09', 'lecciones 00-03 y 00-05'])(
    'links each published id in %s',
    (text) => {
      expect(link(text).match(/<a /g)).toHaveLength(2);
      expect(link(text).replace(/<[^>]+>/g, '')).toBe(text);
    },
  );

  it.each([
    'lesson 01-02',
    'on 00-03 volts',
    'lesson 00-03-01',
    '<code>lesson 00-03</code>',
    '<h3>After lesson 00-03</h3>',
    '<a href="/x">the <em>old</em> lesson 00-03</a>',
  ])('leaves %s alone', (html) => {
    expect(link(html)).toBe(html);
  });
});

describe('links to a heading on the same page', () => {
  it('get the page path, which <base href="/"> would drop', () => {
    expect(localAnchors(renderMarkdown('[x](#the-law)'), '/en/f/ohm', ['the-law'])).toBe(
      '<p><a href="/en/f/ohm#the-law">x</a></p>\n',
    );
  });

  it('fail when there is no such heading', () => {
    expect(() => localAnchors('<a href="#nope">x</a>', '/en/f/ohm', ['the-law'])).toThrow('#nope');
  });

  it('leave every other link alone', () => {
    const html = '<a href="/en/f/meter#x">a</a> <a href="https://x.org/#y">b</a>';
    expect(localAnchors(html, '/en/f/ohm', [])).toBe(html);
  });
});

describe('first mentions', () => {
  it('links a lesson once per section, and again in the next one', () => {
    const lookup = (number: string) => ({ href: `/${number}`, title: number });
    const html = 'lesson 00-03, lesson 00-05, Lesson 00-03';
    const links = (text: string) => [...text.matchAll(/href="\/([^"]+)"/g)].map((m) => m[1]);
    const section = firstMentions(lookup);
    expect(links(linkLessons(html, section))).toEqual(['00-03', '00-05']);
    expect(links(linkLessons(html, section))).toEqual([]);
    expect(links(linkLessons(html, firstMentions(lookup)))).toEqual(['00-03', '00-05']);
  });
});

describe('bare lesson references', () => {
  it.each([
    ['See lesson 05.', 'lesson 05'],
    ["Lesson 01's LED", 'Lesson 01'],
    ['la lección\n05', 'lección 05'],
    ['lessons 01 and 02', 'lessons 01'],
    ['lessons 00-03 and 05', 'lessons 00-03 and 05'],
    ['lecciones 00-01, 00-02 y 03', 'lecciones 00-01, 00-02 y 03'],
    ['lesson 00-03 and 05', 'lesson 00-03 and 05'],
    ['lección 00-03 y 05', 'lección 00-03 y 05'],
    ['lesson 00-03, 05', 'lesson 00-03, 05'],
  ])('finds %j', (source, text) => {
    expect(bareLessonRefs(source).map((ref) => ref.text)).toEqual([text]);
  });

  it('reports the line', () => {
    expect(bareLessonRefs('one\ntwo\nthree lesson\n05')).toEqual([{ line: 3, text: 'lesson 05' }]);
  });

  it.each([
    'lesson 00-05',
    'lessons 00-03, 00-05 and 01-02',
    'module 05',
    'In lesson 00-03, 12 V goes in',
    'lesson 00-03 and 10 kΩ',
    'this lesson has 12 steps',
    'In this lesson 12 V goes in',
    'En esta lección 10 kΩ es el valor',
    'lesson 00-03 and 0.5 V',
  ])('accepts %j', (source) => {
    expect(bareLessonRefs(source)).toEqual([]);
  });
});

describe('reading time', () => {
  it('counts prose, not directive lines or bare symbols', () => {
    const markdown = 'One two = three.\n\n::widget{type="divider"}\n\n:::key A title\nFour.\n:::';
    expect(countWords(markdown)).toBe(4);
  });

  it('is 180 words a minute plus two minutes per instrument', () => {
    expect(readingMinutes(1800, 0)).toBe(10);
    expect(readingMinutes(1800, 2)).toBe(14);
    expect(readingMinutes(10, 0)).toBe(1);
  });
});
