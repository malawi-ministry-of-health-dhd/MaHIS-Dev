function t(o,e){const d=e.hasBedData?e.occupied:o,a=e.hasBedData?e.total:0;return{occupied:d,beds:a,hasBedData:e.hasBedData,occupancyPct:a>0?Math.round(d/a*100):0}}export{t as b};
