# Thai household vehicle ownership and civilian service accessibility (2026-12-29 15:00 ICT, packet B)

Prior research PR #5 head f3e9e2d79bf203de071b5f01e66816109090b04a, scope PR #4 unchanged. Complement [registration stock](CIVILIAN_THAI_REGISTRATION_COMPARATOR_2026-12-29.md) with a different measurement: mean vehicles owned per sampled household, by NSO's latent-poverty categories, not actual travel or service uptake.

Source for 2022: National Statistical Office, Thailand, 2022 household multidimensional/latent poverty analysis, [§3.1.5 / Table 3.5](https://www.nso.go.th/nsoweb/storage/survey_detail/2024/20240503081215_23463.pdf#page=46). The chapter says SES data of 50,277 sampled households, unweighted. Source for 2023: NSO [2023 latent-poverty analysis, §3.1.5 printed p.36, e-book p.68](https://www.nso.go.th/public/e-book/Analytical-Reports/Poverty_2023/68/), indexed narrative verified but direct page rendering and survey design not confirmed in this round. Both accessed 2026-12-29; NSO [website policy §4.5](https://www.nso.go.th/nsoweb/main/website_policy?set_lang=en) requires attribution; no PDF, source table or figures imported, just selected facts and original calculations.

| Report year | Type 3: non-food latent-poverty mean private cars | Type 4: not latent-poor mean private cars | Type 3 mean motorcycles |
|---|---:|---:|---:|
| 2022 | 0.02 | 0.35 | 0.97 |
| 2023 | ~0.005 | 0.28 | ~0.71 |

Units vehicles/household; category labels are working translations of the source classifications, not necessarily official poverty status. The source narratives give the type 2 (food latent-poverty) vs type 3 motorcycle mean ratios approximately 1.8 and 2.2 respectively. Do not infer exact type-2 means from these rounded figures.

Scale to 1,000 sampled households in each category: 2022 private-car mean count 20 versus 350 (gap ~330), 2023 about 5 versus 280 (gap ~275). Approximate ratios 17.5 and 56, sensitive to tiny and rounded denominators. Both years describe sampled-group mean gaps; they do not establish population proportions, within-household access, statistically significant trends, demand or causality. Do not compare years as a trend without checking sample design. [JSON](CIVILIAN_THAI_HOUSEHOLD_MOBILITY_ACCESS_2026-12-29.json) includes computed results and four checks, passed in JavaScript V8 including scaling and positive gap.

Civilian use-case consequence: keep shared service access and ownership separate; require a way to evaluate access for households without a privately owned car or motorcycle, rather than assuming either. Evaluate local access evidence independently before extrapolating the UK disability survey. This is a source-grounded human-service research requirement only, not hardware or technical design or feasibility evidence.

Handoff: standalone I-series source/access lane progressed; verify 2023 full source and current 2024 full table headers and sample design before merging population comparisons. Passenger access lane next needs actual trip or service-use data. Noise/energy objectives and other technical lanes have no measured contactless performance or new results; UQPU A–H remain separate. No private records or external code, no engineering work.
