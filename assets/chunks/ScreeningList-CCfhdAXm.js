import{H as k,D as W,E as O,S as F,as as U,f as G,l as i,I as r,x as S,Q as H,o as u,k as a,a3 as J,aM as M,aN as y,aO as I,e as R,c as T,F as Q,b as q,a5 as j}from"../index-Co6SvyPu.js";import{G as z}from"./GoBack-Byo0fqq1.js";import{T as K}from"./Toolbar-DUIXPG-u.js";import{R as X}from"./ReusableDataTable-DntVDK41.js";import{E as Y}from"./ExternalReferrals-Bh-QYRai.js";import{i as c}from"./svg-DSlFgCtU.js";import{c as D,a as Z}from"./Alerts-XKrzXdgm.js";import{C as h}from"./CPR-DCSXmldr.js";import{usePatientList as tt}from"./patientListStore-BaNr2Gwq.js";import{a as et,b as at,c as A,d as nt}from"./aetc_realtime_mode-B6TzHt0v.js";import{a as it}from"./observation_service-A-kASF3p.js";import{s as f}from"./queue_patient-CR2IYzUQ.js";import{closeVisit as rt,getActiveVisit as st,openVisit as ot}from"./visits_service-B0gavvGT.js";import{StagesService as ct}from"./stages_service-NuL9m90h.js";import{u as lt}from"./useAETCStageRealtime-DE4uMiAR.js";import{useDemographicsStore as dt}from"./DemographicStore-tdvIWhYf.js";import{toastWarning as ut}from"./toasts-DwYxi4qD.js";import{_ as ft}from"./_plugin-vue_export-helper-DlAUqK2U.js";const mt={key:1,class:"referrals-tab"},pt=k({__name:"ScreeningList",setup(bt){const m=S([]),l=S("screening"),P=t=>{(t==="screening"||t==="externalReferrals")&&(l.value=t)},p=H(),N=["Visit Number","First Name","Last Name","Arrival Time","WaitingTime","Aggregate","Attended By","HTS Status","Action"],x={WaitingTime:"count from arrival",Aggregate:"count from arrival"},C={language:{emptyTable:"No patient on list"},responsive:!0,ordering:!1,buttons:[]},b=dt(),g=tt(),{AETCScreeningList:d}=W(g),_=t=>{const e=t?.patient||{},s=t?.identifier??t?.ID??e?.identifier??e?.ID;return{patient_id:t?.patient_id??t?.patientID??t?.person_id??e?.patient_id??e?.patientID??e?.person_id,identifier:s,ID:s}},o=()=>{m.value=et(d.value).map(t=>[t.visit_number||"",t.given_name||"",t.family_name||"",at(t.arrival_time),A(nt(t)),A(t.arrival_time),t.last_encounter_creator||"",E(t),L(_(t))])},{setupStageRealtimeUpdates:$,teardownStageRealtimeUpdates:B,htsStatusFor:E}=lt({hts:{rows:()=>d.value,onUpdated:()=>o()},onUpdated:o}),L=t=>`
        <button class="btn btn-outline-danger btn-sm btn-table redirection-btn" 
                style="color:rgb(0, 100, 1)" 
                data-id='${JSON.stringify(t)}'>
            ${c.redirection}
        </button>
        <button class="btn btn-outline-danger btn-sm btn-table abscond-btn" 
                style="color: rgba(0, 0, 0, 0.54);" 
                data-id='${JSON.stringify(t)}'>
            ${c.abscond}
        </button>
        <button class="btn btn-outline-danger btn-sm btn-table cpr-btn" 
                style="color: red;" 
                data-id='${JSON.stringify(t)}'>
            ${c.cpr}
        </button>
    `,V={"redirection-btn":async t=>{const e=_(t),n=await it.getPatient(e)||e,v=n?.patientID??n?.patient_id??n?.personID??n?.person_id;if(!v){ut("Patient record not found. Please refresh the screening list and try again.");return}await b.setRecord({...n,patientID:v,ID:n?.ID??n?.identifier??e.ID}),p.push("/aetc/screening")},"abscond-btn":async t=>{if(await Z("Are you sure you want to abscond?")){await rt(t);const e=`${t?.identifier||t?.ID||""}`.trim();e&&(g.removeFromAllRealtimeStageLists(e),o())}},"cpr-btn":async t=>{await f(t)&&D(h,{class:"cpr-modal"})}},w={render:t=>`
        <button class="btn btn-outline-danger btn-sm btn-table referral-screen-btn"
                style="color:rgb(0, 100, 1)"
                data-encounter-id="${t.encounter_id}">
            ${c.redirection}
        </button>
        <button class="btn btn-outline-danger btn-sm btn-table referral-cpr-btn"
                style="color: red;"
                data-encounter-id="${t.encounter_id}">
            ${c.cpr}
        </button>
    `,handlers:{"referral-screen-btn":async t=>{if(!await f({patient_id:t.patient_id}))return;const e=b.getPatient();if(!(await st(e?.ID,{force:!0,patientId:e?.patientID}))?.length){if(!await ot(e))return;await ct.addPatientToStage(e,"SCREENING")}p.push({path:"/aetc/screening",query:{referred:"1"}})},"referral-cpr-btn":async t=>{await f({patient_id:t.patient_id})&&D(h,{class:"cpr-modal"})}}};return O(d,()=>{o()},{deep:!0}),F(async()=>{o(),await $()}),U(()=>{B()}),(t,e)=>(u(),G(r(j),null,{default:i(()=>[a(K),a(r(J),{fullscreen:!0},{default:i(()=>[a(z,{title:l.value==="screening"?"Patients waiting for screening":"External referrals"},null,8,["title"]),a(r(M),{value:l.value,class:"list-tabs",onIonChange:e[0]||(e[0]=s=>P(s.detail.value))},{default:i(()=>[a(r(y),{value:"screening"},{default:i(()=>[a(r(I),null,{default:i(()=>[...e[1]||(e[1]=[R("Waiting for screening",-1)])]),_:1})]),_:1}),a(r(y),{value:"externalReferrals"},{default:i(()=>[a(r(I),null,{default:i(()=>[...e[2]||(e[2]=[R("External referrals",-1)])]),_:1})]),_:1})]),_:1},8,["value"]),l.value==="screening"?(u(),T(Q,{key:0},[e[3]||(e[3]=q("p",{class:"list-description"},"This is a list of all patients whose names have been entered successfully on arrival and are waiting for screening",-1)),a(X,{headers:N,headerNotes:x,data:m.value,options:C,actionHandlers:V,expandOnRowTap:""},null,8,["data"])],64)):(u(),T("div",mt,[a(Y,{rowActions:w})]))]),_:1})]),_:1}))}}),Vt=ft(pt,[["__scopeId","data-v-68ce99ec"]]);export{Vt as default};
