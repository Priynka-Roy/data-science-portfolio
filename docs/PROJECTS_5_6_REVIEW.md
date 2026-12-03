# Projects 5 and 6: source and integration review

Scope: extend the existing typed portfolio to six records. This is an internal implementation review, not independent external clinical or aviation validation.

## Source revisions and boundaries

- SurvivalCare: [clinical repository at 780aa790](https://github.com/Priynka-Roy/Clinical-Survival-Analysis-and-Prognostic-Modeling/tree/780aa7907fdcf2cfd811bb220c7edbcdc9974cc9).
- AeroInsight BI: [airline repository at 1f02a67c](https://github.com/Priynka-Roy/Airline-Operations-and-Flight-Analytics/tree/1f02a67ce5103dce84499d490cc7c3e23b608246).
- Current READMEs and delivery records were inspected. The clinical data card, limitations, actual survival/Cox/PH/simulation CSVs and Streamlit documentation were checked. Airline findings, data card, KPI contract, model, DAX source, validation and companion documentation were checked. No missing document was invented: the clinical repository uses other documentation rather than `docs/PORTFOLIO_CASE_STUDY.md`.
- The case-study sources link to these fixed revisions. The public GitHub buttons point to the current repositories, and live buttons point to the Streamlit companions.
- Underlying analysis repositories were read only. All implementation changes are in the existing portfolio repository.

## Frontend engineering perspective

- Two records appended to `content/projects.ts`; the existing `Project`, `ProjectCard`, `ProjectGlance` and `ProjectSection` schemas are retained.
- Shared card, case-study, static route, metadata and sitemap generation render the additions. No parallel project system or special-case routes were added.
- Baseline SHA-256 digests of the serialized original four records verify every field is preserved. Training content, certificate bytes and navigation retain their existing regression checks.
- The production build exposed pre-existing Next.js 16.4.0 security advisories. Next.js and its matching ESLint configuration are patched to 16.4.5; the package manager and unrelated dependencies are preserved. This narrow release fix is separate from project-content changes.

## Design and accessibility perspective

- Same card structure, image treatment, typography, actions, hover behavior, focus treatment and case-study hierarchy.
- Wide-screen project grid changes from four to three columns to fit six cards in two rows. Existing two-column tablet and single-column mobile breakpoints are retained, and image `sizes` matches the wide-screen layout.
- Four authentic source images are copied into `public/images` and encoded as WebP quality 88. No crop, rescaling, overlay or numerical alteration is performed. Original dimensions and source SHA-256 hashes are in `PROJECTS_5_6_IMAGES.json`; source Git blob hashes were matched against the pinned GitHub files.
- Structural axe checks run with the existing jsdom color-contrast limitation. They do not constitute a complete WCAG or assistive-technology audit.

## Clinical biostatistics perspective

- R/survival analysis and the original Shiny application remain the primary identity; the public Python Streamlit companion is described separately.
- Historical upstream complete-record selection: 686/720, with 299 recurrence/death events and 387 censored observations. Endpoint is recurrence or death, not overall survival or recurrence alone.
- Survival estimates, confidence limits, Cox contrasts and current R baseline simulation results are copied from computed artifacts.
- Global PH p=0.00215, age/grade non-PH and the limited interpretation of constant hazard ratios are explicit. Associations are not causal treatment effects; no external patient-specific prediction validation or medical advice is claimed.
- Current 0.9480/0.9585 baseline coverages are distinguished from historical coursework runs and NumPy interactive runs. No universal interval superiority is claimed.

## Aviation BI perspective

- Power BI Desktop, Power Query M, star-schema modeling and 34 explicit DAX measures remain primary. Five native report pages are distinguished from the aggregate Streamlit companion; no PBIX hosting or Power BI Service publication is claimed.
- Full 2025 Reporting Carrier scope, 7,001,619 records, 6,879,484 eligible arrivals, 77.69% punctuality, cancellations and diversions match source evidence.
- Exactly 15 minutes is delayed; missing arrival delay stays excluded. Reported causes, denominator differences, minimum volume and route/operating context remain explicit.
- 240 production checks = 201 reconciliation + 39 integrity/control/rank checks. Interaction and benchmark verification limits are retained. Historical patterns do not establish savings, interventions or causal proof.

## Recruiter perspective

- Compact cards foreground R/survival analysis and Power BI/DAX while keeping the detailed statistical and BI evidence in the shared case studies.
- About copy receives one factual extension; skills receive only survival analysis, Cox regression, Shiny, data modeling and business intelligence. SQL remains labeled Basic.
- Home → About → Projects → Training → Skills → Education → Research → Contact is preserved. The DataCamp 50-hour career track and certificate link are unchanged; no Microsoft credential is added.

## Verification

Automated checks cover six records and order, original-record preservation, both new routes and metadata/sitemap entries, source/live destinations, local images, clinical and aviation terminology, shared case-study accessibility, certificate integrity, skills and mobile-menu behavior. Release evidence and hosted screenshot links are recorded in the PR and delivery report after the release checks complete.
