import{C as Q,x as I,V as as,H as ls,Q as Xs,D as Zs,S as rs,E as Js,o,c as a,k as ce,l as et,I as n,aq as Qs,b as e,F as k,d as x,t as l,i as C,q as Oe,a2 as ei,J as dt,L as pt,p as ti,e as De,f as ut,ap as si,au as ii,M as ni,bJ as oi,aQ as ai,aT as li,aW as ri}from"../index-C4PPC7hT.js";import{m as ci}from"./vue3-apexcharts-DOrkb09W.js";import{a as di,U as Dt,as as pi,f as Ht,bA as ui,aA as mi,a8 as gi,aT as vi,bz as yi,bB as fi,ai as bi,av as hi,K as _i}from"./index-CNQLd2f0.js";import ki from"./DemographicBar-C7HHW9Hd.js";import{D as ot}from"./Alerts-B8ar0Hlz.js";import{R as Si}from"./RadiologyHistory-DoJi5sNf.js";import{useDemographicsStore as cs}from"./DemographicStore-CGTTEFq3.js";import{o as kt,O as St,r as xi,A as wi}from"./GlobalPropertyStore-B9DJQO08.js";import{E as y}from"./encounter_type-DobDkMp0.js";import{ConceptService as Mt}from"./concept_service-BDrFfhI0.js";import{UserService as Ni}from"./user_service-S1LiMXYr.js";import{H as M,S as ct}from"./service-BIVyanVK.js";import{u as ns}from"./SelectedVisitStore-D9QADF-v.js";/* empty css                                                                      *//* empty css                                                                            */import{toastWarning as Qe}from"./toasts-DM_bJN6o.js";import"./lodash-DyrGR4_s.js";import{F as re}from"./fluidBalanceChart-CceTgQEr.js";import{l as Ai,a as Ei,c as Ci,d as Pi}from"./soapier_notes-BURU8bej.js";import{_ as Ii}from"./_plugin-vue_export-helper-DlAUqK2U.js";const Ti=()=>{const ae=cs(),le=ns(),oe=Q(()=>xi(ae.patient).some(i=>wi(i,le))),X=I("all"),R=I([]),H=I([]),V=I([]),de=I(!1),we=I(!1),Ie=I(!1),Te=I(!1),ee=I(null),Me=new Map,Ve=new Map,je=I(!1),Le=I(null),U=I(!1),ye=I(null),fe=I(!1),te=I(null),He=I(!1),he=I(null),$e=I(!1),pe=I(null),Ne=I(!1),F=I(null),ze=I(!1),Ge=I(null),Ye=I(!1),G=I(null),We=I(!1),Fe=I(null),Se=I(!1),ue=I(null),qe=I(!1),Ce=I(null),Be=I({}),xt=i=>{Be.value[i]=!Be.value[i]},wt=Q(()=>Te.value||je.value||U.value||fe.value||He.value||$e.value||Ne.value||ze.value||Ye.value||We.value||Se.value||qe.value),Y=async()=>{await Jt("all")},Ke=Q(()=>{const i=[];return ee.value&&i.push({id:"triage",title:"Triage Information",icon:di,color:"#ef4444"}),Le.value&&i.push({id:"soapier",title:"SOAPIER Notes",icon:Dt,color:"#f43f5e"}),ye.value&&i.push({id:"monitoring_chart",title:"Monitoring Charts",icon:Dt,color:"#006401"}),te.value&&i.push({id:"fluid_balance",title:"Fluid Balance & Stool Monitoring",icon:Dt,color:"#14b8a6"}),he.value&&i.push({id:"primary_survey",title:"Primary Survey",icon:pi,color:"#8b5cf6"}),pe.value&&i.push({id:"sample_history",title:"SAMPLE History",icon:Ht,color:"#006401"}),F.value&&i.push({id:"secondary_survey",title:"Secondary Survey",icon:ui,color:"#22c55e"}),Ge.value&&i.push({id:"diagnosis",title:"Diagnosis",icon:mi,color:"#f59e0b"}),(G.value||oe.value)&&i.push({id:"investigations",title:"Laboratory / Radiology Findings",icon:gi,color:"#006401"}),Fe.value&&i.push({id:"patient_management",title:"Patient Management Plan",icon:vi,color:"#14b8a6"}),ue.value&&i.push({id:"continuation",title:"Continuation Notes",icon:Ht,color:"#64748b"}),Ce.value&&i.push({id:"disposition",title:"Disposition Notes",icon:yi,color:"#14b8a6"}),i}),mt=i=>{const t=(i||"").toLowerCase();return t.includes("presenting")?"Presenting Complaints":t.includes("surgical procedure")||t==="procedures"?"Past Surgical History":t.includes("family history")?"Family History":t.includes("allergy")||t.includes("allergen")?"Allergies":t.includes("smokes")||t.includes("smoking")||t.includes("alcohol intake")||t.includes("recreational drug")||t.includes("expected duration")?"Social History":t.includes("pregnancy")||t.includes("lnmp")||t.includes("gestational")||t.includes("parity")?"Gynecological History":t.includes("review of systems")||t.includes("severe respiratory")?"Review of Systems":t.includes("differential diagnosis")?"Working Differential Diagnosis":t.includes("notes")?"Investigations":t.includes("clerk")||t.includes("designation")||t.includes("signature")||t.includes("additional notes")?"Initial Management":t.includes("general condition")||t.includes("blood pressure")||t.includes("pulse")||t.includes("respiratory")||t.includes("temperature")||t.includes("eyes")||t.includes("mouth")||t.includes("neck")||t.includes("chest")||t.includes("endocrine examination")||t.includes("abdominal")||t.includes("motor response")||t.includes("verbal response")||t.includes("eye opening response")||t.includes("cranial")||t.includes("gross motor")||t.includes("sensation")||t.includes("pulsations")||t.includes("rectal")||t.includes("extremities")||t.includes("vaginal")?"Physical Examination":t.includes("condition")||t.includes("medication")||t.includes("treatment")||t.includes("reason for request")?"Past Medical History":"Other"},gt=i=>{const t=(i||"").toLowerCase();return t.includes("presenting complaints")||t.includes("presenting history")?"Presenting Complaints":t.includes("other medication")?"Past Medical History":t.includes("medication")||t.includes("drug")||t.includes("prescription")||t.includes("none")?"Drug History":t.includes("hiv")||t.includes("arv")||t.includes("health center")||t.includes("historical drug start date")?"Past Medical History":t.includes("surgical history")?"Past Surgical History":t.includes("allergy")||t.includes("allergen")||t.includes("allergic")||t.includes("hypersensitivity")?"Allergy":t.includes("intoxication")?"Intoxication":t.includes("social history")?"Social History":t.includes("family history")?"Family History":t.includes("review of systems")||t.includes("severe respiratory")||t.includes("skin infection")?"Review of Systems":t.includes("general")||t.includes("blood pressure")||t.includes("pulse")||t.includes("respiratory")||t.includes("temperature")||t.includes("oxygen")||t.includes("pupil")||t.includes("conjunctiva")||t.includes("oral")||t.includes("jvp")||t.includes("lymphadenopathy")||t.includes("trachea")||t.includes("expansion")||t.includes("apex")||t.includes("thrill heaves")||t.includes("auscultation")||t.includes("lung condition")||t.includes("lung position")||t.includes("palpation")||t==="condition"||t==="other"||t.includes("oedema")||t.includes("rash")||t.includes("herpes")||t.includes("neck stiffness")||t.includes("motor response")||t.includes("verbal response")||t.includes("eye opening response")||t.includes("visual field")||t.includes("eye movements")||t.includes("hearing")||t.includes("tongue")||t.includes("cough")||t.includes("power")||t.includes("tone")||t.includes("reflexes")||t.includes("plantars")||t.includes("sensation")||t.includes("coordination")||t.includes("gait")?"Physical Examination":t.includes("summary")?"Summary":t.includes("differential diagnosis")?"Differential Diagnosis":t.includes("assessment")||t.includes("additional notes")?"Investigations":t==="plan"?"Management Plan":"Other"},Nt=i=>{const t=(i||"").toLowerCase();return t.includes("chief complaint")||t.includes("history of present illness")?"Complaints":t.includes("lnmp")||t.includes("edd")||t.includes("gestational")||t.includes("gravidity")||t.includes("parity")||t.includes("living children")||t.includes("menarche")||t.includes("menstrual")||t.includes("duration")||t.includes("abortion")||t.includes("ectopic")||t.includes("vaginal discharge")||t.includes("consistency")||t.includes("color")||t.includes("colour")||t.includes("odour")||t.includes("amount")||t.includes("contraceptive")||t.includes("side effects")||t.includes("cancer screening")||t.includes("history of stis")?"Obstetric And Gynaecology History":t.includes("hypertension")||t.includes("diabetes")||t.includes("tuberculosis")||t.includes("epilepsy")||t.includes("asthma")||t.includes("mental illness")||t.includes("blood transfusion")||t.includes("drug allergies")?"Medical History":t.includes("alcohol")||t.includes("smok")||t.includes("recreational drug")?"Habits":t.includes("oxygen")||t.includes("pulse")||t.includes("blood pressure")||t.includes("respiratory")||t.includes("temperature")||t.includes("blood glucose")||t.includes("weight")||t.includes("height")?"Vital Signs":t.includes("general condition")||t.includes("pallor")||t.includes("chest")||t.includes("abdomen")||t.includes("vaginal")||t.includes("extremities")?"General Examination":t.includes("impression")?"Impression":t==="plan"||t.includes("immediate intervention")?"Plan":"Other"},z=i=>i?.concept_name||i?.concept_id||"",Ae=i=>i!=null&&`${i}`.trim()!=="",se=i=>{if(!i)return"";const t=i?.value_coded_name??i?.value_coded_display??i?.valueCodedName??i?.valueCodedDisplay??i?.value_coded?.name??i?.value_coded?.label??i?.value_coded?.value;if(Ae(t))return t;const r=i?.value_text??i?.valueText;if(Ae(r))return r;const d=i?.value_numeric??i?.valueNumeric??i?.value_number??i?.valueNumber;if(Ae(d)){const A=i?.value_modifier??i?.valueModifier,N=Ae(A)?` ${A}`:"";return`${d}${N}`}const m=i?.value_datetime??i?.valueDatetime??i?.valueDateTime;if(Ae(m))return M.toStandardHisDisplayFormat(m);const u=i?.value_date??i?.valueDate;if(Ae(u))return M.toStandardHisDisplayFormat(u);const v=i?.value_boolean??i?.valueBoolean;if(Ae(v))return String(v);if(Ae(i?.value))return i.value;const h=i?.value_coded??i?.valueCoded;return Ae(h)?h:""},Xe=async i=>{const t=i.filter(m=>{const u=z(m).toLowerCase();return u.includes("differential diagnosis")||u.includes("attempted/ differential diagnosis")}),r=Array.from(new Set(t.map(m=>Number(m?.value_coded)).filter(m=>Number.isFinite(m)&&m>0)));if(r.length===0)return i;const d=new Map;return await Promise.all(r.map(async m=>{const u=await Mt.getConceptName(m);u&&d.set(m,u)})),i.map(m=>{const u=Number(m?.value_coded);return d.has(u)&&!m?.value_text&&!m?.value_coded_name?{...m,value_text:d.get(u)}:m})},at=i=>{const t=i.filter(u=>z(u).toLowerCase()==="presenting complaints"),r=i.filter(u=>z(u).toLowerCase()==="presenting history"),m=[...i.filter(u=>{const v=z(u).toLowerCase();return v!=="presenting complaints"&&v!=="presenting history"})];if(t.length>0){const u=t.map(v=>String(se(v)).trim()).filter(Boolean);u.length>0&&m.push({...t[0],concept_name:"Presenting Complaints",value_text:u.join(", ")})}if(r.length>0){const u=r.reduce((v,h)=>{const A=new Date(v?.obs_datetime||0).getTime();return new Date(h?.obs_datetime||0).getTime()>A?h:v});m.push(u)}return m},D=(i,t)=>{const r=(i||[]).find(v=>{const h=Z(z(v));return t.some(A=>A(h))});if(!r)return"";const d=String(se(r)??"").trim(),m=Z(z(r)),u=kt(r);return d&&u&&/(?:oxygen saturation|spo2|sao2)/.test(m)?`${d}${/%\s*$/.test(d)?"":"%"} (${u==="Yes"?"on oxygen":"room air"})`:d},w=Q(()=>{const i=Re.value?.["Physical Examination"]||[];return{generalCondition:D(i,[t=>t.includes("general condition")]),temperature:D(i,[t=>t==="temperature"||t.includes("temperature")]),pulseRate:D(i,[t=>t.includes("pulse rate")||t==="pulse rate"||t==="pulse"]),bloodPressure:D(i,[t=>t.includes("blood pressure")]),respiratoryRate:D(i,[t=>t.includes("respiratory rate")||t.includes("respiratory")]),eyes:D(i,[t=>t==="eyes"||t.includes("eyes")]),mouth:D(i,[t=>t==="mouth"||t.includes("mouth")]),neck:D(i,[t=>t==="neck"||t.includes("neck")]),chestExamination:D(i,[t=>t.includes("chest examination")]),endocrineExamination:D(i,[t=>t.includes("endocrine examination")]),abdominalExamination:D(i,[t=>t.includes("abdominal examination")]),motorResponse:D(i,[t=>t.includes("motor response")]),verbalResponse:D(i,[t=>t.includes("verbal response")]),eyeOpeningResponse:D(i,[t=>t.includes("eye opening response")||t.includes("eye response")]),cranialNerves:D(i,[t=>t.includes("cranial")]),grossMotor:D(i,[t=>t.includes("gross motor")]),sensation:D(i,[t=>t==="sensation"||t.includes("sensation")]),pulsations:D(i,[t=>t.includes("pulsations")]),rectalExamination:D(i,[t=>t.includes("rectal examination")]),extremities:D(i,[t=>t==="extremities"||t.includes("extremities")])}}),tt=Q(()=>{const i=Re.value?.["Initial Management"]||[];return{clerkName:D(i,[t=>t.includes("clerk name")]),designation:D(i,[t=>t.includes("designation")]),signature:D(i,[t=>t.includes("signature")])}}),At=Q(()=>{const i=Re.value?.["Presenting Complaints"]||[];return{complaints:D(i,[t=>t==="presenting complaints"||t.includes("presenting complaints")]),history:D(i,[t=>t==="presenting history"||t.includes("presenting history")])}}),vt=Q(()=>{const i=Re.value?.["Past Medical History"]||[];return me(i)}),st=i=>{const t=[],r=[];return i.forEach((d,m)=>{(m%2===0?t:r).push(d)}),{left:t,right:r}},yt=Q(()=>{const i=Re.value?.["Review of Systems"]||[];return me(i)}),Ze=Q(()=>st(yt.value)),Et=Q(()=>{const i=Re.value?.["Past Surgical History"]||[];return me(i)}),ie=Q(()=>{const i=Re.value?.["Family History"]||[];return me(i)}),s=Q(()=>{const i=Re.value?.["Social History"]||[];return me(i)}),E=Q(()=>{const i=Re.value?.["Gynecological History"]||[];return me(i)}),$=Q(()=>{const i=ft.value?.["Presenting Complaints"]||[];return{complaints:D(i,[t=>t==="presenting complaints"||t.includes("presenting complaints")]),history:D(i,[t=>t==="presenting history"||t.includes("presenting history")])}}),p=Q(()=>{const i=ft.value?.["Physical Examination"]||[],t=c=>D(i,c),r=t([c=>c==="auscultation"||c.includes("auscultation")&&!c.includes("lung")]),d=t([c=>c==="region"||c.includes("region")]),m=t([c=>c==="inspection"||c.includes("inspection")]),u=t([c=>c.includes("light palpation")]),v=t([c=>c.includes("deep palpation")]),h=t([c=>c==="auscultation_lung"||c.includes("auscultation")&&c!=="auscultation"]),A=t([c=>c.includes("shifting dullness")]),N=t([c=>c.includes("fluid thrill")]);return{general:t([c=>c==="general"||c.includes("general")]),temperature:t([c=>c.includes("temperature")]),pulseRate:t([c=>c==="pulse rate"||c.includes("pulse rate")]),systolic:t([c=>c.includes("systolic")]),diastolic:t([c=>c.includes("diastolic")]),respiratoryRate:t([c=>c.includes("respiratory rate")||c==="respiratory rate"]),oxygenSaturation:t([c=>c.includes("oxygen saturation")]),pupilsSymmetrical:t([c=>c.includes("pupils symmetrical")]),conjunctiva:t([c=>c.includes("conjunctiva")]),oralKs:t([c=>c.includes("oral ks")]),oralThrush:t([c=>c.includes("oral thrush")||c.includes("candidosis")]),lymphadenopathy:t([c=>c.includes("lymphadenopathy")]),headNeckOther:t([c=>c==="other"]),symmetricalExpansion:t([c=>c.includes("symmetrical expansion")]),symmetricalExpansionDescription:t([c=>c==="description"||c.includes("description")&&!c.includes("additional")]),apexBeat:t([c=>c.includes("apex beat")]),thrillHeaves:t([c=>c.includes("thrill")||c.includes("thrill heaves")]),auscultationHeart:r,lungCondition:t([c=>c.includes("lung condition")||c==="condition"]),lungPosition:t([c=>c.includes("lung position")]),abdomenRegion:d,abdomenInspection:m,abdomenLightPalpation:u,abdomenDeepPalpation:v,abdomenAuscultation:h,abdomenShiftingDullness:A,abdomenFluidThrill:N,oedema:t([c=>c.includes("oedema")]),skinRash:t([c=>c.includes("skin rash")||c==="rash"]),herpesScar:t([c=>c.includes("herpes zoster")]),neckStiffness:t([c=>c.includes("neck stiffness")]),eyeOpeningResponse:t([c=>c.includes("eye opening response")]),verbalResponse:t([c=>c.includes("verbal response")]),motorResponse:t([c=>c.includes("motor response")]),cnPupil:t([c=>c==="pupil"||c.includes("pupil:")||c.includes("pupil")]),cnVisualField:t([c=>c.includes("visual field")]),cnEyeMovements:t([c=>c.includes("eye movements")&&c.includes("nystagmus")]),cnFacial:t([c=>c.includes("facial")||c.includes("eye movements/sensation")]),cnHearing:t([c=>c.includes("hearing")]),cnTongue:t([c=>c.includes("tongue movement")||c.includes("tongue")]),cnCoughGag:t([c=>c.includes("cough")||c.includes("gag")]),pnPower:t([c=>c==="power"||c.includes("power")]),pnTone:t([c=>c==="tone"||c.includes("tone")]),pnReflexes:t([c=>c.includes("reflexes")]),pnPlantars:t([c=>c.includes("plantars")]),pnSensation:t([c=>c==="sensation"||c.includes("sensation")&&!c.includes("facial")]),pnCoordination:t([c=>c.includes("coordination")])}}),g=i=>{const t=i?.children??i?.child??i?.groupMembers??[];return Array.isArray(t)?t:[]},j=i=>i.flatMap(t=>g(t).map(r=>({zone:String(se(r)??"").trim(),findings:g(r).map(d=>({title:z(d),value:String(se(d)??"").trim()})).filter(d=>d.title&&d.value)}))).filter(t=>t.zone&&t.findings.length>0),xe=Q(()=>{const i=V.value||[],t=r=>i.filter(d=>g(d).length>0&&r(Z(z(d))));return{respiratory:j(t(r=>r.includes("lung position"))),abdomen:j(t(r=>r==="palpation"))}}),$t=Q(()=>{const i=ft.value?.["Review of Systems"]||[];return me(i)}),ps=Q(()=>st($t.value)),Ct=i=>{const t=new Map;return i.forEach(r=>{const d=String(z(r));if(!d)return;const m=new Date(r?.obs_datetime||0).getTime(),u=t.get(d),v=u?new Date(u?.obs_datetime||0).getTime():-1;(!u||m>=v)&&t.set(d,r)}),Array.from(t.values())},us=i=>[...i||[]].sort((t,r)=>new Date(r?.obs_datetime||0).getTime()-new Date(t?.obs_datetime||0).getTime()),ms=i=>{const t=new Set;return(i||[]).filter(r=>{if(g(r).length>0)return!0;const d=`${z(r)}::${Z(se(r))}`;return t.has(d)?!1:(t.add(d),!0)})},Pt=(i,t=[])=>{const r={};for(const d of t)i[d]&&(r[d]=i[d]);return Object.entries(i).forEach(([d,m])=>{r[d]||(r[d]=m)}),r},Re=Q(()=>{const i={},t=at(R.value);for(const r of t){const d=mt(r?.concept_name||r?.concept_id||"");i[d]||(i[d]=[]),i[d].push(r)}return Pt(i,["Presenting Complaints","Past Medical History","Past Surgical History","Family History","Social History","Allergies","Gynecological History","Review of Systems","Physical Examination","Working Differential Diagnosis","Investigations","Initial Management","Other"])}),ft=Q(()=>{const i={},t=at(V.value);for(const r of t){const d=gt(r?.concept_name||r?.concept_id||"");i[d]||(i[d]=[]),i[d].push(r)}return Pt(i,["Presenting Complaints","Drug History","Past Medical History","Past Surgical History","Social History","Family History","Allergy","Intoxication","Review of Systems","Physical Examination","Summary","Differential Diagnosis","Investigations","Management Plan"])}),gs=Q(()=>{const i={};for(const t of H.value){const r=Nt(t?.concept_name||t?.concept_id||"");i[r]||(i[r]=[]),i[r].push(t)}return Pt(i,["Complaints","Obstetric And Gynaecology History","Medical History","Habits","Vital Signs","General Examination","Impression","Plan"])}),vs=async()=>{de.value=!0;try{const t=(await J(y.SURGICAL_NOTES_TEMPLATE)).flatMap(u=>u.obs||[]),r=t.map(u=>M.toStandardHisFormat(u?.obs_datetime)).filter(Boolean).sort().pop(),d=r?t.filter(u=>M.toStandardHisFormat(u?.obs_datetime)===r):[],m=await Xe(d);R.value=Ct(m)}catch(i){console.error("Failed to load surgical notes records:",i),R.value=[]}finally{de.value=!1}},ys=async()=>{Ie.value=!0;try{const t=(await J(y.MEDICAL_IN_PATIENT)).flatMap(d=>d.obs||[]),r=await Xe(us(t));V.value=ms(r)}catch(i){console.error("Failed to load medical inpatient records:",i),V.value=[]}finally{Ie.value=!1}},fs=async()=>{we.value=!0;try{const t=(await J(y.GYNEACOLOGY_WARD)).flatMap(u=>u.obs||[]),r=t.map(u=>M.toStandardHisFormat(u?.obs_datetime)).filter(Boolean).sort().pop(),d=r?t.filter(u=>M.toStandardHisFormat(u?.obs_datetime)===r):[],m=await Xe(d);H.value=Ct(m)}catch(i){console.error("Failed to load gyneacology ward records:",i),H.value=[]}finally{we.value=!1}},Ft={all:"Clinical Notes",surgical:"Surgical Notes",gyneacology:"Gyneacology Ward",medical:"Medical Inpatient"},It=async()=>{await as(),await new Promise(i=>{if(typeof window>"u"||!window.requestAnimationFrame){i();return}window.requestAnimationFrame(()=>window.requestAnimationFrame(()=>i()))})},Bt=i=>i.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;"),Vt=()=>{const i=window.open("","_blank","width=900,height=1000");return i?(i.document.open(),i.document.write("<!doctype html><html><head><title>Preparing clinical notes...</title></head><body>Preparing clinical notes...</body></html>"),i.document.close(),i):(Qe("Please allow pop-ups to download clinical notes."),null)},zt=i=>{i.querySelectorAll("button, .clinical-notes-actions, .navigation-arrows, .scroll-indicator, .menu-trigger, .expand-icon, .refresh-btn, .actions, .demographics-actions, .three-dot-menu, .patient-card-menu, ion-icon, ion-button").forEach(t=>t.remove()),i.querySelectorAll(".apexcharts-toolbar, .apexcharts-menu, .apexcharts-zoom-icon, .apexcharts-zoomin-icon, .apexcharts-zoomout-icon, .apexcharts-pan-icon, .apexcharts-reset-icon, .apexcharts-menu-icon").forEach(t=>t.remove()),i.querySelectorAll(".apexcharts-legend").forEach(t=>t.remove())},bs=()=>{const i=document.querySelector(".clinical-notes-section"),t=i?.querySelector(".clinical-notes-demographics")?.cloneNode(!0),r=i?.querySelector(".clinical-notes-list")?.cloneNode(!0);if(t&&zt(t),r&&zt(r),!r)return"";const d=Ft[X.value],m=!!r.querySelector(".clinical-notes-list-header");return`
            <main class="clinical-notes-print-document">
                ${t?`<section class="clinical-notes-print-demographics">${t.innerHTML}</section>`:""}
                ${m?"":`<h1 class="notes-print-title">${Bt(d)}</h1>`}
                ${r.outerHTML}
            </main>
        `},hs=(i,t)=>`
<!doctype html>
<html>
<head>
<meta charset="utf-8" />
<title>${Bt(t)}</title>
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
`,Gt=async i=>{await It();const t=bs();if(!t.trim()){i.close(),Qe("No clinical notes content available to download.");return}const r=Ft[X.value];i.document.open(),i.document.write(hs(t,r)),i.document.close()},Tt=async()=>{const i=Vt();i&&await Gt(i)},_s=async()=>{if(!Ke.value.length){Qe("No clinical notes records available to download.");return}const i=Vt();if(!i)return;const t={...Be.value};Be.value=Ke.value.reduce((r,d)=>(r[d.id]=!0,r),{...Be.value});try{await It(),typeof window<"u"&&window.dispatchEvent(new Event("resize")),await It(),await Gt(i)}finally{Be.value=t}},ks=async()=>{if(X.value==="all"){await _s();return}if(X.value==="surgical"){if(!R.value.length){Qe("No surgical notes records available to download.");return}await Tt();return}if(X.value==="medical"){if(!V.value.length){Qe("No medical inpatient records available to download.");return}await Tt();return}if(X.value==="gyneacology"){if(!H.value.length){Qe("No gyneacology ward records available to download.");return}await Tt();return}Qe("Please select Surgical Notes, Gyneacology, Medical Inpatient, or All to download.")},Z=i=>String(i??"").trim().toLowerCase(),J=async i=>{const t=await St.getObsByEncounterId(i),r=ns();return r.hasSelection?t.map(d=>({...d,obs:(d?.obs||[]).filter(m=>r.matchesObs(m))})).filter(d=>(d?.obs||[]).length>0):t},W=i=>{if(!Array.isArray(i)||i.length===0)return null;const t=r=>{const d=r?.encounter_datetime;if(d){const u=new Date(d).getTime();if(Number.isFinite(u))return u}const m=(r?.obs||[]).map(u=>new Date(u?.obs_datetime||0).getTime()).filter(u=>Number.isFinite(u)&&u>0);return m.length?Math.max(...m):-1};return i.reduce((r,d)=>t(d)>t(r)?d:r,i[0])},Pe=i=>{const t=new Date(i);if(!Number.isFinite(t.getTime()))return"";const r=t.toLocaleDateString("en-US",{month:"long",day:"numeric",year:"numeric"}),d=t.toLocaleTimeString("en-US",{hour:"numeric",minute:"2-digit",second:"2-digit",hour12:!0});return`${r} at ${d}`},Ee=async i=>{const t=Number(i);if(!Number.isFinite(t)||t<=0)return"Unknown";if(Me.has(t))return Me.get(t);try{const r=await Ni.getUserByID(t),d=r?.name||r?.username||`User #${t}`;return Me.set(t,d),d}catch{const d=`User #${t}`;return Me.set(t,d),d}},B=(i,t)=>{const r=(i||[]).find(d=>t(Z(z(d))));return r?String(se(r)??"").trim():""},Ss=i=>i?.value_coded??i?.valueCoded??i?.answer_concept_id??i?.value?.concept_id??i?.value?.conceptId??i?.value?.concept?.concept_id??i?.value?.concept?.id,lt=i=>i?St.flattenObservationTree(Array.isArray(i?.obs)?i.obs:[]):[],Ut=i=>{const t=i?.encounter_datetime||i?.obs?.[0]?.obs_datetime;if(!t)return"";try{return M.toStandardHisFormat(t)}catch{return""}},Lt=(i,t)=>{const r=Array.isArray(i)?i.filter(Boolean):[],d=t?r.filter(m=>Ut(m)===t):[];return W(d.length?d:r)},Rt=i=>{const t=i?.obs||i?.children||i?.child||i?.groupMembers||[];return Array.isArray(t)?t:[]},jt=i=>i.includes("workstation")||i==="location"||i.includes("patient care area")||i.includes("triage result")||i.includes("triage category"),xs=i=>/\b(hour|hours|day|days|week|weeks|month|months|year|years|minute|minutes)\b/i.test(i),bt=i=>/^\d+(\.\d+)?$/.test(i.trim()),Yt=async i=>{const t=String(i??"").trim(),r=Number(t);if(!t||!Number.isFinite(r)||r<=0)return"";if(Ve.has(r))return Ve.get(r)||"";try{const d=String(await Mt.getConceptName(r)||"").trim();return Ve.set(r,d),d}catch{return Ve.set(r,""),""}},Wt=async i=>{const t=String(i??"").trim();return!t||!bt(t)?t:await Yt(t)||t},ws=(i,t)=>{const r=String(i??"").trim(),d=String(t??"").trim();return r?d&&r.toLowerCase().includes(d.toLowerCase())?r:d?`${r} ${d}`:r:""},qt=i=>!i||bt(i)||jt(i)||i==="presenting complaints"||i==="presenting complaint"||i.includes("duration")||i.includes("workstation"),Ns=async i=>{const t=Array.isArray(i?.obs)?i.obs:[],r=[],d=async u=>{const v=String(await Wt(z(u))).trim(),h=Z(v),N=String(se(u)??"").trim().split(" - ")[0].trim(),c=Ss(u),f=N&&bt(N)&&await Yt(c??N)||N;return!f||xs(f)||bt(f)?qt(h)?"":v:f},m=u=>{const v=String(u??"").trim();v&&!r.includes(v)&&r.push(v)};for(const u of t){const v=Z(await Wt(z(u)));if(!v||jt(v))continue;const h=r.length;(await Promise.all(Rt(u).map(d))).filter(Boolean).forEach(m),r.length===h&&m(await d(u))}return r.length||(await Promise.all(lt(i).map(d))).filter(Boolean).forEach(m),r.length?r.map((u,v)=>`(${v+1}). ${u}`).join(", "):"N/A"},As=(i,t)=>{const r=B(i,S=>S.includes("temperature")),d=B(i,S=>S==="pulse"||S.includes("pulse rate")),m=B(i,S=>S.includes("heart rate")),u=B(i,S=>S.includes("systolic")),v=B(i,S=>S.includes("diastolic")),h=B(i,S=>S.includes("respiratory")),A=(i||[]).find(S=>/(?:oxygen saturation|spo2|sao2)/.test(Z(z(S)))),N=A?String(se(A)??"").trim():"",c=kt(A),f=B(i,S=>S.includes("glucose")&&!S.includes("unit")),O=B(i,S=>S.includes("glucose")&&S.includes("unit"))||(f?"mmol/l":""),L=B(i,S=>S==="avpu"||S.includes("avpu"))||B(t,S=>S==="avpu"||S.includes("avpu")||S.includes("level of consciousness")),T=[];return r&&T.push(`Temperature: ${r} °C`),d&&T.push(`Pulse: ${d} bpm`),m&&T.push(`Heart: ${m} bpm`),(u||v)&&T.push(`BP: ${u||"-"}${v?`/${v}`:""} mmHg`),h&&T.push(`Respiratory: ${h} breaths/min`),N&&T.push(`Oxygen: ${N}${/%\s*$/.test(N)?"":"%"}${c?` (${c==="Yes"?"on oxygen":"room air"})`:""}`),f&&T.push(`Glucose: ${ws(f,O)}`),L&&T.push(`AVPU: ${L}`),T.length?T.join(" "):"N/A"},Kt=(i,t)=>i?.obs_datetime||i?.obsDatetime||i?.date_created||t,Es=i=>{const t=M.toStandardHisDisplayFormat(i),r=M.toStandardHisTimeFormat(i);return[t,r].filter(Boolean).join(" ")},Cs=i=>{const t=String(se(i)??"").trim(),r=Number.parseFloat(t);return Number.isFinite(r)?r:null},Ps=async i=>{const t={systolic:[],diastolic:[],temperature:[],heartRate:[],respiratoryRate:[],oxygenSaturation:[],glucose:[],peakExpiratoryFlowRate:[],urineDipstickKetones:[]};for(const d of i||[]){const u=(Array.isArray(d?.obs)?d.obs:[]).filter(v=>Z(z(v))==="triage result"&&Rt(v).length>0);for(const v of u){const h=St.flattenObservationTree(Rt(v)),A=Kt(v,d?.encounter_datetime);for(const N of h){const c=Z(z(N)),f=Cs(N);if(f===null)continue;const O=Kt(N,A),L=O?Es(O):"";L&&(c.includes("systolic")?t.systolic.push({x:L,y:f}):c.includes("diastolic")?t.diastolic.push({x:L,y:f}):c.includes("temperature")?t.temperature.push({x:L,y:f}):c.includes("heart rate")?t.heartRate.push({x:L,y:f}):c.includes("respiratory")?t.respiratoryRate.push({x:L,y:f}):c.includes("oxygen")||c.includes("spo2")||c.includes("sao2")?t.oxygenSaturation.push({x:L,y:f}):c.includes("glucose")?t.glucose.push({x:L,y:f}):c.includes("peak expiratory")?t.peakExpiratoryFlowRate.push({x:L,y:f}):c.includes("urine")&&c.includes("ketone")&&t.urineDipstickKetones.push({x:L,y:f}))}}}return Object.values(t).some(d=>d.length>0)?{charts:[{key:"bloodPressure",title:"Blood Pressure (BP)",series:[{name:"Systolic",data:t.systolic},{name:"Diastolic",data:t.diastolic}],colors:["#2563eb","#e11d48"]},{key:"temperature",title:"Temperature (°C)",series:[{name:"Temperature",data:t.temperature}],colors:["#8b5cf6"]},{key:"heartRate",title:"Heart Rate (bpm)",series:[{name:"Heart Rate",data:t.heartRate}],colors:["#14b8a6"]},{key:"respiratoryRate",title:"Respiratory Rate (breaths/min)",series:[{name:"Respiratory Rate",data:t.respiratoryRate}],colors:["#db2777"]},{key:"oxygenSaturation",title:"Oxygen Saturation (O₂ Sat)",series:[{name:"Oxygen Saturation",data:t.oxygenSaturation}],colors:["#f59e0b"]},{key:"glucose",title:"Glucose (mmol/L)",series:[{name:"Glucose",data:t.glucose}],colors:["#0891b2"]},{key:"peakExpiratoryFlowRate",title:"Peak Expiratory Flow Rate (L/min)",series:[{name:"PEFR",data:t.peakExpiratoryFlowRate}],colors:["#16a34a"]},{key:"urineDipstickKetones",title:"Urine Dipstick Ketones",series:[{name:"Ketones",data:t.urineDipstickKetones}],colors:["#7c3aed"]}]}:null},Is=async()=>{U.value=!0,ye.value=null;try{const i=await J(y.VITALS);ye.value=await Ps(i||[])}catch(i){console.error("Failed to load monitoring chart records:",i),ye.value=null}finally{U.value=!1}},Ts=[re.phala,re.water,re.oralFluids,re.ivFluids],Ls=[re.urineVolume,re.urineAppearance,re.vomitVolume,re.vomitColour],Rs=[re.bristolType,re.stoolColour,re.sampleSent,re.labPanel],Ot=(i,t)=>t.map(r=>{const d=(i||[]).filter(u=>Z(z(u))===Z(r)),m=rt(d.map(u=>se(u)));return m.length===0?null:{title:r,value:m.join(", ")}}).filter(Boolean),Xt=i=>i.reduce((t,r)=>{const d=Number.parseFloat(String(r.value));return Number.isFinite(d)?t+d:t},0),Os=async i=>{const t=(i||[]).filter(Boolean).map(r=>{const d=lt(r),m=B(d,T=>T===Z(re.entryDate)),u=B(d,T=>T===Z(re.entryTime)),v=Ot(d,Ts),h=Ot(d,Ls),A=Ot(d,Rs),N=B(d,T=>T===Z(re.comments)),c=Xt(v),f=Xt(h.filter(T=>[re.urineVolume,re.vomitVolume].includes(T.title))),O=c-f,L=new Date(r?.encounter_datetime||r?.obs?.[0]?.obs_datetime||0).getTime();return{id:r?.encounter_id||r?.encounterId||`${m}-${u}-${L}`,entryDate:m||M.toStandardHisDisplayFormat(r?.encounter_datetime||r?.obs?.[0]?.obs_datetime),entryTime:u||M.toStandardHisTimeFormat(r?.encounter_datetime||r?.obs?.[0]?.obs_datetime),intake:v,output:h,stool:A,comments:N,totalIntake:c,totalOutput:f,balance:O,balanceLabel:`${O>0?"+":""}${O} mL`,createdAt:L}}).filter(r=>r.intake.length||r.output.length||r.stool.length||r.comments).sort((r,d)=>d.createdAt-r.createdAt);return t.length?{entries:t}:null},Ds=async()=>{fe.value=!0,te.value=null;try{const i=await J(y.FLUID_BALANCE_AND_STOOL_MONITORING);te.value=await Os(i||[])}catch(i){console.error("Failed to load fluid balance and stool monitoring records:",i),te.value=null}finally{fe.value=!1}},Ms=async()=>{Te.value=!0,ee.value=null;try{const[i,t,r,d,m]=await Promise.all([J(y.TRIAGE_RESULT),J(y.TRIAGE_PRESENTING_COMPLAINTS),J(y.PRESENTING_COMPLAINTS),J(y.VITALS),J(y.CONSCIOUSNESS)]),u=[...t||[],...r||[]],v=W(i||[]),h=W([W(u),W(d||[]),W(m||[])].filter(Boolean)),A=v||h;if(!A)return;const N=Ut(A),c=Lt(u,N),f=Lt(d||[],N),O=Lt(m||[],N),L=lt(v),T=lt(f),S=lt(O),q=await Ns(c),be=As(T,S),ne=B(L,ve=>ve.includes("triage")&&(ve.includes("category")||ve.includes("result")||ve.includes("cat")))||"N/A",K=B(L,ve=>ve.includes("patient care area"))||B(L,ve=>ve==="location")||"N/A",ge=v?.provider_id||v?.provider?.id||v?.creator||A?.provider_id||A?.provider?.id||A?.creator,P=await Ee(ge),_=Pe(v?.encounter_datetime||A?.encounter_datetime||A?.obs?.[0]?.obs_datetime),_e=_?`created by ${P} on ${_}.`:`created by ${P}.`;ee.value={presentingComplaints:q,vitalSigns:be,triageCategory:ne,patientCareArea:K,createdByLine:_e}}catch(i){console.error("Failed to load triage information:",i),ee.value=null}finally{Te.value=!1}},rt=i=>{const t=(i||[]).map(r=>String(r??"").trim()).filter(Boolean);return Array.from(new Set(t))},me=(i,t)=>{const r=t?.flattenChildren?St.flattenObservationTree(i||[]):i||[];return Ct(r).map(m=>{const u=String(z(m)||"").trim()||"Observation";let v=String(se(m)??"").trim();if(!v)return null;const h=kt(m);return h&&/(?:oxygen saturation|spo2|sao2)/.test(Z(u))&&(v=`${v}${/%\s*$/.test(v)?"":"%"} (${h==="Yes"?"on oxygen":"room air"})`),{title:u,value:v}}).filter(Boolean)},Hs=async()=>{He.value=!0,he.value=null;try{const i=[y.AIRWAY_ASSESSMENT,y.BREATHING_ASSESSMENT,y.CIRCULATION_ASSESSMENT,y.DISABILITY_ASSESSMENT,y.EXPOSURE_ASSESSMENT],t=await Promise.all(i.map(f=>J(f))),r=new Map(i.map((f,O)=>[f,t[O]||[]])),d=t.flat(),m=W(d);if(!m)return;const u=M.toStandardHisFormat(m?.encounter_datetime)||"",v=[{id:y.AIRWAY_ASSESSMENT,title:"Airway"},{id:y.BREATHING_ASSESSMENT,title:"Breathing"},{id:y.CIRCULATION_ASSESSMENT,title:"Circulation"},{id:y.DISABILITY_ASSESSMENT,title:"Disability"},{id:y.EXPOSURE_ASSESSMENT,title:"Exposure"}],h={};for(const f of v){const O=r.get(f.id)||[],T=(u?O.filter(q=>M.toStandardHisFormat(q?.encounter_datetime)===u):O).flatMap(q=>q?.obs||[]),S=me(T);S.length&&(h[f.title]=S)}const A=await Ee(m?.provider_id),N=Pe(m?.encounter_datetime),c=N?`created by ${A} on ${N}.`:`created by ${A}.`;he.value={sections:h,createdByLine:c}}catch(i){console.error("Failed to load primary survey:",i),he.value=null}finally{He.value=!1}},$s=async()=>{$e.value=!0,pe.value=null;try{const i=[y.ALLERGIES,y.REVIEW_OF_SYSTEMS,y.MEDICAL_HISTORY,y.OBSTETRIC_HISTORY,y.SUMMARY_ASSESSMENT,y.PRESCRIPTION,y.PRESENTING_COMPLAINTS,y.TRIAGE_PRESENTING_COMPLAINTS],t=await Promise.all(i.map(ne=>J(ne))),r=new Map(i.map((ne,K)=>[ne,t[K]||[]])),d=t.flat(),m=W(d);if(!m)return;const u=M.toStandardHisFormat(m?.encounter_datetime)||"",v=(ne,K)=>{if(!K.length)return ne;const ge=K.map(P=>P.toLowerCase());return ne.filter(P=>{const _=(P.title||"").toLowerCase();return ge.some(_e=>_.includes(_e))})},h=async(ne,K)=>{const ge=u?ne.filter(ke=>M.toStandardHisFormat(ke?.encounter_datetime)===u):ne,P=W(ge),_=ge.flatMap(ke=>ke?.obs||[]);let _e=me(_,{flattenChildren:K?.flattenChildren});K?.filterTitleIncludes?.length&&(_e=v(_e,K.filterTitleIncludes));const ve=await Ee(P?.provider_id),Je=Pe(P?.encounter_datetime),Ue=Je?`${ve} ${Je}`:ve;return{items:_e,createdByLine:Ue?` ${Ue}`:""}},A=await h([...r.get(y.PRESENTING_COMPLAINTS)||[],...r.get(y.TRIAGE_PRESENTING_COMPLAINTS)||[]],{flattenChildren:!0}),N=await h(r.get(y.ALLERGIES)||[]),c=await h(r.get(y.PRESCRIPTION)||[],{filterTitleIncludes:["medication history"]}),f=r.get(y.MEDICAL_HISTORY)||[],O=r.get(y.OBSTETRIC_HISTORY)||[],L=[...f,...O],T=await h(L),S=await h(r.get(y.REVIEW_OF_SYSTEMS)||[]),q=r.get(y.SUMMARY_ASSESSMENT)||[],be=await h(q,{filterTitleIncludes:["last meal","meal"]});pe.value={cards:{symptoms:A,events:S,allergies:N,medications:c,priorConditions:T,lastMeal:be}}}catch(i){console.error("Failed to load SAMPLE history:",i),pe.value=null}finally{$e.value=!1}},Fs=async()=>{Ne.value=!0,F.value=null;try{const i=[y.GENERAL_INFORMATION,y.HEAD_AND_NECK_ASSESSMENT,y.CHEST_ASSESSMENT,y.ABDOMEN_AND_PELVIS_ASSESSMENT,y.EXTREMITIES_ASSESSMENT,y.NEUROLOGICAL_EXAMINATION],t=await Promise.all(i.map(f=>J(f))),r=new Map(i.map((f,O)=>[f,t[O]||[]])),d=t.flat(),m=W(d);if(!m)return;const u=M.toStandardHisFormat(m?.encounter_datetime)||"",v=[{id:y.GENERAL_INFORMATION,title:"General Information"},{id:y.HEAD_AND_NECK_ASSESSMENT,title:"Head and Neck"},{id:y.CHEST_ASSESSMENT,title:"Chest"},{id:y.ABDOMEN_AND_PELVIS_ASSESSMENT,title:"Abdomen and Pelvis"},{id:y.EXTREMITIES_ASSESSMENT,title:"Extremities"},{id:y.NEUROLOGICAL_EXAMINATION,title:"Neurological"}],h={};for(const f of v){const O=r.get(f.id)||[],T=(u?O.filter(q=>M.toStandardHisFormat(q?.encounter_datetime)===u):O).flatMap(q=>q?.obs||[]),S=me(T);S.length&&(h[f.title]=S)}const A=await Ee(m?.provider_id),N=Pe(m?.encounter_datetime),c=N?`created by ${A} on ${N}.`:`created by ${A}.`;F.value={sections:h,createdByLine:c}}catch(i){console.error("Failed to load secondary survey:",i),F.value=null}finally{Ne.value=!1}},Bs=async()=>{ze.value=!0,Ge.value=null;try{const i=await J(y.OUTPATIENT_DIAGNOSIS),t=W(i);if(!t)return;const r=M.toStandardHisFormat(t?.encounter_datetime)||"",m=(r?i.filter(f=>M.toStandardHisFormat(f?.encounter_datetime)===r):i).flatMap(f=>f?.obs||[]),u=await Xe(m),v={},h=me(u);h.length&&(v["Outpatient Diagnosis"]=h);const A=await Ee(t?.provider_id),N=Pe(t?.encounter_datetime),c=N?`created by ${A} on ${N}.`:`created by ${A}.`;Ge.value={sections:v,createdByLine:c}}catch(i){console.error("Failed to load diagnosis:",i),Ge.value=null}finally{ze.value=!1}},Vs=async()=>{Ye.value=!0,G.value=null;try{const i=[y.BEDSIDE_INVESTIGATION_PLAN,y.LAB_ORDERS_PLAN],t=await Promise.all(i.map(N=>J(N))),r=new Map(i.map((N,c)=>[N,t[c]||[]])),d=t.flat(),m=W(d);if(!m)return;const u=M.toStandardHisFormat(m?.encounter_datetime)||"",v=async N=>{const c=u?N.filter(be=>M.toStandardHisFormat(be?.encounter_datetime)===u):N,f=W(c),O=c.flatMap(be=>be?.obs||[]),L=me(O),T=await Ee(f?.provider_id),S=Pe(f?.encounter_datetime),q=S?`${T} ${S}`:T;return{items:L,createdByLine:q?` ${q}`:""}},h=await v(r.get(y.LAB_ORDERS_PLAN)||[]),A=await v(r.get(y.BEDSIDE_INVESTIGATION_PLAN)||[]);G.value={cards:{labOrdersPlan:h,bedsidePlan:A}}}catch(i){console.error("Failed to load laboratory / radiology findings:",i),G.value=null}finally{Ye.value=!1}},zs=async()=>{We.value=!0,Fe.value=null;try{const i=[y.NON_PHARMACOLOGICAL,y.PATIENT_CARE_AREA,y.PRESCRIPTION],t=await Promise.all(i.map(c=>J(c))),r=new Map(i.map((c,f)=>[c,t[f]||[]])),d=t.flat(),m=W(d);if(!m)return;const u=M.toStandardHisFormat(m?.encounter_datetime)||"",v=async(c,f)=>{const O=u?c.filter(K=>M.toStandardHisFormat(K?.encounter_datetime)===u):c,L=W(O),T=O.flatMap(K=>K?.obs||[]);let S=me(T);if(f?.excludeTitleIncludes?.length){const K=f.excludeTitleIncludes.map(ge=>ge.toLowerCase());S=S.filter(ge=>{const P=(ge.title||"").toLowerCase();return!K.some(_=>P.includes(_))})}const q=await Ee(L?.provider_id),be=Pe(L?.encounter_datetime),ne=be?`${q} ${be}`:q;return{items:S,createdByLine:ne?` ${ne}`:""}},h=await v(r.get(y.NON_PHARMACOLOGICAL)||[]),A=await v(r.get(y.PATIENT_CARE_AREA)||[]),N=await v(r.get(y.PRESCRIPTION)||[],{excludeTitleIncludes:["medication history"]});Fe.value={cards:{nonPharmacological:h,patientCareArea:A,medications:N}}}catch(i){console.error("Failed to load patient management plan:",i),Fe.value=null}finally{We.value=!1}},Gs=async()=>{Se.value=!0,ue.value=null;try{const i=await J(y.CONTINUATION_SHEET),t=W(i);if(!t)return;const r=M.toStandardHisFormat(t?.encounter_datetime)||"",m=(r?i.filter(c=>M.toStandardHisFormat(c?.encounter_datetime)===r):i).flatMap(c=>c?.obs||[]),u={},v=me(m);v.length&&(u["Continuation Sheet"]=v);const h=await Ee(t?.provider_id),A=Pe(t?.encounter_datetime),N=A?`created by ${h} on ${A}.`:`created by ${h}.`;ue.value={sections:u,createdByLine:N}}catch(i){console.error("Failed to load continuation notes:",i),ue.value=null}finally{Se.value=!1}},Us=async()=>{qe.value=!0,Ce.value=null;try{const i=[y.DISPOSITION,y.AWAITING_SPECIALTY],t=await Promise.all(i.map(P=>J(P))),r=new Map(i.map((P,_)=>[P,t[_]||[]])),d=t.flat(),m=W(d);if(!m)return;const u=M.toStandardHisFormat(m?.encounter_datetime)||"",v=async P=>{const _=u?P.filter(it=>M.toStandardHisFormat(it?.encounter_datetime)===u):P,_e=W(_),ve=_.flatMap(it=>it?.obs||[]),Je=me(ve),Ue=await Ee(_e?.provider_id),ke=Pe(_e?.encounter_datetime),ht=ke?`${Ue} ${ke}`:Ue;return{items:Je,createdByLine:ht?` ${ht}`:""}},h=P=>{const _=(P||"").toLowerCase().trim();return _?_.includes("admission")||_.includes("ward")||_.includes("bed number")||_.includes("reason for admission")||_.includes("speciality department")?"admission":_.includes("death")||_.includes("cause of death")||_.includes("mortuary")||_.includes("family informed")||_.includes("relationship to deceased")||_.includes("last office")||_.includes("nr10")?"death":_.includes("transfer out")||_.includes("referred out")||_.includes("referral type")||_.includes("facility name")||_.includes("reason for transfer")?"transfer_out":_.includes("discharge home")||_.includes("discharge plan")||_.includes("followup plan")||_.includes("home care")||_.includes("followup details")||_.includes("discharge notes")||_.includes("specialist clinic")?"discharge_home":_.includes("absconded")||_.includes("last seen location")||_.includes("time of absconding")||_.includes("date of absconding")?"absconded":_.includes("refused hospital treatment")||_.includes("reason for refusal")||_.includes("plans to return")||_.includes("date of refusal")||_.includes("witness name")?"refused_treatment":"other":"other"},A=[{key:"admission",title:"Admission"},{key:"death",title:"Death"},{key:"transfer_out",title:"Transfer Out"},{key:"discharge_home",title:"Discharge Home"},{key:"absconded",title:"Absconded"},{key:"refused_treatment",title:"Refused Treatment"},{key:"other",title:"Other Disposition"}],N=await v(r.get(y.AWAITING_SPECIALTY)||[]),c=r.get(y.DISPOSITION)||[],f=u?c.filter(P=>M.toStandardHisFormat(P?.encounter_datetime)===u):c,O=W(f),L=f.flatMap(P=>P?.obs||[]),T=me(L),S={};for(const P of T){const _=h(P.title);S[_]||(S[_]=[]),S[_].push(P)}const q=await Ee(O?.provider_id),be=Pe(O?.encounter_datetime),ne=be?`${q} ${be}`:q,K=ne?` ${ne}`:"",ge=A.map(P=>({key:P.key,title:P.title,items:S[P.key]||[],createdByLine:(S[P.key]||[]).length?K:""})).filter(P=>P.items.length>0);Ce.value={cards:{awaitingSpecialty:N},otherCards:ge}}catch(i){console.error("Failed to load disposition notes:",i),Ce.value=null}finally{qe.value=!1}},Zt=async()=>{je.value=!0,Le.value=null;try{const[i,t,r]=await Promise.all([J(y.NURSING_CARE_NOTES),J(y.SOAPIER_PRESCRIPTION),J(y.SOAPIER_DISPENSING)]),d=W(i);if(!d)return;const m=Ai(i),u=m?Ei(m):d?.obs||[],v=M.toStandardHisFormat(d?.encounter_datetime)||"",h=b=>{if(!Array.isArray(b)||b.length===0)return null;if(v){const nt=b.filter(Ks=>M.toStandardHisFormat(Ks?.encounter_datetime)===v);if(nt.length>0)return W(nt)}return W(b)},A=h(t),N=h(r),c=A?.obs||[],f=N?.obs||[],O=B(u,b=>b==="subjective"||b.includes("subjective"))||"",L=B(u,b=>b==="objective"||b.includes("objective"))||"",T=B(u,b=>b==="assessment"||b.includes("assessment"))||"",S=rt(await Promise.all(u.filter(b=>Z(z(b))==="nursing diagnosis").map(async b=>{const nt=se(b);return b?.value_coded==null||nt!==b.value_coded?nt:await Mt.getConceptName(Number(b.value_coded))||nt}))).join(", "),q=B(u,b=>b==="plan"||b.includes("plan"))||"",be=B(u,b=>b==="evaluation"||b.includes("evaluation"))||"",ne=B(u,b=>b==="replan"||b.includes("replan"))||"",K=(u||[]).find(b=>/(?:oxygen saturation|spo2|sao2)/.test(Z(z(b)))),ge=K?String(se(K)??"").trim():"",P=kt(K),_=B(u,b=>b.includes("systolic")),_e=B(u,b=>b.includes("diastolic")),ve=B(u,b=>b.includes("respiratory rate")||b==="respiratory rate"||b.includes("respiratory")),Je=B(u,b=>b==="pulse"||b.includes("pulse rate")),Ue=B(u,b=>b.includes("temperature")),ke=[];if(ge&&ke.push(`SPO2: ${ge}${/%\s*$/.test(ge)?"":"%"}${P?` (${P==="Yes"?"on oxygen":"room air"})`:""}`),_||_e){const b=`${_||"-"}${_e?`/${_e}`:""}`;ke.push(`BP: ${b} mmHg`)}ve&&ke.push(`Respiratory: ${ve} breaths/min`),Je&&ke.push(`Pulse: ${Je} bpm`),Ue&&ke.push(`Temperature: ${Ue} °C`);const ht=ke.length?ke.join(" "):"N/A",it=rt(f.filter(b=>Z(z(b))==="procedures").map(b=>se(b))),Qt=rt(f.filter(b=>Z(z(b))==="supportive care").map(b=>se(b))),_t=[];it.length&&_t.push(`Procedures: ${it.join(", ")}`),Qt.length&&_t.push(`Supportive care: ${Qt.join(", ")}`);const js=_t.length?_t.join(`
`):"N/A",es=rt(c.filter(b=>Z(z(b))==="drug given").map(b=>se(b))),Ys=es.length?es.join(", "):"N/A",ts=m?Ci(m):"",ss=m?ts===String(ct.getUserID()??"")&&ct.getUserFullName()?ct.getUserFullName():await Ee(ts):await Ee(d?.provider_id),is=Pe(d?.encounter_datetime),Ws=is?`created by ${ss} on ${is}.`:`created by ${ss}.`,qs=m&&Pi(m,ct.getUserID(),ct.getSessionDate())?Number(m.obs_id):null;Le.value={subjective:O,objective:L,vitalSigns:ht,nursingDiagnoses:S,assessment:T,plan:q,evaluation:be,replan:ne,nonPharmacological:js,medications:Ys,createdByLine:Ws,editableNoteId:qs}}catch(i){console.error("Failed to load SOAPIER notes:",i),Le.value=null}finally{je.value=!1}},Jt=async i=>{X.value=i,i==="surgical"&&await vs(),i==="medical"&&await ys(),i==="gyneacology"&&await fs(),i==="all"&&(await Ms(),await Zt(),await Is(),await Ds(),await Hs(),await $s(),await Fs(),await Bs(),await Vs(),await zs(),await Gs(),await Us())};return{clinicalNotesView:X,loadSoapierNotes:Zt,surgicalNotesRecords:R,gyneacologyRecords:H,medicalInpatientRecords:V,clinicalNotesLoading:de,gyneacologyLoading:we,medicalInpatientLoading:Ie,expandedClinicalTiles:Be,toggleClinicalTile:xt,clinicalNotesAllLoading:wt,refreshAllClinicalNotes:Y,aetcClinicalTiles:Ke,triageSummary:ee,soapierSummary:Le,monitoringChartSummary:ye,fluidBalanceSummary:te,primarySurveySummary:he,sampleHistorySummary:pe,secondarySurveySummary:F,diagnosisSummary:Ge,investigationPlanSummary:G,patientManagementSummary:Fe,continuationSummary:ue,dispositionSummary:Ce,surgicalNotesBySection:Re,gyneacologyBySection:gs,medicalInpatientBySection:ft,surgicalPhysicalExam:w,surgicalInitialManagement:tt,surgicalPresenting:At,surgicalPastMedicalHistoryItems:vt,surgicalReviewOfSystemsItems:yt,surgicalReviewOfSystemsCols:Ze,surgicalPastSurgicalHistoryItems:Et,surgicalFamilyHistoryItems:ie,surgicalSocialHistoryItems:s,surgicalGynecologicalHistoryItems:E,medicalInpatientPresenting:$,medicalInpatientPhysicalExam:p,medicalInpatientExamZones:xe,medicalReviewOfSystemsItems:$t,medicalReviewOfSystemsCols:ps,getObsDisplayValue:se,downloadClinicalNotesPdf:ks,setClinicalNotesView:Jt}},Li={class:"clinical-notes-section print-area"},Ri={class:"clinical-notes-actions"},Oi={key:0,class:"clinical-notes-list"},Di={key:0,class:"clinical-notes-placeholder"},Mi={key:1,class:"clinical-notes-placeholder"},Hi={key:2,class:"clinical-notes-records surgical-notes-records"},$i={class:"clinical-notes-section-title"},Fi={key:0,class:"clinical-notes-section-items"},Bi={class:"pe-card"},Vi={class:"pe-line"},zi={class:"pe-value"},Gi={class:"pe-row4"},Ui={class:"pe-line"},ji={class:"pe-value"},Yi={class:"pe-line"},Wi={class:"pe-value"},qi={class:"pe-line"},Ki={class:"pe-value"},Xi={class:"pe-line"},Zi={class:"pe-value"},Ji={class:"pe-row3",style:{"margin-top":"10px"}},Qi={class:"pe-line"},en={class:"pe-value"},tn={class:"pe-line"},sn={class:"pe-value"},nn={class:"pe-line"},on={class:"pe-value"},an={class:"pe-line",style:{"margin-top":"10px"}},ln={class:"pe-value"},rn={class:"pe-line"},cn={class:"pe-value"},dn={class:"pe-line"},pn={class:"pe-value"},un={class:"pe-line"},mn={class:"pe-value"},gn={class:"pe-line"},vn={class:"pe-value"},yn={class:"pe-line"},fn={class:"pe-value"},bn={class:"pe-table"},hn={class:"pe-value"},_n={class:"pe-value"},kn={class:"pe-value"},Sn={class:"pe-value"},xn={class:"pe-value"},wn={class:"pe-value"},Nn={key:1,class:"clinical-notes-section-items"},An={class:"im-card"},En={class:"im-row3"},Cn={class:"im-line"},Pn={class:"im-value"},In={class:"im-line"},Tn={class:"im-value"},Ln={class:"im-line"},Rn={class:"im-value"},On={key:2,class:"clinical-notes-section-items"},Dn={class:"pm-card"},Mn={class:"pc-block"},Hn={class:"pc-line"},$n={class:"pc-value"},Fn={class:"pc-line",style:{"margin-top":"10px"}},Bn={class:"pc-value"},Vn={key:3,class:"clinical-notes-section-items"},zn={class:"pm-card"},Gn={class:"pm-list"},Un={class:"pm-label"},jn={class:"pm-value"},Yn={key:0,class:"pm-empty"},Wn={key:4,class:"clinical-notes-section-items"},qn={class:"pm-card"},Kn={class:"ros-grid"},Xn={class:"ros-col"},Zn={class:"ros-label"},Jn={class:"ros-value"},Qn={class:"ros-col"},eo={class:"ros-label"},to={class:"ros-value"},so={key:0,class:"pm-empty"},io={key:5,class:"clinical-notes-section-items"},no={class:"pm-card"},oo={class:"pm-list"},ao={class:"pm-label"},lo={class:"pm-value"},ro={key:0,class:"pm-empty"},co={key:6,class:"clinical-notes-section-items"},po={class:"pm-card"},uo={class:"pm-list"},mo={class:"pm-label"},go={class:"pm-value"},vo={key:0,class:"pm-empty"},yo={key:7,class:"clinical-notes-section-items"},fo={class:"pm-card"},bo={class:"pm-list"},ho={class:"pm-label"},_o={class:"pm-value"},ko={key:0,class:"pm-empty"},So={key:8,class:"clinical-notes-section-items"},xo={class:"pm-card"},wo={class:"pm-list"},No={class:"pm-label"},Ao={class:"pm-value"},Eo={key:0,class:"pm-empty"},Co={class:"surgical-record-label"},Po={class:"surgical-record-value"},Io={key:1,class:"clinical-notes-list"},To={key:0,class:"clinical-notes-placeholder"},Lo={key:1,class:"clinical-notes-placeholder"},Ro={key:2,class:"clinical-notes-records gyne-notes-records"},Oo={class:"clinical-notes-section-title"},Do={class:"gyne-record-label"},Mo={class:"gyne-record-value"},Ho={key:2,class:"clinical-notes-list"},$o={key:0,class:"clinical-notes-placeholder"},Fo={key:1,class:"clinical-notes-placeholder"},Bo={key:2,class:"clinical-notes-records medical-notes-records"},Vo={class:"clinical-notes-section-title"},zo={key:0,class:"clinical-notes-section-items medical-section-items medical-section-items--stacked"},Go={class:"medical-record"},Uo={class:"medical-record-value"},jo={class:"medical-record"},Yo={class:"medical-record-value"},Wo={key:1,class:"clinical-notes-section-items medical-section-items medical-section-items--stacked"},qo={class:"pm-card medical-review-card"},Ko={class:"ros-grid"},Xo={class:"ros-col"},Zo={class:"ros-label"},Jo={class:"ros-value"},Qo={class:"ros-col"},ea={class:"ros-label"},ta={class:"ros-value"},sa={key:0,class:"pm-empty"},ia={key:2,class:"clinical-notes-section-items medical-section-items medical-section-items--stacked"},na={class:"mipe-card"},oa={class:"mipe-line"},aa={class:"mipe-value"},la={class:"mipe-row6"},ra={class:"mipe-line"},ca={class:"mipe-value"},da={class:"mipe-line"},pa={class:"mipe-value"},ua={class:"mipe-line"},ma={class:"mipe-value"},ga={class:"mipe-line"},va={class:"mipe-value"},ya={class:"mipe-line"},fa={class:"mipe-value"},ba={class:"mipe-line"},ha={class:"mipe-value"},_a={class:"mipe-row5"},ka={class:"mipe-line"},Sa={class:"mipe-value"},xa={class:"mipe-line"},wa={class:"mipe-value"},Na={class:"mipe-line"},Aa={class:"mipe-value"},Ea={class:"mipe-line"},Ca={class:"mipe-value"},Pa={class:"mipe-line"},Ia={class:"mipe-value"},Ta={key:0,class:"mipe-line",style:{"margin-top":"8px"}},La={class:"mipe-value"},Ra={class:"mipe-row2"},Oa={class:"mipe-line"},Da={class:"mipe-value"},Ma={class:"mipe-line"},Ha={class:"mipe-value"},$a={class:"mipe-row3"},Fa={class:"mipe-line"},Ba={class:"mipe-value"},Va={class:"mipe-line"},za={class:"mipe-value"},Ga={class:"mipe-line"},Ua={class:"mipe-value"},ja={class:"mipe-row2"},Ya={class:"mipe-line"},Wa={class:"mipe-value"},qa={class:"mipe-line"},Ka={class:"mipe-value"},Xa={class:"mipe-row2"},Za={class:"mipe-line"},Ja={class:"mipe-value"},Qa={class:"mipe-line"},el={class:"mipe-value"},tl={class:"mipe-row2",style:{"margin-top":"8px"}},sl={class:"mipe-line"},il={class:"mipe-value"},nl={class:"mipe-line"},ol={class:"mipe-value"},al={class:"mipe-row3",style:{"margin-top":"8px"}},ll={class:"mipe-line"},rl={class:"mipe-value"},cl={class:"mipe-line"},dl={class:"mipe-value"},pl={class:"mipe-line"},ul={class:"mipe-value"},ml={key:1,class:"mipe-zones"},gl={class:"mipe-zone-title"},vl={class:"mipe-label"},yl={class:"mipe-value"},fl={key:2},bl={class:"mipe-zones"},hl={class:"mipe-zone-title"},_l={class:"mipe-label"},kl={class:"mipe-value"},Sl={class:"mipe-line"},xl={class:"mipe-value"},wl={class:"mipe-row2"},Nl={class:"mipe-line"},Al={class:"mipe-value"},El={class:"mipe-line"},Cl={class:"mipe-value"},Pl={class:"mipe-line"},Il={class:"mipe-value"},Tl={class:"mipe-row3"},Ll={class:"mipe-line"},Rl={class:"mipe-value"},Ol={class:"mipe-line"},Dl={class:"mipe-value"},Ml={class:"mipe-line"},Hl={class:"mipe-value"},$l={class:"pe-table"},Fl={class:"pe-value"},Bl={class:"pe-value"},Vl={class:"pe-value"},zl={class:"pe-value"},Gl={class:"pe-value"},Ul={class:"pe-value"},jl={class:"pe-value"},Yl={class:"pe-value"},Wl={class:"pe-value"},ql={class:"pe-value"},Kl={class:"pe-value"},Xl={class:"pe-value"},Zl={class:"pe-value"},Jl={class:"medical-record-label"},Ql={class:"medical-record-value"},er={key:3,class:"clinical-notes-list"},tr={class:"clinical-notes-tab"},sr={class:"notes-header"},ir={class:"actions"},nr={key:0,class:"skeleton-wrapper"},or={key:1,class:"empty-state"},ar={class:"empty-icon-wrapper"},lr={key:2,class:"tiles-grid"},rr=["onClick"],cr={class:"tile-title-wrapper"},dr={class:"tile-title"},pr={key:0},ur={key:0,class:"no-observations"},mr={key:1,class:"triage-summary-list"},gr={class:"triage-summary-row"},vr={class:"triage-summary-content"},yr={class:"triage-summary-row"},fr={class:"triage-summary-content"},br={class:"triage-summary-row"},hr={class:"triage-summary-content"},_r={class:"triage-summary-row"},kr={class:"triage-summary-content"},Sr={class:"triage-summary-created"},xr={key:1},wr={key:0,class:"no-observations"},Nr={key:1,class:"clinical-notes-section-items"},Ar={class:"soapier-grid"},Er={class:"soapier-card"},Cr={class:"soapier-card-body"},Pr={class:"soapier-card"},Ir={class:"soapier-card-body"},Tr={class:"soapier-block"},Lr={class:"soapier-block-value"},Rr={class:"soapier-block",style:{"margin-top":"10px"}},Or={class:"soapier-block-value"},Dr={class:"soapier-card"},Mr={class:"soapier-card-body"},Hr={key:0,class:"soapier-block"},$r={class:"soapier-block-value"},Fr={key:1,class:"soapier-block",style:{"margin-top":"10px"}},Br={class:"soapier-block-value"},Vr={class:"soapier-card"},zr={class:"soapier-card-body"},Gr={class:"soapier-card"},Ur={class:"soapier-card-body"},jr={class:"soapier-block"},Yr={class:"soapier-block-value"},Wr={class:"soapier-block",style:{"margin-top":"10px"}},qr={class:"soapier-block-value"},Kr={class:"soapier-card"},Xr={class:"soapier-card-body"},Zr={class:"soapier-card"},Jr={class:"soapier-card-body"},Qr={class:"soapier-footer"},ec={key:2},tc={key:0,class:"no-observations"},sc={key:1,class:"monitoring-chart-grid"},ic={class:"monitoring-chart-title"},nc={key:0,class:"monitoring-chart-body"},oc={key:1,class:"monitoring-chart-legend"},ac={key:2,class:"monitoring-chart-empty"},lc={key:3},rc={key:0,class:"no-observations"},cc={key:1,class:"fluid-balance-entry-grid"},dc={class:"fluid-balance-card-header"},pc={class:"fluid-balance-card-title"},uc={class:"fluid-balance-card-subtitle"},mc={class:"fluid-balance-sections"},gc={class:"fluid-balance-section"},vc={class:"fluid-balance-list"},yc={key:0,class:"fluid-balance-empty"},fc={class:"fluid-balance-section"},bc={class:"fluid-balance-list"},hc={key:0,class:"fluid-balance-empty"},_c={class:"fluid-balance-section"},kc={class:"fluid-balance-list"},Sc={key:0,class:"fluid-balance-empty"},xc={class:"fluid-balance-section"},wc={class:"fluid-balance-list"},Nc={key:0},Ac={key:4},Ec={key:0,class:"no-observations"},Cc={key:1},Pc={class:"survey-print-grid survey-print-grid--primary"},Ic={class:"clinical-notes-section-title",style:{"font-size":"var(--mahis-text-md)"}},Tc={class:"observation-list"},Lc={class:"obs-concept"},Rc={class:"obs-value"},Oc={class:"tile-footer"},Dc={key:5},Mc={key:0,class:"no-observations"},Hc={key:1,class:"sample-grid"},$c={class:"sample-card"},Fc={class:"sample-list"},Bc={class:"sample-label"},Vc={class:"sample-value"},zc={key:0,class:"sample-empty"},Gc={class:"sample-footer"},Uc={class:"sample-card"},jc={class:"sample-list"},Yc={class:"sample-label"},Wc={class:"sample-value"},qc={key:0,class:"sample-empty"},Kc={class:"sample-footer"},Xc={class:"sample-card"},Zc={class:"sample-list"},Jc={class:"sample-label"},Qc={class:"sample-value"},ed={key:0,class:"sample-empty"},td={class:"sample-footer"},sd={class:"sample-card"},id={class:"sample-list"},nd={class:"sample-label"},od={class:"sample-value"},ad={key:0,class:"sample-empty"},ld={class:"sample-footer"},rd={class:"sample-card"},cd={class:"sample-list"},dd={class:"sample-label"},pd={class:"sample-value"},ud={key:0,class:"sample-empty"},md={class:"sample-footer"},gd={class:"sample-card"},vd={class:"sample-list"},yd={class:"sample-label"},fd={class:"sample-value"},bd={key:0,class:"sample-empty"},hd={class:"sample-footer"},_d={key:6},kd={key:0,class:"no-observations"},Sd={key:1},xd={class:"survey-print-grid survey-print-grid--secondary"},wd={class:"clinical-notes-section-title",style:{"font-size":"var(--mahis-text-md)"}},Nd={class:"observation-list"},Ad={class:"obs-concept"},Ed={class:"obs-value"},Cd={class:"tile-footer"},Pd={key:7},Id={key:0,class:"no-observations"},Td={key:1},Ld={class:"clinical-notes-section-title",style:{"font-size":"var(--mahis-text-md)"}},Rd={class:"observation-list"},Od={class:"obs-concept"},Dd={class:"obs-value"},Md={class:"tile-footer"},Hd={key:8},$d={key:0,class:"no-observations"},Fd={key:1,class:"pm-grid"},Bd={key:0,class:"pm-card"},Vd={class:"pm-list"},zd={class:"pm-label"},Gd={class:"pm-value"},Ud={class:"pm-footer"},jd={key:1,class:"pm-card"},Yd={class:"pm-list"},Wd={class:"pm-label"},qd={class:"pm-value"},Kd={class:"pm-footer"},Xd={key:2,class:"no-observations"},Zd={key:9},Jd={key:0,class:"no-observations"},Qd={key:1,class:"pm-grid"},ep={class:"pm-card"},tp={class:"pm-list"},sp={class:"pm-label"},ip={class:"pm-value"},np={key:0,class:"pm-empty"},op={class:"pm-footer"},ap={class:"pm-card"},lp={class:"pm-list"},rp={class:"pm-label"},cp={class:"pm-value"},dp={key:0,class:"pm-empty"},pp={class:"pm-footer"},up={class:"pm-card"},mp={class:"pm-list"},gp={class:"pm-label"},vp={class:"pm-value"},yp={key:0,class:"pm-empty"},fp={class:"pm-footer"},bp={key:10},hp={key:0,class:"no-observations"},_p={key:1},kp={class:"clinical-notes-section-title",style:{"font-size":"var(--mahis-text-md)"}},Sp={class:"observation-list"},xp={class:"obs-concept"},wp={class:"obs-value"},Np={class:"tile-footer"},Ap={key:11},Ep={key:0,class:"no-observations"},Cp={key:1,class:"pm-grid"},Pp={class:"pm-card"},Ip={class:"pm-list"},Tp={class:"pm-label"},Lp={class:"pm-value"},Rp={key:0,class:"pm-empty"},Op={class:"pm-footer"},Dp={class:"pm-card-title"},Mp={class:"pm-list"},Hp={class:"pm-label"},$p={class:"pm-value"},Fp={key:0,class:"pm-empty"},Bp={class:"pm-footer"},Vp={key:4,class:"clinical-notes-placeholder"},uu=ls({__name:"PatientClinicalNotes",props:{soapierEditRoute:{}},setup(ae){const le=ae,oe=Xs(),{patient:X}=Zs(cs()),R=ie=>ie?.concept_name||ie?.concept_id||"Observation",H=ie=>["Complaints","Impression","Plan","Other"].includes(ie),V=ie=>["Investigations","Working Differential Diagnosis","Other"].includes(ie),de=ie=>["Past Surgical History","Social History","Family History","Summary","Management Plan","Other"].includes(ie),we=ie=>(ie?.series||[]).some(s=>Array.isArray(s?.data)&&s.data.length>0),Ie=ie=>(ie?.series||[]).filter(s=>Array.isArray(s?.data)&&s.data.length>0).length>1,Te=ie=>({chart:{toolbar:{show:!0},zoom:{enabled:!0},animations:{enabled:!1},parentHeightOffset:0},colors:ie?.colors||["#0ea5e9"],dataLabels:{enabled:!0},stroke:{curve:"smooth",width:3},markers:{size:4},grid:{borderColor:"#e5e7eb",strokeDashArray:0,padding:{left:8,right:12,top:0,bottom:0}},xaxis:{type:"category",labels:{show:!1,style:{fontSize:"10px",colors:"#64748b"}},tooltip:{enabled:!0}},yaxis:{labels:{style:{fontSize:"10px",colors:"#64748b"}}},legend:{show:!1},tooltip:{x:{show:!0}}}),{clinicalNotesView:ee,loadSoapierNotes:Me,surgicalNotesRecords:Ve,gyneacologyRecords:je,medicalInpatientRecords:Le,clinicalNotesLoading:U,gyneacologyLoading:ye,medicalInpatientLoading:fe,expandedClinicalTiles:te,toggleClinicalTile:He,clinicalNotesAllLoading:he,refreshAllClinicalNotes:$e,aetcClinicalTiles:pe,triageSummary:Ne,soapierSummary:F,monitoringChartSummary:ze,fluidBalanceSummary:Ge,primarySurveySummary:Ye,sampleHistorySummary:G,secondarySurveySummary:We,diagnosisSummary:Fe,investigationPlanSummary:Se,patientManagementSummary:ue,continuationSummary:qe,dispositionSummary:Ce,surgicalNotesBySection:Be,gyneacologyBySection:xt,medicalInpatientBySection:wt,surgicalPhysicalExam:Y,surgicalInitialManagement:Ke,surgicalPresenting:mt,surgicalPastMedicalHistoryItems:gt,surgicalReviewOfSystemsItems:Nt,surgicalReviewOfSystemsCols:z,surgicalPastSurgicalHistoryItems:Ae,surgicalFamilyHistoryItems:se,surgicalSocialHistoryItems:Xe,surgicalGynecologicalHistoryItems:at,medicalInpatientPresenting:D,medicalInpatientPhysicalExam:w,medicalInpatientExamZones:tt,medicalReviewOfSystemsItems:At,medicalReviewOfSystemsCols:vt,getObsDisplayValue:st,downloadClinicalNotesPdf:yt,setClinicalNotesView:Ze}=Ti();rs(()=>{Ze(ee.value)});const Et=ie=>{oe.push({path:le.soapierEditRoute,query:{editNote:String(ie)}})};return Js(()=>X.value?.observations,()=>{ee.value==="all"&&Me()}),(ie,s)=>(o(),a("div",Li,[ce(n(si),{class:"clinical-notes-card"},{default:et(()=>[ce(n(Qs),null,{default:et(()=>[e("div",Ri,[ce(ot,{name:"Download PDF",fill:"solid",class:"clinical-notes-btn",onClick:n(yt)},null,8,["onClick"]),ce(ot,{name:"Surgical Notes",fill:"clear",class:"clinical-notes-btn",onClick:s[0]||(s[0]=E=>n(Ze)("surgical"))}),ce(ot,{name:"Gyneacology",fill:"clear",class:"clinical-notes-btn",onClick:s[1]||(s[1]=E=>n(Ze)("gyneacology"))}),ce(ot,{name:"Medical Inpatient",fill:"clear",class:"clinical-notes-btn",onClick:s[2]||(s[2]=E=>n(Ze)("medical"))}),ce(ot,{name:"All",fill:"clear",class:"clinical-notes-btn",onClick:s[3]||(s[3]=E=>n(Ze)("all"))})]),ce(ki,{class:"clinical-notes-demographics"}),n(ee)==="surgical"?(o(),a("div",Oi,[s[53]||(s[53]=e("div",{class:"clinical-notes-list-header"},"Surgical Notes",-1)),n(U)?(o(),a("div",Di,"Loading surgical notes...")):n(Ve).length===0?(o(),a("div",Mi," No surgical notes found. ")):(o(),a("div",Hi,[(o(!0),a(k,null,x(n(Be),(E,$)=>(o(),a("div",{key:$,class:"clinical-notes-section-block surgical-section-block"},[e("div",$i,l($),1),$==="Physical Examination"?(o(),a("div",Fi,[e("div",Bi,[s[27]||(s[27]=e("div",{class:"pe-title"},"Physical Examination",-1)),e("div",Vi,[s[6]||(s[6]=e("span",{class:"pe-label"},"General Condition:",-1)),e("span",zi,l(n(Y).generalCondition||"N/A"),1)]),s[28]||(s[28]=e("div",{class:"pe-subtitle"},"Vitals",-1)),e("div",Gi,[e("div",Ui,[s[7]||(s[7]=e("span",{class:"pe-label"},"Temperature:",-1)),e("span",ji,l(n(Y).temperature||"N/A"),1)]),e("div",Yi,[s[8]||(s[8]=e("span",{class:"pe-label"},"Pulse Rate:",-1)),e("span",Wi,l(n(Y).pulseRate||"N/A"),1)]),e("div",qi,[s[9]||(s[9]=e("span",{class:"pe-label"},"Blood Pressure:",-1)),e("span",Ki,l(n(Y).bloodPressure||"N/A"),1)]),e("div",Xi,[s[10]||(s[10]=e("span",{class:"pe-label"},"Respiratory Rate:",-1)),e("span",Zi,l(n(Y).respiratoryRate||"N/A"),1)])]),e("div",Ji,[e("div",Qi,[s[11]||(s[11]=e("span",{class:"pe-label"},"Eyes:",-1)),e("span",en,l(n(Y).eyes||"N/A"),1)]),e("div",tn,[s[12]||(s[12]=e("span",{class:"pe-label"},"Mouth:",-1)),e("span",sn,l(n(Y).mouth||"N/A"),1)]),e("div",nn,[s[13]||(s[13]=e("span",{class:"pe-label"},"Neck:",-1)),e("span",on,l(n(Y).neck||"N/A"),1)])]),e("div",an,[s[14]||(s[14]=e("span",{class:"pe-label"},"Chest Examination:",-1)),e("span",ln,l(n(Y).chestExamination||"N/A"),1)]),e("div",rn,[s[15]||(s[15]=e("span",{class:"pe-label"},"Endocrine Examination:",-1)),e("span",cn,l(n(Y).endocrineExamination||"N/A"),1)]),e("div",dn,[s[16]||(s[16]=e("span",{class:"pe-label"},"Abdominal Examination:",-1)),e("span",pn,l(n(Y).abdominalExamination||"N/A"),1)]),s[29]||(s[29]=e("div",{class:"pe-divider"},null,-1)),s[30]||(s[30]=e("div",{class:"pe-subtitle"},"Glasgow Coma Scale (GCS)",-1)),e("div",un,[s[17]||(s[17]=e("span",{class:"pe-label"},"Motor Response:",-1)),e("span",mn,l(n(Y).motorResponse||"N/A"),1)]),e("div",gn,[s[18]||(s[18]=e("span",{class:"pe-label"},"Verbal Response:",-1)),e("span",vn,l(n(Y).verbalResponse||"N/A"),1)]),e("div",yn,[s[19]||(s[19]=e("span",{class:"pe-label"},"Eye Response:",-1)),e("span",fn,l(n(Y).eyeOpeningResponse||"N/A"),1)]),s[31]||(s[31]=e("div",{class:"pe-divider"},null,-1)),s[32]||(s[32]=e("div",{class:"pe-subtitle"},"Additional Examinations & Extremities",-1)),e("table",bn,[s[26]||(s[26]=e("thead",null,[e("tr",null,[e("th",null,"Additional Examinations"),e("th",null,"Extremities")])],-1)),e("tbody",null,[e("tr",null,[e("td",null,[s[20]||(s[20]=e("span",{class:"pe-label"},"Cranial Nerves:",-1)),e("span",hn,l(n(Y).cranialNerves||"N/A"),1)]),e("td",null,[s[21]||(s[21]=e("span",{class:"pe-label"},"Pulsations:",-1)),e("span",_n,l(n(Y).pulsations||"N/A"),1)])]),e("tr",null,[e("td",null,[s[22]||(s[22]=e("span",{class:"pe-label"},"Gross Motor:",-1)),e("span",kn,l(n(Y).grossMotor||"N/A"),1)]),e("td",null,[s[23]||(s[23]=e("span",{class:"pe-label"},"Rectal Examination:",-1)),e("span",Sn,l(n(Y).rectalExamination||"N/A"),1)])]),e("tr",null,[e("td",null,[s[24]||(s[24]=e("span",{class:"pe-label"},"Sensation:",-1)),e("span",xn,l(n(Y).sensation||"N/A"),1)]),e("td",null,[s[25]||(s[25]=e("span",{class:"pe-label"},"Extremities:",-1)),e("span",wn,l(n(Y).extremities||"N/A"),1)])])])])])])):$==="Initial Management"?(o(),a("div",Nn,[e("div",An,[s[36]||(s[36]=e("div",{class:"im-title"},"Initial Management",-1)),e("div",En,[e("div",Cn,[s[33]||(s[33]=e("span",{class:"im-label"},"Clerk Name:",-1)),e("span",Pn,l(n(Ke).clerkName||"N/A"),1)]),e("div",In,[s[34]||(s[34]=e("span",{class:"im-label"},"Designation:",-1)),e("span",Tn,l(n(Ke).designation||"N/A"),1)]),e("div",Ln,[s[35]||(s[35]=e("span",{class:"im-label"},"Signature:",-1)),e("span",Rn,l(n(Ke).signature||"N/A"),1)])])])])):$==="Presenting Complaints"?(o(),a("div",On,[e("div",Dn,[s[39]||(s[39]=e("div",{class:"pm-card-title"},"Presenting Complaints",-1)),s[40]||(s[40]=e("div",{class:"pm-card-divider"},null,-1)),e("div",Mn,[e("div",Hn,[s[37]||(s[37]=e("span",{class:"pc-label"},"Presenting Complaints:",-1)),e("span",$n,l(n(mt).complaints||"N/A"),1)]),e("div",Fn,[s[38]||(s[38]=e("span",{class:"pc-label"},"Presenting History:",-1)),e("span",Bn,l(n(mt).history||"N/A"),1)])])])])):$==="Past Medical History"?(o(),a("div",Vn,[e("div",zn,[s[41]||(s[41]=e("div",{class:"pm-card-title"},"Past Medical History",-1)),s[42]||(s[42]=e("div",{class:"pm-card-divider"},null,-1)),e("ul",Gn,[(o(!0),a(k,null,x(n(gt),(p,g)=>(o(),a("li",{key:g},[e("span",Un,l(p.title)+":",1),e("span",jn,l(p.value),1)]))),128)),n(gt).length===0?(o(),a("li",Yn,"No records.")):C("",!0)])])])):$==="Review of Systems"?(o(),a("div",Wn,[e("div",qn,[s[43]||(s[43]=e("div",{class:"pm-card-title"},"Review of Systems",-1)),s[44]||(s[44]=e("div",{class:"pm-card-divider"},null,-1)),e("div",Kn,[e("div",Xn,[(o(!0),a(k,null,x(n(z).left,(p,g)=>(o(),a("div",{key:`ros-l-${g}`,class:"ros-item"},[e("span",Zn,l(p.title)+":",1),e("span",Jn,l(p.value),1)]))),128))]),e("div",Qn,[(o(!0),a(k,null,x(n(z).right,(p,g)=>(o(),a("div",{key:`ros-r-${g}`,class:"ros-item"},[e("span",eo,l(p.title)+":",1),e("span",to,l(p.value),1)]))),128))])]),n(Nt).length===0?(o(),a("div",so,"No records.")):C("",!0)])])):$==="Past Surgical History"?(o(),a("div",io,[e("div",no,[s[45]||(s[45]=e("div",{class:"pm-card-title"},"Past Surgical History",-1)),s[46]||(s[46]=e("div",{class:"pm-card-divider"},null,-1)),e("ul",oo,[(o(!0),a(k,null,x(n(Ae),(p,g)=>(o(),a("li",{key:g},[e("span",ao,l(p.title)+":",1),e("span",lo,l(p.value),1)]))),128)),n(Ae).length===0?(o(),a("li",ro,"No records.")):C("",!0)])])])):$==="Family History"?(o(),a("div",co,[e("div",po,[s[47]||(s[47]=e("div",{class:"pm-card-title"},"Family History",-1)),s[48]||(s[48]=e("div",{class:"pm-card-divider"},null,-1)),e("ul",uo,[(o(!0),a(k,null,x(n(se),(p,g)=>(o(),a("li",{key:g},[e("span",mo,l(p.title)+":",1),e("span",go,l(p.value),1)]))),128)),n(se).length===0?(o(),a("li",vo,"No records.")):C("",!0)])])])):$==="Social History"?(o(),a("div",yo,[e("div",fo,[s[49]||(s[49]=e("div",{class:"pm-card-title"},"Social History",-1)),s[50]||(s[50]=e("div",{class:"pm-card-divider"},null,-1)),e("ul",bo,[(o(!0),a(k,null,x(n(Xe),(p,g)=>(o(),a("li",{key:g},[e("span",ho,l(p.title)+":",1),e("span",_o,l(p.value),1)]))),128)),n(Xe).length===0?(o(),a("li",ko,"No records.")):C("",!0)])])])):$==="Gynecological History"?(o(),a("div",So,[e("div",xo,[s[51]||(s[51]=e("div",{class:"pm-card-title"},"Gynecological History",-1)),s[52]||(s[52]=e("div",{class:"pm-card-divider"},null,-1)),e("ul",wo,[(o(!0),a(k,null,x(n(at),(p,g)=>(o(),a("li",{key:g},[e("span",No,l(p.title)+":",1),e("span",Ao,l(p.value),1)]))),128)),n(at).length===0?(o(),a("li",Eo," No records. ")):C("",!0)])])])):(o(),a("div",{key:9,class:Oe(["clinical-notes-section-items surgical-section-items",{"surgical-section-items--stacked":V($)}])},[(o(!0),a(k,null,x(E,(p,g)=>(o(),a("div",{key:g,class:"surgical-record"},[e("span",Co,l(R(p))+":",1),e("span",Po,l(n(st)(p)),1)]))),128))],2))]))),128))]))])):n(ee)==="gyneacology"?(o(),a("div",Io,[s[54]||(s[54]=e("div",{class:"clinical-notes-list-header"},"Gyneacology Ward",-1)),n(ye)?(o(),a("div",To," Loading gyneacology ward records... ")):n(je).length===0?(o(),a("div",Lo," No gyneacology ward records found. ")):(o(),a("div",Ro,[(o(!0),a(k,null,x(n(xt),(E,$)=>(o(),a("div",{key:$,class:"clinical-notes-section-block gyne-section-block"},[e("div",Oo,l($),1),e("div",{class:Oe(["clinical-notes-section-items gyne-section-items",{"gyne-section-items--wide":$==="General Examination","gyne-section-items--stacked":H($)}])},[(o(!0),a(k,null,x(E,(p,g)=>(o(),a("div",{key:g,class:"gyne-record"},[e("span",Do,l(R(p))+":",1),e("span",Mo,l(n(st)(p)),1)]))),128))],2)]))),128))]))])):n(ee)==="medical"?(o(),a("div",Ho,[s[129]||(s[129]=e("div",{class:"clinical-notes-list-header"},"Medical Inpatient",-1)),n(fe)?(o(),a("div",$o," Loading medical inpatient records... ")):n(Le).length===0?(o(),a("div",Fo," No medical inpatient records found. ")):(o(),a("div",Bo,[(o(!0),a(k,null,x(n(wt),(E,$)=>(o(),a("div",{key:$,class:"clinical-notes-section-block medical-section-block"},[e("div",Vo,l($),1),$==="Presenting Complaints"?(o(),a("div",zo,[e("div",Go,[s[55]||(s[55]=e("span",{class:"medical-record-label"},"Presenting Complaints:",-1)),e("span",Uo,l(n(D).complaints||"N/A"),1)]),e("div",jo,[s[56]||(s[56]=e("span",{class:"medical-record-label"},"Presenting History:",-1)),e("span",Yo,l(n(D).history||"N/A"),1)])])):$==="Review of Systems"?(o(),a("div",Wo,[e("div",qo,[e("div",Ko,[e("div",Xo,[(o(!0),a(k,null,x(n(vt).left,(p,g)=>(o(),a("div",{key:`mi-ros-l-${g}`,class:"ros-item"},[e("span",Zo,l(p.title)+":",1),e("span",Jo,l(p.value),1)]))),128))]),e("div",Qo,[(o(!0),a(k,null,x(n(vt).right,(p,g)=>(o(),a("div",{key:`mi-ros-r-${g}`,class:"ros-item"},[e("span",ea,l(p.title)+":",1),e("span",ta,l(p.value),1)]))),128))])]),n(At).length===0?(o(),a("div",sa,"No records.")):C("",!0)])])):$==="Physical Examination"?(o(),a("div",ia,[e("div",na,[e("div",oa,[s[57]||(s[57]=e("span",{class:"mipe-label"},"General condition:",-1)),e("span",aa,l(n(w).general||"N/A"),1)]),s[108]||(s[108]=e("div",{class:"mipe-subtitle"},"Vitals",-1)),e("div",la,[e("div",ra,[s[58]||(s[58]=e("span",{class:"mipe-label"},"Temperature:",-1)),e("span",ca,l(n(w).temperature||"N/A"),1)]),e("div",da,[s[59]||(s[59]=e("span",{class:"mipe-label"},"Pulse Rate:",-1)),e("span",pa,l(n(w).pulseRate||"N/A"),1)]),e("div",ua,[s[60]||(s[60]=e("span",{class:"mipe-label"},"Systolic:",-1)),e("span",ma,l(n(w).systolic||"N/A"),1)]),e("div",ga,[s[61]||(s[61]=e("span",{class:"mipe-label"},"Diastolic:",-1)),e("span",va,l(n(w).diastolic||"N/A"),1)]),e("div",ya,[s[62]||(s[62]=e("span",{class:"mipe-label"},"Respiratory Rate:",-1)),e("span",fa,l(n(w).respiratoryRate||"N/A"),1)]),e("div",ba,[s[63]||(s[63]=e("span",{class:"mipe-label"},"Oxygen Saturation:",-1)),e("span",ha,l(n(w).oxygenSaturation||"N/A"),1)])]),s[109]||(s[109]=e("div",{class:"mipe-divider"},null,-1)),s[110]||(s[110]=e("div",{class:"mipe-subtitle"},"Head and Neck",-1)),e("div",_a,[e("div",ka,[s[64]||(s[64]=e("span",{class:"mipe-label"},"Pupils Symmetrical:",-1)),e("span",Sa,l(n(w).pupilsSymmetrical||"N/A"),1)]),e("div",xa,[s[65]||(s[65]=e("span",{class:"mipe-label"},"Conjunctiva:",-1)),e("span",wa,l(n(w).conjunctiva||"N/A"),1)]),e("div",Na,[s[66]||(s[66]=e("span",{class:"mipe-label"},"Oral KS:",-1)),e("span",Aa,l(n(w).oralKs||"N/A"),1)]),e("div",Ea,[s[67]||(s[67]=e("span",{class:"mipe-label"},"Oral Candidiasis:",-1)),e("span",Ca,l(n(w).oralThrush||"N/A"),1)]),e("div",Pa,[s[68]||(s[68]=e("span",{class:"mipe-label"},"Lymphadenopathy:",-1)),e("span",Ia,l(n(w).lymphadenopathy||"N/A"),1)])]),n(w).headNeckOther?(o(),a("div",Ta,[s[69]||(s[69]=e("span",{class:"mipe-label"},"Other:",-1)),e("span",La,l(n(w).headNeckOther),1)])):C("",!0),s[111]||(s[111]=e("div",{class:"mipe-divider"},null,-1)),s[112]||(s[112]=e("div",{class:"mipe-subtitle"},"Chest",-1)),e("div",Ra,[e("div",Oa,[s[70]||(s[70]=e("span",{class:"mipe-label"},"Symmetrical Expansion:",-1)),e("span",Da,l(n(w).symmetricalExpansion||"N/A"),1)]),e("div",Ma,[s[71]||(s[71]=e("span",{class:"mipe-label"},"Symmetrical Expansion Description:",-1)),e("span",Ha,l(n(w).symmetricalExpansionDescription||"N/A"),1)])]),s[113]||(s[113]=e("div",{class:"mipe-divider"},null,-1)),s[114]||(s[114]=e("div",{class:"mipe-subtitle"},"Heart",-1)),e("div",$a,[e("div",Fa,[s[72]||(s[72]=e("span",{class:"mipe-label"},"Apex Beat:",-1)),e("span",Ba,l(n(w).apexBeat||"N/A"),1)]),e("div",Va,[s[73]||(s[73]=e("span",{class:"mipe-label"},"Thrill Heaves:",-1)),e("span",za,l(n(w).thrillHeaves||"N/A"),1)]),e("div",Ga,[s[74]||(s[74]=e("span",{class:"mipe-label"},"Auscultation (Heart):",-1)),e("span",Ua,l(n(w).auscultationHeart||"N/A"),1)])]),s[115]||(s[115]=e("div",{class:"mipe-divider"},null,-1)),s[116]||(s[116]=e("div",{class:"mipe-subtitle"},"Lungs",-1)),e("div",ja,[e("div",Ya,[s[75]||(s[75]=e("span",{class:"mipe-label"},"Lung Condition:",-1)),e("span",Wa,l(n(w).lungCondition||"N/A"),1)]),e("div",qa,[s[76]||(s[76]=e("span",{class:"mipe-label"},"Lung Position:",-1)),e("span",Ka,l(n(w).lungPosition||"N/A"),1)])]),s[117]||(s[117]=e("div",{class:"mipe-divider"},null,-1)),s[118]||(s[118]=e("div",{class:"mipe-subtitle"},"Abdomen",-1)),e("div",Xa,[e("div",Za,[s[77]||(s[77]=e("span",{class:"mipe-label"},"Region:",-1)),e("span",Ja,l(n(w).abdomenRegion||"N/A"),1)]),e("div",Qa,[s[78]||(s[78]=e("span",{class:"mipe-label"},"Inspection:",-1)),e("span",el,l(n(w).abdomenInspection||"N/A"),1)])]),e("div",tl,[e("div",sl,[s[79]||(s[79]=e("span",{class:"mipe-label"},"Light Palpation:",-1)),e("span",il,l(n(w).abdomenLightPalpation||"N/A"),1)]),e("div",nl,[s[80]||(s[80]=e("span",{class:"mipe-label"},"Deep Palpation:",-1)),e("span",ol,l(n(w).abdomenDeepPalpation||"N/A"),1)])]),e("div",al,[e("div",ll,[s[81]||(s[81]=e("span",{class:"mipe-label"},"Auscultation:",-1)),e("span",rl,l(n(w).abdomenAuscultation||"N/A"),1)]),e("div",cl,[s[82]||(s[82]=e("span",{class:"mipe-label"},"Shifting Dullness:",-1)),e("span",dl,l(n(w).abdomenShiftingDullness||"N/A"),1)]),e("div",pl,[s[83]||(s[83]=e("span",{class:"mipe-label"},"Fluid Thrill:",-1)),e("span",ul,l(n(w).abdomenFluidThrill||"N/A"),1)])]),n(tt).abdomen.length?(o(),a("div",ml,[(o(!0),a(k,null,x(n(tt).abdomen,(p,g)=>(o(),a("div",{class:"mipe-zone",key:`mi-abd-${g}`},[e("div",gl,l(p.zone),1),(o(!0),a(k,null,x(p.findings,(j,xe)=>(o(),a("div",{class:"mipe-line",key:`mi-abd-${g}-${xe}`},[e("span",vl,l(j.title)+":",1),e("span",yl,l(j.value),1)]))),128))]))),128))])):C("",!0),n(tt).respiratory.length?(o(),a("div",fl,[s[84]||(s[84]=e("div",{class:"mipe-divider"},null,-1)),s[85]||(s[85]=e("div",{class:"mipe-subtitle"},"Respiratory Examination",-1)),e("div",bl,[(o(!0),a(k,null,x(n(tt).respiratory,(p,g)=>(o(),a("div",{class:"mipe-zone",key:`mi-resp-${g}`},[e("div",hl,l(p.zone),1),(o(!0),a(k,null,x(p.findings,(j,xe)=>(o(),a("div",{class:"mipe-line",key:`mi-resp-${g}-${xe}`},[e("span",_l,l(j.title)+":",1),e("span",kl,l(j.value),1)]))),128))]))),128))])])):C("",!0),s[119]||(s[119]=e("div",{class:"mipe-divider"},null,-1)),s[120]||(s[120]=e("div",{class:"mipe-subtitle"},"Extremities",-1)),e("div",Sl,[s[86]||(s[86]=e("span",{class:"mipe-label"},"Oedema:",-1)),e("span",xl,l(n(w).oedema||"N/A"),1)]),s[121]||(s[121]=e("div",{class:"mipe-divider"},null,-1)),s[122]||(s[122]=e("div",{class:"mipe-subtitle"},"Skin",-1)),e("div",wl,[e("div",Nl,[s[87]||(s[87]=e("span",{class:"mipe-label"},"Skin Rash:",-1)),e("span",Al,l(n(w).skinRash||"N/A"),1)]),e("div",El,[s[88]||(s[88]=e("span",{class:"mipe-label"},"Herpes Zoster Scar:",-1)),e("span",Cl,l(n(w).herpesScar||"N/A"),1)])]),s[123]||(s[123]=e("div",{class:"mipe-divider"},null,-1)),s[124]||(s[124]=e("div",{class:"mipe-subtitle"},"Neurological Examination",-1)),e("div",Pl,[s[89]||(s[89]=e("span",{class:"mipe-label"},"Neck Stiffness:",-1)),e("span",Il,l(n(w).neckStiffness||"N/A"),1)]),s[125]||(s[125]=e("div",{class:"mipe-divider"},null,-1)),s[126]||(s[126]=e("div",{class:"mipe-subtitle"},"Glasgow Coma Scale (GCS)",-1)),e("div",Tl,[e("div",Ll,[s[90]||(s[90]=e("span",{class:"mipe-label"},"Eye Opening Response:",-1)),e("span",Rl,l(n(w).eyeOpeningResponse||"N/A"),1)]),e("div",Ol,[s[91]||(s[91]=e("span",{class:"mipe-label"},"Verbal Response:",-1)),e("span",Dl,l(n(w).verbalResponse||"N/A"),1)]),e("div",Ml,[s[92]||(s[92]=e("span",{class:"mipe-label"},"Motor Response:",-1)),e("span",Hl,l(n(w).motorResponse||"N/A"),1)])]),s[127]||(s[127]=e("div",{class:"mipe-divider"},null,-1)),s[128]||(s[128]=e("div",{class:"mipe-subtitle"},"Cranial and Peripheral Nerves",-1)),e("table",$l,[s[107]||(s[107]=e("thead",null,[e("tr",null,[e("th",null,"Cranial Nerves"),e("th",null,"Peripheral Nerves")])],-1)),e("tbody",null,[e("tr",null,[e("td",null,[s[93]||(s[93]=e("span",{class:"pe-label"},"Pupil:",-1)),e("span",Fl,l(n(w).cnPupil||"N/A"),1)]),e("td",null,[s[94]||(s[94]=e("span",{class:"pe-label"},"Power:",-1)),e("span",Bl,l(n(w).pnPower||"N/A"),1)])]),e("tr",null,[e("td",null,[s[95]||(s[95]=e("span",{class:"pe-label"},"Visual Field/Acuity:",-1)),e("span",Vl,l(n(w).cnVisualField||"N/A"),1)]),e("td",null,[s[96]||(s[96]=e("span",{class:"pe-label"},"Tone:",-1)),e("span",zl,l(n(w).pnTone||"N/A"),1)])]),e("tr",null,[e("td",null,[s[97]||(s[97]=e("span",{class:"pe-label"},"Eye Movements/Nystagmus:",-1)),e("span",Gl,l(n(w).cnEyeMovements||"N/A"),1)]),e("td",null,[s[98]||(s[98]=e("span",{class:"pe-label"},"Reflexes:",-1)),e("span",Ul,l(n(w).pnReflexes||"N/A"),1)])]),e("tr",null,[e("td",null,[s[99]||(s[99]=e("span",{class:"pe-label"},"Facial Movements/Sensation:",-1)),e("span",jl,l(n(w).cnFacial||"N/A"),1)]),e("td",null,[s[100]||(s[100]=e("span",{class:"pe-label"},"Plantars:",-1)),e("span",Yl,l(n(w).pnPlantars||"N/A"),1)])]),e("tr",null,[e("td",null,[s[101]||(s[101]=e("span",{class:"pe-label"},"Hearing:",-1)),e("span",Wl,l(n(w).cnHearing||"N/A"),1)]),e("td",null,[s[102]||(s[102]=e("span",{class:"pe-label"},"Sensation:",-1)),e("span",ql,l(n(w).pnSensation||"N/A"),1)])]),e("tr",null,[e("td",null,[s[103]||(s[103]=e("span",{class:"pe-label"},"Tongue Movement/Tastes:",-1)),e("span",Kl,l(n(w).cnTongue||"N/A"),1)]),e("td",null,[s[104]||(s[104]=e("span",{class:"pe-label"},"Coordination:",-1)),e("span",Xl,l(n(w).pnCoordination||"N/A"),1)])]),e("tr",null,[e("td",null,[s[105]||(s[105]=e("span",{class:"pe-label"},"Cough/Gag Reflex:",-1)),e("span",Zl,l(n(w).cnCoughGag||"N/A"),1)]),s[106]||(s[106]=e("td",null,null,-1))])])])])])):(o(),a("div",{key:3,class:Oe(["clinical-notes-section-items medical-section-items",{"medical-section-items--stacked":de($)}])},[(o(!0),a(k,null,x(E,(p,g)=>(o(),a("div",{key:g,class:"medical-record"},[e("span",Jl,l(R(p))+":",1),e("span",Ql,l(n(st)(p)),1)]))),128))],2))]))),128))]))])):n(ee)==="all"?(o(),a("div",er,[e("div",tr,[e("header",sr,[s[130]||(s[130]=e("div",null,[e("h2",{class:"title"},"Clinical Health Card"),e("p",{class:"subtitle"},"Complete timeline of patient's clinical review and outcomes.")],-1)),e("div",ir,[ce(n(ei),{fill:"clear",size:"small",class:"refresh-btn",disabled:n(he),onClick:n($e),title:"Refresh Health Card"},{default:et(()=>[ce(n(dt),{icon:n(fi),slot:"icon-only",class:Oe({"spin-anim":n(he)})},null,8,["icon","class"])]),_:1},8,["disabled","onClick"])])]),n(he)?(o(),a("div",nr,[(o(),a(k,null,x(3,E=>e("div",{class:"skeleton-card",key:"skel-"+E},[...s[131]||(s[131]=[e("div",{class:"skeleton-header"},[e("div",{class:"skeleton-icon shimmer"}),e("div",{class:"skeleton-text-wrapper"},[e("div",{class:"skeleton-title shimmer"}),e("div",{class:"skeleton-subtitle shimmer"})])],-1)])])),64))])):n(pe).length?(o(),a("div",lr,[(o(!0),a(k,null,x(n(pe),(E,$)=>(o(),a("div",{key:E.id,class:Oe(["encounter-tile",{"is-expanded":n(te)[E.id]}]),onClick:p=>n(He)(E.id),style:pt({animationDelay:$*.05+"s"})},[e("div",{class:Oe(["tile-header",{"header-expanded":n(te)[E.id]}])},[e("div",{class:"tile-icon-wrapper",style:pt({backgroundColor:n(te)[E.id]?E.color:E.color+"15",color:n(te)[E.id]?"#fff":E.color})},[ce(n(dt),{icon:E.icon,class:"tile-icon"},null,8,["icon"])],4),e("div",cr,[e("h4",dr,l(E.title),1)]),ce(n(dt),{icon:n(bi),class:Oe(["expand-icon",{expanded:n(te)[E.id]}])},null,8,["icon","class"])],2),e("div",{class:Oe(["tile-body",{"body-expanded":n(te)[E.id]}])},[e("div",{class:"tile-body-inner",onClick:s[5]||(s[5]=ti(()=>{},["stop"]))},[E.id==="triage"?(o(),a("div",pr,[n(Ne)?(o(),a("div",mr,[e("div",gr,[s[135]||(s[135]=e("span",{class:"triage-summary-letter"},"A.",-1)),e("p",vr,[s[134]||(s[134]=e("strong",null,"Presenting Complaints:",-1)),e("span",null,l(n(Ne).presentingComplaints),1)])]),e("div",yr,[s[137]||(s[137]=e("span",{class:"triage-summary-letter"},"B.",-1)),e("p",fr,[s[136]||(s[136]=e("strong",null,"Vital Signs:",-1)),e("span",null,l(n(Ne).vitalSigns),1)])]),e("div",br,[s[139]||(s[139]=e("span",{class:"triage-summary-letter"},"C.",-1)),e("p",hr,[s[138]||(s[138]=e("strong",null,"Triage Category:",-1)),e("span",null,l(n(Ne).triageCategory),1)])]),e("div",_r,[s[141]||(s[141]=e("span",{class:"triage-summary-letter"},"D.",-1)),e("p",kr,[s[140]||(s[140]=e("strong",null,"Patient Care Area:",-1)),e("span",null,l(n(Ne).patientCareArea),1)])]),e("p",Sr,l(n(Ne).createdByLine),1)])):(o(),a("div",ur,"No triage information found."))])):E.id==="soapier"?(o(),a("div",xr,[n(F)?(o(),a("div",Nr,[e("div",Ar,[e("div",Er,[s[142]||(s[142]=e("div",{class:"soapier-card-title"},"Subjective",-1)),s[143]||(s[143]=e("div",{class:"soapier-card-divider"},null,-1)),e("div",Cr,l(n(F).subjective||"N/A"),1)]),e("div",Pr,[s[146]||(s[146]=e("div",{class:"soapier-card-title"},"Objective",-1)),s[147]||(s[147]=e("div",{class:"soapier-card-divider"},null,-1)),e("div",Ir,[e("div",Tr,[s[144]||(s[144]=e("div",{class:"soapier-block-title"},"Objective",-1)),e("div",Lr,l(n(F).objective||"N/A"),1)]),e("div",Rr,[s[145]||(s[145]=e("div",{class:"soapier-block-title"},"Vital Signs",-1)),e("div",Or,l(n(F).vitalSigns||"N/A"),1)])])]),e("div",Dr,[s[150]||(s[150]=e("div",{class:"soapier-card-title"},"Assessment",-1)),s[151]||(s[151]=e("div",{class:"soapier-card-divider"},null,-1)),e("div",Mr,[n(F).nursingDiagnoses?(o(),a("div",Hr,[s[148]||(s[148]=e("div",{class:"soapier-block-title"},"NANDA nursing diagnosis",-1)),e("div",$r,l(n(F).nursingDiagnoses),1)])):C("",!0),n(F).nursingDiagnoses?(o(),a("div",Fr,[s[149]||(s[149]=e("div",{class:"soapier-block-title"},"Assessment",-1)),e("div",Br,l(n(F).assessment||"N/A"),1)])):(o(),a(k,{key:2},[De(l(n(F).assessment||"N/A"),1)],64))])]),e("div",Vr,[s[152]||(s[152]=e("div",{class:"soapier-card-title"},"Plan",-1)),s[153]||(s[153]=e("div",{class:"soapier-card-divider"},null,-1)),e("div",zr,l(n(F).plan||"N/A"),1)]),e("div",Gr,[s[156]||(s[156]=e("div",{class:"soapier-card-title"},"Intervention / Implementation",-1)),s[157]||(s[157]=e("div",{class:"soapier-card-divider"},null,-1)),e("div",Ur,[e("div",jr,[s[154]||(s[154]=e("div",{class:"soapier-block-title"},"Non‑Pharmacological",-1)),e("div",Yr,[n(F).nonPharmacological&&n(F).nonPharmacological!=="N/A"?(o(!0),a(k,{key:0},x(n(F).nonPharmacological.split(/\n|\s*\|\s*/).filter(Boolean),(p,g)=>(o(),a("div",{key:"np-all-"+g},l(p),1))),128)):(o(),a(k,{key:1},[De("N/A")],64))])]),e("div",Wr,[s[155]||(s[155]=e("div",{class:"soapier-block-title"},"Medications",-1)),e("div",qr,l(n(F).medications||"N/A"),1)])])]),e("div",Kr,[s[158]||(s[158]=e("div",{class:"soapier-card-title"},"Evaluation",-1)),s[159]||(s[159]=e("div",{class:"soapier-card-divider"},null,-1)),e("div",Xr,l(n(F).evaluation||"N/A"),1)]),e("div",Zr,[s[160]||(s[160]=e("div",{class:"soapier-card-title"},"Replan",-1)),s[161]||(s[161]=e("div",{class:"soapier-card-divider"},null,-1)),e("div",Jr,l(n(F).replan||"N/A"),1)])]),e("div",Qr,[ae.soapierEditRoute&&n(F).editableNoteId?(o(),ut(ot,{key:0,name:"Edit",fill:"outline",iconSlot:"start",icon:n(hi),"onClicked:btn":s[4]||(s[4]=p=>Et(n(F).editableNoteId))},null,8,["icon"])):C("",!0),e("span",null,l(n(F).createdByLine),1)])])):(o(),a("div",wr,"No SOAPIER notes found."))])):E.id==="monitoring_chart"?(o(),a("div",ec,[n(ze)?(o(),a("div",sc,[(o(!0),a(k,null,x(n(ze).charts,p=>(o(),a("div",{key:p.key,class:"monitoring-chart-card"},[e("div",ic,l(p.title),1),s[162]||(s[162]=e("div",{class:"monitoring-chart-divider"},null,-1)),we(p)?(o(),a("div",nc,[n(te)[E.id]?(o(),ut(n(ci),{key:`${E.id}-${p.key}`,width:"100%",height:"160",type:"line",options:Te(p),series:p.series},null,8,["options","series"])):C("",!0)])):C("",!0),Ie(p)?(o(),a("div",oc,[(o(!0),a(k,null,x(p.series,(g,j)=>(o(),a("span",{key:`${p.key}-${g.name}`,class:"monitoring-chart-legend-item"},[e("span",{class:"monitoring-chart-legend-marker",style:pt({color:p.colors?.[j]||"#0ea5e9"}),"aria-hidden":"true"}," ● ",4),e("span",null,l(g.name),1)]))),128))])):C("",!0),we(p)?C("",!0):(o(),a("div",ac," No chartable records. "))]))),128))])):(o(),a("div",tc," No monitoring chart records found. "))])):E.id==="fluid_balance"?(o(),a("div",lc,[n(Ge)?(o(),a("div",cc,[(o(!0),a(k,null,x(n(Ge).entries,p=>(o(),a("div",{key:p.id,class:"fluid-balance-card"},[e("div",dc,[e("div",null,[e("div",pc,l(p.entryDate||"Date not recorded"),1),e("div",uc,l(p.entryTime||"Time not recorded"),1)]),e("div",{class:Oe(["fluid-balance-badge",{"fluid-balance-badge--alert":Math.abs(p.balance)>1e3}])},l(p.balanceLabel),3)]),e("div",mc,[e("div",gc,[s[163]||(s[163]=e("div",{class:"fluid-balance-section-title"},"Intake",-1)),e("ul",vc,[(o(!0),a(k,null,x(p.intake,g=>(o(),a("li",{key:`intake-${g.title}`},[e("span",null,l(g.title)+":",1),De(" "+l(g.value),1)]))),128)),p.intake.length===0?(o(),a("li",yc,"No intake recorded.")):C("",!0)])]),e("div",fc,[s[164]||(s[164]=e("div",{class:"fluid-balance-section-title"},"Output",-1)),e("ul",bc,[(o(!0),a(k,null,x(p.output,g=>(o(),a("li",{key:`output-${g.title}`},[e("span",null,l(g.title)+":",1),De(" "+l(g.value),1)]))),128)),p.output.length===0?(o(),a("li",hc,"No output recorded.")):C("",!0)])]),e("div",_c,[s[165]||(s[165]=e("div",{class:"fluid-balance-section-title"},"Stool / Lab",-1)),e("ul",kc,[(o(!0),a(k,null,x(p.stool,g=>(o(),a("li",{key:`stool-${g.title}`},[e("span",null,l(g.title)+":",1),De(" "+l(g.value),1)]))),128)),p.stool.length===0?(o(),a("li",Sc,"No stool details recorded.")):C("",!0)])]),e("div",xc,[s[170]||(s[170]=e("div",{class:"fluid-balance-section-title"},"Summary",-1)),e("ul",wc,[e("li",null,[s[166]||(s[166]=e("span",null,"Total Intake:",-1)),De(" "+l(p.totalIntake)+" mL",1)]),e("li",null,[s[167]||(s[167]=e("span",null,"Total Output:",-1)),De(" "+l(p.totalOutput)+" mL",1)]),e("li",null,[s[168]||(s[168]=e("span",null,"24-hour Balance:",-1)),De(" "+l(p.balanceLabel),1)]),p.comments?(o(),a("li",Nc,[s[169]||(s[169]=e("span",null,"Notes:",-1)),De(" "+l(p.comments),1)])):C("",!0)])])])]))),128))])):(o(),a("div",rc," No fluid balance and stool monitoring records found. "))])):E.id==="primary_survey"?(o(),a("div",Ac,[n(Ye)?(o(),a("div",Cc,[e("div",Pc,[(o(!0),a(k,null,x(n(Ye).sections,(p,g)=>(o(),a("div",{key:g,class:"clinical-notes-section-block"},[e("div",Ic,l(g),1),e("ul",Tc,[(o(!0),a(k,null,x(p,(j,xe)=>(o(),a("li",{key:xe,class:"observation-row"},[e("span",Lc,l(j.title),1),e("span",Rc,l(j.value),1)]))),128))])]))),128))]),e("div",Oc,l(n(Ye).createdByLine),1)])):(o(),a("div",Ec," No primary survey records found. "))])):E.id==="sample_history"?(o(),a("div",Dc,[n(G)?(o(),a("div",Hc,[e("div",$c,[s[171]||(s[171]=e("div",{class:"sample-card-title"},"Symptoms - Presenting Complaints",-1)),s[172]||(s[172]=e("div",{class:"sample-card-divider"},null,-1)),e("ul",Fc,[(o(!0),a(k,null,x(n(G).cards.symptoms.items,(p,g)=>(o(),a("li",{key:g},[e("span",Bc,l(p.title)+":",1),e("span",Vc,l(p.value),1)]))),128)),n(G).cards.symptoms.items.length===0?(o(),a("li",zc," No records. ")):C("",!0)]),e("div",Gc,l(n(G).cards.symptoms.createdByLine),1)]),e("div",Uc,[s[173]||(s[173]=e("div",{class:"sample-card-title"},"Events",-1)),s[174]||(s[174]=e("div",{class:"sample-card-divider"},null,-1)),e("ul",jc,[(o(!0),a(k,null,x(n(G).cards.events.items,(p,g)=>(o(),a("li",{key:g},[e("span",Yc,l(p.title)+":",1),e("span",Wc,l(p.value),1)]))),128)),n(G).cards.events.items.length===0?(o(),a("li",qc," No records. ")):C("",!0)]),e("div",Kc,l(n(G).cards.events.createdByLine),1)]),e("div",Xc,[s[175]||(s[175]=e("div",{class:"sample-card-title"},"Allergies",-1)),s[176]||(s[176]=e("div",{class:"sample-card-divider"},null,-1)),e("ul",Zc,[(o(!0),a(k,null,x(n(G).cards.allergies.items,(p,g)=>(o(),a("li",{key:g},[e("span",Jc,l(p.title)+":",1),e("span",Qc,l(p.value),1)]))),128)),n(G).cards.allergies.items.length===0?(o(),a("li",ed," No records. ")):C("",!0)]),e("div",td,l(n(G).cards.allergies.createdByLine),1)]),e("div",sd,[s[177]||(s[177]=e("div",{class:"sample-card-title"},"Medications",-1)),s[178]||(s[178]=e("div",{class:"sample-card-divider"},null,-1)),e("ul",id,[(o(!0),a(k,null,x(n(G).cards.medications.items,(p,g)=>(o(),a("li",{key:g},[e("span",nd,l(p.title)+":",1),e("span",od,l(p.value),1)]))),128)),n(G).cards.medications.items.length===0?(o(),a("li",ad," No records. ")):C("",!0)]),e("div",ld,l(n(G).cards.medications.createdByLine),1)]),e("div",rd,[s[179]||(s[179]=e("div",{class:"sample-card-title"},"Prior/Existing Conditions",-1)),s[180]||(s[180]=e("div",{class:"sample-card-divider"},null,-1)),e("ul",cd,[(o(!0),a(k,null,x(n(G).cards.priorConditions.items,(p,g)=>(o(),a("li",{key:g},[e("span",dd,l(p.title)+":",1),e("span",pd,l(p.value),1)]))),128)),n(G).cards.priorConditions.items.length===0?(o(),a("li",ud," No records. ")):C("",!0)]),e("div",md,l(n(G).cards.priorConditions.createdByLine),1)]),e("div",gd,[s[181]||(s[181]=e("div",{class:"sample-card-title"},"Last Meal",-1)),s[182]||(s[182]=e("div",{class:"sample-card-divider"},null,-1)),e("ul",vd,[(o(!0),a(k,null,x(n(G).cards.lastMeal.items,(p,g)=>(o(),a("li",{key:g},[e("span",yd,l(p.title)+":",1),e("span",fd,l(p.value),1)]))),128)),n(G).cards.lastMeal.items.length===0?(o(),a("li",bd," No records. ")):C("",!0)]),e("div",hd,l(n(G).cards.lastMeal.createdByLine),1)])])):(o(),a("div",Mc," No SAMPLE history records found. "))])):E.id==="secondary_survey"?(o(),a("div",_d,[n(We)?(o(),a("div",Sd,[e("div",xd,[(o(!0),a(k,null,x(n(We).sections,(p,g)=>(o(),a("div",{key:g,class:"clinical-notes-section-block"},[e("div",wd,l(g),1),e("ul",Nd,[(o(!0),a(k,null,x(p,(j,xe)=>(o(),a("li",{key:xe,class:"observation-row"},[e("span",Ad,l(j.title),1),e("span",Ed,l(j.value),1)]))),128))])]))),128))]),e("div",Cd,l(n(We).createdByLine),1)])):(o(),a("div",kd," No secondary survey records found. "))])):E.id==="diagnosis"?(o(),a("div",Pd,[n(Fe)?(o(),a("div",Td,[(o(!0),a(k,null,x(n(Fe).sections,(p,g)=>(o(),a("div",{key:g,class:"clinical-notes-section-block"},[e("div",Ld,l(g),1),e("ul",Rd,[(o(!0),a(k,null,x(p,(j,xe)=>(o(),a("li",{key:xe,class:"observation-row"},[e("span",Od,l(j.title),1),e("span",Dd,l(j.value),1)]))),128))])]))),128)),e("div",Md,l(n(Fe).createdByLine),1)])):(o(),a("div",Id," No diagnosis records found. "))])):E.id==="investigations"?(o(),a("div",Hd,[ce(Si,{record:n(X),"selected-visit-only":""},null,8,["record"]),n(Se)?(o(),a("div",Fd,[n(Se).cards.labOrdersPlan.items.length?(o(),a("div",Bd,[s[183]||(s[183]=e("div",{class:"pm-card-title"},"Lab Orders Plan",-1)),s[184]||(s[184]=e("div",{class:"pm-card-divider"},null,-1)),e("ul",Vd,[(o(!0),a(k,null,x(n(Se).cards.labOrdersPlan.items,(p,g)=>(o(),a("li",{key:g},[e("span",zd,l(p.title)+":",1),e("span",Gd,l(p.value),1)]))),128))]),e("div",Ud,l(n(Se).cards.labOrdersPlan.createdByLine),1)])):C("",!0),n(Se).cards.bedsidePlan.items.length?(o(),a("div",jd,[s[185]||(s[185]=e("div",{class:"pm-card-title"},"Bedside Investigation Plan",-1)),s[186]||(s[186]=e("div",{class:"pm-card-divider"},null,-1)),e("ul",Yd,[(o(!0),a(k,null,x(n(Se).cards.bedsidePlan.items,(p,g)=>(o(),a("li",{key:g},[e("span",Wd,l(p.title)+":",1),e("span",qd,l(p.value),1)]))),128))]),e("div",Kd,l(n(Se).cards.bedsidePlan.createdByLine),1)])):C("",!0),!n(Se).cards.labOrdersPlan.items.length&&!n(Se).cards.bedsidePlan.items.length?(o(),a("div",Xd," No findings recorded. ")):C("",!0)])):(o(),a("div",$d," No laboratory or bedside investigation plans recorded. "))])):E.id==="patient_management"?(o(),a("div",Zd,[n(ue)?(o(),a("div",Qd,[e("div",ep,[s[187]||(s[187]=e("div",{class:"pm-card-title"},"Non‑Pharmacological",-1)),s[188]||(s[188]=e("div",{class:"pm-card-divider"},null,-1)),e("ul",tp,[(o(!0),a(k,null,x(n(ue).cards.nonPharmacological.items,(p,g)=>(o(),a("li",{key:g},[e("span",sp,l(p.title)+":",1),e("span",ip,l(p.value),1)]))),128)),n(ue).cards.nonPharmacological.items.length===0?(o(),a("li",np," No records. ")):C("",!0)]),e("div",op,l(n(ue).cards.nonPharmacological.createdByLine),1)]),e("div",ap,[s[189]||(s[189]=e("div",{class:"pm-card-title"},"Patient Care Area",-1)),s[190]||(s[190]=e("div",{class:"pm-card-divider"},null,-1)),e("ul",lp,[(o(!0),a(k,null,x(n(ue).cards.patientCareArea.items,(p,g)=>(o(),a("li",{key:g},[e("span",rp,l(p.title)+":",1),e("span",cp,l(p.value),1)]))),128)),n(ue).cards.patientCareArea.items.length===0?(o(),a("li",dp," No records. ")):C("",!0)]),e("div",pp,l(n(ue).cards.patientCareArea.createdByLine),1)]),e("div",up,[s[191]||(s[191]=e("div",{class:"pm-card-title"},"Medications",-1)),s[192]||(s[192]=e("div",{class:"pm-card-divider"},null,-1)),e("ul",mp,[(o(!0),a(k,null,x(n(ue).cards.medications.items,(p,g)=>(o(),a("li",{key:g},[e("span",gp,l(p.title)+":",1),e("span",vp,l(p.value),1)]))),128)),n(ue).cards.medications.items.length===0?(o(),a("li",yp," No records. ")):C("",!0)]),e("div",fp,l(n(ue).cards.medications.createdByLine),1)])])):(o(),a("div",Jd," No patient management plan records found. "))])):E.id==="continuation"?(o(),a("div",bp,[n(qe)?(o(),a("div",_p,[(o(!0),a(k,null,x(n(qe).sections,(p,g)=>(o(),a("div",{key:g,class:"clinical-notes-section-block"},[e("div",kp,l(g),1),e("ul",Sp,[(o(!0),a(k,null,x(p,(j,xe)=>(o(),a("li",{key:xe,class:"observation-row"},[e("span",xp,l(j.title),1),e("span",wp,l(j.value),1)]))),128))])]))),128)),e("div",Np,l(n(qe).createdByLine),1)])):(o(),a("div",hp," No continuation notes found. "))])):E.id==="disposition"?(o(),a("div",Ap,[n(Ce)?(o(),a("div",Cp,[e("div",Pp,[s[193]||(s[193]=e("div",{class:"pm-card-title"},"Awaiting Specialty",-1)),s[194]||(s[194]=e("div",{class:"pm-card-divider"},null,-1)),e("ul",Ip,[(o(!0),a(k,null,x(n(Ce).cards.awaitingSpecialty.items,(p,g)=>(o(),a("li",{key:g},[e("span",Tp,l(p.title)+":",1),e("span",Lp,l(p.value),1)]))),128)),n(Ce).cards.awaitingSpecialty.items.length===0?(o(),a("li",Rp," No records. ")):C("",!0)]),e("div",Op,l(n(Ce).cards.awaitingSpecialty.createdByLine),1)]),(o(!0),a(k,null,x(n(Ce).otherCards,p=>(o(),a("div",{key:p.key,class:"pm-card"},[e("div",Dp,l(p.title),1),s[195]||(s[195]=e("div",{class:"pm-card-divider"},null,-1)),e("ul",Mp,[(o(!0),a(k,null,x(p.items,(g,j)=>(o(),a("li",{key:j},[e("span",Hp,l(g.title)+":",1),e("span",$p,l(g.value),1)]))),128)),p.items.length===0?(o(),a("li",Fp,"No records.")):C("",!0)]),e("div",Bp,l(p.createdByLine),1)]))),128))])):(o(),a("div",Ep," No disposition notes found. "))])):C("",!0)])],2)],14,rr))),128))])):(o(),a("div",or,[e("div",ar,[ce(n(dt),{icon:n(Ht),class:"empty-icon"},null,8,["icon"])]),s[132]||(s[132]=e("h3",null,"No Clinical Records Found",-1)),s[133]||(s[133]=e("p",null,"The clinical review workflow has not been started or saved yet.",-1))]))])])):(o(),a("div",Vp,"Clinical notes records will appear here."))]),_:1})]),_:1})]))}}),os={Weight:["Weight (kg)","Weight"],"Height (cm)":["Height (cm)","Height"],Temperature:["Temperature (c)","Temperature"],Pulse:["Pulse","Pulse Rate","Pulse rate"],Systolic:["Systolic blood pressure","Systolic"],Diastolic:["Diastolic blood pressure","Diastolic"],"Respiratory rate":["Respiratory rate","Respiratory Rate"]},ds=ae=>{const le=`${ae??""}`.trim();return Date.parse(le)||Date.parse(le.replace(" ","T").replace(/ ?([+-]\d\d)(\d\d)$/,"$1:$2"))||0},zp=ae=>{const le=ae?.value_numeric??ae?.value_text;if(le==null||`${le}`.trim()==="")return;const oe=Number(le);return Number.isFinite(oe)?oe:void 0},mu=(ae,le=()=>!0)=>{let oe;const X=R=>{if(R){if(`${R.concept_name??""}`.trim().toLowerCase()==="blood glucose"&&!Number(R.voided)){const V=`${R.value_text??R.value_numeric??""}`.trim().match(/^([\d.]+)\s*(.*)$/);if(V){const de=ds(R.obs_datetime);(!oe||de>oe.at)&&(oe={at:de,value:V[1],unit:V[2]||"mmol/l"})}}(R.children||R.child||R.groupMembers||[]).forEach(X)}};return(ae?.observations||[]).forEach(R=>(R?.obs||[]).filter(le).forEach(X)),oe?{value:oe.value,unit:oe.unit}:void 0},gu=(ae,le=()=>!0)=>{const oe=new Map;Object.entries(os).forEach(([H,V])=>V.forEach(de=>oe.set(de.toLowerCase(),H)));const X={},R=H=>{if(!H)return;const V=oe.get(`${H.concept_name??""}`.trim().toLowerCase()),de=V&&!Number(H.voided)?zp(H):void 0;if(V&&de!==void 0){const we=ds(H.obs_datetime);(!X[V]||we>X[V].at)&&(X[V]={at:we,value:de})}(H.children||H.child||H.groupMembers||[]).forEach(R)};return(ae?.observations||[]).forEach(H=>(H?.obs||[]).filter(le).forEach(R)),Object.keys(os).reduce((H,V)=>(H[V]=X[V]?.value,H),{})},Gp={key:0,class:"menu-note"},Up={class:"item-title"},jp=ls({__name:"StartVisitMenu",props:{items:{},note:{}},emits:["select"],setup(ae,{expose:le,emit:oe}){const X=oe,R=I(!1),H=I(null),V=I(null),de=I({top:"0px",left:"0px"}),we=I({overflowY:"auto"});let Ie=null,Te=null;const ee=()=>{R.value=!1,Ie=null,Te!==null&&cancelAnimationFrame(Te),Te=null},Me=()=>{if(!R.value||!Ie||!H.value)return;const U=Ie.getBoundingClientRect();if(!U.width||!U.height){ee();return}const ye=H.value.offsetWidth,fe=V.value?.scrollHeight||H.value.offsetHeight,te=8,He=Math.max(8,Math.min(U.right-ye,window.innerWidth-ye-8)),he=Math.max(0,window.innerHeight-U.bottom-te-12),$e=Math.max(0,U.top-te-12),pe=fe>he&&$e>he,Ne=Math.min(fe,pe?$e:he),F=pe?U.top-te-Ne:U.bottom+te,ze=Math.max(8,Math.min(ye-20,He+ye-(U.left+U.width/2)-6));we.value={maxHeight:`${pe?$e:he}px`,overflowY:"auto",boxSizing:"border-box"},de.value={top:`${F}px`,left:`${He}px`,"--arrow-right":`${ze}px`,"--arrow-top":pe?"auto":"-6px","--arrow-bottom":pe?"-6px":"auto","--arrow-transform":pe?"rotate(225deg)":"rotate(45deg)","--arrow-shadow":pe?"2px 2px 3px rgba(0, 0, 0, 0.05)":"-2px -2px 3px rgba(0, 0, 0, 0.05)"},Te=requestAnimationFrame(Me)},Ve=async U=>{if(U.stopPropagation(),R.value){ee();return}Ie=U.currentTarget,R.value=!0,await as(),Me()},je=U=>{U.disabled||(ee(),X("select",U))},Le=U=>{U.key==="Escape"&&R.value&&ee()};return rs(()=>window.addEventListener("keydown",Le)),ii(()=>{ee(),window.removeEventListener("keydown",Le)}),le({open:Ve,close:ee}),(U,ye)=>(o(),ut(ni,{to:"body"},[R.value?(o(),a("div",{key:0,class:"custom-menu-backdrop",onClick:ee})):C("",!0),R.value?(o(),a("div",{key:1,ref_key:"menuElement",ref:H,class:"custom-premium-menu profile-program-menu",style:pt(de.value)},[ye[0]||(ye[0]=e("div",{class:"menu-arrow"},null,-1)),e("div",{ref_key:"menuContentElement",ref:V,class:"modern-popover-container",style:pt(we.value)},[ae.note?(o(),a("div",Gp,l(ae.note),1)):C("",!0),ce(n(ri),{lines:"none"},{default:et(()=>[(o(!0),a(k,null,x(ae.items,(fe,te)=>(o(),a(k,{key:te},[fe.isHeader?(o(),ut(n(oi),{key:0,class:"program-section-label"},{default:et(()=>[ce(n(ai),null,{default:et(()=>[De(l(fe.label),1)]),_:2},1024)]),_:2},1024)):(o(),ut(n(li),{key:1,button:!0,detail:!1,class:Oe(["modern-popover-item",{"child-item":fe.isChild}]),disabled:fe.disabled,onClick:He=>je(fe)},{default:et(()=>[ce(n(dt),{slot:"start",icon:n(_i),class:"add-icon"},null,8,["icon"]),e("span",Up,l(fe.label),1)]),_:2},1032,["class","disabled","onClick"]))],64))),128))]),_:1})],4)],4)):C("",!0)]))}}),vu=Ii(jp,[["__scopeId","data-v-d854a4c6"]]);export{vu as S,uu as _,gu as a,mu as g};
