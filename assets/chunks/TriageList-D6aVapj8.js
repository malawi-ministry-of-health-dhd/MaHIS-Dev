import{H as h,D as N,E as D,S as $,as as C,f as L,l as b,I as p,x as B,Q as w,o as x,k as i,a3 as O,a5 as U}from"../index-Co6SvyPu.js";import{G as W}from"./GoBack-Byo0fqq1.js";import{T as k}from"./Toolbar-DUIXPG-u.js";import{R as E}from"./ReusableDataTable-DntVDK41.js";import{i as o}from"./svg-DSlFgCtU.js";import{c as J,a as F}from"./Alerts-XKrzXdgm.js";import{C as H}from"./CPR-DCSXmldr.js";import{a as u}from"./observation_service-A-kASF3p.js";import{P as V}from"./printout_service-BD747IpY.js";import{closeVisit as G}from"./visits_service-B0gavvGT.js";import{a as M,b as Q,c as d,d as j}from"./aetc_realtime_mode-B6TzHt0v.js";import{usePatientList as q}from"./patientListStore-BaNr2Gwq.js";import{u as z}from"./useAETCStageRealtime-DE4uMiAR.js";import{b as f,s as g}from"./queue_patient-CR2IYzUQ.js";import{_ as K}from"./_plugin-vue_export-helper-DlAUqK2U.js";const X=h({__name:"TriageList",setup(Y){const c=B([]),_=w(),T=["Visit Number","First Name","Last Name","Arrival Time","WaitingTime","Aggregate","Registered By","HTS Status","Action"],y={WaitingTime:"count from registration",Aggregate:"count from arrival"},S={language:{emptyTable:"No patient on list"},responsive:!0,ordering:!1,buttons:[]},m=q(),{AETCTriageList:s}=N(m),a=()=>{c.value=M(s.value).map(t=>[t.visit_number||"",t.given_name||"",t.family_name||"",Q(t.arrival_time),d(j(t)),d(t.arrival_time),t.last_encounter_creator||"",I(t),P(f(t))])},{setupStageRealtimeUpdates:v,teardownStageRealtimeUpdates:R,htsStatusFor:I}=z({hts:{rows:()=>s.value,onUpdated:()=>a()},onUpdated:a}),P=t=>`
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
    `,A={"redirection-btn":async t=>{await g(t)&&_.push("/aetc/triage")},"abscond-btn":async t=>{if(await F("Are you sure you want to abscond?")){await G(t);const e=`${t?.identifier||t?.ID||""}`.trim();e&&(m.removeFromAllRealtimeStageLists(e),a())}},"print-btn":async t=>{const e=f(t),n=await u.getPatient(e,{setDemographics:!1}),l=n?.patientID??n?.patient_id??e.patient_id,r=n?.personInformation?n:l&&await u.getPatientRecord(l,{setDemographics:!1})||n;await new V().printData("barcode",{patient:{...r,ID:r?.ID??e.ID,personInformation:{...e.personInformation,...r?.personInformation||{}}}})},"cpr-btn":async t=>{await g(t)&&J(H,{class:"cpr-modal"})}};return D(s,()=>{a()},{deep:!0}),$(async()=>{a(),await v()}),C(()=>{R()}),(t,e)=>(x(),L(p(U),null,{default:b(()=>[i(k),i(p(O),{fullscreen:!0},{default:b(()=>[i(W,{title:"Patients waiting for Triage"}),i(E,{headers:T,headerNotes:y,data:c.value,options:S,actionHandlers:A,expandOnRowTap:""},null,8,["data"])]),_:1})]),_:1}))}}),dt=K(X,[["__scopeId","data-v-9b8c04b3"]]);export{dt as default};
