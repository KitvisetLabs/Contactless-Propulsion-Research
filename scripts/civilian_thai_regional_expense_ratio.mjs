const rows=[["Greater Bangkok",6281,1218,30464],["Central",4955,862,23047],["North",3323,642,17748],["Northeast",3407,614,17829],["South",4569,740,21429]].map(([region,combined,communication,total])=>({region,combined,communication,total,transport:combined-communication,share_pct:100*(combined-communication)/total}));
const result={rows,bangkok_minus_central_baht:rows[0].transport-rows[1].transport,bangkok_minus_central_share_pp:rows[0].share_pct-rows[1].share_pct,scope:"Thai household monthly 2024 regional means; ratios of means"};
if(result.bangkok_minus_central_baht!==970||result.bangkok_minus_central_share_pp>=0||rows[3].transport!==2793)throw Error("regional reversal");
if(typeof console!=="undefined")console.log(JSON.stringify(result,null,2));
