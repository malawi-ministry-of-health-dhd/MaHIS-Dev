import{O as W,aW as k,u as F,M as O,N as U,a6 as G,a_ as J,o as u,i as K,q as r,p as n,Q as i,ak as M,bY as q,bZ as v,b_ as I,f as P,c as S,F as Q,b as z,am as H,z as R,t as Y}from"../index-BHfZCfly.js";import{G as Z}from"./GoBack-zpXYgiGy.js";import{T as j}from"./Toolbar-DG-WFvPG.js";import{R as X}from"./ReusableDataTable-C5eLPZfC.js";import{E as tt}from"./ExternalReferrals-DJWLwv3y.js";import{i as l}from"./svg-DSlFgCtU.js";import{c as N,a as et}from"./Alerts-BzbymYRz.js";import{C as T}from"./CPR-OcLzbvlx.js";import{usePatientList as at}from"./patientListStore-CYwJEeXw.js";import{a as nt,b as it,c as A,d as rt}from"./aetc_realtime_mode-DshqJhAp.js";import{a as st}from"./observation_service-WSNLDcrF.js";import{s as m}from"./queue_patient-CameJe8w.js";import{closeVisit as ot,getActiveVisit as lt,openVisit as ct}from"./visits_service-D_yjPCjr.js";import{StagesService as dt}from"./stages_service-DF85v72w.js";import{u as ut,a as mt,l as ft}from"./useAETCStageRealtime-D7_1x664.js";import{aetcFinancingVisit as pt}from"./aetc_visit_financing_service-BfEOYRcT.js";import{_ as bt}from"./_plugin-vue_export-helper-DlAUqK2U.js";const gt={key:1,class:"referrals-tab"},_t=W({__name:"ScreeningList",setup(yt){const f=R([]),c=R("screening"),D=t=>{(t==="screening"||t==="externalReferrals")&&(c.value=t)},p=k(),B=["Visit Number","First Name","Last Name","Arrival Time","WaitingTime","Aggregate","Attended By","Action"],h={WaitingTime:"count from arrival",Aggregate:"count from arrival"},x={language:{emptyTable:"No patient on list"},responsive:!0,ordering:!1,buttons:[]},b=F(),g=at(),{AETCScreeningList:d}=O(g),_=t=>{const e=t?.patient||{},s=t?.identifier??t?.ID??e?.identifier??e?.ID;return{patient_id:t?.patient_id??t?.patientID??t?.person_id??e?.patient_id??e?.patientID??e?.person_id,identifier:s,ID:s}},o=()=>{f.value=nt(d.value).map(t=>[t.visit_number||"",V(t,t.given_name||""),t.family_name||"",it(t.arrival_time),A(rt(t)),A(t.arrival_time),t.last_encounter_creator||"",E(_(t))])},{setupStageRealtimeUpdates:C,teardownStageRealtimeUpdates:$,payingPatientName:V}=ut({patientDetails:{rows:()=>d.value,onUpdated:()=>o()},onUpdated:o}),E=t=>`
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
    `,L={"redirection-btn":async t=>{const e=_(t),a=await st.getPatient(e)||e,y=a?.patientID??a?.patient_id??a?.personID??a?.person_id;if(!y){Y("Patient record not found. Please refresh the screening list and try again.");return}await b.setRecord({...a,patientID:y,ID:a?.ID??a?.identifier??e.ID}),p.push("/aetc/screening")},"abscond-btn":async t=>{if(await et("Are you sure you want to abscond?")){await ot(t);const e=`${t?.identifier||t?.ID||""}`.trim();e&&(g.removeFromAllRealtimeStageLists(e),o())}},"cpr-btn":async t=>{await m(t)&&N(T,{class:"cpr-modal"})}},w={render:t=>`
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
    `,handlers:{"referral-screen-btn":async t=>{if(!await m({patient_id:t.patient_id}))return;const e=b.getPatient();if(!(await lt(e?.ID,{force:!0,patientId:e?.patientID}))?.length){const a=await ct(e);if(!a)return;await dt.addPatientToStage(e,"SCREENING",{...pt(a)})}p.push({path:"/aetc/screening",query:{referred:"1",referringFacilityId:t.location_id,referringFacilityName:t.referred_from}})},"referral-cpr-btn":async t=>{await m({patient_id:t.patient_id})&&N(T,{class:"cpr-modal"})}}};return U(d,()=>{o()},{deep:!0}),G(async()=>{o(),await C()}),J(()=>{$()}),(t,e)=>(u(),K(i(H),null,{default:r(()=>[n(j),n(i(M),{fullscreen:!0},{default:r(()=>[n(Z,{title:c.value==="screening"?"Patients waiting for screening":"External referrals"},null,8,["title"]),n(i(q),{value:c.value,class:"list-tabs",onIonChange:e[0]||(e[0]=s=>D(s.detail.value))},{default:r(()=>[n(i(v),{value:"screening"},{default:r(()=>[n(i(I),null,{default:r(()=>[...e[1]||(e[1]=[P("Waiting for screening",-1)])]),_:1})]),_:1}),n(i(v),{value:"externalReferrals"},{default:r(()=>[n(i(I),null,{default:r(()=>[...e[2]||(e[2]=[P("External referrals",-1)])]),_:1})]),_:1})]),_:1},8,["value"]),c.value==="screening"?(u(),S(Q,{key:0},[e[3]||(e[3]=z("p",{class:"list-description"},"This is a list of all patients whose names have been entered successfully on arrival and are waiting for screening",-1)),n(X,{headers:B,headerNotes:h,data:f.value,options:x,actionHandlers:L,expandOnRowTap:""},null,8,["data"])],64)):(u(),S("div",gt,[n(tt,{rowActions:w,loadPatientNameBadges:i(ft),patientNameBadgeKey:i(mt)},null,8,["loadPatientNameBadges","patientNameBadgeKey"])]))]),_:1})]),_:1}))}}),Wt=bt(_t,[["__scopeId","data-v-b12e29df"]]);export{Wt as default};
