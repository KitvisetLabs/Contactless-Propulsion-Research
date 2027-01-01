# Civilian historical full-money rounding mean-only population adjustment bound

Allow group and national money values ±.5 baht. Holding published point weights fixed, group mean rounding can shift weighted mean by at most .5 baht (weights sum exactly1), and national rounding allows another .5. All three point-weight residuals exceed 1 baht. If each population weight shifts by at most r fractional units, sum-zero shifts maximize mean change by r(g5+g4−g1−g2), via two positive/two negative and middle zero. Thus required r≥(|point gap|−1)/span; result in percentage points. Only mean-only necessary lower bound, not sufficient for income-share constraints. Compare previous exact point-money minimax separately; full-rounding optimum unknown. No actual survey weights or technical claims.

Source: Thailand NSO [2023 Household Socio-Economic Survey Table I PDF p69](https://www.nso.go.th/nsoweb/downloadFile/survey/f8Q/20240702120458_45133.pdf#page=69), R85 official table transcription reused. Historical numeric facts only.

[Structured result](CIVILIAN_2019_2021_2023_FULL_MONEY_ROUNDING_MEAN_ONLY_WEIGHT_BOUND_2026-12-30.json), reproduce `node scripts/civilian_r93_annual_full_rounding_mean_bound.mjs`; V8 independently evaluated, independent review pending.
