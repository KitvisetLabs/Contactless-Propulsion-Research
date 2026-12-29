# Conventional civilian route emissions: boundary and occupancy caution (2026-12-29 15:30 ICT packet B)

Prior PR #5 head 137d7490b0c5bd8374eaf0b6c2ba8075608eadd4; scope PR #4 unchanged. This is a published whole-trip civilian emissions estimate comparison, not fuel/energy consumption, engineering result or physical contactless performance proof.

Primary source for all values: UK Department for Transport, [Journey emissions comparisons: methodology and guidance](https://www.gov.uk/government/publications/transport-energy-and-environment-statistics-notes-and-definitions/journey-emissions-comparisons-methodology-and-guidance), updated 4 December 2026, table 2, London-to-Glasgow illustrative journey; road distance 399 miles for all three modes; accessed 2026-12-29. Experimental official statistics, based on DESNZ conversion factors with direct and indirect (well-to-tank) categories. Crown copyright 2026 [OGL v3.0](https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/) except third-party material. Selected numerical facts and original arithmetic only, not reproduced publication or route details.

| Mode | Reported rounded direct CO₂e kg | Indirect CO₂e kg | Sum of rounded values kg |
|---|---:|---:|---:|
| Motorbike | 73 | 19 | 92 |
| Average diesel car | 73 | 18 | 91 |
| Average petrol car | 70 | 20 | 90 |

Calculated upstream fraction of rounded sum 20.65%, 19.78%, 22.22% respectively. All three summed values fall within 2 kg, but cannot rank general modal impacts from this single illustrative example or rounded values. DfT specifies adjustment of car results using 1.5 mean occupancy and different treatment for motorcycles. The table's rounded values and factor columns are insufficient alone to establish whether any further occupancy adjustment is needed; do not divide again without final data table metadata. Comparison treats the published example as given, not measured trip emissions. No lifecycle vehicle manufacture, contactless mode, power use or fuel quantity inferred. The revised [aggregate energy source](CIVILIAN_UK_ENERGY_SERIES_VERSION_RECONCILIATION_2026-12-29.md) is independent and cannot be interconverted to CO₂e without fuel/emissions assumptions.

[JSON](CIVILIAN_DFT_CONVENTIONAL_ROUTE_EMISSIONS_BOUNDARY_2026-12-29.json), four checks in JavaScript V8 passed: sum of reported rounded categories, positivity, spread and no energy conversion. Abhidhamma governance amoha/nissaya: label source and scope, separate uncertainty and avoid claim inflation; no doctrine-based physical inference. Next I-005/I-007 review final DfT data/occupancy definitions and source locally matched civilian service emissions evidence. I-001–004/I-006 no new technical design/tests or hardware work, no performance claim.
