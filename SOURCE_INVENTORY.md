# Source Inventory

Every source Dr. Gorbett supplied, plus every external source evaluated.
A source is only called "imported" here if the in-scope usable data from it
has actually been evaluated and brought into the application - never on
the basis that the architecture merely supports it.

| Source | Reviewed | Status | Records | Measurements | Excluded / why | Remaining useful data | Copyright/license |
|---|---|---|---|---|---|---|---|
| Handbook spreadsheet 1 - Pure chemicals | Yes, all sheets | **Imported** | 471 + 22 | in 5,458 total | "Forbidden" sheet (251 rows): DOT-restricted explosive/unstable substances, out of scope | Original "Notation" sheet came through empty after `.xls->.xlsx` conversion - unrecoverable from the supplied file; would need the original .xls opened directly | Supplied directly by Dr. Gorbett for this project |
| Handbook spreadsheet 2 - Commercial/natural | Yes | **Imported** | 99 + 35 | in 5,458 | none | - | same |
| Handbook spreadsheet 3 - Dusts | Yes | **Imported** | 87 | in 5,458 | Explosives old/new (19 rows): out of scope; Non-explosible (76): imported as hidden reference records | One cell (phenol formaldehyde, dust-cloud MIE) was corrupted to a date by the `.xls->.xlsx` conversion - **not recoverable** from the converted file; flagged, not guessed. Original .xls would need to be re-opened to recover it. | same |
| Handbook spreadsheet 4 - Solids ignition temps | Yes | **Imported** | in 256 solids | in 5,458 | none | - | same |
| Handbook spreadsheet 5 - Solids misc | Yes | **Imported** | in 256 solids | in 5,458 | Reference #2 missing from the "Misc. refs." citation index in the source - **not recoverable**, the sheet itself has no row for it | Hallman flux/time pairs are stored as a structured text field, not as individual typed Measurement objects - could be split into N separate Measurements if wanted | same |
| Ignition Handbook PDF - narrative text | **Partially** - Ch. 9, 11, 14 reviewed section-by-section for ignition sources; Ch. 14's A-Z material property tables not extracted | **Partially imported** | 30 ignition-source records | 47 | Copyrighted text: paraphrase + short citation only, no reproduction of paragraphs/tables/figures | Most of Chapters 1-8, 10, 12-13 unreviewed; Ch. 14's per-material numeric tables (distinct from the spreadsheets) not extracted; ~15-25 more ignition-source topics identified but not yet written up (see `EXPANSION_PROPOSAL.md` section 5) | Supplied by Dr. Gorbett; Babrauskas, Fire Science Publishers |
| FSRI Materials and Products Database | All 184 folders inventoried and classified; all 144 in-scope candidates imported | **Imported (144/144 in-scope candidates; Tier C as metadata-only placeholders, no derived values)** | 86 (with at least 1 measurement); 144 total FSRI material records including 54 zero-measurement Tier-C placeholders | 568 | 38 folders not relevant (firefighter PPE/SCBA components, full-scale furniture-calorimeter tests - indexed separately as research evidence, not material properties) | Nothing further planned from this repository at this time; Tier-C decomposition values intentionally not derived (would require FSRI's own reduction methodology) | Public GitHub repo, no LICENSE file found; citation required (McKinnon et al. 2023, NIJ Award 2019-DU-BX-0018) |
| FSRI Fire Investigation Data Portal | Located and described | **Indexed (metadata only)** | 1 study, 3 experiments | 0 (metadata/links only, no numeric data extracted) | - | Sensor data, photographs, and video exist on the portal itself but are not pulled into this application; only study/experiment-level metadata and links are indexed | Public portal; citation required |
| ATF Fire Research Laboratory public projects | Project index page reviewed; 9 projects confirmed public | **Indexed (metadata only)** | 1 study, 9 experiments | 0 (metadata/links only, no numeric data extracted) | - | Each project's own PDF report (linked, not reproduced) likely contains extractable numeric data (e.g. the Iron Temperature and Halogen Lamp Testing reports) not yet pulled into the ignition-source dataset; the project index itself may be incomplete | Public (DOJ); "certain commercial entities... may be identified" per the database's own notice |
| NIST link originally supplied by Dr. Gorbett (data.nist.gov) | Evaluated | **Unsuitable for current scope** | 0 | 0 | Generic data-repository landing page, not a structured ignition-property table | - | Public |
| NIST Chemistry WebBook | Evaluated | **Not imported** | 0 | 0 | No bulk-downloadable dataset; would require case-by-case, CAS-indexed lookups (design proposed in `EXPANSION_PROPOSAL.md` section 4, not yet built) | Thermochemical/thermophysical data (enthalpy of combustion, heat capacity, vapor pressure, phase transitions) for the ~471 pure chemicals already in this dataset | Public |
| NIST/OSAC terminology | Checked | **Not imported** | 0 | 0 | OSAC's Fire & Explosion Investigation Subcommittee sunset Oct 1, 2025; its registry items are NFPA 921/1033 (copyrighted, not reproduced) | OSAC's own public process maps / technical guidance documents could support a short paraphrased terminology page | NFPA 921/1033 copyrighted; OSAC process maps/guidance documents public |
| UCF NCFS ILRC / Substrate (fire debris) database | Not reviewed | **Future module only** | 0 | 0 | Different problem domain (ignitable liquid residue / fire debris analysis), explicitly scoped as a separate future module, not mixed into source-fuel competency | - | Unknown, not evaluated |
| EKU research supplied by Dr. Gorbett | N/A | **Awaiting supply** | 0 | 0 | Nothing supplied yet beyond the Handbook materials | - | N/A |

## Totals as of this pass

- Selectable materials: 1,106 (see `/sources` for the always-current live count)
- Hidden tested-non-explosible reference materials: 76
- Ignition sources: 30
- Research Evidence: 2 study groups, 13 experiments indexed (metadata/links only)
- Investigator Workspace: implemented (local browser storage only, no server)
- Total measurements: see `/sources` (computed live, not restated here to avoid drift)

## Wording rule

No source in this document or in-app is called "fully integrated." Statuses
used throughout are: **imported**, **partially imported**, **metadata only**,
**unreviewed**, or **unsuitable for current scope**.
