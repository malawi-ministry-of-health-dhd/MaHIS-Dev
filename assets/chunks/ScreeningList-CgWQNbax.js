import{Q as F,aY as W,u as k,N as O,O as U,a8 as G,b0 as J,o as u,j as K,s as r,q as n,R as i,am as q,b_ as M,b$ as v,c0 as I,h as P,c as S,F as Q,e as j,ao as H,A as R,t as Y}from"../index-Cx4SMerT.js";import{G as z}from"./GoBack-DutFCjSt.js";import{T as X}from"./Toolbar-DN04UYXH.js";import{R as Z}from"./ReusableDataTable-CR8MN2Z7.js";import{E as ee}from"./ExternalReferrals-CKtIz9Z2.js";import{i as c}from"./svg-DSlFgCtU.js";import{c as N,a as te}from"./Alerts-DknyEkDf.js";import{C as T}from"./CPR--KnU0Nxt.js";import{usePatientList as ae}from"./patientListStore-vqiU6pdo.js";import{a as ne,b as ie,c as A,d as re}from"./aetc_realtime_mode-B2rN8gRL.js";import{a as se}from"./observation_service-8bDa4JFA.js";import{s as m}from"./queue_patient-CUUjONde.js";import{closeVisit as oe,getActiveVisit as ce,openVisit as le}from"./visits_service-DcVQ-4oi.js";import{StagesService as de}from"./stages_service-1CXsmsE0.js";import{u as ue,a as me,l as fe}from"./useAETCStageRealtime-C_A1100a.js";import{aetcFinancingVisit as pe}from"./aetc_visit_financing_service-BrKhMOFA.js";import{_ as ge}from"./_plugin-vue_export-helper-DlAUqK2U.js";const be={key:1,class:"referrals-tab"},_e=F({__name:"ScreeningList",setup(ye){const f=R([]),l=R("screening"),D=e=>{(e==="screening"||e==="externalReferrals")&&(l.value=e)},p=W(),B=["Visit Number","First Name","Last Name","Arrival Time","WaitingTime","Aggregate","Attended By","Action"],h={WaitingTime:"count from arrival",Aggregate:"count from arrival"},$={language:{emptyTable:"No patient on list"},responsive:!0,ordering:!1,buttons:[]},g=k(),b=ae(),{AETCScreeningList:d}=O(b),_=e=>{const t=e?.patient||{},s=e?.identifier??e?.ID??t?.identifier??t?.ID;return{patient_id:e?.patient_id??e?.patientID??e?.person_id??t?.patient_id??t?.patientID??t?.person_id,identifier:s,ID:s}},o=()=>{f.value=ne(d.value).map(e=>[e.visit_number||"",V(e,e.given_name||""),e.family_name||"",ie(e.arrival_time),A(re(e)),A(e.arrival_time),e.last_encounter_creator||"",E(_(e))])},{setupStageRealtimeUpdates:x,teardownStageRealtimeUpdates:C,payingPatientName:V}=ue({patientDetails:{rows:()=>d.value,onUpdated:()=>o()},onUpdated:o}),E=e=>`
        <button class="btn btn-outline-danger btn-sm btn-table redirection-btn" 
                style="color:rgb(0, 100, 1)" 
                data-id='${JSON.stringify(e)}'>
            ${c.redirection}
        </button>
        <button class="btn btn-outline-danger btn-sm btn-table abscond-btn" 
                style="color: rgba(0, 0, 0, 0.54);" 
                data-id='${JSON.stringify(e)}'>
            ${c.abscond}
        </button>
        <button class="btn btn-outline-danger btn-sm btn-table cpr-btn" 
                style="color: red;" 
                data-id='${JSON.stringify(e)}'>
            ${c.cpr}
        </button>
    `,L={"redirection-btn":async e=>{const t=_(e),a=await se.getPatient(t)||t,y=a?.patientID??a?.patient_id??a?.personID??a?.person_id;if(!y){Y("Patient record not found. Please refresh the screening list and try again.");return}await g.setRecord({...a,patientID:y,ID:a?.ID??a?.identifier??t.ID}),p.push("/aetc/screening")},"abscond-btn":async e=>{if(await te("Are you sure you want to abscond?")){await oe(e);const t=`${e?.identifier||e?.ID||""}`.trim();t&&(b.removeFromAllRealtimeStageLists(t),o())}},"cpr-btn":async e=>{await m(e)&&N(T,{class:"cpr-modal"})}},w={render:e=>`
        <button class="btn btn-outline-danger btn-sm btn-table referral-screen-btn"
                style="color:rgb(0, 100, 1)"
                data-encounter-id="${e.encounter_id}">
            ${c.redirection}
        </button>
        <button class="btn btn-outline-danger btn-sm btn-table referral-cpr-btn"
                style="color: red;"
                data-encounter-id="${e.encounter_id}">
            ${c.cpr}
        </button>
    `,handlers:{"referral-screen-btn":async e=>{if(!await m({patient_id:e.patient_id}))return;const t=g.getPatient();if(!(await ce(t?.ID,{force:!0,patientId:t?.patientID}))?.length){const a=await le(t);if(!a)return;await de.addPatientToStage(t,"SCREENING",{...pe(a)})}p.push({path:"/aetc/screening",query:{referred:"1",referringFacilityId:e.location_id,referringFacilityName:e.referred_from}})},"referral-cpr-btn":async e=>{await m({patient_id:e.patient_id})&&N(T,{class:"cpr-modal"})}}};return U(d,()=>{o()},{deep:!0}),G(async()=>{o(),await x()}),J(()=>{C()}),(e,t)=>(u(),K(i(H),null,{default:r(()=>[n(X),n(i(q),{fullscreen:!0},{default:r(()=>[n(z,{title:l.value==="screening"?"Patients waiting for screening":"External referrals"},null,8,["title"]),n(i(M),{value:l.value,class:"list-tabs",onIonChange:t[0]||(t[0]=s=>D(s.detail.value))},{default:r(()=>[n(i(v),{value:"screening"},{default:r(()=>[n(i(I),null,{default:r(()=>[...t[1]||(t[1]=[P("Waiting for screening",-1)])]),_:1})]),_:1}),n(i(v),{value:"externalReferrals"},{default:r(()=>[n(i(I),null,{default:r(()=>[...t[2]||(t[2]=[P("External referrals",-1)])]),_:1})]),_:1})]),_:1},8,["value"]),l.value==="screening"?(u(),S(Q,{key:0},[t[3]||(t[3]=j("p",{class:"list-description"},"This is a list of all patients whose names have been entered successfully on arrival and are waiting for screening",-1)),n(Z,{headers:B,headerNotes:h,data:f.value,options:$,actionHandlers:L,expandOnRowTap:""},null,8,["data"])],64)):(u(),S("div",be,[n(ee,{rowActions:w,loadPatientNameBadges:i(fe),patientNameBadgeKey:i(me)},null,8,["loadPatientNameBadges","patientNameBadgeKey"])]))]),_:1})]),_:1}))}}),Fe=ge(_e,[["__scopeId","data-v-b12e29df"]]);export{Fe as default};
