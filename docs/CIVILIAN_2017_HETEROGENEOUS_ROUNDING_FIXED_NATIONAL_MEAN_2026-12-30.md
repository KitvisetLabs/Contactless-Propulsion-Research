# Civilian historical 2017 heterogeneous full group rounding

Extend R96 exact rounded-income solver to 2017 official annual table, with independent group money intervals and national mean fixed at offsets −.5,0,+.5. offset -0.5 0.03715–0.0372pp; offset 0 0.03825–0.0383pp; offset 0.5 0.0393–0.03935pp. The best feasible bound is 0.03715–0.0372pp at national offset-0.5; only conditional fixed national mean, continuous global optimum not yet proved. No survey weights or correction, no engineering. Next global minimum certificate.

Source: Thailand NSO [2021 Household Socio-Economic Survey Table I PDF page67](https://www.nso.go.th/nsoweb/storage/survey_detail/2023/20230503192425_47888.pdf#page=67), R101 official indexed table; R96 exact heterogeneous solver reused, numerical facts only.

[Structured result](CIVILIAN_2017_HETEROGENEOUS_ROUNDING_FIXED_NATIONAL_MEAN_2026-12-30.json), reproduce `node scripts/civilian_r102_2017_heterogeneous_rounding.mjs`; V8 independently evaluated, independent review pending.
