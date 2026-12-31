/// <reference types="node" />
import { readFileSync } from 'node:fs';

// The theme switch is the inline script of index.html, so that it works before
// the app starts and without it. This runs that script on a page of its own.
const script = /<script>([\s\S]*?)<\/script>/.exec(readFileSync('src/index.html', 'utf8'))![1];

describe('the theme switch in index.html', () => {
  function open(systemDark: boolean, storage: Pick<Storage, 'getItem' | 'setItem'>) {
    const page = document.implementation.createHTMLDocument();
    page.body.innerHTML = '<button data-theme-toggle><svg></svg></button><a>else</a>';
    const matchMedia = () => ({ matches: systemDark });
    new Function('document', 'localStorage', 'matchMedia', script)(page, storage, matchMedia);
    return {
      theme: () => page.documentElement.getAttribute('data-theme'),
      click: (selector: string) =>
        page.querySelector(selector)!.dispatchEvent(new MouseEvent('click', { bubbles: true })),
    };
  }

  function store(saved: string | null) {
    return { getItem: () => saved, setItem: vi.fn() };
  }

  it('applies a saved choice and nothing else', () => {
    expect(open(false, store('dark')).theme()).toBe('dark');
    expect(open(true, store('light')).theme()).toBe('light');
    expect(open(true, store(null)).theme()).toBeNull();
    expect(open(true, store('blue')).theme()).toBeNull();
  });

  it('switches to the opposite of what is on screen, once per click, and saves it', () => {
    for (const [systemDark, saved, first, second] of [
      [false, null, 'dark', 'light'],
      [true, null, 'light', 'dark'],
      [true, 'light', 'dark', 'light'],
    ] as const) {
      const storage = store(saved);
      const page = open(systemDark, storage);
      page.click('svg');
      expect(page.theme()).toBe(first);
      page.click('button');
      expect(page.theme()).toBe(second);
      expect(storage.setItem.mock.calls).toEqual([
        ['wb-theme', first],
        ['wb-theme', second],
      ]);
    }
  });

  it('leaves other clicks alone', () => {
    const page = open(false, store(null));
    page.click('a');
    expect(page.theme()).toBeNull();
  });

  // Such a click comes from a script. What a listener throws is only logged, so
  // this calls the listener itself.
  it('ignores a click on something that is not an element', () => {
    const add = vi.spyOn(Document.prototype, 'addEventListener');
    const page = open(false, store(null));
    const listener = add.mock.calls.find(([type]) => type === 'click')![1] as (e: object) => void;
    add.mockRestore();
    for (const target of [document, document.createTextNode('text')]) {
      expect(() => listener({ target })).not.toThrow();
    }
    expect(page.theme()).toBeNull();
  });

  it('still switches when storage is blocked', () => {
    const blocked = () => {
      throw new Error('blocked');
    };
    const page = open(false, { getItem: blocked, setItem: blocked });
    page.click('button');
    expect(page.theme()).toBe('dark');
  });
});
