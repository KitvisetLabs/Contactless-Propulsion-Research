const his={sample:1724,population_study_subdistricts:404000,model_total:626154,car:313077,motorcycle:306064,public:7013,reported_car_pct:50,reported_mc_pct:48.9,reported_pt_pct:1.1};
const od={private_mixed_pct:81.99,motorcycle_pct:17.64,semi_public_pct:0.37,public_pct:null};
const result={his,od,model_volume_sum:his.car+his.motorcycle+his.public,computed_his_mc_pct:100*his.motorcycle/his.model_total,motorcycle_descriptive_pp_difference:his.reported_mc_pct-od.motorcycle_pct,mode_share_sum_od_listed:od.private_mixed_pct+od.motorcycle_pct+od.semi_public_pct,source_scope:"Hat Yai study area, distinct HIS/model and OD survey"};
if(result.model_volume_sum!==his.model_total||Math.abs(result.computed_his_mc_pct-48.9)>0.05||Math.abs(result.motorcycle_descriptive_pp_difference-31.26)>1e-9||Math.abs(result.mode_share_sum_od_listed-100)>1e-9||od.public_pct!==null)throw Error("survey arithmetic");
if(typeof console!=="undefined")console.log(JSON.stringify(result,null,2));
