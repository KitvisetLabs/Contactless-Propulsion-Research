# Civilian historical normalized point-share residual control

R87 used printed national mean as denominator although point-weighted group means differ. Here normalize income shares by the point-weighted total Σ p*g; this makes implied shares sum exactly100% (and published share sums100). Exact residual check gives 2019FY: 1/5 groups outside ±.05pp; 2021FY: 2/5 groups outside ±.05pp; 2023FY: 1/5 groups outside ±.05pp. This alternative is an arithmetic denominator control, not the source estimator, actual survey weights, or revised official mean. Distinguish R86 exact feasible rounding intervals from these rigid point estimates. No causal or engineering claim. Next derive minimum weight adjustments or explicit feasible weights without pretending actual survey weights.

Source: Thailand NSO [2023 Household Socio-Economic Survey Table I PDF page69](https://www.nso.go.th/nsoweb/downloadFile/survey/f8Q/20240702120458_45133.pdf#page=69), official indexed table observed R85; exact numerical transcription reused, not full report redistribution.

[Structured result](CIVILIAN_2019_2021_2023_GROUPED_SHARE_RENORMALIZED_POINT_RESIDUAL_2026-12-30.json), reproduce `node scripts/civilian_r88_annual_normalized_residuals.mjs`; V8 independently evaluated, independent review pending.
