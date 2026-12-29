# Civilian purpose-weight rounding sensitivity

Under nearest reported rounding assumptions (population shares ±.0005, travel participation ±.005, purpose rates ±.005), use monotonic numerator/denominator bounds on traveler-conditioned rate. All four conservative intervals overlap published rounding intervals. These loose bounding intervals ignore sum-to-one correlations, hence compatibility only; no proof of exact weights, independence or actual travel. R04 matched conditions and marginal distinction. No engineering.

Source: KitvisetLabs R04 matched-conditions-and-marginals group https://github.com/KitvisetLabs/Love-Money-AI-GPTs/blob/0c3442f9d519aa532b3b10667f28ffc9db4a4466/research/integration/CROSS_PROJECT_INTEGRATION_R04.md ; project-owned Apache-2.0 where authorized; original source terms retained. ; Thailand OTP A21 Consultant/PlanPro/TransConsult Bangkok Travel Demand Survey 2022 executive report Oct2023 population PDF21 and participation/purpose PDF25 https://www.otp.go.th/uploads/tiny_uploads/ProjectOTP/2566/Project05/3_Executive_Summary_Report_eng.pdf#page=25 ; selected facts reference only.

[Structured result](CIVILIAN_BANGKOK_PURPOSE_ROUNDING_SENSITIVITY_2026-12-29.json). Reproduce: `node scripts/civilian_bangkok_purpose_rounding_sensitivity.mjs`; V8 checked, independent review pending.
