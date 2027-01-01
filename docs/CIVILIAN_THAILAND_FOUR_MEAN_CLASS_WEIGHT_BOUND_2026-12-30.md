# Civilian household class weight — add debt stock mean

Historical debt per all households 197,255 baht (stock, not monthly payment), additional constraint to monthly income, spending, regular travel. Five equalities incl sum weights. Enumerate 252 five-class candidates, Gaussian pivot and reconstruct means. 24 feasible candidate vertices, max24.54957% versus three-mean max30.2981%, minimum zero; exact displayed means only. No actual population weight, affordability debt service, personal prediction or engineering. Next rounding jointly and official counts.

Source: Thailand NSO 2023 SES [Figure15 p58](https://www.nso.go.th/nsoweb/downloadFile/survey/f8Q/20240702120458_45133.pdf#page=58), per-all-households debt, income, expenditure; [Table7 p90](https://www.nso.go.th/nsoweb/storage/survey_detail/2024/20240702120458_45133.pdf#page=90) historic regular local travel. Official facts only, no report redistribution implied.

[Structured result](CIVILIAN_THAILAND_FOUR_MEAN_CLASS_WEIGHT_BOUND_2026-12-30.json), reproduce `node scripts/civilian_thailand_four_mean_class_bound.mjs`; V8 verified, independent review pending.
