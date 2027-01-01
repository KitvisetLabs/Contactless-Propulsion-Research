# Historical civilian aggregate second-witness bounded interval

Retest z11 reference using 810,000 exact BigInt quadratic comparisons each on income-fraction intervals [0.90,0.95] and [0.95,0.98]. All candidate b(t)>0 by global minimum325632. First interval zero failures, 17 interior minima, two endpoint-equality witnesses and one identical: z11 is exact global crossing bound under enumerated synthetic residual assumptions on that interval. Second interval fails24 comparisons (8 interior minima checks), first failure IDs(0,3,24,29), endpoint q numerators at0.95=56096351846400 and0.98=−1596840738816. Thus global bound cannot extend across second interval; not measured actual covariance. Civilian historical aggregate only, no engineering.

สรุปไทย: พบพยาน z11 คุมเกณฑ์สมมติทั้งหมดในช่วงรายได้ 0.90–0.95 แต่ช่วง 0.95–0.98 มี 24 กรณีผิด จึงยังขยายใบรับรองทั้งช่วงไม่ได้.

Thai NSO Table I [2015–19](https://catalogapi.nso.go.th/api/doc/SES_29_2.pdf#page=9), [2017–21](https://www.nso.go.th/nsoweb/storage/survey_detail/2023/20230503192425_47888.pdf#page=67), [2019–23](https://www.nso.go.th/nsoweb/downloadFile/survey/f8Q/20240702120458_45133.pdf#page=69); historical numeric facts only, source not reopened, no raw table redistribution. [R161 exact interval code](https://github.com/KitvisetLabs/Contactless-Propulsion-Research/blob/13ff006c67c653313c6f271d06862819b97c9837/scripts/civilian_r161_all_witness_interval.mjs). Next [0.95,0.97] and [0.97,0.98].

[Result](./CIVILIAN_2015_2017_SECOND_WITNESS_BOUNDED_INTERVAL_2026-12-31.json), `node scripts/civilian_r162_second_witness_interval.mjs`; V8 checked. Review pending.
