# Civilian historical open endpoint sensitivity across five annual surveys

Previously established exact closed minimax values and strict interior point-money witnesses for 2015,17,19,21,23. Mix optimizer with strict witness weight λ=1/10,1/100,1/1000. All rounded inequalities strict (linear in p,z,M), and max absolute population adjustment ≤(1−λ)r*+λr_interior by convexity of max norm. Compute exact rational feasible upper bounds for each λ from pinned witness weights, not actual survey weights. Thus quantitative approach to infimum despite endpoint exclusion; no unique survey correction or engineering. Next alternative source or grouped inequality sensitivity.

Source: Thailand NSO Table I [2015/17/19](https://catalogapi.nso.go.th/api/doc/SES_29_2.pdf#page=9), [2017/19/21](https://www.nso.go.th/nsoweb/storage/survey_detail/2023/20230503192425_47888.pdf#page=67), [2019/21/23](https://www.nso.go.th/nsoweb/downloadFile/survey/f8Q/20240702120458_45133.pdf#page=69). Repository strict witness R99/R104/R108 and exact opt R97/R98/R103/R107. Historical aggregate only.

[Structured result](CIVILIAN_2015_TO_2023_OPEN_ROUNDING_FEASIBLE_TOLERANCE_SEQUENCE_2026-12-30.json), reproduce `node scripts/civilian_r109_open_rounding_tolerance_sequence.mjs`; V8 independently evaluated, independent review pending.
