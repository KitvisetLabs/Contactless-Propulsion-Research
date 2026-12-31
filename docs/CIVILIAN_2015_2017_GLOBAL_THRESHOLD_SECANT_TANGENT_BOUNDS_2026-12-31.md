# Historical civilian aggregate threshold secant/tangent bounds

From certified convex continuous T(t), upper chord C=(1−t)1197/1409+t·1084/1409. Lower bound max of endpoint tangents: max(1197/1409−(163207/1985281)t,1084/1409). Independently evaluate exact rational active witness on all 101 hundredth-grid samples, compute upper/lower gaps with BigInt; zero violations. Maximum sampled chord gap at0.90, exact32859/19895080 (~.0016516). Global bounds follow convexity, sampled maximum not continuous maximum certification. Historical civilian aggregate model only, no engineering or actual covariance.

สรุปไทย: ใช้ความนูนที่พิสูจน์แล้วสร้างขอบบนเส้นเชื่อมปลายและขอบล่างเส้นสัมผัส ตรวจซ้ำ 101 จุดจำนวนตรรกยะผ่านทั้งหมด ค่าต่างมากสุดที่พบในกริดอยู่ 0.90 แต่ไม่อ้างว่าเป็นค่าสูงสุดต่อเนื่อง.

Thai NSO Table I [2015–19](https://catalogapi.nso.go.th/api/doc/SES_29_2.pdf#page=9), [2017–21](https://www.nso.go.th/nsoweb/storage/survey_detail/2023/20230503192425_47888.pdf#page=67), [2019–23](https://www.nso.go.th/nsoweb/downloadFile/survey/f8Q/20240702120458_45133.pdf#page=69); historical numeric facts only, source not reopened, no raw table redistribution. [R178 exact piecewise ledger](https://github.com/KitvisetLabs/Contactless-Propulsion-Research/blob/c6d385907dc6fe1242b0a9f88dca327add5d585b/docs/CIVILIAN_2015_2017_GLOBAL_PIECEWISE_THRESHOLD_LEDGER_2026-12-31.json), [R180 convexity](https://github.com/KitvisetLabs/Contactless-Propulsion-Research/blob/a0bc530073abe7c09382aff2dc9c402431f71b0f/scripts/civilian_r180_threshold_convexity.mjs). Next exact max chord gap via derivative signs at t=.9.

[Result](./CIVILIAN_2015_2017_GLOBAL_THRESHOLD_SECANT_TANGENT_BOUNDS_2026-12-31.json), `node scripts/civilian_r181_threshold_secant_tangent.mjs`; V8 checked. Review pending.
