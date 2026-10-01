# Ignition Source\u2013Fuel Evaluation Tool (Version 2 \u2014 Research Prototype)

A fire-investigation decision-support and research platform, developed for
Fire Protection & Safety Engineering Technology, Eastern Kentucky University.

> This application does not determine the cause of any fire. It compares a
> potential ignition source with a potential first fuel and surfaces the
> relevant reference data \u2014 ignition temperature, heat flux, energy, test
> conditions, and citations \u2014 so the investigator can make that
> determination using their own professional judgment.

## What changed from Version 1

Version 1 (the "Bilancia Ignition Matrix" prototype) asked four questions and
produced an immediate four-question classification from two illustrative
example matrices. Version 2, developed after discussion with Dr. Gregory E.
Gorbett, replaces that with:

- A **real, sourced fuel/ignition-source property database**, curated from
  the Ignition Handbook (Babrauskas) companion spreadsheets.
- A **two-mode workflow**: Mode 1 is a quick, side-by-side scientific
  comparison; Mode 2 is a separate, optional investigator assessment with
  seven case-specific questions.
- A **Matrix Builder** (Mode 3) that generates a matrix dynamically from any
  selection of fuels and sources, rather than two fixed example matrices.
- A comparison engine that checks **temperature and heat flux independently**
  or, where insufficient data, and reports that fact honestly, rather than
  reducing competency to "source temperature > ignition temperature."

## Architecture

| Layer | Location | Responsibility |
|---|---|---|
| **Types** | `src/types/domain.ts` | `Fuel`, `IgnitionSource`, `Measurement`, `Reference`, `SourceFuelRelationship` |
| **Data** | `src/data/` | `fuels/` (category files, see below), `ignitionSources.ts`, `references.ts`, `sourceFuelRelationships.ts` \u2014 no logic, no JSX |
| **Logic** | `src/lib/` | `comparison.ts` (Mode 1 engine), `investigatorAssessment.ts` (Mode 2 engine), `units.ts` \u2014 no JSX, no data |
| **UI** | `src/components/`, `src/app/` | Pages and components; reads from `src/data`, calls into `src/lib`, never contains scientific data or classification rules itself |

### Data model

Every scientific value is a `Measurement`, never a bare number:

```ts
interface Measurement {
  value: number | string;   // string when the source reports a range, e.g. "443-491"
  unit: string;
  testMethod?: string;      // e.g. "ASTM D 1929", "Cone calorimeter"
  condition?: string;       // e.g. "piloted", "50 mm thick, ~32 kg/m3"
  sourceId: string;         // Reference.id \u2014 always traceable
  uncertainty?: string;
}
```

`Fuel.properties` and `IgnitionSource.properties` only ever contain fields
that are actually backed by a `Measurement` \u2014 there are no fake/null
placeholder fields. Where a material has multiple materially different
reported values for the same property (this happens often \u2014 see ABS and
cotton in `src/data/fuels/solids.ts`), all of them are preserved in
`supplementaryMeasurements` rather than averaged or arbitrarily chosen.

### Where to edit data

- **Fuels**: `src/data/fuels/*.ts` (one file per category: `gasesLiquids.ts`,
  `refrigerants.ts`, `commercialProducts.ts`, `aviationFluids.ts`,
  `combustibleDusts.ts`, `testedNonExplosible.ts`, `solids.ts`), combined in
  `src/data/fuels/index.ts`. These are mechanically generated from the
  Ignition Handbook spreadsheets \u2014 see DATA_IMPORT.md for the extraction
  methodology and data-quality report before hand-editing them.
- **Ignition sources**: `src/data/ignitionSources.ts`
- **Citations**: `src/data/references.ts` \u2014 every `sourceId` on a
  `Measurement` must resolve to an entry here.
- **Human-reviewed relationships**: `src/data/sourceFuelRelationships.ts`.
  This is intentionally empty in V2 \u2014 add an entry here only once a
  qualified reviewer (e.g. Dr. Gorbett) has explicitly validated a specific
  pairing's assessment. Until then, the app relies on the runtime `derived`
  comparison in `src/lib/comparison.ts`, which is always labeled as such.

