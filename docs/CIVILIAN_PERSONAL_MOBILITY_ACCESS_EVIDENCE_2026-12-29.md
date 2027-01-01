# Civilian personal mobility: access evidence (2026-12-29)

Base main 56aa2ec1d196daafad2f62fb302c8e1a161b2f1a; scope PR #4 remains pending and unchanged. Primary research objective is personal civilian automobile and motorcycle mobility without vehicle-ground contact, not a substitute rail program. Conventional transportation is a comparator only. This round studies observed civilian access needs, not vehicle design, propulsion performance, engineering testing or demonstrated feasibility.

## Actual observations
Source for all numerical rows: UK Department for Transport, [National Travel Survey 2025: disability](https://www.gov.uk/government/statistics/national-travel-survey-2025/nts-2025-disability), updated 3 December 2026, England household sample, journeys within Great Britain, people aged 16+; tables DIS0401, DIS0402, DIS0405 respectively; accessed 2026-12-29. Crown copyright 2026, [Open Government Licence v3.0](https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/) except where stated otherwise. [Machine-readable evidence](CIVILIAN_PERSONAL_MOBILITY_ACCESS_EVIDENCE_2026-12-29.json).

| Observation | Disabled | Non-disabled | Derived comparison |
|---|---:|---:|---|
| Annual trips/person (DIS0401) | 713 | 901 | 188 fewer, 20.87% lower relative to 901 |
| Car-driver trip share (DIS0402) | 41% | 47% | 6 percentage points less |
| Car-passenger trip share (DIS0402) | 18% | 12% | 6 percentage points more |
| Combined car-trip share (sum of above) | 59% | 59% | Equal rounded shares; not equal trips/person |
| No car access (DIS0405) | 32% | 16% | 16 percentage points higher, 2× |

Independent arithmetic in JavaScript V8: trip gap 901−713=188; relative gap 188/901×100≈20.87%; shares 41+18=59 and 47+12=59; 32−16=16 and 32/16=2. Source notes 2025 digital diary changes may affect recording; household sampling excludes care homes. These are descriptive associations, not causal estimates, market demand, Thailand statistics or motorcycle-specific evidence.

## High-level civilian service requirements
UK Department for Transport, *Inclusive Mobility*, December 2021 (published January 10, 2022), [§2.1 p.13](https://assets.publishing.service.gov.uk/media/61d32bb7d3bf7f1f72b5ffd2/inclusive-mobility-a-guide-to-best-practice-on-access-to-pedestrian-and-transport-infrastructure.pdf#page=13), accessed 2026-12-29, Crown copyright 2021, [OGL v3.0](https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/). Paraphrased principle: consult diverse travelers and consider the entire journey. For this project's civilian use-case register, keep passenger access distinct from independent travel; include preceding/following travel stages and choice of privately owned versus shared access, without implying private car ownership is necessary. Compare automobile and motorcycle use cases separately; motorcycle values are currently unknown. Quiet operation and full journey energy objectives remain unverified; this evidence does not validate any contactless method.

## Lane grid and next handoff
| Workstream | Round outcome | Next / blocker |
|---|---|---|
| Standalone I-series civilian use-case evidence | Descriptive access gap and comparator register | Independent reviewer verifies tables and geography; seek Thailand and motorcycle-specific official statistics |
| Passenger/user accessibility | Distinct access, passenger, and journey-stage categories | Compare with local official mobility sources; no private health records |
| Noise and energy goals | Not advanced | No measured contactless civilian system, comparator evidence only |
| Other standalone technical work | Not advanced | No design, testing, hardware, or physical-performance inference in this evidence round |
| UQPU A–H | Outside this repository's work scope | Preserve separate lane governance; historical I remains cross-referenced |

Next agent: check the official source, recompute JSON comparisons, preserve publication version and rights; independently source population-matched local evidence before extrapolating. No external code or figures imported. No feasibility claim.
