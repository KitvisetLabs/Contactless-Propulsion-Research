# Conventional civilian aggregate road-passenger energy comparator (2026-12-29 15:20 ICT packet B)

Prior PR #5 head 10738cd8d274aaf7ab477625abbb28d9bfddce39; scope PR #4 untouched. Source-grounded context for energy/service denominator, separate from the Bangkok [cost and time comparator](CIVILIAN_BANGKOK_SERVICE_TIME_COST_COMPARATOR_2026-12-29.md). No vehicle or propulsion design, performance target, engineering/diagnostic test or feasibility claim.

Primary source: UK Department for Energy Security and Net Zero (DESNZ), [UK Energy in Brief 2026, Energy Efficiency, printed p.36](https://assets.publishing.service.gov.uk/media/6a6cb5f00c36759b5ccaa2f5/UK_Energy_in_Brief_2026.pdf#page=38), 2026 edition, July 30 2026; 2025p is DESNZ estimate. Conversion source: DESNZ [DUKES 2026 Annexes A–J, p.10](https://assets.publishing.service.gov.uk/media/6a6a3b710c36759b5ccaa1e5/DUKES_2026_Annexes_A-J.pdf#page=10): 1 tonne oil equivalent = 41.868 GJ (11,630 kWh). Both accessed 2026-12-29; Crown copyright 2026, [OGL v3.0](https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/) except stated third-party material. Selected factual row and original conversion only.

| Year | Reported road passenger toe / million passenger-km | Derived MJ/passenger-km |
|---|---:|---:|
| 2000 | 38.8 | 1.6245 |
| 2010 | 36.4 | 1.5240 |
| 2020 | 38.1 | 1.5952 |
| 2023 | 30.3 | 1.2686 |
| 2024 | 30.4 | 1.2728 |
| 2025p | 31.2 | 1.3063 |

Relative change −19.59% between selected 2000 and provisional 2025 points, +2.63% 2024→2025p. Converted 2025p is 0.362856 kWh/passenger-km, an aggregate statistical unit, not electrical-only consumption. Source describes pandemic and travel restrictions and subsequent fuel-use changes as affecting aggregate series. Composition and occupancy matter: this is not matched automobile/motorcycle service data, neither separately reported here, not Thailand, not whole lifecycle accounting, and cannot be transferred as a design target or feasibility bound. Source mix/boundaries require separate review for any comparative service research. No assumption of physical contactless performance; all such fields remain null.

[JSON](CIVILIAN_UK_ROAD_PASSENGER_AGGREGATE_ENERGY_COMPARATOR_2026-12-29.json), four structural and conversion checks passed in JavaScript V8 including MJ↔kWh consistency. Abhidhamma-informed amoha and nissaya are governance prompts for source boundary and dependency traceability only (see [canonical crosswalk](CIVILIAN_ABHIDHAMMA_EVIDENCE_AND_ETHICS_CROSSWALK_2026-12-29.md)); not physics or causation. Next I-005/I-007: seek public passenger-mode energy and service statistics with aligned denominator and geography; no engineering conclusions from aggregate. I-001–004/I-006 unchanged, no technical tests or design supplied.

**Version follow-up (15:30 ICT):** September ECUK 2026 updates the 2024 figure and methodology; see [version reconciliation](CIVILIAN_UK_ENERGY_SERIES_VERSION_RECONCILIATION_2026-12-29.md). Keep this July series historical and do not splice its provisional 2025 estimate into revised data.
