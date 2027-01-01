# Civilian historical common monetary rounding shifts

Allow a common group-mean offset and independent national-mean offset each in {−.5,0,+.5} baht, all compatible with closed rounding intervals. Reuse exact income-share/population-sum and national mean solver in half-baht units for nine cases per annual period. Best feasible conditional adjustment brackets: 2019FY 0.0219–0.02195pp offsets national 0.5, group -0.5; 2021FY 0.037–0.03705pp offsets national -0.5, group 0.5; 2023FY 0.008–0.00805pp offsets national 0.5, group -0.5. These give feasible upper bounds for full heterogeneous group rounding, not optimum under full rounding. No actual survey weights or official corrections. Next exact full LP or alternative group shifts.

Source: Thailand NSO [2023 Household Socio-Economic Survey Table I PDF p69](https://www.nso.go.th/nsoweb/downloadFile/survey/f8Q/20240702120458_45133.pdf#page=69), R85 official table transcription reused. Historical numerical facts only.

[Structured result](CIVILIAN_2019_2021_2023_COMMON_MONETARY_SHIFT_FEASIBLE_UPPER_BOUND_2026-12-30.json), reproduce `node scripts/civilian_r94_annual_common_money_shift.mjs`; V8 independently evaluated, independent review pending.
