import{C as J,x as T,V as Jt,H as Qt,D as Gs,S as es,o as a,c as o,k as ce,l as Ze,I as n,aq as js,b as e,F as _,d as S,t as l,i as I,q as Re,a2 as Us,J as rt,L as ct,p as Ws,e as Me,f as _t,ap as Ys,au as qs,M as Ks,bJ as Xs,aQ as Zs,aT as Js,aW as Qs}from"../index-BVMGHsZk.js";import{m as ei}from"./vue3-apexcharts-OvN4sb62.js";import{a as ti,U as Pt,as as si,f as Tt,bA as ii,aA as ni,a8 as ai,aT as oi,bz as li,bB as ri,ai as ci,K as di}from"./index-CK4obu4H.js";import pi from"./DemographicBar-PCAROk2J.js";import{D as lt}from"./Alerts-B8SG1iP_.js";import{R as ui}from"./RadiologyHistory-DOap-OjR.js";import{useDemographicsStore as ts}from"./DemographicStore-Dm5oa3WN.js";import{O as ht,r as mi,w as gi}from"./GlobalPropertyStore-XiyhQPCK.js";import{E as y}from"./encounter_type-BLlZSBcg.js";import{ConceptService as It}from"./concept_service-C_OsPoOK.js";import{UserService as vi}from"./user_service-DNwuX1w7.js";import{u as Xt}from"./SelectedVisitStore-DW6o5xZX.js";import{H as O}from"./service-vTh5W5nz.js";/* empty css                                                                      *//* empty css                                                                            */import{toastWarning as Xe}from"./toasts-DQcpG1hi.js";import"./lodash-DyrGR4_s.js";import{F as re}from"./fluidBalanceChart-CceTgQEr.js";import{_ as yi}from"./_plugin-vue_export-helper-DlAUqK2U.js";const fi=()=>{const ge=ts(),ne=Xt(),Q=J(()=>mi(ge.patient).some(i=>gi(i,ne))),ee=T("all"),L=T([]),D=T([]),B=T([]),de=T(!1),Ne=T(!1),he=T(!1),Pe=T(!1),ve=T(null),Oe=new Map,Be=new Map,Ge=T(!1),Ie=T(null),R=T(!1),ye=T(null),ae=T(!1),_e=T(null),Te=T(!1),oe=T(null),V=T(!1),pe=T(null),Ve=T(!1),Ae=T(null),z=T(!1),De=T(null),je=T(!1),fe=T(null),ke=T(!1),He=T(null),Fe=T(!1),Ue=T(null),et=T(!1),We=T(null),F=T({}),tt=i=>{F.value[i]=!F.value[i]},dt=J(()=>Pe.value||Ge.value||R.value||ae.value||Te.value||V.value||Ve.value||z.value||je.value||ke.value||Fe.value||et.value),pt=async()=>{await Wt("all")},st=J(()=>{const i=[];return ve.value&&i.push({id:"triage",title:"Triage Information",icon:ti,color:"#ef4444"}),Ie.value&&i.push({id:"soapier",title:"SOAPIER Notes",icon:Pt,color:"#f43f5e"}),ye.value&&i.push({id:"monitoring_chart",title:"Monitoring Charts",icon:Pt,color:"#006401"}),_e.value&&i.push({id:"fluid_balance",title:"Fluid Balance & Stool Monitoring",icon:Pt,color:"#14b8a6"}),oe.value&&i.push({id:"primary_survey",title:"Primary Survey",icon:si,color:"#8b5cf6"}),pe.value&&i.push({id:"sample_history",title:"SAMPLE History",icon:Tt,color:"#006401"}),Ae.value&&i.push({id:"secondary_survey",title:"Secondary Survey",icon:ii,color:"#22c55e"}),De.value&&i.push({id:"diagnosis",title:"Diagnosis",icon:ni,color:"#f59e0b"}),(fe.value||Q.value)&&i.push({id:"investigations",title:"Laboratory / Radiology Findings",icon:ai,color:"#006401"}),He.value&&i.push({id:"patient_management",title:"Patient Management Plan",icon:oi,color:"#14b8a6"}),Ue.value&&i.push({id:"continuation",title:"Continuation Notes",icon:Tt,color:"#64748b"}),We.value&&i.push({id:"disposition",title:"Disposition Notes",icon:li,color:"#14b8a6"}),i}),ut=i=>{const t=(i||"").toLowerCase();return t.includes("presenting")?"Presenting Complaints":t.includes("surgical procedure")||t==="procedures"?"Past Surgical History":t.includes("family history")?"Family History":t.includes("allergy")||t.includes("allergen")?"Allergies":t.includes("smokes")||t.includes("smoking")||t.includes("alcohol intake")||t.includes("recreational drug")||t.includes("expected duration")?"Social History":t.includes("pregnancy")||t.includes("lnmp")||t.includes("gestational")||t.includes("parity")?"Gynecological History":t.includes("review of systems")||t.includes("severe respiratory")?"Review of Systems":t.includes("differential diagnosis")?"Working Differential Diagnosis":t.includes("notes")?"Investigations":t.includes("clerk")||t.includes("designation")||t.includes("signature")||t.includes("additional notes")?"Initial Management":t.includes("general condition")||t.includes("blood pressure")||t.includes("pulse")||t.includes("respiratory")||t.includes("temperature")||t.includes("eyes")||t.includes("mouth")||t.includes("neck")||t.includes("chest")||t.includes("endocrine examination")||t.includes("abdominal")||t.includes("motor response")||t.includes("verbal response")||t.includes("eye opening response")||t.includes("cranial")||t.includes("gross motor")||t.includes("sensation")||t.includes("pulsations")||t.includes("rectal")||t.includes("extremities")||t.includes("vaginal")?"Physical Examination":t.includes("condition")||t.includes("medication")||t.includes("treatment")||t.includes("reason for request")?"Past Medical History":"Other"},mt=i=>{const t=(i||"").toLowerCase();return t.includes("presenting complaints")||t.includes("presenting history")?"Presenting Complaints":t.includes("other medication")?"Past Medical History":t.includes("medication")||t.includes("drug")||t.includes("prescription")||t.includes("none")?"Drug History":t.includes("hiv")||t.includes("arv")||t.includes("health center")||t.includes("historical drug start date")?"Past Medical History":t.includes("surgical history")?"Past Surgical History":t.includes("allergy")||t.includes("allergen")||t.includes("allergic")||t.includes("hypersensitivity")?"Allergy":t.includes("intoxication")?"Intoxication":t.includes("social history")?"Social History":t.includes("family history")?"Family History":t.includes("review of systems")||t.includes("severe respiratory")||t.includes("skin infection")?"Review of Systems":t.includes("general")||t.includes("blood pressure")||t.includes("pulse")||t.includes("respiratory")||t.includes("temperature")||t.includes("oxygen")||t.includes("pupil")||t.includes("conjunctiva")||t.includes("oral")||t.includes("jvp")||t.includes("lymphadenopathy")||t.includes("trachea")||t.includes("expansion")||t.includes("apex")||t.includes("thrill heaves")||t.includes("auscultation")||t.includes("lung condition")||t.includes("lung position")||t.includes("palpation")||t==="condition"||t==="other"||t.includes("oedema")||t.includes("rash")||t.includes("herpes")||t.includes("neck stiffness")||t.includes("motor response")||t.includes("verbal response")||t.includes("eye opening response")||t.includes("visual field")||t.includes("eye movements")||t.includes("hearing")||t.includes("tongue")||t.includes("cough")||t.includes("power")||t.includes("tone")||t.includes("reflexes")||t.includes("plantars")||t.includes("sensation")||t.includes("coordination")||t.includes("gait")?"Physical Examination":t.includes("summary")?"Summary":t.includes("differential diagnosis")?"Differential Diagnosis":t.includes("assessment")||t.includes("additional notes")?"Investigations":t==="plan"?"Management Plan":"Other"},gt=i=>{const t=(i||"").toLowerCase();return t.includes("chief complaint")||t.includes("history of present illness")?"Complaints":t.includes("lnmp")||t.includes("edd")||t.includes("gestational")||t.includes("gravidity")||t.includes("parity")||t.includes("living children")||t.includes("menarche")||t.includes("menstrual")||t.includes("duration")||t.includes("abortion")||t.includes("ectopic")||t.includes("vaginal discharge")||t.includes("consistency")||t.includes("color")||t.includes("colour")||t.includes("odour")||t.includes("amount")||t.includes("contraceptive")||t.includes("side effects")||t.includes("cancer screening")||t.includes("history of stis")?"Obstetric And Gynaecology History":t.includes("hypertension")||t.includes("diabetes")||t.includes("tuberculosis")||t.includes("epilepsy")||t.includes("asthma")||t.includes("mental illness")||t.includes("blood transfusion")||t.includes("drug allergies")?"Medical History":t.includes("alcohol")||t.includes("smok")||t.includes("recreational drug")?"Habits":t.includes("oxygen")||t.includes("pulse")||t.includes("blood pressure")||t.includes("respiratory")||t.includes("temperature")||t.includes("blood glucose")||t.includes("weight")||t.includes("height")?"Vital Signs":t.includes("general condition")||t.includes("pallor")||t.includes("chest")||t.includes("abdomen")||t.includes("vaginal")||t.includes("extremities")?"General Examination":t.includes("impression")?"Impression":t==="plan"||t.includes("immediate intervention")?"Plan":"Other"},U=i=>i?.concept_name||i?.concept_id||"",we=i=>i!=null&&`${i}`.trim()!=="",se=i=>{if(!i)return"";const t=i?.value_coded_name??i?.value_coded_display??i?.valueCodedName??i?.valueCodedDisplay??i?.value_coded?.name??i?.value_coded?.label??i?.value_coded?.value;if(we(t))return t;const r=i?.value_text??i?.valueText;if(we(r))return r;const d=i?.value_numeric??i?.valueNumeric??i?.value_number??i?.valueNumber;if(we(d)){const A=i?.value_modifier??i?.valueModifier,N=we(A)?` ${A}`:"";return`${d}${N}`}const m=i?.value_datetime??i?.valueDatetime??i?.valueDateTime;if(we(m))return O.toStandardHisDisplayFormat(m);const u=i?.value_date??i?.valueDate;if(we(u))return O.toStandardHisDisplayFormat(u);const v=i?.value_boolean??i?.valueBoolean;if(we(v))return String(v);if(we(i?.value))return i.value;const w=i?.value_coded??i?.valueCoded;return we(w)?w:""},k=async i=>{const t=i.filter(m=>{const u=U(m).toLowerCase();return u.includes("differential diagnosis")||u.includes("attempted/ differential diagnosis")}),r=Array.from(new Set(t.map(m=>Number(m?.value_coded)).filter(m=>Number.isFinite(m)&&m>0)));if(r.length===0)return i;const d=new Map;return await Promise.all(r.map(async m=>{const u=await It.getConceptName(m);u&&d.set(m,u)})),i.map(m=>{const u=Number(m?.value_coded);return d.has(u)&&!m?.value_text&&!m?.value_coded_name?{...m,value_text:d.get(u)}:m})},Ye=i=>{const t=i.filter(u=>U(u).toLowerCase()==="presenting complaints"),r=i.filter(u=>U(u).toLowerCase()==="presenting history"),m=[...i.filter(u=>{const v=U(u).toLowerCase();return v!=="presenting complaints"&&v!=="presenting history"})];if(t.length>0){const u=t.map(v=>String(se(v)).trim()).filter(Boolean);u.length>0&&m.push({...t[0],concept_name:"Presenting Complaints",value_text:u.join(", ")})}if(r.length>0){const u=r.reduce((v,w)=>{const A=new Date(v?.obs_datetime||0).getTime();return new Date(w?.obs_datetime||0).getTime()>A?w:v});m.push(u)}return m},M=(i,t)=>{const r=(i||[]).find(d=>{const m=le(U(d));return t.some(u=>u(m))});return r?String(se(r)??"").trim():""},vt=J(()=>{const i=Le.value?.["Physical Examination"]||[];return{generalCondition:M(i,[t=>t.includes("general condition")]),temperature:M(i,[t=>t==="temperature"||t.includes("temperature")]),pulseRate:M(i,[t=>t.includes("pulse rate")||t==="pulse rate"||t==="pulse"]),bloodPressure:M(i,[t=>t.includes("blood pressure")]),respiratoryRate:M(i,[t=>t.includes("respiratory rate")||t.includes("respiratory")]),eyes:M(i,[t=>t==="eyes"||t.includes("eyes")]),mouth:M(i,[t=>t==="mouth"||t.includes("mouth")]),neck:M(i,[t=>t==="neck"||t.includes("neck")]),chestExamination:M(i,[t=>t.includes("chest examination")]),endocrineExamination:M(i,[t=>t.includes("endocrine examination")]),abdominalExamination:M(i,[t=>t.includes("abdominal examination")]),motorResponse:M(i,[t=>t.includes("motor response")]),verbalResponse:M(i,[t=>t.includes("verbal response")]),eyeOpeningResponse:M(i,[t=>t.includes("eye opening response")||t.includes("eye response")]),cranialNerves:M(i,[t=>t.includes("cranial")]),grossMotor:M(i,[t=>t.includes("gross motor")]),sensation:M(i,[t=>t==="sensation"||t.includes("sensation")]),pulsations:M(i,[t=>t.includes("pulsations")]),rectalExamination:M(i,[t=>t.includes("rectal examination")]),extremities:M(i,[t=>t==="extremities"||t.includes("extremities")])}}),it=J(()=>{const i=Le.value?.["Initial Management"]||[];return{clerkName:M(i,[t=>t.includes("clerk name")]),designation:M(i,[t=>t.includes("designation")]),signature:M(i,[t=>t.includes("signature")])}}),kt=J(()=>{const i=Le.value?.["Presenting Complaints"]||[];return{complaints:M(i,[t=>t==="presenting complaints"||t.includes("presenting complaints")]),history:M(i,[t=>t==="presenting history"||t.includes("presenting history")])}}),qe=J(()=>{const i=Le.value?.["Past Medical History"]||[];return ue(i)}),ie=i=>{const t=[],r=[];return i.forEach((d,m)=>{(m%2===0?t:r).push(d)}),{left:t,right:r}},s=J(()=>{const i=Le.value?.["Review of Systems"]||[];return ue(i)}),E=J(()=>ie(s.value)),$=J(()=>{const i=Le.value?.["Past Surgical History"]||[];return ue(i)}),p=J(()=>{const i=Le.value?.["Family History"]||[];return ue(i)}),g=J(()=>{const i=Le.value?.["Social History"]||[];return ue(i)}),W=J(()=>{const i=Le.value?.["Gynecological History"]||[];return ue(i)}),xe=J(()=>{const i=ft.value?.["Presenting Complaints"]||[];return{complaints:M(i,[t=>t==="presenting complaints"||t.includes("presenting complaints")]),history:M(i,[t=>t==="presenting history"||t.includes("presenting history")])}}),is=J(()=>{const i=ft.value?.["Physical Examination"]||[],t=c=>M(i,c),r=t([c=>c==="auscultation"||c.includes("auscultation")&&!c.includes("lung")]),d=t([c=>c==="region"||c.includes("region")]),m=t([c=>c==="inspection"||c.includes("inspection")]),u=t([c=>c.includes("light palpation")]),v=t([c=>c.includes("deep palpation")]),w=t([c=>c==="auscultation_lung"||c.includes("auscultation")&&c!=="auscultation"]),A=t([c=>c.includes("shifting dullness")]),N=t([c=>c.includes("fluid thrill")]);return{general:t([c=>c==="general"||c.includes("general")]),temperature:t([c=>c.includes("temperature")]),pulseRate:t([c=>c==="pulse rate"||c.includes("pulse rate")]),systolic:t([c=>c.includes("systolic")]),diastolic:t([c=>c.includes("diastolic")]),respiratoryRate:t([c=>c.includes("respiratory rate")||c==="respiratory rate"]),oxygenSaturation:t([c=>c.includes("oxygen saturation")]),pupilsSymmetrical:t([c=>c.includes("pupils symmetrical")]),conjunctiva:t([c=>c.includes("conjunctiva")]),oralKs:t([c=>c.includes("oral ks")]),oralThrush:t([c=>c.includes("oral thrush")||c.includes("candidosis")]),lymphadenopathy:t([c=>c.includes("lymphadenopathy")]),headNeckOther:t([c=>c==="other"]),symmetricalExpansion:t([c=>c.includes("symmetrical expansion")]),symmetricalExpansionDescription:t([c=>c==="description"||c.includes("description")&&!c.includes("additional")]),apexBeat:t([c=>c.includes("apex beat")]),thrillHeaves:t([c=>c.includes("thrill")||c.includes("thrill heaves")]),auscultationHeart:r,lungCondition:t([c=>c.includes("lung condition")||c==="condition"]),lungPosition:t([c=>c.includes("lung position")]),abdomenRegion:d,abdomenInspection:m,abdomenLightPalpation:u,abdomenDeepPalpation:v,abdomenAuscultation:w,abdomenShiftingDullness:A,abdomenFluidThrill:N,oedema:t([c=>c.includes("oedema")]),skinRash:t([c=>c.includes("skin rash")||c==="rash"]),herpesScar:t([c=>c.includes("herpes zoster")]),neckStiffness:t([c=>c.includes("neck stiffness")]),eyeOpeningResponse:t([c=>c.includes("eye opening response")]),verbalResponse:t([c=>c.includes("verbal response")]),motorResponse:t([c=>c.includes("motor response")]),cnPupil:t([c=>c==="pupil"||c.includes("pupil:")||c.includes("pupil")]),cnVisualField:t([c=>c.includes("visual field")]),cnEyeMovements:t([c=>c.includes("eye movements")&&c.includes("nystagmus")]),cnFacial:t([c=>c.includes("facial")||c.includes("eye movements/sensation")]),cnHearing:t([c=>c.includes("hearing")]),cnTongue:t([c=>c.includes("tongue movement")||c.includes("tongue")]),cnCoughGag:t([c=>c.includes("cough")||c.includes("gag")]),pnPower:t([c=>c==="power"||c.includes("power")]),pnTone:t([c=>c==="tone"||c.includes("tone")]),pnReflexes:t([c=>c.includes("reflexes")]),pnPlantars:t([c=>c.includes("plantars")]),pnSensation:t([c=>c==="sensation"||c.includes("sensation")&&!c.includes("facial")]),pnCoordination:t([c=>c.includes("coordination")])}}),yt=i=>{const t=i?.children??i?.child??i?.groupMembers??[];return Array.isArray(t)?t:[]},Lt=i=>i.flatMap(t=>yt(t).map(r=>({zone:String(se(r)??"").trim(),findings:yt(r).map(d=>({title:U(d),value:String(se(d)??"").trim()})).filter(d=>d.title&&d.value)}))).filter(t=>t.zone&&t.findings.length>0),ns=J(()=>{const i=B.value||[],t=r=>i.filter(d=>yt(d).length>0&&r(le(U(d))));return{respiratory:Lt(t(r=>r.includes("lung position"))),abdomen:Lt(t(r=>r==="palpation"))}}),Rt=J(()=>{const i=ft.value?.["Review of Systems"]||[];return ue(i)}),as=J(()=>ie(Rt.value)),xt=i=>{const t=new Map;return i.forEach(r=>{const d=String(U(r));if(!d)return;const m=new Date(r?.obs_datetime||0).getTime(),u=t.get(d),v=u?new Date(u?.obs_datetime||0).getTime():-1;(!u||m>=v)&&t.set(d,r)}),Array.from(t.values())},os=i=>[...i||[]].sort((t,r)=>new Date(r?.obs_datetime||0).getTime()-new Date(t?.obs_datetime||0).getTime()),ls=i=>{const t=new Set;return(i||[]).filter(r=>{if(yt(r).length>0)return!0;const d=`${U(r)}::${le(se(r))}`;return t.has(d)?!1:(t.add(d),!0)})},St=(i,t=[])=>{const r={};for(const d of t)i[d]&&(r[d]=i[d]);return Object.entries(i).forEach(([d,m])=>{r[d]||(r[d]=m)}),r},Le=J(()=>{const i={},t=Ye(L.value);for(const r of t){const d=ut(r?.concept_name||r?.concept_id||"");i[d]||(i[d]=[]),i[d].push(r)}return St(i,["Presenting Complaints","Past Medical History","Past Surgical History","Family History","Social History","Allergies","Gynecological History","Review of Systems","Physical Examination","Working Differential Diagnosis","Investigations","Initial Management","Other"])}),ft=J(()=>{const i={},t=Ye(B.value);for(const r of t){const d=mt(r?.concept_name||r?.concept_id||"");i[d]||(i[d]=[]),i[d].push(r)}return St(i,["Presenting Complaints","Drug History","Past Medical History","Past Surgical History","Social History","Family History","Allergy","Intoxication","Review of Systems","Physical Examination","Summary","Differential Diagnosis","Investigations","Management Plan"])}),rs=J(()=>{const i={};for(const t of D.value){const r=gt(t?.concept_name||t?.concept_id||"");i[r]||(i[r]=[]),i[r].push(t)}return St(i,["Complaints","Obstetric And Gynaecology History","Medical History","Habits","Vital Signs","General Examination","Impression","Plan"])}),cs=async()=>{de.value=!0;try{const t=(await K(y.SURGICAL_NOTES_TEMPLATE)).flatMap(u=>u.obs||[]),r=t.map(u=>O.toStandardHisFormat(u?.obs_datetime)).filter(Boolean).sort().pop(),d=r?t.filter(u=>O.toStandardHisFormat(u?.obs_datetime)===r):[],m=await k(d);L.value=xt(m)}catch(i){console.error("Failed to load surgical notes records:",i),L.value=[]}finally{de.value=!1}},ds=async()=>{he.value=!0;try{const t=(await K(y.MEDICAL_IN_PATIENT)).flatMap(d=>d.obs||[]),r=await k(os(t));B.value=ls(r)}catch(i){console.error("Failed to load medical inpatient records:",i),B.value=[]}finally{he.value=!1}},ps=async()=>{Ne.value=!0;try{const t=(await K(y.GYNEACOLOGY_WARD)).flatMap(u=>u.obs||[]),r=t.map(u=>O.toStandardHisFormat(u?.obs_datetime)).filter(Boolean).sort().pop(),d=r?t.filter(u=>O.toStandardHisFormat(u?.obs_datetime)===r):[],m=await k(d);D.value=xt(m)}catch(i){console.error("Failed to load gyneacology ward records:",i),D.value=[]}finally{Ne.value=!1}},Mt={all:"Clinical Notes",surgical:"Surgical Notes",gyneacology:"Gyneacology Ward",medical:"Medical Inpatient"},wt=async()=>{await Jt(),await new Promise(i=>{if(typeof window>"u"||!window.requestAnimationFrame){i();return}window.requestAnimationFrame(()=>window.requestAnimationFrame(()=>i()))})},Ot=i=>i.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;"),Dt=()=>{const i=window.open("","_blank","width=900,height=1000");return i?(i.document.open(),i.document.write("<!doctype html><html><head><title>Preparing clinical notes...</title></head><body>Preparing clinical notes...</body></html>"),i.document.close(),i):(Xe("Please allow pop-ups to download clinical notes."),null)},Ht=i=>{i.querySelectorAll("button, .clinical-notes-actions, .navigation-arrows, .scroll-indicator, .menu-trigger, .expand-icon, .refresh-btn, .actions, .demographics-actions, .three-dot-menu, .patient-card-menu, ion-icon, ion-button").forEach(t=>t.remove()),i.querySelectorAll(".apexcharts-toolbar, .apexcharts-menu, .apexcharts-zoom-icon, .apexcharts-zoomin-icon, .apexcharts-zoomout-icon, .apexcharts-pan-icon, .apexcharts-reset-icon, .apexcharts-menu-icon").forEach(t=>t.remove()),i.querySelectorAll(".apexcharts-legend").forEach(t=>t.remove())},us=()=>{const i=document.querySelector(".clinical-notes-section"),t=i?.querySelector(".clinical-notes-demographics")?.cloneNode(!0),r=i?.querySelector(".clinical-notes-list")?.cloneNode(!0);if(t&&Ht(t),r&&Ht(r),!r)return"";const d=Mt[ee.value],m=!!r.querySelector(".clinical-notes-list-header");return`
            <main class="clinical-notes-print-document">
                ${t?`<section class="clinical-notes-print-demographics">${t.innerHTML}</section>`:""}
                ${m?"":`<h1 class="notes-print-title">${Ot(d)}</h1>`}
                ${r.outerHTML}
            </main>
        `},ms=(i,t)=>`
<!doctype html>
<html>
<head>
<meta charset="utf-8" />
<title>${Ot(t)}</title>
<style>
@page { size: A4 portrait; margin: 10mm; }
* { box-sizing: border-box; }
html, body {
    margin: 0;
    padding: 0;
    background: #fff;
    color: #111827;
    font-family: Arial, Helvetica, sans-serif;
    font-size: 9.5px;
    line-height: 1.25;
    overflow: visible !important;
    height: auto !important;
}
.clinical-notes-print-document {
    width: 100%;
    max-width: 100%;
    overflow-wrap: anywhere;
}
/* The printed document is built from the scraped DOM without the app stylesheet,
   so the line breaks in free-text sections (Management Plan, Summary) have to be
   preserved here too or the plan prints as one run-on sentence. */
.medical-record-value, .mipe-value, .ros-value, .pe-value {
    white-space: pre-wrap;
}
.mipe-zones { display: block !important; }
.mipe-zone { break-inside: avoid; page-break-inside: avoid; margin-bottom: 4px; }
.mipe-zone-title { font-weight: 700; }
button, .clinical-notes-actions, .navigation-arrows, .scroll-indicator, .menu-trigger,
.expand-icon, .refresh-btn, .actions, .demographics-actions, .three-dot-menu,
.patient-card-menu, ion-icon, ion-button,
.apexcharts-toolbar, .apexcharts-menu, .apexcharts-zoom-icon, .apexcharts-zoomin-icon,
.apexcharts-zoomout-icon, .apexcharts-pan-icon, .apexcharts-reset-icon,
.apexcharts-menu-icon, .apexcharts-legend { display: none !important; }
ion-card, ion-card-content, ion-row, ion-col, ion-grid,
.clinical-notes-section, .clinical-notes-card, .clinical-notes-list,
.clinical-notes-tab, .tiles-grid, .encounter-tile, .tile-body, .tile-body-inner {
    display: block !important;
    width: 100% !important;
    max-width: none !important;
    min-height: 0 !important;
    height: auto !important;
    max-height: none !important;
    overflow: visible !important;
    box-shadow: none !important;
    background: #fff !important;
}
ion-card, ion-card-content,
.clinical-notes-section, .clinical-notes-card, .clinical-notes-list,
.clinical-notes-tab, .tiles-grid {
    border: 0 !important;
    padding: 0 !important;
    margin: 0 !important;
}
.clinical-notes-demographics, .clinical-notes-print-demographics {
    display: block !important;
    width: 100% !important;
    margin-bottom: 12px;
    padding: 7px 8px 9px;
    border: 1px solid #d1d5db;
    border-radius: 2px;
    background: #fff !important;
}
.clinical-notes-demographics > div:first-child,
.clinical-notes-print-demographics > div:first-child,
.clinical-notes-demographics .slider-wrapper,
.clinical-notes-print-demographics .slider-wrapper {
    display: block !important;
    width: 100% !important;
    overflow: visible !important;
    position: static !important;
}
.clinical-notes-demographics .second_bar_list,
.clinical-notes-print-demographics .second_bar_list,
.clinical-notes-demographics .bar_items,
.clinical-notes-print-demographics .bar_items {
    display: grid !important;
    grid-template-columns: repeat(4, minmax(0, 1fr)) !important;
    gap: 4px 18px;
    width: 100% !important;
    margin: 0 !important;
    padding: 0 !important;
    list-style: none !important;
    transform: none !important;
    transition: none !important;
    white-space: normal !important;
}
.clinical-notes-demographics .bar-item,
.clinical-notes-print-demographics .bar-item {
    display: block !important;
    min-width: 0 !important;
    margin: 0 !important;
    color: #111827 !important;
    font-size: 9.5px !important;
    line-height: 1.25 !important;
}
.clinical-notes-demographics .vitals-item,
.clinical-notes-print-demographics .vitals-item {
    display: none !important;
}
.clinical-notes-list-header, .notes-print-title {
    text-align: center;
    font-size: 15px;
    font-weight: 700;
    margin: 8px 0 10px;
}
.notes-header { display: none !important; }
.tile-header {
    display: flex !important;
    align-items: center;
    gap: 6px;
    margin: 12px 0 6px;
    padding: 0;
    border: 0;
    background: #fff !important;
    font-size: 13px;
    font-weight: 700;
}
.tile-icon, .tile-header-icon { display: none !important; }
.tile-body, .tile-body-inner { display: block !important; }
.encounter-tile {
    margin: 0 0 9px !important;
    padding: 8px !important;
    border: 1px solid #e5e7eb !important;
    border-radius: 7px !important;
    box-shadow: 0 1px 4px rgba(15, 23, 42, 0.08) !important;
    break-inside: avoid;
    page-break-inside: avoid;
}
.clinical-notes-section-block, .gyne-section-block, .medical-section-block, .surgical-section-block {
    border-top: 1px solid #e5e7eb;
    padding: 4px 0;
    margin: 0 0 4px;
    break-inside: avoid;
    page-break-inside: avoid;
}
.clinical-notes-section-title, h1, h2, h3 {
    margin: 4px 0;
    font-weight: 700;
    color: #111827;
}
h1 { font-size: 16px; text-align: center; }
h2, .clinical-notes-section-title { font-size: 13px; }
h3, .tile-title { font-size: 12px; }
.gyne-section-items, .medical-section-items, .surgical-section-items,
.clinical-notes-section-items, .triage-pdf-row, .triage-summary-list {
    display: flex !important;
    flex-wrap: wrap;
    gap: 4px 14px;
    align-items: flex-start;
}
.gyne-record, .medical-record, .surgical-record, .clinical-notes-record,
.triage-pdf-line, .triage-summary-row {
    display: inline-flex;
    width: auto;
    min-width: 0;
    margin: 0 10px 4px 0;
    padding: 0;
    border: 0;
    background: transparent;
}
.surgical-notes-records {
    display: block !important;
    gap: 0 !important;
}
.surgical-section-block {
    border-top: 0 !important;
    border-bottom: 1px solid #9ca3af !important;
    margin: 0 !important;
    padding: 5px 0 6px !important;
    background: transparent !important;
    break-inside: auto !important;
    page-break-inside: auto !important;
}
.surgical-section-block:last-child {
    border-bottom: 0 !important;
}
.surgical-section-block .clinical-notes-section-title {
    font-size: 11px !important;
    line-height: 1.2 !important;
    margin: 0 0 3px !important;
}
.surgical-section-block .pm-card,
.surgical-section-block .pe-card,
.surgical-section-block .im-card {
    border: 0 !important;
    border-radius: 0 !important;
    box-shadow: none !important;
    padding: 0 !important;
    min-height: 0 !important;
    background: transparent !important;
    break-inside: auto !important;
    page-break-inside: auto !important;
}
.surgical-section-block .pm-card-title,
.surgical-section-block .pm-card-divider,
.surgical-section-block .pe-title,
.surgical-section-block .im-title {
    display: none !important;
}
.surgical-section-block .pm-list {
    display: flex !important;
    flex-flow: row wrap !important;
    gap: 3px 16px !important;
    margin: 0 !important;
    padding: 0 !important;
    list-style: none !important;
    font-size: 9px !important;
    line-height: 1.25 !important;
}
.surgical-section-block .pm-list li,
.surgical-section-block .surgical-record,
.surgical-section-block .pc-line,
.surgical-section-block .pe-line,
.surgical-section-block .im-line {
    display: inline-flex !important;
    flex-wrap: wrap !important;
    align-items: baseline !important;
    gap: 2px 4px !important;
    min-width: 0 !important;
    width: auto !important;
    margin: 0 12px 2px 0 !important;
    padding: 0 !important;
    border: 0 !important;
    background: transparent !important;
    color: #111827 !important;
    font-size: 9px !important;
    line-height: 1.25 !important;
}
.surgical-section-block .pc-line + .pc-line {
    margin-top: 2px !important;
}
.surgical-section-block .pe-row4,
.surgical-section-block .pe-row3,
.surgical-section-block .im-row3 {
    display: grid !important;
    gap: 3px 14px !important;
}
.surgical-section-block .pe-row4 {
    grid-template-columns: repeat(4, minmax(0, 1fr)) !important;
}
.surgical-section-block .pe-row3,
.surgical-section-block .im-row3 {
    grid-template-columns: repeat(3, minmax(0, 1fr)) !important;
}
.surgical-section-block .pe-subtitle {
    font-size: 9.5px !important;
    font-weight: 700 !important;
    margin: 5px 0 3px !important;
}
.surgical-section-block .pe-divider {
    border-top: 1px solid #9ca3af !important;
    margin: 5px 0 !important;
}
.surgical-section-block .ros-grid {
    display: grid !important;
    grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
    gap: 0 !important;
    border: 1px solid #e5e7eb !important;
}
.surgical-section-block .ros-col + .ros-col {
    border-left: 1px solid #e5e7eb !important;
}
.surgical-section-block .ros-item {
    display: block !important;
    margin: 0 !important;
    padding: 5px 7px !important;
    border-bottom: 1px solid #e5e7eb !important;
    font-size: 8.8px !important;
    line-height: 1.25 !important;
}
.surgical-section-block .ros-col .ros-item:last-child {
    border-bottom: 0 !important;
}
.surgical-section-block .pe-table {
    margin: 3px 0 0 !important;
}
.surgical-section-block .pe-table th,
.surgical-section-block .pe-table td {
    padding: 5px 7px !important;
    font-size: 8.8px !important;
    line-height: 1.25 !important;
}
.surgical-section-block .pm-label,
.surgical-section-block .pc-label,
.surgical-section-block .pe-label,
.surgical-section-block .im-label,
.surgical-section-block .ros-label,
.surgical-section-block .surgical-record-label {
    font-weight: 700 !important;
    color: #111827 !important;
}
.surgical-section-block .pm-value,
.surgical-section-block .pc-value,
.surgical-section-block .pe-value,
.surgical-section-block .im-value,
.surgical-section-block .ros-value,
.surgical-section-block .surgical-record-value {
    color: #374151 !important;
}
.medical-notes-records {
    display: block !important;
    gap: 0 !important;
}
.medical-section-block {
    border-top: 0 !important;
    border-bottom: 1px solid #9ca3af !important;
    margin: 0 !important;
    padding: 5px 0 6px !important;
    background: transparent !important;
    break-inside: auto !important;
    page-break-inside: auto !important;
}
.medical-section-block:last-child {
    border-bottom: 0 !important;
}
.medical-section-block .clinical-notes-section-title {
    font-size: 11px !important;
    line-height: 1.2 !important;
    margin: 0 0 3px !important;
}
.medical-section-items {
    display: flex !important;
    flex-flow: row wrap !important;
    align-items: flex-start !important;
    gap: 3px 16px !important;
}
.medical-section-items--stacked {
    display: flex !important;
    flex-direction: column !important;
    gap: 3px !important;
}
.medical-section-block .medical-record {
    display: inline-flex !important;
    flex-wrap: wrap !important;
    align-items: baseline !important;
    gap: 2px 4px !important;
    min-width: 0 !important;
    width: auto !important;
    margin: 0 12px 2px 0 !important;
    padding: 0 !important;
    border: 0 !important;
    background: transparent !important;
    color: #111827 !important;
    font-size: 9px !important;
    line-height: 1.25 !important;
}
.medical-section-items--stacked .medical-record {
    width: 100% !important;
    margin-right: 0 !important;
}
.medical-section-block .medical-record-label,
.medical-section-block .mipe-label,
.medical-section-block .ros-label {
    font-weight: 700 !important;
    color: #111827 !important;
}
.medical-section-block .medical-record-value,
.medical-section-block .mipe-value,
.medical-section-block .ros-value {
    color: #374151 !important;
}
.medical-section-block .medical-review-card,
.medical-section-block .mipe-card {
    border: 0 !important;
    border-radius: 0 !important;
    box-shadow: none !important;
    padding: 0 !important;
    min-height: 0 !important;
    background: transparent !important;
    break-inside: auto !important;
    page-break-inside: auto !important;
}
.medical-section-block .ros-grid {
    display: grid !important;
    grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
    gap: 0 !important;
    border: 1px solid #e5e7eb !important;
}
.medical-section-block .ros-col {
    display: block !important;
}
.medical-section-block .ros-col + .ros-col {
    border-left: 1px solid #e5e7eb !important;
}
.medical-section-block .ros-item {
    display: block !important;
    margin: 0 !important;
    padding: 5px 7px !important;
    border-bottom: 1px solid #e5e7eb !important;
    font-size: 8.8px !important;
    line-height: 1.25 !important;
}
.medical-section-block .ros-col .ros-item:last-child {
    border-bottom: 0 !important;
}
.medical-section-block .mipe-line {
    display: inline-flex !important;
    flex-wrap: wrap !important;
    align-items: baseline !important;
    gap: 2px 4px !important;
    min-width: 0 !important;
    width: auto !important;
    margin: 0 12px 2px 0 !important;
    color: #111827 !important;
    font-size: 9px !important;
    line-height: 1.25 !important;
}
.medical-section-block .mipe-row6,
.medical-section-block .mipe-row5,
.medical-section-block .mipe-row3,
.medical-section-block .mipe-row2 {
    display: grid !important;
    gap: 3px 14px !important;
    width: 100% !important;
}
.medical-section-block .mipe-row6 {
    grid-template-columns: repeat(6, minmax(0, 1fr)) !important;
}
.medical-section-block .mipe-row5 {
    grid-template-columns: repeat(5, minmax(0, 1fr)) !important;
}
.medical-section-block .mipe-row3 {
    grid-template-columns: repeat(3, minmax(0, 1fr)) !important;
}
.medical-section-block .mipe-row2 {
    grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
}
.medical-section-block .mipe-subtitle {
    font-size: 9.5px !important;
    font-weight: 700 !important;
    margin: 5px 0 3px !important;
}
.medical-section-block .mipe-divider {
    border-top: 1px solid #9ca3af !important;
    margin: 5px 0 !important;
}
.medical-section-block .mipe-zones {
    display: grid !important;
    grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
    gap: 4px 12px !important;
    margin-top: 4px !important;
}
.medical-section-block .mipe-zone-title {
    font-size: 9px !important;
    font-weight: 700 !important;
    margin-bottom: 2px !important;
}
.medical-section-block .pe-table {
    margin: 3px 0 0 !important;
}
.medical-section-block .pe-table th,
.medical-section-block .pe-table td {
    padding: 5px 7px !important;
    font-size: 8.8px !important;
    line-height: 1.25 !important;
}
.triage-summary-letter { margin-right: 5px; font-weight: 700; }
.triage-summary-content { margin: 0; }
.triage-summary-created { display: block; width: 100%; margin-top: 6px; font-style: italic; color: #6b7280; }
.triage-summary-list {
    display: flex !important;
    flex-direction: column !important;
    flex-wrap: nowrap !important;
    gap: 6px !important;
}
.triage-summary-row {
    display: grid !important;
    grid-template-columns: 18px minmax(0, 1fr) !important;
    width: 100% !important;
    margin: 0 !important;
}
.triage-summary-created {
    margin-left: 0 !important;
}
.clinical-notes-record-card, .pe-card, .soapier-card, .pm-card, .sample-card, .monitoring-chart-card, .fluid-balance-card {
    display: block !important;
    width: 100%;
    border: 1px solid #e5e7eb !important;
    border-radius: 6px !important;
    box-shadow: 0 1px 4px rgba(15, 23, 42, 0.08) !important;
    margin: 0;
    padding: 7px !important;
    break-inside: avoid;
    page-break-inside: avoid;
}
.soapier-grid, .pm-grid, .sample-grid {
    display: grid !important;
    grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
    gap: 7px !important;
    width: 100% !important;
}
.monitoring-chart-grid {
    display: grid !important;
    grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
    gap: 7px !important;
    width: 100% !important;
    padding: 0 !important;
}
.monitoring-chart-card {
    min-height: 155px !important;
    overflow: hidden !important;
    position: relative !important;
}
.monitoring-chart-title, .soapier-card-title, .pm-card-title, .sample-card-title {
    font-size: 10px !important;
    font-weight: 700 !important;
    margin: 0 0 4px !important;
}
.monitoring-chart-divider, .soapier-card-divider, .pm-card-divider, .sample-card-divider {
    border-top: 1px solid #e5e7eb !important;
    margin: 4px 0 5px !important;
}
.monitoring-chart-body, .monitoring-chart-body > div, .apexcharts-canvas {
    max-width: 100% !important;
    width: 100% !important;
}
.monitoring-chart-legend {
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
    gap: 12px !important;
    margin-top: -4px !important;
    color: #475569 !important;
    font-size: 8.5px !important;
}
.monitoring-chart-legend-item {
    display: inline-flex !important;
    align-items: center !important;
    gap: 4px !important;
}
.monitoring-chart-legend-marker {
    display: inline-block !important;
    font-size: 8.5px !important;
    line-height: 1 !important;
    flex: 0 0 auto !important;
}
.monitoring-chart-empty, .no-observations {
    min-height: 55px !important;
    padding: 10px !important;
    font-size: 9px !important;
}
.fluid-balance-entry-grid {
    display: grid !important;
    grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
    gap: 7px !important;
    width: 100% !important;
    padding: 0 !important;
}
.fluid-balance-card-header {
    display: flex !important;
    justify-content: space-between !important;
    align-items: flex-start !important;
    gap: 7px !important;
    padding-bottom: 4px !important;
    margin-bottom: 5px !important;
    border-bottom: 1px solid #e5e7eb !important;
}
.fluid-balance-card-title {
    font-size: 10px !important;
    font-weight: 700 !important;
}
.fluid-balance-card-subtitle {
    color: #64748b !important;
    font-size: 8.5px !important;
}
.fluid-balance-badge {
    border: 1px solid #86efac !important;
    border-radius: 999px !important;
    color: #166534 !important;
    font-size: 8.5px !important;
    font-weight: 700 !important;
    padding: 2px 6px !important;
    white-space: nowrap !important;
}
.fluid-balance-badge--alert {
    border-color: #fecaca !important;
    color: #991b1b !important;
}
.fluid-balance-sections {
    display: grid !important;
    grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
    gap: 6px !important;
}
.fluid-balance-section-title {
    font-size: 9px !important;
    font-weight: 700 !important;
    margin-bottom: 3px !important;
}
.fluid-balance-list {
    list-style: none !important;
    padding: 0 !important;
    margin: 0 !important;
    font-size: 8.8px !important;
    line-height: 1.25 !important;
}
.fluid-balance-list li + li {
    margin-top: 2px !important;
}
.fluid-balance-list span {
    font-weight: 700 !important;
}
.fluid-balance-empty {
    color: #8f9aa3 !important;
    font-style: italic !important;
}
.soapier-card-body, .soapier-block-value, .pm-list, .sample-list {
    font-size: 9.5px !important;
    line-height: 1.25 !important;
    overflow: visible !important;
    white-space: normal !important;
}
.survey-print-grid {
    display: grid !important;
    grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
    gap: 7px !important;
    width: 100% !important;
}
.survey-print-grid .clinical-notes-section-block {
    border: 1px solid #e5e7eb !important;
    border-radius: 6px !important;
    padding: 7px !important;
    margin: 0 !important;
    box-shadow: 0 1px 4px rgba(15, 23, 42, 0.08) !important;
    background: #fff !important;
}
.survey-print-grid .observation-list {
    display: block !important;
    padding: 0 !important;
    margin: 0 0 0 12px !important;
    list-style: disc !important;
}
.survey-print-grid .observation-row {
    display: list-item !important;
    padding: 0 !important;
    margin: 0 0 2px !important;
    border: 0 !important;
    background: transparent !important;
}
.survey-print-grid .obs-concept,
.survey-print-grid .obs-value {
    display: inline !important;
    padding: 0 !important;
    border: 0 !important;
    box-shadow: none !important;
    background: transparent !important;
    color: #111827 !important;
    font-size: 9.2px !important;
    text-align: left !important;
}
.survey-print-grid .obs-concept::after {
    content: ": ";
}
.pe-row4, .pe-row3, .pe-row2 {
    display: flex !important;
    flex-wrap: wrap;
    gap: 4px 14px;
}
table {
    width: 100%;
    border-collapse: collapse;
    margin: 4px 0 8px;
    page-break-inside: auto;
}
thead { display: table-header-group; }
tr { break-inside: avoid; page-break-inside: avoid; }
th, td {
    border: 1px solid #e5e7eb;
    padding: 5px;
    text-align: left;
    vertical-align: top;
}
th { background: #f3f4f6; font-weight: 700; }
p { margin: 2px 0 5px; }
strong, b { font-weight: 700; }
@media print {
    html, body {
        width: auto;
        height: auto;
        overflow: visible !important;
    }
    .clinical-notes-print-document {
        break-inside: auto;
        page-break-inside: auto;
    }
}
</style>
</head>
<body>
${i}
<script>
window.addEventListener("load", function () {
    window.setTimeout(function () {
        window.focus();
        window.print();
    }, 250);
});
window.addEventListener("afterprint", function () {
    window.setTimeout(function () { window.close(); }, 100);
});
<\/script>
</body>
</html>
`,Ft=async i=>{await wt();const t=us();if(!t.trim()){i.close(),Xe("No clinical notes content available to download.");return}const r=Mt[ee.value];i.document.open(),i.document.write(ms(t,r)),i.document.close()},Nt=async()=>{const i=Dt();i&&await Ft(i)},gs=async()=>{if(!st.value.length){Xe("No clinical notes records available to download.");return}const i=Dt();if(!i)return;const t={...F.value};F.value=st.value.reduce((r,d)=>(r[d.id]=!0,r),{...F.value});try{await wt(),typeof window<"u"&&window.dispatchEvent(new Event("resize")),await wt(),await Ft(i)}finally{F.value=t}},vs=async()=>{if(ee.value==="all"){await gs();return}if(ee.value==="surgical"){if(!L.value.length){Xe("No surgical notes records available to download.");return}await Nt();return}if(ee.value==="medical"){if(!B.value.length){Xe("No medical inpatient records available to download.");return}await Nt();return}if(ee.value==="gyneacology"){if(!D.value.length){Xe("No gyneacology ward records available to download.");return}await Nt();return}Xe("Please select Surgical Notes, Gyneacology, Medical Inpatient, or All to download.")},le=i=>String(i??"").trim().toLowerCase(),K=async i=>{const t=await ht.getObsByEncounterId(i),r=Xt();return r.hasSelection?t.map(d=>({...d,obs:(d?.obs||[]).filter(m=>r.matchesObs(m))})).filter(d=>(d?.obs||[]).length>0):t},Y=i=>{if(!Array.isArray(i)||i.length===0)return null;const t=r=>{const d=r?.encounter_datetime;if(d){const u=new Date(d).getTime();if(Number.isFinite(u))return u}const m=(r?.obs||[]).map(u=>new Date(u?.obs_datetime||0).getTime()).filter(u=>Number.isFinite(u)&&u>0);return m.length?Math.max(...m):-1};return i.reduce((r,d)=>t(d)>t(r)?d:r,i[0])},Ee=i=>{const t=new Date(i);if(!Number.isFinite(t.getTime()))return"";const r=t.toLocaleDateString("en-US",{month:"long",day:"numeric",year:"numeric"}),d=t.toLocaleTimeString("en-US",{hour:"numeric",minute:"2-digit",second:"2-digit",hour12:!0});return`${r} at ${d}`},Ce=async i=>{const t=Number(i);if(!Number.isFinite(t)||t<=0)return"Unknown";if(Oe.has(t))return Oe.get(t);try{const r=await vi.getUserByID(t),d=r?.name||r?.username||`User #${t}`;return Oe.set(t,d),d}catch{const d=`User #${t}`;return Oe.set(t,d),d}},H=(i,t)=>{const r=(i||[]).find(d=>t(le(U(d))));return r?String(se(r)??"").trim():""},ys=i=>i?.value_coded??i?.valueCoded??i?.answer_concept_id??i?.value?.concept_id??i?.value?.conceptId??i?.value?.concept?.concept_id??i?.value?.concept?.id,nt=i=>i?ht.flattenObservationTree(Array.isArray(i?.obs)?i.obs:[]):[],$t=i=>{const t=i?.encounter_datetime||i?.obs?.[0]?.obs_datetime;if(!t)return"";try{return O.toStandardHisFormat(t)}catch{return""}},At=(i,t)=>{const r=Array.isArray(i)?i.filter(Boolean):[],d=t?r.filter(m=>$t(m)===t):[];return Y(d.length?d:r)},Et=i=>{const t=i?.obs||i?.children||i?.child||i?.groupMembers||[];return Array.isArray(t)?t:[]},Bt=i=>i.includes("workstation")||i==="location"||i.includes("patient care area")||i.includes("triage result")||i.includes("triage category"),fs=i=>/\b(hour|hours|day|days|week|weeks|month|months|year|years|minute|minutes)\b/i.test(i),bt=i=>/^\d+(\.\d+)?$/.test(i.trim()),Vt=async i=>{const t=String(i??"").trim(),r=Number(t);if(!t||!Number.isFinite(r)||r<=0)return"";if(Be.has(r))return Be.get(r)||"";try{const d=String(await It.getConceptName(r)||"").trim();return Be.set(r,d),d}catch{return Be.set(r,""),""}},zt=async i=>{const t=String(i??"").trim();return!t||!bt(t)?t:await Vt(t)||t},bs=(i,t)=>{const r=String(i??"").trim(),d=String(t??"").trim();return r?d&&r.toLowerCase().includes(d.toLowerCase())?r:d?`${r} ${d}`:r:""},Gt=i=>!i||bt(i)||Bt(i)||i==="presenting complaints"||i==="presenting complaint"||i.includes("duration")||i.includes("workstation"),hs=async i=>{const t=Array.isArray(i?.obs)?i.obs:[],r=[],d=async u=>{const v=String(await zt(U(u))).trim(),w=le(v),N=String(se(u)??"").trim().split(" - ")[0].trim(),c=ys(u),h=N&&bt(N)&&await Vt(c??N)||N;return!h||fs(h)||bt(h)?Gt(w)?"":v:h},m=u=>{const v=String(u??"").trim();v&&!r.includes(v)&&r.push(v)};for(const u of t){const v=le(await zt(U(u)));if(!v||Bt(v))continue;const w=r.length;(await Promise.all(Et(u).map(d))).filter(Boolean).forEach(m),r.length===w&&m(await d(u))}return r.length||(await Promise.all(nt(i).map(d))).filter(Boolean).forEach(m),r.length?r.map((u,v)=>`(${v+1}). ${u}`).join(", "):"N/A"},_s=(i,t)=>{const r=H(i,f=>f.includes("temperature")),d=H(i,f=>f==="pulse"||f.includes("pulse rate")),m=H(i,f=>f.includes("heart rate")),u=H(i,f=>f.includes("systolic")),v=H(i,f=>f.includes("diastolic")),w=H(i,f=>f.includes("respiratory")),A=H(i,f=>f.includes("oxygen")||f.includes("spo2")||f.includes("sao2")||f==="sao2"),N=H(i,f=>f.includes("glucose")&&!f.includes("unit")),c=H(i,f=>f.includes("glucose")&&f.includes("unit"))||(N?"mmol/l":""),h=H(i,f=>f==="avpu"||f.includes("avpu"))||H(t,f=>f==="avpu"||f.includes("avpu")||f.includes("level of consciousness")),C=[];return r&&C.push(`Temperature: ${r} °C`),d&&C.push(`Pulse: ${d} bpm`),m&&C.push(`Heart: ${m} bpm`),(u||v)&&C.push(`BP: ${u||"-"}${v?`/${v}`:""} mmHg`),w&&C.push(`Respiratory: ${w} breaths/min`),A&&C.push(`Oxygen: ${A} %`),N&&C.push(`Glucose: ${bs(N,c)}`),h&&C.push(`AVPU: ${h}`),C.length?C.join(" "):"N/A"},jt=(i,t)=>i?.obs_datetime||i?.obsDatetime||i?.date_created||t,ks=i=>{const t=O.toStandardHisDisplayFormat(i),r=O.toStandardHisTimeFormat(i);return[t,r].filter(Boolean).join(" ")},xs=i=>{const t=String(se(i)??"").trim(),r=Number.parseFloat(t);return Number.isFinite(r)?r:null},Ss=async i=>{const t={systolic:[],diastolic:[],temperature:[],heartRate:[],respiratoryRate:[],oxygenSaturation:[],glucose:[],peakExpiratoryFlowRate:[],urineDipstickKetones:[]};for(const d of i||[]){const u=(Array.isArray(d?.obs)?d.obs:[]).filter(v=>le(U(v))==="triage result"&&Et(v).length>0);for(const v of u){const w=ht.flattenObservationTree(Et(v)),A=jt(v,d?.encounter_datetime);for(const N of w){const c=le(U(N)),h=xs(N);if(h===null)continue;const C=jt(N,A),f=C?ks(C):"";f&&(c.includes("systolic")?t.systolic.push({x:f,y:h}):c.includes("diastolic")?t.diastolic.push({x:f,y:h}):c.includes("temperature")?t.temperature.push({x:f,y:h}):c.includes("heart rate")?t.heartRate.push({x:f,y:h}):c.includes("respiratory")?t.respiratoryRate.push({x:f,y:h}):c.includes("oxygen")||c.includes("spo2")||c.includes("sao2")?t.oxygenSaturation.push({x:f,y:h}):c.includes("glucose")?t.glucose.push({x:f,y:h}):c.includes("peak expiratory")?t.peakExpiratoryFlowRate.push({x:f,y:h}):c.includes("urine")&&c.includes("ketone")&&t.urineDipstickKetones.push({x:f,y:h}))}}}return Object.values(t).some(d=>d.length>0)?{charts:[{key:"bloodPressure",title:"Blood Pressure (BP)",series:[{name:"Systolic",data:t.systolic},{name:"Diastolic",data:t.diastolic}],colors:["#2563eb","#e11d48"]},{key:"temperature",title:"Temperature (°C)",series:[{name:"Temperature",data:t.temperature}],colors:["#8b5cf6"]},{key:"heartRate",title:"Heart Rate (bpm)",series:[{name:"Heart Rate",data:t.heartRate}],colors:["#14b8a6"]},{key:"respiratoryRate",title:"Respiratory Rate (breaths/min)",series:[{name:"Respiratory Rate",data:t.respiratoryRate}],colors:["#db2777"]},{key:"oxygenSaturation",title:"Oxygen Saturation (O₂ Sat)",series:[{name:"Oxygen Saturation",data:t.oxygenSaturation}],colors:["#f59e0b"]},{key:"glucose",title:"Glucose (mmol/L)",series:[{name:"Glucose",data:t.glucose}],colors:["#0891b2"]},{key:"peakExpiratoryFlowRate",title:"Peak Expiratory Flow Rate (L/min)",series:[{name:"PEFR",data:t.peakExpiratoryFlowRate}],colors:["#16a34a"]},{key:"urineDipstickKetones",title:"Urine Dipstick Ketones",series:[{name:"Ketones",data:t.urineDipstickKetones}],colors:["#7c3aed"]}]}:null},ws=async()=>{R.value=!0,ye.value=null;try{const i=await K(y.VITALS);ye.value=await Ss(i||[])}catch(i){console.error("Failed to load monitoring chart records:",i),ye.value=null}finally{R.value=!1}},Ns=[re.phala,re.water,re.oralFluids,re.ivFluids],As=[re.urineVolume,re.urineAppearance,re.vomitVolume,re.vomitColour],Es=[re.bristolType,re.stoolColour,re.sampleSent,re.labPanel],Ct=(i,t)=>t.map(r=>{const d=(i||[]).filter(u=>le(U(u))===le(r)),m=at(d.map(u=>se(u)));return m.length===0?null:{title:r,value:m.join(", ")}}).filter(Boolean),Ut=i=>i.reduce((t,r)=>{const d=Number.parseFloat(String(r.value));return Number.isFinite(d)?t+d:t},0),Cs=async i=>{const t=(i||[]).filter(Boolean).map(r=>{const d=nt(r),m=H(d,G=>G===le(re.entryDate)),u=H(d,G=>G===le(re.entryTime)),v=Ct(d,Ns),w=Ct(d,As),A=Ct(d,Es),N=H(d,G=>G===le(re.comments)),c=Ut(v),h=Ut(w.filter(G=>[re.urineVolume,re.vomitVolume].includes(G.title))),C=c-h,f=new Date(r?.encounter_datetime||r?.obs?.[0]?.obs_datetime||0).getTime();return{id:r?.encounter_id||r?.encounterId||`${m}-${u}-${f}`,entryDate:m||O.toStandardHisDisplayFormat(r?.encounter_datetime||r?.obs?.[0]?.obs_datetime),entryTime:u||O.toStandardHisTimeFormat(r?.encounter_datetime||r?.obs?.[0]?.obs_datetime),intake:v,output:w,stool:A,comments:N,totalIntake:c,totalOutput:h,balance:C,balanceLabel:`${C>0?"+":""}${C} mL`,createdAt:f}}).filter(r=>r.intake.length||r.output.length||r.stool.length||r.comments).sort((r,d)=>d.createdAt-r.createdAt);return t.length?{entries:t}:null},Ps=async()=>{ae.value=!0,_e.value=null;try{const i=await K(y.FLUID_BALANCE_AND_STOOL_MONITORING);_e.value=await Cs(i||[])}catch(i){console.error("Failed to load fluid balance and stool monitoring records:",i),_e.value=null}finally{ae.value=!1}},Is=async()=>{Pe.value=!0,ve.value=null;try{const[i,t,r,d,m]=await Promise.all([K(y.TRIAGE_RESULT),K(y.TRIAGE_PRESENTING_COMPLAINTS),K(y.PRESENTING_COMPLAINTS),K(y.VITALS),K(y.CONSCIOUSNESS)]),u=[...t||[],...r||[]],v=Y(i||[]),w=Y([Y(u),Y(d||[]),Y(m||[])].filter(Boolean)),A=v||w;if(!A)return;const N=$t(A),c=At(u,N),h=At(d||[],N),C=At(m||[],N),f=nt(v),G=nt(h),j=nt(C),q=await hs(c),be=_s(G,j),te=H(f,Z=>Z.includes("triage")&&(Z.includes("category")||Z.includes("result")||Z.includes("cat")))||"N/A",X=H(f,Z=>Z.includes("patient care area"))||H(f,Z=>Z==="location")||"N/A",me=v?.provider_id||v?.provider?.id||v?.creator||A?.provider_id||A?.provider?.id||A?.creator,P=await Ce(me),x=Ee(v?.encounter_datetime||A?.encounter_datetime||A?.obs?.[0]?.obs_datetime),Se=x?`created by ${P} on ${x}.`:`created by ${P}.`;ve.value={presentingComplaints:q,vitalSigns:be,triageCategory:te,patientCareArea:X,createdByLine:Se}}catch(i){console.error("Failed to load triage information:",i),ve.value=null}finally{Pe.value=!1}},at=i=>{const t=(i||[]).map(r=>String(r??"").trim()).filter(Boolean);return Array.from(new Set(t))},ue=(i,t)=>{const r=t?.flattenChildren?ht.flattenObservationTree(i||[]):i||[];return xt(r).map(m=>{const u=String(U(m)||"").trim()||"Observation",v=String(se(m)??"").trim();return v?{title:u,value:v}:null}).filter(Boolean)},Ts=async()=>{Te.value=!0,oe.value=null;try{const i=[y.AIRWAY_ASSESSMENT,y.BREATHING_ASSESSMENT,y.CIRCULATION_ASSESSMENT,y.DISABILITY_ASSESSMENT,y.EXPOSURE_ASSESSMENT],t=await Promise.all(i.map(h=>K(h))),r=new Map(i.map((h,C)=>[h,t[C]||[]])),d=t.flat(),m=Y(d);if(!m)return;const u=O.toStandardHisFormat(m?.encounter_datetime)||"",v=[{id:y.AIRWAY_ASSESSMENT,title:"Airway"},{id:y.BREATHING_ASSESSMENT,title:"Breathing"},{id:y.CIRCULATION_ASSESSMENT,title:"Circulation"},{id:y.DISABILITY_ASSESSMENT,title:"Disability"},{id:y.EXPOSURE_ASSESSMENT,title:"Exposure"}],w={};for(const h of v){const C=r.get(h.id)||[],G=(u?C.filter(q=>O.toStandardHisFormat(q?.encounter_datetime)===u):C).flatMap(q=>q?.obs||[]),j=ue(G);j.length&&(w[h.title]=j)}const A=await Ce(m?.provider_id),N=Ee(m?.encounter_datetime),c=N?`created by ${A} on ${N}.`:`created by ${A}.`;oe.value={sections:w,createdByLine:c}}catch(i){console.error("Failed to load primary survey:",i),oe.value=null}finally{Te.value=!1}},Ls=async()=>{V.value=!0,pe.value=null;try{const i=[y.ALLERGIES,y.REVIEW_OF_SYSTEMS,y.MEDICAL_HISTORY,y.OBSTETRIC_HISTORY,y.SUMMARY_ASSESSMENT,y.PRESCRIPTION,y.PRESENTING_COMPLAINTS,y.TRIAGE_PRESENTING_COMPLAINTS],t=await Promise.all(i.map(te=>K(te))),r=new Map(i.map((te,X)=>[te,t[X]||[]])),d=t.flat(),m=Y(d);if(!m)return;const u=O.toStandardHisFormat(m?.encounter_datetime)||"",v=(te,X)=>{if(!X.length)return te;const me=X.map(P=>P.toLowerCase());return te.filter(P=>{const x=(P.title||"").toLowerCase();return me.some(Se=>x.includes(Se))})},w=async(te,X)=>{const me=u?te.filter($e=>O.toStandardHisFormat($e?.encounter_datetime)===u):te,P=Y(me),x=me.flatMap($e=>$e?.obs||[]);let Se=ue(x,{flattenChildren:X?.flattenChildren});X?.filterTitleIncludes?.length&&(Se=v(Se,X.filterTitleIncludes));const Z=await Ce(P?.provider_id),Je=Ee(P?.encounter_datetime),ze=Je?`${Z} ${Je}`:Z;return{items:Se,createdByLine:ze?` ${ze}`:""}},A=await w([...r.get(y.PRESENTING_COMPLAINTS)||[],...r.get(y.TRIAGE_PRESENTING_COMPLAINTS)||[]],{flattenChildren:!0}),N=await w(r.get(y.ALLERGIES)||[]),c=await w(r.get(y.PRESCRIPTION)||[],{filterTitleIncludes:["medication history"]}),h=r.get(y.MEDICAL_HISTORY)||[],C=r.get(y.OBSTETRIC_HISTORY)||[],f=[...h,...C],G=await w(f),j=await w(r.get(y.REVIEW_OF_SYSTEMS)||[]),q=r.get(y.SUMMARY_ASSESSMENT)||[],be=await w(q,{filterTitleIncludes:["last meal","meal"]});pe.value={cards:{symptoms:A,events:j,allergies:N,medications:c,priorConditions:G,lastMeal:be}}}catch(i){console.error("Failed to load SAMPLE history:",i),pe.value=null}finally{V.value=!1}},Rs=async()=>{Ve.value=!0,Ae.value=null;try{const i=[y.GENERAL_INFORMATION,y.HEAD_AND_NECK_ASSESSMENT,y.CHEST_ASSESSMENT,y.ABDOMEN_AND_PELVIS_ASSESSMENT,y.EXTREMITIES_ASSESSMENT,y.NEUROLOGICAL_EXAMINATION],t=await Promise.all(i.map(h=>K(h))),r=new Map(i.map((h,C)=>[h,t[C]||[]])),d=t.flat(),m=Y(d);if(!m)return;const u=O.toStandardHisFormat(m?.encounter_datetime)||"",v=[{id:y.GENERAL_INFORMATION,title:"General Information"},{id:y.HEAD_AND_NECK_ASSESSMENT,title:"Head and Neck"},{id:y.CHEST_ASSESSMENT,title:"Chest"},{id:y.ABDOMEN_AND_PELVIS_ASSESSMENT,title:"Abdomen and Pelvis"},{id:y.EXTREMITIES_ASSESSMENT,title:"Extremities"},{id:y.NEUROLOGICAL_EXAMINATION,title:"Neurological"}],w={};for(const h of v){const C=r.get(h.id)||[],G=(u?C.filter(q=>O.toStandardHisFormat(q?.encounter_datetime)===u):C).flatMap(q=>q?.obs||[]),j=ue(G);j.length&&(w[h.title]=j)}const A=await Ce(m?.provider_id),N=Ee(m?.encounter_datetime),c=N?`created by ${A} on ${N}.`:`created by ${A}.`;Ae.value={sections:w,createdByLine:c}}catch(i){console.error("Failed to load secondary survey:",i),Ae.value=null}finally{Ve.value=!1}},Ms=async()=>{z.value=!0,De.value=null;try{const i=await K(y.OUTPATIENT_DIAGNOSIS),t=Y(i);if(!t)return;const r=O.toStandardHisFormat(t?.encounter_datetime)||"",m=(r?i.filter(h=>O.toStandardHisFormat(h?.encounter_datetime)===r):i).flatMap(h=>h?.obs||[]),u=await k(m),v={},w=ue(u);w.length&&(v["Outpatient Diagnosis"]=w);const A=await Ce(t?.provider_id),N=Ee(t?.encounter_datetime),c=N?`created by ${A} on ${N}.`:`created by ${A}.`;De.value={sections:v,createdByLine:c}}catch(i){console.error("Failed to load diagnosis:",i),De.value=null}finally{z.value=!1}},Os=async()=>{je.value=!0,fe.value=null;try{const i=[y.BEDSIDE_INVESTIGATION_PLAN,y.LAB_ORDERS_PLAN],t=await Promise.all(i.map(N=>K(N))),r=new Map(i.map((N,c)=>[N,t[c]||[]])),d=t.flat(),m=Y(d);if(!m)return;const u=O.toStandardHisFormat(m?.encounter_datetime)||"",v=async N=>{const c=u?N.filter(be=>O.toStandardHisFormat(be?.encounter_datetime)===u):N,h=Y(c),C=c.flatMap(be=>be?.obs||[]),f=ue(C),G=await Ce(h?.provider_id),j=Ee(h?.encounter_datetime),q=j?`${G} ${j}`:G;return{items:f,createdByLine:q?` ${q}`:""}},w=await v(r.get(y.LAB_ORDERS_PLAN)||[]),A=await v(r.get(y.BEDSIDE_INVESTIGATION_PLAN)||[]);fe.value={cards:{labOrdersPlan:w,bedsidePlan:A}}}catch(i){console.error("Failed to load laboratory / radiology findings:",i),fe.value=null}finally{je.value=!1}},Ds=async()=>{ke.value=!0,He.value=null;try{const i=[y.NON_PHARMACOLOGICAL,y.PATIENT_CARE_AREA,y.PRESCRIPTION],t=await Promise.all(i.map(c=>K(c))),r=new Map(i.map((c,h)=>[c,t[h]||[]])),d=t.flat(),m=Y(d);if(!m)return;const u=O.toStandardHisFormat(m?.encounter_datetime)||"",v=async(c,h)=>{const C=u?c.filter(X=>O.toStandardHisFormat(X?.encounter_datetime)===u):c,f=Y(C),G=C.flatMap(X=>X?.obs||[]);let j=ue(G);if(h?.excludeTitleIncludes?.length){const X=h.excludeTitleIncludes.map(me=>me.toLowerCase());j=j.filter(me=>{const P=(me.title||"").toLowerCase();return!X.some(x=>P.includes(x))})}const q=await Ce(f?.provider_id),be=Ee(f?.encounter_datetime),te=be?`${q} ${be}`:q;return{items:j,createdByLine:te?` ${te}`:""}},w=await v(r.get(y.NON_PHARMACOLOGICAL)||[]),A=await v(r.get(y.PATIENT_CARE_AREA)||[]),N=await v(r.get(y.PRESCRIPTION)||[],{excludeTitleIncludes:["medication history"]});He.value={cards:{nonPharmacological:w,patientCareArea:A,medications:N}}}catch(i){console.error("Failed to load patient management plan:",i),He.value=null}finally{ke.value=!1}},Hs=async()=>{Fe.value=!0,Ue.value=null;try{const i=await K(y.CONTINUATION_SHEET),t=Y(i);if(!t)return;const r=O.toStandardHisFormat(t?.encounter_datetime)||"",m=(r?i.filter(c=>O.toStandardHisFormat(c?.encounter_datetime)===r):i).flatMap(c=>c?.obs||[]),u={},v=ue(m);v.length&&(u["Continuation Sheet"]=v);const w=await Ce(t?.provider_id),A=Ee(t?.encounter_datetime),N=A?`created by ${w} on ${A}.`:`created by ${w}.`;Ue.value={sections:u,createdByLine:N}}catch(i){console.error("Failed to load continuation notes:",i),Ue.value=null}finally{Fe.value=!1}},Fs=async()=>{et.value=!0,We.value=null;try{const i=[y.DISPOSITION,y.AWAITING_SPECIALTY],t=await Promise.all(i.map(P=>K(P))),r=new Map(i.map((P,x)=>[P,t[x]||[]])),d=t.flat(),m=Y(d);if(!m)return;const u=O.toStandardHisFormat(m?.encounter_datetime)||"",v=async P=>{const x=u?P.filter(ot=>O.toStandardHisFormat(ot?.encounter_datetime)===u):P,Se=Y(x),Z=x.flatMap(ot=>ot?.obs||[]),Je=ue(Z),ze=await Ce(Se?.provider_id),$e=Ee(Se?.encounter_datetime),Ke=$e?`${ze} ${$e}`:ze;return{items:Je,createdByLine:Ke?` ${Ke}`:""}},w=P=>{const x=(P||"").toLowerCase().trim();return x?x.includes("admission")||x.includes("ward")||x.includes("bed number")||x.includes("reason for admission")||x.includes("speciality department")?"admission":x.includes("death")||x.includes("cause of death")||x.includes("mortuary")||x.includes("family informed")||x.includes("relationship to deceased")||x.includes("last office")?"death":x.includes("transfer out")||x.includes("facility name")||x.includes("reason for transfer")?"transfer_out":x.includes("discharge home")||x.includes("discharge plan")||x.includes("followup plan")||x.includes("home care")||x.includes("followup details")||x.includes("discharge notes")||x.includes("specialist clinic")?"discharge_home":x.includes("absconded")||x.includes("last seen location")||x.includes("time of absconding")||x.includes("date of absconding")?"absconded":x.includes("refused hospital treatment")||x.includes("reason for refusal")||x.includes("plans to return")||x.includes("date of refusal")||x.includes("witness name")?"refused_treatment":"other":"other"},A=[{key:"admission",title:"Admission"},{key:"death",title:"Death"},{key:"transfer_out",title:"Transfer Out"},{key:"discharge_home",title:"Discharge Home"},{key:"absconded",title:"Absconded"},{key:"refused_treatment",title:"Refused Treatment"},{key:"other",title:"Other Disposition"}],N=await v(r.get(y.AWAITING_SPECIALTY)||[]),c=r.get(y.DISPOSITION)||[],h=u?c.filter(P=>O.toStandardHisFormat(P?.encounter_datetime)===u):c,C=Y(h),f=h.flatMap(P=>P?.obs||[]),G=ue(f),j={};for(const P of G){const x=w(P.title);j[x]||(j[x]=[]),j[x].push(P)}const q=await Ce(C?.provider_id),be=Ee(C?.encounter_datetime),te=be?`${q} ${be}`:q,X=te?` ${te}`:"",me=A.map(P=>({key:P.key,title:P.title,items:j[P.key]||[],createdByLine:(j[P.key]||[]).length?X:""})).filter(P=>P.items.length>0);We.value={cards:{awaitingSpecialty:N},otherCards:me}}catch(i){console.error("Failed to load disposition notes:",i),We.value=null}finally{et.value=!1}},$s=async()=>{Ge.value=!0,Ie.value=null;try{const[i,t,r]=await Promise.all([K(y.NURSING_CARE_NOTES),K(y.SOAPIER_PRESCRIPTION),K(y.SOAPIER_DISPENSING)]),d=Y(i);if(!d)return;const m=d?.obs||[],u=O.toStandardHisFormat(d?.encounter_datetime)||"",v=b=>{if(!Array.isArray(b)||b.length===0)return null;if(u){const Qe=b.filter(zs=>O.toStandardHisFormat(zs?.encounter_datetime)===u);if(Qe.length>0)return Y(Qe)}return Y(b)},w=v(t),A=v(r),N=w?.obs||[],c=A?.obs||[],h=H(m,b=>b==="subjective"||b.includes("subjective"))||"",C=H(m,b=>b==="objective"||b.includes("objective"))||"",f=H(m,b=>b==="assessment"||b.includes("assessment"))||"",G=at(await Promise.all(m.filter(b=>le(U(b))==="nursing diagnosis").map(async b=>{const Qe=se(b);return b?.value_coded==null||Qe!==b.value_coded?Qe:await It.getConceptName(Number(b.value_coded))||Qe}))).join(", "),j=H(m,b=>b==="plan"||b.includes("plan"))||"",q=H(m,b=>b==="evaluation"||b.includes("evaluation"))||"",be=H(m,b=>b==="replan"||b.includes("replan"))||"",te=H(m,b=>b.includes("spo2")||b.includes("sao2")||b.includes("oxygen saturation")),X=H(m,b=>b.includes("systolic")),me=H(m,b=>b.includes("diastolic")),P=H(m,b=>b.includes("respiratory rate")||b==="respiratory rate"||b.includes("respiratory")),x=H(m,b=>b==="pulse"||b.includes("pulse rate")),Se=H(m,b=>b.includes("temperature")),Z=[];if(te&&Z.push(`SPO2: ${te} %`),X||me){const b=`${X||"-"}${me?`/${me}`:""}`;Z.push(`BP: ${b} mmHg`)}P&&Z.push(`Respiratory: ${P} breaths/min`),x&&Z.push(`Pulse: ${x} bpm`),Se&&Z.push(`Temperature: ${Se} °C`);const Je=Z.length?Z.join(" "):"N/A",ze=at(c.filter(b=>le(U(b))==="procedures").map(b=>se(b))),$e=at(c.filter(b=>le(U(b))==="supportive care").map(b=>se(b))),Ke=[];ze.length&&Ke.push(`Procedures: ${ze.join(", ")}`),$e.length&&Ke.push(`Supportive care: ${$e.join(", ")}`);const ot=Ke.length?Ke.join(`
`):"N/A",Yt=at(N.filter(b=>le(U(b))==="drug given").map(b=>se(b))),Bs=Yt.length?Yt.join(", "):"N/A",qt=await Ce(d?.provider_id),Kt=Ee(d?.encounter_datetime),Vs=Kt?`created by ${qt} on ${Kt}.`:`created by ${qt}.`;Ie.value={subjective:h,objective:C,vitalSigns:Je,nursingDiagnoses:G,assessment:f,plan:j,evaluation:q,replan:be,nonPharmacological:ot,medications:Bs,createdByLine:Vs}}catch(i){console.error("Failed to load SOAPIER notes:",i),Ie.value=null}finally{Ge.value=!1}},Wt=async i=>{ee.value=i,i==="surgical"&&await cs(),i==="medical"&&await ds(),i==="gyneacology"&&await ps(),i==="all"&&(await Is(),await $s(),await ws(),await Ps(),await Ts(),await Ls(),await Rs(),await Ms(),await Os(),await Ds(),await Hs(),await Fs())};return{clinicalNotesView:ee,surgicalNotesRecords:L,gyneacologyRecords:D,medicalInpatientRecords:B,clinicalNotesLoading:de,gyneacologyLoading:Ne,medicalInpatientLoading:he,expandedClinicalTiles:F,toggleClinicalTile:tt,clinicalNotesAllLoading:dt,refreshAllClinicalNotes:pt,aetcClinicalTiles:st,triageSummary:ve,soapierSummary:Ie,monitoringChartSummary:ye,fluidBalanceSummary:_e,primarySurveySummary:oe,sampleHistorySummary:pe,secondarySurveySummary:Ae,diagnosisSummary:De,investigationPlanSummary:fe,patientManagementSummary:He,continuationSummary:Ue,dispositionSummary:We,surgicalNotesBySection:Le,gyneacologyBySection:rs,medicalInpatientBySection:ft,surgicalPhysicalExam:vt,surgicalInitialManagement:it,surgicalPresenting:kt,surgicalPastMedicalHistoryItems:qe,surgicalReviewOfSystemsItems:s,surgicalReviewOfSystemsCols:E,surgicalPastSurgicalHistoryItems:$,surgicalFamilyHistoryItems:p,surgicalSocialHistoryItems:g,surgicalGynecologicalHistoryItems:W,medicalInpatientPresenting:xe,medicalInpatientPhysicalExam:is,medicalInpatientExamZones:ns,medicalReviewOfSystemsItems:Rt,medicalReviewOfSystemsCols:as,getObsDisplayValue:se,downloadClinicalNotesPdf:vs,setClinicalNotesView:Wt}},bi={class:"clinical-notes-section print-area"},hi={class:"clinical-notes-actions"},_i={key:0,class:"clinical-notes-list"},ki={key:0,class:"clinical-notes-placeholder"},xi={key:1,class:"clinical-notes-placeholder"},Si={key:2,class:"clinical-notes-records surgical-notes-records"},wi={class:"clinical-notes-section-title"},Ni={key:0,class:"clinical-notes-section-items"},Ai={class:"pe-card"},Ei={class:"pe-line"},Ci={class:"pe-value"},Pi={class:"pe-row4"},Ii={class:"pe-line"},Ti={class:"pe-value"},Li={class:"pe-line"},Ri={class:"pe-value"},Mi={class:"pe-line"},Oi={class:"pe-value"},Di={class:"pe-line"},Hi={class:"pe-value"},Fi={class:"pe-row3",style:{"margin-top":"10px"}},$i={class:"pe-line"},Bi={class:"pe-value"},Vi={class:"pe-line"},zi={class:"pe-value"},Gi={class:"pe-line"},ji={class:"pe-value"},Ui={class:"pe-line",style:{"margin-top":"10px"}},Wi={class:"pe-value"},Yi={class:"pe-line"},qi={class:"pe-value"},Ki={class:"pe-line"},Xi={class:"pe-value"},Zi={class:"pe-line"},Ji={class:"pe-value"},Qi={class:"pe-line"},en={class:"pe-value"},tn={class:"pe-line"},sn={class:"pe-value"},nn={class:"pe-table"},an={class:"pe-value"},on={class:"pe-value"},ln={class:"pe-value"},rn={class:"pe-value"},cn={class:"pe-value"},dn={class:"pe-value"},pn={key:1,class:"clinical-notes-section-items"},un={class:"im-card"},mn={class:"im-row3"},gn={class:"im-line"},vn={class:"im-value"},yn={class:"im-line"},fn={class:"im-value"},bn={class:"im-line"},hn={class:"im-value"},_n={key:2,class:"clinical-notes-section-items"},kn={class:"pm-card"},xn={class:"pc-block"},Sn={class:"pc-line"},wn={class:"pc-value"},Nn={class:"pc-line",style:{"margin-top":"10px"}},An={class:"pc-value"},En={key:3,class:"clinical-notes-section-items"},Cn={class:"pm-card"},Pn={class:"pm-list"},In={class:"pm-label"},Tn={class:"pm-value"},Ln={key:0,class:"pm-empty"},Rn={key:4,class:"clinical-notes-section-items"},Mn={class:"pm-card"},On={class:"ros-grid"},Dn={class:"ros-col"},Hn={class:"ros-label"},Fn={class:"ros-value"},$n={class:"ros-col"},Bn={class:"ros-label"},Vn={class:"ros-value"},zn={key:0,class:"pm-empty"},Gn={key:5,class:"clinical-notes-section-items"},jn={class:"pm-card"},Un={class:"pm-list"},Wn={class:"pm-label"},Yn={class:"pm-value"},qn={key:0,class:"pm-empty"},Kn={key:6,class:"clinical-notes-section-items"},Xn={class:"pm-card"},Zn={class:"pm-list"},Jn={class:"pm-label"},Qn={class:"pm-value"},ea={key:0,class:"pm-empty"},ta={key:7,class:"clinical-notes-section-items"},sa={class:"pm-card"},ia={class:"pm-list"},na={class:"pm-label"},aa={class:"pm-value"},oa={key:0,class:"pm-empty"},la={key:8,class:"clinical-notes-section-items"},ra={class:"pm-card"},ca={class:"pm-list"},da={class:"pm-label"},pa={class:"pm-value"},ua={key:0,class:"pm-empty"},ma={class:"surgical-record-label"},ga={class:"surgical-record-value"},va={key:1,class:"clinical-notes-list"},ya={key:0,class:"clinical-notes-placeholder"},fa={key:1,class:"clinical-notes-placeholder"},ba={key:2,class:"clinical-notes-records gyne-notes-records"},ha={class:"clinical-notes-section-title"},_a={class:"gyne-record-label"},ka={class:"gyne-record-value"},xa={key:2,class:"clinical-notes-list"},Sa={key:0,class:"clinical-notes-placeholder"},wa={key:1,class:"clinical-notes-placeholder"},Na={key:2,class:"clinical-notes-records medical-notes-records"},Aa={class:"clinical-notes-section-title"},Ea={key:0,class:"clinical-notes-section-items medical-section-items medical-section-items--stacked"},Ca={class:"medical-record"},Pa={class:"medical-record-value"},Ia={class:"medical-record"},Ta={class:"medical-record-value"},La={key:1,class:"clinical-notes-section-items medical-section-items medical-section-items--stacked"},Ra={class:"pm-card medical-review-card"},Ma={class:"ros-grid"},Oa={class:"ros-col"},Da={class:"ros-label"},Ha={class:"ros-value"},Fa={class:"ros-col"},$a={class:"ros-label"},Ba={class:"ros-value"},Va={key:0,class:"pm-empty"},za={key:2,class:"clinical-notes-section-items medical-section-items medical-section-items--stacked"},Ga={class:"mipe-card"},ja={class:"mipe-line"},Ua={class:"mipe-value"},Wa={class:"mipe-row6"},Ya={class:"mipe-line"},qa={class:"mipe-value"},Ka={class:"mipe-line"},Xa={class:"mipe-value"},Za={class:"mipe-line"},Ja={class:"mipe-value"},Qa={class:"mipe-line"},eo={class:"mipe-value"},to={class:"mipe-line"},so={class:"mipe-value"},io={class:"mipe-line"},no={class:"mipe-value"},ao={class:"mipe-row5"},oo={class:"mipe-line"},lo={class:"mipe-value"},ro={class:"mipe-line"},co={class:"mipe-value"},po={class:"mipe-line"},uo={class:"mipe-value"},mo={class:"mipe-line"},go={class:"mipe-value"},vo={class:"mipe-line"},yo={class:"mipe-value"},fo={key:0,class:"mipe-line",style:{"margin-top":"8px"}},bo={class:"mipe-value"},ho={class:"mipe-row2"},_o={class:"mipe-line"},ko={class:"mipe-value"},xo={class:"mipe-line"},So={class:"mipe-value"},wo={class:"mipe-row3"},No={class:"mipe-line"},Ao={class:"mipe-value"},Eo={class:"mipe-line"},Co={class:"mipe-value"},Po={class:"mipe-line"},Io={class:"mipe-value"},To={class:"mipe-row2"},Lo={class:"mipe-line"},Ro={class:"mipe-value"},Mo={class:"mipe-line"},Oo={class:"mipe-value"},Do={class:"mipe-row2"},Ho={class:"mipe-line"},Fo={class:"mipe-value"},$o={class:"mipe-line"},Bo={class:"mipe-value"},Vo={class:"mipe-row2",style:{"margin-top":"8px"}},zo={class:"mipe-line"},Go={class:"mipe-value"},jo={class:"mipe-line"},Uo={class:"mipe-value"},Wo={class:"mipe-row3",style:{"margin-top":"8px"}},Yo={class:"mipe-line"},qo={class:"mipe-value"},Ko={class:"mipe-line"},Xo={class:"mipe-value"},Zo={class:"mipe-line"},Jo={class:"mipe-value"},Qo={key:1,class:"mipe-zones"},el={class:"mipe-zone-title"},tl={class:"mipe-label"},sl={class:"mipe-value"},il={key:2},nl={class:"mipe-zones"},al={class:"mipe-zone-title"},ol={class:"mipe-label"},ll={class:"mipe-value"},rl={class:"mipe-line"},cl={class:"mipe-value"},dl={class:"mipe-row2"},pl={class:"mipe-line"},ul={class:"mipe-value"},ml={class:"mipe-line"},gl={class:"mipe-value"},vl={class:"mipe-line"},yl={class:"mipe-value"},fl={class:"mipe-row3"},bl={class:"mipe-line"},hl={class:"mipe-value"},_l={class:"mipe-line"},kl={class:"mipe-value"},xl={class:"mipe-line"},Sl={class:"mipe-value"},wl={class:"pe-table"},Nl={class:"pe-value"},Al={class:"pe-value"},El={class:"pe-value"},Cl={class:"pe-value"},Pl={class:"pe-value"},Il={class:"pe-value"},Tl={class:"pe-value"},Ll={class:"pe-value"},Rl={class:"pe-value"},Ml={class:"pe-value"},Ol={class:"pe-value"},Dl={class:"pe-value"},Hl={class:"pe-value"},Fl={class:"medical-record-label"},$l={class:"medical-record-value"},Bl={key:3,class:"clinical-notes-list"},Vl={class:"clinical-notes-tab"},zl={class:"notes-header"},Gl={class:"actions"},jl={key:0,class:"skeleton-wrapper"},Ul={key:1,class:"empty-state"},Wl={class:"empty-icon-wrapper"},Yl={key:2,class:"tiles-grid"},ql=["onClick"],Kl={class:"tile-title-wrapper"},Xl={class:"tile-title"},Zl={key:0},Jl={key:0,class:"no-observations"},Ql={key:1,class:"triage-summary-list"},er={class:"triage-summary-row"},tr={class:"triage-summary-content"},sr={class:"triage-summary-row"},ir={class:"triage-summary-content"},nr={class:"triage-summary-row"},ar={class:"triage-summary-content"},or={class:"triage-summary-row"},lr={class:"triage-summary-content"},rr={class:"triage-summary-created"},cr={key:1},dr={key:0,class:"no-observations"},pr={key:1,class:"clinical-notes-section-items"},ur={class:"soapier-grid"},mr={class:"soapier-card"},gr={class:"soapier-card-body"},vr={class:"soapier-card"},yr={class:"soapier-card-body"},fr={class:"soapier-block"},br={class:"soapier-block-value"},hr={class:"soapier-block",style:{"margin-top":"10px"}},_r={class:"soapier-block-value"},kr={class:"soapier-card"},xr={class:"soapier-card-body"},Sr={key:0,class:"soapier-block"},wr={class:"soapier-block-value"},Nr={key:1,class:"soapier-block",style:{"margin-top":"10px"}},Ar={class:"soapier-block-value"},Er={class:"soapier-card"},Cr={class:"soapier-card-body"},Pr={class:"soapier-card"},Ir={class:"soapier-card-body"},Tr={class:"soapier-block"},Lr={class:"soapier-block-value"},Rr={class:"soapier-block",style:{"margin-top":"10px"}},Mr={class:"soapier-block-value"},Or={class:"soapier-card"},Dr={class:"soapier-card-body"},Hr={class:"soapier-card"},Fr={class:"soapier-card-body"},$r={class:"soapier-footer"},Br={key:2},Vr={key:0,class:"no-observations"},zr={key:1,class:"monitoring-chart-grid"},Gr={class:"monitoring-chart-title"},jr={key:0,class:"monitoring-chart-body"},Ur={key:1,class:"monitoring-chart-legend"},Wr={key:2,class:"monitoring-chart-empty"},Yr={key:3},qr={key:0,class:"no-observations"},Kr={key:1,class:"fluid-balance-entry-grid"},Xr={class:"fluid-balance-card-header"},Zr={class:"fluid-balance-card-title"},Jr={class:"fluid-balance-card-subtitle"},Qr={class:"fluid-balance-sections"},ec={class:"fluid-balance-section"},tc={class:"fluid-balance-list"},sc={key:0,class:"fluid-balance-empty"},ic={class:"fluid-balance-section"},nc={class:"fluid-balance-list"},ac={key:0,class:"fluid-balance-empty"},oc={class:"fluid-balance-section"},lc={class:"fluid-balance-list"},rc={key:0,class:"fluid-balance-empty"},cc={class:"fluid-balance-section"},dc={class:"fluid-balance-list"},pc={key:0},uc={key:4},mc={key:0,class:"no-observations"},gc={key:1},vc={class:"survey-print-grid survey-print-grid--primary"},yc={class:"clinical-notes-section-title",style:{"font-size":"var(--mahis-text-md)"}},fc={class:"observation-list"},bc={class:"obs-concept"},hc={class:"obs-value"},_c={class:"tile-footer"},kc={key:5},xc={key:0,class:"no-observations"},Sc={key:1,class:"sample-grid"},wc={class:"sample-card"},Nc={class:"sample-list"},Ac={class:"sample-label"},Ec={class:"sample-value"},Cc={key:0,class:"sample-empty"},Pc={class:"sample-footer"},Ic={class:"sample-card"},Tc={class:"sample-list"},Lc={class:"sample-label"},Rc={class:"sample-value"},Mc={key:0,class:"sample-empty"},Oc={class:"sample-footer"},Dc={class:"sample-card"},Hc={class:"sample-list"},Fc={class:"sample-label"},$c={class:"sample-value"},Bc={key:0,class:"sample-empty"},Vc={class:"sample-footer"},zc={class:"sample-card"},Gc={class:"sample-list"},jc={class:"sample-label"},Uc={class:"sample-value"},Wc={key:0,class:"sample-empty"},Yc={class:"sample-footer"},qc={class:"sample-card"},Kc={class:"sample-list"},Xc={class:"sample-label"},Zc={class:"sample-value"},Jc={key:0,class:"sample-empty"},Qc={class:"sample-footer"},ed={class:"sample-card"},td={class:"sample-list"},sd={class:"sample-label"},id={class:"sample-value"},nd={key:0,class:"sample-empty"},ad={class:"sample-footer"},od={key:6},ld={key:0,class:"no-observations"},rd={key:1},cd={class:"survey-print-grid survey-print-grid--secondary"},dd={class:"clinical-notes-section-title",style:{"font-size":"var(--mahis-text-md)"}},pd={class:"observation-list"},ud={class:"obs-concept"},md={class:"obs-value"},gd={class:"tile-footer"},vd={key:7},yd={key:0,class:"no-observations"},fd={key:1},bd={class:"clinical-notes-section-title",style:{"font-size":"var(--mahis-text-md)"}},hd={class:"observation-list"},_d={class:"obs-concept"},kd={class:"obs-value"},xd={class:"tile-footer"},Sd={key:8},wd={key:0,class:"no-observations"},Nd={key:1,class:"pm-grid"},Ad={key:0,class:"pm-card"},Ed={class:"pm-list"},Cd={class:"pm-label"},Pd={class:"pm-value"},Id={class:"pm-footer"},Td={key:1,class:"pm-card"},Ld={class:"pm-list"},Rd={class:"pm-label"},Md={class:"pm-value"},Od={class:"pm-footer"},Dd={key:2,class:"no-observations"},Hd={key:9},Fd={key:0,class:"no-observations"},$d={key:1,class:"pm-grid"},Bd={class:"pm-card"},Vd={class:"pm-list"},zd={class:"pm-label"},Gd={class:"pm-value"},jd={key:0,class:"pm-empty"},Ud={class:"pm-footer"},Wd={class:"pm-card"},Yd={class:"pm-list"},qd={class:"pm-label"},Kd={class:"pm-value"},Xd={key:0,class:"pm-empty"},Zd={class:"pm-footer"},Jd={class:"pm-card"},Qd={class:"pm-list"},ep={class:"pm-label"},tp={class:"pm-value"},sp={key:0,class:"pm-empty"},ip={class:"pm-footer"},np={key:10},ap={key:0,class:"no-observations"},op={key:1},lp={class:"clinical-notes-section-title",style:{"font-size":"var(--mahis-text-md)"}},rp={class:"observation-list"},cp={class:"obs-concept"},dp={class:"obs-value"},pp={class:"tile-footer"},up={key:11},mp={key:0,class:"no-observations"},gp={key:1,class:"pm-grid"},vp={class:"pm-card"},yp={class:"pm-list"},fp={class:"pm-label"},bp={class:"pm-value"},hp={key:0,class:"pm-empty"},_p={class:"pm-footer"},kp={class:"pm-card-title"},xp={class:"pm-list"},Sp={class:"pm-label"},wp={class:"pm-value"},Np={key:0,class:"pm-empty"},Ap={class:"pm-footer"},Ep={key:4,class:"clinical-notes-placeholder"},Zp=Qt({__name:"PatientClinicalNotes",setup(ge){const{patient:ne}=Gs(ts()),Q=ie=>ie?.concept_name||ie?.concept_id||"Observation",ee=ie=>["Complaints","Impression","Plan","Other"].includes(ie),L=ie=>["Investigations","Working Differential Diagnosis","Other"].includes(ie),D=ie=>["Past Surgical History","Social History","Family History","Summary","Management Plan","Other"].includes(ie),B=ie=>(ie?.series||[]).some(s=>Array.isArray(s?.data)&&s.data.length>0),de=ie=>(ie?.series||[]).filter(s=>Array.isArray(s?.data)&&s.data.length>0).length>1,Ne=ie=>({chart:{toolbar:{show:!0},zoom:{enabled:!0},animations:{enabled:!1},parentHeightOffset:0},colors:ie?.colors||["#0ea5e9"],dataLabels:{enabled:!0},stroke:{curve:"smooth",width:3},markers:{size:4},grid:{borderColor:"#e5e7eb",strokeDashArray:0,padding:{left:8,right:12,top:0,bottom:0}},xaxis:{type:"category",labels:{show:!1,style:{fontSize:"10px",colors:"#64748b"}},tooltip:{enabled:!0}},yaxis:{labels:{style:{fontSize:"10px",colors:"#64748b"}}},legend:{show:!1},tooltip:{x:{show:!0}}}),{clinicalNotesView:he,surgicalNotesRecords:Pe,gyneacologyRecords:ve,medicalInpatientRecords:Oe,clinicalNotesLoading:Be,gyneacologyLoading:Ge,medicalInpatientLoading:Ie,expandedClinicalTiles:R,toggleClinicalTile:ye,clinicalNotesAllLoading:ae,refreshAllClinicalNotes:_e,aetcClinicalTiles:Te,triageSummary:oe,soapierSummary:V,monitoringChartSummary:pe,fluidBalanceSummary:Ve,primarySurveySummary:Ae,sampleHistorySummary:z,secondarySurveySummary:De,diagnosisSummary:je,investigationPlanSummary:fe,patientManagementSummary:ke,continuationSummary:He,dispositionSummary:Fe,surgicalNotesBySection:Ue,gyneacologyBySection:et,medicalInpatientBySection:We,surgicalPhysicalExam:F,surgicalInitialManagement:tt,surgicalPresenting:dt,surgicalPastMedicalHistoryItems:pt,surgicalReviewOfSystemsItems:st,surgicalReviewOfSystemsCols:ut,surgicalPastSurgicalHistoryItems:mt,surgicalFamilyHistoryItems:gt,surgicalSocialHistoryItems:U,surgicalGynecologicalHistoryItems:we,medicalInpatientPresenting:se,medicalInpatientPhysicalExam:k,medicalInpatientExamZones:Ye,medicalReviewOfSystemsItems:M,medicalReviewOfSystemsCols:vt,getObsDisplayValue:it,downloadClinicalNotesPdf:kt,setClinicalNotesView:qe}=fi();return es(()=>{qe(he.value)}),(ie,s)=>(a(),o("div",bi,[ce(n(Ys),{class:"clinical-notes-card"},{default:Ze(()=>[ce(n(js),null,{default:Ze(()=>[e("div",hi,[ce(lt,{name:"Download PDF",fill:"solid",class:"clinical-notes-btn",onClick:n(kt)},null,8,["onClick"]),ce(lt,{name:"Surgical Notes",fill:"clear",class:"clinical-notes-btn",onClick:s[0]||(s[0]=E=>n(qe)("surgical"))}),ce(lt,{name:"Gyneacology",fill:"clear",class:"clinical-notes-btn",onClick:s[1]||(s[1]=E=>n(qe)("gyneacology"))}),ce(lt,{name:"Medical Inpatient",fill:"clear",class:"clinical-notes-btn",onClick:s[2]||(s[2]=E=>n(qe)("medical"))}),ce(lt,{name:"All",fill:"clear",class:"clinical-notes-btn",onClick:s[3]||(s[3]=E=>n(qe)("all"))})]),ce(pi,{class:"clinical-notes-demographics"}),n(he)==="surgical"?(a(),o("div",_i,[s[52]||(s[52]=e("div",{class:"clinical-notes-list-header"},"Surgical Notes",-1)),n(Be)?(a(),o("div",ki,"Loading surgical notes...")):n(Pe).length===0?(a(),o("div",xi," No surgical notes found. ")):(a(),o("div",Si,[(a(!0),o(_,null,S(n(Ue),(E,$)=>(a(),o("div",{key:$,class:"clinical-notes-section-block surgical-section-block"},[e("div",wi,l($),1),$==="Physical Examination"?(a(),o("div",Ni,[e("div",Ai,[s[26]||(s[26]=e("div",{class:"pe-title"},"Physical Examination",-1)),e("div",Ei,[s[5]||(s[5]=e("span",{class:"pe-label"},"General Condition:",-1)),e("span",Ci,l(n(F).generalCondition||"N/A"),1)]),s[27]||(s[27]=e("div",{class:"pe-subtitle"},"Vitals",-1)),e("div",Pi,[e("div",Ii,[s[6]||(s[6]=e("span",{class:"pe-label"},"Temperature:",-1)),e("span",Ti,l(n(F).temperature||"N/A"),1)]),e("div",Li,[s[7]||(s[7]=e("span",{class:"pe-label"},"Pulse Rate:",-1)),e("span",Ri,l(n(F).pulseRate||"N/A"),1)]),e("div",Mi,[s[8]||(s[8]=e("span",{class:"pe-label"},"Blood Pressure:",-1)),e("span",Oi,l(n(F).bloodPressure||"N/A"),1)]),e("div",Di,[s[9]||(s[9]=e("span",{class:"pe-label"},"Respiratory Rate:",-1)),e("span",Hi,l(n(F).respiratoryRate||"N/A"),1)])]),e("div",Fi,[e("div",$i,[s[10]||(s[10]=e("span",{class:"pe-label"},"Eyes:",-1)),e("span",Bi,l(n(F).eyes||"N/A"),1)]),e("div",Vi,[s[11]||(s[11]=e("span",{class:"pe-label"},"Mouth:",-1)),e("span",zi,l(n(F).mouth||"N/A"),1)]),e("div",Gi,[s[12]||(s[12]=e("span",{class:"pe-label"},"Neck:",-1)),e("span",ji,l(n(F).neck||"N/A"),1)])]),e("div",Ui,[s[13]||(s[13]=e("span",{class:"pe-label"},"Chest Examination:",-1)),e("span",Wi,l(n(F).chestExamination||"N/A"),1)]),e("div",Yi,[s[14]||(s[14]=e("span",{class:"pe-label"},"Endocrine Examination:",-1)),e("span",qi,l(n(F).endocrineExamination||"N/A"),1)]),e("div",Ki,[s[15]||(s[15]=e("span",{class:"pe-label"},"Abdominal Examination:",-1)),e("span",Xi,l(n(F).abdominalExamination||"N/A"),1)]),s[28]||(s[28]=e("div",{class:"pe-divider"},null,-1)),s[29]||(s[29]=e("div",{class:"pe-subtitle"},"Glasgow Coma Scale (GCS)",-1)),e("div",Zi,[s[16]||(s[16]=e("span",{class:"pe-label"},"Motor Response:",-1)),e("span",Ji,l(n(F).motorResponse||"N/A"),1)]),e("div",Qi,[s[17]||(s[17]=e("span",{class:"pe-label"},"Verbal Response:",-1)),e("span",en,l(n(F).verbalResponse||"N/A"),1)]),e("div",tn,[s[18]||(s[18]=e("span",{class:"pe-label"},"Eye Response:",-1)),e("span",sn,l(n(F).eyeOpeningResponse||"N/A"),1)]),s[30]||(s[30]=e("div",{class:"pe-divider"},null,-1)),s[31]||(s[31]=e("div",{class:"pe-subtitle"},"Additional Examinations & Extremities",-1)),e("table",nn,[s[25]||(s[25]=e("thead",null,[e("tr",null,[e("th",null,"Additional Examinations"),e("th",null,"Extremities")])],-1)),e("tbody",null,[e("tr",null,[e("td",null,[s[19]||(s[19]=e("span",{class:"pe-label"},"Cranial Nerves:",-1)),e("span",an,l(n(F).cranialNerves||"N/A"),1)]),e("td",null,[s[20]||(s[20]=e("span",{class:"pe-label"},"Pulsations:",-1)),e("span",on,l(n(F).pulsations||"N/A"),1)])]),e("tr",null,[e("td",null,[s[21]||(s[21]=e("span",{class:"pe-label"},"Gross Motor:",-1)),e("span",ln,l(n(F).grossMotor||"N/A"),1)]),e("td",null,[s[22]||(s[22]=e("span",{class:"pe-label"},"Rectal Examination:",-1)),e("span",rn,l(n(F).rectalExamination||"N/A"),1)])]),e("tr",null,[e("td",null,[s[23]||(s[23]=e("span",{class:"pe-label"},"Sensation:",-1)),e("span",cn,l(n(F).sensation||"N/A"),1)]),e("td",null,[s[24]||(s[24]=e("span",{class:"pe-label"},"Extremities:",-1)),e("span",dn,l(n(F).extremities||"N/A"),1)])])])])])])):$==="Initial Management"?(a(),o("div",pn,[e("div",un,[s[35]||(s[35]=e("div",{class:"im-title"},"Initial Management",-1)),e("div",mn,[e("div",gn,[s[32]||(s[32]=e("span",{class:"im-label"},"Clerk Name:",-1)),e("span",vn,l(n(tt).clerkName||"N/A"),1)]),e("div",yn,[s[33]||(s[33]=e("span",{class:"im-label"},"Designation:",-1)),e("span",fn,l(n(tt).designation||"N/A"),1)]),e("div",bn,[s[34]||(s[34]=e("span",{class:"im-label"},"Signature:",-1)),e("span",hn,l(n(tt).signature||"N/A"),1)])])])])):$==="Presenting Complaints"?(a(),o("div",_n,[e("div",kn,[s[38]||(s[38]=e("div",{class:"pm-card-title"},"Presenting Complaints",-1)),s[39]||(s[39]=e("div",{class:"pm-card-divider"},null,-1)),e("div",xn,[e("div",Sn,[s[36]||(s[36]=e("span",{class:"pc-label"},"Presenting Complaints:",-1)),e("span",wn,l(n(dt).complaints||"N/A"),1)]),e("div",Nn,[s[37]||(s[37]=e("span",{class:"pc-label"},"Presenting History:",-1)),e("span",An,l(n(dt).history||"N/A"),1)])])])])):$==="Past Medical History"?(a(),o("div",En,[e("div",Cn,[s[40]||(s[40]=e("div",{class:"pm-card-title"},"Past Medical History",-1)),s[41]||(s[41]=e("div",{class:"pm-card-divider"},null,-1)),e("ul",Pn,[(a(!0),o(_,null,S(n(pt),(p,g)=>(a(),o("li",{key:g},[e("span",In,l(p.title)+":",1),e("span",Tn,l(p.value),1)]))),128)),n(pt).length===0?(a(),o("li",Ln,"No records.")):I("",!0)])])])):$==="Review of Systems"?(a(),o("div",Rn,[e("div",Mn,[s[42]||(s[42]=e("div",{class:"pm-card-title"},"Review of Systems",-1)),s[43]||(s[43]=e("div",{class:"pm-card-divider"},null,-1)),e("div",On,[e("div",Dn,[(a(!0),o(_,null,S(n(ut).left,(p,g)=>(a(),o("div",{key:`ros-l-${g}`,class:"ros-item"},[e("span",Hn,l(p.title)+":",1),e("span",Fn,l(p.value),1)]))),128))]),e("div",$n,[(a(!0),o(_,null,S(n(ut).right,(p,g)=>(a(),o("div",{key:`ros-r-${g}`,class:"ros-item"},[e("span",Bn,l(p.title)+":",1),e("span",Vn,l(p.value),1)]))),128))])]),n(st).length===0?(a(),o("div",zn,"No records.")):I("",!0)])])):$==="Past Surgical History"?(a(),o("div",Gn,[e("div",jn,[s[44]||(s[44]=e("div",{class:"pm-card-title"},"Past Surgical History",-1)),s[45]||(s[45]=e("div",{class:"pm-card-divider"},null,-1)),e("ul",Un,[(a(!0),o(_,null,S(n(mt),(p,g)=>(a(),o("li",{key:g},[e("span",Wn,l(p.title)+":",1),e("span",Yn,l(p.value),1)]))),128)),n(mt).length===0?(a(),o("li",qn,"No records.")):I("",!0)])])])):$==="Family History"?(a(),o("div",Kn,[e("div",Xn,[s[46]||(s[46]=e("div",{class:"pm-card-title"},"Family History",-1)),s[47]||(s[47]=e("div",{class:"pm-card-divider"},null,-1)),e("ul",Zn,[(a(!0),o(_,null,S(n(gt),(p,g)=>(a(),o("li",{key:g},[e("span",Jn,l(p.title)+":",1),e("span",Qn,l(p.value),1)]))),128)),n(gt).length===0?(a(),o("li",ea,"No records.")):I("",!0)])])])):$==="Social History"?(a(),o("div",ta,[e("div",sa,[s[48]||(s[48]=e("div",{class:"pm-card-title"},"Social History",-1)),s[49]||(s[49]=e("div",{class:"pm-card-divider"},null,-1)),e("ul",ia,[(a(!0),o(_,null,S(n(U),(p,g)=>(a(),o("li",{key:g},[e("span",na,l(p.title)+":",1),e("span",aa,l(p.value),1)]))),128)),n(U).length===0?(a(),o("li",oa,"No records.")):I("",!0)])])])):$==="Gynecological History"?(a(),o("div",la,[e("div",ra,[s[50]||(s[50]=e("div",{class:"pm-card-title"},"Gynecological History",-1)),s[51]||(s[51]=e("div",{class:"pm-card-divider"},null,-1)),e("ul",ca,[(a(!0),o(_,null,S(n(we),(p,g)=>(a(),o("li",{key:g},[e("span",da,l(p.title)+":",1),e("span",pa,l(p.value),1)]))),128)),n(we).length===0?(a(),o("li",ua," No records. ")):I("",!0)])])])):(a(),o("div",{key:9,class:Re(["clinical-notes-section-items surgical-section-items",{"surgical-section-items--stacked":L($)}])},[(a(!0),o(_,null,S(E,(p,g)=>(a(),o("div",{key:g,class:"surgical-record"},[e("span",ma,l(Q(p))+":",1),e("span",ga,l(n(it)(p)),1)]))),128))],2))]))),128))]))])):n(he)==="gyneacology"?(a(),o("div",va,[s[53]||(s[53]=e("div",{class:"clinical-notes-list-header"},"Gyneacology Ward",-1)),n(Ge)?(a(),o("div",ya," Loading gyneacology ward records... ")):n(ve).length===0?(a(),o("div",fa," No gyneacology ward records found. ")):(a(),o("div",ba,[(a(!0),o(_,null,S(n(et),(E,$)=>(a(),o("div",{key:$,class:"clinical-notes-section-block gyne-section-block"},[e("div",ha,l($),1),e("div",{class:Re(["clinical-notes-section-items gyne-section-items",{"gyne-section-items--wide":$==="General Examination","gyne-section-items--stacked":ee($)}])},[(a(!0),o(_,null,S(E,(p,g)=>(a(),o("div",{key:g,class:"gyne-record"},[e("span",_a,l(Q(p))+":",1),e("span",ka,l(n(it)(p)),1)]))),128))],2)]))),128))]))])):n(he)==="medical"?(a(),o("div",xa,[s[128]||(s[128]=e("div",{class:"clinical-notes-list-header"},"Medical Inpatient",-1)),n(Ie)?(a(),o("div",Sa," Loading medical inpatient records... ")):n(Oe).length===0?(a(),o("div",wa," No medical inpatient records found. ")):(a(),o("div",Na,[(a(!0),o(_,null,S(n(We),(E,$)=>(a(),o("div",{key:$,class:"clinical-notes-section-block medical-section-block"},[e("div",Aa,l($),1),$==="Presenting Complaints"?(a(),o("div",Ea,[e("div",Ca,[s[54]||(s[54]=e("span",{class:"medical-record-label"},"Presenting Complaints:",-1)),e("span",Pa,l(n(se).complaints||"N/A"),1)]),e("div",Ia,[s[55]||(s[55]=e("span",{class:"medical-record-label"},"Presenting History:",-1)),e("span",Ta,l(n(se).history||"N/A"),1)])])):$==="Review of Systems"?(a(),o("div",La,[e("div",Ra,[e("div",Ma,[e("div",Oa,[(a(!0),o(_,null,S(n(vt).left,(p,g)=>(a(),o("div",{key:`mi-ros-l-${g}`,class:"ros-item"},[e("span",Da,l(p.title)+":",1),e("span",Ha,l(p.value),1)]))),128))]),e("div",Fa,[(a(!0),o(_,null,S(n(vt).right,(p,g)=>(a(),o("div",{key:`mi-ros-r-${g}`,class:"ros-item"},[e("span",$a,l(p.title)+":",1),e("span",Ba,l(p.value),1)]))),128))])]),n(M).length===0?(a(),o("div",Va,"No records.")):I("",!0)])])):$==="Physical Examination"?(a(),o("div",za,[e("div",Ga,[e("div",ja,[s[56]||(s[56]=e("span",{class:"mipe-label"},"General condition:",-1)),e("span",Ua,l(n(k).general||"N/A"),1)]),s[107]||(s[107]=e("div",{class:"mipe-subtitle"},"Vitals",-1)),e("div",Wa,[e("div",Ya,[s[57]||(s[57]=e("span",{class:"mipe-label"},"Temperature:",-1)),e("span",qa,l(n(k).temperature||"N/A"),1)]),e("div",Ka,[s[58]||(s[58]=e("span",{class:"mipe-label"},"Pulse Rate:",-1)),e("span",Xa,l(n(k).pulseRate||"N/A"),1)]),e("div",Za,[s[59]||(s[59]=e("span",{class:"mipe-label"},"Systolic:",-1)),e("span",Ja,l(n(k).systolic||"N/A"),1)]),e("div",Qa,[s[60]||(s[60]=e("span",{class:"mipe-label"},"Diastolic:",-1)),e("span",eo,l(n(k).diastolic||"N/A"),1)]),e("div",to,[s[61]||(s[61]=e("span",{class:"mipe-label"},"Respiratory Rate:",-1)),e("span",so,l(n(k).respiratoryRate||"N/A"),1)]),e("div",io,[s[62]||(s[62]=e("span",{class:"mipe-label"},"Oxygen Saturation:",-1)),e("span",no,l(n(k).oxygenSaturation||"N/A"),1)])]),s[108]||(s[108]=e("div",{class:"mipe-divider"},null,-1)),s[109]||(s[109]=e("div",{class:"mipe-subtitle"},"Head and Neck",-1)),e("div",ao,[e("div",oo,[s[63]||(s[63]=e("span",{class:"mipe-label"},"Pupils Symmetrical:",-1)),e("span",lo,l(n(k).pupilsSymmetrical||"N/A"),1)]),e("div",ro,[s[64]||(s[64]=e("span",{class:"mipe-label"},"Conjunctiva:",-1)),e("span",co,l(n(k).conjunctiva||"N/A"),1)]),e("div",po,[s[65]||(s[65]=e("span",{class:"mipe-label"},"Oral KS:",-1)),e("span",uo,l(n(k).oralKs||"N/A"),1)]),e("div",mo,[s[66]||(s[66]=e("span",{class:"mipe-label"},"Oral Candidiasis:",-1)),e("span",go,l(n(k).oralThrush||"N/A"),1)]),e("div",vo,[s[67]||(s[67]=e("span",{class:"mipe-label"},"Lymphadenopathy:",-1)),e("span",yo,l(n(k).lymphadenopathy||"N/A"),1)])]),n(k).headNeckOther?(a(),o("div",fo,[s[68]||(s[68]=e("span",{class:"mipe-label"},"Other:",-1)),e("span",bo,l(n(k).headNeckOther),1)])):I("",!0),s[110]||(s[110]=e("div",{class:"mipe-divider"},null,-1)),s[111]||(s[111]=e("div",{class:"mipe-subtitle"},"Chest",-1)),e("div",ho,[e("div",_o,[s[69]||(s[69]=e("span",{class:"mipe-label"},"Symmetrical Expansion:",-1)),e("span",ko,l(n(k).symmetricalExpansion||"N/A"),1)]),e("div",xo,[s[70]||(s[70]=e("span",{class:"mipe-label"},"Symmetrical Expansion Description:",-1)),e("span",So,l(n(k).symmetricalExpansionDescription||"N/A"),1)])]),s[112]||(s[112]=e("div",{class:"mipe-divider"},null,-1)),s[113]||(s[113]=e("div",{class:"mipe-subtitle"},"Heart",-1)),e("div",wo,[e("div",No,[s[71]||(s[71]=e("span",{class:"mipe-label"},"Apex Beat:",-1)),e("span",Ao,l(n(k).apexBeat||"N/A"),1)]),e("div",Eo,[s[72]||(s[72]=e("span",{class:"mipe-label"},"Thrill Heaves:",-1)),e("span",Co,l(n(k).thrillHeaves||"N/A"),1)]),e("div",Po,[s[73]||(s[73]=e("span",{class:"mipe-label"},"Auscultation (Heart):",-1)),e("span",Io,l(n(k).auscultationHeart||"N/A"),1)])]),s[114]||(s[114]=e("div",{class:"mipe-divider"},null,-1)),s[115]||(s[115]=e("div",{class:"mipe-subtitle"},"Lungs",-1)),e("div",To,[e("div",Lo,[s[74]||(s[74]=e("span",{class:"mipe-label"},"Lung Condition:",-1)),e("span",Ro,l(n(k).lungCondition||"N/A"),1)]),e("div",Mo,[s[75]||(s[75]=e("span",{class:"mipe-label"},"Lung Position:",-1)),e("span",Oo,l(n(k).lungPosition||"N/A"),1)])]),s[116]||(s[116]=e("div",{class:"mipe-divider"},null,-1)),s[117]||(s[117]=e("div",{class:"mipe-subtitle"},"Abdomen",-1)),e("div",Do,[e("div",Ho,[s[76]||(s[76]=e("span",{class:"mipe-label"},"Region:",-1)),e("span",Fo,l(n(k).abdomenRegion||"N/A"),1)]),e("div",$o,[s[77]||(s[77]=e("span",{class:"mipe-label"},"Inspection:",-1)),e("span",Bo,l(n(k).abdomenInspection||"N/A"),1)])]),e("div",Vo,[e("div",zo,[s[78]||(s[78]=e("span",{class:"mipe-label"},"Light Palpation:",-1)),e("span",Go,l(n(k).abdomenLightPalpation||"N/A"),1)]),e("div",jo,[s[79]||(s[79]=e("span",{class:"mipe-label"},"Deep Palpation:",-1)),e("span",Uo,l(n(k).abdomenDeepPalpation||"N/A"),1)])]),e("div",Wo,[e("div",Yo,[s[80]||(s[80]=e("span",{class:"mipe-label"},"Auscultation:",-1)),e("span",qo,l(n(k).abdomenAuscultation||"N/A"),1)]),e("div",Ko,[s[81]||(s[81]=e("span",{class:"mipe-label"},"Shifting Dullness:",-1)),e("span",Xo,l(n(k).abdomenShiftingDullness||"N/A"),1)]),e("div",Zo,[s[82]||(s[82]=e("span",{class:"mipe-label"},"Fluid Thrill:",-1)),e("span",Jo,l(n(k).abdomenFluidThrill||"N/A"),1)])]),n(Ye).abdomen.length?(a(),o("div",Qo,[(a(!0),o(_,null,S(n(Ye).abdomen,(p,g)=>(a(),o("div",{class:"mipe-zone",key:`mi-abd-${g}`},[e("div",el,l(p.zone),1),(a(!0),o(_,null,S(p.findings,(W,xe)=>(a(),o("div",{class:"mipe-line",key:`mi-abd-${g}-${xe}`},[e("span",tl,l(W.title)+":",1),e("span",sl,l(W.value),1)]))),128))]))),128))])):I("",!0),n(Ye).respiratory.length?(a(),o("div",il,[s[83]||(s[83]=e("div",{class:"mipe-divider"},null,-1)),s[84]||(s[84]=e("div",{class:"mipe-subtitle"},"Respiratory Examination",-1)),e("div",nl,[(a(!0),o(_,null,S(n(Ye).respiratory,(p,g)=>(a(),o("div",{class:"mipe-zone",key:`mi-resp-${g}`},[e("div",al,l(p.zone),1),(a(!0),o(_,null,S(p.findings,(W,xe)=>(a(),o("div",{class:"mipe-line",key:`mi-resp-${g}-${xe}`},[e("span",ol,l(W.title)+":",1),e("span",ll,l(W.value),1)]))),128))]))),128))])])):I("",!0),s[118]||(s[118]=e("div",{class:"mipe-divider"},null,-1)),s[119]||(s[119]=e("div",{class:"mipe-subtitle"},"Extremities",-1)),e("div",rl,[s[85]||(s[85]=e("span",{class:"mipe-label"},"Oedema:",-1)),e("span",cl,l(n(k).oedema||"N/A"),1)]),s[120]||(s[120]=e("div",{class:"mipe-divider"},null,-1)),s[121]||(s[121]=e("div",{class:"mipe-subtitle"},"Skin",-1)),e("div",dl,[e("div",pl,[s[86]||(s[86]=e("span",{class:"mipe-label"},"Skin Rash:",-1)),e("span",ul,l(n(k).skinRash||"N/A"),1)]),e("div",ml,[s[87]||(s[87]=e("span",{class:"mipe-label"},"Herpes Zoster Scar:",-1)),e("span",gl,l(n(k).herpesScar||"N/A"),1)])]),s[122]||(s[122]=e("div",{class:"mipe-divider"},null,-1)),s[123]||(s[123]=e("div",{class:"mipe-subtitle"},"Neurological Examination",-1)),e("div",vl,[s[88]||(s[88]=e("span",{class:"mipe-label"},"Neck Stiffness:",-1)),e("span",yl,l(n(k).neckStiffness||"N/A"),1)]),s[124]||(s[124]=e("div",{class:"mipe-divider"},null,-1)),s[125]||(s[125]=e("div",{class:"mipe-subtitle"},"Glasgow Coma Scale (GCS)",-1)),e("div",fl,[e("div",bl,[s[89]||(s[89]=e("span",{class:"mipe-label"},"Eye Opening Response:",-1)),e("span",hl,l(n(k).eyeOpeningResponse||"N/A"),1)]),e("div",_l,[s[90]||(s[90]=e("span",{class:"mipe-label"},"Verbal Response:",-1)),e("span",kl,l(n(k).verbalResponse||"N/A"),1)]),e("div",xl,[s[91]||(s[91]=e("span",{class:"mipe-label"},"Motor Response:",-1)),e("span",Sl,l(n(k).motorResponse||"N/A"),1)])]),s[126]||(s[126]=e("div",{class:"mipe-divider"},null,-1)),s[127]||(s[127]=e("div",{class:"mipe-subtitle"},"Cranial and Peripheral Nerves",-1)),e("table",wl,[s[106]||(s[106]=e("thead",null,[e("tr",null,[e("th",null,"Cranial Nerves"),e("th",null,"Peripheral Nerves")])],-1)),e("tbody",null,[e("tr",null,[e("td",null,[s[92]||(s[92]=e("span",{class:"pe-label"},"Pupil:",-1)),e("span",Nl,l(n(k).cnPupil||"N/A"),1)]),e("td",null,[s[93]||(s[93]=e("span",{class:"pe-label"},"Power:",-1)),e("span",Al,l(n(k).pnPower||"N/A"),1)])]),e("tr",null,[e("td",null,[s[94]||(s[94]=e("span",{class:"pe-label"},"Visual Field/Acuity:",-1)),e("span",El,l(n(k).cnVisualField||"N/A"),1)]),e("td",null,[s[95]||(s[95]=e("span",{class:"pe-label"},"Tone:",-1)),e("span",Cl,l(n(k).pnTone||"N/A"),1)])]),e("tr",null,[e("td",null,[s[96]||(s[96]=e("span",{class:"pe-label"},"Eye Movements/Nystagmus:",-1)),e("span",Pl,l(n(k).cnEyeMovements||"N/A"),1)]),e("td",null,[s[97]||(s[97]=e("span",{class:"pe-label"},"Reflexes:",-1)),e("span",Il,l(n(k).pnReflexes||"N/A"),1)])]),e("tr",null,[e("td",null,[s[98]||(s[98]=e("span",{class:"pe-label"},"Facial Movements/Sensation:",-1)),e("span",Tl,l(n(k).cnFacial||"N/A"),1)]),e("td",null,[s[99]||(s[99]=e("span",{class:"pe-label"},"Plantars:",-1)),e("span",Ll,l(n(k).pnPlantars||"N/A"),1)])]),e("tr",null,[e("td",null,[s[100]||(s[100]=e("span",{class:"pe-label"},"Hearing:",-1)),e("span",Rl,l(n(k).cnHearing||"N/A"),1)]),e("td",null,[s[101]||(s[101]=e("span",{class:"pe-label"},"Sensation:",-1)),e("span",Ml,l(n(k).pnSensation||"N/A"),1)])]),e("tr",null,[e("td",null,[s[102]||(s[102]=e("span",{class:"pe-label"},"Tongue Movement/Tastes:",-1)),e("span",Ol,l(n(k).cnTongue||"N/A"),1)]),e("td",null,[s[103]||(s[103]=e("span",{class:"pe-label"},"Coordination:",-1)),e("span",Dl,l(n(k).pnCoordination||"N/A"),1)])]),e("tr",null,[e("td",null,[s[104]||(s[104]=e("span",{class:"pe-label"},"Cough/Gag Reflex:",-1)),e("span",Hl,l(n(k).cnCoughGag||"N/A"),1)]),s[105]||(s[105]=e("td",null,null,-1))])])])])])):(a(),o("div",{key:3,class:Re(["clinical-notes-section-items medical-section-items",{"medical-section-items--stacked":D($)}])},[(a(!0),o(_,null,S(E,(p,g)=>(a(),o("div",{key:g,class:"medical-record"},[e("span",Fl,l(Q(p))+":",1),e("span",$l,l(n(it)(p)),1)]))),128))],2))]))),128))]))])):n(he)==="all"?(a(),o("div",Bl,[e("div",Vl,[e("header",zl,[s[129]||(s[129]=e("div",null,[e("h2",{class:"title"},"Clinical Health Card"),e("p",{class:"subtitle"},"Complete timeline of patient's clinical review and outcomes.")],-1)),e("div",Gl,[ce(n(Us),{fill:"clear",size:"small",class:"refresh-btn",disabled:n(ae),onClick:n(_e),title:"Refresh Health Card"},{default:Ze(()=>[ce(n(rt),{icon:n(ri),slot:"icon-only",class:Re({"spin-anim":n(ae)})},null,8,["icon","class"])]),_:1},8,["disabled","onClick"])])]),n(ae)?(a(),o("div",jl,[(a(),o(_,null,S(3,E=>e("div",{class:"skeleton-card",key:"skel-"+E},[...s[130]||(s[130]=[e("div",{class:"skeleton-header"},[e("div",{class:"skeleton-icon shimmer"}),e("div",{class:"skeleton-text-wrapper"},[e("div",{class:"skeleton-title shimmer"}),e("div",{class:"skeleton-subtitle shimmer"})])],-1)])])),64))])):n(Te).length?(a(),o("div",Yl,[(a(!0),o(_,null,S(n(Te),(E,$)=>(a(),o("div",{key:E.id,class:Re(["encounter-tile",{"is-expanded":n(R)[E.id]}]),onClick:p=>n(ye)(E.id),style:ct({animationDelay:$*.05+"s"})},[e("div",{class:Re(["tile-header",{"header-expanded":n(R)[E.id]}])},[e("div",{class:"tile-icon-wrapper",style:ct({backgroundColor:n(R)[E.id]?E.color:E.color+"15",color:n(R)[E.id]?"#fff":E.color})},[ce(n(rt),{icon:E.icon,class:"tile-icon"},null,8,["icon"])],4),e("div",Kl,[e("h4",Xl,l(E.title),1)]),ce(n(rt),{icon:n(ci),class:Re(["expand-icon",{expanded:n(R)[E.id]}])},null,8,["icon","class"])],2),e("div",{class:Re(["tile-body",{"body-expanded":n(R)[E.id]}])},[e("div",{class:"tile-body-inner",onClick:s[4]||(s[4]=Ws(()=>{},["stop"]))},[E.id==="triage"?(a(),o("div",Zl,[n(oe)?(a(),o("div",Ql,[e("div",er,[s[134]||(s[134]=e("span",{class:"triage-summary-letter"},"A.",-1)),e("p",tr,[s[133]||(s[133]=e("strong",null,"Presenting Complaints:",-1)),e("span",null,l(n(oe).presentingComplaints),1)])]),e("div",sr,[s[136]||(s[136]=e("span",{class:"triage-summary-letter"},"B.",-1)),e("p",ir,[s[135]||(s[135]=e("strong",null,"Vital Signs:",-1)),e("span",null,l(n(oe).vitalSigns),1)])]),e("div",nr,[s[138]||(s[138]=e("span",{class:"triage-summary-letter"},"C.",-1)),e("p",ar,[s[137]||(s[137]=e("strong",null,"Triage Category:",-1)),e("span",null,l(n(oe).triageCategory),1)])]),e("div",or,[s[140]||(s[140]=e("span",{class:"triage-summary-letter"},"D.",-1)),e("p",lr,[s[139]||(s[139]=e("strong",null,"Patient Care Area:",-1)),e("span",null,l(n(oe).patientCareArea),1)])]),e("p",rr,l(n(oe).createdByLine),1)])):(a(),o("div",Jl,"No triage information found."))])):E.id==="soapier"?(a(),o("div",cr,[n(V)?(a(),o("div",pr,[e("div",ur,[e("div",mr,[s[141]||(s[141]=e("div",{class:"soapier-card-title"},"Subjective",-1)),s[142]||(s[142]=e("div",{class:"soapier-card-divider"},null,-1)),e("div",gr,l(n(V).subjective||"N/A"),1)]),e("div",vr,[s[145]||(s[145]=e("div",{class:"soapier-card-title"},"Objective",-1)),s[146]||(s[146]=e("div",{class:"soapier-card-divider"},null,-1)),e("div",yr,[e("div",fr,[s[143]||(s[143]=e("div",{class:"soapier-block-title"},"Objective",-1)),e("div",br,l(n(V).objective||"N/A"),1)]),e("div",hr,[s[144]||(s[144]=e("div",{class:"soapier-block-title"},"Vital Signs",-1)),e("div",_r,l(n(V).vitalSigns||"N/A"),1)])])]),e("div",kr,[s[149]||(s[149]=e("div",{class:"soapier-card-title"},"Assessment",-1)),s[150]||(s[150]=e("div",{class:"soapier-card-divider"},null,-1)),e("div",xr,[n(V).nursingDiagnoses?(a(),o("div",Sr,[s[147]||(s[147]=e("div",{class:"soapier-block-title"},"NANDA nursing diagnosis",-1)),e("div",wr,l(n(V).nursingDiagnoses),1)])):I("",!0),n(V).nursingDiagnoses?(a(),o("div",Nr,[s[148]||(s[148]=e("div",{class:"soapier-block-title"},"Assessment",-1)),e("div",Ar,l(n(V).assessment||"N/A"),1)])):(a(),o(_,{key:2},[Me(l(n(V).assessment||"N/A"),1)],64))])]),e("div",Er,[s[151]||(s[151]=e("div",{class:"soapier-card-title"},"Plan",-1)),s[152]||(s[152]=e("div",{class:"soapier-card-divider"},null,-1)),e("div",Cr,l(n(V).plan||"N/A"),1)]),e("div",Pr,[s[155]||(s[155]=e("div",{class:"soapier-card-title"},"Intervention / Implementation",-1)),s[156]||(s[156]=e("div",{class:"soapier-card-divider"},null,-1)),e("div",Ir,[e("div",Tr,[s[153]||(s[153]=e("div",{class:"soapier-block-title"},"Non‑Pharmacological",-1)),e("div",Lr,[n(V).nonPharmacological&&n(V).nonPharmacological!=="N/A"?(a(!0),o(_,{key:0},S(n(V).nonPharmacological.split(/\n|\s*\|\s*/).filter(Boolean),(p,g)=>(a(),o("div",{key:"np-all-"+g},l(p),1))),128)):(a(),o(_,{key:1},[Me("N/A")],64))])]),e("div",Rr,[s[154]||(s[154]=e("div",{class:"soapier-block-title"},"Medications",-1)),e("div",Mr,l(n(V).medications||"N/A"),1)])])]),e("div",Or,[s[157]||(s[157]=e("div",{class:"soapier-card-title"},"Evaluation",-1)),s[158]||(s[158]=e("div",{class:"soapier-card-divider"},null,-1)),e("div",Dr,l(n(V).evaluation||"N/A"),1)]),e("div",Hr,[s[159]||(s[159]=e("div",{class:"soapier-card-title"},"Replan",-1)),s[160]||(s[160]=e("div",{class:"soapier-card-divider"},null,-1)),e("div",Fr,l(n(V).replan||"N/A"),1)])]),e("div",$r,l(n(V).createdByLine),1)])):(a(),o("div",dr,"No SOAPIER notes found."))])):E.id==="monitoring_chart"?(a(),o("div",Br,[n(pe)?(a(),o("div",zr,[(a(!0),o(_,null,S(n(pe).charts,p=>(a(),o("div",{key:p.key,class:"monitoring-chart-card"},[e("div",Gr,l(p.title),1),s[161]||(s[161]=e("div",{class:"monitoring-chart-divider"},null,-1)),B(p)?(a(),o("div",jr,[n(R)[E.id]?(a(),_t(n(ei),{key:`${E.id}-${p.key}`,width:"100%",height:"160",type:"line",options:Ne(p),series:p.series},null,8,["options","series"])):I("",!0)])):I("",!0),de(p)?(a(),o("div",Ur,[(a(!0),o(_,null,S(p.series,(g,W)=>(a(),o("span",{key:`${p.key}-${g.name}`,class:"monitoring-chart-legend-item"},[e("span",{class:"monitoring-chart-legend-marker",style:ct({color:p.colors?.[W]||"#0ea5e9"}),"aria-hidden":"true"}," ● ",4),e("span",null,l(g.name),1)]))),128))])):I("",!0),B(p)?I("",!0):(a(),o("div",Wr," No chartable records. "))]))),128))])):(a(),o("div",Vr," No monitoring chart records found. "))])):E.id==="fluid_balance"?(a(),o("div",Yr,[n(Ve)?(a(),o("div",Kr,[(a(!0),o(_,null,S(n(Ve).entries,p=>(a(),o("div",{key:p.id,class:"fluid-balance-card"},[e("div",Xr,[e("div",null,[e("div",Zr,l(p.entryDate||"Date not recorded"),1),e("div",Jr,l(p.entryTime||"Time not recorded"),1)]),e("div",{class:Re(["fluid-balance-badge",{"fluid-balance-badge--alert":Math.abs(p.balance)>1e3}])},l(p.balanceLabel),3)]),e("div",Qr,[e("div",ec,[s[162]||(s[162]=e("div",{class:"fluid-balance-section-title"},"Intake",-1)),e("ul",tc,[(a(!0),o(_,null,S(p.intake,g=>(a(),o("li",{key:`intake-${g.title}`},[e("span",null,l(g.title)+":",1),Me(" "+l(g.value),1)]))),128)),p.intake.length===0?(a(),o("li",sc,"No intake recorded.")):I("",!0)])]),e("div",ic,[s[163]||(s[163]=e("div",{class:"fluid-balance-section-title"},"Output",-1)),e("ul",nc,[(a(!0),o(_,null,S(p.output,g=>(a(),o("li",{key:`output-${g.title}`},[e("span",null,l(g.title)+":",1),Me(" "+l(g.value),1)]))),128)),p.output.length===0?(a(),o("li",ac,"No output recorded.")):I("",!0)])]),e("div",oc,[s[164]||(s[164]=e("div",{class:"fluid-balance-section-title"},"Stool / Lab",-1)),e("ul",lc,[(a(!0),o(_,null,S(p.stool,g=>(a(),o("li",{key:`stool-${g.title}`},[e("span",null,l(g.title)+":",1),Me(" "+l(g.value),1)]))),128)),p.stool.length===0?(a(),o("li",rc,"No stool details recorded.")):I("",!0)])]),e("div",cc,[s[169]||(s[169]=e("div",{class:"fluid-balance-section-title"},"Summary",-1)),e("ul",dc,[e("li",null,[s[165]||(s[165]=e("span",null,"Total Intake:",-1)),Me(" "+l(p.totalIntake)+" mL",1)]),e("li",null,[s[166]||(s[166]=e("span",null,"Total Output:",-1)),Me(" "+l(p.totalOutput)+" mL",1)]),e("li",null,[s[167]||(s[167]=e("span",null,"24-hour Balance:",-1)),Me(" "+l(p.balanceLabel),1)]),p.comments?(a(),o("li",pc,[s[168]||(s[168]=e("span",null,"Notes:",-1)),Me(" "+l(p.comments),1)])):I("",!0)])])])]))),128))])):(a(),o("div",qr," No fluid balance and stool monitoring records found. "))])):E.id==="primary_survey"?(a(),o("div",uc,[n(Ae)?(a(),o("div",gc,[e("div",vc,[(a(!0),o(_,null,S(n(Ae).sections,(p,g)=>(a(),o("div",{key:g,class:"clinical-notes-section-block"},[e("div",yc,l(g),1),e("ul",fc,[(a(!0),o(_,null,S(p,(W,xe)=>(a(),o("li",{key:xe,class:"observation-row"},[e("span",bc,l(W.title),1),e("span",hc,l(W.value),1)]))),128))])]))),128))]),e("div",_c,l(n(Ae).createdByLine),1)])):(a(),o("div",mc," No primary survey records found. "))])):E.id==="sample_history"?(a(),o("div",kc,[n(z)?(a(),o("div",Sc,[e("div",wc,[s[170]||(s[170]=e("div",{class:"sample-card-title"},"Symptoms - Presenting Complaints",-1)),s[171]||(s[171]=e("div",{class:"sample-card-divider"},null,-1)),e("ul",Nc,[(a(!0),o(_,null,S(n(z).cards.symptoms.items,(p,g)=>(a(),o("li",{key:g},[e("span",Ac,l(p.title)+":",1),e("span",Ec,l(p.value),1)]))),128)),n(z).cards.symptoms.items.length===0?(a(),o("li",Cc," No records. ")):I("",!0)]),e("div",Pc,l(n(z).cards.symptoms.createdByLine),1)]),e("div",Ic,[s[172]||(s[172]=e("div",{class:"sample-card-title"},"Events",-1)),s[173]||(s[173]=e("div",{class:"sample-card-divider"},null,-1)),e("ul",Tc,[(a(!0),o(_,null,S(n(z).cards.events.items,(p,g)=>(a(),o("li",{key:g},[e("span",Lc,l(p.title)+":",1),e("span",Rc,l(p.value),1)]))),128)),n(z).cards.events.items.length===0?(a(),o("li",Mc," No records. ")):I("",!0)]),e("div",Oc,l(n(z).cards.events.createdByLine),1)]),e("div",Dc,[s[174]||(s[174]=e("div",{class:"sample-card-title"},"Allergies",-1)),s[175]||(s[175]=e("div",{class:"sample-card-divider"},null,-1)),e("ul",Hc,[(a(!0),o(_,null,S(n(z).cards.allergies.items,(p,g)=>(a(),o("li",{key:g},[e("span",Fc,l(p.title)+":",1),e("span",$c,l(p.value),1)]))),128)),n(z).cards.allergies.items.length===0?(a(),o("li",Bc," No records. ")):I("",!0)]),e("div",Vc,l(n(z).cards.allergies.createdByLine),1)]),e("div",zc,[s[176]||(s[176]=e("div",{class:"sample-card-title"},"Medications",-1)),s[177]||(s[177]=e("div",{class:"sample-card-divider"},null,-1)),e("ul",Gc,[(a(!0),o(_,null,S(n(z).cards.medications.items,(p,g)=>(a(),o("li",{key:g},[e("span",jc,l(p.title)+":",1),e("span",Uc,l(p.value),1)]))),128)),n(z).cards.medications.items.length===0?(a(),o("li",Wc," No records. ")):I("",!0)]),e("div",Yc,l(n(z).cards.medications.createdByLine),1)]),e("div",qc,[s[178]||(s[178]=e("div",{class:"sample-card-title"},"Prior/Existing Conditions",-1)),s[179]||(s[179]=e("div",{class:"sample-card-divider"},null,-1)),e("ul",Kc,[(a(!0),o(_,null,S(n(z).cards.priorConditions.items,(p,g)=>(a(),o("li",{key:g},[e("span",Xc,l(p.title)+":",1),e("span",Zc,l(p.value),1)]))),128)),n(z).cards.priorConditions.items.length===0?(a(),o("li",Jc," No records. ")):I("",!0)]),e("div",Qc,l(n(z).cards.priorConditions.createdByLine),1)]),e("div",ed,[s[180]||(s[180]=e("div",{class:"sample-card-title"},"Last Meal",-1)),s[181]||(s[181]=e("div",{class:"sample-card-divider"},null,-1)),e("ul",td,[(a(!0),o(_,null,S(n(z).cards.lastMeal.items,(p,g)=>(a(),o("li",{key:g},[e("span",sd,l(p.title)+":",1),e("span",id,l(p.value),1)]))),128)),n(z).cards.lastMeal.items.length===0?(a(),o("li",nd," No records. ")):I("",!0)]),e("div",ad,l(n(z).cards.lastMeal.createdByLine),1)])])):(a(),o("div",xc," No SAMPLE history records found. "))])):E.id==="secondary_survey"?(a(),o("div",od,[n(De)?(a(),o("div",rd,[e("div",cd,[(a(!0),o(_,null,S(n(De).sections,(p,g)=>(a(),o("div",{key:g,class:"clinical-notes-section-block"},[e("div",dd,l(g),1),e("ul",pd,[(a(!0),o(_,null,S(p,(W,xe)=>(a(),o("li",{key:xe,class:"observation-row"},[e("span",ud,l(W.title),1),e("span",md,l(W.value),1)]))),128))])]))),128))]),e("div",gd,l(n(De).createdByLine),1)])):(a(),o("div",ld," No secondary survey records found. "))])):E.id==="diagnosis"?(a(),o("div",vd,[n(je)?(a(),o("div",fd,[(a(!0),o(_,null,S(n(je).sections,(p,g)=>(a(),o("div",{key:g,class:"clinical-notes-section-block"},[e("div",bd,l(g),1),e("ul",hd,[(a(!0),o(_,null,S(p,(W,xe)=>(a(),o("li",{key:xe,class:"observation-row"},[e("span",_d,l(W.title),1),e("span",kd,l(W.value),1)]))),128))])]))),128)),e("div",xd,l(n(je).createdByLine),1)])):(a(),o("div",yd," No diagnosis records found. "))])):E.id==="investigations"?(a(),o("div",Sd,[ce(ui,{record:n(ne),"selected-visit-only":""},null,8,["record"]),n(fe)?(a(),o("div",Nd,[n(fe).cards.labOrdersPlan.items.length?(a(),o("div",Ad,[s[182]||(s[182]=e("div",{class:"pm-card-title"},"Lab Orders Plan",-1)),s[183]||(s[183]=e("div",{class:"pm-card-divider"},null,-1)),e("ul",Ed,[(a(!0),o(_,null,S(n(fe).cards.labOrdersPlan.items,(p,g)=>(a(),o("li",{key:g},[e("span",Cd,l(p.title)+":",1),e("span",Pd,l(p.value),1)]))),128))]),e("div",Id,l(n(fe).cards.labOrdersPlan.createdByLine),1)])):I("",!0),n(fe).cards.bedsidePlan.items.length?(a(),o("div",Td,[s[184]||(s[184]=e("div",{class:"pm-card-title"},"Bedside Investigation Plan",-1)),s[185]||(s[185]=e("div",{class:"pm-card-divider"},null,-1)),e("ul",Ld,[(a(!0),o(_,null,S(n(fe).cards.bedsidePlan.items,(p,g)=>(a(),o("li",{key:g},[e("span",Rd,l(p.title)+":",1),e("span",Md,l(p.value),1)]))),128))]),e("div",Od,l(n(fe).cards.bedsidePlan.createdByLine),1)])):I("",!0),!n(fe).cards.labOrdersPlan.items.length&&!n(fe).cards.bedsidePlan.items.length?(a(),o("div",Dd," No findings recorded. ")):I("",!0)])):(a(),o("div",wd," No laboratory or bedside investigation plans recorded. "))])):E.id==="patient_management"?(a(),o("div",Hd,[n(ke)?(a(),o("div",$d,[e("div",Bd,[s[186]||(s[186]=e("div",{class:"pm-card-title"},"Non‑Pharmacological",-1)),s[187]||(s[187]=e("div",{class:"pm-card-divider"},null,-1)),e("ul",Vd,[(a(!0),o(_,null,S(n(ke).cards.nonPharmacological.items,(p,g)=>(a(),o("li",{key:g},[e("span",zd,l(p.title)+":",1),e("span",Gd,l(p.value),1)]))),128)),n(ke).cards.nonPharmacological.items.length===0?(a(),o("li",jd," No records. ")):I("",!0)]),e("div",Ud,l(n(ke).cards.nonPharmacological.createdByLine),1)]),e("div",Wd,[s[188]||(s[188]=e("div",{class:"pm-card-title"},"Patient Care Area",-1)),s[189]||(s[189]=e("div",{class:"pm-card-divider"},null,-1)),e("ul",Yd,[(a(!0),o(_,null,S(n(ke).cards.patientCareArea.items,(p,g)=>(a(),o("li",{key:g},[e("span",qd,l(p.title)+":",1),e("span",Kd,l(p.value),1)]))),128)),n(ke).cards.patientCareArea.items.length===0?(a(),o("li",Xd," No records. ")):I("",!0)]),e("div",Zd,l(n(ke).cards.patientCareArea.createdByLine),1)]),e("div",Jd,[s[190]||(s[190]=e("div",{class:"pm-card-title"},"Medications",-1)),s[191]||(s[191]=e("div",{class:"pm-card-divider"},null,-1)),e("ul",Qd,[(a(!0),o(_,null,S(n(ke).cards.medications.items,(p,g)=>(a(),o("li",{key:g},[e("span",ep,l(p.title)+":",1),e("span",tp,l(p.value),1)]))),128)),n(ke).cards.medications.items.length===0?(a(),o("li",sp," No records. ")):I("",!0)]),e("div",ip,l(n(ke).cards.medications.createdByLine),1)])])):(a(),o("div",Fd," No patient management plan records found. "))])):E.id==="continuation"?(a(),o("div",np,[n(He)?(a(),o("div",op,[(a(!0),o(_,null,S(n(He).sections,(p,g)=>(a(),o("div",{key:g,class:"clinical-notes-section-block"},[e("div",lp,l(g),1),e("ul",rp,[(a(!0),o(_,null,S(p,(W,xe)=>(a(),o("li",{key:xe,class:"observation-row"},[e("span",cp,l(W.title),1),e("span",dp,l(W.value),1)]))),128))])]))),128)),e("div",pp,l(n(He).createdByLine),1)])):(a(),o("div",ap," No continuation notes found. "))])):E.id==="disposition"?(a(),o("div",up,[n(Fe)?(a(),o("div",gp,[e("div",vp,[s[192]||(s[192]=e("div",{class:"pm-card-title"},"Awaiting Specialty",-1)),s[193]||(s[193]=e("div",{class:"pm-card-divider"},null,-1)),e("ul",yp,[(a(!0),o(_,null,S(n(Fe).cards.awaitingSpecialty.items,(p,g)=>(a(),o("li",{key:g},[e("span",fp,l(p.title)+":",1),e("span",bp,l(p.value),1)]))),128)),n(Fe).cards.awaitingSpecialty.items.length===0?(a(),o("li",hp," No records. ")):I("",!0)]),e("div",_p,l(n(Fe).cards.awaitingSpecialty.createdByLine),1)]),(a(!0),o(_,null,S(n(Fe).otherCards,p=>(a(),o("div",{key:p.key,class:"pm-card"},[e("div",kp,l(p.title),1),s[194]||(s[194]=e("div",{class:"pm-card-divider"},null,-1)),e("ul",xp,[(a(!0),o(_,null,S(p.items,(g,W)=>(a(),o("li",{key:W},[e("span",Sp,l(g.title)+":",1),e("span",wp,l(g.value),1)]))),128)),p.items.length===0?(a(),o("li",Np,"No records.")):I("",!0)]),e("div",Ap,l(p.createdByLine),1)]))),128))])):(a(),o("div",mp," No disposition notes found. "))])):I("",!0)])],2)],14,ql))),128))])):(a(),o("div",Ul,[e("div",Wl,[ce(n(rt),{icon:n(Tt),class:"empty-icon"},null,8,["icon"])]),s[131]||(s[131]=e("h3",null,"No Clinical Records Found",-1)),s[132]||(s[132]=e("p",null,"The clinical review workflow has not been started or saved yet.",-1))]))])])):(a(),o("div",Ep,"Clinical notes records will appear here."))]),_:1})]),_:1})]))}}),Zt={Weight:["Weight (kg)","Weight"],"Height (cm)":["Height (cm)","Height"],Temperature:["Temperature (c)","Temperature"],Pulse:["Pulse","Pulse Rate","Pulse rate"],Systolic:["Systolic blood pressure","Systolic"],Diastolic:["Diastolic blood pressure","Diastolic"],"Respiratory rate":["Respiratory rate","Respiratory Rate"]},ss=ge=>{const ne=`${ge??""}`.trim();return Date.parse(ne)||Date.parse(ne.replace(" ","T").replace(/ ?([+-]\d\d)(\d\d)$/,"$1:$2"))||0},Cp=ge=>{const ne=ge?.value_numeric??ge?.value_text;if(ne==null||`${ne}`.trim()==="")return;const Q=Number(ne);return Number.isFinite(Q)?Q:void 0},Jp=(ge,ne=()=>!0)=>{let Q;const ee=L=>{if(L){if(`${L.concept_name??""}`.trim().toLowerCase()==="blood glucose"&&!Number(L.voided)){const B=`${L.value_text??L.value_numeric??""}`.trim().match(/^([\d.]+)\s*(.*)$/);if(B){const de=ss(L.obs_datetime);(!Q||de>Q.at)&&(Q={at:de,value:B[1],unit:B[2]||"mmol/l"})}}(L.children||L.child||L.groupMembers||[]).forEach(ee)}};return(ge?.observations||[]).forEach(L=>(L?.obs||[]).filter(ne).forEach(ee)),Q?{value:Q.value,unit:Q.unit}:void 0},Qp=(ge,ne=()=>!0)=>{const Q=new Map;Object.entries(Zt).forEach(([D,B])=>B.forEach(de=>Q.set(de.toLowerCase(),D)));const ee={},L=D=>{if(!D)return;const B=Q.get(`${D.concept_name??""}`.trim().toLowerCase()),de=B&&!Number(D.voided)?Cp(D):void 0;if(B&&de!==void 0){const Ne=ss(D.obs_datetime);(!ee[B]||Ne>ee[B].at)&&(ee[B]={at:Ne,value:de})}(D.children||D.child||D.groupMembers||[]).forEach(L)};return(ge?.observations||[]).forEach(D=>(D?.obs||[]).filter(ne).forEach(L)),Object.keys(Zt).reduce((D,B)=>(D[B]=ee[B]?.value,D),{})},Pp={key:0,class:"menu-note"},Ip={class:"item-title"},Tp=Qt({__name:"StartVisitMenu",props:{items:{},note:{}},emits:["select"],setup(ge,{expose:ne,emit:Q}){const ee=Q,L=T(!1),D=T(null),B=T(null),de=T({top:"0px",left:"0px"}),Ne=T({overflowY:"auto"});let he=null,Pe=null;const ve=()=>{L.value=!1,he=null,Pe!==null&&cancelAnimationFrame(Pe),Pe=null},Oe=()=>{if(!L.value||!he||!D.value)return;const R=he.getBoundingClientRect();if(!R.width||!R.height){ve();return}const ye=D.value.offsetWidth,ae=B.value?.scrollHeight||D.value.offsetHeight,_e=8,Te=Math.max(8,Math.min(R.right-ye,window.innerWidth-ye-8)),oe=Math.max(0,window.innerHeight-R.bottom-_e-12),V=Math.max(0,R.top-_e-12),pe=ae>oe&&V>oe,Ve=Math.min(ae,pe?V:oe),Ae=pe?R.top-_e-Ve:R.bottom+_e,z=Math.max(8,Math.min(ye-20,Te+ye-(R.left+R.width/2)-6));Ne.value={maxHeight:`${pe?V:oe}px`,overflowY:"auto",boxSizing:"border-box"},de.value={top:`${Ae}px`,left:`${Te}px`,"--arrow-right":`${z}px`,"--arrow-top":pe?"auto":"-6px","--arrow-bottom":pe?"-6px":"auto","--arrow-transform":pe?"rotate(225deg)":"rotate(45deg)","--arrow-shadow":pe?"2px 2px 3px rgba(0, 0, 0, 0.05)":"-2px -2px 3px rgba(0, 0, 0, 0.05)"},Pe=requestAnimationFrame(Oe)},Be=async R=>{if(R.stopPropagation(),L.value){ve();return}he=R.currentTarget,L.value=!0,await Jt(),Oe()},Ge=R=>{R.disabled||(ve(),ee("select",R))},Ie=R=>{R.key==="Escape"&&L.value&&ve()};return es(()=>window.addEventListener("keydown",Ie)),qs(()=>{ve(),window.removeEventListener("keydown",Ie)}),ne({open:Be,close:ve}),(R,ye)=>(a(),_t(Ks,{to:"body"},[L.value?(a(),o("div",{key:0,class:"custom-menu-backdrop",onClick:ve})):I("",!0),L.value?(a(),o("div",{key:1,ref_key:"menuElement",ref:D,class:"custom-premium-menu profile-program-menu",style:ct(de.value)},[ye[0]||(ye[0]=e("div",{class:"menu-arrow"},null,-1)),e("div",{ref_key:"menuContentElement",ref:B,class:"modern-popover-container",style:ct(Ne.value)},[ge.note?(a(),o("div",Pp,l(ge.note),1)):I("",!0),ce(n(Qs),{lines:"none"},{default:Ze(()=>[(a(!0),o(_,null,S(ge.items,(ae,_e)=>(a(),o(_,{key:_e},[ae.isHeader?(a(),_t(n(Xs),{key:0,class:"program-section-label"},{default:Ze(()=>[ce(n(Zs),null,{default:Ze(()=>[Me(l(ae.label),1)]),_:2},1024)]),_:2},1024)):(a(),_t(n(Js),{key:1,button:!0,detail:!1,class:Re(["modern-popover-item",{"child-item":ae.isChild}]),disabled:ae.disabled,onClick:Te=>Ge(ae)},{default:Ze(()=>[ce(n(rt),{slot:"start",icon:n(di),class:"add-icon"},null,8,["icon"]),e("span",Ip,l(ae.label),1)]),_:2},1032,["class","disabled","onClick"]))],64))),128))]),_:1})],4)],4)):I("",!0)]))}}),eu=yi(Tp,[["__scopeId","data-v-d854a4c6"]]);export{eu as S,Zp as _,Qp as a,Jp as g};
