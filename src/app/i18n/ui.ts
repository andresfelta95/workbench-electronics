import type { Lang } from '../core/content.types';
import type { CountForms } from '../core/format';
import type { WidgetType } from '../lesson/widget-registry';

/** Every string in the chrome. Lesson prose lives in content/, not here. */
export interface UiStrings {
  siteName: string;
  tagline: string;
  htmlTitleSuffix: string;
  nav: {
    curriculum: string;
    skipToContent: string;
    menu: string;
  };
  home: {
    eyebrow: string;
    heading: string;
    lede: string;
    startCta: string;
    curriculumCta: string;
    /** `{n}` is the number of published lessons in the whole course. */
    status: CountForms;
    /** Beside the working instrument in the hero. */
    tryHeading: string;
    tryBody: string;
    freeHeading: string;
    freeBody: string;
    pathHeading: string;
    pathLede: string;
    /** `{n}` is the number of published lessons in one module. */
    lessonsReady: CountForms;
    beingWritten: string;
    principleHeading: string;
    principles: { title: string; body: string }[];
  };
  module: {
    label: string;
    lessons: string;
    noLessonsYet: string;
    noLessonsBody: string;
    backToCurriculum: string;
  };
  /** What readers call each instrument and figure, keyed by its `::widget` type. */
  instruments: Record<WidgetType, string>;
  lesson: {
    /** Before the lesson's number: "Lesson 00-03". */
    label: string;
    minutes: string;
    previous: string;
    next: string;
    onThisPage: string;
    interactive: string;
    /** In place of `interactive` for the types in FIGURES (widget-registry.ts). */
    figure: string;
    /** Heading of the per-lesson bibliography block. */
    sources: string;
    /** That heading's anchor. The build keeps it free of other headings
     *  (RESERVED_IDS in tools/lesson-html.mjs). */
    sourcesId: string;
    /** Prefix for an entry's Spanish-language edition (shown on ES pages). */
    inSpanish: string;
  };
  callout: Record<'note' | 'warning' | 'key' | 'safety', string>;
  widget: {
    reset: string;
    unavailable: string;
    figureUnavailable: string;
    total: string;
    current: string;
    voltage: string;
    resistance: string;
    power: string;
    solveFor: string;
    add: string;
    remove: string;
    series: string;
    parallel: string;
    supply: string;
    branch: string;
    equivalent: string;
    arrangement: string;
    load: string;
    noLoad: string;
    /** R2 ∥ RL in words, for the loaded divider's spoken formula. */
    r2ParallelLoad: string;
    output: string;
    idealOutput: string;
    error: string;
    outputImpedance: string;
    drawnCurrent: string;
    wasted: string;
    exactValue: string;
    /** Kirchhoff instrument. The formulas themselves are built in the widget. */
    kirchhoffSpoken: string;
    kirchhoffCircuit: string;
    nodeVoltage: string;
    /** Direction words, composed as "<from> V1 <to> A". */
    from: string;
    to: string;
    ground: string;
    noCurrent: string;
    delivering: string;
    absorbing: string;
    noPower: string;
    kcl: string;
    kvlLeft: string;
    kvlRight: string;
    currentIn: string;
    currentOut: string;
    signConvention: string;
    /** Meter-loading instrument. */
    measure: string;
    inputResistance: string;
    range: string;
    reading: string;
    trueValue: string;
    withoutMeter: string;
    burdenVoltage: string;
    acrossMeter: string;
    overRange: string;
    meterVoltageSpoken: string;
    meterCurrentSpoken: string;
    /** The drawings' spoken descriptions. `{name}` placeholders are filled
     *  with formatted values by the widget. */
    meterVoltageCircuitSpoken: string;
    meterCurrentCircuitSpoken: string;
    /** Power-dissipation instrument. */
    resistor: string;
    ambientTemperature: string;
    temperatureRise: string;
    surfaceTemperature: string;
    ratingUsed: string;
    /** `{rating}` is the derated rating, `{ambient}` the air temperature. */
    ratingOf: string;
    /** `{current}` is the formatted current. */
    currentThrough: string;
    canBurn: string;
    midBody: string;
    aboveMax: string;
    noMakerData: string;
    heatSpoken: string;
    heatCircuitSpoken: string;
    heatOverSpoken: string;
    /** Added to heatCircuitSpoken when the power is past the derated rating. */
    heatDeratedSpoken: string;
    /** Added to heatCircuitSpoken when the surface is above 155 °C. */
    heatAboveMaxSpoken: string;
    /** Thévenin instrument (real sources). */
    source: string;
    custom: string;
    dividerKey: string;
    openCircuitVoltage: string;
    internalResistance: string;
    terminalVoltage: string;
    loadPower: string;
    heatInside: string;
    heatInDivider: string;
    openCircuit: string;
    /** `{drop}` is the voltage lost inside the source. */
    lostInside: string;
    /** `{isc}` is the computed short-circuit current. */
    shortCircuitComputed: string;
    /** `{fraction}` of the maximum power `{pmax}`. */
    ofMaximum: string;
    efficiencyNote: string;
    noLoadNote: string;
    /** The plot's peak label; `{pmax}` is the maximum power. */
    curvePeak: string;
    sourceSpoken: string;
    dividerSourceSpoken: string;
    sourceCircuitSpoken: string;
    sourceOpenSpoken: string;
    /** Added to sourceCircuitSpoken when the heat inside exceeds the load power. */
    sourceHeatSpoken: string;
    dividerCircuitSpoken: string;
    dividerOpenSpoken: string;
    curveSpoken: string;
    curveOpenSpoken: string;
    sourceNameAaSpoken: string;
    sourceName9vSpoken: string;
    sourceNameNimhSpoken: string;
    sourceNameCr2032Spoken: string;
    sourceNameCustomSpoken: string;
    /** Tolerance-spread instrument. The 5 % / 1 % key labels come from
     *  formatPercent, not from here. */
    tolerance: string;
    assumedShape: string;
    shapeBell: string;
    shapeFlat: string;
    newBatch: string;
    nominal: string;
    exactParts: string;
    worstCase: string;
    /** A readout note's range; `{low}` and `{high}` are formatted voltages. */
    rangeTo: string;
    ninetyFiveOfBuilds: string;
    /** `{n}` is the number of simulated builds. */
    furthestOf: string;
    /** `{v}` is the furthest build's voltage, `{k}` the batch number. */
    furthestNote: string;
    /** The histogram's label above the dashed worst-case rules. */
    worstCaseBand: string;
    toleranceSpreadSpoken: string;
    toleranceCircuitSpoken: string;
    histogramSpoken: string;
    shapeBellSpoken: string;
    shapeFlatSpoken: string;
    /** Announced (aria-live) only when New batch is pressed. */
    newBatchSpoken: string;
    /** Capacitor hold-up instrument. */
    capacitance: string;
    loadCurrent: string;
    resetThreshold: string;
    /** Over the gap in the drawing where the supply was connected. */
    supplyLost: string;
    holdupTime: string;
    /** `{supply}` and `{threshold}` are voltages. */
    fromSupplyTo: string;
    voltageFallsAt: string;
    chargeUsed: string;
    /** `{share}` of the stored charge `{total}`. */
    shareOfTotal: string;
    timeToSave: string;
    /** `{n}` is the number of bytes. */
    bytesSaved: string;
    bytesLost: string;
    /** `{tol}` is the capacitor's tolerance, unsigned. */
    lowPartFails: string;
    /** The plot's label on the dashed threshold line. */
    resetAt: string;
    holdupSpoken: string;
    holdupCircuitSpoken: string;
    /** One of these three verdicts follows holdupCircuitSpoken. */
    holdupSavedSpoken: string;
    holdupMarginSpoken: string;
    holdupLostSpoken: string;
    holdupCurveSpoken: string;
    /** MLCC derating instrument. The size keys (0805…) are codes, not words. */
    partSize: string;
    dcVoltage: string;
    capacitanceLeft: string;
    /** `{v}` is the DC voltage. */
    atVoltage: string;
    /** No value in this label: readout labels are set in capitals, and a
     *  capital µ looks like the M of mega. Short in Spanish, so the reading
     *  does not grow a line when its note becomes lessThanHalf. */
    ofNominalValue: string;
    lessThanHalf: string;
    typicalValue: string;
    /** The plot's label on the dashed line at the nominal value, `{c}`. */
    nominalMark: string;
    deratingSpoken: string;
    deratingCircuitSpoken: string;
    deratingCurveSpoken: string;
    /** Inductor derating instrument. */
    core: string;
    ferrite: string;
    composite: string;
    dcCurrent: string;
    /** Left of `= I² · DCR` on the nameplate. */
    heatSymbol: string;
    inductance: string;
    /** `{p}` is the share left of the nominal value `{total}`. */
    shareOf: string;
    pastMakersCurve: string;
    heatInWire: string;
    /** `{dcr}` is the resistance of the wire. */
    dcrUpTo: string;
    saturationLimit: string;
    /** `{p}` is the drop in inductance that defines Isat. */
    lessInductance: string;
    heatingLimit: string;
    fortyHotter: string;
    /** `{note}` is lessInductance or fortyHotter. */
    limitReached: string;
    inductorSpoken: string;
    coreFerriteSpoken: string;
    coreCompositeSpoken: string;
    inductorCircuitSpoken: string;
    /** One of these two follows inductorCircuitSpoken… */
    inductorLeftSpoken: string;
    inductorPastCurveSpoken: string;
    /** …and then one of these four verdicts. */
    inductorUnderSpoken: string;
    inductorSaturatedSpoken: string;
    inductorHotSpoken: string;
    inductorBothSpoken: string;
    inductorCurveSpoken: string;
    inductorCurvePastSpoken: string;
    /** Example datasheet (a figure). The nameplate in two runs, and spoken. */
    exampleDatasheet: string;
    notARealPart: string;
    datasheetSpoken: string;
    /** `{c}` is the nominal value, `{v}` the rated voltage. */
    examplePart: string;
    electricalCharacteristics: string;
    parameter: string;
    /** Over the Min, Typ and Max columns. */
    value: string;
    min: string;
    typ: string;
    max: string;
    ratedVoltage: string;
    changeWithTemperature: string;
    /** `{low}` and `{high}` are temperatures. */
    temperatureRange: string;
    /** Spoken for the dash in an empty cell. */
    notGiven: string;
    /** Spoken before the letter of a mark. */
    mark: string;
    typicalNote: string;
    biasNote: string;
    figureOne: string;
    /** `{v0}`, `{v12}` and `{v16}` are voltages, `{c0}`… the capacitance there. */
    exampleCurveSpoken: string;
    /** Over the key, one line for each mark. */
    fiveMarks: string;
    markA: string;
    markB: string;
    markC: string;
    markD: string;
    markE: string;
  };
  theme: { toggle: string };
  langSwitch: { other: string };
  notFound: { heading: string; body: string; cta: string };
  /** Shown when a script file of the page failed to download. */
  loadFailed: { message: string; reload: string };
  footer: { built: string; source: string; license: string; free: string };
}

