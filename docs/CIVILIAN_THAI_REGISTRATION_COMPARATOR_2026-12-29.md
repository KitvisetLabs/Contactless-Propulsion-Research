# Thai personal mobility: vehicle registration comparator, 2026-12-29 15:00 ICT

Builds on [UK access evidence](CIVILIAN_PERSONAL_MOBILITY_ACCESS_EVIDENCE_2026-12-29.md), research PR #5 prior head 3bad79b26bfde42b8ec216caba04f102709dfdfd; scope PR #4 untouched. This supplies the missing national context for both conventional civilian automobile and motorcycle categories; it is not a contactless feasibility study.

All counts below: Thailand Department of Land Transport, Ministry of Transport, published by National Statistical Office, [Statistical Yearbook Thailand 2026, Table 15.3 p.421](https://www.nso.go.th/public/e-book/Statistical-Yearbook/SYB-2026_webPage/File_SYB/2026/15/T_15.3_2026.pdf#page=1), snapshots 31 December 2024 and 2025; accessed 2026-12-29. NSO [web policy §4.5](https://www.nso.go.th/nsoweb/main/website_policy?set_lang=en) requires attribution and Creative Commons terms; table-specific third-party terms unverified, so only limited individual factual counts and original arithmetic are included, not the source publication or graphics. No endorsement implied and no source relicensing.

| Registered category | 2024 | 2025 |
|---|---:|---:|
| Motorcycles (table excludes separately listed public motorcycles) | 22,824,766 | 23,160,671 |
| Private passenger car, ≤7 passengers (table's sedan category) | 12,173,908 | 12,522,390 |
| Public motorcycles (separate row) | 118,724 | 114,972 |
| All Motor Vehicle Act registrations (denominator) | 43,529,684 | 44,138,719 |

Derived observation: motorcycles/car ratio 1.875 in 2024 and 1.850 in 2025; their share of Motor Vehicle Act registrations rose from 52.43% to 52.47%, whereas the car category rose from 27.97% to 28.37%. Relative category growth 1.47% and 2.86%, matching the official rounded 1.5% and 2.9%. The selected categories do not exhaust all automobiles; light pickups/vans and other categories are outside this selected comparison. Data and calculations in [JSON](CIVILIAN_THAI_REGISTRATION_COMPARATOR_2026-12-29.json), four structural/arithmetic checks executed in JavaScript V8 and passed.

Registration stock is not trip volume, household access, vehicle activity, disability, demand, noise, energy, safety performance or transport service capacity. No inference of demand from UK evidence to Thai users. These numbers do support maintaining a separately researched civilian motorcycle use-case rather than subsuming it into a car-only comparator.

| Workstream | This round | Next / blocker |
|---|---|---|
| Standalone I-series civilian passenger mobility | Thailand official 2024–25 registration stock | Source local trip and accessibility surveys, separate registration from travel |
| Passenger/user access | Great Britain access evidence remains distinct | Thailand disability/age/household access source not yet established |
| Quiet/energy goals | Not advanced | No verified contactless personal-vehicle measurement |
| Other standalone technical work | Not advanced | No hardware, engineering testing, propulsion specification or design work in this round |
| UQPU A–H | Outside this standalone civilian evidence task | Keep historical I cross-reference without renumbering |

Next agent: reproduce from table, check category definitions and source terms, then seek population-matched travel evidence for both civilian modes. No external code imported; no feasibility claim.
