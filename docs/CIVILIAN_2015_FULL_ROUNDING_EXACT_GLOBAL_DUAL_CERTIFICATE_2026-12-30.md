# Civilian historical 2015 full-rounding global exact dual

Search valid affine lower bounds on weighted income using pivot group mean and population-radius or income-share kink constraints, then verify exact candidate using full heterogeneous rounding solver. Every candidate gap to target decreases with M, so favorable national upper endpoint gives global lower bound over all national rounding values. Found certificate pivot 14735, radius 6695033/459587664pp≈0.01456747759878951; exact feasible and tighter rejected. This proves closed full rounding conditional optimum for 2015. No actual survey weights or engineering. Next open/half-open tie behavior.

Source: Thailand NSO [Table I 2015/2017/2019 PDF page9](https://catalogapi.nso.go.th/api/doc/SES_29_2.pdf#page=9), R105 official indexed source printed32. R98 global dual method, R106 solver; selective historical numeric facts.

[Structured result](CIVILIAN_2015_FULL_ROUNDING_EXACT_GLOBAL_DUAL_CERTIFICATE_2026-12-30.json), reproduce `node scripts/civilian_r107_2015_full_rounding_dual.mjs`; V8 independently evaluated, independent review pending.
