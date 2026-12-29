const values=[["walk",0.7,0.7],["car_van_driver",10.2,7.7],["local_bus",7.2,4.9],["nonlocal_bus",88.6,101.3],["surface_rail",56.0,32.2],["taxi_minicab",10.5,6.4],["all_modes",8.9,6.1]];
const rows=values.map(([id,rural,urban])=>({id,rural,urban,relative_pct:100*(rural/urban-1)}));
const result={rows,unlisted:["motorcycle"],universal_rural_longer_rejected:rows.some(r=>r.relative_pct<0),scope:"average trip length, miles, rounded 0.1; 2024 England 2021 urban rural classification"};
if(!result.universal_rural_longer_rejected||rows[0].relative_pct!==0||rows[3].relative_pct>=0||rows[1].relative_pct<30||rows[1].relative_pct>35)throw Error("mode contrast");
if(typeof console!=="undefined")console.log(JSON.stringify(result,null,2));
