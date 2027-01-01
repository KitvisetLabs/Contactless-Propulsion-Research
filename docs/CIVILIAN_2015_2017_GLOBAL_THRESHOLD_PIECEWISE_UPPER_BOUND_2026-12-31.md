# Historical civilian aggregate piecewise upper bound

R180 convexity implies upper bound via two secants sharing true threshold at .9 rather than single endpoint chord. Piecewise secants have increasing slopes, equal true threshold at knots; upper-vs-old chord reduction triangular, exact area G/2 and peak G at .9. Retain lower envelope unchanged; no real data inference.

สรุปไทย: แบ่งเส้นเชื่อมด้านบนสองช่วงที่ .9 ด้วยความนูนของแบบจำลอง แล้วคำนวณพื้นที่ที่ลดลงแบบตรง.

Thai NSO Table I [2015–19](https://catalogapi.nso.go.th/api/doc/SES_29_2.pdf#page=9), [2017–21](https://www.nso.go.th/nsoweb/storage/survey_detail/2023/20230503192425_47888.pdf#page=67), [2019–23](https://www.nso.go.th/nsoweb/downloadFile/survey/f8Q/20240702120458_45133.pdf#page=69); inherited facts not reopened. [R208](https://github.com/KitvisetLabs/Contactless-Propulsion-Research/blob/b952a853b904d035ee7581a6c2b21c6c31c3f71a/scripts/civilian_r208_peak_width_invariance.mjs). Next integrated new width.

[Result](./CIVILIAN_2015_2017_GLOBAL_THRESHOLD_PIECEWISE_UPPER_BOUND_2026-12-31.json), `node scripts/civilian_r209_piecewise_upper.mjs`; V8 checked. Review pending.
