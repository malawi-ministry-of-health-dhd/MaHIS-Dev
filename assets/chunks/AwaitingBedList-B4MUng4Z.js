import{O as D,aW as T,L as W,u as q,cp as P,o as S,i as x,q as l,p as s,Q as m,ak as A,am as L,z as k,J as i,t as p,H as g}from"../index-Cxlu-km3.js";import{T as C}from"./Toolbar-C8kbO-Di.js";import{R as N}from"./ReusableDataTable-DLhTKU4d.js";import{G as R}from"./GoBack-oUaIWx_e.js";import{i as H}from"./svg-DSlFgCtU.js";import{r as O}from"./ipd_context-CcPqbKQi.js";import{g as $}from"./ward_patients_service-C3Z_QMX6.js";import{_ as G}from"./_plugin-vue_export-helper-DlAUqK2U.js";const F=200,J=D({__name:"AwaitingBedList",setup(V){const u=T(),a=W(),b=q(),r=k([]),f=["First Name","Last Name","Gender","Admitted","Waiting Time","Ward","Actions"],_={responsive:!0,ordering:!1,buttons:[]},o=O(),c=i(()=>String(a.query.department||o.department||"").trim()),n=i(()=>String(a.query.ward||o.ward||"").trim()),d=i(()=>String(a.query.wardId||o.wardId||"").trim()),v=i(()=>`Patients Awaiting Bed${n.value?` - ${n.value}`:""}`),I=e=>`
    <div class="awaiting-bed-actions">
        <button
            class="btn btn-outline-success btn-sm btn-table assign-bed-btn awaiting-bed-icon-btn"
            style="color:rgb(0, 100, 1)"
            title="Assign bed"
            data-id='${JSON.stringify(e)}'
        >
            ${H.redirection}
        </button>
    </div>
`,w=e=>{r.value=e.map(t=>[t.given_name||"",t.family_name||"",t.gender||"",g.toStandardHisDateTimeFormat(t.admitted_at),g.waitingTime(t.admitted_at),n.value,I({patient_id:t.patient_id})])},h=async()=>{if(!d.value){r.value=[],p("Ward context not found. Open this page from the IPD ward dashboard.");return}const e=await $(d.value,{awaitingBed:!0,perPage:F});w(e.results)},y={"assign-bed-btn":async e=>{const t=await b.setPatientRecord(e);if(!t?.ID&&!t?.patientID){p("Could not load this patient's record. Please try again.");return}u.push({path:"/ipd/assign-bed",query:{department:c.value,ward:n.value,...a.query.departmentId?{departmentId:a.query.departmentId}:{},wardId:d.value}})}},B=()=>{u.push({path:"/home",query:{department:c.value,ward:n.value}})};return P(h),(e,t)=>(S(),x(m(L),null,{default:l(()=>[s(C),s(m(A),{fullscreen:!0},{default:l(()=>[s(R,{title:v.value,onBack:B},null,8,["title"]),s(N,{headers:f,data:r.value,options:_,actionHandlers:y},null,8,["data"])]),_:1})]),_:1}))}}),Y=G(J,[["__scopeId","data-v-7332b382"]]);export{Y as default};
