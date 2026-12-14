import{H as k,D as W,E as O,S as F,as as U,f as G,l as r,I as i,x as y,Q as J,o as u,k as n,a3 as K,aN as H,aO as I,aP as P,e as S,c as R,F as M,b as Q,a5 as q}from"../index-ChbLfHfU.js";import{G as j}from"./GoBack-CArhZJBx.js";import{T as z}from"./Toolbar-DAVUrEfi.js";import{R as X}from"./ReusableDataTable-UkGY_EBM.js";import{E as Y}from"./ExternalReferrals-xC1Ry66e.js";import{i as l}from"./svg-DSlFgCtU.js";import{c as T,a as Z}from"./Alerts-Dntk3I6T.js";import{C as N}from"./CPR-BJXze8kA.js";import{usePatientList as tt}from"./patientListStore-D-aV--k8.js";import{a as et,b as at,c as D,d as nt}from"./aetc_realtime_mode-VIMmQolJ.js";import{a as it}from"./observation_service-BCw5ekpw.js";import{s as m}from"./queue_patient-CLf6NCwZ.js";import{closeVisit as rt,getActiveVisit as st,openVisit as ot}from"./visits_service-CebtihCX.js";import{StagesService as lt}from"./stages_service-BozQdlLK.js";import{u as ct,a as dt,l as ut}from"./useAETCStageRealtime-Cq2203Eu.js";import{aetcFinancingVisit as mt}from"./aetc_visit_financing_service-y8O7M-Rf.js";import{useDemographicsStore as ft}from"./DemographicStore-_QjW5_86.js";import{toastWarning as pt}from"./toasts-BnTH4Nfh.js";import{_ as bt}from"./_plugin-vue_export-helper-DlAUqK2U.js";const gt={key:1,class:"referrals-tab"},_t=k({__name:"ScreeningList",setup(vt){const f=y([]),c=y("screening"),A=t=>{(t==="screening"||t==="externalReferrals")&&(c.value=t)},p=J(),B=["Visit Number","First Name","Last Name","Arrival Time","WaitingTime","Aggregate","Attended By","Action"],h={WaitingTime:"count from arrival",Aggregate:"count from arrival"},x={language:{emptyTable:"No patient on list"},responsive:!0,ordering:!1,buttons:[]},b=ft(),g=tt(),{AETCScreeningList:d}=W(g),_=t=>{const e=t?.patient||{},s=t?.identifier??t?.ID??e?.identifier??e?.ID;return{patient_id:t?.patient_id??t?.patientID??t?.person_id??e?.patient_id??e?.patientID??e?.person_id,identifier:s,ID:s}},o=()=>{f.value=et(d.value).map(t=>[t.visit_number||"",E(t,t.given_name||""),t.family_name||"",at(t.arrival_time),D(nt(t)),D(t.arrival_time),t.last_encounter_creator||"",V(_(t))])},{setupStageRealtimeUpdates:C,teardownStageRealtimeUpdates:$,payingPatientName:E}=ct({patientDetails:{rows:()=>d.value,onUpdated:()=>o()},onUpdated:o}),V=t=>`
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
    `,L={"redirection-btn":async t=>{const e=_(t),a=await it.getPatient(e)||e,v=a?.patientID??a?.patient_id??a?.personID??a?.person_id;if(!v){pt("Patient record not found. Please refresh the screening list and try again.");return}await b.setRecord({...a,patientID:v,ID:a?.ID??a?.identifier??e.ID}),p.push("/aetc/screening")},"abscond-btn":async t=>{if(await Z("Are you sure you want to abscond?")){await rt(t);const e=`${t?.identifier||t?.ID||""}`.trim();e&&(g.removeFromAllRealtimeStageLists(e),o())}},"cpr-btn":async t=>{await m(t)&&T(N,{class:"cpr-modal"})}},w={render:t=>`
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
    `,handlers:{"referral-screen-btn":async t=>{if(!await m({patient_id:t.patient_id}))return;const e=b.getPatient();if(!(await st(e?.ID,{force:!0,patientId:e?.patientID}))?.length){const a=await ot(e);if(!a)return;await lt.addPatientToStage(e,"SCREENING",{...mt(a)})}p.push({path:"/aetc/screening",query:{referred:"1"}})},"referral-cpr-btn":async t=>{await m({patient_id:t.patient_id})&&T(N,{class:"cpr-modal"})}}};return O(d,()=>{o()},{deep:!0}),F(async()=>{o(),await C()}),U(()=>{$()}),(t,e)=>(u(),G(i(q),null,{default:r(()=>[n(z),n(i(K),{fullscreen:!0},{default:r(()=>[n(j,{title:c.value==="screening"?"Patients waiting for screening":"External referrals"},null,8,["title"]),n(i(H),{value:c.value,class:"list-tabs",onIonChange:e[0]||(e[0]=s=>A(s.detail.value))},{default:r(()=>[n(i(I),{value:"screening"},{default:r(()=>[n(i(P),null,{default:r(()=>[...e[1]||(e[1]=[S("Waiting for screening",-1)])]),_:1})]),_:1}),n(i(I),{value:"externalReferrals"},{default:r(()=>[n(i(P),null,{default:r(()=>[...e[2]||(e[2]=[S("External referrals",-1)])]),_:1})]),_:1})]),_:1},8,["value"]),c.value==="screening"?(u(),R(M,{key:0},[e[3]||(e[3]=Q("p",{class:"list-description"},"This is a list of all patients whose names have been entered successfully on arrival and are waiting for screening",-1)),n(X,{headers:B,headerNotes:h,data:f.value,options:x,actionHandlers:L,expandOnRowTap:""},null,8,["data"])],64)):(u(),R("div",gt,[n(Y,{rowActions:w,loadPatientNameBadges:i(ut),patientNameBadgeKey:i(dt)},null,8,["loadPatientNameBadges","patientNameBadgeKey"])]))]),_:1})]),_:1}))}}),Ot=bt(_t,[["__scopeId","data-v-89b5b16d"]]);export{Ot as default};
