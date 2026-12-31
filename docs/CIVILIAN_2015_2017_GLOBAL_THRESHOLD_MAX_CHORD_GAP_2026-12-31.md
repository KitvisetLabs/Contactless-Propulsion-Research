# Historical civilian aggregate exact maximum chord gap

R181 sampled max at t=9/10; now global proof. Chord slope −113/1409. At switch t=.9, threshold one-sided derivatives −163207/1993744 (left), −475501/5981232 (right). Thus gap derivative left4665591/2809185296>0; right−5898307/8427555888<0. Global threshold convexity R180 implies chord-minus-threshold concave, so strict sign crossing at .9 yields unique global maximum there. Exact threshold10953/14120, chord10953/14090, max gap32859/19895080. Historical synthetic aggregate assumptions only, no engineering or actual covariance.

สรุปไทย: พิสูจน์ค่าสูงสุดของช่องว่างระหว่างเส้นเชื่อมปลายกับเกณฑ์ได้ที่ 0.9 พอดี โดยอนุพันธ์ซ้ายของช่องว่างเป็นบวกและขวาเป็นลบ ค่าต่างตรง 32859/19895080 เป็นผลแบบจำลองสมมติ.

Thai NSO Table I [2015–19](https://catalogapi.nso.go.th/api/doc/SES_29_2.pdf#page=9), [2017–21](https://www.nso.go.th/nsoweb/storage/survey_detail/2023/20230503192425_47888.pdf#page=67), [2019–23](https://www.nso.go.th/nsoweb/downloadFile/survey/f8Q/20240702120458_45133.pdf#page=69); historical numeric facts only, source not reopened, no raw table redistribution. [R178 exact ledger](https://github.com/KitvisetLabs/Contactless-Propulsion-Research/blob/c6d385907dc6fe1242b0a9f88dca327add5d585b/docs/CIVILIAN_2015_2017_GLOBAL_PIECEWISE_THRESHOLD_LEDGER_2026-12-31.json), [R181 sampled bounds](https://github.com/KitvisetLabs/Contactless-Propulsion-Research/blob/3ae5e8ec1aabe02a884afa3da0c60b7a0829d410/scripts/civilian_r181_threshold_secant_tangent.mjs). Next exact maximum uncertainty width between chord and tangent lower bound.

[Result](./CIVILIAN_2015_2017_GLOBAL_THRESHOLD_MAX_CHORD_GAP_2026-12-31.json), `node scripts/civilian_r182_max_chord_gap.mjs`; V8 checked. Review pending.
