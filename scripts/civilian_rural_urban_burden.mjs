const rural={miles:8600,trips:969,mean_trip_miles:8.9,hours:388},urban={miles:5600,trips:913,mean_trip_miles:6.1,hours:357};
const result={rural,urban,relative_difference_pct:Object.fromEntries(Object.keys(rural).map(k=>[k,100*(rural[k]/urban[k]-1)])),distance_reconstructed_rounded:{rural:rural.trips*rural.mean_trip_miles,urban:urban.trips*urban.mean_trip_miles},mode_specific:false};
if(result.relative_difference_pct.miles<50||result.relative_difference_pct.trips>7||result.relative_difference_pct.mean_trip_miles<40||result.mode_specific)throw Error("conditional contrast");
if(typeof console!=="undefined")console.log(JSON.stringify(result,null,2));
