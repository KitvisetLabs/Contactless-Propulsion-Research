# Bangkok-area civilian trip mode and ownership comparator (2026-12-29 15:10 ICT packet B)

Prior PR #5 head bfcd892f99145b872805485d70c8c50a5789f5cf; scope PR #4 untouched. Adds actual aggregate trip-mode and household-ownership evidence to [Thai registration stock](CIVILIAN_THAI_REGISTRATION_COMPARATOR_2026-12-29.md) and [household mean counts](CIVILIAN_THAI_HOUSEHOLD_MOBILITY_ACCESS_2026-12-29.md). This is a conventional civilian comparator, not proof of contactless demand.

Primary source for all values: Thailand Office of Transport and Traffic Policy and Planning (OTP), *Bangkok Travel Demand Survey Executive Summary Report*, October 2023, [§3.1.2 items 4–7, PDF pp.23–25](https://www.otp.go.th/uploads/tiny_uploads/ProjectOTP/2566/Project05/3_Executive_Summary_Report_eng.pdf#page=25); survey period 1 November 2021–31 March 2022, 74,704 sampled households (Table 3-2); urban parts of Bangkok and seven nearby provinces, 77 districts, 6,630 km² (§3.1). Consultants named in report A21 Consultant, PlanPro Corp., TransConsult. Accessed 2026-12-29. Public official report, specific reuse license not located; only selected factual values and original arithmetic, no chart or report copied.

| Measure | Reported value |
|---|---:|
| Car main travel mode | 49.6% |
| Motorcycle main mode | 31.9% |
| Motorcycle taxi | 2.5% |
| Public transport | 10.4% |
| Other named modes: school bus, taxi/Grab, walk/bike | 1.2%, 2.0%, 2.2% |
| Household car only | 28.4% |
| Household motorcycle only | 25.5% |
| Household both | 37.2% |
| Household neither | 8.9% |

Source reports about 25.8 million trips/day across study area, 1.66 trips/day per person across the population; 80% traveled and the traveling-population reported rate was 2.08. Derived consistency check 1.66/0.80=2.075, approximately 2.08. Conventional car and motorcycle main-mode shares sum to 81.5%; all listed modes total 99.8%; preserve 0.2 percentage point discrepancy rather than redistributing. The sampled household ownership categories total 100%; any car 65.6%, any motorcycle 62.7%, overlaps because both ownership is included. Do not confuse these household shares with trip shares or the 2025 national vehicle counts. Motorcycle taxi is a separate source mode, not counted twice.

This geographically bounded pandemic-period evidence is affected by home working/study and under-recorded non-home-based trips (report item 5); do not infer current national travel, accessibility by disability, actual willingness to buy/use a contactless vehicle or physical performance. In [Abhidhamma governance crosswalk](CIVILIAN_ABHIDHAMMA_EVIDENCE_AND_ETHICS_CROSSWALK_2026-12-29.md) terms, amoha supports reporting the denominator and uncertainty, and nissaya is only a methodological analogy for claim provenance, not causal evidence. Whole-service comparator should keep independently traveling users, existing shared services and households without vehicles distinct, not assume private ownership prerequisite.

[JSON](CIVILIAN_BANGKOK_TRIP_AND_OWNERSHIP_COMPARATOR_2026-12-29.json), five arithmetic/composition checks passed in JavaScript V8. Next I-005/I-007 civilian service research: find newer locally matched trip survey and disability/age access indicators; compare only matched definitions. I-001–004/I-006: no technical progress from this evidence; review limits, no engineering design/testing/hardware work. Keep UQPU A–H separate. No feasible contactless vehicle, noise, energy or physical performance claim.
