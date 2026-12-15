import{O as k,aV as F,u as W,M as O,N as U,a6 as G,aZ as J,o as u,i as K,q as r,p as n,Q as i,ak as M,bX as q,bY as v,bZ as I,f as P,c as S,F as Q,b as Z,am as z,z as R,t as H}from"../index-BBsab8hc.js";import{G as X}from"./GoBack-DP2DKX_B.js";import{T as Y}from"./Toolbar-pLfP8opv.js";import{R as j}from"./ReusableDataTable-C3k6kUPC.js";import{E as tt}from"./ExternalReferrals-1p9f8sx4.js";import{i as l}from"./svg-DSlFgCtU.js";import{c as N,a as et}from"./Alerts-BhhrhOLr.js";import{C as T}from"./CPR-tK7IGiVU.js";import{usePatientList as at}from"./patientListStore-g1jchaa_.js";import{a as nt,b as it,c as A,d as rt}from"./aetc_realtime_mode-slJL_BoO.js";import{a as st}from"./observation_service-ASxMOpT_.js";import{s as m}from"./queue_patient-4AWMPWLg.js";import{closeVisit as ot,getActiveVisit as lt,openVisit as ct}from"./visits_service-BhGwMix9.js";import{StagesService as dt}from"./stages_service-DSj0Tn1N.js";import{u as ut,a as mt,l as ft}from"./useAETCStageRealtime-Cj3IIMW4.js";import{aetcFinancingVisit as pt}from"./aetc_visit_financing_service-LCVDS6wp.js";import{_ as bt}from"./_plugin-vue_export-helper-DlAUqK2U.js";const gt={key:1,class:"referrals-tab"},_t=k({__name:"ScreeningList",setup(yt){const f=R([]),c=R("screening"),D=t=>{(t==="screening"||t==="externalReferrals")&&(c.value=t)},p=F(),B=["Visit Number","First Name","Last Name","Arrival Time","WaitingTime","Aggregate","Attended By","Action"],h={WaitingTime:"count from arrival",Aggregate:"count from arrival"},x={language:{emptyTable:"No patient on list"},responsive:!0,ordering:!1,buttons:[]},b=W(),g=at(),{AETCScreeningList:d}=O(g),_=t=>{const e=t?.patient||{},s=t?.identifier??t?.ID??e?.identifier??e?.ID;return{patient_id:t?.patient_id??t?.patientID??t?.person_id??e?.patient_id??e?.patientID??e?.person_id,identifier:s,ID:s}},o=()=>{f.value=nt(d.value).map(t=>[t.visit_number||"",$(t,t.given_name||""),t.family_name||"",it(t.arrival_time),A(rt(t)),A(t.arrival_time),t.last_encounter_creator||"",E(_(t))])},{setupStageRealtimeUpdates:C,teardownStageRealtimeUpdates:V,payingPatientName:$}=ut({patientDetails:{rows:()=>d.value,onUpdated:()=>o()},onUpdated:o}),E=t=>`
        <button class="btn btn-outline-danger btn-sm btn-table redirection-btn" 
                style="color:rgb(0, 100, 1)" 
                data-id='${JSON.stringify(t)}'>
            ${l.redirection}
        </button>
        <button class="btn btn-outline-danger btn-sm btn-table abscond-btn" 
                style="color: rgba(0, 0, 0, 0.54);" 
                data-id='${JSON.stringify(t)}'>
            ${l.abscond}
        </button>
        <button class="btn btn-outline-danger btn-sm btn-table cpr-btn" 
                style="color: red;" 
                data-id='${JSON.stringify(t)}'>
            ${l.cpr}
        </button>
    `,L={"redirection-btn":async t=>{const e=_(t),a=await st.getPatient(e)||e,y=a?.patientID??a?.patient_id??a?.personID??a?.person_id;if(!y){H("Patient record not found. Please refresh the screening list and try again.");return}await b.setRecord({...a,patientID:y,ID:a?.ID??a?.identifier??e.ID}),p.push("/aetc/screening")},"abscond-btn":async t=>{if(await et("Are you sure you want to abscond?")){await ot(t);const e=`${t?.identifier||t?.ID||""}`.trim();e&&(g.removeFromAllRealtimeStageLists(e),o())}},"cpr-btn":async t=>{await m(t)&&N(T,{class:"cpr-modal"})}},w={render:t=>`
        <button class="btn btn-outline-danger btn-sm btn-table referral-screen-btn"
                style="color:rgb(0, 100, 1)"
                data-encounter-id="${t.encounter_id}">
            ${l.redirection}
        </button>
        <button class="btn btn-outline-danger btn-sm btn-table referral-cpr-btn"
                style="color: red;"
                data-encounter-id="${t.encounter_id}">
            ${l.cpr}
        </button>
    `,handlers:{"referral-screen-btn":async t=>{if(!await m({patient_id:t.patient_id}))return;const e=b.getPatient();if(!(await lt(e?.ID,{force:!0,patientId:e?.patientID}))?.length){const a=await ct(e);if(!a)return;await dt.addPatientToStage(e,"SCREENING",{...pt(a)})}p.push({path:"/aetc/screening",query:{referred:"1",referringFacilityId:t.location_id,referringFacilityName:t.referred_from}})},"referral-cpr-btn":async t=>{await m({patient_id:t.patient_id})&&N(T,{class:"cpr-modal"})}}};return U(d,()=>{o()},{deep:!0}),G(async()=>{o(),await C()}),J(()=>{V()}),(t,e)=>(u(),K(i(z),null,{default:r(()=>[n(Y),n(i(M),{fullscreen:!0},{default:r(()=>[n(X,{title:c.value==="screening"?"Patients waiting for screening":"External referrals"},null,8,["title"]),n(i(q),{value:c.value,class:"list-tabs",onIonChange:e[0]||(e[0]=s=>D(s.detail.value))},{default:r(()=>[n(i(v),{value:"screening"},{default:r(()=>[n(i(I),null,{default:r(()=>[...e[1]||(e[1]=[P("Waiting for screening",-1)])]),_:1})]),_:1}),n(i(v),{value:"externalReferrals"},{default:r(()=>[n(i(I),null,{default:r(()=>[...e[2]||(e[2]=[P("External referrals",-1)])]),_:1})]),_:1})]),_:1},8,["value"]),c.value==="screening"?(u(),S(Q,{key:0},[e[3]||(e[3]=Z("p",{class:"list-description"},"This is a list of all patients whose names have been entered successfully on arrival and are waiting for screening",-1)),n(j,{headers:B,headerNotes:h,data:f.value,options:x,actionHandlers:L,expandOnRowTap:""},null,8,["data"])],64)):(u(),S("div",gt,[n(tt,{rowActions:w,loadPatientNameBadges:i(ft),patientNameBadgeKey:i(mt)},null,8,["loadPatientNameBadges","patientNameBadgeKey"])]))]),_:1})]),_:1}))}}),kt=bt(_t,[["__scopeId","data-v-b12e29df"]]);export{kt as default};
