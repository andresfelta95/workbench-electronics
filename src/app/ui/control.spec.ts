import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { Control } from './control';

@Component({
  imports: [Control],
  template: `
    <app-control
      label="Load current"
      unit="A"
      [min]="1e-3"
      [max]="0.1"
      [log]="true"
      [(value)]="i"
    />
  `,
})
class ControlHost {
  readonly i = signal(5.2e-3);
}

async function render() {
  TestBed.configureTestingModule({ imports: [ControlHost], providers: [provideRouter([])] });
  const fixture = TestBed.createComponent(ControlHost);
  await fixture.whenStable();
  const root = fixture.nativeElement as HTMLElement;
  const box = root.querySelector<HTMLInputElement>('input[type=text]')!;
  const type = (text: string) => {
    box.value = text;
    box.dispatchEvent(new Event('input'));
  };
  const send = async (event: string) => {
    box.dispatchEvent(new Event(event));
    await fixture.whenStable();
  };
  return { fixture, host: fixture.componentInstance, box, type, send };
}

describe('app-control text box', () => {
  it('shows the formatted value after a commit that does not change it', async () => {
    const { host, box, type, send } = await render();
    expect(box.value).toBe('5.2 mA');
    // Twice: the second commit must not depend on the first.
    for (let n = 0; n < 2; n++) {
      type('5.2m');
      await send('change');
      expect(box.value).toBe('5.2 mA');
      expect(host.i()).toBe(5.2e-3);
    }
  });

  it('reverts text that is not a number, and keeps the value', async () => {
    const { host, box, type, send } = await render();
    for (const junk of ['abc', '', '-']) {
      type(junk);
      await send('change');
      expect(box.value, junk).toBe('5.2 mA');
      expect(host.i()).toBe(5.2e-3);
    }
  });

  it('takes a new value, and clamps one out of range even when already at the limit', async () => {
    const { host, box, type, send } = await render();
    type('20m');
    await send('change');
    expect([box.value, host.i()]).toEqual(['20 mA', 0.02]);
    for (let n = 0; n < 2; n++) {
      type('5');
      await send('change');
      expect([box.value, host.i()]).toEqual(['100 mA', 0.1]);
    }
  });

  it('shows the value on blur, and leaves the text alone before that', async () => {
    const { fixture, host, box, type, send } = await render();
    type('7');
    fixture.detectChanges();
    await fixture.whenStable();
    expect(box.value).toBe('7');
    expect(host.i()).toBe(5.2e-3);
    await send('blur');
    expect(box.value).toBe('5.2 mA');
  });

  it('follows a value set from outside', async () => {
    const { fixture, host, box } = await render();
    host.i.set(0.01);
    await fixture.whenStable();
    expect(box.value).toBe('10 mA');
  });

  it('takes micro typed as either character', async () => {
    const { host, box, type, send } = await render();
    for (const [text, shown] of [
      ['5000 \u00b5A', '5 mA'],
      ['6000 \u03bcA', '6 mA'],
    ]) {
      type(text);
      await send('change');
      expect(box.value).toBe(shown);
      expect(host.i()).toBe(parseFloat(shown) / 1000);
    }
  });

  it('asks phones for a keyboard with letters, and no automatic capitals', async () => {
    const { box } = await render();
    const attr = (name: string) => box.getAttribute(name);
    expect(['inputmode', 'autocapitalize', 'autocorrect', 'spellcheck'].map(attr)).toEqual([
      'text',
      'off',
      'off',
      'false',
    ]);
  });
});
