# Release Notes

## Ignition Source-Fuel Evaluation Tool

**Current version: Comprehensive Pre-AI Research Prototype**

This is explicitly a research prototype under active development, not a
claim of a complete fire-science database - FSRI itself describes its own
Materials and Products Database as continually growing. See `/sources` for
always-current, live-computed counts (never hardcoded) and
`SOURCE_INVENTORY.md` for the per-source status of everything reviewed.

### Project purpose

A fire-investigation decision-support and research platform, developed for
Fire Protection & Safety Engineering Technology, Eastern Kentucky University
(Dr. Gregory E. Gorbett). It compares a potential ignition source with a
potential first fuel and surfaces the relevant reference data - ignition
temperature, heat flux, energy, test conditions, and citations - so the
investigator can make a scenario-specific competency determination using
their own professional judgment. It does not determine fire cause, and it
does not compute competency automatically anywhere in the application.

---

## Current counts (live, computed from the dataset - see `/sources`)

As of this build:

| Metric | Count |
|---|---|
| Total selectable materials | **1,106** |
| Tested-non-explosible reference materials (hidden from default selector) | **76** |
| Total ignition sources | **30** |
| Total measurements | see `/sources` for the exact, always-current figure |

> **Source counts reflect records/measurements with contributions from each
> source and may overlap on the same material; they should not be summed to
> calculate unique materials.**

### Integrated / indexed sources

| Source | Status |
|---|---|
| Dr. Gorbett-provided Ignition Handbook spreadsheets | **Imported** - 830 material records, 5,458 measurements |
| Ignition Handbook narrative (manually extracted/paraphrased, cited) | **Partially imported** - 30 ignition-source records, 135 fuel records touched; Chapters 9/11/14 reviewed section-by-section, most other chapters unreviewed |
| FSRI Materials and Products Database | **Imported** - all 144 in-scope candidates from a full 184-folder inventory; 86 records carry at least one measurement (568 total), 54 are metadata-only Tier-C placeholders |
| FSRI Fire Investigation Data Portal | **Indexed (metadata only)** - 1 study, 3 experiment series |
| ATF Fire Research Laboratory public projects | **Indexed (metadata only)** - 1 study, 9 confirmed public projects |
| NIST reference data | **Supported architecturally / not currently imported** |

---

## What's new in this pass

- **FSRI coverage completed** for all in-scope candidates identified in the
  inventory (144/144), not just a demo batch - see `DATA_IMPORT.md` for the
  three-batch breakdown and `SOURCE_INVENTORY.md` for exclusions.
- **Ignition sources doubled (15 -> 30)**, including a real correction: the
  Electrical Spark entry had been left empty due to a search miss; the
  Handbook's dedicated "The electric spark" section (Ch. 11) was located on
  a full section-by-section review and is now populated.
- **Research Evidence library** (`/research`): a schema
  (`ResearchStudy`/`Experiment`/`ExperimentalCondition`/`Observation`) kept
  fully separate from material-property data, seeded with real, verified
  entries from FSRI's Fire Investigation Data Portal and 9 ATF Fire
  Research Laboratory projects (topic-filterable; every experiment links to
  the organization's own public page/PDF, nothing reproduced).
- **Investigator Workspace** (`/workspace`): local browser-storage-only case
  and multi-hypothesis tracking, each hypothesis with its own evidence
  fields and a human-recorded Competent/Not competent/Undetermined
  determination plus rationale. JSON export/import and a print view. No
  server, no accounts, no calculated determination anywhere.
- Internal package name changed from `bilancia-ignition-matrix` to
  `ignition-source-fuel-evaluation-tool`; confirmed zero "Bilancia"
  references anywhere in rendered UI.

## Investigator workflow

1. **Compare** (`/evaluate`) - select a fuel and source; review reference
   properties; see the neutral Scientific Comparison ("Comparison data
   available" / "Partial" / "Insufficient data" - never a competency
   verdict); optionally add Scenario Context; record your own Competent/Not
   competent/Undetermined determination with rationale.
2. **Matrix Builder** (`/matrix`) - the same comparison logic across any
   multi-select combination of fuels and sources.
3. **Research Evidence** (`/research`) - browse indexed full-scale/bench
   studies by topic; explicitly not interpreted as proving any hypothesis.
4. **Investigator Workspace** (`/workspace`) - structure a case across
   multiple competing hypotheses with your own evidence and determinations.
5. **Sources & Coverage** (`/sources`) - live transparency dashboard.

No AI, machine learning, or automated fire-cause/competency prediction is
used anywhere in this workflow.

---

## Known limitations

- Ignition-source coverage (30) remains a curated subset; ~15-25 more
  Handbook-text topics are identified but not yet written up.
- Research Evidence currently indexes 2 study groups / 13 experiments as a
  starting point, not the full FSRI Portal or ATF project catalog.
- NIST data is not yet imported (Chemistry WebBook has no clean
  bulk-downloadable dataset for this scope; the NIST link originally
  supplied resolves to a generic repository page, not an ignition-property
  table).
- No source-fuel relationship has been reviewed/validated by a qualified
  investigator in this version (`sourceFuelRelationships.ts` is
  intentionally empty).
- Two FSRI attachments (PVC, HDPE onto generic Handbook grades) predate the
  stricter "ambiguous = separate record" rule and are flagged for
  Dr. Gorbett's review rather than silently treated as settled.
- A small number of ignition-source values are flagged
  `excludeFromComparison` (self-cleaning-oven surface temp, a firebrand
  test's externally-applied flux, lightning's peak current) - visible with
  full context but excluded from automated comparison.
- The Ignition Handbook's narrative text is used only for short,
  paraphrased facts with citations - no paragraphs, figures, or tables are
  reproduced, in keeping with its copyright. Same policy applied to FSRI
  and ATF materials (metadata/links only, no report reproduction).

---

## Future AI/RAG phase (not implemented)

The next phase, to be scoped separately with Dr. Gorbett, may include:

- Citation-grounded semantic search over the fuel/ignition-source/research
  dataset
- Retrieval-augmented generation (RAG) restricted to authorized
  fire-investigation literature
- Retrieval of similar previously-reviewed cases
- Integration of image or model-based analysis results (e.g. arc/melt
  classification)
- Multimodal fire-investigation assistance combining the above

**In every case, AI must not independently determine fire cause or
competency.** The data model (`src/data/`, `src/types/`) and comparison
engine (`src/lib/comparison.ts`) remain fully separate from any AI/ML
component, specifically so a future search/retrieval service could be
added without changing the underlying scientific data.

---

## Build & test results (this release)

- `npm run lint` - **clean**, 0 errors/warnings
- `npx tsc --noEmit` - **clean**, 0 errors
- `npm run build` - **succeeds**; 8 routes compile (`/`, `/evaluate`,
  `/matrix`, `/about`, `/sources`, `/research`, `/workspace`, plus the
  framework's `/_not-found`)
- All 7 user-facing routes smoke-tested at HTTP 200
- `/research` confirmed rendering real, filterable study/experiment content
- `/workspace` confirmed rendering the local-storage notice and case
  creation UI
- FSRI citations verified resolving correctly
- Zero "Bilancia" references found in rendered output on any page
