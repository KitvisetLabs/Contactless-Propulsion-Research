# Civilian historical full-rounding income share necessary bound

Allow every group and national mean within ±.5 baht, income shares within ±.05pp. For each independent group the feasible population interval must lie within [y_low m_low/g_high, y_high m_high/g_low]. Exact distance from printed population point gives necessary minimum adjustment; take max across groups. This ignores common national mean and joint sum constraints deliberately, hence only necessary, not sufficient. Group-only lower bounds 2019 .00183684pp (Q3), 2021 .03703261pp (Q5), 2023 .00121276pp (Q3). Combining with R93 mean-only lower bounds and R94 feasible upper bounds gives full-rounding optimum brackets [0.02137102,0.02195], [0.03703261,0.03705], [0.00753701,0.00805] pp respectively; no actual weights or correction, no engineering. Next exact full joint solver.

Source: Thailand NSO [2023 Household Socio-Economic Survey Table I PDF p69](https://www.nso.go.th/nsoweb/downloadFile/survey/f8Q/20240702120458_45133.pdf#page=69), R85 official table transcription reused. Historical numerical facts only.

[Structured result](CIVILIAN_2019_2021_2023_FULL_ROUNDING_INCOME_SHARE_WEIGHT_LOWER_BOUND_2026-12-30.json), reproduce `node scripts/civilian_r95_income_share_full_rounding_bound.mjs`; V8 independently evaluated, independent review pending.
