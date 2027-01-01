# Historical civilian aggregate second-witness root isolation

R163 found exactly one failing residual line (0,9,24,29) on [0.95,0.97] against z11 reference. Recompute z9 affine pair (a,b)=(−1824512,339712)+(158976,163584)t and z11 pair=(−1833984,330240)+(168448,173568)t. Exact cross-product polynomial q=20499529728−21390032896t+37748736t², strictly decreasing on [0.95,0.97]. BigInt root bracket [959994717/1e9,959994718/1e9] opposite endpoint signs. All other lines nonnegative at z11 crossing throughout interval from R163. Thus z11 remains global crossing until this unique pairwise equality, then z9 exceeds it and is global on remaining interval because all others ≤z11 and all b>0. This proves only the enumerated historical synthetic residual model, not actual covariance or engineering.

สรุปไทย: แยกรากสมการได้แคบถึงช่วง 0.959994717–0.959994718 ด้วยจำนวนเต็ม และอธิบายจุดเปลี่ยนพยานในช่วงสมมติ 0.95–0.97 ได้โดยอาศัยผลตรวจครบพยานเดิม.

Thai NSO Table I [2015–19](https://catalogapi.nso.go.th/api/doc/SES_29_2.pdf#page=9), [2017–21](https://www.nso.go.th/nsoweb/storage/survey_detail/2023/20230503192425_47888.pdf#page=67), [2019–23](https://www.nso.go.th/nsoweb/downloadFile/survey/f8Q/20240702120458_45133.pdf#page=69); historical numeric facts only, source not reopened, no raw table redistribution. [R163 exact interval code](https://github.com/KitvisetLabs/Contactless-Propulsion-Research/blob/b0f842d478edc65f3a7b96b2fe65df4847876d35/scripts/civilian_r163_second_witness_refinement.mjs). Next all-witness z9 test on[0.97,0.98].

[Result](./CIVILIAN_2015_2017_SECOND_WITNESS_ROOT_ISOLATION_2026-12-31.json), `node scripts/civilian_r164_second_witness_root.mjs`; V8 checked. Review pending.
