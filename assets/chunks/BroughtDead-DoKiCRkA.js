import{O as R,aV as E,a6 as L,aX as N,aZ as O,o as p,i as g,q as v,p as o,Q as r,ak as T,b as f,dz as A,d8 as P,c as V,h as x,k as S,am as $,z as l,J as q}from"../index-BBsab8hc.js";import{l as z}from"./lodash-BsHu8GFA.js";import{T as U}from"./Toolbar-pLfP8opv.js";import{D as w}from"./Alerts-BhhrhOLr.js";import{R as G}from"./ReusableDataTable-C3k6kUPC.js";import{G as J}from"./GoBack-DP2DKX_B.js";import{l as F,f as D}from"./aetc_brought_in_dead_service-Bh22v89-.js";import{_ as H}from"./_plugin-vue_export-helper-DlAUqK2U.js";const K={class:"bid-list-page"},M={class:"list-toolbar"},Q={class:"list-toolbar-primary"},X={key:0,class:"load-error",role:"alert"},Z=R({__name:"BroughtDead",setup(j){const d=E(),c=l([]);let a=0;const u=l(!1),n=l(""),m=l(0);let h=null;const _=["First Name","Last Name","Age","National ID","Place of Death","Date & Time of Death","Sex","Brought By","Confirmed By","Confirmation Date & Time","Actions"],y={responsive:!0,ordering:!1,buttons:[],pageLength:10,language:{emptyTable:"No patient on list",zeroRecords:"No matching brought in dead records found"}},B=e=>{const t=JSON.stringify({patientId:e.patientId,patientLookupIds:e.patientLookupIds});return`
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
    `},I=q(()=>c.value.map(e=>[z.escape(e.firstName),e.surname,e.age,e.nationalId,e.placeOfDeath,D(e.dateOfDeath,e.timeOfDeath),e.gender,e.broughtBy,e.confirmedBy,D(e.dateOfConfirmation,e.timeOfConfirmation),B(e)])),i=async()=>{const e=++a;try{u.value=!0,n.value="";const t=await F();if(e!==a)return;c.value=t}catch(t){if(e!==a)return;console.error("Unable to load AETC brought in dead records",t),c.value=[],n.value="Brought in dead records could not be loaded. Check the connection and try again."}finally{e===a&&(m.value+=1,u.value=!1)}},C=async()=>{await d.push("/aetc/brought-dead/register")},b=e=>encodeURIComponent(String(e?.patientId||e?.patientLookupIds?.[0]||"")),k={"view-profile-btn":async e=>{const t=b(e);t&&await d.push(`/aetc/brought-dead/${t}/view`)},"edit-demographics-btn":async e=>{const t=b(e);t&&await d.push(`/aetc/brought-dead/${t}/edit`)}},s=()=>void i();return L(async()=>{h=N(()=>void i()),window.addEventListener("online",s),window.addEventListener("offline",s),await i()}),O(()=>{++a,h?.(),window.removeEventListener("online",s),window.removeEventListener("offline",s)}),(e,t)=>(p(),g(r($),null,{default:v(()=>[o(U),o(r(T),{fullscreen:!0},{default:v(()=>[o(J,{title:"Brought In Dead Records"}),f("main",K,[f("div",M,[f("div",Q,[o(w,{name:"Register BID",icon:r(A),fill:"solid",color:"success","onClicked:btn":C},null,8,["icon"])]),o(w,{name:"Refresh",icon:r(P),fill:"outline",loading:u.value,"onClicked:btn":i},null,8,["icon","loading"])]),n.value?(p(),V("div",X,x(n.value),1)):S("",!0),(p(),g(G,{key:m.value,headers:_,data:I.value,options:y,actionHandlers:k,containerClass:"bid-table-wrap"},null,8,["data"]))])]),_:1})]),_:1}))}}),le=H(Z,[["__scopeId","data-v-974d1f6a"]]);export{le as default};
