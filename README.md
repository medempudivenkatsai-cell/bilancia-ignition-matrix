# Bilancia Ignition Matrix™ Decision Support Tool

An educational, decision-support web application for evaluating fuel /
ignition-source pairings using the **Bilancia Ignition Matrix™ approach**
(developed by Lou Bilancia, P.E., Oregon).

> **This tool does not determine the cause of any fire.** It is intended for
> educational and decision-support purposes. Matrix results should be
> evaluated together with scene evidence, testing, documentation, and
> professional fire investigation methodology.

---

## 1. Architecture overview

- **Framework:** Next.js 16 (App Router) + React 19 + TypeScript + Tailwind CSS v4.
- **No backend, no database, no authentication.** All reference data lives in
  version-controlled TypeScript files and is bundled at build time. This keeps
  the app simple, fast, and fully static/serverless-friendly, while leaving a
  clear seam to add a database or API later (see §9).
- **No AI/LLM is used to produce any result.** Every classification comes from
  a small, transparent, hand-written rule cascade in `src/lib/evaluation.ts`.
- Three concerns are kept in strictly separate layers:

  | Layer | Location | Responsibility |
  |---|---|---|
  | **Data** | `src/data/` | Reference matrix entries transcribed from the source PDF, plus legend/footnote text. Contains no logic. |
  | **Logic** | `src/lib/` | The rule-based evaluation engine that turns (reference entry + case answers) into a classification. Contains no JSX, no data. |
  | **UI** | `src/components/`, `src/app/` | Pages and components. Contains no matrix data and no classification rules \u2014 it only calls into `src/lib` and reads from `src/data`. |

## 2. Full project folder structure

```
bilancia-ignition-matrix/
├── src/
│   ├── app/
│   │   ├── layout.tsx            # Root layout: header, footer, fonts, metadata
│   │   ├── page.tsx               # Home page
│   │   ├── globals.css            # Design tokens (colors, type) + base styles
│   │   ├── evaluate/page.tsx      # Evaluation page (step-by-step flow + result)
│   │   ├── matrix/page.tsx        # Matrix Explorer page
│   │   └── about/page.tsx         # About / Methodology page
│   ├── components/
│   │   ├── ui/                    # Generic, reusable primitives (Button, Card, ClassificationBadge)
│   │   ├── layout/                # Header, Footer, DisclaimerBanner
│   │   ├── evaluation/            # EvaluationFlow, SearchableSelect, TriStateInput, ResultPanel
│   │   └── matrix/                # MatrixExplorer, MatrixTable, FireTetrahedron (signature graphic)
│   ├── data/
│   │   ├── legend.ts              # Questions, color legend, footnote/code definitions, disclaimer text
│   │   ├── buildEntry.ts          # Helper that expands a compact transcribed row into a full record
│   │   ├── roomExample.ts         # Room-example matrix data (transcribed from the source PDF)
│   │   ├── vehicleExample.ts      # Vehicle-example matrix data (transcribed from the source PDF)
│   │   └── index.ts               # Combined exports, catalogs, and documented extraction limitations
│   ├── lib/
│   │   └── evaluation.ts          # The rule-based evaluation engine (no AI/LLM)
│   └── types/
│       └── matrix.ts              # Shared TypeScript types for the whole domain model
├── public/
├── package.json
└── README.md
```

## 3. Installation

```bash
cd bilancia-ignition-matrix
npm install
```

## 4. Run locally

```bash
npm run dev
```

Then open http://localhost:3000.

For a production build (what will actually be deployed):

```bash
npm run build
npm run start
```

## 5. Testing / verification performed

- `npx tsc --noEmit` \u2014 zero type errors.
- `npx eslint .` \u2014 zero lint errors/warnings.
- `npm run build` \u2014 production build completes successfully; all routes
  (`/`, `/evaluate`, `/matrix`, `/about`) compile and prerender without error.
- Manual smoke test of the built app: every route returns HTTP 200, and the
  rendered HTML for each page was checked for stray `undefined`/`NaN`/render
  artifacts in the visible text.
- Manual walk-through of the evaluation flow across both example datasets
  (room and vehicle), confirming the rule cascade produces the expected
  Red / Blue / Yellow / Gray classification for representative inputs.

There is no automated test suite yet. If you want one, the cleanest place to
start is unit tests for `src/lib/evaluation.ts` (`classifyFromAnswers` is a
pure function of `CaseAnswers \u2192 classification`, so it is easy to test
exhaustively without any UI).

## 6. Where to edit matrix data

**Never edit matrix data inside a React component.** All reference data lives
in `src/data/`:

- To fix or extend the **room example**, edit `src/data/roomExample.ts`.
- To fix or extend the **vehicle example**, edit `src/data/vehicleExample.ts`.
- To add a **new example set** (e.g. a kitchen matrix), create a new file
  following the same pattern (an array of `RawCell` objects passed through
  `buildEntry()`), then import and spread it into `ALL_ENTRIES` in
  `src/data/index.ts`. Also add it to `EXAMPLE_SETS` so it appears in the
  dataset switchers in the UI.
- Footnote codes, the four questions' wording, the color legend, and the
  disclaimer text all live in `src/data/legend.ts`.

Each entry records a `sourceReference` (document, page/slide, example label)
so every value can be traced back to where it came from. Where a value could
not be confidently read from the source material, it is recorded as
`"unknown"` rather than guessed \u2014 see §10 below for the full list.

