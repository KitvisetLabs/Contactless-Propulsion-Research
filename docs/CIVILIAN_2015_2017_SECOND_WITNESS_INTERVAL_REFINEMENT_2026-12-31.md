# Historical civilian aggregate second-witness interval refinement

Retest z11 with 810,000 exact BigInt quadratic comparisons each on [0.95,0.97] and [0.97,0.98]. All candidate b(t)>0 (global minimum325632). First interval exactly one violating residual line ID(0,9,24,29) with quadratic coefficients [20499529728,−21390032896,37748736], scaled endpoint values positive at0.95 and negative at0.97. Second interval 24 failing, first ID(0,3,24,29). Prior [0.90,0.95] remains certified; no claim on all lines beyond. Historical civilian synthetic aggregate model only, no engineering.

สรุปไทย: ในช่วงรายได้สมมติ 0.95–0.97 พบพยานที่ทำให้ใบรับรอง z11 ไม่ครอบคลุมเพียงหนึ่งชุด ระบุรหัสและสมการตรงไว้ให้ตรวจต่อ ส่วน 0.97–0.98 มี 24 กรณี.

Thai NSO Table I [2015–19](https://catalogapi.nso.go.th/api/doc/SES_29_2.pdf#page=9), [2017–21](https://www.nso.go.th/nsoweb/storage/survey_detail/2023/20230503192425_47888.pdf#page=67), [2019–23](https://www.nso.go.th/nsoweb/downloadFile/survey/f8Q/20240702120458_45133.pdf#page=69); historical numeric facts only, source not reopened, no raw table redistribution. [R162 exact interval code](https://github.com/KitvisetLabs/Contactless-Propulsion-Research/blob/ef92b3e5d2373be86c6b8667668282f4be2263de/scripts/civilian_r162_second_witness_interval.mjs). Next exact isolating interval for the single quadratic root and verify its sign.

[Result](./CIVILIAN_2015_2017_SECOND_WITNESS_INTERVAL_REFINEMENT_2026-12-31.json), `node scripts/civilian_r163_second_witness_refinement.mjs`; V8 checked. Review pending.
