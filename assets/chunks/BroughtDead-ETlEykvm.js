import{H as k,S as E,as as L,f as g,l as v,I as r,x as l,Q as N,o as f,k as o,a3 as O,b as m,c as T,t as x,i as A,a5 as P,C as S}from"../index-ChbLfHfU.js";import{aD as V,af as $}from"./index-Cewl7x_I.js";import{l as U}from"./lodash-DyrGR4_s.js";import{T as q}from"./Toolbar-DAVUrEfi.js";import{D as w}from"./Alerts-Dntk3I6T.js";import{R as G}from"./ReusableDataTable-UkGY_EBM.js";import{G as H}from"./GoBack-CArhZJBx.js";import{l as z,f as D}from"./aetc_brought_in_dead_service-JW_8j-hf.js";import{o as F}from"./workerStore-D13-Ofwc.js";import{_ as J}from"./_plugin-vue_export-helper-DlAUqK2U.js";const K={class:"bid-list-page"},M={class:"list-toolbar"},Q={class:"list-toolbar-primary"},j={key:0,class:"load-error",role:"alert"},W=k({__name:"BroughtDead",setup(X){const d=N(),c=l([]);let a=0;const u=l(!1),n=l(""),p=l(0);let h=null;const _=["First Name","Last Name","Age","National ID","Place of Death","Date & Time of Death","Sex","Brought By","Confirmed By","Confirmation Date & Time","Actions"],y={responsive:!0,ordering:!1,buttons:[],pageLength:10,language:{emptyTable:"No patient on list",zeroRecords:"No matching brought in dead records found"}},B=e=>{const t=JSON.stringify({patientId:e.patientId,patientLookupIds:e.patientLookupIds});return`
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
    `},I=S(()=>c.value.map(e=>[U.escape(e.firstName),e.surname,e.age,e.nationalId,e.placeOfDeath,D(e.dateOfDeath,e.timeOfDeath),e.gender,e.broughtBy,e.confirmedBy,D(e.dateOfConfirmation,e.timeOfConfirmation),B(e)])),i=async()=>{const e=++a;try{u.value=!0,n.value="";const t=await z();if(e!==a)return;c.value=t}catch(t){if(e!==a)return;console.error("Unable to load AETC brought in dead records",t),c.value=[],n.value="Brought in dead records could not be loaded. Check the connection and try again."}finally{e===a&&(p.value+=1,u.value=!1)}},C=async()=>{await d.push("/aetc/brought-dead/register")},b=e=>encodeURIComponent(String(e?.patientId||e?.patientLookupIds?.[0]||"")),R={"view-profile-btn":async e=>{const t=b(e);t&&await d.push(`/aetc/brought-dead/${t}/view`)},"edit-demographics-btn":async e=>{const t=b(e);t&&await d.push(`/aetc/brought-dead/${t}/edit`)}},s=()=>void i();return E(async()=>{h=F(()=>void i()),window.addEventListener("online",s),window.addEventListener("offline",s),await i()}),L(()=>{++a,h?.(),window.removeEventListener("online",s),window.removeEventListener("offline",s)}),(e,t)=>(f(),g(r(P),null,{default:v(()=>[o(q),o(r(O),{fullscreen:!0},{default:v(()=>[o(H,{title:"Brought In Dead Records"}),m("main",K,[m("div",M,[m("div",Q,[o(w,{name:"Register BID",icon:r(V),fill:"solid",color:"success","onClicked:btn":C},null,8,["icon"])]),o(w,{name:"Refresh",icon:r($),fill:"outline",loading:u.value,"onClicked:btn":i},null,8,["icon","loading"])]),n.value?(f(),T("div",j,x(n.value),1)):A("",!0),(f(),g(G,{key:p.value,headers:_,data:I.value,options:y,actionHandlers:R,containerClass:"bid-table-wrap"},null,8,["data"]))])]),_:1})]),_:1}))}}),ce=J(W,[["__scopeId","data-v-974d1f6a"]]);export{ce as default};
