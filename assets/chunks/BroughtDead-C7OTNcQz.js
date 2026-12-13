import{H as k,S as R,as as E,f as b,l as g,I as s,x as r,Q as L,o as u,k as a,a3 as N,b as m,c as O,t as T,i as A,a5 as P,C as x}from"../index-LCGJ_5Ov.js";import{aD as S,af as V}from"./index-Cewl7x_I.js";import{T as $}from"./Toolbar-_Ngi6ned.js";import{D as v}from"./Alerts-BsAh8tUX.js";import{R as U}from"./ReusableDataTable-BEpnOvGC.js";import{G}from"./GoBack-oQfCfKyg.js";import{l as H,f as w}from"./aetc_brought_in_dead_service-OiX1ozt_.js";import{o as z}from"./workerStore-CyXdAinu.js";import{_ as F}from"./_plugin-vue_export-helper-DlAUqK2U.js";const J={class:"bid-list-page"},K={class:"list-toolbar"},M={class:"list-toolbar-primary"},Q={key:0,class:"load-error",role:"alert"},j=k({__name:"BroughtDead",setup(q){const l=L(),d=r([]),c=r(!1),o=r(""),f=r(0);let p=null;const D=["First Name","Last Name","Age","National ID","Place of Death","Date & Time of Death","Sex","Brought By","Confirmed By","Confirmation Date & Time","Actions"],_={responsive:!0,ordering:!1,buttons:[],pageLength:10,language:{emptyTable:"No patient on list",zeroRecords:"No matching brought in dead records found"}},y=e=>{const t=JSON.stringify({patientId:e.patientId,patientLookupIds:e.patientLookupIds});return`
        <div class="bid-row-actions">
            <button
                class="btn-table view-profile-btn"
                data-id='${t}'
                title="View death report"
                aria-label="View death report"
            >
                View
            </button>
            <button
                class="btn-table edit-demographics-btn"
                data-id='${t}'
                title="Edit death report"
                aria-label="Edit death report"
            >
                Edit
            </button>
        </div>
    `},B=x(()=>d.value.map(e=>[e.firstName,e.surname,e.age,e.nationalId,e.placeOfDeath,w(e.dateOfDeath,e.timeOfDeath),e.gender,e.broughtBy,e.confirmedBy,w(e.dateOfConfirmation,e.timeOfConfirmation),y(e)])),n=async()=>{try{c.value=!0,o.value="",d.value=await H()}catch(e){console.error("Unable to load AETC brought in dead records",e),d.value=[],o.value="Brought in dead records could not be loaded. Check the connection and try again."}finally{f.value+=1,c.value=!1}},I=async()=>{await l.push("/aetc/brought-dead/register")},h=e=>encodeURIComponent(String(e?.patientId||e?.patientLookupIds?.[0]||"")),C={"view-profile-btn":async e=>{const t=h(e);t&&await l.push(`/aetc/brought-dead/${t}/view`)},"edit-demographics-btn":async e=>{const t=h(e);t&&await l.push(`/aetc/brought-dead/${t}/edit`)}},i=()=>void n();return R(async()=>{p=z(()=>void n()),window.addEventListener("online",i),window.addEventListener("offline",i),await n()}),E(()=>{p?.(),window.removeEventListener("online",i),window.removeEventListener("offline",i)}),(e,t)=>(u(),b(s(P),null,{default:g(()=>[a($),a(s(N),{fullscreen:!0},{default:g(()=>[a(G,{title:"Brought In Dead Records"}),m("main",J,[m("div",K,[m("div",M,[a(v,{name:"Register BID",icon:s(S),fill:"solid",color:"success","onClicked:btn":I},null,8,["icon"])]),a(v,{name:"Refresh",icon:s(V),fill:"outline",loading:c.value,"onClicked:btn":n},null,8,["icon","loading"])]),o.value?(u(),O("div",Q,T(o.value),1)):A("",!0),(u(),b(U,{key:f.value,headers:D,data:B.value,options:_,actionHandlers:C,containerClass:"bid-table-wrap"},null,8,["data"]))])]),_:1})]),_:1}))}}),re=F(j,[["__scopeId","data-v-1bcc84e9"]]);export{re as default};
