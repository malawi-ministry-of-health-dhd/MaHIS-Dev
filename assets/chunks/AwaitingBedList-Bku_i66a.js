import{O as D,aV as T,L as q,u as P,co as S,o as W,i as x,q as l,p as s,Q as m,ak as A,am as L,z as k,J as i,t as p,H as g}from"../index-BBsab8hc.js";import{T as C}from"./Toolbar-pLfP8opv.js";import{R as N}from"./ReusableDataTable-C3k6kUPC.js";import{G as R}from"./GoBack-DP2DKX_B.js";import{i as H}from"./svg-DSlFgCtU.js";import{r as O}from"./ipd_context-N4F8lGHU.js";import{g as $}from"./ward_patients_service-CVrCjFkw.js";import{_ as G}from"./_plugin-vue_export-helper-DlAUqK2U.js";const V=200,F=D({__name:"AwaitingBedList",setup(J){const u=T(),a=q(),b=P(),o=k([]),f=["First Name","Last Name","Gender","Admitted","Waiting Time","Ward","Actions"],_={responsive:!0,ordering:!1,buttons:[]},r=O(),c=i(()=>String(a.query.department||r.department||"").trim()),n=i(()=>String(a.query.ward||r.ward||"").trim()),d=i(()=>String(a.query.wardId||r.wardId||"").trim()),v=i(()=>`Patients Awaiting Bed${n.value?` - ${n.value}`:""}`),I=e=>`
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
`,w=e=>{o.value=e.map(t=>[t.given_name||"",t.family_name||"",t.gender||"",g.toStandardHisDateTimeFormat(t.admitted_at),g.waitingTime(t.admitted_at),n.value,I({patient_id:t.patient_id})])},h=async()=>{if(!d.value){o.value=[],p("Ward context not found. Open this page from the IPD ward dashboard.");return}const e=await $(d.value,{awaitingBed:!0,perPage:V});w(e.results)},y={"assign-bed-btn":async e=>{const t=await b.setPatientRecord(e);if(!t?.ID&&!t?.patientID){p("Could not load this patient's record. Please try again.");return}u.push({path:"/ipd/assign-bed",query:{department:c.value,ward:n.value,...a.query.departmentId?{departmentId:a.query.departmentId}:{},wardId:d.value}})}},B=()=>{u.push({path:"/home",query:{department:c.value,ward:n.value}})};return S(h),(e,t)=>(W(),x(m(L),null,{default:l(()=>[s(C),s(m(A),{fullscreen:!0},{default:l(()=>[s(R,{title:v.value,onBack:B},null,8,["title"]),s(N,{headers:f,data:o.value,options:_,actionHandlers:y},null,8,["data"])]),_:1})]),_:1}))}}),Y=G(F,[["__scopeId","data-v-7332b382"]]);export{Y as default};
