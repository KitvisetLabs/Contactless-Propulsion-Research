# Civilian Bangkok — adjusted table rounding feasibility

Table4-6 prints 0.01 million trip/day cells and row/column totals that need not reconcile exactly. Construct independent synthetic thousandth-million cells within ±0.004 of printed values, with each printed margin and grand within same tolerance. Seeded bounded search finds a valid witness for both HTS and adjusted stages; witness not actual raw data, no claim of true source rounding method. Printed discrepancies alone do not establish error. Historical aggregate service only, no routing or technical vehicle work.

Source: Thailand OTP, Bangkok Travel Demand Survey 2022 executive summary Oct 2023 [Table4-6 PDF50](https://www.otp.go.th/uploads/tiny_uploads/ProjectOTP/2566/Project05/3_Executive_Summary_Report_eng.pdf#page=50), accessed 2026-12-29 official indexed page. Selected historical aggregate numeric cells; original rounding witness.

[Structured result](CIVILIAN_BANGKOK_ADJUSTMENT_MARGIN_ROUNDING_WITNESS_2026-12-29.json), reproduce `node scripts/civilian_bangkok_adjustment_margin_rounding.mjs`; V8 verified, independent review pending.