const en: UiStrings = {
  siteName: 'Workbench',
  tagline: 'Interactive electronics, from Ohm’s law to your own circuit board',
  htmlTitleSuffix: 'Workbench',
  nav: {
    curriculum: 'Curriculum',
    skipToContent: 'Skip to content',
    menu: 'Menu',
  },
  home: {
    eyebrow: 'Interactive electronics course',
    heading: 'Change a circuit and see what happens.',
    lede: 'An electronics course for beginners. It starts with what voltage is, and the plan ends with a circuit board you design yourself. Most lessons have a working instrument: you change a value, and the circuit responds.',
    startCta: 'Start with Ohm’s law',
    curriculumCta: 'See the whole path',
    status: {
      one: '{n} lesson is ready. More are being written.',
      other: '{n} lessons are ready. More are being written.',
    },
    tryHeading: 'Try one now',
    tryBody:
      'A 9 V supply pushes current through one resistor, R. Move the resistance down and watch the current go up. The first lesson explains why.',
    freeHeading: 'All of it is free',
    freeBody: 'There is no paid tier and there never will be. You do not need an account.',
    pathHeading: 'The path',
    pathLede:
      'Twelve modules, in order. Each one uses what the earlier ones taught, so start at 00 if you are new.',
    lessonsReady: { one: '{n} lesson ready', other: '{n} lessons ready' },
    beingWritten: 'being written',
    principleHeading: 'What you will find in a lesson',
    principles: [
      {
        title: 'Instruments you operate',
        body: 'The lessons that are ready let you load a voltage divider, put a multimeter into a circuit, heat up a resistor and draw current from a battery. Move a slider or type a value, and the readings follow.',
      },
      {
        title: 'Circuits drawn live',
        body: 'Each instrument draws its circuit with the values you set. In most of them, moving dashes show where current flows, and they speed up when there is more of it.',
      },
      {
        title: 'Written for beginners',
        body: 'You do not need to know any electronics words: each one is explained where it first appears. To try things at your own table, get a breadboard (a board you push parts into, with no soldering) and a cheap multimeter.',
      },
    ],
  },
  module: {
    label: 'Module',
    lessons: 'Lessons',
    noLessonsYet: 'Being written',
    noLessonsBody:
      'This module is planned, but none of its lessons is ready yet. The list of all modules shows which ones you can read now.',
    backToCurriculum: 'All modules',
  },
  instruments: {
    'cap-holdup': 'Capacitor hold-up time',
    'ohm-law': 'Ohm’s law',
    'resistor-network': 'Series and parallel',
    'datasheet-figure': 'Example datasheet',
    divider: 'Voltage divider',
    kirchhoff: 'Kirchhoff’s laws',
    'inductor-derating': 'Inductor current limits',
    'meter-loading': 'Meter loading',
    'mlcc-derating': 'Ceramic capacitor under DC voltage',
    'power-dissipation': 'Resistor power and heat',
    thevenin: 'Real source and load',
    'tolerance-spread': 'Tolerance spread',
  },
  lesson: {
    label: 'Lesson',
    minutes: 'min',
    previous: 'Previous',
    next: 'Next',
    onThisPage: 'On this page',
    interactive: 'Interactive',
    figure: 'Figure',
    sources: 'Sources and further reading',
    sourcesId: 'sources',
    inSpanish: 'In Spanish:',
  },
  callout: {
    note: 'Note',
    warning: 'Watch out',
    key: 'Key idea',
    safety: 'Safety',
  },
  widget: {
    reset: 'Reset',
    unavailable: 'This instrument failed to load.',
    figureUnavailable: 'This figure failed to load.',
    total: 'Total',
    current: 'Current',
    voltage: 'Voltage',
    resistance: 'Resistance',
    power: 'Power',
    solveFor: 'Solve for',
    add: 'Add resistor',
    remove: 'Remove',
    series: 'Series',
    parallel: 'Parallel',
    supply: 'Supply',
    branch: 'Branch',
    equivalent: 'Equivalent resistance',
    arrangement: 'Arrangement',
    load: 'Load',
    noLoad: 'None',
    r2ParallelLoad: 'R2 in parallel with RL',
    output: 'Output',
    idealOutput: 'Unloaded',
    error: 'Error',
    outputImpedance: 'Output impedance',
    drawnCurrent: 'Load current',
    wasted: 'Wasted in the divider',
    exactValue: 'exact value',
    kirchhoffSpoken:
      'Currents into a node add up to zero, and voltages around a loop add up to zero',
    kirchhoffCircuit:
      'V1 through R1 and V2 through R3 both feed node A, and R2 runs from A to ground.',
    nodeVoltage: 'Voltage at A',
    from: 'from',
    to: 'to',
    ground: 'ground',
    noCurrent: 'no current',
    delivering: 'delivering',
    absorbing: 'absorbing (being charged)',
    noPower: 'neither (no power)',
    kcl: 'KCL at A',
    kvlLeft: 'KVL left loop',
    kvlRight: 'KVL right loop',
    currentIn: 'in',
    currentOut: 'out',
    signConvention:
      'Signs: I1 and I3 count positive flowing into A, I2 flowing from A to ground. Power counts positive when current leaves a source by its + terminal (delivering) and negative when current is forced in there (absorbing). The arrows show the real direction.',
    measure: 'Measure',
    inputResistance: 'Input resistance',
    range: 'Range',
    reading: 'Reading',
    trueValue: 'True value',
    withoutMeter: 'without the meter',
    burdenVoltage: 'Burden voltage',
    acrossMeter: 'across the meter',
    overRange: 'over 400 mA: use the A range',
    meterVoltageSpoken: 'Reading = true voltage × Rin / (Zout + Rin)',
    meterCurrentSpoken: 'Reading = true current × RL / (RL + Rm)',
    meterVoltageCircuitSpoken:
      'A {vin} supply feeds R1, {r1}, and R2, {r2}, in series. A voltmeter with {rin} input resistance is connected across R2 and reads {reading}. Without the meter, R2 has {trueValue}.',
    meterCurrentCircuitSpoken:
      'A {vin} supply drives a current through the ammeter, on its {range} range ({rm}), and a {rload} load in one loop. It reads {reading}; without the meter, {trueValue} flows.',
    resistor: 'Resistor',
    ambientTemperature: 'Ambient temperature',
    temperatureRise: 'Temperature rise',
    surfaceTemperature: 'Surface temperature',
    ratingUsed: 'Rating used',
    ratingOf: 'of {rating} at {ambient}',
    currentThrough: '{current} through R',
    canBurn: 'can burn skin',
    midBody: 'middle of the body',
    aboveMax: 'above the part’s 155 °C limit',
    noMakerData: 'past its rating: no maker data',
    heatSpoken: 'Surface temperature = ambient temperature + power × thermal resistance',
    heatCircuitSpoken:
      'A {vin} supply drives {current} through R, {r}, a {rating} resistor in {ambient} air. It turns {power} into heat, {used} of its rating at this temperature, and its surface sits about {rise} above the air, at about {surface}.',
    heatOverSpoken:
      'A {vin} supply drives {current} through R, {r}, a {rating} resistor in {ambient} air. It turns {power} into heat, {used} of its rating at this temperature. That is past its rating, where the maker gives no temperature figure.',
    heatDeratedSpoken: 'That is past its derated rating of {ratedNow} at {ambient}.',
    heatAboveMaxSpoken: 'Its surface is above the part’s 155 °C limit.',
    source: 'Source',
    custom: 'Custom',
    dividerKey: 'Divider',
    openCircuitVoltage: 'Open-circuit voltage',
    internalResistance: 'Internal resistance',
    terminalVoltage: 'Terminal voltage',
    loadPower: 'Load power',
    heatInside: 'Heat inside',
    heatInDivider: 'Heat in R1 and R2',
    openCircuit: 'open circuit',
    lostInside: '{drop} lost inside',
    shortCircuitComputed: 'short circuit: {isc} (computed)',
    ofMaximum: '{fraction} of its {pmax} maximum',
    efficiencyNote: 'efficiency {efficiency}',
    noLoadNote: 'no load',
    curvePeak: 'max {pmax}',
    sourceSpoken: 'Terminal voltage = open-circuit voltage − current × internal resistance',
    dividerSourceSpoken: 'Output voltage = Thévenin voltage − current × Thévenin resistance',
    sourceCircuitSpoken:
      'Inside the dashed box, the {sourceName} is drawn as an ideal {voc} source in series with its internal resistance, {rint}. A {rload} load across its terminals has {v} across it and {i} through it. The load takes {p}, and {heat} turns to heat inside the battery.',
    sourceOpenSpoken:
      'Inside the dashed box, the {sourceName} is drawn as an ideal {voc} source in series with its internal resistance, {rint}. Nothing is connected to its terminals, so no current flows and they read {v}, the open-circuit voltage.',
    sourceHeatSpoken: 'That is more than the load gets.',
    dividerCircuitSpoken:
      'Inside the dashed box, a {vin} supply feeds R1, {r1}, and R2, {r2}. Seen from its two terminals it acts like a {vth} source behind {rth}. A {rload} load has {v} across it and {i} through it and takes {p}; R1 and R2 turn {heat} into heat.',
    dividerOpenSpoken:
      'Inside the dashed box, a {vin} supply feeds R1, {r1}, and R2, {r2}. Seen from its two terminals it acts like a {vth} source behind {rth}. Nothing is connected, and the terminals read {v}.',
    curveSpoken:
      'Plot of load power against load resistance, {xmin} to {xmax} on a logarithmic scale. The power peaks at {pmax} when the load equals {rint}. The load now, {rload}, takes {p}, {fraction} of that peak.',
    curveOpenSpoken:
      'Plot of load power against load resistance, {xmin} to {xmax} on a logarithmic scale. The power peaks at {pmax} when the load equals {rint}. No load is connected.',
    sourceNameAaSpoken: 'AA alkaline cell',
    sourceName9vSpoken: '9 V alkaline battery',
    sourceNameNimhSpoken: 'AA NiMH rechargeable cell',
    sourceNameCr2032Spoken: 'CR2032 lithium coin cell',
    sourceNameCustomSpoken: 'custom source',
    tolerance: 'Tolerance',
    assumedShape: 'Assumed shape',
    shapeBell: 'Bell',
    shapeFlat: 'Flat',
    newBatch: 'New batch',
    nominal: 'Nominal',
    exactParts: 'exact parts',
    worstCase: 'Worst case',
    rangeTo: '{low} to {high}',
    ninetyFiveOfBuilds: '95% of builds',
    furthestOf: 'Furthest of {n}',
    furthestNote: '{v}, batch {k}',
    worstCaseBand: 'worst case',
    toleranceSpreadSpoken: 'Vout = Vin × R2 / (R1 + R2), each resistor within its tolerance',
    toleranceCircuitSpoken:
      'A {vin} supply feeds R1, {r1}, and R2, {r2}, both {tol} parts. With exact parts the output would be {nominal}.',
    histogramSpoken:
      'Histogram of {n} simulated dividers built from {tol} parts, assuming a {shape} spread. Nominal output {nominal}. 95 of every 100 land between {lo95} and {hi95}; the furthest is {far}, {farRel} off. The worst case runs from {low} to {high}.',
    shapeBellSpoken: 'bell-shaped',
    shapeFlatSpoken: 'flat',
    newBatchSpoken: 'Batch {k}: 95% of builds within {rel95}, furthest {farRel} off.',
    capacitance: 'Capacitance',
    loadCurrent: 'Load current',
    resetThreshold: 'Reset threshold',
    supplyLost: 'supply lost',
    holdupTime: 'Hold-up time',
    fromSupplyTo: 'from {supply} to {threshold}',
    voltageFallsAt: 'Voltage falls at',
    chargeUsed: 'Charge used',
    shareOfTotal: '{share} of {total}',
    timeToSave: 'Time to save',
    bytesSaved: '{n} bytes: saved',
    bytesLost: '{n} bytes: lost',
    lowPartFails: 'a −{tol} part fails',
    resetAt: 'reset at {threshold}',
    holdupSpoken: 'Hold-up time equals capacitance times the voltage drop, divided by the current',
    holdupCircuitSpoken:
      'The {supply} supply is gone: the wire from it ends at an open gap. Capacitor C, {c}, alone feeds a microcontroller that draws {i} and resets at {threshold}. It keeps the chip running for {t}.',
    holdupSavedSpoken: 'Saving {n} bytes takes {need}, so the data is saved.',
    holdupMarginSpoken:
      'Saving {n} bytes takes {need}, so the data is saved, but a capacitor {tol} below its marked value would lose it.',
    holdupLostSpoken: 'Saving {n} bytes takes {need}, so the data is lost.',
    holdupCurveSpoken:
      'Voltage across the capacitor against time. It falls in a straight line from {supply} and reaches the {threshold} reset threshold after {t}.',
    partSize: 'Size',
    dcVoltage: 'DC voltage',
    capacitanceLeft: 'Capacitance left',
    atVoltage: 'at {v}',
    ofNominalValue: 'Of the nominal value',
    lessThanHalf: 'less than half',
    typicalValue: 'typical',
    nominalMark: 'nominal {c}',
    deratingSpoken: 'Capacitance of a 4.7 microfarad X7R ceramic capacitor against DC voltage',
    deratingCircuitSpoken:
      'A {v} DC source across capacitor C, a ceramic part of size {size} with a nominal value of {nominal}. At {v} it has {c} left, {share} of the nominal value.',
    deratingCurveSpoken:
      'Capacitance against DC voltage for a {size} part. It starts at {nominal} with no voltage, is {c} at {v} and ends at {cEnd} at {vEnd}.',
    core: 'Core',
    ferrite: 'Ferrite',
    composite: 'Composite',
    dcCurrent: 'DC current',
    heatSymbol: 'heat',
    inductance: 'Inductance',
    shareOf: '{p} of {total}',
    pastMakersCurve: 'past the maker’s curve',
    heatInWire: 'Heat in the wire',
    dcrUpTo: 'DCR up to {dcr}',
    saturationLimit: 'Saturation limit, Isat',
    lessInductance: '{p} less inductance',
    heatingLimit: 'Heating limit, Irms',
    fortyHotter: '40\u00a0°C hotter',
    limitReached: 'reached: {note}',
    inductorSpoken: 'Heat equals current squared times DC resistance',
    coreFerriteSpoken: 'ferrite',
    coreCompositeSpoken: 'composite',
    inductorCircuitSpoken:
      'Inductor L, a {nominal} part with a {core} core, in a branch that carries a steady {i}. The heat in its wire is {heat}.',
    inductorLeftSpoken: 'Its inductance is {l}, {share} of {nominal}.',
    inductorPastCurveSpoken: 'The maker gives no inductance above {end}.',
    inductorUnderSpoken: 'It is under both limits: saturation at {isat} and heating at {irms}.',
    inductorSaturatedSpoken:
      'It has reached its saturation limit, {isat}, but not its heating limit, {irms}.',
    inductorHotSpoken:
      'It has reached its heating limit, {irms}, but not its saturation limit, {isat}.',
    inductorBothSpoken: 'It has reached both limits: saturation at {isat} and heating at {irms}.',
    inductorCurveSpoken:
      'Inductance against DC current for the {core} part. It starts at {nominal}, is {l} at {i}, and is down 30 percent at {isat}, its saturation limit. Its heating limit is at {irms}.',
    inductorCurvePastSpoken:
      'Inductance against DC current for the {core} part. It starts at {nominal}, the maker’s curve ends at {end}, and it is down 30 percent at {isat}, its saturation limit. Its heating limit is at {irms}.',
    exampleDatasheet: 'EXAMPLE DATASHEET',
    notARealPart: 'NOT A REAL PART',
    datasheetSpoken: 'Example datasheet. Not a real part.',
    examplePart: 'Ceramic chip capacitor, {c}, {v}, X7R, size\u00a0{size}',
    electricalCharacteristics: 'Electrical characteristics',
    parameter: 'Parameter',
    value: 'Value',
    min: 'Min',
    typ: 'Typ',
    max: 'Max',
    ratedVoltage: 'Rated voltage',
    changeWithTemperature: 'Change with temperature',
    temperatureRange: '{low} to {high}',
    notGiven: 'not given',
    mark: 'mark',
    typicalNote: 'Typical values are for reference. They are not guaranteed.',
    biasNote: 'Capacitance falls with DC voltage. See Figure\u00a01.',
    figureOne: 'Figure 1. Typical capacitance against DC voltage',
    exampleCurveSpoken:
      'Typical capacitance of the example part: {c0} at {v0}, {c12} at {v12}, {c16} at {v16}.',
    fiveMarks: 'The five marks',
    markA: 'The condition: true at 0\u00a0V\u00a0DC, not in your circuit',
    markB: 'Which promise: min and max are limits, typ is not',
    markC: 'A limit to stay under, not a promise about capacitance',
    markD: 'The small print that points to the graph',
    markE: 'The graph: read it at your own voltage',
  },
  theme: { toggle: 'Switch theme' },
  langSwitch: { other: 'Español' },
  notFound: {
    heading: 'Open circuit',
    body: 'There is no page at this address. The connection goes nowhere.',
    cta: 'Back to the curriculum',
  },
  loadFailed: {
    message:
      'Part of this page did not load. You can still read the page and follow its links, but any instruments on it will not respond.',
    reload: 'Reload the page',
  },
  footer: {
    built: 'Built on a home server in Alberta.',
    source: 'Source on GitHub',
    license: 'Code MIT · Content CC BY-SA 4.0',
    free: 'Free and open — no accounts, no paid tier, no tracking.',
  },
};

