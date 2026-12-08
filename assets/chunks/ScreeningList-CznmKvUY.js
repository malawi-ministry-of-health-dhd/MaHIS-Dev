import{H as R,D as h,E as v,S as A,au as N,f as B,l as p,I as u,x as L,Q as C,o as $,k as i,a3 as x,b as O,a5 as W}from"../index-D_1wd0i3.js";import{G as k}from"./GoBack-B1g0_HgJ.js";import{T as U}from"./Toolbar-Cu2-uZgU.js";import{R as V}from"./ReusableDataTable-HMUwre9F.js";import{i as o}from"./svg-DSlFgCtU.js";import{c as E,a as J}from"./Alerts-DdEMMICd.js";import F from"./CPR-CYaVO1kD.js";import{usePatientList as G}from"./patientListStore-BQ1Lh9rx.js";import{s as H,f as M,a as f,b as w}from"./tableDateTime-QC-pmkf_.js";import{a as b}from"./observation_service-DtNxqwg9.js";import{closeVisit as Q}from"./visits_service-Ct_dJnqS.js";import{u as j}from"./useAETCStageRealtime-CAZQlaRd.js";import{useDemographicsStore as q}from"./DemographicStore-CN7QLw8x.js";import{toastWarning as z}from"./toasts-ByA3n3R3.js";import{_ as K}from"./_plugin-vue_export-helper-DlAUqK2U.js";const X=R({__name:"ScreeningList",setup(Y){const r=L([]),g=C(),_=["Visit Number","First Name","Last Name","Arrival Time","WaitingTime","Aggregate","Attended By","Action"],y={language:{emptyTable:"No patient on list"},responsive:!0,ordering:!1,buttons:[]},I=q(),c=G(),{AETCScreeningList:l}=h(c),d=t=>{const e=t?.patient||{},s=t?.identifier??t?.ID??e?.identifier??e?.ID;return{patient_id:t?.patient_id??t?.patientID??t?.person_id??e?.patient_id??e?.patientID??e?.person_id,identifier:s,ID:s}},n=()=>{r.value=H(l.value).map(t=>[t.visit_number||"",t.given_name||"",t.family_name||"",M(t.arrival_time),f(w(t)),f(t.arrival_time),t.last_encounter_creator||"",T(d(t))])},{setupStageRealtimeUpdates:S,teardownStageRealtimeUpdates:D}=j({onUpdated:n}),T=t=>`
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
        <button class="btn btn-outline-danger btn-sm btn-table cpr-btn" 
                style="color: red;" 
                data-id='${JSON.stringify(t)}'>
            ${o.cpr}
        </button>
    `,P={"redirection-btn":async t=>{const e=d(t),a=await b.getPatient(e)||e,m=a?.patientID??a?.patient_id??a?.personID??a?.person_id;if(!m){z("Patient record not found. Please refresh the screening list and try again.");return}await I.setRecord({...a,patientID:m,ID:a?.ID??a?.identifier??e.ID}),g.push("/aetc/screening")},"abscond-btn":async t=>{if(await J("Are you sure you want to abscond?")){await Q(t);const e=`${t?.identifier||t?.ID||""}`.trim();e&&(c.removeFromAllRealtimeStageLists(e),n())}},"cpr-btn":async t=>{await b.getPatient(t),E(F,{class:"medium-modal"})}};return v(l,()=>{n()},{deep:!0}),A(async()=>{n(),await S()}),N(()=>{D()}),(t,e)=>($(),B(u(W),null,{default:p(()=>[i(U),i(u(x),{fullscreen:!0},{default:p(()=>[i(k,{title:"Patients waiting for screening"}),e[0]||(e[0]=O("p",{class:"list-description"},"This is a list of all patients that went through initial registration successfully and are waiting screening",-1)),i(V,{headers:_,data:r.value,options:y,actionHandlers:P,expandOnRowTap:""},null,8,["data"])]),_:1})]),_:1}))}}),ft=K(X,[["__scopeId","data-v-f9c52111"]]);export{ft as default};
