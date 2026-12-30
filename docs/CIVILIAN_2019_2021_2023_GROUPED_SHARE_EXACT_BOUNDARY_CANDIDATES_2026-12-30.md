# Civilian historical exact rational feasible boundary candidates

Refine R90 minimax bracket by interpolation of active weighted-mean bound over last lattice step, then independently evaluate exact rational tolerance in feasibility solver. Results 2019FY 57680173/2295553400pp ≈0.02512691405915454; 2021FY 253095561/6523844840pp ≈0.0387954599177745; 2023FY 66643697/6161401800pp ≈0.010816320565232412. Each candidate feasible and active bound equals target exactly; exact feasible upper bounds within earlier reject/accept intervals. Interpolation alone does not prove global minimum because active sets may change; optimality certificate pending. No actual survey weights or corrections; no technical engineering. Next verify affine dual bounds for all tighter tolerances.

Source: Thailand NSO [2023 Household Socio-Economic Survey Table I PDF p69](https://www.nso.go.th/nsoweb/downloadFile/survey/f8Q/20240702120458_45133.pdf#page=69), R85 indexed official table transcription reused. Historical numeric facts only.

[Structured result](CIVILIAN_2019_2021_2023_GROUPED_SHARE_EXACT_BOUNDARY_CANDIDATES_2026-12-30.json), reproduce `node scripts/civilian_r91_annual_boundary_candidate.mjs`; V8 independently evaluated, independent review pending.
