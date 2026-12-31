import type { Type } from '@angular/core';

/**
 * Every interactive instrument, and every figure (see FIGURES), the lesson
 * prose can reference with `::widget{type="…"}`. Each entry is a dynamic
 * import, so a lesson only ever downloads the ones it actually uses.
 *
 * Every type also needs a name readers see, in `instruments` in i18n/ui.ts;
 * the build fails until both languages have one.
 */
export const WIDGETS = {
  'cap-holdup': () => import('../widgets/cap-holdup/cap-holdup').then((m) => m.CapHoldupWidget),
  'ohm-law': () => import('../widgets/ohm-law/ohm-law').then((m) => m.OhmLawWidget),
  'resistor-network': () =>
    import('../widgets/resistor-network/resistor-network').then((m) => m.ResistorNetworkWidget),
  'datasheet-figure': () =>
    import('../widgets/datasheet-figure/datasheet-figure').then((m) => m.DatasheetFigure),
  divider: () => import('../widgets/divider/divider').then((m) => m.DividerWidget),
  'inductor-derating': () =>
    import('../widgets/inductor-derating/inductor-derating').then((m) => m.InductorDeratingWidget),
  kirchhoff: () => import('../widgets/kirchhoff/kirchhoff').then((m) => m.KirchhoffWidget),
  'meter-loading': () =>
    import('../widgets/meter-loading/meter-loading').then((m) => m.MeterLoadingWidget),
  'mlcc-derating': () =>
    import('../widgets/mlcc-derating/mlcc-derating').then((m) => m.MlccDeratingWidget),
  'power-dissipation': () =>
    import('../widgets/power-dissipation/power-dissipation').then((m) => m.PowerDissipationWidget),
  thevenin: () => import('../widgets/thevenin/thevenin').then((m) => m.TheveninWidget),
  'tolerance-spread': () =>
    import('../widgets/tolerance-spread/tolerance-spread').then((m) => m.ToleranceSpreadWidget),
} satisfies Record<string, () => Promise<Type<unknown>>>;

export type WidgetType = keyof typeof WIDGETS;

/**
 * The types that only show something. They are captioned "Figure" instead of
 * "Interactive", and are left out wherever a lesson's instruments are named or
 * counted (the module page, and the reading time: tools/widget-props.mjs reads
 * this list too).
 */
export const FIGURES: readonly WidgetType[] = ['datasheet-figure'];

export function isFigure(type: WidgetType): boolean {
  return FIGURES.includes(type);
}

const loaded = new Map<WidgetType, Type<unknown>>();

/** Loads a widget's component, once. */
export async function loadWidget(type: WidgetType): Promise<Type<unknown>> {
  const component = loaded.get(type) ?? (await WIDGETS[type]());
  loaded.set(type, component);
  return component;
}

/** The component if it is already here, for creating it without a wait. */
export function loadedWidget(type: WidgetType): Type<unknown> | undefined {
  return loaded.get(type);
}
