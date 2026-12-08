import{H as Dt,o as i,c as n,F as x,d as E,b as e,t as l,i as C,q as He,e as me,f as qe,I as d,C as q,x as L,V as Rs,Q as hi,D as fi,S as Os,E as Es,k as Y,l as ye,aq as _i,aO as ki,aP as Rt,aQ as kt,a2 as Si,J as St,L as xt,p as xi,m as wi,n as Is,g as As,a as $s,ap as Ni,au as Ei,M as Ii,ca as Ai,aT as $i,aW as Pi}from"../index-C2yNNezl.js";import{m as Ci}from"./vue3-apexcharts-CsqZuW0k.js";import{aw as Ti,a as Ri,U as Qt,at as Oi,f as ss,bD as Li,W as Ls,a8 as Mi,aV as Di,bC as Hi,bE as Fi,ai as Bi,K as Vi}from"./index-BpXsqBcc.js";import zi from"./DemographicBar-CnD-r3JV.js";import{D as dt}from"./Alerts--TIn0l-N.js";import{R as Gi}from"./RadiologyHistory-D1AHhNZA.js";import{useDemographicsStore as Ms}from"./DemographicStore-62Ufouvb.js";import{u as Mt}from"./SelectedVisitStore-rrFYJR04.js";import{o as Ot,O as Lt,r as ji,C as Ui}from"./observation_service-CBe67kdZ.js";import{E as S}from"./encounter_type-BiLVpkZx.js";import{ConceptService as ft}from"./concept_service-DyS9J_iE.js";import{UserService as Wi}from"./user_service-DuFCqQeD.js";import{H as F,S as _t}from"./service-DATYi3ez.js";/* empty css                                                                      *//* empty css                                                                            */import{toastWarning as et}from"./toasts-Dwfuw5dz.js";import"./lodash-DyrGR4_s.js";import{F as ue}from"./fluidBalanceChart-CceTgQEr.js";import{S as Yi,a as qi,c as Ki,d as Zi}from"./soapier_notes-xL6WZffR.js";import{p as Xi}from"./drug_orders_reader-DMUloB0M.js";import{g as Ji,M as Qi}from"./medicalInpatientSections-Ct8Wc577.js";import{b as en,f as tn,d as sn}from"./useLevelOfConsciousnessForm-BqCLSqrv.js";import{_ as nn}from"./_plugin-vue_export-helper-DlAUqK2U.js";const an={key:0,class:"clinical-notes-placeholder"},on={key:1,class:"clinical-notes-placeholder"},ln={key:2,class:"clinical-notes-records medical-notes-records"},rn={class:"clinical-notes-section-title"},cn={key:0,class:"clinical-notes-section-items medical-section-items medical-section-items--stacked"},dn={class:"medical-record"},un={class:"medical-record-value"},mn={class:"medical-record"},pn={class:"medical-record-value"},vn={key:1,class:"clinical-notes-section-items medical-section-items medical-section-items--stacked"},gn={class:"pm-card medical-review-card"},yn={class:"ros-grid"},bn={class:"ros-col"},hn={class:"ros-label"},fn={class:"ros-value"},_n={class:"ros-col"},kn={class:"ros-label"},Sn={class:"ros-value"},xn={key:0,class:"pm-empty"},wn={key:2,class:"clinical-notes-section-items medical-section-items medical-section-items--stacked"},Nn={class:"mipe-card"},En={class:"mipe-line"},In={class:"mipe-value"},An={class:"mipe-row6"},$n={class:"mipe-line"},Pn={class:"mipe-value"},Cn={class:"mipe-line"},Tn={class:"mipe-value"},Rn={class:"mipe-line"},On={class:"mipe-value"},Ln={class:"mipe-line"},Mn={class:"mipe-value"},Dn={class:"mipe-line"},Hn={class:"mipe-value"},Fn={class:"mipe-line"},Bn={class:"mipe-value"},Vn={class:"mipe-row5"},zn={class:"mipe-line"},Gn={class:"mipe-value"},jn={class:"mipe-line"},Un={class:"mipe-value"},Wn={class:"mipe-line"},Yn={class:"mipe-value"},qn={class:"mipe-line"},Kn={class:"mipe-value"},Zn={class:"mipe-line"},Xn={class:"mipe-value"},Jn={class:"mipe-line"},Qn={class:"mipe-value"},ea={key:0,class:"mipe-line",style:{"margin-top":"8px"}},ta={class:"mipe-value"},sa={class:"mipe-row3"},ia={class:"mipe-line"},na={class:"mipe-value"},aa={class:"mipe-line"},oa={class:"mipe-value"},la={class:"mipe-line"},ra={class:"mipe-value"},ca={class:"mipe-row3"},da={class:"mipe-line"},ua={class:"mipe-value"},ma={class:"mipe-line"},pa={class:"mipe-value"},va={class:"mipe-line"},ga={class:"mipe-value"},ya={class:"mipe-row2"},ba={class:"mipe-line"},ha={class:"mipe-value"},fa={class:"mipe-line"},_a={class:"mipe-value"},ka={class:"mipe-line",style:{"margin-top":"8px"}},Sa={class:"mipe-value"},xa={class:"mipe-row2"},wa={class:"mipe-line"},Na={class:"mipe-value"},Ea={class:"mipe-line"},Ia={class:"mipe-value"},Aa={class:"mipe-row2",style:{"margin-top":"8px"}},$a={class:"mipe-line"},Pa={class:"mipe-value"},Ca={class:"mipe-line"},Ta={class:"mipe-value"},Ra={class:"mipe-row3",style:{"margin-top":"8px"}},Oa={class:"mipe-line"},La={class:"mipe-value"},Ma={class:"mipe-line"},Da={class:"mipe-value"},Ha={class:"mipe-line"},Fa={class:"mipe-value"},Ba={key:1,class:"mipe-zones"},Va={class:"mipe-zone-title"},za={class:"mipe-label"},Ga={class:"mipe-value"},ja={key:2},Ua={class:"mipe-zones"},Wa={class:"mipe-zone-title"},Ya={class:"mipe-label"},qa={class:"mipe-value"},Ka={class:"mipe-line"},Za={class:"mipe-value"},Xa={class:"mipe-row2"},Ja={class:"mipe-line"},Qa={class:"mipe-value"},eo={class:"mipe-line"},to={class:"mipe-value"},so={class:"mipe-line"},io={class:"mipe-value"},no={class:"mipe-row3"},ao={class:"mipe-line"},oo={class:"mipe-value"},lo={class:"mipe-line"},ro={class:"mipe-value"},co={class:"mipe-line"},uo={class:"mipe-value"},mo={class:"pe-table"},po={class:"pe-value"},vo={class:"pe-value"},go={class:"pe-value"},yo={class:"pe-value"},bo={class:"pe-value"},ho={class:"pe-value"},fo={class:"pe-value"},_o={class:"pe-value"},ko={class:"pe-value"},So={class:"pe-value"},xo={class:"pe-value"},wo={class:"pe-value"},No={class:"pe-value"},Eo={class:"medical-record-label"},Io={class:"medical-record-value"},es=Dt({__name:"MedicalAdmissionNotes",props:{medicalInpatientLoading:{type:Boolean},medicalInpatientRecords:{},medicalInpatientBySection:{},medicalInpatientPresenting:{},medicalInpatientPhysicalExam:{},medicalInpatientExamZones:{},medicalReviewOfSystemsItems:{},medicalReviewOfSystemsCols:{},getObsDisplayValue:{type:Function}},setup(p){const M=V=>V?.concept_name||V?.concept_id||"Observation",H=V=>["Past Surgical History","Social History","Family History","Summary","Management Plan","Other"].includes(V);return(V,o)=>p.medicalInpatientLoading?(i(),n("div",an," Loading medical inpatient records... ")):p.medicalInpatientRecords.length===0?(i(),n("div",on," No medical inpatient records found. ")):(i(),n("div",ln,[(i(!0),n(x,null,E(p.medicalInpatientBySection,(O,R)=>(i(),n("div",{key:R,class:"clinical-notes-section-block medical-section-block"},[e("div",rn,l(R),1),R==="Presenting Complaints"?(i(),n("div",cn,[e("div",dn,[o[0]||(o[0]=e("span",{class:"medical-record-label"},"Presenting Complaints:",-1)),e("span",un,l(p.medicalInpatientPresenting.complaints||"N/A"),1)]),e("div",mn,[o[1]||(o[1]=e("span",{class:"medical-record-label"},"Presenting History:",-1)),e("span",pn,l(p.medicalInpatientPresenting.history||"N/A"),1)])])):R==="Review of Systems"?(i(),n("div",vn,[e("div",gn,[e("div",yn,[e("div",bn,[(i(!0),n(x,null,E(p.medicalReviewOfSystemsCols.left,(D,ee)=>(i(),n("div",{key:`mi-ros-l-${ee}`,class:"ros-item"},[e("span",hn,l(D.title)+":",1),e("span",fn,l(D.value),1)]))),128))]),e("div",_n,[(i(!0),n(x,null,E(p.medicalReviewOfSystemsCols.right,(D,ee)=>(i(),n("div",{key:`mi-ros-r-${ee}`,class:"ros-item"},[e("span",kn,l(D.title)+":",1),e("span",Sn,l(D.value),1)]))),128))])]),p.medicalReviewOfSystemsItems.length===0?(i(),n("div",xn,"No records.")):C("",!0)])])):R==="Physical Examination"?(i(),n("div",wn,[e("div",Nn,[e("div",En,[o[2]||(o[2]=e("span",{class:"mipe-label"},"General condition:",-1)),e("span",In,l(p.medicalInpatientPhysicalExam.general||"N/A"),1)]),o[56]||(o[56]=e("div",{class:"mipe-subtitle"},"Vitals",-1)),e("div",An,[e("div",$n,[o[3]||(o[3]=e("span",{class:"mipe-label"},"Temperature:",-1)),e("span",Pn,l(p.medicalInpatientPhysicalExam.temperature||"N/A"),1)]),e("div",Cn,[o[4]||(o[4]=e("span",{class:"mipe-label"},"Pulse Rate:",-1)),e("span",Tn,l(p.medicalInpatientPhysicalExam.pulseRate||"N/A"),1)]),e("div",Rn,[o[5]||(o[5]=e("span",{class:"mipe-label"},"Systolic:",-1)),e("span",On,l(p.medicalInpatientPhysicalExam.systolic||"N/A"),1)]),e("div",Ln,[o[6]||(o[6]=e("span",{class:"mipe-label"},"Diastolic:",-1)),e("span",Mn,l(p.medicalInpatientPhysicalExam.diastolic||"N/A"),1)]),e("div",Dn,[o[7]||(o[7]=e("span",{class:"mipe-label"},"Respiratory Rate:",-1)),e("span",Hn,l(p.medicalInpatientPhysicalExam.respiratoryRate||"N/A"),1)]),e("div",Fn,[o[8]||(o[8]=e("span",{class:"mipe-label"},"Oxygen Saturation:",-1)),e("span",Bn,l(p.medicalInpatientPhysicalExam.oxygenSaturation||"N/A"),1)])]),o[57]||(o[57]=e("div",{class:"mipe-divider"},null,-1)),o[58]||(o[58]=e("div",{class:"mipe-subtitle"},"Head and Neck",-1)),e("div",Vn,[e("div",zn,[o[9]||(o[9]=e("span",{class:"mipe-label"},"Pupils Symmetrical:",-1)),e("span",Gn,l(p.medicalInpatientPhysicalExam.pupilsSymmetrical||"N/A"),1)]),e("div",jn,[o[10]||(o[10]=e("span",{class:"mipe-label"},"Conjunctiva:",-1)),e("span",Un,l(p.medicalInpatientPhysicalExam.conjunctiva||"N/A"),1)]),e("div",Wn,[o[11]||(o[11]=e("span",{class:"mipe-label"},"Oral KS:",-1)),e("span",Yn,l(p.medicalInpatientPhysicalExam.oralKs||"N/A"),1)]),e("div",qn,[o[12]||(o[12]=e("span",{class:"mipe-label"},"Oral Candidiasis:",-1)),e("span",Kn,l(p.medicalInpatientPhysicalExam.oralThrush||"N/A"),1)]),e("div",Zn,[o[13]||(o[13]=e("span",{class:"mipe-label"},"Lymphadenopathy:",-1)),e("span",Xn,l(p.medicalInpatientPhysicalExam.lymphadenopathy||"N/A"),1)]),e("div",Jn,[o[14]||(o[14]=e("span",{class:"mipe-label"},"JVP Raised:",-1)),e("span",Qn,l(p.medicalInpatientPhysicalExam.jvpRaised||"N/A"),1)])]),p.medicalInpatientPhysicalExam.headNeckOther?(i(),n("div",ea,[o[15]||(o[15]=e("span",{class:"mipe-label"},"Other:",-1)),e("span",ta,l(p.medicalInpatientPhysicalExam.headNeckOther),1)])):C("",!0),o[59]||(o[59]=e("div",{class:"mipe-divider"},null,-1)),o[60]||(o[60]=e("div",{class:"mipe-subtitle"},"Chest",-1)),e("div",sa,[e("div",ia,[o[16]||(o[16]=e("span",{class:"mipe-label"},"Trachea:",-1)),e("span",na,l(p.medicalInpatientPhysicalExam.trachea||"N/A"),1)]),e("div",aa,[o[17]||(o[17]=e("span",{class:"mipe-label"},"Symmetrical Expansion:",-1)),e("span",oa,l(p.medicalInpatientPhysicalExam.symmetricalExpansion||"N/A"),1)]),e("div",la,[o[18]||(o[18]=e("span",{class:"mipe-label"},"Symmetrical Expansion Description:",-1)),e("span",ra,l(p.medicalInpatientPhysicalExam.symmetricalExpansionDescription||"N/A"),1)])]),o[61]||(o[61]=e("div",{class:"mipe-divider"},null,-1)),o[62]||(o[62]=e("div",{class:"mipe-subtitle"},"Heart",-1)),e("div",ca,[e("div",da,[o[19]||(o[19]=e("span",{class:"mipe-label"},"Apex Beat:",-1)),e("span",ua,l(p.medicalInpatientPhysicalExam.apexBeat||"N/A"),1)]),e("div",ma,[o[20]||(o[20]=e("span",{class:"mipe-label"},"Thrill Heaves:",-1)),e("span",pa,l(p.medicalInpatientPhysicalExam.thrillHeaves||"N/A"),1)]),e("div",va,[o[21]||(o[21]=e("span",{class:"mipe-label"},"Auscultation (Heart):",-1)),e("span",ga,l(p.medicalInpatientPhysicalExam.auscultationHeart||"N/A"),1)])]),o[63]||(o[63]=e("div",{class:"mipe-divider"},null,-1)),o[64]||(o[64]=e("div",{class:"mipe-subtitle"},"Lungs",-1)),e("div",ya,[e("div",ba,[o[22]||(o[22]=e("span",{class:"mipe-label"},"Lung Condition:",-1)),e("span",ha,l(p.medicalInpatientPhysicalExam.lungCondition||"N/A"),1)]),e("div",fa,[o[23]||(o[23]=e("span",{class:"mipe-label"},"Lung Position:",-1)),e("span",_a,l(p.medicalInpatientPhysicalExam.lungPosition||"N/A"),1)])]),e("div",ka,[o[24]||(o[24]=e("span",{class:"mipe-label"},"Auscultation (Lungs):",-1)),e("span",Sa,l(p.medicalInpatientPhysicalExam.lungAuscultation||"N/A"),1)]),o[65]||(o[65]=e("div",{class:"mipe-divider"},null,-1)),o[66]||(o[66]=e("div",{class:"mipe-subtitle"},"Abdomen",-1)),e("div",xa,[e("div",wa,[o[25]||(o[25]=e("span",{class:"mipe-label"},"Region:",-1)),e("span",Na,l(p.medicalInpatientPhysicalExam.abdomenRegion||"N/A"),1)]),e("div",Ea,[o[26]||(o[26]=e("span",{class:"mipe-label"},"Inspection:",-1)),e("span",Ia,l(p.medicalInpatientPhysicalExam.abdomenInspection||"N/A"),1)])]),e("div",Aa,[e("div",$a,[o[27]||(o[27]=e("span",{class:"mipe-label"},"Light Palpation:",-1)),e("span",Pa,l(p.medicalInpatientPhysicalExam.abdomenLightPalpation||"N/A"),1)]),e("div",Ca,[o[28]||(o[28]=e("span",{class:"mipe-label"},"Deep Palpation:",-1)),e("span",Ta,l(p.medicalInpatientPhysicalExam.abdomenDeepPalpation||"N/A"),1)])]),e("div",Ra,[e("div",Oa,[o[29]||(o[29]=e("span",{class:"mipe-label"},"Auscultation:",-1)),e("span",La,l(p.medicalInpatientPhysicalExam.abdomenAuscultation||"N/A"),1)]),e("div",Ma,[o[30]||(o[30]=e("span",{class:"mipe-label"},"Shifting Dullness:",-1)),e("span",Da,l(p.medicalInpatientPhysicalExam.abdomenShiftingDullness||"N/A"),1)]),e("div",Ha,[o[31]||(o[31]=e("span",{class:"mipe-label"},"Fluid Thrill:",-1)),e("span",Fa,l(p.medicalInpatientPhysicalExam.abdomenFluidThrill||"N/A"),1)])]),p.medicalInpatientExamZones.abdomen.length?(i(),n("div",Ba,[(i(!0),n(x,null,E(p.medicalInpatientExamZones.abdomen,(D,ee)=>(i(),n("div",{class:"mipe-zone",key:`mi-abd-${ee}`},[e("div",Va,l(D.zone),1),(i(!0),n(x,null,E(D.findings,(de,_e)=>(i(),n("div",{class:"mipe-line",key:`mi-abd-${ee}-${_e}`},[e("span",za,l(de.title)+":",1),e("span",Ga,l(de.value),1)]))),128))]))),128))])):C("",!0),p.medicalInpatientExamZones.respiratory.length?(i(),n("div",ja,[o[32]||(o[32]=e("div",{class:"mipe-divider"},null,-1)),o[33]||(o[33]=e("div",{class:"mipe-subtitle"},"Respiratory Examination",-1)),e("div",Ua,[(i(!0),n(x,null,E(p.medicalInpatientExamZones.respiratory,(D,ee)=>(i(),n("div",{class:"mipe-zone",key:`mi-resp-${ee}`},[e("div",Wa,l(D.zone),1),(i(!0),n(x,null,E(D.findings,(de,_e)=>(i(),n("div",{class:"mipe-line",key:`mi-resp-${ee}-${_e}`},[e("span",Ya,l(de.title)+":",1),e("span",qa,l(de.value),1)]))),128))]))),128))])])):C("",!0),o[67]||(o[67]=e("div",{class:"mipe-divider"},null,-1)),o[68]||(o[68]=e("div",{class:"mipe-subtitle"},"Extremities",-1)),e("div",Ka,[o[34]||(o[34]=e("span",{class:"mipe-label"},"Oedema:",-1)),e("span",Za,l(p.medicalInpatientPhysicalExam.oedema||"N/A"),1)]),o[69]||(o[69]=e("div",{class:"mipe-divider"},null,-1)),o[70]||(o[70]=e("div",{class:"mipe-subtitle"},"Skin",-1)),e("div",Xa,[e("div",Ja,[o[35]||(o[35]=e("span",{class:"mipe-label"},"Skin Rash:",-1)),e("span",Qa,l(p.medicalInpatientPhysicalExam.skinRash||"N/A"),1)]),e("div",eo,[o[36]||(o[36]=e("span",{class:"mipe-label"},"Herpes Zoster Scar:",-1)),e("span",to,l(p.medicalInpatientPhysicalExam.herpesScar||"N/A"),1)])]),o[71]||(o[71]=e("div",{class:"mipe-divider"},null,-1)),o[72]||(o[72]=e("div",{class:"mipe-subtitle"},"Neurological Examination",-1)),e("div",so,[o[37]||(o[37]=e("span",{class:"mipe-label"},"Neck Stiffness:",-1)),e("span",io,l(p.medicalInpatientPhysicalExam.neckStiffness||"N/A"),1)]),o[73]||(o[73]=e("div",{class:"mipe-divider"},null,-1)),o[74]||(o[74]=e("div",{class:"mipe-subtitle"},"Glasgow Coma Scale (GCS)",-1)),e("div",no,[e("div",ao,[o[38]||(o[38]=e("span",{class:"mipe-label"},"Eye Opening Response:",-1)),e("span",oo,l(p.medicalInpatientPhysicalExam.eyeOpeningResponse||"N/A"),1)]),e("div",lo,[o[39]||(o[39]=e("span",{class:"mipe-label"},"Verbal Response:",-1)),e("span",ro,l(p.medicalInpatientPhysicalExam.verbalResponse||"N/A"),1)]),e("div",co,[o[40]||(o[40]=e("span",{class:"mipe-label"},"Motor Response:",-1)),e("span",uo,l(p.medicalInpatientPhysicalExam.motorResponse||"N/A"),1)])]),o[75]||(o[75]=e("div",{class:"mipe-divider"},null,-1)),o[76]||(o[76]=e("div",{class:"mipe-subtitle"},"Cranial and Peripheral Nerves",-1)),e("table",mo,[o[55]||(o[55]=e("thead",null,[e("tr",null,[e("th",null,"Cranial Nerves"),e("th",null,"Peripheral Nerves")])],-1)),e("tbody",null,[e("tr",null,[e("td",null,[o[41]||(o[41]=e("span",{class:"pe-label"},"Pupil:",-1)),e("span",po,l(p.medicalInpatientPhysicalExam.cnPupil||"N/A"),1)]),e("td",null,[o[42]||(o[42]=e("span",{class:"pe-label"},"Power:",-1)),e("span",vo,l(p.medicalInpatientPhysicalExam.pnPower||"N/A"),1)])]),e("tr",null,[e("td",null,[o[43]||(o[43]=e("span",{class:"pe-label"},"Visual Field/Acuity:",-1)),e("span",go,l(p.medicalInpatientPhysicalExam.cnVisualField||"N/A"),1)]),e("td",null,[o[44]||(o[44]=e("span",{class:"pe-label"},"Tone:",-1)),e("span",yo,l(p.medicalInpatientPhysicalExam.pnTone||"N/A"),1)])]),e("tr",null,[e("td",null,[o[45]||(o[45]=e("span",{class:"pe-label"},"Eye Movements/Nystagmus:",-1)),e("span",bo,l(p.medicalInpatientPhysicalExam.cnEyeMovements||"N/A"),1)]),e("td",null,[o[46]||(o[46]=e("span",{class:"pe-label"},"Reflexes:",-1)),e("span",ho,l(p.medicalInpatientPhysicalExam.pnReflexes||"N/A"),1)])]),e("tr",null,[e("td",null,[o[47]||(o[47]=e("span",{class:"pe-label"},"Facial Movements/Sensation:",-1)),e("span",fo,l(p.medicalInpatientPhysicalExam.cnFacial||"N/A"),1)]),e("td",null,[o[48]||(o[48]=e("span",{class:"pe-label"},"Plantars:",-1)),e("span",_o,l(p.medicalInpatientPhysicalExam.pnPlantars||"N/A"),1)])]),e("tr",null,[e("td",null,[o[49]||(o[49]=e("span",{class:"pe-label"},"Hearing:",-1)),e("span",ko,l(p.medicalInpatientPhysicalExam.cnHearing||"N/A"),1)]),e("td",null,[o[50]||(o[50]=e("span",{class:"pe-label"},"Sensation:",-1)),e("span",So,l(p.medicalInpatientPhysicalExam.pnSensation||"N/A"),1)])]),e("tr",null,[e("td",null,[o[51]||(o[51]=e("span",{class:"pe-label"},"Tongue Movement/Tastes:",-1)),e("span",xo,l(p.medicalInpatientPhysicalExam.cnTongue||"N/A"),1)]),e("td",null,[o[52]||(o[52]=e("span",{class:"pe-label"},"Coordination:",-1)),e("span",wo,l(p.medicalInpatientPhysicalExam.pnCoordination||"N/A"),1)])]),e("tr",null,[e("td",null,[o[53]||(o[53]=e("span",{class:"pe-label"},"Cough/Gag Reflex:",-1)),e("span",No,l(p.medicalInpatientPhysicalExam.cnCoughGag||"N/A"),1)]),o[54]||(o[54]=e("td",null,null,-1))])])])])])):(i(),n("div",{key:3,class:He(["clinical-notes-section-items medical-section-items",{"medical-section-items--stacked":H(R)}])},[(i(!0),n(x,null,E(O,(D,ee)=>(i(),n("div",{key:ee,class:"medical-record"},[e("span",Eo,l(M(D))+":",1),e("span",Io,l(p.getObsDisplayValue(D)),1)]))),128))],2))]))),128))]))}}),Ao={key:0,class:"no-observations"},$o={key:1,class:"clinical-notes-section-items"},Po={key:0,class:"note-card-title"},Co={class:"soapier-grid"},To={class:"soapier-card"},Ro={class:"soapier-card-body"},Oo={class:"soapier-card"},Lo={class:"soapier-card-body"},Mo={class:"soapier-block"},Do={class:"soapier-block-value"},Ho={class:"soapier-block",style:{"margin-top":"10px"}},Fo={class:"soapier-block-value"},Bo={class:"soapier-card"},Vo={class:"soapier-card-body"},zo={key:0,class:"soapier-block"},Go={class:"soapier-block-value"},jo={key:1,class:"soapier-block",style:{"margin-top":"10px"}},Uo={class:"soapier-block-value"},Wo={class:"soapier-card"},Yo={class:"soapier-card-body"},qo={class:"soapier-card"},Ko={class:"soapier-card-body"},Zo={class:"soapier-block"},Xo={class:"soapier-block-value"},Jo={class:"soapier-block",style:{"margin-top":"10px"}},Qo={class:"soapier-block-value"},el={class:"soapier-card"},tl={class:"soapier-card-body"},sl={class:"soapier-card"},il={class:"soapier-card-body"},nl={class:"soapier-footer"},ts=Dt({__name:"SoapierSummary",props:{soapierSummary:{},soapierEditRoute:{}},emits:["edit"],setup(p,{emit:M}){const H=M;return(V,o)=>p.soapierSummary?(i(),n("div",$o,[p.soapierSummary.createdAt?(i(),n("div",Po,l(p.soapierSummary.createdAt),1)):C("",!0),e("div",Co,[e("div",To,[o[1]||(o[1]=e("div",{class:"soapier-card-title"},"Subjective",-1)),o[2]||(o[2]=e("div",{class:"soapier-card-divider"},null,-1)),e("div",Ro,l(p.soapierSummary.subjective||"N/A"),1)]),e("div",Oo,[o[5]||(o[5]=e("div",{class:"soapier-card-title"},"Objective",-1)),o[6]||(o[6]=e("div",{class:"soapier-card-divider"},null,-1)),e("div",Lo,[e("div",Mo,[o[3]||(o[3]=e("div",{class:"soapier-block-title"},"Objective",-1)),e("div",Do,l(p.soapierSummary.objective||"N/A"),1)]),e("div",Ho,[o[4]||(o[4]=e("div",{class:"soapier-block-title"},"Vital Signs",-1)),e("div",Fo,l(p.soapierSummary.vitalSigns||"N/A"),1)])])]),e("div",Bo,[o[9]||(o[9]=e("div",{class:"soapier-card-title"},"Assessment",-1)),o[10]||(o[10]=e("div",{class:"soapier-card-divider"},null,-1)),e("div",Vo,[p.soapierSummary.nursingDiagnoses?(i(),n("div",zo,[o[7]||(o[7]=e("div",{class:"soapier-block-title"},"NANDA nursing diagnosis",-1)),e("div",Go,l(p.soapierSummary.nursingDiagnoses),1)])):C("",!0),p.soapierSummary.nursingDiagnoses?(i(),n("div",jo,[o[8]||(o[8]=e("div",{class:"soapier-block-title"},"Assessment",-1)),e("div",Uo,l(p.soapierSummary.assessment||"N/A"),1)])):(i(),n(x,{key:2},[me(l(p.soapierSummary.assessment||"N/A"),1)],64))])]),e("div",Wo,[o[11]||(o[11]=e("div",{class:"soapier-card-title"},"Plan",-1)),o[12]||(o[12]=e("div",{class:"soapier-card-divider"},null,-1)),e("div",Yo,l(p.soapierSummary.plan||"N/A"),1)]),e("div",qo,[o[15]||(o[15]=e("div",{class:"soapier-card-title"},"Intervention / Implementation",-1)),o[16]||(o[16]=e("div",{class:"soapier-card-divider"},null,-1)),e("div",Ko,[e("div",Zo,[o[13]||(o[13]=e("div",{class:"soapier-block-title"},"Non‑Pharmacological",-1)),e("div",Xo,[p.soapierSummary.nonPharmacological&&p.soapierSummary.nonPharmacological!=="N/A"?(i(!0),n(x,{key:0},E(p.soapierSummary.nonPharmacological.split(/\n|\s*\|\s*/).filter(Boolean),(O,R)=>(i(),n("div",{key:"np-all-"+R},l(O),1))),128)):(i(),n(x,{key:1},[me("N/A")],64))])]),e("div",Jo,[o[14]||(o[14]=e("div",{class:"soapier-block-title"},"Medications",-1)),e("div",Qo,l(p.soapierSummary.medications||"N/A"),1)])])]),e("div",el,[o[17]||(o[17]=e("div",{class:"soapier-card-title"},"Evaluation",-1)),o[18]||(o[18]=e("div",{class:"soapier-card-divider"},null,-1)),e("div",tl,l(p.soapierSummary.evaluation||"N/A"),1)]),e("div",sl,[o[19]||(o[19]=e("div",{class:"soapier-card-title"},"Replan",-1)),o[20]||(o[20]=e("div",{class:"soapier-card-divider"},null,-1)),e("div",il,l(p.soapierSummary.replan||"N/A"),1)])]),e("div",nl,[p.soapierEditRoute&&p.soapierSummary.editableNoteId?(i(),qe(dt,{key:0,name:"Edit",fill:"outline",iconSlot:"start",icon:d(Ti),"onClicked:btn":o[0]||(o[0]=O=>H("edit",p.soapierSummary.editableNoteId))},null,8,["icon"])):C("",!0),e("span",null,l(p.soapierSummary.createdByLine),1)])])):(i(),n("div",Ao,"No SOAPIER notes found."))}}),Ps=p=>{const M=new Date(p).getTime();return Number.isFinite(M)?M:0},al=p=>{const M=new Map;for(const H of p){const V=`${H.value??""}`.trim(),o=`${H.title??""}`.trim();if(!V||!o)continue;const O=`${H.providerId??""}|${H.at}`;let R=M.get(O);R||(R={providerId:H.providerId,providerName:H.providerName,at:H.at,items:[],values:new Map},M.set(O,R)),!R.providerName&&H.providerName&&(R.providerName=H.providerName);const D=R.values.get(o)??[];D.includes(V)||D.push(V),R.values.set(o,D)}return[...M.values()].map(({values:H,...V})=>({...V,items:[...H.entries()].map(([o,O])=>({title:o,value:O.join(", ")}))})).sort((H,V)=>Ps(V.at)-Ps(H.at))},Cs=(p={})=>{const M=Ms(),H=Mt(),V=q(()=>ji(M.patient).some(s=>Ui(s,H))),o=L("all"),O=L([]),R=L([]),D=L([]),ee=L(!1),de=L(!1),_e=L(!1),we=L(!1),le=L(null),Ue=new Map,Fe=new Map,Re=L(!1),X=L(null),ke=L([]),pe=L(!1),Se=L(null),Be=L(!1),Ae=L(null),be=L(!1),he=L(null),Ve=L(!1),Oe=L(null),We=L(!1),$e=L(null),ut=L(!1),Ye=L(null),tt=L(!1),ze=L(null),te=L(!1),Ge=L(null),Ke=L(!1),ve=L(null),Ce=L(!1),Le=L(null),Ne=L({}),Ht=s=>{Ne.value[s]=!Ne.value[s]},Ft=q(()=>we.value||Re.value||pe.value||Be.value||be.value||Ve.value||We.value||ut.value||tt.value||te.value||Ke.value||Ce.value),Bt=async()=>{await ys("all")},J=q(()=>{const s=[];return le.value&&s.push({id:"triage",title:"Triage Information",icon:Ri,color:"#ef4444"}),X.value&&s.push({id:"soapier",title:"SOAPIER Notes",icon:Qt,color:"#f43f5e"}),Se.value&&s.push({id:"monitoring_chart",title:"Monitoring Charts",icon:Qt,color:"#006401"}),Ae.value&&s.push({id:"fluid_balance",title:"Fluid Balance & Stool Monitoring",icon:Qt,color:"#14b8a6"}),he.value&&s.push({id:"primary_survey",title:"Primary Survey",icon:Oi,color:"#8b5cf6"}),Oe.value&&s.push({id:"sample_history",title:"SAMPLE History",icon:ss,color:"#006401"}),$e.value&&s.push({id:"secondary_survey",title:"Secondary Survey",icon:Li,color:"#22c55e"}),Ye.value&&s.push({id:"diagnosis",title:"Diagnosis",icon:Ls,color:"#f59e0b"}),(ze.value||V.value)&&s.push({id:"investigations",title:"Laboratory / Radiology Findings",icon:Mi,color:"#006401"}),Ge.value&&s.push({id:"patient_management",title:"Patient Management Plan",icon:Di,color:"#14b8a6"}),ve.value&&s.push({id:"continuation",title:"Continuation Notes",icon:ss,color:"#64748b"}),Le.value&&s.push({id:"disposition",title:"Disposition Notes",icon:Hi,color:"#14b8a6"}),s}),mt=s=>{const t=(s||"").toLowerCase();return t.includes("presenting")?"Presenting Complaints":t.includes("surgical procedure")||t==="procedures"?"Past Surgical History":t.includes("family history")?"Family History":t.includes("allergy")||t.includes("allergen")?"Allergies":t.includes("smokes")||t.includes("smoking")||t.includes("alcohol intake")||t.includes("recreational drug")||t.includes("expected duration")?"Social History":t.includes("pregnancy")||t.includes("lnmp")||t.includes("gestational")||t.includes("parity")?"Gynecological History":t.includes("review of systems")||t.includes("severe respiratory")?"Review of Systems":t.includes("differential diagnosis")?"Working Differential Diagnosis":t.includes("notes")?"Investigations":t.includes("clerk")||t.includes("designation")||t.includes("signature")||t.includes("additional notes")?"Initial Management":t.includes("general condition")||t.includes("blood pressure")||t.includes("pulse")||t.includes("respiratory")||t.includes("temperature")||t.includes("eyes")||t.includes("mouth")||t.includes("neck")||t.includes("chest")||t.includes("endocrine examination")||t.includes("abdominal")||t.includes("motor response")||t.includes("verbal response")||t.includes("eye opening response")||t.includes("cranial")||t.includes("gross motor")||t.includes("sensation")||t.includes("pulsations")||t.includes("rectal")||t.includes("extremities")||t.includes("vaginal")?"Physical Examination":t.includes("condition")||t.includes("medication")||t.includes("treatment")||t.includes("reason for request")?"Past Medical History":"Other"},wt=s=>{const t=(s||"").toLowerCase();return t.includes("chief complaint")||t.includes("history of present illness")?"Complaints":t.includes("lnmp")||t.includes("edd")||t.includes("gestational")||t.includes("gravidity")||t.includes("parity")||t.includes("living children")||t.includes("menarche")||t.includes("menstrual")||t.includes("duration")||t.includes("abortion")||t.includes("ectopic")||t.includes("vaginal discharge")||t.includes("consistency")||t.includes("color")||t.includes("colour")||t.includes("odour")||t.includes("amount")||t.includes("contraceptive")||t.includes("side effects")||t.includes("cancer screening")||t.includes("history of stis")?"Obstetric And Gynaecology History":t.includes("hypertension")||t.includes("diabetes")||t.includes("tuberculosis")||t.includes("epilepsy")||t.includes("asthma")||t.includes("mental illness")||t.includes("blood transfusion")||t.includes("drug allergies")?"Medical History":t.includes("alcohol")||t.includes("smok")||t.includes("recreational drug")?"Habits":t.includes("oxygen")||t.includes("pulse")||t.includes("blood pressure")||t.includes("respiratory")||t.includes("temperature")||t.includes("blood glucose")||t.includes("weight")||t.includes("height")?"Vital Signs":t.includes("general condition")||t.includes("pallor")||t.includes("chest")||t.includes("abdomen")||t.includes("vaginal")||t.includes("extremities")?"General Examination":t.includes("impression")?"Impression":t==="plan"||t.includes("immediate intervention")?"Plan":"Other"},z=s=>s?.concept_name||s?.concept_id||"",Te=s=>s!=null&&`${s}`.trim()!=="",ie=s=>{if(!s)return"";const t=s?.value_coded_name??s?.value_coded_display??s?.valueCodedName??s?.valueCodedDisplay??s?.value_coded?.name??s?.value_coded?.label??s?.value_coded?.value;if(Te(t))return t;const r=s?.value_text??s?.valueText;if(Te(r))return r;const u=s?.value_numeric??s?.valueNumeric??s?.value_number??s?.valueNumber;if(Te(u)){const $=s?.value_modifier??s?.valueModifier,b=Te($)?` ${$}`:"";return`${u}${b}`}const y=s?.value_datetime??s?.valueDatetime??s?.valueDateTime;if(Te(y))return F.toStandardHisDisplayFormat(y);const v=s?.value_date??s?.valueDate;if(Te(v))return F.toStandardHisDisplayFormat(v);const h=s?.value_boolean??s?.valueBoolean;if(Te(h))return String(h);if(Te(s?.value))return s.value;const N=s?.value_coded??s?.valueCoded;return Te(N)?N:""},je=async s=>{const t=s.filter(y=>{const v=z(y).toLowerCase();return v.includes("differential diagnosis")||v.includes("attempted/ differential diagnosis")}),r=Array.from(new Set(t.map(y=>Number(y?.value_coded)).filter(y=>Number.isFinite(y)&&y>0)));if(r.length===0)return s;const u=new Map;return await Promise.all(r.map(async y=>{const v=await ft.getConceptName(y);v&&u.set(y,v)})),s.map(y=>{const v=Number(y?.value_coded);return u.has(v)&&!y?.value_text&&!y?.value_coded_name?{...y,value_text:u.get(v)}:y})},pt=s=>{const t=s.filter(v=>z(v).toLowerCase()==="presenting complaints"),r=s.filter(v=>z(v).toLowerCase()==="presenting history"),y=[...s.filter(v=>{const h=z(v).toLowerCase();return h!=="presenting complaints"&&h!=="presenting history"})];if(t.length>0){const v=t.map(h=>String(ie(h)).trim()).filter(Boolean);v.length>0&&y.push({...t[0],concept_name:"Presenting Complaints",value_text:v.join(", ")})}if(r.length>0){const v=r.reduce((h,N)=>{const $=new Date(h?.obs_datetime||0).getTime();return new Date(N?.obs_datetime||0).getTime()>$?N:h});y.push(v)}return y},j=(s,t)=>{const r=(s||[]).find(h=>{const N=U(z(h));return t.some($=>$(N))});if(!r)return"";const u=String(ie(r)??"").trim(),y=U(z(r)),v=Ot(r);return u&&v&&/(?:oxygen saturation|spo2|sao2)/.test(y)?`${u}${/%\s*$/.test(u)?"":"%"} (${v==="Yes"?"on oxygen":"room air"})`:u},Nt=q(()=>{const s=a.value?.["Physical Examination"]||[];return{generalCondition:j(s,[t=>t.includes("general condition")]),temperature:j(s,[t=>t==="temperature"||t.includes("temperature")]),pulseRate:j(s,[t=>t.includes("pulse rate")||t==="pulse rate"||t==="pulse"]),bloodPressure:j(s,[t=>t.includes("blood pressure")]),respiratoryRate:j(s,[t=>t.includes("respiratory rate")||t.includes("respiratory")]),eyes:j(s,[t=>t==="eyes"||t.includes("eyes")]),mouth:j(s,[t=>t==="mouth"||t.includes("mouth")]),neck:j(s,[t=>t==="neck"||t.includes("neck")]),chestExamination:j(s,[t=>t.includes("chest examination")]),endocrineExamination:j(s,[t=>t.includes("endocrine examination")]),abdominalExamination:j(s,[t=>t.includes("abdominal examination")]),motorResponse:j(s,[t=>t.includes("motor response")]),verbalResponse:j(s,[t=>t.includes("verbal response")]),eyeOpeningResponse:j(s,[t=>t.includes("eye opening response")||t.includes("eye response")]),cranialNerves:j(s,[t=>t.includes("cranial")]),grossMotor:j(s,[t=>t.includes("gross motor")]),sensation:j(s,[t=>t==="sensation"||t.includes("sensation")]),pulsations:j(s,[t=>t.includes("pulsations")]),rectalExamination:j(s,[t=>t.includes("rectal examination")]),extremities:j(s,[t=>t==="extremities"||t.includes("extremities")])}}),Vt=q(()=>{const s=a.value?.["Initial Management"]||[];return{clerkName:j(s,[t=>t.includes("clerk name")]),designation:j(s,[t=>t.includes("designation")]),signature:j(s,[t=>t.includes("signature")])}}),zt=q(()=>{const s=a.value?.["Presenting Complaints"]||[];return{complaints:j(s,[t=>t==="presenting complaints"||t.includes("presenting complaints")]),history:j(s,[t=>t==="presenting history"||t.includes("presenting history")])}}),Gt=q(()=>{const s=a.value?.["Past Medical History"]||[];return ge(s)}),Et=s=>{const t=[],r=[];return s.forEach((u,y)=>{(y%2===0?t:r).push(u)}),{left:t,right:r}},It=q(()=>{const s=a.value?.["Review of Systems"]||[];return ge(s)}),vt=q(()=>Et(It.value)),jt=q(()=>{const s=a.value?.["Past Surgical History"]||[];return ge(s)}),Ze=q(()=>{const s=a.value?.["Family History"]||[];return ge(s)}),ne=q(()=>{const s=a.value?.["Social History"]||[];return ge(s)}),gt=q(()=>{const s=a.value?.["Gynecological History"]||[];return ge(s)}),st=q(()=>{const s=I.value?.["Presenting Complaints"]||[];return{complaints:j(s,[t=>t==="presenting complaints"||t.includes("presenting complaints")]),history:j(s,[t=>t==="presenting history"||t.includes("presenting history")])}}),At=q(()=>{const s=I.value?.["Physical Examination"]||[],t=c=>j(s,c),r=t([c=>c==="auscultation"||c.includes("auscultation")&&!c.includes("lung")]),u=t([c=>c==="region"||c.includes("region")]),y=t([c=>c==="inspection"||c.includes("inspection")]),v=t([c=>c.includes("light palpation")]),h=t([c=>c.includes("deep palpation")]),N=t([c=>c.includes("auscultation")&&c!=="auscultation"&&!c.includes("lung")]),$=t([c=>c==="auscultation lung"||c==="auscultation_lung"]),b=U(t([c=>c.includes("trachea")])),_=b?b.includes("central")?"Central":"Deviated":"",m=t([c=>c.includes("jvp")]),k=t([c=>c.includes("shifting dullness")]),T=t([c=>c.includes("fluid thrill")]);return{general:t([c=>c==="general"||c.includes("general")]),temperature:t([c=>c.includes("temperature")]),pulseRate:t([c=>c==="pulse rate"||c.includes("pulse rate")]),systolic:t([c=>c.includes("systolic")]),diastolic:t([c=>c.includes("diastolic")]),respiratoryRate:t([c=>c.includes("respiratory rate")||c==="respiratory rate"]),oxygenSaturation:t([c=>c.includes("oxygen saturation")]),pupilsSymmetrical:t([c=>c.includes("pupils symmetrical")]),conjunctiva:t([c=>c.includes("conjunctiva")]),oralKs:t([c=>c.includes("oral ks")]),oralThrush:t([c=>c.includes("oral thrush")||c.includes("candidosis")]),lymphadenopathy:t([c=>c.includes("lymphadenopathy")]),jvpRaised:m&&/^\d+(\.\d+)?$/.test(m)?`${m} cm`:m,headNeckOther:t([c=>c==="other"]),trachea:_,symmetricalExpansion:t([c=>c.includes("symmetrical expansion")]),symmetricalExpansionDescription:t([c=>c==="description"||c.includes("description")&&!c.includes("additional")]),apexBeat:t([c=>c.includes("apex beat")]),thrillHeaves:t([c=>c.includes("thrill")||c.includes("thrill heaves")]),auscultationHeart:r,lungCondition:t([c=>c.includes("lung condition")||c==="condition"]),lungPosition:t([c=>c.includes("lung position")]),lungAuscultation:$,abdomenRegion:u,abdomenInspection:y,abdomenLightPalpation:v,abdomenDeepPalpation:h,abdomenAuscultation:N,abdomenShiftingDullness:k,abdomenFluidThrill:T,oedema:t([c=>c.includes("oedema")]),skinRash:t([c=>c.includes("skin rash")||c==="rash"]),herpesScar:t([c=>c.includes("herpes zoster")]),neckStiffness:t([c=>c.includes("neck stiffness")]),eyeOpeningResponse:t([c=>c.includes("eye opening response")]),verbalResponse:t([c=>c.includes("verbal response")]),motorResponse:t([c=>c.includes("motor response")]),cnPupil:t([c=>c==="pupil"||c.includes("pupil:")]),cnVisualField:t([c=>c.includes("visual field")]),cnEyeMovements:t([c=>c.includes("eye movements")&&c.includes("nystagmus")]),cnFacial:t([c=>c.includes("facial")||c.includes("eye movements/sensation")]),cnHearing:t([c=>c.includes("hearing")]),cnTongue:t([c=>c.includes("tongue movement")||c.includes("tongue")]),cnCoughGag:t([c=>c.includes("cough")||c.includes("gag")]),pnPower:t([c=>c==="power"||c.includes("power")]),pnTone:t([c=>c==="tone"||c.includes("tone")]),pnReflexes:t([c=>c.includes("reflexes")]),pnPlantars:t([c=>c.includes("plantars")]),pnSensation:t([c=>c==="sensation"||c.includes("sensation")&&!c.includes("facial")]),pnCoordination:t([c=>c.includes("coordination")])}}),Xe=s=>{const t=s?.children??s?.child??s?.groupMembers??[];return Array.isArray(t)?t:[]},it=s=>s.flatMap(t=>Xe(t).map(r=>({zone:String(ie(r)??"").trim(),findings:Xe(r).map(u=>({title:z(u),value:String(ie(u)??"").trim()})).filter(u=>u.title&&u.value)}))).filter(t=>t.zone&&t.findings.length>0),yt=q(()=>{const s=D.value||[],t=r=>s.filter(u=>Xe(u).length>0&&r(U(z(u))));return{respiratory:it(t(r=>r.includes("lung position"))),abdomen:it(t(r=>r==="palpation"))}}),nt=q(()=>{const s=I.value?.["Review of Systems"]||[];return ge(s)}),Ut=q(()=>Et(nt.value)),at=s=>{const t=new Map;return s.forEach(r=>{const u=String(z(r));if(!u)return;const y=new Date(r?.obs_datetime||0).getTime(),v=t.get(u),h=v?new Date(v?.obs_datetime||0).getTime():-1;(!v||y>=h)&&t.set(u,r)}),Array.from(t.values())},$t=s=>[...s||[]].sort((t,r)=>new Date(r?.obs_datetime||0).getTime()-new Date(t?.obs_datetime||0).getTime()),Pt=s=>{const t=new Set;return(s||[]).filter(r=>{if(Xe(r).length>0)return!0;const u=`${z(r)}::${U(ie(r))}`;return t.has(u)?!1:(t.add(u),!0)})},G=(s,t=[])=>{const r={};for(const u of t)s[u]&&(r[u]=s[u]);return Object.entries(s).forEach(([u,y])=>{r[u]||(r[u]=y)}),r},a=q(()=>{const s={},t=pt(O.value);for(const r of t){const u=mt(r?.concept_name||r?.concept_id||"");s[u]||(s[u]=[]),s[u].push(r)}return G(s,["Presenting Complaints","Past Medical History","Past Surgical History","Family History","Social History","Allergies","Gynecological History","Review of Systems","Physical Examination","Working Differential Diagnosis","Investigations","Initial Management","Other"])}),I=q(()=>{const s={},t=pt(D.value);for(const r of t){const u=Ji(r?.concept_name||r?.concept_id||"");s[u]||(s[u]=[]),s[u].push(r)}return G(s,Qi)}),Z=q(()=>{const s={};for(const t of R.value){const r=wt(t?.concept_name||t?.concept_id||"");s[r]||(s[r]=[]),s[r].push(t)}return G(s,["Complaints","Obstetric And Gynaecology History","Medical History","Habits","Vital Signs","General Examination","Impression","Plan"])}),g=async()=>{ee.value=!0;try{const t=(await se(S.SURGICAL_NOTES_TEMPLATE)).flatMap(v=>v.obs||[]),r=t.map(v=>F.toStandardHisFormat(v?.obs_datetime)).filter(Boolean).sort().pop(),u=r?t.filter(v=>F.toStandardHisFormat(v?.obs_datetime)===r):[],y=await je(u);O.value=at(y)}catch(s){console.error("Failed to load surgical notes records:",s),O.value=[]}finally{ee.value=!1}},f=async()=>{_e.value=!0;try{const t=(await se(S.MEDICAL_IN_PATIENT)).flatMap(u=>u.obs||[]),r=await je($t(t));D.value=Pt(r)}catch(s){console.error("Failed to load medical inpatient records:",s),D.value=[]}finally{_e.value=!1}},W=async()=>{de.value=!0;try{const t=(await se(S.GYNEACOLOGY_WARD)).flatMap(v=>v.obs||[]),r=t.map(v=>F.toStandardHisFormat(v?.obs_datetime)).filter(Boolean).sort().pop(),u=r?t.filter(v=>F.toStandardHisFormat(v?.obs_datetime)===r):[],y=await je(u);R.value=at(y)}catch(s){console.error("Failed to load gyneacology ward records:",s),R.value=[]}finally{de.value=!1}},re={all:"Clinical Notes",surgical:"Surgical Notes",gyneacology:"Gyneacology Ward",medical:"Medical Inpatient"},Wt=async()=>{await Rs(),await new Promise(s=>{if(typeof window>"u"||!window.requestAnimationFrame){s();return}window.requestAnimationFrame(()=>window.requestAnimationFrame(()=>s()))})},is=s=>s.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;"),ns=()=>{const s=window.open("","_blank","width=900,height=1000");return s?(s.document.open(),s.document.write("<!doctype html><html><head><title>Preparing clinical notes...</title></head><body>Preparing clinical notes...</body></html>"),s.document.close(),s):(et("Please allow pop-ups to download clinical notes."),null)},as=s=>{s.querySelectorAll("button, .clinical-notes-actions, .navigation-arrows, .scroll-indicator, .menu-trigger, .expand-icon, .refresh-btn, .actions, .demographics-actions, .three-dot-menu, .patient-card-menu, ion-icon, ion-button").forEach(t=>t.remove()),s.querySelectorAll(".apexcharts-toolbar, .apexcharts-menu, .apexcharts-zoom-icon, .apexcharts-zoomin-icon, .apexcharts-zoomout-icon, .apexcharts-pan-icon, .apexcharts-reset-icon, .apexcharts-menu-icon").forEach(t=>t.remove()),s.querySelectorAll(".apexcharts-legend").forEach(t=>t.remove())},Hs=()=>{const s=document.querySelector(".clinical-notes-section"),t=s?.querySelector(".clinical-notes-demographics")?.cloneNode(!0),r=s?.querySelector(".clinical-notes-list")?.cloneNode(!0);if(t&&as(t),r&&as(r),!r)return"";const u=re[o.value],y=!!r.querySelector(".clinical-notes-list-header");return`
            <main class="clinical-notes-print-document">
                ${t?`<section class="clinical-notes-print-demographics">${t.innerHTML}</section>`:""}
                ${y?"":`<h1 class="notes-print-title">${is(u)}</h1>`}
                ${r.outerHTML}
            </main>
        `},Fs=(s,t)=>`
<!doctype html>
<html>
<head>
<meta charset="utf-8" />
<title>${is(t)}</title>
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
${s}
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
`,os=async s=>{await Wt();const t=Hs();if(!t.trim()){s.close(),et("No clinical notes content available to download.");return}const r=re[o.value];s.document.open(),s.document.write(Fs(t,r)),s.document.close()},Yt=async()=>{const s=ns();s&&await os(s)},Bs=async()=>{if(!J.value.length){et("No clinical notes records available to download.");return}const s=ns();if(!s)return;const t={...Ne.value};Ne.value=J.value.reduce((r,u)=>(r[u.id]=!0,r),{...Ne.value});try{await Wt(),typeof window<"u"&&window.dispatchEvent(new Event("resize")),await Wt(),await os(s)}finally{Ne.value=t}},Vs=async()=>{if(o.value==="all"){await Bs();return}if(o.value==="surgical"){if(!O.value.length){et("No surgical notes records available to download.");return}await Yt();return}if(o.value==="medical"){if(!D.value.length){et("No medical inpatient records available to download.");return}await Yt();return}if(o.value==="gyneacology"){if(!R.value.length){et("No gyneacology ward records available to download.");return}await Yt();return}et("Please select Surgical Notes, Gyneacology, Medical Inpatient, or All to download.")},U=s=>String(s??"").trim().toLowerCase(),se=async s=>{const t=await Lt.getObsByEncounterId(s),r=p.programFilter?t.map(y=>({...y,obs:(y?.obs||[]).filter(v=>p.programFilter(Number(v?.program_id)))})).filter(y=>y.obs.length>0):t,u=Mt();return u.hasSelection?r.map(y=>({...y,obs:(y?.obs||[]).filter(v=>u.matchesObs(v))})).filter(y=>(y?.obs||[]).length>0):r},oe=s=>{if(!Array.isArray(s)||s.length===0)return null;const t=r=>{const u=r?.encounter_datetime;if(u){const v=new Date(u).getTime();if(Number.isFinite(v))return v}const y=(r?.obs||[]).map(v=>new Date(v?.obs_datetime||0).getTime()).filter(v=>Number.isFinite(v)&&v>0);return y.length?Math.max(...y):-1};return s.reduce((r,u)=>t(u)>t(r)?u:r,s[0])},Ee=s=>{const t=new Date(s);if(!Number.isFinite(t.getTime()))return"";const r=t.toLocaleDateString("en-US",{month:"long",day:"numeric",year:"numeric"}),u=t.toLocaleTimeString("en-US",{hour:"numeric",minute:"2-digit",second:"2-digit",hour12:!0});return`${r} at ${u}`},Ie=async s=>{const t=Number(s);if(!Number.isFinite(t)||t<=0)return"Unknown";if(Ue.has(t))return Ue.get(t);try{const r=await Wi.getUserByID(t),u=r?.name||r?.username||`User #${t}`;return Ue.set(t,u),u}catch{const u=`User #${t}`;return Ue.set(t,u),u}},K=(s,t)=>{const r=(s||[]).find(u=>t(U(z(u))));return r?String(ie(r)??"").trim():""},zs=s=>s?.value_coded??s?.valueCoded??s?.answer_concept_id??s?.value?.concept_id??s?.value?.conceptId??s?.value?.concept?.concept_id??s?.value?.concept?.id,bt=s=>s?Lt.flattenObservationTree(Array.isArray(s?.obs)?s.obs:[]):[],ls=s=>{const t=s?.encounter_datetime||s?.obs?.[0]?.obs_datetime;if(!t)return"";try{return F.toStandardHisFormat(t)}catch{return""}},qt=(s,t)=>{const r=Array.isArray(s)?s.filter(Boolean):[],u=t?r.filter(y=>ls(y)===t):[];return oe(u.length?u:r)},Kt=s=>{const t=s?.obs||s?.children||s?.child||s?.groupMembers||[];return Array.isArray(t)?t:[]},rs=s=>s.includes("workstation")||s==="location"||s.includes("patient care area")||s.includes("triage result")||s.includes("triage category"),Gs=s=>/\b(hour|hours|day|days|week|weeks|month|months|year|years|minute|minutes)\b/i.test(s),Ct=s=>/^\d+(\.\d+)?$/.test(s.trim()),cs=async s=>{const t=String(s??"").trim(),r=Number(t);if(!t||!Number.isFinite(r)||r<=0)return"";if(Fe.has(r))return Fe.get(r)||"";try{const u=String(await ft.getConceptName(r)||"").trim();return Fe.set(r,u),u}catch{return Fe.set(r,""),""}},ds=async s=>{const t=String(s??"").trim();return!t||!Ct(t)?t:await cs(t)||t},js=(s,t)=>{const r=String(s??"").trim(),u=String(t??"").trim();return r?u&&r.toLowerCase().includes(u.toLowerCase())?r:u?`${r} ${u}`:r:""},us=s=>!s||Ct(s)||rs(s)||s==="presenting complaints"||s==="presenting complaint"||s.includes("duration")||s.includes("workstation"),Us=async s=>{const t=Array.isArray(s?.obs)?s.obs:[],r=[],u=async v=>{const h=String(await ds(z(v))).trim(),N=U(h),b=String(ie(v)??"").trim().split(" - ")[0].trim(),_=zs(v),m=b&&Ct(b)&&await cs(_??b)||b;return!m||Gs(m)||Ct(m)?us(N)?"":h:m},y=v=>{const h=String(v??"").trim();h&&!r.includes(h)&&r.push(h)};for(const v of t){const h=U(await ds(z(v)));if(!h||rs(h))continue;const N=r.length;(await Promise.all(Kt(v).map(u))).filter(Boolean).forEach(y),r.length===N&&y(await u(v))}return r.length||(await Promise.all(bt(s).map(u))).filter(Boolean).forEach(y),r.length?r.map((v,h)=>`(${h+1}). ${v}`).join(", "):"N/A"},Ws=(s,t)=>{const r=K(s,w=>w.includes("temperature")),u=K(s,w=>w==="pulse"||w.includes("pulse rate")),y=K(s,w=>w.includes("heart rate")),v=K(s,w=>w.includes("systolic")),h=K(s,w=>w.includes("diastolic")),N=K(s,w=>w.includes("respiratory")),$=(s||[]).find(w=>/(?:oxygen saturation|spo2|sao2)/.test(U(z(w)))),b=$?String(ie($)??"").trim():"",_=Ot($),m=K(s,w=>w.includes("glucose")&&!w.includes("unit")),k=K(s,w=>w.includes("glucose")&&w.includes("unit"))||(m?"mmol/l":""),T=K(s,w=>w==="avpu"||w.includes("avpu"))||K(t,w=>w==="avpu"||w.includes("avpu")||w.includes("level of consciousness")),c=[];return r&&c.push(`Temperature: ${r} °C`),u&&c.push(`Pulse: ${u} bpm`),y&&c.push(`Heart: ${y} bpm`),(v||h)&&c.push(`BP: ${v||"-"}${h?`/${h}`:""} mmHg`),N&&c.push(`Respiratory: ${N} breaths/min`),b&&c.push(`Oxygen: ${b}${/%\s*$/.test(b)?"":"%"}${_?` (${_==="Yes"?"on oxygen":"room air"})`:""}`),m&&c.push(`Glucose: ${js(m,k)}`),T&&c.push(`AVPU: ${T}`),c.length?c.join(" "):"N/A"},ms=(s,t)=>s?.obs_datetime||s?.obsDatetime||s?.date_created||t,Ys=s=>{const t=F.toStandardHisDisplayFormat(s),r=F.toStandardHisTimeFormat(s);return[t,r].filter(Boolean).join(" ")},qs=s=>{const t=String(ie(s)??"").trim(),r=Number.parseFloat(t);return Number.isFinite(r)?r:null},Ks=async s=>{const t={systolic:[],diastolic:[],temperature:[],heartRate:[],respiratoryRate:[],oxygenSaturation:[],glucose:[],peakExpiratoryFlowRate:[],urineDipstickKetones:[]};for(const u of s||[]){const v=(Array.isArray(u?.obs)?u.obs:[]).filter(h=>U(z(h))==="triage result"&&Kt(h).length>0);for(const h of v){const N=Lt.flattenObservationTree(Kt(h)),$=ms(h,u?.encounter_datetime);for(const b of N){const _=U(z(b)),m=qs(b);if(m===null)continue;const k=ms(b,$),T=k?Ys(k):"";T&&(_.includes("systolic")?t.systolic.push({x:T,y:m}):_.includes("diastolic")?t.diastolic.push({x:T,y:m}):_.includes("temperature")?t.temperature.push({x:T,y:m}):_.includes("heart rate")?t.heartRate.push({x:T,y:m}):_.includes("respiratory")?t.respiratoryRate.push({x:T,y:m}):_.includes("oxygen")||_.includes("spo2")||_.includes("sao2")?t.oxygenSaturation.push({x:T,y:m}):_.includes("glucose")?t.glucose.push({x:T,y:m}):_.includes("peak expiratory")?t.peakExpiratoryFlowRate.push({x:T,y:m}):_.includes("urine")&&_.includes("ketone")&&t.urineDipstickKetones.push({x:T,y:m}))}}}return Object.values(t).some(u=>u.length>0)?{charts:[{key:"bloodPressure",title:"Blood Pressure (BP)",series:[{name:"Systolic",data:t.systolic},{name:"Diastolic",data:t.diastolic}],colors:["#2563eb","#e11d48"]},{key:"temperature",title:"Temperature (°C)",series:[{name:"Temperature",data:t.temperature}],colors:["#8b5cf6"]},{key:"heartRate",title:"Heart Rate (bpm)",series:[{name:"Heart Rate",data:t.heartRate}],colors:["#14b8a6"]},{key:"respiratoryRate",title:"Respiratory Rate (breaths/min)",series:[{name:"Respiratory Rate",data:t.respiratoryRate}],colors:["#db2777"]},{key:"oxygenSaturation",title:"Oxygen Saturation (O₂ Sat)",series:[{name:"Oxygen Saturation",data:t.oxygenSaturation}],colors:["#f59e0b"]},{key:"glucose",title:"Glucose (mmol/L)",series:[{name:"Glucose",data:t.glucose}],colors:["#0891b2"]},{key:"peakExpiratoryFlowRate",title:"Peak Expiratory Flow Rate (L/min)",series:[{name:"PEFR",data:t.peakExpiratoryFlowRate}],colors:["#16a34a"]},{key:"urineDipstickKetones",title:"Urine Dipstick Ketones",series:[{name:"Ketones",data:t.urineDipstickKetones}],colors:["#7c3aed"]}]}:null},Zs=async()=>{pe.value=!0,Se.value=null;try{const s=await se(S.VITALS);Se.value=await Ks(s||[])}catch(s){console.error("Failed to load monitoring chart records:",s),Se.value=null}finally{pe.value=!1}},Xs=[ue.phala,ue.water,ue.oralFluids,ue.ivFluids],Js=[ue.urineVolume,ue.urineAppearance,ue.vomitVolume,ue.vomitColour],Qs=[ue.bristolType,ue.stoolColour,ue.sampleSent,ue.labPanel],Zt=(s,t)=>t.map(r=>{const u=(s||[]).filter(v=>U(z(v))===U(r)),y=ht(u.map(v=>ie(v)));return y.length===0?null:{title:r,value:y.join(", ")}}).filter(Boolean),ps=s=>s.reduce((t,r)=>{const u=Number.parseFloat(String(r.value));return Number.isFinite(u)?t+u:t},0),ei=async s=>{const t=(s||[]).filter(Boolean).map(r=>{const u=bt(r),y=K(u,c=>c===U(ue.entryDate)),v=K(u,c=>c===U(ue.entryTime)),h=Zt(u,Xs),N=Zt(u,Js),$=Zt(u,Qs),b=K(u,c=>c===U(ue.comments)),_=ps(h),m=ps(N.filter(c=>[ue.urineVolume,ue.vomitVolume].includes(c.title))),k=_-m,T=new Date(r?.encounter_datetime||r?.obs?.[0]?.obs_datetime||0).getTime();return{id:r?.encounter_id||r?.encounterId||`${y}-${v}-${T}`,entryDate:y||F.toStandardHisDisplayFormat(r?.encounter_datetime||r?.obs?.[0]?.obs_datetime),entryTime:v||F.toStandardHisTimeFormat(r?.encounter_datetime||r?.obs?.[0]?.obs_datetime),intake:h,output:N,stool:$,comments:b,totalIntake:_,totalOutput:m,balance:k,balanceLabel:`${k>0?"+":""}${k} mL`,createdAt:T}}).filter(r=>r.intake.length||r.output.length||r.stool.length||r.comments).sort((r,u)=>u.createdAt-r.createdAt);return t.length?{entries:t}:null},ti=async()=>{Be.value=!0,Ae.value=null;try{const s=await se(S.FLUID_BALANCE_AND_STOOL_MONITORING);Ae.value=await ei(s||[])}catch(s){console.error("Failed to load fluid balance and stool monitoring records:",s),Ae.value=null}finally{Be.value=!1}},si=async()=>{we.value=!0,le.value=null;try{const[s,t,r,u,y]=await Promise.all([se(S.TRIAGE_RESULT),se(S.TRIAGE_PRESENTING_COMPLAINTS),se(S.PRESENTING_COMPLAINTS),se(S.VITALS),se(S.CONSCIOUSNESS)]),v=[...t||[],...r||[]],h=oe(s||[]),N=oe([oe(v),oe(u||[]),oe(y||[])].filter(Boolean)),$=h||N;if(!$)return;const b=ls($),_=qt(v,b),m=qt(u||[],b),k=qt(y||[],b),T=bt(h),c=bt(m),w=bt(k),Q=await Us(_),xe=Ws(c,w),ae=K(T,fe=>fe.includes("triage")&&(fe.includes("category")||fe.includes("result")||fe.includes("cat")))||"N/A",ce=K(T,fe=>fe.includes("patient care area"))||K(T,fe=>fe==="location")||"N/A",Me=h?.provider_id||h?.provider?.id||h?.creator||$?.provider_id||$?.provider?.id||$?.creator,B=await Ie(Me),P=Ee(h?.encounter_datetime||$?.encounter_datetime||$?.obs?.[0]?.obs_datetime),Pe=P?`created by ${B} on ${P}.`:`created by ${B}.`;le.value={presentingComplaints:Q,vitalSigns:xe,triageCategory:ae,patientCareArea:ce,createdByLine:Pe}}catch(s){console.error("Failed to load triage information:",s),le.value=null}finally{we.value=!1}},ht=s=>{const t=(s||[]).map(r=>String(r??"").trim()).filter(Boolean);return Array.from(new Set(t))},ge=(s,t)=>{const r=t?.flattenChildren?Lt.flattenObservationTree(s||[]):s||[];return at(r).map(y=>{const v=String(z(y)||"").trim()||"Observation";let h=String(ie(y)??"").trim();if(!h)return null;const N=Ot(y);return N&&/(?:oxygen saturation|spo2|sao2)/.test(U(v))&&(h=`${h}${/%\s*$/.test(h)?"":"%"} (${N==="Yes"?"on oxygen":"room air"})`),{title:v,value:h}}).filter(Boolean)},ii=async()=>{be.value=!0,he.value=null;try{const s=[S.AIRWAY_ASSESSMENT,S.BREATHING_ASSESSMENT,S.CIRCULATION_ASSESSMENT,S.DISABILITY_ASSESSMENT,S.EXPOSURE_ASSESSMENT],t=await Promise.all(s.map(m=>se(m))),r=new Map(s.map((m,k)=>[m,t[k]||[]])),u=t.flat(),y=oe(u);if(!y)return;const v=F.toStandardHisFormat(y?.encounter_datetime)||"",h=[{id:S.AIRWAY_ASSESSMENT,title:"Airway"},{id:S.BREATHING_ASSESSMENT,title:"Breathing"},{id:S.CIRCULATION_ASSESSMENT,title:"Circulation"},{id:S.DISABILITY_ASSESSMENT,title:"Disability"},{id:S.EXPOSURE_ASSESSMENT,title:"Exposure"}],N={};for(const m of h){const k=r.get(m.id)||[],c=(v?k.filter(Q=>F.toStandardHisFormat(Q?.encounter_datetime)===v):k).flatMap(Q=>Q?.obs||[]),w=ge(c);w.length&&(N[m.title]=w)}const $=await Ie(y?.provider_id),b=Ee(y?.encounter_datetime),_=b?`created by ${$} on ${b}.`:`created by ${$}.`;he.value={sections:N,createdByLine:_}}catch(s){console.error("Failed to load primary survey:",s),he.value=null}finally{be.value=!1}},ni=async()=>{Ve.value=!0,Oe.value=null;try{const s=[S.ALLERGIES,S.REVIEW_OF_SYSTEMS,S.MEDICAL_HISTORY,S.OBSTETRIC_HISTORY,S.SUMMARY_ASSESSMENT,S.PRESCRIPTION,S.PRESENTING_COMPLAINTS,S.TRIAGE_PRESENTING_COMPLAINTS],t=await Promise.all(s.map(ae=>se(ae))),r=new Map(s.map((ae,ce)=>[ae,t[ce]||[]])),u=t.flat(),y=oe(u);if(!y)return;const v=F.toStandardHisFormat(y?.encounter_datetime)||"",h=(ae,ce)=>{if(!ce.length)return ae;const Me=ce.map(B=>B.toLowerCase());return ae.filter(B=>{const P=(B.title||"").toLowerCase();return Me.some(Pe=>P.includes(Pe))})},N=async(ae,ce)=>{const Me=v?ae.filter(De=>F.toStandardHisFormat(De?.encounter_datetime)===v):ae,B=oe(Me),P=Me.flatMap(De=>De?.obs||[]);let Pe=ge(P,{flattenChildren:ce?.flattenChildren});ce?.filterTitleIncludes?.length&&(Pe=h(Pe,ce.filterTitleIncludes));const fe=await Ie(B?.provider_id),ot=Ee(B?.encounter_datetime),Je=ot?`${fe} ${ot}`:fe;return{items:Pe,createdByLine:Je?` ${Je}`:""}},$=await N([...r.get(S.PRESENTING_COMPLAINTS)||[],...r.get(S.TRIAGE_PRESENTING_COMPLAINTS)||[]],{flattenChildren:!0}),b=await N(r.get(S.ALLERGIES)||[]),_=await N(r.get(S.PRESCRIPTION)||[],{filterTitleIncludes:["medication history"]}),m=r.get(S.MEDICAL_HISTORY)||[],k=r.get(S.OBSTETRIC_HISTORY)||[],T=[...m,...k],c=await N(T),w=await N(r.get(S.REVIEW_OF_SYSTEMS)||[]),Q=r.get(S.SUMMARY_ASSESSMENT)||[],xe=await N(Q,{filterTitleIncludes:["last meal","meal"]});Oe.value={cards:{symptoms:$,events:w,allergies:b,medications:_,priorConditions:c,lastMeal:xe}}}catch(s){console.error("Failed to load SAMPLE history:",s),Oe.value=null}finally{Ve.value=!1}},ai=async()=>{We.value=!0,$e.value=null;try{const s=[S.GENERAL_INFORMATION,S.HEAD_AND_NECK_ASSESSMENT,S.CHEST_ASSESSMENT,S.ABDOMEN_AND_PELVIS_ASSESSMENT,S.EXTREMITIES_ASSESSMENT,S.NEUROLOGICAL_EXAMINATION],t=await Promise.all(s.map(m=>se(m))),r=new Map(s.map((m,k)=>[m,t[k]||[]])),u=t.flat(),y=oe(u);if(!y)return;const v=F.toStandardHisFormat(y?.encounter_datetime)||"",h=[{id:S.GENERAL_INFORMATION,title:"General Information"},{id:S.HEAD_AND_NECK_ASSESSMENT,title:"Head and Neck"},{id:S.CHEST_ASSESSMENT,title:"Chest"},{id:S.ABDOMEN_AND_PELVIS_ASSESSMENT,title:"Abdomen and Pelvis"},{id:S.EXTREMITIES_ASSESSMENT,title:"Extremities"},{id:S.NEUROLOGICAL_EXAMINATION,title:"Neurological"}],N={};for(const m of h){const k=r.get(m.id)||[],c=(v?k.filter(Q=>F.toStandardHisFormat(Q?.encounter_datetime)===v):k).flatMap(Q=>Q?.obs||[]),w=ge(c);w.length&&(N[m.title]=w)}const $=await Ie(y?.provider_id),b=Ee(y?.encounter_datetime),_=b?`created by ${$} on ${b}.`:`created by ${$}.`;$e.value={sections:N,createdByLine:_}}catch(s){console.error("Failed to load secondary survey:",s),$e.value=null}finally{We.value=!1}},oi=async()=>{ut.value=!0,Ye.value=null;try{const s=await se(S.OUTPATIENT_DIAGNOSIS),t=oe(s);if(!t)return;const r=F.toStandardHisFormat(t?.encounter_datetime)||"",y=(r?s.filter(m=>F.toStandardHisFormat(m?.encounter_datetime)===r):s).flatMap(m=>m?.obs||[]),v=await je(y),h={},N=ge(v);N.length&&(h["Outpatient Diagnosis"]=N);const $=await Ie(t?.provider_id),b=Ee(t?.encounter_datetime),_=b?`created by ${$} on ${b}.`:`created by ${$}.`;Ye.value={sections:h,createdByLine:_}}catch(s){console.error("Failed to load diagnosis:",s),Ye.value=null}finally{ut.value=!1}},li=async()=>{tt.value=!0,ze.value=null;try{const s=[S.BEDSIDE_INVESTIGATION_PLAN,S.LAB_ORDERS_PLAN],t=await Promise.all(s.map(b=>se(b))),r=new Map(s.map((b,_)=>[b,t[_]||[]])),u=t.flat(),y=oe(u);if(!y)return;const v=F.toStandardHisFormat(y?.encounter_datetime)||"",h=async b=>{const _=v?b.filter(xe=>F.toStandardHisFormat(xe?.encounter_datetime)===v):b,m=oe(_),k=_.flatMap(xe=>xe?.obs||[]),T=ge(k),c=await Ie(m?.provider_id),w=Ee(m?.encounter_datetime),Q=w?`${c} ${w}`:c;return{items:T,createdByLine:Q?` ${Q}`:""}},N=await h(r.get(S.LAB_ORDERS_PLAN)||[]),$=await h(r.get(S.BEDSIDE_INVESTIGATION_PLAN)||[]);ze.value={cards:{labOrdersPlan:N,bedsidePlan:$}}}catch(s){console.error("Failed to load laboratory / radiology findings:",s),ze.value=null}finally{tt.value=!1}},ri=async()=>{te.value=!0,Ge.value=null;try{const s=[S.NON_PHARMACOLOGICAL,S.PATIENT_CARE_AREA,S.PRESCRIPTION],t=await Promise.all(s.map(m=>se(m))),r=new Map(s.map((m,k)=>[m,t[k]||[]])),u=Mt(),y=Xi(M.patient,m=>{const k=Number(m?.program_id);return p.programFilter&&k>0&&!p.programFilter(k)?!1:u.matchesObs({visit_id:m?.visit_id,obs_datetime:m?.start_date||m?.encounter_date})});if(!t.some(m=>m.length)&&!y.length)return;const v=(m,k=[])=>m.flatMap(T=>(T?.obs||[]).filter(c=>!c?.voided).map(c=>({providerId:Number(c?.provider_id??T?.provider_id)||null,providerName:`${c?.provider_name??""}`.trim(),at:`${c?.obs_datetime||c?.encounter_datetime||T?.encounter_datetime||""}`,title:String(z(c)||"").trim(),value:String(ie(c)??"").trim()})).filter(c=>!k.some(w=>c.title.toLowerCase().includes(w)))),h=m=>/\d{1,2}:\d{2}/.test(m)?Ee(m):F.toStandardHisDisplayFormat(m),N=async m=>{const k=m.map(w=>F.toStandardHisFormat(w.at)).filter(Boolean).sort().pop()||"",T=u.hasSelection?m:m.filter(w=>F.toStandardHisFormat(w.at)===k);return{submissions:await Promise.all(al(T).map(async w=>({byLine:[w.providerName||await Ie(w.providerId),h(w.at)].filter(Boolean).join(" · "),items:w.items})))}},$=await N(v(r.get(S.NON_PHARMACOLOGICAL)||[])),b=await N(v(r.get(S.PATIENT_CARE_AREA)||[])),_=await N([...v(r.get(S.PRESCRIPTION)||[],["medication history"]),...y.map(m=>({providerId:null,providerName:m.prescriber,at:m.prescribedAt,title:m.title,value:m.value}))]);Ge.value={cards:{nonPharmacological:$,patientCareArea:b,medications:_}}}catch(s){console.error("Failed to load patient management plan:",s),Ge.value=null}finally{te.value=!1}},ci=async s=>{const t=_=>_.flatMap(m=>m?.obs||[]).filter(m=>!m?.voided&&F.toStandardHisFormat(m?.obs_datetime)===s),[r,u]=(await Promise.all([se(S.PRESENTING_COMPLAINTS),se(S.ASSESSMENT)])).map(t),y=[],v=[];for(const _ of r.filter(m=>U(z(m))==="presenting complaint")){const m=(_?.children||_?.child||[])[0],k=m?z(m):await ft.getConceptName(Number(_?.value_coded))||String(_?.value_text||""),T=String(m?.value_text??"").trim();k&&v.push(T?`${k} (${T})`:k)}v.length&&y.push({title:"Presenting complaints",value:v.join(", ")});const h=K(r,_=>_==="history of presenting complaints");h&&y.push({title:"History of presenting complaints",value:h});const N=[{label:"Eye",concept:"eye opening response",weights:en,letter:"E"},{label:"Verbal",concept:"best verbal response",weights:tn,letter:"V"},{label:"Motor",concept:"best motor response",weights:sn,letter:"M"}],b=(await Promise.all(N.map(async _=>{const m=u.find(c=>U(z(c))===_.concept);if(!m)return null;const k=String(m?.value_text||await ft.getConceptName(Number(m?.value_coded))||"").trim(),T=Object.keys(_.weights).find(c=>U(c)===U(k));return{..._,answer:k,score:T?_.weights[T]:null}}))).filter(Boolean);if(b.length){const _=b.map(c=>`${c.label}: ${c.answer}`).join(", "),m=b.length===3&&b.every(c=>c.score!=null),k=m?b.reduce((c,w)=>c+w.score,0):null,T=m?` (${b.map(c=>`${c.letter}${c.score}`).join(" ")})`:"";y.push({title:"Glasgow Coma Scale",value:k!=null?`${k}/15${T} - ${_}`:_})}return y},di=async s=>{const t=b=>U(z(b))==="notes",r=s.flatMap(b=>b?.obs||[]).filter(b=>!b?.voided),u=b=>new Date(b?.obs_datetime||0).getTime()||0,y=r.filter(b=>t(b)&&String(b?.value_text??"").trim()).sort((b,_)=>u(_)-u(b)).map(b=>({text:String(b.value_text).trim(),dateTime:Ee(b.obs_datetime),author:String(b?.provider_name??"").trim()})),v=r.filter(b=>!t(b));if(!v.length)return{sections:{},createdByLine:"",notes:y,rounds:[]};const h=async b=>{const _=v.filter(ae=>F.toStandardHisFormat(ae.obs_datetime)===b),m=_.reduce((ae,ce)=>u(ce)>u(ae)?ce:ae),k={},T=b?await ci(b):[];T.length&&(k["Ward Round"]=T);const c=ge(await je(_));c.length&&(k["Continuation Sheet"]=c);const w=m.provider_name||await Ie(m.provider_id),Q=Ee(m.obs_datetime),xe=Q?`created by ${w} on ${Q}.`:`created by ${w}.`;return{dateTime:Q,sections:k,createdByLine:xe,time:u(m)}},N=[...new Set(v.map(b=>F.toStandardHisFormat(b.obs_datetime)||""))],$=(await Promise.all(N.map(h))).sort((b,_)=>_.time-b.time);return{sections:$[0].sections,createdByLine:$[0].createdByLine,notes:y,rounds:$}},vs=async(s={})=>{Ke.value=!0,ve.value=null;try{const t=await se(S.CONTINUATION_SHEET);if(s.withWardRoundEntries){ve.value=await di(t);return}const r=oe(t);if(!r)return;const u=F.toStandardHisFormat(r?.encounter_datetime)||"",y=u?t.filter(k=>F.toStandardHisFormat(k?.encounter_datetime)===u):t,v=await je(y.flatMap(k=>k?.obs||[])),h={},N=ge(v);N.length&&(h["Continuation Sheet"]=N);const $=r?.obs?.[0],b=$?.provider_name||await Ie(r?.provider_id??$?.provider_id),_=Ee(r?.encounter_datetime||$?.encounter_datetime||$?.obs_datetime),m=_?`created by ${b} on ${_}.`:`created by ${b}.`;ve.value={sections:h,createdByLine:m}}catch(t){console.error("Failed to load continuation notes:",t),ve.value=null}finally{Ke.value=!1}},ui=async()=>{Ce.value=!0,Le.value=null;try{const s=[S.DISPOSITION,S.AWAITING_SPECIALTY],t=await Promise.all(s.map(B=>se(B))),r=new Map(s.map((B,P)=>[B,t[P]||[]])),u=t.flat(),y=oe(u);if(!y)return;const v=F.toStandardHisFormat(y?.encounter_datetime)||"",h=async B=>{const P=v?B.filter(rt=>F.toStandardHisFormat(rt?.encounter_datetime)===v):B,Pe=oe(P),fe=P.flatMap(rt=>rt?.obs||[]),ot=ge(fe),Je=await Ie(Pe?.provider_id),De=Ee(Pe?.encounter_datetime),lt=De?`${Je} ${De}`:Je;return{items:ot,createdByLine:lt?` ${lt}`:""}},N=B=>{const P=(B||"").toLowerCase().trim();return P?P.includes("admission")||P.includes("ward")||P.includes("bed number")||P.includes("reason for admission")||P.includes("speciality department")?"admission":P.includes("death")||P.includes("cause of death")||P.includes("mortuary")||P.includes("family informed")||P.includes("relationship to deceased")||P.includes("last office")||P.includes("nr10")?"death":P.includes("transfer out")||P.includes("referred out")||P.includes("referral type")||P.includes("facility name")||P.includes("reason for transfer")?"transfer_out":P.includes("discharge home")||P.includes("discharge plan")||P.includes("followup plan")||P.includes("home care")||P.includes("followup details")||P.includes("discharge notes")||P.includes("specialist clinic")?"discharge_home":P.includes("absconded")||P.includes("last seen location")||P.includes("time of absconding")||P.includes("date of absconding")?"absconded":P.includes("refused hospital treatment")||P.includes("reason for refusal")||P.includes("plans to return")||P.includes("date of refusal")||P.includes("witness name")?"refused_treatment":"other":"other"},$=[{key:"admission",title:"Admission"},{key:"death",title:"Death"},{key:"transfer_out",title:"Transfer Out"},{key:"discharge_home",title:"Discharge Home"},{key:"absconded",title:"Absconded"},{key:"refused_treatment",title:"Refused Treatment"},{key:"other",title:"Other Disposition"}],b=await h(r.get(S.AWAITING_SPECIALTY)||[]),_=r.get(S.DISPOSITION)||[],m=v?_.filter(B=>F.toStandardHisFormat(B?.encounter_datetime)===v):_,k=oe(m),T=m.flatMap(B=>B?.obs||[]),c=ge(T),w={};for(const B of c){const P=N(B.title);w[P]||(w[P]=[]),w[P].push(B)}const Q=await Ie(k?.provider_id),xe=Ee(k?.encounter_datetime),ae=xe?`${Q} ${xe}`:Q,ce=ae?` ${ae}`:"",Me=$.map(B=>({key:B.key,title:B.title,items:w[B.key]||[],createdByLine:(w[B.key]||[]).length?ce:""})).filter(B=>B.items.length>0);Le.value={cards:{awaitingSpecialty:b},otherCards:Me}}catch(s){console.error("Failed to load disposition notes:",s),Le.value=null}finally{Ce.value=!1}},gs=async()=>{Re.value=!0,X.value=null,ke.value=[];try{const[s,t,r]=await Promise.all([se(S.NURSING_CARE_NOTES),se(S.SOAPIER_PRESCRIPTION),se(S.SOAPIER_DISPENSING)]),u=oe(s);if(!u)return;const y=s.flatMap(m=>m?.obs||[]).filter(m=>U(z(m))===U(Yi)&&!m?.voided),v=y.filter(m=>!(Number(m?.obs_id)>0)).reverse(),h=y.filter(m=>Number(m?.obs_id)>0).sort((m,k)=>Number(k.obs_id)-Number(m.obs_id)),N=async m=>{const k=m?qi(m):u?.obs||[],T=m?.obs_datetime||u?.encounter_datetime,c=F.toStandardHisFormat(T)||"",w=A=>{if(!Array.isArray(A)||A.length===0)return null;if(c){const ct=A.filter(bi=>F.toStandardHisFormat(bi?.encounter_datetime)===c);if(ct.length>0)return oe(ct)}return oe(A)},Q=w(t),xe=w(r),ae=Q?.obs||[],ce=xe?.obs||[],Me=K(k,A=>A==="subjective"||A.includes("subjective"))||"",B=K(k,A=>A==="objective"||A.includes("objective"))||"",P=K(k,A=>A==="assessment"||A.includes("assessment"))||"",Pe=ht(await Promise.all(k.filter(A=>U(z(A))==="nursing diagnosis").map(async A=>{const ct=ie(A);return A?.value_coded==null||ct!==A.value_coded?ct:await ft.getConceptName(Number(A.value_coded))||ct}))).join(", "),fe=K(k,A=>A==="plan"||A.includes("plan"))||"",ot=K(k,A=>A==="evaluation"||A.includes("evaluation"))||"",Je=K(k,A=>A==="replan"||A.includes("replan"))||"",De=(k||[]).find(A=>/(?:oxygen saturation|spo2|sao2)/.test(U(z(A)))),lt=De?String(ie(De)??"").trim():"",rt=Ot(De),bs=K(k,A=>A.includes("systolic")),Xt=K(k,A=>A.includes("diastolic")),hs=K(k,A=>A.includes("respiratory rate")||A==="respiratory rate"||A.includes("respiratory")),fs=K(k,A=>A==="pulse"||A.includes("pulse rate")),_s=K(k,A=>A.includes("temperature")),Qe=[];if(lt&&Qe.push(`SPO2: ${lt}${/%\s*$/.test(lt)?"":"%"}${rt?` (${rt==="Yes"?"on oxygen":"room air"})`:""}`),bs||Xt){const A=`${bs||"-"}${Xt?`/${Xt}`:""}`;Qe.push(`BP: ${A} mmHg`)}hs&&Qe.push(`Respiratory: ${hs} breaths/min`),fs&&Qe.push(`Pulse: ${fs} bpm`),_s&&Qe.push(`Temperature: ${_s} °C`);const mi=Qe.length?Qe.join(" "):"N/A",ks=ht(ce.filter(A=>U(z(A))==="procedures").map(A=>ie(A))),Ss=ht(ce.filter(A=>U(z(A))==="supportive care").map(A=>ie(A))),Tt=[];ks.length&&Tt.push(`Procedures: ${ks.join(", ")}`),Ss.length&&Tt.push(`Supportive care: ${Ss.join(", ")}`);const pi=Tt.length?Tt.join(`
`):"N/A",xs=ht(ae.filter(A=>U(z(A))==="drug given").map(A=>ie(A))),vi=xs.length?xs.join(", "):"N/A",ws=m?Ki(m):"",Ns=m?ws===String(_t.getUserID()??"")&&_t.getUserFullName()?_t.getUserFullName():await Ie(ws):await Ie(u?.provider_id),Jt=Ee(T),gi=Jt?`created by ${Ns} on ${Jt}.`:`created by ${Ns}.`,yi=m&&Zi(m,_t.getUserID(),_t.getSessionDate())?Number(m.obs_id):null;return{subjective:Me,objective:B,vitalSigns:mi,nursingDiagnoses:Pe,assessment:P,plan:fe,evaluation:ot,replan:Je,nonPharmacological:pi,medications:vi,createdAt:Jt,createdByLine:gi,editableNoteId:yi}},$=[...v,...h],b=["subjective","objective","assessment","plan","evaluation","replan"];if(!$.length&&!(u?.obs||[]).some(m=>b.includes(U(z(m)))))return;const _=$.length?await Promise.all($.map(N)):[await N(null)];ke.value=_,X.value=_[0]}catch(s){console.error("Failed to load SOAPIER notes:",s),X.value=null,ke.value=[]}finally{Re.value=!1}},ys=async s=>{o.value=s,s==="surgical"&&await g(),s==="medical"&&await f(),s==="gyneacology"&&await W(),s==="all"&&(await si(),await gs(),await Zs(),await ti(),await ii(),await ni(),await ai(),await oi(),await li(),await ri(),await vs(),await ui())};return{clinicalNotesView:o,loadSoapierNotes:gs,loadContinuationNotes:vs,surgicalNotesRecords:O,gyneacologyRecords:R,medicalInpatientRecords:D,clinicalNotesLoading:ee,gyneacologyLoading:de,medicalInpatientLoading:_e,expandedClinicalTiles:Ne,toggleClinicalTile:Ht,clinicalNotesAllLoading:Ft,refreshAllClinicalNotes:Bt,aetcClinicalTiles:J,triageSummary:le,soapierSummary:X,soapierSummaries:ke,monitoringChartSummary:Se,fluidBalanceSummary:Ae,primarySurveySummary:he,sampleHistorySummary:Oe,secondarySurveySummary:$e,diagnosisSummary:Ye,investigationPlanSummary:ze,patientManagementSummary:Ge,continuationSummary:ve,dispositionSummary:Le,surgicalNotesBySection:a,gyneacologyBySection:Z,medicalInpatientBySection:I,surgicalPhysicalExam:Nt,surgicalInitialManagement:Vt,surgicalPresenting:zt,surgicalPastMedicalHistoryItems:Gt,surgicalReviewOfSystemsItems:It,surgicalReviewOfSystemsCols:vt,surgicalPastSurgicalHistoryItems:jt,surgicalFamilyHistoryItems:Ze,surgicalSocialHistoryItems:ne,surgicalGynecologicalHistoryItems:gt,medicalInpatientPresenting:st,medicalInpatientPhysicalExam:At,medicalInpatientExamZones:yt,medicalReviewOfSystemsItems:nt,medicalReviewOfSystemsCols:Ut,getObsDisplayValue:ie,downloadClinicalNotesPdf:Vs,setClinicalNotesView:ys,loadMedicalInpatient:f}},ol={class:"clinical-notes-section print-area"},ll={class:"clinical-notes-actions"},rl={key:1,class:"clinical-notes-list"},cl={key:0,class:"clinical-notes-placeholder"},dl={key:1,class:"clinical-notes-placeholder"},ul={key:2,class:"clinical-notes-records surgical-notes-records"},ml={class:"clinical-notes-section-title"},pl={key:0,class:"clinical-notes-section-items"},vl={class:"pe-card"},gl={class:"pe-line"},yl={class:"pe-value"},bl={class:"pe-row4"},hl={class:"pe-line"},fl={class:"pe-value"},_l={class:"pe-line"},kl={class:"pe-value"},Sl={class:"pe-line"},xl={class:"pe-value"},wl={class:"pe-line"},Nl={class:"pe-value"},El={class:"pe-row3",style:{"margin-top":"10px"}},Il={class:"pe-line"},Al={class:"pe-value"},$l={class:"pe-line"},Pl={class:"pe-value"},Cl={class:"pe-line"},Tl={class:"pe-value"},Rl={class:"pe-line",style:{"margin-top":"10px"}},Ol={class:"pe-value"},Ll={class:"pe-line"},Ml={class:"pe-value"},Dl={class:"pe-line"},Hl={class:"pe-value"},Fl={class:"pe-line"},Bl={class:"pe-value"},Vl={class:"pe-line"},zl={class:"pe-value"},Gl={class:"pe-line"},jl={class:"pe-value"},Ul={class:"pe-table"},Wl={class:"pe-value"},Yl={class:"pe-value"},ql={class:"pe-value"},Kl={class:"pe-value"},Zl={class:"pe-value"},Xl={class:"pe-value"},Jl={key:1,class:"clinical-notes-section-items"},Ql={class:"im-card"},er={class:"im-row3"},tr={class:"im-line"},sr={class:"im-value"},ir={class:"im-line"},nr={class:"im-value"},ar={class:"im-line"},or={class:"im-value"},lr={key:2,class:"clinical-notes-section-items"},rr={class:"pm-card"},cr={class:"pc-block"},dr={class:"pc-line"},ur={class:"pc-value"},mr={class:"pc-line",style:{"margin-top":"10px"}},pr={class:"pc-value"},vr={key:3,class:"clinical-notes-section-items"},gr={class:"pm-card"},yr={class:"pm-list"},br={class:"pm-label"},hr={class:"pm-value"},fr={key:0,class:"pm-empty"},_r={key:4,class:"clinical-notes-section-items"},kr={class:"pm-card"},Sr={class:"ros-grid"},xr={class:"ros-col"},wr={class:"ros-label"},Nr={class:"ros-value"},Er={class:"ros-col"},Ir={class:"ros-label"},Ar={class:"ros-value"},$r={key:0,class:"pm-empty"},Pr={key:5,class:"clinical-notes-section-items"},Cr={class:"pm-card"},Tr={class:"pm-list"},Rr={class:"pm-label"},Or={class:"pm-value"},Lr={key:0,class:"pm-empty"},Mr={key:6,class:"clinical-notes-section-items"},Dr={class:"pm-card"},Hr={class:"pm-list"},Fr={class:"pm-label"},Br={class:"pm-value"},Vr={key:0,class:"pm-empty"},zr={key:7,class:"clinical-notes-section-items"},Gr={class:"pm-card"},jr={class:"pm-list"},Ur={class:"pm-label"},Wr={class:"pm-value"},Yr={key:0,class:"pm-empty"},qr={key:8,class:"clinical-notes-section-items"},Kr={class:"pm-card"},Zr={class:"pm-list"},Xr={class:"pm-label"},Jr={class:"pm-value"},Qr={key:0,class:"pm-empty"},ec={class:"surgical-record-label"},tc={class:"surgical-record-value"},sc={key:2,class:"clinical-notes-list"},ic={key:0,class:"clinical-notes-placeholder"},nc={key:1,class:"clinical-notes-placeholder"},ac={key:2,class:"clinical-notes-records gyne-notes-records"},oc={class:"clinical-notes-section-title"},lc={class:"gyne-record-label"},rc={class:"gyne-record-value"},cc={key:0,class:"clinical-notes-list"},dc={class:"clinical-notes-tab"},uc={class:"notes-header"},mc={key:0,class:"title"},pc={class:"subtitle"},vc={class:"actions"},gc={key:0,class:"skeleton-wrapper"},yc={key:1,class:"empty-state"},bc={class:"empty-icon-wrapper"},hc={key:2,class:"tiles-grid"},fc=["onClick"],_c={class:"tile-title-wrapper"},kc={class:"tile-title"},Sc={key:0,class:"observation-list"},xc={class:"obs-concept"},wc={key:0,class:"obs-value"},Nc={key:1},Ec={key:0,class:"no-observations"},Ic={key:1,class:"triage-summary-list"},Ac={class:"triage-summary-row"},$c={class:"triage-summary-content"},Pc={class:"triage-summary-row"},Cc={class:"triage-summary-content"},Tc={class:"triage-summary-row"},Rc={class:"triage-summary-content"},Oc={class:"triage-summary-row"},Lc={class:"triage-summary-content"},Mc={class:"triage-summary-created"},Dc={key:2},Hc={key:3},Fc={key:0,class:"no-observations"},Bc={key:1,class:"monitoring-chart-grid"},Vc={class:"monitoring-chart-title"},zc={key:0,class:"monitoring-chart-body"},Gc={key:1,class:"monitoring-chart-legend"},jc={key:2,class:"monitoring-chart-empty"},Uc={key:4},Wc={key:0,class:"no-observations"},Yc={key:1,class:"fluid-balance-entry-grid"},qc={class:"fluid-balance-card-header"},Kc={class:"fluid-balance-card-title"},Zc={class:"fluid-balance-card-subtitle"},Xc={class:"fluid-balance-sections"},Jc={class:"fluid-balance-section"},Qc={class:"fluid-balance-list"},ed={key:0,class:"fluid-balance-empty"},td={class:"fluid-balance-section"},sd={class:"fluid-balance-list"},id={key:0,class:"fluid-balance-empty"},nd={class:"fluid-balance-section"},ad={class:"fluid-balance-list"},od={key:0,class:"fluid-balance-empty"},ld={class:"fluid-balance-section"},rd={class:"fluid-balance-list"},cd={key:0},dd={key:5},ud={key:0,class:"no-observations"},md={key:1},pd={class:"survey-print-grid survey-print-grid--primary"},vd={class:"clinical-notes-section-title",style:{"font-size":"var(--mahis-text-md)"}},gd={class:"observation-list"},yd={class:"obs-concept"},bd={class:"obs-value"},hd={class:"tile-footer"},fd={key:6},_d={key:0,class:"no-observations"},kd={key:1,class:"sample-grid"},Sd={class:"sample-card"},xd={class:"sample-list"},wd={class:"sample-label"},Nd={class:"sample-value"},Ed={key:0,class:"sample-empty"},Id={class:"sample-footer"},Ad={class:"sample-card"},$d={class:"sample-list"},Pd={class:"sample-label"},Cd={class:"sample-value"},Td={key:0,class:"sample-empty"},Rd={class:"sample-footer"},Od={class:"sample-card"},Ld={class:"sample-list"},Md={class:"sample-label"},Dd={class:"sample-value"},Hd={key:0,class:"sample-empty"},Fd={class:"sample-footer"},Bd={class:"sample-card"},Vd={class:"sample-list"},zd={class:"sample-label"},Gd={class:"sample-value"},jd={key:0,class:"sample-empty"},Ud={class:"sample-footer"},Wd={class:"sample-card"},Yd={class:"sample-list"},qd={class:"sample-label"},Kd={class:"sample-value"},Zd={key:0,class:"sample-empty"},Xd={class:"sample-footer"},Jd={class:"sample-card"},Qd={class:"sample-list"},eu={class:"sample-label"},tu={class:"sample-value"},su={key:0,class:"sample-empty"},iu={class:"sample-footer"},nu={key:7},au={key:0,class:"no-observations"},ou={key:1},lu={class:"survey-print-grid survey-print-grid--secondary"},ru={class:"clinical-notes-section-title",style:{"font-size":"var(--mahis-text-md)"}},cu={class:"observation-list"},du={class:"obs-concept"},uu={class:"obs-value"},mu={class:"tile-footer"},pu={key:8},vu={key:0,class:"no-observations"},gu={key:1},yu={class:"clinical-notes-section-title",style:{"font-size":"var(--mahis-text-md)"}},bu={class:"observation-list"},hu={class:"obs-concept"},fu={class:"obs-value"},_u={class:"tile-footer"},ku={key:9},Su={key:0,class:"no-observations"},xu={key:1,class:"pm-grid"},wu={key:0,class:"pm-card"},Nu={class:"pm-list"},Eu={class:"pm-label"},Iu={class:"pm-value"},Au={class:"pm-footer"},$u={key:1,class:"pm-card"},Pu={class:"pm-list"},Cu={class:"pm-label"},Tu={class:"pm-value"},Ru={class:"pm-footer"},Ou={key:2,class:"no-observations"},Lu={key:10},Mu={key:0,class:"no-observations"},Du={key:1,class:"pm-grid"},Hu={class:"pm-card"},Fu={class:"pm-submission-by"},Bu={class:"pm-list"},Vu={class:"pm-label"},zu={class:"pm-value"},Gu={key:0,class:"pm-list"},ju={class:"pm-card"},Uu={class:"pm-submission-by"},Wu={class:"pm-list"},Yu={class:"pm-label"},qu={class:"pm-value"},Ku={key:0,class:"pm-list"},Zu={class:"pm-card"},Xu={class:"pm-submission-by"},Ju={class:"pm-list"},Qu={class:"pm-label"},em={class:"pm-value"},tm={key:0,class:"pm-list"},sm={key:11,class:"clinical-notes-list stacked-tile-section"},im={key:12},nm={key:0,class:"no-observations"},am={key:1},om={class:"clinical-notes-section-title",style:{"font-size":"var(--mahis-text-md)"}},lm={class:"observation-list"},rm={class:"obs-concept"},cm={class:"obs-value"},dm={class:"tile-footer"},um={key:13},mm={key:0,class:"no-observations"},pm={key:1,class:"pm-grid"},vm={class:"pm-card"},gm={class:"pm-list"},ym={class:"pm-label"},bm={class:"pm-value"},hm={key:0,class:"pm-empty"},fm={class:"pm-footer"},_m={class:"pm-card-title"},km={class:"pm-list"},Sm={class:"pm-label"},xm={class:"pm-value"},wm={key:0,class:"pm-empty"},Nm={class:"pm-footer"},Em={key:1,class:"clinical-notes-list"},Im={key:0,class:"clinical-notes-tab stacked-card"},Am={class:"clinical-notes-list"},$m={key:1,class:"clinical-notes-tab stacked-card"},Pm={class:"notes-accordion",open:""},Cm={class:"notes-accordion-header"},Tm={class:"notes-accordion-count"},Rm={class:"notes-accordion-body"},Om={key:0,class:"clinical-notes-placeholder"},Lm={class:"note-card-title"},Mm={class:"note-card-grid"},Dm={class:"note-card-title"},Hm={class:"note-card-body"},Fm={class:"tile-footer"},Bm={class:"notes-accordion",open:""},Vm={class:"notes-accordion-header"},zm={class:"notes-accordion-count"},Gm={class:"notes-accordion-body"},jm={key:0,class:"clinical-notes-placeholder"},Um={key:1,class:"note-card-grid"},Wm={class:"note-card-title"},Ym={class:"note-card-body"},qm={key:0,class:"note-card-author"},Km={key:2,class:"clinical-notes-tab stacked-card"},Zm={class:"notes-accordion",open:""},Xm={class:"notes-accordion-header"},Jm={class:"notes-accordion-count"},Qm={class:"notes-accordion-body"},ep={class:"notes-accordion",open:""},tp={class:"notes-accordion-body"},sp={key:4,class:"clinical-notes-placeholder"},Pp=Dt({__name:"PatientClinicalNotes",props:{soapierEditRoute:{},stacked:{type:Boolean},extraTiles:{},ownProgramId:{},healthCardTitle:{},healthCardSubtitle:{}},setup(p){const M=p,H=G=>F.toStandardHisDisplayFormat(G)||G,V=L("health"),o=hi(),{patient:O}=fi(Ms()),R=G=>G?.concept_name||G?.concept_id||"Observation",D=G=>["Complaints","Impression","Plan","Other"].includes(G),ee=G=>["Investigations","Working Differential Diagnosis","Other"].includes(G),de=G=>(G?.series||[]).some(a=>Array.isArray(a?.data)&&a.data.length>0),_e=G=>(G?.series||[]).filter(a=>Array.isArray(a?.data)&&a.data.length>0).length>1,we=G=>({chart:{toolbar:{show:!0},zoom:{enabled:!0},animations:{enabled:!1},parentHeightOffset:0},colors:G?.colors||["#0ea5e9"],dataLabels:{enabled:!0},stroke:{curve:"smooth",width:3},markers:{size:4},grid:{borderColor:"#e5e7eb",strokeDashArray:0,padding:{left:8,right:12,top:0,bottom:0}},xaxis:{type:"category",labels:{show:!1,style:{fontSize:"10px",colors:"#64748b"}},tooltip:{enabled:!0}},yaxis:{labels:{style:{fontSize:"10px",colors:"#64748b"}}},legend:{show:!1},tooltip:{x:{show:!0}}}),{clinicalNotesView:le,loadSoapierNotes:Ue,loadContinuationNotes:Fe,loadMedicalInpatient:Re,surgicalNotesRecords:X,gyneacologyRecords:ke,medicalInpatientRecords:pe,clinicalNotesLoading:Se,gyneacologyLoading:Be,medicalInpatientLoading:Ae,expandedClinicalTiles:be,toggleClinicalTile:he,clinicalNotesAllLoading:Ve,refreshAllClinicalNotes:Oe,aetcClinicalTiles:We,triageSummary:$e,soapierSummary:ut,monitoringChartSummary:Ye,fluidBalanceSummary:tt,primarySurveySummary:ze,sampleHistorySummary:te,secondarySurveySummary:Ge,diagnosisSummary:Ke,investigationPlanSummary:ve,patientManagementSummary:Ce,continuationSummary:Le,dispositionSummary:Ne,surgicalNotesBySection:Ht,gyneacologyBySection:Ft,medicalInpatientBySection:Bt,surgicalPhysicalExam:J,surgicalInitialManagement:mt,surgicalPresenting:wt,surgicalPastMedicalHistoryItems:z,surgicalReviewOfSystemsItems:Te,surgicalReviewOfSystemsCols:ie,surgicalPastSurgicalHistoryItems:je,surgicalFamilyHistoryItems:pt,surgicalSocialHistoryItems:j,surgicalGynecologicalHistoryItems:Nt,medicalInpatientPresenting:Vt,medicalInpatientPhysicalExam:zt,medicalInpatientExamZones:Gt,medicalReviewOfSystemsItems:Et,medicalReviewOfSystemsCols:It,getObsDisplayValue:vt,downloadClinicalNotesPdf:jt,setClinicalNotesView:Ze}=Cs({programFilter:M.ownProgramId?G=>G!==M.ownProgramId:void 0}),ne=M.ownProgramId?Cs({programFilter:G=>G===M.ownProgramId}):null,gt=q(()=>ne?.soapierSummaries.value??[]),st=q(()=>ne?ne.continuationSummary.value:Le.value),At=q(()=>Object.keys(st.value?.sections||{}).length>0),Xe=q(()=>st.value?.rounds??(At.value?[st.value]:[])),it=q(()=>st.value?.notes||[]),yt=()=>{ne&&(ne.loadSoapierNotes(),ne.loadContinuationNotes({withWardRoundEntries:!0}),ne.loadMedicalInpatient())},nt=q(()=>({medicalInpatientLoading:Ae.value,medicalInpatientRecords:pe.value,medicalInpatientBySection:Bt.value,medicalInpatientPresenting:Vt.value,medicalInpatientPhysicalExam:zt.value,medicalInpatientExamZones:Gt.value,medicalReviewOfSystemsItems:Et.value,medicalReviewOfSystemsCols:It.value,getObsDisplayValue:vt})),Ut=q(()=>ne?{medicalInpatientLoading:ne.medicalInpatientLoading.value,medicalInpatientRecords:ne.medicalInpatientRecords.value,medicalInpatientBySection:ne.medicalInpatientBySection.value,medicalInpatientPresenting:ne.medicalInpatientPresenting.value,medicalInpatientPhysicalExam:ne.medicalInpatientPhysicalExam.value,medicalInpatientExamZones:ne.medicalInpatientExamZones.value,medicalReviewOfSystemsItems:ne.medicalReviewOfSystemsItems.value,medicalReviewOfSystemsCols:ne.medicalReviewOfSystemsCols.value,getObsDisplayValue:ne.getObsDisplayValue}:nt.value),at=q(()=>[...M.extraTiles||[],...M.stacked&&!ne?We.value.filter(G=>G.id!=="continuation"):We.value,...ne&&pe.value.length?[{id:"medical_inpatient",title:"Medical Inpatient",icon:Ls,color:"#006401"}]:[]]);Os(()=>{Ze(le.value),M.stacked&&Re(),yt()});const $t=G=>{o.push({path:M.soapierEditRoute,query:{editNote:String(G)}})};Es(()=>O.value?.observations,()=>{le.value==="all"&&Ue(),M.stacked&&(Fe(),Re()),yt()});const Pt=Mt();return Es(()=>[Pt.visitId,Pt.startDate],()=>{le.value==="all"&&Oe(),M.stacked&&(Fe(),Re()),yt()}),(G,a)=>(i(),n("div",ol,[Y(d(Ni),{class:"clinical-notes-card"},{default:ye(()=>[Y(d(_i),null,{default:ye(()=>[e("div",ll,[Y(dt,{name:"Download PDF",fill:"solid",class:"clinical-notes-btn",onClick:d(jt)},null,8,["onClick"]),p.stacked?C("",!0):(i(),n(x,{key:0},[Y(dt,{name:"Surgical Notes",fill:"clear",class:"clinical-notes-btn",onClick:a[0]||(a[0]=I=>d(Ze)("surgical"))}),Y(dt,{name:"Gyneacology",fill:"clear",class:"clinical-notes-btn",onClick:a[1]||(a[1]=I=>d(Ze)("gyneacology"))}),Y(dt,{name:"Medical Inpatient",fill:"clear",class:"clinical-notes-btn",onClick:a[2]||(a[2]=I=>d(Ze)("medical"))}),Y(dt,{name:"All",fill:"clear",class:"clinical-notes-btn",onClick:a[3]||(a[3]=I=>d(Ze)("all"))})],64))]),Y(zi,{class:"clinical-notes-demographics"}),p.stacked?(i(),qe(d(ki),{key:0,value:V.value,scrollable:"",class:"stacked-tabs",onIonChange:a[4]||(a[4]=I=>V.value=String(I.detail.value))},{default:ye(()=>[Y(d(Rt),{value:"health"},{default:ye(()=>[Y(d(kt),null,{default:ye(()=>[me(l(p.healthCardTitle||"Clinical Health Card"),1)]),_:1})]),_:1}),Y(d(Rt),{value:"admission"},{default:ye(()=>[Y(d(kt),null,{default:ye(()=>[...a[6]||(a[6]=[me("Medical Admission",-1)])]),_:1})]),_:1}),Y(d(Rt),{value:"ward-rounds"},{default:ye(()=>[Y(d(kt),null,{default:ye(()=>[...a[7]||(a[7]=[me("Clinical Notes (IPD Ward Rounds)",-1)])]),_:1})]),_:1}),G.$slots.default?(i(),qe(d(Rt),{key:0,value:"nursing"},{default:ye(()=>[Y(d(kt),null,{default:ye(()=>[...a[8]||(a[8]=[me("Nursing Notes",-1)])]),_:1})]),_:1})):C("",!0)]),_:1},8,["value"])):C("",!0),d(le)==="surgical"?(i(),n("div",rl,[a[56]||(a[56]=e("div",{class:"clinical-notes-list-header"},"Surgical Notes",-1)),d(Se)?(i(),n("div",cl,"Loading surgical notes...")):d(X).length===0?(i(),n("div",dl," No surgical notes found. ")):(i(),n("div",ul,[(i(!0),n(x,null,E(d(Ht),(I,Z)=>(i(),n("div",{key:Z,class:"clinical-notes-section-block surgical-section-block"},[e("div",ml,l(Z),1),Z==="Physical Examination"?(i(),n("div",pl,[e("div",vl,[a[30]||(a[30]=e("div",{class:"pe-title"},"Physical Examination",-1)),e("div",gl,[a[9]||(a[9]=e("span",{class:"pe-label"},"General Condition:",-1)),e("span",yl,l(d(J).generalCondition||"N/A"),1)]),a[31]||(a[31]=e("div",{class:"pe-subtitle"},"Vitals",-1)),e("div",bl,[e("div",hl,[a[10]||(a[10]=e("span",{class:"pe-label"},"Temperature:",-1)),e("span",fl,l(d(J).temperature||"N/A"),1)]),e("div",_l,[a[11]||(a[11]=e("span",{class:"pe-label"},"Pulse Rate:",-1)),e("span",kl,l(d(J).pulseRate||"N/A"),1)]),e("div",Sl,[a[12]||(a[12]=e("span",{class:"pe-label"},"Blood Pressure:",-1)),e("span",xl,l(d(J).bloodPressure||"N/A"),1)]),e("div",wl,[a[13]||(a[13]=e("span",{class:"pe-label"},"Respiratory Rate:",-1)),e("span",Nl,l(d(J).respiratoryRate||"N/A"),1)])]),e("div",El,[e("div",Il,[a[14]||(a[14]=e("span",{class:"pe-label"},"Eyes:",-1)),e("span",Al,l(d(J).eyes||"N/A"),1)]),e("div",$l,[a[15]||(a[15]=e("span",{class:"pe-label"},"Mouth:",-1)),e("span",Pl,l(d(J).mouth||"N/A"),1)]),e("div",Cl,[a[16]||(a[16]=e("span",{class:"pe-label"},"Neck:",-1)),e("span",Tl,l(d(J).neck||"N/A"),1)])]),e("div",Rl,[a[17]||(a[17]=e("span",{class:"pe-label"},"Chest Examination:",-1)),e("span",Ol,l(d(J).chestExamination||"N/A"),1)]),e("div",Ll,[a[18]||(a[18]=e("span",{class:"pe-label"},"Endocrine Examination:",-1)),e("span",Ml,l(d(J).endocrineExamination||"N/A"),1)]),e("div",Dl,[a[19]||(a[19]=e("span",{class:"pe-label"},"Abdominal Examination:",-1)),e("span",Hl,l(d(J).abdominalExamination||"N/A"),1)]),a[32]||(a[32]=e("div",{class:"pe-divider"},null,-1)),a[33]||(a[33]=e("div",{class:"pe-subtitle"},"Glasgow Coma Scale (GCS)",-1)),e("div",Fl,[a[20]||(a[20]=e("span",{class:"pe-label"},"Motor Response:",-1)),e("span",Bl,l(d(J).motorResponse||"N/A"),1)]),e("div",Vl,[a[21]||(a[21]=e("span",{class:"pe-label"},"Verbal Response:",-1)),e("span",zl,l(d(J).verbalResponse||"N/A"),1)]),e("div",Gl,[a[22]||(a[22]=e("span",{class:"pe-label"},"Eye Response:",-1)),e("span",jl,l(d(J).eyeOpeningResponse||"N/A"),1)]),a[34]||(a[34]=e("div",{class:"pe-divider"},null,-1)),a[35]||(a[35]=e("div",{class:"pe-subtitle"},"Additional Examinations & Extremities",-1)),e("table",Ul,[a[29]||(a[29]=e("thead",null,[e("tr",null,[e("th",null,"Additional Examinations"),e("th",null,"Extremities")])],-1)),e("tbody",null,[e("tr",null,[e("td",null,[a[23]||(a[23]=e("span",{class:"pe-label"},"Cranial Nerves:",-1)),e("span",Wl,l(d(J).cranialNerves||"N/A"),1)]),e("td",null,[a[24]||(a[24]=e("span",{class:"pe-label"},"Pulsations:",-1)),e("span",Yl,l(d(J).pulsations||"N/A"),1)])]),e("tr",null,[e("td",null,[a[25]||(a[25]=e("span",{class:"pe-label"},"Gross Motor:",-1)),e("span",ql,l(d(J).grossMotor||"N/A"),1)]),e("td",null,[a[26]||(a[26]=e("span",{class:"pe-label"},"Rectal Examination:",-1)),e("span",Kl,l(d(J).rectalExamination||"N/A"),1)])]),e("tr",null,[e("td",null,[a[27]||(a[27]=e("span",{class:"pe-label"},"Sensation:",-1)),e("span",Zl,l(d(J).sensation||"N/A"),1)]),e("td",null,[a[28]||(a[28]=e("span",{class:"pe-label"},"Extremities:",-1)),e("span",Xl,l(d(J).extremities||"N/A"),1)])])])])])])):Z==="Initial Management"?(i(),n("div",Jl,[e("div",Ql,[a[39]||(a[39]=e("div",{class:"im-title"},"Initial Management",-1)),e("div",er,[e("div",tr,[a[36]||(a[36]=e("span",{class:"im-label"},"Clerk Name:",-1)),e("span",sr,l(d(mt).clerkName||"N/A"),1)]),e("div",ir,[a[37]||(a[37]=e("span",{class:"im-label"},"Designation:",-1)),e("span",nr,l(d(mt).designation||"N/A"),1)]),e("div",ar,[a[38]||(a[38]=e("span",{class:"im-label"},"Signature:",-1)),e("span",or,l(d(mt).signature||"N/A"),1)])])])])):Z==="Presenting Complaints"?(i(),n("div",lr,[e("div",rr,[a[42]||(a[42]=e("div",{class:"pm-card-title"},"Presenting Complaints",-1)),a[43]||(a[43]=e("div",{class:"pm-card-divider"},null,-1)),e("div",cr,[e("div",dr,[a[40]||(a[40]=e("span",{class:"pc-label"},"Presenting Complaints:",-1)),e("span",ur,l(d(wt).complaints||"N/A"),1)]),e("div",mr,[a[41]||(a[41]=e("span",{class:"pc-label"},"Presenting History:",-1)),e("span",pr,l(d(wt).history||"N/A"),1)])])])])):Z==="Past Medical History"?(i(),n("div",vr,[e("div",gr,[a[44]||(a[44]=e("div",{class:"pm-card-title"},"Past Medical History",-1)),a[45]||(a[45]=e("div",{class:"pm-card-divider"},null,-1)),e("ul",yr,[(i(!0),n(x,null,E(d(z),(g,f)=>(i(),n("li",{key:f},[e("span",br,l(g.title)+":",1),e("span",hr,l(g.value),1)]))),128)),d(z).length===0?(i(),n("li",fr,"No records.")):C("",!0)])])])):Z==="Review of Systems"?(i(),n("div",_r,[e("div",kr,[a[46]||(a[46]=e("div",{class:"pm-card-title"},"Review of Systems",-1)),a[47]||(a[47]=e("div",{class:"pm-card-divider"},null,-1)),e("div",Sr,[e("div",xr,[(i(!0),n(x,null,E(d(ie).left,(g,f)=>(i(),n("div",{key:`ros-l-${f}`,class:"ros-item"},[e("span",wr,l(g.title)+":",1),e("span",Nr,l(g.value),1)]))),128))]),e("div",Er,[(i(!0),n(x,null,E(d(ie).right,(g,f)=>(i(),n("div",{key:`ros-r-${f}`,class:"ros-item"},[e("span",Ir,l(g.title)+":",1),e("span",Ar,l(g.value),1)]))),128))])]),d(Te).length===0?(i(),n("div",$r,"No records.")):C("",!0)])])):Z==="Past Surgical History"?(i(),n("div",Pr,[e("div",Cr,[a[48]||(a[48]=e("div",{class:"pm-card-title"},"Past Surgical History",-1)),a[49]||(a[49]=e("div",{class:"pm-card-divider"},null,-1)),e("ul",Tr,[(i(!0),n(x,null,E(d(je),(g,f)=>(i(),n("li",{key:f},[e("span",Rr,l(g.title)+":",1),e("span",Or,l(g.value),1)]))),128)),d(je).length===0?(i(),n("li",Lr,"No records.")):C("",!0)])])])):Z==="Family History"?(i(),n("div",Mr,[e("div",Dr,[a[50]||(a[50]=e("div",{class:"pm-card-title"},"Family History",-1)),a[51]||(a[51]=e("div",{class:"pm-card-divider"},null,-1)),e("ul",Hr,[(i(!0),n(x,null,E(d(pt),(g,f)=>(i(),n("li",{key:f},[e("span",Fr,l(g.title)+":",1),e("span",Br,l(g.value),1)]))),128)),d(pt).length===0?(i(),n("li",Vr,"No records.")):C("",!0)])])])):Z==="Social History"?(i(),n("div",zr,[e("div",Gr,[a[52]||(a[52]=e("div",{class:"pm-card-title"},"Social History",-1)),a[53]||(a[53]=e("div",{class:"pm-card-divider"},null,-1)),e("ul",jr,[(i(!0),n(x,null,E(d(j),(g,f)=>(i(),n("li",{key:f},[e("span",Ur,l(g.title)+":",1),e("span",Wr,l(g.value),1)]))),128)),d(j).length===0?(i(),n("li",Yr,"No records.")):C("",!0)])])])):Z==="Gynecological History"?(i(),n("div",qr,[e("div",Kr,[a[54]||(a[54]=e("div",{class:"pm-card-title"},"Gynecological History",-1)),a[55]||(a[55]=e("div",{class:"pm-card-divider"},null,-1)),e("ul",Zr,[(i(!0),n(x,null,E(d(Nt),(g,f)=>(i(),n("li",{key:f},[e("span",Xr,l(g.title)+":",1),e("span",Jr,l(g.value),1)]))),128)),d(Nt).length===0?(i(),n("li",Qr," No records. ")):C("",!0)])])])):(i(),n("div",{key:9,class:He(["clinical-notes-section-items surgical-section-items",{"surgical-section-items--stacked":ee(Z)}])},[(i(!0),n(x,null,E(I,(g,f)=>(i(),n("div",{key:f,class:"surgical-record"},[e("span",ec,l(R(g))+":",1),e("span",tc,l(d(vt)(g)),1)]))),128))],2))]))),128))]))])):d(le)==="gyneacology"?(i(),n("div",sc,[a[57]||(a[57]=e("div",{class:"clinical-notes-list-header"},"Gyneacology Ward",-1)),d(Be)?(i(),n("div",ic," Loading gyneacology ward records... ")):d(ke).length===0?(i(),n("div",nc," No gyneacology ward records found. ")):(i(),n("div",ac,[(i(!0),n(x,null,E(d(Ft),(I,Z)=>(i(),n("div",{key:Z,class:"clinical-notes-section-block gyne-section-block"},[e("div",oc,l(Z),1),e("div",{class:He(["clinical-notes-section-items gyne-section-items",{"gyne-section-items--wide":Z==="General Examination","gyne-section-items--stacked":D(Z)}])},[(i(!0),n(x,null,E(I,(g,f)=>(i(),n("div",{key:f,class:"gyne-record"},[e("span",lc,l(R(g))+":",1),e("span",rc,l(d(vt)(g)),1)]))),128))],2)]))),128))]))])):d(le)==="all"||d(le)==="medical"?(i(),n(x,{key:3},[d(le)==="all"&&(!p.stacked||V.value==="health")?(i(),n("div",cc,[e("div",dc,[e("header",uc,[e("div",null,[p.stacked?C("",!0):(i(),n("h2",mc,"Clinical Health Card")),e("p",pc,l(p.healthCardSubtitle||"Complete timeline of patient's clinical review and outcomes."),1)]),e("div",vc,[Y(d(Si),{fill:"clear",size:"small",class:"refresh-btn",disabled:d(Ve),onClick:d(Oe),title:"Refresh Health Card"},{default:ye(()=>[Y(d(St),{icon:d(Fi),slot:"icon-only",class:He({"spin-anim":d(Ve)})},null,8,["icon","class"])]),_:1},8,["disabled","onClick"])])]),d(Ve)?(i(),n("div",gc,[(i(),n(x,null,E(3,I=>e("div",{class:"skeleton-card",key:"skel-"+I},[...a[58]||(a[58]=[e("div",{class:"skeleton-header"},[e("div",{class:"skeleton-icon shimmer"}),e("div",{class:"skeleton-text-wrapper"},[e("div",{class:"skeleton-title shimmer"}),e("div",{class:"skeleton-subtitle shimmer"})])],-1)])])),64))])):at.value.length?(i(),n("div",hc,[(i(!0),n(x,null,E(at.value,(I,Z)=>(i(),n("div",{key:I.id,class:He(["encounter-tile",{"is-expanded":d(be)[I.id]}]),onClick:g=>d(he)(I.id),style:xt({animationDelay:Z*.05+"s"})},[e("div",{class:He(["tile-header",{"header-expanded":d(be)[I.id]}])},[e("div",{class:"tile-icon-wrapper",style:xt({backgroundColor:d(be)[I.id]?I.color:I.color+"15",color:d(be)[I.id]?"#fff":I.color})},[Y(d(St),{icon:I.icon,class:"tile-icon"},null,8,["icon"])],4),e("div",_c,[e("h4",kc,l(I.title),1)]),Y(d(St),{icon:d(Bi),class:He(["expand-icon",{expanded:d(be)[I.id]}])},null,8,["icon","class"])],2),e("div",{class:He(["tile-body",{"body-expanded":d(be)[I.id]}])},[e("div",{class:"tile-body-inner",onClick:a[5]||(a[5]=xi(()=>{},["stop"]))},[I.entries?(i(),n("ul",Sc,[(i(!0),n(x,null,E(I.entries,(g,f)=>(i(),n("li",{key:f,class:"observation-row"},[e("span",xc,l(g.value),1),g.date?(i(),n("span",wc,l(H(g.date)),1)):C("",!0)]))),128))])):I.id==="triage"?(i(),n("div",Nc,[d($e)?(i(),n("div",Ic,[e("div",Ac,[a[62]||(a[62]=e("span",{class:"triage-summary-letter"},"A.",-1)),e("p",$c,[a[61]||(a[61]=e("strong",null,"Presenting Complaints:",-1)),e("span",null,l(d($e).presentingComplaints),1)])]),e("div",Pc,[a[64]||(a[64]=e("span",{class:"triage-summary-letter"},"B.",-1)),e("p",Cc,[a[63]||(a[63]=e("strong",null,"Vital Signs:",-1)),e("span",null,l(d($e).vitalSigns),1)])]),e("div",Tc,[a[66]||(a[66]=e("span",{class:"triage-summary-letter"},"C.",-1)),e("p",Rc,[a[65]||(a[65]=e("strong",null,"Triage Category:",-1)),e("span",null,l(d($e).triageCategory),1)])]),e("div",Oc,[a[68]||(a[68]=e("span",{class:"triage-summary-letter"},"D.",-1)),e("p",Lc,[a[67]||(a[67]=e("strong",null,"Patient Care Area:",-1)),e("span",null,l(d($e).patientCareArea),1)])]),e("p",Mc,l(d($e).createdByLine),1)])):(i(),n("div",Ec,"No triage information found."))])):I.id==="soapier"?(i(),n("div",Dc,[Y(ts,{"soapier-summary":d(ut),"soapier-edit-route":p.ownProgramId?void 0:p.soapierEditRoute,onEdit:$t},null,8,["soapier-summary","soapier-edit-route"])])):I.id==="monitoring_chart"?(i(),n("div",Hc,[d(Ye)?(i(),n("div",Bc,[(i(!0),n(x,null,E(d(Ye).charts,g=>(i(),n("div",{key:g.key,class:"monitoring-chart-card"},[e("div",Vc,l(g.title),1),a[69]||(a[69]=e("div",{class:"monitoring-chart-divider"},null,-1)),de(g)?(i(),n("div",zc,[d(be)[I.id]?(i(),qe(d(Ci),{key:`${I.id}-${g.key}`,width:"100%",height:"160",type:"line",options:we(g),series:g.series},null,8,["options","series"])):C("",!0)])):C("",!0),_e(g)?(i(),n("div",Gc,[(i(!0),n(x,null,E(g.series,(f,W)=>(i(),n("span",{key:`${g.key}-${f.name}`,class:"monitoring-chart-legend-item"},[e("span",{class:"monitoring-chart-legend-marker",style:xt({color:g.colors?.[W]||"#0ea5e9"}),"aria-hidden":"true"}," ● ",4),e("span",null,l(f.name),1)]))),128))])):C("",!0),de(g)?C("",!0):(i(),n("div",jc," No chartable records. "))]))),128))])):(i(),n("div",Fc," No monitoring chart records found. "))])):I.id==="fluid_balance"?(i(),n("div",Uc,[d(tt)?(i(),n("div",Yc,[(i(!0),n(x,null,E(d(tt).entries,g=>(i(),n("div",{key:g.id,class:"fluid-balance-card"},[e("div",qc,[e("div",null,[e("div",Kc,l(g.entryDate||"Date not recorded"),1),e("div",Zc,l(g.entryTime||"Time not recorded"),1)]),e("div",{class:He(["fluid-balance-badge",{"fluid-balance-badge--alert":Math.abs(g.balance)>1e3}])},l(g.balanceLabel),3)]),e("div",Xc,[e("div",Jc,[a[70]||(a[70]=e("div",{class:"fluid-balance-section-title"},"Intake",-1)),e("ul",Qc,[(i(!0),n(x,null,E(g.intake,f=>(i(),n("li",{key:`intake-${f.title}`},[e("span",null,l(f.title)+":",1),me(" "+l(f.value),1)]))),128)),g.intake.length===0?(i(),n("li",ed,"No intake recorded.")):C("",!0)])]),e("div",td,[a[71]||(a[71]=e("div",{class:"fluid-balance-section-title"},"Output",-1)),e("ul",sd,[(i(!0),n(x,null,E(g.output,f=>(i(),n("li",{key:`output-${f.title}`},[e("span",null,l(f.title)+":",1),me(" "+l(f.value),1)]))),128)),g.output.length===0?(i(),n("li",id,"No output recorded.")):C("",!0)])]),e("div",nd,[a[72]||(a[72]=e("div",{class:"fluid-balance-section-title"},"Stool / Lab",-1)),e("ul",ad,[(i(!0),n(x,null,E(g.stool,f=>(i(),n("li",{key:`stool-${f.title}`},[e("span",null,l(f.title)+":",1),me(" "+l(f.value),1)]))),128)),g.stool.length===0?(i(),n("li",od,"No stool details recorded.")):C("",!0)])]),e("div",ld,[a[77]||(a[77]=e("div",{class:"fluid-balance-section-title"},"Summary",-1)),e("ul",rd,[e("li",null,[a[73]||(a[73]=e("span",null,"Total Intake:",-1)),me(" "+l(g.totalIntake)+" mL",1)]),e("li",null,[a[74]||(a[74]=e("span",null,"Total Output:",-1)),me(" "+l(g.totalOutput)+" mL",1)]),e("li",null,[a[75]||(a[75]=e("span",null,"24-hour Balance:",-1)),me(" "+l(g.balanceLabel),1)]),g.comments?(i(),n("li",cd,[a[76]||(a[76]=e("span",null,"Notes:",-1)),me(" "+l(g.comments),1)])):C("",!0)])])])]))),128))])):(i(),n("div",Wc," No fluid balance and stool monitoring records found. "))])):I.id==="primary_survey"?(i(),n("div",dd,[d(ze)?(i(),n("div",md,[e("div",pd,[(i(!0),n(x,null,E(d(ze).sections,(g,f)=>(i(),n("div",{key:f,class:"clinical-notes-section-block"},[e("div",vd,l(f),1),e("ul",gd,[(i(!0),n(x,null,E(g,(W,re)=>(i(),n("li",{key:re,class:"observation-row"},[e("span",yd,l(W.title),1),e("span",bd,l(W.value),1)]))),128))])]))),128))]),e("div",hd,l(d(ze).createdByLine),1)])):(i(),n("div",ud," No primary survey records found. "))])):I.id==="sample_history"?(i(),n("div",fd,[d(te)?(i(),n("div",kd,[e("div",Sd,[a[78]||(a[78]=e("div",{class:"sample-card-title"},"Symptoms - Presenting Complaints",-1)),a[79]||(a[79]=e("div",{class:"sample-card-divider"},null,-1)),e("ul",xd,[(i(!0),n(x,null,E(d(te).cards.symptoms.items,(g,f)=>(i(),n("li",{key:f},[e("span",wd,l(g.title)+":",1),e("span",Nd,l(g.value),1)]))),128)),d(te).cards.symptoms.items.length===0?(i(),n("li",Ed," No records. ")):C("",!0)]),e("div",Id,l(d(te).cards.symptoms.createdByLine),1)]),e("div",Ad,[a[80]||(a[80]=e("div",{class:"sample-card-title"},"Events",-1)),a[81]||(a[81]=e("div",{class:"sample-card-divider"},null,-1)),e("ul",$d,[(i(!0),n(x,null,E(d(te).cards.events.items,(g,f)=>(i(),n("li",{key:f},[e("span",Pd,l(g.title)+":",1),e("span",Cd,l(g.value),1)]))),128)),d(te).cards.events.items.length===0?(i(),n("li",Td," No records. ")):C("",!0)]),e("div",Rd,l(d(te).cards.events.createdByLine),1)]),e("div",Od,[a[82]||(a[82]=e("div",{class:"sample-card-title"},"Allergies",-1)),a[83]||(a[83]=e("div",{class:"sample-card-divider"},null,-1)),e("ul",Ld,[(i(!0),n(x,null,E(d(te).cards.allergies.items,(g,f)=>(i(),n("li",{key:f},[e("span",Md,l(g.title)+":",1),e("span",Dd,l(g.value),1)]))),128)),d(te).cards.allergies.items.length===0?(i(),n("li",Hd," No records. ")):C("",!0)]),e("div",Fd,l(d(te).cards.allergies.createdByLine),1)]),e("div",Bd,[a[84]||(a[84]=e("div",{class:"sample-card-title"},"Medications",-1)),a[85]||(a[85]=e("div",{class:"sample-card-divider"},null,-1)),e("ul",Vd,[(i(!0),n(x,null,E(d(te).cards.medications.items,(g,f)=>(i(),n("li",{key:f},[e("span",zd,l(g.title)+":",1),e("span",Gd,l(g.value),1)]))),128)),d(te).cards.medications.items.length===0?(i(),n("li",jd," No records. ")):C("",!0)]),e("div",Ud,l(d(te).cards.medications.createdByLine),1)]),e("div",Wd,[a[86]||(a[86]=e("div",{class:"sample-card-title"},"Prior/Existing Conditions",-1)),a[87]||(a[87]=e("div",{class:"sample-card-divider"},null,-1)),e("ul",Yd,[(i(!0),n(x,null,E(d(te).cards.priorConditions.items,(g,f)=>(i(),n("li",{key:f},[e("span",qd,l(g.title)+":",1),e("span",Kd,l(g.value),1)]))),128)),d(te).cards.priorConditions.items.length===0?(i(),n("li",Zd," No records. ")):C("",!0)]),e("div",Xd,l(d(te).cards.priorConditions.createdByLine),1)]),e("div",Jd,[a[88]||(a[88]=e("div",{class:"sample-card-title"},"Last Meal",-1)),a[89]||(a[89]=e("div",{class:"sample-card-divider"},null,-1)),e("ul",Qd,[(i(!0),n(x,null,E(d(te).cards.lastMeal.items,(g,f)=>(i(),n("li",{key:f},[e("span",eu,l(g.title)+":",1),e("span",tu,l(g.value),1)]))),128)),d(te).cards.lastMeal.items.length===0?(i(),n("li",su," No records. ")):C("",!0)]),e("div",iu,l(d(te).cards.lastMeal.createdByLine),1)])])):(i(),n("div",_d," No SAMPLE history records found. "))])):I.id==="secondary_survey"?(i(),n("div",nu,[d(Ge)?(i(),n("div",ou,[e("div",lu,[(i(!0),n(x,null,E(d(Ge).sections,(g,f)=>(i(),n("div",{key:f,class:"clinical-notes-section-block"},[e("div",ru,l(f),1),e("ul",cu,[(i(!0),n(x,null,E(g,(W,re)=>(i(),n("li",{key:re,class:"observation-row"},[e("span",du,l(W.title),1),e("span",uu,l(W.value),1)]))),128))])]))),128))]),e("div",mu,l(d(Ge).createdByLine),1)])):(i(),n("div",au," No secondary survey records found. "))])):I.id==="diagnosis"?(i(),n("div",pu,[d(Ke)?(i(),n("div",gu,[(i(!0),n(x,null,E(d(Ke).sections,(g,f)=>(i(),n("div",{key:f,class:"clinical-notes-section-block"},[e("div",yu,l(f),1),e("ul",bu,[(i(!0),n(x,null,E(g,(W,re)=>(i(),n("li",{key:re,class:"observation-row"},[e("span",hu,l(W.title),1),e("span",fu,l(W.value),1)]))),128))])]))),128)),e("div",_u,l(d(Ke).createdByLine),1)])):(i(),n("div",vu," No diagnosis records found. "))])):I.id==="investigations"?(i(),n("div",ku,[Y(Gi,{record:d(O),"selected-visit-only":""},null,8,["record"]),d(ve)?(i(),n("div",xu,[d(ve).cards.labOrdersPlan.items.length?(i(),n("div",wu,[a[90]||(a[90]=e("div",{class:"pm-card-title"},"Lab Orders Plan",-1)),a[91]||(a[91]=e("div",{class:"pm-card-divider"},null,-1)),e("ul",Nu,[(i(!0),n(x,null,E(d(ve).cards.labOrdersPlan.items,(g,f)=>(i(),n("li",{key:f},[e("span",Eu,l(g.title)+":",1),e("span",Iu,l(g.value),1)]))),128))]),e("div",Au,l(d(ve).cards.labOrdersPlan.createdByLine),1)])):C("",!0),d(ve).cards.bedsidePlan.items.length?(i(),n("div",$u,[a[92]||(a[92]=e("div",{class:"pm-card-title"},"Bedside Investigation Plan",-1)),a[93]||(a[93]=e("div",{class:"pm-card-divider"},null,-1)),e("ul",Pu,[(i(!0),n(x,null,E(d(ve).cards.bedsidePlan.items,(g,f)=>(i(),n("li",{key:f},[e("span",Cu,l(g.title)+":",1),e("span",Tu,l(g.value),1)]))),128))]),e("div",Ru,l(d(ve).cards.bedsidePlan.createdByLine),1)])):C("",!0),!d(ve).cards.labOrdersPlan.items.length&&!d(ve).cards.bedsidePlan.items.length?(i(),n("div",Ou," No findings recorded. ")):C("",!0)])):(i(),n("div",Su," No laboratory or bedside investigation plans recorded. "))])):I.id==="patient_management"?(i(),n("div",Lu,[d(Ce)?(i(),n("div",Du,[e("div",Hu,[a[95]||(a[95]=e("div",{class:"pm-card-title"},"Non‑Pharmacological",-1)),a[96]||(a[96]=e("div",{class:"pm-card-divider"},null,-1)),(i(!0),n(x,null,E(d(Ce).cards.nonPharmacological.submissions,(g,f)=>(i(),n("div",{key:f,class:"pm-submission"},[e("div",Fu,l(g.byLine),1),e("ul",Bu,[(i(!0),n(x,null,E(g.items,(W,re)=>(i(),n("li",{key:re},[e("span",Vu,l(W.title)+":",1),e("span",zu,l(W.value),1)]))),128))])]))),128)),d(Ce).cards.nonPharmacological.submissions.length?C("",!0):(i(),n("ul",Gu,[...a[94]||(a[94]=[e("li",{class:"pm-empty"},"No records.",-1)])]))]),e("div",ju,[a[98]||(a[98]=e("div",{class:"pm-card-title"},"Patient Care Area",-1)),a[99]||(a[99]=e("div",{class:"pm-card-divider"},null,-1)),(i(!0),n(x,null,E(d(Ce).cards.patientCareArea.submissions,(g,f)=>(i(),n("div",{key:f,class:"pm-submission"},[e("div",Uu,l(g.byLine),1),e("ul",Wu,[(i(!0),n(x,null,E(g.items,(W,re)=>(i(),n("li",{key:re},[e("span",Yu,l(W.title)+":",1),e("span",qu,l(W.value),1)]))),128))])]))),128)),d(Ce).cards.patientCareArea.submissions.length?C("",!0):(i(),n("ul",Ku,[...a[97]||(a[97]=[e("li",{class:"pm-empty"},"No records.",-1)])]))]),e("div",Zu,[a[101]||(a[101]=e("div",{class:"pm-card-title"},"Medications",-1)),a[102]||(a[102]=e("div",{class:"pm-card-divider"},null,-1)),(i(!0),n(x,null,E(d(Ce).cards.medications.submissions,(g,f)=>(i(),n("div",{key:f,class:"pm-submission"},[e("div",Xu,l(g.byLine),1),e("ul",Ju,[(i(!0),n(x,null,E(g.items,(W,re)=>(i(),n("li",{key:re},[e("span",Qu,l(W.title)+":",1),e("span",em,l(W.value),1)]))),128))])]))),128)),d(Ce).cards.medications.submissions.length?C("",!0):(i(),n("ul",tm,[...a[100]||(a[100]=[e("li",{class:"pm-empty"},"No records.",-1)])]))])])):(i(),n("div",Mu," No patient management plan records found. "))])):I.id==="medical_inpatient"?(i(),n("div",sm,[Y(es,wi({ref_for:!0},nt.value),null,16)])):I.id==="continuation"?(i(),n("div",im,[d(Le)?(i(),n("div",am,[(i(!0),n(x,null,E(d(Le).sections,(g,f)=>(i(),n("div",{key:f,class:"clinical-notes-section-block"},[e("div",om,l(f),1),e("ul",lm,[(i(!0),n(x,null,E(g,(W,re)=>(i(),n("li",{key:re,class:"observation-row"},[e("span",rm,l(W.title),1),e("span",cm,l(W.value),1)]))),128))])]))),128)),e("div",dm,l(d(Le).createdByLine),1)])):(i(),n("div",nm," No continuation notes found. "))])):I.id==="disposition"?(i(),n("div",um,[d(Ne)?(i(),n("div",pm,[e("div",vm,[a[103]||(a[103]=e("div",{class:"pm-card-title"},"Awaiting Specialty",-1)),a[104]||(a[104]=e("div",{class:"pm-card-divider"},null,-1)),e("ul",gm,[(i(!0),n(x,null,E(d(Ne).cards.awaitingSpecialty.items,(g,f)=>(i(),n("li",{key:f},[e("span",ym,l(g.title)+":",1),e("span",bm,l(g.value),1)]))),128)),d(Ne).cards.awaitingSpecialty.items.length===0?(i(),n("li",hm," No records. ")):C("",!0)]),e("div",fm,l(d(Ne).cards.awaitingSpecialty.createdByLine),1)]),(i(!0),n(x,null,E(d(Ne).otherCards,g=>(i(),n("div",{key:g.key,class:"pm-card"},[e("div",_m,l(g.title),1),a[105]||(a[105]=e("div",{class:"pm-card-divider"},null,-1)),e("ul",km,[(i(!0),n(x,null,E(g.items,(f,W)=>(i(),n("li",{key:W},[e("span",Sm,l(f.title)+":",1),e("span",xm,l(f.value),1)]))),128)),g.items.length===0?(i(),n("li",wm,"No records.")):C("",!0)]),e("div",Nm,l(g.createdByLine),1)]))),128))])):(i(),n("div",mm," No disposition notes found. "))])):C("",!0)])],2)],14,fc))),128))])):(i(),n("div",yc,[e("div",bc,[Y(d(St),{icon:d(ss),class:"empty-icon"},null,8,["icon"])]),a[59]||(a[59]=e("h3",null,"No Clinical Records Found",-1)),a[60]||(a[60]=e("p",null,"The clinical review workflow has not been started or saved yet.",-1))]))])])):C("",!0),d(le)==="medical"&&!p.stacked?(i(),n("div",Em,[a[106]||(a[106]=e("div",{class:"clinical-notes-list-header"},"Medical Inpatient",-1)),Y(es,Is(As(nt.value)),null,16)])):C("",!0),p.stacked?(i(),n(x,{key:2},[V.value==="admission"?(i(),n("section",Im,[e("div",Am,[Y(es,Is(As(Ut.value)),null,16)])])):C("",!0),V.value==="ward-rounds"?(i(),n("section",$m,[e("details",Pm,[e("summary",Cm,[a[107]||(a[107]=me(" Ward round ",-1)),e("span",Tm,l(Xe.value.length),1)]),e("div",Rm,[At.value?(i(!0),n(x,{key:1},E(Xe.value,(I,Z)=>(i(),n("div",{key:Z,class:"notes-accordion-entry"},[e("div",Lm,l(I.dateTime),1),e("div",Mm,[(i(!0),n(x,null,E(I.sections,(g,f)=>(i(),n(x,{key:f},[(i(!0),n(x,null,E(g,(W,re)=>(i(),n("div",{key:`${f}-${re}`,class:"note-card"},[e("div",Dm,l(W.title),1),e("div",Hm,l(W.value),1)]))),128))],64))),128))]),e("div",Fm,l(I.createdByLine),1)]))),128)):(i(),n("div",Om,"No ward round notes found."))])]),e("details",Bm,[e("summary",Vm,[a[108]||(a[108]=me(" Continuation notes ",-1)),e("span",zm,l(it.value.length),1)]),e("div",Gm,[it.value.length?(i(),n("div",Um,[(i(!0),n(x,null,E(it.value,(I,Z)=>(i(),n("div",{key:Z,class:"note-card"},[e("div",Wm,l(I.dateTime),1),e("div",Ym,l(I.text),1),I.author?(i(),n("div",qm,l(I.author),1)):C("",!0)]))),128))])):(i(),n("div",jm,"No continuation notes found."))])])])):C("",!0),G.$slots.default&&V.value==="nursing"?(i(),n("section",Km,[p.ownProgramId?(i(),n(x,{key:0},[e("details",Zm,[e("summary",Xm,[a[109]||(a[109]=me(" SOAPIER ",-1)),e("span",Jm,l(gt.value.length),1)]),e("div",Qm,[gt.value.length?C("",!0):(i(),qe(ts,{key:0,"soapier-summary":null})),(i(!0),n(x,null,E(gt.value,(I,Z)=>(i(),n("div",{key:Z,class:"notes-accordion-entry"},[Y(ts,{"soapier-summary":I,"soapier-edit-route":p.soapierEditRoute,onEdit:$t},null,8,["soapier-summary","soapier-edit-route"])]))),128))])]),e("details",ep,[a[110]||(a[110]=e("summary",{class:"notes-accordion-header"},"Nursing progress notes",-1)),e("div",tp,[$s(G.$slots,"default")])])],64)):$s(G.$slots,"default",{},void 0,void 0,1)])):C("",!0)],64)):C("",!0)],64)):(i(),n("div",sp,"Clinical notes records will appear here."))]),_:3})]),_:3})]))}}),Ts={Weight:["Weight (kg)","Weight"],"Height (cm)":["Height (cm)","Height"],Temperature:["Temperature (c)","Temperature"],Pulse:["Pulse","Pulse Rate","Pulse rate"],Systolic:["Systolic blood pressure","Systolic"],Diastolic:["Diastolic blood pressure","Diastolic"],"Respiratory rate":["Respiratory rate","Respiratory Rate"]},Ds=p=>{const M=`${p??""}`.trim();return Date.parse(M)||Date.parse(M.replace(" ","T").replace(/ ?([+-]\d\d)(\d\d)$/,"$1:$2"))||0},ip=p=>{const M=p?.value_numeric??p?.value_text;if(M==null||`${M}`.trim()==="")return;const H=Number(M);return Number.isFinite(H)?H:void 0},Cp=(p,M=()=>!0)=>{let H;const V=o=>{if(o){if(`${o.concept_name??""}`.trim().toLowerCase()==="blood glucose"&&!Number(o.voided)){const R=`${o.value_text??o.value_numeric??""}`.trim().match(/^([\d.]+)\s*(.*)$/);if(R){const D=Ds(o.obs_datetime);(!H||D>H.at)&&(H={at:D,value:R[1],unit:R[2]||"mmol/l"})}}(o.children||o.child||o.groupMembers||[]).forEach(V)}};return(p?.observations||[]).forEach(o=>(o?.obs||[]).filter(M).forEach(V)),H?{value:H.value,unit:H.unit}:void 0},Tp=(p,M=()=>!0)=>{const H=new Map;Object.entries(Ts).forEach(([O,R])=>R.forEach(D=>H.set(D.toLowerCase(),O)));const V={},o=O=>{if(!O)return;const R=H.get(`${O.concept_name??""}`.trim().toLowerCase()),D=R&&!Number(O.voided)?ip(O):void 0;if(R&&D!==void 0){const ee=Ds(O.obs_datetime);(!V[R]||ee>V[R].at)&&(V[R]={at:ee,value:D})}(O.children||O.child||O.groupMembers||[]).forEach(o)};return(p?.observations||[]).forEach(O=>(O?.obs||[]).filter(M).forEach(o)),Object.keys(Ts).reduce((O,R)=>(O[R]=V[R]?.value,O),{})},np={key:0,class:"menu-note"},ap={class:"item-title"},op=Dt({__name:"StartVisitMenu",props:{items:{},note:{}},emits:["select"],setup(p,{expose:M,emit:H}){const V=H,o=L(!1),O=L(null),R=L(null),D=L({top:"0px",left:"0px"}),ee=L({overflowY:"auto"});let de=null,_e=null;const we=()=>{o.value=!1,de=null,_e!==null&&cancelAnimationFrame(_e),_e=null},le=()=>{if(!o.value||!de||!O.value)return;const X=de.getBoundingClientRect();if(!X.width||!X.height){we();return}const ke=O.value.offsetWidth,pe=R.value?.scrollHeight||O.value.offsetHeight,Se=8,Be=Math.max(8,Math.min(X.right-ke,window.innerWidth-ke-8)),Ae=Math.max(0,window.innerHeight-X.bottom-Se-12),be=Math.max(0,X.top-Se-12),he=pe>Ae&&be>Ae,Ve=Math.min(pe,he?be:Ae),Oe=he?X.top-Se-Ve:X.bottom+Se,We=Math.max(8,Math.min(ke-20,Be+ke-(X.left+X.width/2)-6));ee.value={maxHeight:`${he?be:Ae}px`,overflowY:"auto",boxSizing:"border-box"},D.value={top:`${Oe}px`,left:`${Be}px`,"--arrow-right":`${We}px`,"--arrow-top":he?"auto":"-6px","--arrow-bottom":he?"-6px":"auto","--arrow-transform":he?"rotate(225deg)":"rotate(45deg)","--arrow-shadow":he?"2px 2px 3px rgba(0, 0, 0, 0.05)":"-2px -2px 3px rgba(0, 0, 0, 0.05)"},_e=requestAnimationFrame(le)},Ue=async X=>{if(X.stopPropagation(),o.value){we();return}de=X.currentTarget,o.value=!0,await Rs(),le()},Fe=X=>{X.disabled||(we(),V("select",X))},Re=X=>{X.key==="Escape"&&o.value&&we()};return Os(()=>window.addEventListener("keydown",Re)),Ei(()=>{we(),window.removeEventListener("keydown",Re)}),M({open:Ue,close:we}),(X,ke)=>(i(),qe(Ii,{to:"body"},[o.value?(i(),n("div",{key:0,class:"custom-menu-backdrop",onClick:we})):C("",!0),o.value?(i(),n("div",{key:1,ref_key:"menuElement",ref:O,class:"custom-premium-menu profile-program-menu",style:xt(D.value)},[ke[0]||(ke[0]=e("div",{class:"menu-arrow"},null,-1)),e("div",{ref_key:"menuContentElement",ref:R,class:"modern-popover-container",style:xt(ee.value)},[p.note?(i(),n("div",np,l(p.note),1)):C("",!0),Y(d(Pi),{lines:"none"},{default:ye(()=>[(i(!0),n(x,null,E(p.items,(pe,Se)=>(i(),n(x,{key:Se},[pe.isHeader?(i(),qe(d(Ai),{key:0,class:"program-section-label"},{default:ye(()=>[Y(d(kt),null,{default:ye(()=>[me(l(pe.label),1)]),_:2},1024)]),_:2},1024)):(i(),qe(d($i),{key:1,button:!0,detail:!1,class:He(["modern-popover-item",{"child-item":pe.isChild}]),disabled:pe.disabled,onClick:Be=>Fe(pe)},{default:ye(()=>[Y(d(St),{slot:"start",icon:d(Vi),class:"add-icon"},null,8,["icon"]),e("span",ap,l(pe.label),1)]),_:2},1032,["class","disabled","onClick"]))],64))),128))]),_:1})],4)],4)):C("",!0)]))}}),Rp=nn(op,[["__scopeId","data-v-d854a4c6"]]);export{Rp as S,Pp as _,Tp as a,Cp as g};
