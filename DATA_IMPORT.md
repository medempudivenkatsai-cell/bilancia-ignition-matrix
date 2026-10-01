# Data Import Methodology & Quality Report

This documents the Version 2 fuel-database expansion: a mechanical,
auditable extraction of the Ignition Handbook companion spreadsheets into
`src/data/fuels/*.ts`, replacing the earlier ~14-material hand-curated set.

## Why mechanical extraction, not hand-typing

At ~1,100 source rows across 20 sheets, retyping records by hand risks
transcription error at a scale that can't be caught by review. Instead, a
Python pipeline parsed each sheet's actual cell structure directly, so
every value, unit, test method, and citation in the final TypeScript traces
back to a specific spreadsheet cell.

## Pipeline stages

1. **Extract**: each sheet's own column layout is parsed into raw records —
   one per named material/substance (or, for ASTM D 1929's multi-study
   rows, one record per study, carried forward under the last-seen material
   name). No value is computed, guessed, or inferred from a name.
2. **Merge**: records are grouped into one Fuel entry **only** when their
   name string matches another's **exactly** (trimmed, case-folded —
   nothing fuzzier). Records with different names, however similar, are
   never combined.
3. **Classify**: solids are sorted into Polymer / Natural-cellulosic /
   Textile / Building material / Other by keyword match against the
   material name; all 17 names the keyword rules couldn't confidently place
   were checked and classified individually (see below).
4. **Generate**: emits typed `Fuel[]` TypeScript, resolving each
   measurement's citation — to a specific numbered study from the
   Handbook's own "Misc. refs." index where the sheet recorded one, or to
   the sheet-level reference otherwise.

## Data-quality report

| Metric | Count |
|---|---|
| Raw source rows processed (sheet rows / continuation-study groups) | 1,121 |
| Individual measurement values captured | 6,251 |
| Rows excluded as unreadable garbage (blank/corrupted cells) | 4 |
| **Distinct fuel records produced** | **1,046** |
| Records combining data from more than one spreadsheet | 24 |
| Records from a single sheet only | 1,022 |
| Primary (`properties.*`) values assigned | 2,862 |
| Supplementary (additional-study / additional-condition) measurements | 3,377 |
| Ambiguous near-duplicate clusters flagged, **not** auto-merged | 32 clusters / 134 distinct names |

### Counts by category

| Category | Records |
|---|---|
| Gas / liquid (pure chemical) | 471 |
| Solid (polymer / natural-cellulosic / textile / building material / other) | 256 |
| Commercial / industrial product | 99 |
| Combustible dust | 87 |
| Tested non-explosible (hidden reference data) | 76 |
| Aviation fluid | 35 |
| Refrigerant | 22 |

### Excluded from import (per instructions)

| Sheet | Rows | Reason |
|---|---|---|
| Forbidden (Pure chemicals) | 251 | DOT shipping-restricted explosives/unstable substances list |
| Explosives old (Dusts) | 10 | Military/commercial explosives — out of scope |
| Explosives new (Dusts) | 9 | Military/commercial explosives — out of scope |

### Included but hidden by default: "Tested non-explosible" (76 records)

Dusts tested and found **not** to form an explosible cloud. These carry a
`testedNonExplosible: true` flag and no numeric properties — they're
negative/reference evidence, not ignition data. `getFuelCatalog()` excludes
them unless called with `{ includeNonExplosible: true }`.

### One data-corruption issue found and logged, not guessed

`3 - Dusts.xls`, sheet "Plastics", row 7, column 4 (phenol formaldehyde's
dust-cloud MIE value) was corrupted to a datetime (`6000-10-01`) during the
`.xls → .xlsx` conversion — almost certainly an original range like
"6,000–10,000" misread as a date. Rather than reconstruct it, this single
value was **dropped** and the material's other 4 measured properties were
kept. Flagging for Dr. Gorbett: the original `.xls` file should be checked
directly for this cell if the value is needed.