### Evaluation logic (no AI/LLM anywhere in this path)

**Mode 1 \u2014 Scientific Comparison** (`src/lib/comparison.ts`): reports only
**data availability** ("Comparison data available" / "Partial comparison
data available" / "Insufficient data") and the raw factual relationship
between the numbers on file (e.g. "the reported source temperature exceeds
the reported fuel ignition temperature under these cited test conditions").
It deliberately does **not** compute or display a competency verdict \u2014 per
Dr. Gorbett's explicit guidance, ignition competency is scenario-dependent
(contact, duration, geometry, ventilation, material condition) in ways a
reference-property comparison alone cannot capture. Every result carries a
fixed interpretation note saying exactly that. The investigator then records
their own competency judgment \u2014 Competent / Not competent / Undetermined \u2014
via `CompetencyDeterminationControl.tsx`, which is the only place in the
application a competency call is made interactively.

**Mode 2 \u2014 Investigator Assessment** (`src/lib/investigatorAssessment.ts`):
a separate rule cascade over the seven case-specific questions, producing
"Hypothesis remains viable / is weakened / may be excluded / insufficient
information" \u2014 never a cause determination \u2014 with every contributing
answer named explicitly in the result.

**Mode 3 \u2014 Matrix Builder** (`src/components/matrix/MatrixBuilder.tsx`):
lets the investigator multi-select any fuels and sources; each cell is
computed live by the same `comparePair()` function used in Mode 1. Cells show
data-availability status only, via icon + text, never a competency color.

## Installation & running locally

```bash
npm install
npm run dev      # http://localhost:3000
```

Production build (what actually gets deployed):

```bash
npm run build
npm run start
```

## Testing performed

- `npx eslint .` \u2014 zero errors/warnings.
- `npx tsc --noEmit` \u2014 zero type errors.
- `npm run build` \u2014 succeeds; all routes (`/`, `/evaluate`, `/matrix`,
  `/about`) compile and prerender/route correctly.
- Manual verification of the comparison engine against Dr. Gorbett's own
  worked example (Polyethylene + Cigarette via
  `/evaluate?fuel=polyethylene&source=cigarette`): renders piloted ignition
  temperature (270 \u00b0C, ASTM D 1929) against the cigarette's cited
  contact-junction temperature (630-690 \u00b0C), correctly returns "Reference
  data availability status of \"Partial comparison data available\" with full
  reasoning and citations, plus the investigator competency control.
- Manual verification of the "insufficient data" path (e.g. PVC + the
  Match/Lighter stub source, which intentionally has no numeric properties)
  \u2014 correctly reports "Insufficient data," never a guessed status.
- Manual verification of the Matrix Builder with multiple fuels/sources
  selected, confirming dynamically computed, clickable cells.
- Rendered HTML for all four routes checked for stray `undefined`/`NaN`/
  render artifacts in visible text.

## Data sources & known limitations

See the in-app **Methodology** page (`/about`) for the full list, also
available as `DATA_LIMITATIONS` in `src/data/index.ts`. In short:

- Fuel data is a **curated subset** of the Ignition Handbook companion
  spreadsheets (970 selectable fuels/materials, plus 76 hidden
  "tested non-explosible" reference records — see DATA_IMPORT.md for the
  full extraction methodology and data-quality report).
- Ignition-source data (the spreadsheets contain no source data at all) is
  **paraphrased, with citations, from Handbook narrative text** \u2014 only
  Cigarette and Electric Arc currently have numeric properties; Match/Lighter
  and Radiant Heater are intentionally left as "insufficient data" stubs.
- **FSRI** (materials.fsri.org) and **NIST** (data.nist.gov) data are **not
  yet imported**. The `Reference.sourceType` field already supports both
  ("FSRI", "NIST"); this is the recommended next expansion.
- No source-fuel relationship has yet been reviewed/validated by a qualified
  investigator in this version.

## Copyright

The Ignition Handbook text is used only for short, paraphrased factual
statements with citations \u2014 no paragraphs, figures, or tables are
reproduced anywhere in this application or its source code.
