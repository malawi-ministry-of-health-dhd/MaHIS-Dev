import{H as A,D as N,E as h,S as D,as as $,f as C,l as b,I as p,x as L,Q as B,o as w,k as i,a3 as x,a5 as O}from"../index-DIPywHM0.js";import{G as W}from"./GoBack-BeJtzIre.js";import{T as k}from"./Toolbar-CRFHN0ut.js";import{R as E}from"./ReusableDataTable-cfU4mRs2.js";import{i as o}from"./svg-DSlFgCtU.js";import{c as J,a as U}from"./Alerts-BL9EK6Lk.js";import{C as V}from"./CPR-DvhTy4a-.js";import{a as u}from"./observation_service-DgWRMt3p.js";import{P as F}from"./printout_service-D-to2cXz.js";import{closeVisit as G}from"./visits_service-Dr18K6_W.js";import{s as H,f as M,a as d,b as Q}from"./tableDateTime-QC-pmkf_.js";import{usePatientList as j}from"./patientListStore-CaeTl-lf.js";import{u as q}from"./useAETCStageRealtime-Da0N0QSU.js";import{b as f,s as g}from"./queue_patient-A9eEMXiq.js";import{_ as z}from"./_plugin-vue_export-helper-DlAUqK2U.js";const K=A({__name:"TriageList",setup(X){const r=L([]),_=B(),y=["Visit Number","First Name","Last Name","Arrival Time","WaitingTime","Aggregate","Registered By","Action"],T={WaitingTime:"count from registration",Aggregate:"count from arrival"},R={language:{emptyTable:"No patient on list"},responsive:!0,ordering:!1,buttons:[]},c=j(),{AETCTriageList:m}=N(c),n=()=>{r.value=H(m.value).map(t=>[t.visit_number||"",t.given_name||"",t.family_name||"",M(t.arrival_time),d(Q(t)),d(t.arrival_time),t.last_encounter_creator||"",P(f(t))])},{setupStageRealtimeUpdates:v,teardownStageRealtimeUpdates:I}=q({onUpdated:n}),P=t=>`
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
    `,S={"redirection-btn":async t=>{await g(t)&&_.push("/aetc/triage")},"abscond-btn":async t=>{if(await U("Are you sure you want to abscond?")){await G(t);const e=`${t?.identifier||t?.ID||""}`.trim();e&&(c.removeFromAllRealtimeStageLists(e),n())}},"print-btn":async t=>{const e=f(t),a=await u.getPatient(e,{setDemographics:!1}),l=a?.patientID??a?.patient_id??e.patient_id,s=a?.personInformation?a:l&&await u.getPatientRecord(l,{setDemographics:!1})||a;await new F().printData("barcode",{patient:{...s,ID:s?.ID??e.ID,personInformation:{...e.personInformation,...s?.personInformation||{}}}})},"cpr-btn":async t=>{await g(t)&&J(V,{class:"cpr-modal"})}};return h(m,()=>{n()},{deep:!0}),D(async()=>{n(),await v()}),$(()=>{I()}),(t,e)=>(w(),C(p(O),null,{default:b(()=>[i(k),i(p(x),{fullscreen:!0},{default:b(()=>[i(W,{title:"Patients waiting for Triage"}),i(E,{headers:y,headerNotes:T,data:r.value,options:R,actionHandlers:S,expandOnRowTap:""},null,8,["data"])]),_:1})]),_:1}))}}),ut=z(K,[["__scopeId","data-v-43e0d956"]]);export{ut as default};