## 7. Evaluation logic, explained

The engine (`src/lib/evaluation.ts`) keeps two things separate, matching the
source material:

- **Base matrix information** \u2014 what the reference matrix says about a
  fuel/ignition-source pairing in general (`BaseMatrixEntry`).
- **Case-specific investigation answers** \u2014 what the student/investigator
  determines for *this* case (`CaseAnswers`).

The final classification is produced by walking the same four questions the
source material defines, in order, as a plain if/else cascade over the
**case-specific answers** (because a real case is a different scene from the
worked examples, and must be judged on its own evidence):

1. **Competent?** No \u2192 classified **Not competent**, stop.
   Unknown \u2192 **needs more data**, stop. Yes \u2192 continue.
2. **Proximity?** No \u2192 **Competent but ruled out**, stop.
   Unknown \u2192 **needs more data**, stop. Yes \u2192 continue.
3. **Evidence?** No \u2192 **Competent but ruled out**, stop.
   Unknown \u2192 **needs more data**, stop. Yes \u2192 continue.
4. **Pathway?** No \u2192 **Competent but ruled out**, stop.
   Unknown \u2192 **needs more data**, stop. Yes \u2192 **Competent and close**.

Every branch pushes a plain-English sentence naming the exact rule that fired
into a `reasoning[]` array, which the Result Panel displays in full \u2014
nothing about "why" is hidden or summarized away. If a reference entry exists
for the exact pairing, the engine also compares each case answer against the
reference matrix's recorded value and flags any disagreement (without
treating disagreement as an error \u2014 a real case is not the worked example).

No scoring, weighting, probability, or machine learning is involved anywhere
in this path.

## 8. Known extraction gaps (from the source PDF)

These are also shown in-app on the **About / Methodology** page
(`EXTRACTION_LIMITATIONS` in `src/data/index.ts`):

- The source material contains two worked examples (room and vehicle), not a
  complete master matrix. Treat this dataset as a seed.
- Several room-example cells had an illegible/blank Q1 or Q4 answer in the
  source slide; these are recorded as `"unknown"`, not guessed.
- A few room-example cells used "maybe" for evidence, which is not one of the
  source's defined states; recorded as `"unknown"` with the original word kept
  as a note.
- The vehicle example only records competency + a color classification per
  cell, not a full Q1\u2013Q4 breakdown; proximity/evidence/pathway are recorded
  as `"unknown"` for every vehicle-example entry rather than inferred from
  color.
- Kitchen-example photographs in the source material identify candidate fuels
  and ignition sources visually, but contain no legible pair-wise matrix, so
  no matrix entries were extracted from them.
- Exact page/slide numbers could not be confirmed for either example and are
  stored as `null`.
- Additional legend codes (P, W, F, N) appear in the source but were not
  observed attached to any specific cell in the supplied material.

## 9. Future expansion (architecture is ready for, but does not implement)

The current design leaves clear seams for adding, later and independently:

- **Faculty/admin editing of entries** \u2014 swap `src/data/*.ts` for calls to a
  database or CMS behind the same `getFuelCatalog` / `getIgnitionSourceCatalog`
  / `findEntry` functions in `src/data/index.ts`; no UI code needs to change.
- **Additional fuels/sources/examples** \u2014 add a new data file (§6).
- **Uploaded matrices** \u2014 add an import step that produces `RawCell[]` and
  feed it through the existing `buildEntry()` pipeline.
- **Authentication, saved assessments, reports, export to PDF, analytics,
  EKU branding** \u2014 none of these are implemented; the app currently has no
  server-side state at all, so any of them can be layered on without
  rearchitecting the evaluation engine or the data layer.

## 10. Deploying

The app is a standard Next.js app with no environment variables, secrets, or
external services required, so it deploys cleanly to any Next.js-compatible
host. The simplest path:

**Vercel (recommended, zero-config):**

1. Push this project to a GitHub/GitLab/Bitbucket repository.
2. Go to https://vercel.com/new and import the repository.
3. Leave all settings on their defaults (Framework Preset: Next.js) and click
   Deploy.

**Any other Node host (self-managed):**

```bash
npm install
npm run build
npm run start   # serves on port 3000 by default; set PORT to override
```

## 11. Self-review performed before calling this "done"

- ✅ No invented matrix data \u2014 every entry traces to the source PDF, and
  every gap is explicitly documented rather than filled in.
- ✅ No TypeScript errors (`tsc --noEmit`).
- ✅ No ESLint errors.
- ✅ No broken navigation \u2014 all header/footer/hero links point to routes
  that exist and were smoke-tested.
- ✅ Mobile responsiveness \u2014 header collapses to a horizontal-scroll nav,
  cards reflow to a single column, and the Matrix Explorer table scrolls
  horizontally on narrow viewports.
- ✅ Color coding is never the only signal \u2014 every classification is also
  conveyed with an icon and a text label, including inside dense matrix
  cells, for colorblind accessibility. Focus states are visible everywhere.
- ✅ Evaluation rules are a single, consistent cascade applied identically to
  both example datasets \u2014 not per-dataset special-casing.
- ✅ No backend, no secrets, no authentication \u2014 nothing to expose.
- ✅ Wording throughout uses "possible ignition scenario" / "not competent" /
  "competent but ruled out" / "additional evidence required" and explicitly
  avoids "this caused the fire" / "definitely caused by" language, per the
  educational/decision-support framing required for this tool.
