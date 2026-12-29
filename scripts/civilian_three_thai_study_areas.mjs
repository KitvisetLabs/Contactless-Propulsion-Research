const areas=[{name:"Chiang Mai",sample:2018,his_mc:31.2,od_mc:29.81},{name:"Udon Thani",sample:1201,his_mc:53.7,od_mc:29.53},{name:"Hat Yai",sample:1724,his_mc:48.9,od_mc:17.64}].map(r=>({...r,his_minus_od_pp:r.his_mc-r.od_mc}));
const result={areas,chiang_mai_minus_udon_his_pp:areas[0].his_mc-areas[1].his_mc,chiang_mai_minus_udon_od_pp:areas[0].od_mc-areas[1].od_mc,rank_reversal_descriptive:true,not_population_estimate:true};
if(result.chiang_mai_minus_udon_his_pp>=0||result.chiang_mai_minus_udon_od_pp<=0||Math.abs(result.chiang_mai_minus_udon_od_pp-.28)>1e-9)throw Error("rank contrast");
if(typeof console!=="undefined")console.log(JSON.stringify(result,null,2));
