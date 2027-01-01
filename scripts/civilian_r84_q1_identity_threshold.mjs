// 2023 H1 Q1: units p,y in 1/2000, money in half baht.
const pLo=525n,gLo=7145n,mHi=21665n,yHi=173n;
const thresholds={nationalMeanMin:[pLo*gLo,2n*yHi],groupMeanMax:[yHi*mHi,2n*pLo],populationShareMax:[100n*yHi*mHi,2000n*gLo],incomeShareMin:[100n*pLo*gLo,2000n*mHi]};const result=Object.fromEntries(Object.entries(thresholds).map(([k,[a,b]])=>[k,{n:a.toString(),d:b.toString(),value:Number(a)/Number(b)}]));if(!(pLo*gLo>yHi*mHi))throw Error("overlap");if(typeof console!=="undefined")console.log(JSON.stringify(result));
