import{H as h,D as N,E as C,S as D,as as $,f as L,l as p,I as u,x as w,Q as B,o as x,k as i,a3 as O,a5 as U}from"../index-pgGOn4MM.js";import{G as W}from"./GoBack-Ns11UEOQ.js";import{T as k}from"./Toolbar-SROlH6FR.js";import{R as E}from"./ReusableDataTable-CvMvdyFF.js";import{i as o}from"./svg-DSlFgCtU.js";import{c as J,a as F}from"./Alerts-BVtoaw-5.js";import{C as H}from"./CPR-BYAjh1ZZ.js";import{a as b}from"./observation_service-DkgSkwT9.js";import{P as V}from"./printout_service-Bdy94Fap.js";import{closeVisit as G}from"./visits_service-V4qeV5x5.js";import{a as M,b as Q,c as d,d as j}from"./aetc_realtime_mode-B80D7g4g.js";import{p as q,t as z}from"./payingPatient-Bs7oPPFS.js";import{usePatientList as K}from"./patientListStore-D09qw-Zt.js";import{u as X}from"./useAETCStageRealtime-rCT32ODL.js";import{b as f,s as g}from"./queue_patient-BEzn02Yg.js";import{_ as Y}from"./_plugin-vue_export-helper-DlAUqK2U.js";const Z=h({__name:"TriageList",setup(tt){const c=w([]),_=B(),y=["Visit Number","First Name","Last Name","Arrival Time","WaitingTime","Aggregate","Registered By","HTS Status","Action"],T={WaitingTime:"count from registration",Aggregate:"count from arrival"},P={language:{emptyTable:"No patient on list"},responsive:!0,ordering:!1,buttons:[],createdRow:z},m=K(),{AETCTriageList:s}=N(m),a=()=>{c.value=M(s.value).map(t=>[t.visit_number||"",...q(t,t.given_name||"",t.family_name||""),Q(t.arrival_time),d(j(t)),d(t.arrival_time),t.last_encounter_creator||"",v(t),I(f(t))])},{setupStageRealtimeUpdates:R,teardownStageRealtimeUpdates:S,htsStatusFor:v}=X({hts:{rows:()=>s.value,onUpdated:()=>a()},onUpdated:a}),I=t=>`
        <button class="btn btn-outline-danger btn-sm btn-table redirection-btn" 
                style="color:rgb(0, 100, 1)" 
                data-id='${JSON.stringify(t)}'>
            ${o.redirection}
        </button>
        <button class="btn btn-outline-danger btn-sm btn-table abscond-btn"
                style="color: rgba(0, 0, 0, 0.54);" 
                data-id='${JSON.stringify(t)}'>
            ${o.abscond}
        </button>
        <button class="btn btn-outline-danger btn-sm btn-table print-btn"
                title="Print barcode"
                style="color: #015E85;"
                data-id='${JSON.stringify(t)}'>
            ${o.aetcPrinter}
        </button>

        <button class="btn btn-outline-danger btn-sm btn-table cpr-btn"
                style="color: red;" 
                data-id='${JSON.stringify(t)}'>
            ${o.cpr}
        </button>
    `,A={"redirection-btn":async t=>{await g(t)&&_.push("/aetc/triage")},"abscond-btn":async t=>{if(await F("Are you sure you want to abscond?")){await G(t);const e=`${t?.identifier||t?.ID||""}`.trim();e&&(m.removeFromAllRealtimeStageLists(e),a())}},"print-btn":async t=>{const e=f(t),n=await b.getPatient(e,{setDemographics:!1}),l=n?.patientID??n?.patient_id??e.patient_id,r=n?.personInformation?n:l&&await b.getPatientRecord(l,{setDemographics:!1})||n;await new V().printData("barcode",{patient:{...r,ID:r?.ID??e.ID,personInformation:{...e.personInformation,...r?.personInformation||{}}}})},"cpr-btn":async t=>{await g(t)&&J(H,{class:"cpr-modal"})}};return C(s,()=>{a()},{deep:!0}),D(async()=>{a(),await R()}),$(()=>{S()}),(t,e)=>(x(),L(u(U),null,{default:p(()=>[i(k),i(u(O),{fullscreen:!0},{default:p(()=>[i(W,{title:"Patients waiting for Triage"}),i(E,{headers:y,headerNotes:T,data:c.value,options:P,actionHandlers:A,expandOnRowTap:""},null,8,["data"])]),_:1})]),_:1}))}}),_t=Y(Z,[["__scopeId","data-v-3f822cf0"]]);export{_t as default};