const es: UiStrings = {
  siteName: 'Banco de Trabajo',
  tagline: 'Electrónica interactiva, de la ley de Ohm a tu propia placa',
  htmlTitleSuffix: 'Banco de Trabajo',
  nav: {
    curriculum: 'Temario',
    skipToContent: 'Ir al contenido',
    menu: 'Menú',
  },
  home: {
    eyebrow: 'Curso interactivo de electrónica',
    heading: 'Cambia un circuito y mira qué pasa.',
    lede: 'Un curso de electrónica para principiantes. Empieza por qué es la tensión, y el plan termina con una placa de circuito que diseñas tú. Casi todas las lecciones traen un instrumento que funciona: cambias un valor y el circuito responde.',
    startCta: 'Empezar por la ley de Ohm',
    curriculumCta: 'Ver la ruta completa',
    status: {
      one: 'Hay {n} lección lista. Se están escribiendo más.',
      other: 'Hay {n} lecciones listas. Se están escribiendo más.',
    },
    tryHeading: 'Prueba uno ahora',
    tryBody:
      'Una fuente de 9 V hace pasar corriente por un resistor, R. Baja la resistencia y mira cómo sube la corriente. La primera lección explica por qué.',
    freeHeading: 'Todo es gratis',
    freeBody: 'No hay plan de pago y no lo va a haber. Tampoco necesitas una cuenta.',
    pathHeading: 'La ruta',
    pathLede:
      'Doce módulos, en orden. Cada uno usa lo que enseñaron los anteriores, así que empieza por el 00 si es tu primera vez.',
    lessonsReady: { one: '{n} lección lista', other: '{n} lecciones listas' },
    beingWritten: 'en preparación',
    principleHeading: 'Qué vas a encontrar en una lección',
    principles: [
      {
        title: 'Instrumentos que manejas',
        body: 'En las lecciones que ya están listas conectas una carga a un divisor de tensión, pones un multímetro en un circuito, calientas un resistor y le sacas corriente a una pila. Mueve un control o escribe un valor, y las lecturas cambian.',
      },
      {
        title: 'Circuitos dibujados en vivo',
        body: 'Cada instrumento dibuja su circuito con los valores que pones. En casi todos, unas rayas en movimiento muestran por dónde circula la corriente, y van más rápido cuando hay más.',
      },
      {
        title: 'Escrito para principiantes',
        body: 'No necesitas saber ninguna palabra de electrónica: cada una se explica donde aparece por primera vez. Para probar cosas en tu propia mesa, consigue una protoboard (una placa donde insertas las piezas, sin soldar) y un multímetro barato.',
      },
    ],
  },
  module: {
    label: 'Módulo',
    lessons: 'Lecciones',
    noLessonsYet: 'En preparación',
    noLessonsBody:
      'Este módulo está planificado, pero todavía no tiene ninguna lección lista. La lista de todos los módulos muestra cuáles puedes leer ya.',
    backToCurriculum: 'Todos los módulos',
  },
  instruments: {
    'cap-holdup': 'Tiempo de reserva de un condensador',
    'ohm-law': 'Ley de Ohm',
    'resistor-network': 'Serie y paralelo',
    'datasheet-figure': 'Hoja de datos de ejemplo',
    divider: 'Divisor de tensión',
    kirchhoff: 'Leyes de Kirchhoff',
    'inductor-derating': 'Límites de corriente de una bobina',
    'meter-loading': 'Efecto de carga del multímetro',
    'mlcc-derating': 'Condensador cerámico con tensión continua',
    'power-dissipation': 'Potencia y calor en un resistor',
    thevenin: 'Fuente real y carga',
    'tolerance-spread': 'Dispersión por tolerancia',
  },
  lesson: {
    label: 'Lección',
    minutes: 'min',
    previous: 'Anterior',
    next: 'Siguiente',
    onThisPage: 'En esta página',
    interactive: 'Interactivo',
    figure: 'Figura',
    sources: 'Fuentes y lecturas recomendadas',
    sourcesId: 'fuentes',
    inSpanish: 'En español:',
  },
  callout: {
    note: 'Nota',
    warning: 'Cuidado',
    key: 'Idea clave',
    safety: 'Seguridad',
  },
  widget: {
    reset: 'Reiniciar',
    unavailable: 'Este instrumento no se pudo cargar.',
    figureUnavailable: 'Esta figura no se pudo cargar.',
    total: 'Total',
    current: 'Corriente',
    voltage: 'Tensión',
    resistance: 'Resistencia',
    power: 'Potencia',
    solveFor: 'Calcular',
    add: 'Agregar resistor',
    remove: 'Quitar',
    series: 'Serie',
    parallel: 'Paralelo',
    supply: 'Fuente',
    branch: 'Rama',
    equivalent: 'Resistencia equivalente',
    arrangement: 'Conexión',
    load: 'Carga',
    noLoad: 'Ninguna',
    r2ParallelLoad: 'R2 en paralelo con RL',
    output: 'Salida',
    idealOutput: 'En vacío',
    error: 'Error',
    outputImpedance: 'Impedancia de salida',
    drawnCurrent: 'Corriente de carga',
    wasted: 'Desperdiciado en el divisor',
    exactValue: 'valor exacto',
    kirchhoffSpoken:
      'Las corrientes que entran en un nodo suman cero, y las tensiones alrededor de un lazo suman cero',
    kirchhoffCircuit:
      'V1 a través de R1 y V2 a través de R3 alimentan el nodo A, y R2 va de A a tierra.',
    nodeVoltage: 'Tensión en A',
    from: 'de',
    to: 'hacia',
    ground: 'tierra',
    noCurrent: 'sin corriente',
    delivering: 'entregando',
    absorbing: 'absorbiendo (se está cargando)',
    noPower: 'ni entrega ni absorbe',
    kcl: 'LCK en A',
    kvlLeft: 'LVK lazo izquierdo',
    kvlRight: 'LVK lazo derecho',
    currentIn: 'entra',
    currentOut: 'sale',
    signConvention:
      'Signos: I1 e I3 son positivas cuando entran en A, e I2 cuando va de A a tierra. La potencia de una fuente es positiva cuando la corriente sale por su terminal + (entrega) y negativa cuando la corriente se ve obligada a entrar por él (absorbe). Las flechas muestran el sentido real.',
    measure: 'Medir',
    inputResistance: 'Resistencia de entrada',
    range: 'Rango',
    reading: 'Lectura',
    trueValue: 'Valor real',
    withoutMeter: 'sin el medidor',
    // The glossary's long form, «Caída de tensión del amperímetro», wraps to
    // two lines in the readout and makes its row taller (brief D-5).
    burdenVoltage: 'Caída del amperímetro',
    acrossMeter: 'en el medidor',
    overRange: 'más de 400 mA: usa el rango A',
    meterVoltageSpoken: 'Lectura = tensión real × Rin / (Zout + Rin)',
    meterCurrentSpoken: 'Lectura = corriente real × RL / (RL + Rm)',
    meterVoltageCircuitSpoken:
      'Una fuente de {vin} alimenta R1, {r1}, y R2, {r2}, en serie. Un voltímetro con {rin} de resistencia de entrada está conectado sobre R2 y marca {reading}. Sin el medidor, R2 tiene {trueValue}.',
    meterCurrentCircuitSpoken:
      'Una fuente de {vin} hace circular una corriente por el amperímetro, en su rango {range} ({rm}), y por una carga de {rload}, en un solo lazo. Marca {reading}; sin el medidor, circulan {trueValue}.',
    resistor: 'Resistor',
    ambientTemperature: 'Temperatura ambiente',
    temperatureRise: 'Aumento de temperatura',
    surfaceTemperature: 'Temperatura superficial',
    ratingUsed: 'Potencia nominal usada',
    ratingOf: 'de {rating} a {ambient}',
    currentThrough: '{current} en R',
    canBurn: 'puede quemar la piel',
    midBody: 'centro del cuerpo',
    aboveMax: 'sobre el límite de 155 °C de la pieza',
    noMakerData: 'sobre su potencia nominal: sin datos del fabricante',
    heatSpoken: 'Temperatura superficial = temperatura ambiente + potencia × resistencia térmica',
    heatCircuitSpoken:
      'Una fuente de {vin} hace circular {current} por R, {r}, un resistor de {rating} en aire a {ambient}. Convierte {power} en calor, el {used} de su potencia nominal a esta temperatura, y su superficie queda unos {rise} por encima del aire, a unos {surface}.',
    heatOverSpoken:
      'Una fuente de {vin} hace circular {current} por R, {r}, un resistor de {rating} en aire a {ambient}. Convierte {power} en calor, el {used} de su potencia nominal a esta temperatura. Eso está por encima de su potencia nominal, donde el fabricante no da ninguna temperatura.',
    heatDeratedSpoken:
      'Eso está por encima de su potencia nominal reducida, {ratedNow} a {ambient}.',
    heatAboveMaxSpoken: 'Su superficie está por encima del límite de 155 °C de la pieza.',
    source: 'Fuente',
    custom: 'Libre',
    dividerKey: 'Divisor',
    openCircuitVoltage: 'Tensión en vacío',
    internalResistance: 'Resistencia interna',
    terminalVoltage: 'Tensión en los terminales',
    loadPower: 'Potencia en la carga',
    heatInside: 'Calor interno',
    heatInDivider: 'Calor en R1 y R2',
    openCircuit: 'en vacío',
    lostInside: 'caen {drop} dentro',
    shortCircuitComputed: 'en cortocircuito: {isc} (calculada)',
    ofMaximum: 'el {fraction} de su máximo de {pmax}',
    efficiencyNote: 'eficiencia {efficiency}',
    noLoadNote: 'sin carga',
    curvePeak: 'máx. {pmax}',
    sourceSpoken: 'Tensión en los terminales = tensión en vacío − corriente × resistencia interna',
    dividerSourceSpoken:
      'Tensión de salida = tensión de Thévenin − corriente × resistencia de Thévenin',
    sourceCircuitSpoken:
      'Dentro del recuadro discontinuo, la {sourceName} se dibuja como una fuente ideal de {voc} en serie con su resistencia interna, {rint}. Una carga de {rload} conectada a sus terminales tiene {v} y la recorren {i}. La carga recibe {p}, y {heat} se convierten en calor dentro de la pila.',
    sourceOpenSpoken:
      'Dentro del recuadro discontinuo, la {sourceName} se dibuja como una fuente ideal de {voc} en serie con su resistencia interna, {rint}. No hay nada conectado a sus terminales, así que no circula corriente y marcan {v}, la tensión en vacío.',
    sourceHeatSpoken: 'Eso es más de lo que recibe la carga.',
    dividerCircuitSpoken:
      'Dentro del recuadro discontinuo, una fuente de {vin} alimenta R1, {r1}, y R2, {r2}. Vista desde sus dos terminales, se comporta como una fuente de {vth} detrás de {rth}. Una carga de {rload} tiene {v}, la recorren {i} y recibe {p}; R1 y R2 convierten {heat} en calor.',
    dividerOpenSpoken:
      'Dentro del recuadro discontinuo, una fuente de {vin} alimenta R1, {r1}, y R2, {r2}. Vista desde sus dos terminales, se comporta como una fuente de {vth} detrás de {rth}. No hay nada conectado, y los terminales marcan {v}.',
    curveSpoken:
      'Gráfica de la potencia en la carga frente a la resistencia de carga, de {xmin} a {xmax} en escala logarítmica. La potencia alcanza su máximo, {pmax}, cuando la carga es igual a {rint}. La carga actual, {rload}, recibe {p}, el {fraction} de ese máximo.',
    curveOpenSpoken:
      'Gráfica de la potencia en la carga frente a la resistencia de carga, de {xmin} a {xmax} en escala logarítmica. La potencia alcanza su máximo, {pmax}, cuando la carga es igual a {rint}. No hay ninguna carga conectada.',
    sourceNameAaSpoken: 'pila alcalina AA',
    sourceName9vSpoken: 'pila alcalina de 9 V',
    sourceNameNimhSpoken: 'pila recargable NiMH AA',
    sourceNameCr2032Spoken: 'pila de botón de litio CR2032',
    sourceNameCustomSpoken: 'fuente libre',
    tolerance: 'Tolerancia',
    assumedShape: 'Forma supuesta',
    shapeBell: 'Campana',
    shapeFlat: 'Plana',
    newBatch: 'Otro lote',
    nominal: 'Nominal',
    exactParts: 'con piezas exactas',
    worstCase: 'Peor caso',
    rangeTo: 'de {low} a {high}',
    ninetyFiveOfBuilds: '95 % de los montajes',
    furthestOf: 'El más alejado de {n}',
    furthestNote: '{v}, lote {k}',
    worstCaseBand: 'peor caso',
    toleranceSpreadSpoken: 'Vout = Vin × R2 / (R1 + R2), cada resistor dentro de su tolerancia',
    toleranceCircuitSpoken:
      'Una fuente de {vin} alimenta R1, {r1}, y R2, {r2}, ambos con una tolerancia de {tol}. Con piezas exactas, la salida sería {nominal}.',
    histogramSpoken:
      'Histograma de {n} divisores simulados, montados con piezas de {tol}, suponiendo una distribución {shape}. Salida nominal: {nominal}. 95 de cada 100 quedan entre {lo95} y {hi95}; el más alejado da {far}, una desviación de {farRel}. El peor caso va de {low} a {high}.',
    shapeBellSpoken: 'en forma de campana',
    shapeFlatSpoken: 'plana',
    newBatchSpoken:
      'Lote {k}: el 95 % de los montajes, dentro de {rel95}; el más alejado, a {farRel}.',
    capacitance: 'Capacitancia',
    loadCurrent: 'Corriente de la carga',
    resetThreshold: 'Umbral de reinicio',
    supplyLost: 'sin alimentación',
    holdupTime: 'Tiempo de reserva',
    fromSupplyTo: 'de {supply} a {threshold}',
    voltageFallsAt: 'La tensión baja a',
    chargeUsed: 'Carga eléctrica usada',
    shareOfTotal: 'el {share} de {total}',
    timeToSave: 'Tiempo para guardar',
    bytesSaved: '{n} bytes: guardados',
    bytesLost: '{n} bytes: perdidos',
    lowPartFails: 'pieza a −{tol}: falla',
    resetAt: 'reinicio a {threshold}',
    holdupSpoken:
      'El tiempo de reserva es la capacitancia por la caída de tensión, dividida entre la corriente',
    holdupCircuitSpoken:
      'La fuente de {supply} ya no está: su cable termina en un hueco abierto. El condensador C, de {c}, alimenta por sí solo un microcontrolador que consume {i} y se reinicia a {threshold}. Lo mantiene en marcha durante {t}.',
    holdupSavedSpoken: 'Guardar {n} bytes requiere {need}, así que los datos se guardan.',
    holdupMarginSpoken:
      'Guardar {n} bytes requiere {need}, así que los datos se guardan, pero con un condensador un {tol} por debajo de su valor marcado se perderían.',
    holdupLostSpoken: 'Guardar {n} bytes requiere {need}, así que los datos se pierden.',
    holdupCurveSpoken:
      'Tensión en el condensador a lo largo del tiempo. Baja en línea recta desde {supply} y llega al umbral de reinicio, {threshold}, después de {t}.',
    partSize: 'Tamaño',
    dcVoltage: 'Tensión continua',
    capacitanceLeft: 'Capacitancia que queda',
    atVoltage: 'a {v}',
    ofNominalValue: 'Del nominal',
    lessThanHalf: 'menos de la mitad',
    typicalValue: 'típico',
    nominalMark: 'nominal {c}',
    deratingSpoken:
      'Capacitancia de un condensador cerámico X7R de 4,7 microfaradios según la tensión continua',
    deratingCircuitSpoken:
      'Una fuente de tensión continua de {v} conectada al condensador C, una pieza cerámica de tamaño {size} con un valor nominal de {nominal}. A {v} le quedan {c}, el {share} del valor nominal.',
    deratingCurveSpoken:
      'Capacitancia según la tensión continua para una pieza de tamaño {size}. Empieza en {nominal} sin tensión, es de {c} a {v} y termina en {cEnd} a {vEnd}.',
    core: 'Núcleo',
    ferrite: 'Ferrita',
    composite: 'Compuesto',
    dcCurrent: 'Corriente continua',
    heatSymbol: 'calor',
    inductance: 'Inductancia',
    shareOf: '{p} de {total}',
    pastMakersCurve: 'fuera de la curva del fabricante',
    heatInWire: 'Calor en el alambre',
    dcrUpTo: 'DCR de hasta {dcr}',
    // Symbol first: the other way round, one label takes three lines on a phone
    // and the two readings no longer line up.
    saturationLimit: 'Isat, límite de saturación',
    lessInductance: '{p} menos inductancia',
    heatingLimit: 'Irms, límite de calentamiento',
    fortyHotter: '40\u00a0°C más caliente',
    limitReached: 'alcanzado: {note}',
    inductorSpoken: 'El calor es la corriente al cuadrado por la resistencia en continua',
    coreFerriteSpoken: 'de ferrita',
    coreCompositeSpoken: 'compuesto',
    inductorCircuitSpoken:
      'Bobina L, una pieza de {nominal} con núcleo {core}, en una rama por la que circulan {i} constantes. El calor en su alambre es de {heat}.',
    inductorLeftSpoken: 'Su inductancia es de {l}, el {share} de {nominal}.',
    inductorPastCurveSpoken: 'El fabricante no da ninguna inductancia por encima de {end}.',
    inductorUnderSpoken:
      'Está por debajo de los dos límites: el de saturación, {isat}, y el de calentamiento, {irms}.',
    inductorSaturatedSpoken:
      'Alcanzó su límite de saturación, {isat}, pero no el de calentamiento, {irms}.',
    inductorHotSpoken:
      'Alcanzó su límite de calentamiento, {irms}, pero no el de saturación, {isat}.',
    inductorBothSpoken:
      'Alcanzó los dos límites: el de saturación, {isat}, y el de calentamiento, {irms}.',
    inductorCurveSpoken:
      'Inductancia según la corriente continua para la pieza con núcleo {core}. Empieza en {nominal}, es de {l} a {i} y bajó un 30 por ciento a {isat}, su límite de saturación. Su límite de calentamiento está en {irms}.',
    inductorCurvePastSpoken:
      'Inductancia según la corriente continua para la pieza con núcleo {core}. Empieza en {nominal}, la curva del fabricante termina a {end} y bajó un 30 por ciento a {isat}, su límite de saturación. Su límite de calentamiento está en {irms}.',
    exampleDatasheet: 'HOJA DE DATOS DE EJEMPLO',
    notARealPart: 'PIEZA INVENTADA',
    datasheetSpoken: 'Hoja de datos de ejemplo. Pieza inventada.',
    examplePart: 'Condensador cerámico de chip, {c}, {v}, X7R, tamaño\u00a0{size}',
    electricalCharacteristics: 'Características eléctricas',
    parameter: 'Parámetro',
    value: 'Valor',
    min: 'Mín',
    typ: 'Típ',
    max: 'Máx',
    ratedVoltage: 'Tensión nominal',
    changeWithTemperature: 'Cambio con la temperatura',
    temperatureRange: '{low} a {high}',
    notGiven: 'sin dato',
    mark: 'marca',
    typicalNote: 'Los valores típicos son de referencia. No están garantizados.',
    biasNote: 'La capacitancia baja con la tensión continua. Ver la figura\u00a01.',
    figureOne: 'Figura 1. Capacitancia típica según la tensión continua',
    exampleCurveSpoken:
      'Capacitancia típica de la pieza de ejemplo: {c0} a {v0}, {c12} a {v12}, {c16} a {v16}.',
    fiveMarks: 'Las cinco marcas',
    markA: 'La condición: vale con 0\u00a0V de continua, no en tu circuito',
    markB: 'Qué promete: mín y máx son límites; típ, no',
    markC: 'Un límite que no debes pasar, no una promesa sobre la capacitancia',
    markD: 'La letra chica que lleva al gráfico',
    markE: 'El gráfico: léelo con tu propia tensión',
  },
  theme: { toggle: 'Cambiar tema' },
  langSwitch: { other: 'English' },
  notFound: {
    heading: 'Circuito abierto',
    body: 'No hay ninguna página en esta dirección. La conexión no lleva a ninguna parte.',
    cta: 'Volver al temario',
  },
  loadFailed: {
    message:
      'Una parte de esta página no se cargó. Puedes leer la página y seguir sus enlaces, pero si tiene instrumentos, no van a responder.',
    reload: 'Recargar la página',
  },
  footer: {
    built: 'Hecho en un servidor casero en Alberta.',
    source: 'Código en GitHub',
    license: 'Código MIT · Contenido CC BY-SA 4.0',
    free: 'Libre y abierto: sin cuentas, sin plan de pago, sin rastreo.',
  },
};

export const UI: Record<Lang, UiStrings> = { en, es };