Reference #2 in the "Misc. refs." citation index is also missing from the
source sheet (32 of 33 numbered citations were present); the one
measurement citing it (soil's emissivity, in Misc. data) is cited to the
sheet-level reference instead.

### Manual classification overrides (17 solids the keyword rules couldn't place)

- **Building material** (new subcategory): asphalt shingle, roof shingles/asphalt, gypsum wallboard (×2), mineral fiber marine board
- **Natural / cellulosic**: charcoal briquets, "harboard" (×2 — source spreadsheet's own typo for "hardboard"; kept as the record name for fidelity, with "hardboard" added as a searchable alias), newsprint, waferboard
- **Vegetation / wildland fuel** (subcategory under Natural/cellulosic): grass, leaves, needle foliage, trees
- **Other**: soil (non-combustible reference data — included in the source table only for its emissivity value, not a fuel)
- **Polymer / plastic**: PEEK (keyword list didn't include it; unambiguous)
- **Excluded entirely**: one blank/whitespace-only row

### Ambiguous merge candidates — kept as separate records, not merged

32 clusters where multiple distinct-but-similarly-named materials exist
(different grades, formulations, FR/non-FR variants, or product codes).
Per instructions, **none of these were merged** — each is its own Fuel
record.

- **hydraulic fluid** (6): AS1241, Fyrquel 220, MIL-H-53119, MIL-H-5606, MIL-H-83282, MIL-H-87257
- **lubricating oil** (4): MIL-L-7808, SAE 10, SAE 60, turbine (Mobil DTE 797)
- **creosote** (2): coal tar, wood
- **gasoline** (6): unspecified, 65/75/87/92/100 octane
- **fuel oil** (5): No. 1, 2, 4, 5, 6
- **motor oil** (3): SAE 30, SAE 5W-30, unspecified (Ohlemiller/Cleary)
- **charcoal** (2): plain, activated
- **PVC** (17): bottles, clear, flexible (×4 FR variants + plasticizer variants), FR, gray, pure/unplasticized, rigid A/B, semi-rigid, unspecified grade, wrapping film
- **polyurethane foam** (6): flexible, flexible FR, flexible non-FR, rigid, rigid FR spray-applied, rigid spray-applied
- **polyurethane** (7, distinct from "polyurethane foam" above): foam, FR foam ×3 variants, rigid foam, rigid foam (polyether), solid (not foam)
- **ABS** (3): plain, FR, pellets
- **plywood** (2): plain, FR
- **phenol formaldehyde** (3): plain, glass-reinforced, paper-reinforced
- **phenolic foam** (2): plain, filled
- **carpet** (5): acrylic, nylon, polypropylene, wool, wool/nylon blend
- **polystyrene** (13): plain, beads, clear, compression molded, expanded (×2), foam, high impact (×4 variants), solid, white
- **polystyrene foam** (4, distinct cluster from "polystyrene" above): EPS, EPS FR, FR EPS, FR XPS
- **melamine formaldehyde** (5): plain, glass-reinforced, mineral-filled, paper-reinforced (×2)
- **epoxy** (4): plain, amine-cured, anhydride-cured, anhydride-cured + mineral filler
- **particleboard** (3): plain, D. fir, FR
- **polyethylene** (3): plain, bottles, pellets
- **fiberboard** (5): plain, high/low/medium density, medium density 0% MC
- **polyester** (2): glass-reinforced, unsaturated
- **aircraft honeycomb: epoxy** (2): fiberglass/Nomex, Kevlar/Nomex
- **aircraft honeycomb: phenolic** (3): fiberglass/Nomex, graphite/Nomex, Kevlar/Nomex
- **polycarbonate/ABS blend** (2): plain, FR
- **roof shingles** (2): asphalt, fiberglass
- **PMMA (full name)** (4): plain, commercial grade (Plexiglas/Lucite), high MW, low MW
- **polycarbonate** (2): plain, FR/hollow
- **PMMA (abbreviated)** (3): black, clear, white
- **polypropylene** (2): plain, FR
- **nylon 6 / nylon 6,6** (2): distinct polymers, not a typo

### Design decision: multi-study materials (e.g. ABS, cotton)

Where a material has multiple studies reporting materially different values
for the same property, the **first-reported study** becomes the primary
`properties.*` value shown in the UI; every other study's value is kept
verbatim as a labeled supplementary measurement ("study 2 of 4", etc.) —
never averaged, never silently dropped. This is a mechanical rule (order of
appearance in the source sheet), not a scientific judgment about which
study is most authoritative — flagged for Dr. Gorbett's awareness.

## Known cosmetic issue (not a data change)

Some computed values (e.g. certain heat-of-combustion figures) carry long
floating-point precision inherited from the source spreadsheet's own
formulas (e.g. `30.744131181278 MJ/kg`). The stored value is faithful to
the source; rounding for *display* only would be a reasonable follow-up UI
polish, not attempted in this pass to avoid touching data.

## Next steps not yet done

- Ignition-source catalog expansion (10 new sources) — not started this
  pass; each needs the same literature research cigarette/electric arc got.
- FSRI / NIST import — architecture supports it, no data pulled yet.

---

## Status update (post-expansion pass)

The sections above describe the original Handbook spreadsheet import and
remain accurate for that data. Since then:

- **FSRI integration is no longer limited to 6 materials.** A 184-folder
  inventory of the FSRI Materials and Products Database was built
  (`FSRI_EXPANSION_INVENTORY.csv`), classified conservatively (safe match /
  ambiguous / FSRI-only / not relevant), and a 44-material Tier-A batch
  (cone calorimeter time-to-ignition + peak HRRPUA, plus thermal properties
  where available) was imported on top of the original 6. **All 144
  in-scope FSRI candidates identified in the inventory have now been
  imported**, across three batches: Tier A (cone calorimeter
  time-to-ignition + peak HRRPUA, plus thermal properties where available),
  Tier B (thermal-property-only materials), and Tier C (metadata-only
  placeholder records for materials where only raw STA/MCC/FTIR/HFM curves
  exist, each explicitly labelled "derived value not computed in this
  application" rather than estimated). FSRI now contributes measurements to
  86 material records (144 FSRI records total, including the 54
  zero-measurement Tier-C placeholders). Safe matches (exact primary-name
  equality with one existing record: asphalt shingle, gypsum wallboard,
  OSB, PET) were attached as supplementary measurements via the patch
  mechanism; every other material (including ambiguous name-only matches
  like "Nylon") was added as its own separate FSRI-labelled record, never
  merged into a Handbook grade. Per-replicate values are preserved
  alongside the reported range, not just a range.
- **Ignition sources expanded from 15 to 30**, via a section-by-section
  (not keyword-only) read of Handbook Chapters 9, 11, and 14. This included
  fixing a real omission: the Chapter 11 "The electric spark" section had
  been missed and the Electrical Spark record was left empty; it is now
  populated with phase-by-phase spark-discharge data (breakdown, stationary
  arc, glow discharge). A further ~15-25 Handbook-text ignition sources
  (more lamps/appliances, more electrical phenomena, more flame/vehicle/
  furniture sources) remain identified but not yet written up - see
  `SOURCE_INVENTORY.md`.
- NIST remains not imported (architecturally supported only).
- **Research Evidence library implemented** (`/research`): the
  `ResearchStudy`/`Experiment`/`ExperimentalCondition`/`Observation` schema
  is live, seeded with FSRI's Fire Investigation Data Portal (3 experiment
  series) and 9 publicly-confirmed ATF Fire Research Laboratory projects,
  each linking to the organization's own page/PDF rather than reproducing
  it. This is a starting index, not a complete catalog of either source.
- **Investigator Workspace implemented** (`/workspace`): local
  browser-storage-only case/hypothesis tracking, with supporting/
  contradictory/unknown evidence fields, a human-recorded Competent/Not
  competent/Undetermined determination with rationale per hypothesis, JSON
  export/import, and a print view. No server, no accounts; the application
  never calculates the determination.
