import{Q as D,aY as T,M as q,u as A,cr as P,o as S,j as W,s as l,q as s,R as m,am as x,ao as R,A as C,K as r,t as p,H as g}from"../index-Cx4SMerT.js";import{T as L}from"./Toolbar-DN04UYXH.js";import{R as N}from"./ReusableDataTable-CR8MN2Z7.js";import{G as k}from"./GoBack-DutFCjSt.js";import{i as H}from"./svg-DSlFgCtU.js";import{r as $}from"./ipd_context-DclGgh_w.js";import{g as G}from"./ward_patients_service-tgdylaul.js";import{_ as O}from"./_plugin-vue_export-helper-DlAUqK2U.js";const F=200,M=D({__name:"AwaitingBedList",setup(V){const u=T(),a=q(),b=A(),o=C([]),f=["First Name","Last Name","Gender","Admitted","Waiting Time","Ward","Actions"],_={responsive:!0,ordering:!1,buttons:[]},i=$(),c=r(()=>String(a.query.department||i.department||"").trim()),n=r(()=>String(a.query.ward||i.ward||"").trim()),d=r(()=>String(a.query.wardId||i.wardId||"").trim()),v=r(()=>`Patients Awaiting Bed${n.value?` - ${n.value}`:""}`),I=e=>`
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
`,w=e=>{o.value=e.map(t=>[t.given_name||"",t.family_name||"",t.gender||"",g.toStandardHisDateTimeFormat(t.admitted_at),g.waitingTime(t.admitted_at),n.value,I({patient_id:t.patient_id})])},h=async()=>{if(!d.value){o.value=[],p("Ward context not found. Open this page from the IPD ward dashboard.");return}const e=await G(d.value,{awaitingBed:!0,perPage:F});w(e.results)},y={"assign-bed-btn":async e=>{const t=await b.setPatientRecord(e);if(!t?.ID&&!t?.patientID){p("Could not load this patient's record. Please try again.");return}u.push({path:"/ipd/assign-bed",query:{department:c.value,ward:n.value,...a.query.departmentId?{departmentId:a.query.departmentId}:{},wardId:d.value}})}},B=()=>{u.push({path:"/home",query:{department:c.value,ward:n.value}})};return P(h),(e,t)=>(S(),W(m(R),null,{default:l(()=>[s(L),s(m(x),{fullscreen:!0},{default:l(()=>[s(k,{title:v.value,onBack:B},null,8,["title"]),s(N,{headers:f,data:o.value,options:_,actionHandlers:y},null,8,["data"])]),_:1})]),_:1}))}}),X=O(M,[["__scopeId","data-v-7332b382"]]);export{X as default};
