const i=(s,t,u)=>s.filter(e=>e?.status!=="unsaved"||!u.includes(Number(e?.encounter_type))||t.includes(e));export{i as w};
