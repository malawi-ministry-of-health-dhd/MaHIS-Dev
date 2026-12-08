import{H as Dt,o as i,c as n,F as x,d as P,b as e,t as l,i as C,q as He,e as pe,f as Ke,I as d,C as W,x as R,V as Rs,Q as fi,D as bi,S as Ls,E as Is,k as U,l as ye,aq as _i,aO as ki,aP as Rt,aQ as _t,a2 as Si,J as kt,L as St,p as xi,m as wi,n as As,g as Ps,a as $s,ap as Ni,au as Ei,M as Ii,c6 as Ai,aT as Pi,aW as $i}from"../index-IUDgPo2R.js";import{m as Ci}from"./vue3-apexcharts-TnJ3SLvD.js";import{aw as Ti,a as Ri,U as Jt,at as Li,f as ts,bD as Oi,W as Os,a8 as Di,aV as Mi,bC as Hi,bE as Fi,ai as Bi,K as Vi}from"./index-DMJx_JEE.js";import zi from"./DemographicBar-dw2Jnz6s.js";import{D as dt}from"./Alerts-BLTEPef1.js";import{R as Gi}from"./RadiologyHistory-DIhT8v3l.js";import{useDemographicsStore as Ds}from"./DemographicStore-DuiySVqt.js";import{u as ss}from"./SelectedVisitStore-Di2jrBbv.js";import{o as Lt,O as Ot,r as ji,C as Ui}from"./GlobalPropertyStore-D0o67_S7.js";import{E as k}from"./encounter_type-ezyEl9nF.js";import{ConceptService as ft}from"./concept_service-BL-fowT0.js";import{UserService as Wi}from"./user_service-C58FRVTs.js";import{H,S as bt}from"./service-CBovROt3.js";/* empty css                                                                      *//* empty css                                                                            */import{toastWarning as et}from"./toasts-CGv8rtLQ.js";import"./lodash-DyrGR4_s.js";import{F as me}from"./fluidBalanceChart-CceTgQEr.js";import{S as Yi,a as qi,c as Ki,d as Zi}from"./soapier_notes-BLbQfP8y.js";import{b as Xi,f as Ji,d as Qi}from"./useLevelOfConsciousnessForm-EJdIYi3f.js";import{_ as en}from"./_plugin-vue_export-helper-DlAUqK2U.js";const tn={key:0,class:"clinical-notes-placeholder"},sn={key:1,class:"clinical-notes-placeholder"},nn={key:2,class:"clinical-notes-records medical-notes-records"},an={class:"clinical-notes-section-title"},on={key:0,class:"clinical-notes-section-items medical-section-items medical-section-items--stacked"},ln={class:"medical-record"},rn={class:"medical-record-value"},cn={class:"medical-record"},dn={class:"medical-record-value"},un={key:1,class:"clinical-notes-section-items medical-section-items medical-section-items--stacked"},mn={class:"pm-card medical-review-card"},pn={class:"ros-grid"},vn={class:"ros-col"},gn={class:"ros-label"},yn={class:"ros-value"},hn={class:"ros-col"},fn={class:"ros-label"},bn={class:"ros-value"},_n={key:0,class:"pm-empty"},kn={key:2,class:"clinical-notes-section-items medical-section-items medical-section-items--stacked"},Sn={class:"mipe-card"},xn={class:"mipe-line"},wn={class:"mipe-value"},Nn={class:"mipe-row6"},En={class:"mipe-line"},In={class:"mipe-value"},An={class:"mipe-line"},Pn={class:"mipe-value"},$n={class:"mipe-line"},Cn={class:"mipe-value"},Tn={class:"mipe-line"},Rn={class:"mipe-value"},Ln={class:"mipe-line"},On={class:"mipe-value"},Dn={class:"mipe-line"},Mn={class:"mipe-value"},Hn={class:"mipe-row5"},Fn={class:"mipe-line"},Bn={class:"mipe-value"},Vn={class:"mipe-line"},zn={class:"mipe-value"},Gn={class:"mipe-line"},jn={class:"mipe-value"},Un={class:"mipe-line"},Wn={class:"mipe-value"},Yn={class:"mipe-line"},qn={class:"mipe-value"},Kn={class:"mipe-line"},Zn={class:"mipe-value"},Xn={key:0,class:"mipe-line",style:{"margin-top":"8px"}},Jn={class:"mipe-value"},Qn={class:"mipe-row3"},ea={class:"mipe-line"},ta={class:"mipe-value"},sa={class:"mipe-line"},ia={class:"mipe-value"},na={class:"mipe-line"},aa={class:"mipe-value"},oa={class:"mipe-row3"},la={class:"mipe-line"},ra={class:"mipe-value"},ca={class:"mipe-line"},da={class:"mipe-value"},ua={class:"mipe-line"},ma={class:"mipe-value"},pa={class:"mipe-row2"},va={class:"mipe-line"},ga={class:"mipe-value"},ya={class:"mipe-line"},ha={class:"mipe-value"},fa={class:"mipe-line",style:{"margin-top":"8px"}},ba={class:"mipe-value"},_a={class:"mipe-row2"},ka={class:"mipe-line"},Sa={class:"mipe-value"},xa={class:"mipe-line"},wa={class:"mipe-value"},Na={class:"mipe-row2",style:{"margin-top":"8px"}},Ea={class:"mipe-line"},Ia={class:"mipe-value"},Aa={class:"mipe-line"},Pa={class:"mipe-value"},$a={class:"mipe-row3",style:{"margin-top":"8px"}},Ca={class:"mipe-line"},Ta={class:"mipe-value"},Ra={class:"mipe-line"},La={class:"mipe-value"},Oa={class:"mipe-line"},Da={class:"mipe-value"},Ma={key:1,class:"mipe-zones"},Ha={class:"mipe-zone-title"},Fa={class:"mipe-label"},Ba={class:"mipe-value"},Va={key:2},za={class:"mipe-zones"},Ga={class:"mipe-zone-title"},ja={class:"mipe-label"},Ua={class:"mipe-value"},Wa={class:"mipe-line"},Ya={class:"mipe-value"},qa={class:"mipe-row2"},Ka={class:"mipe-line"},Za={class:"mipe-value"},Xa={class:"mipe-line"},Ja={class:"mipe-value"},Qa={class:"mipe-line"},eo={class:"mipe-value"},to={class:"mipe-row3"},so={class:"mipe-line"},io={class:"mipe-value"},no={class:"mipe-line"},ao={class:"mipe-value"},oo={class:"mipe-line"},lo={class:"mipe-value"},ro={class:"pe-table"},co={class:"pe-value"},uo={class:"pe-value"},mo={class:"pe-value"},po={class:"pe-value"},vo={class:"pe-value"},go={class:"pe-value"},yo={class:"pe-value"},ho={class:"pe-value"},fo={class:"pe-value"},bo={class:"pe-value"},_o={class:"pe-value"},ko={class:"pe-value"},So={class:"pe-value"},xo={class:"medical-record-label"},wo={class:"medical-record-value"},Qt=Dt({__name:"MedicalAdmissionNotes",props:{medicalInpatientLoading:{type:Boolean},medicalInpatientRecords:{},medicalInpatientBySection:{},medicalInpatientPresenting:{},medicalInpatientPhysicalExam:{},medicalInpatientExamZones:{},medicalReviewOfSystemsItems:{},medicalReviewOfSystemsCols:{},getObsDisplayValue:{type:Function}},setup(p){const V=Z=>Z?.concept_name||Z?.concept_id||"Observation",ie=Z=>["Past Surgical History","Social History","Family History","Summary","Management Plan","Other"].includes(Z);return(Z,a)=>p.medicalInpatientLoading?(i(),n("div",tn," Loading medical inpatient records... ")):p.medicalInpatientRecords.length===0?(i(),n("div",sn," No medical inpatient records found. ")):(i(),n("div",nn,[(i(!0),n(x,null,P(p.medicalInpatientBySection,(O,D)=>(i(),n("div",{key:D,class:"clinical-notes-section-block medical-section-block"},[e("div",an,l(D),1),D==="Presenting Complaints"?(i(),n("div",on,[e("div",ln,[a[0]||(a[0]=e("span",{class:"medical-record-label"},"Presenting Complaints:",-1)),e("span",rn,l(p.medicalInpatientPresenting.complaints||"N/A"),1)]),e("div",cn,[a[1]||(a[1]=e("span",{class:"medical-record-label"},"Presenting History:",-1)),e("span",dn,l(p.medicalInpatientPresenting.history||"N/A"),1)])])):D==="Review of Systems"?(i(),n("div",un,[e("div",mn,[e("div",pn,[e("div",vn,[(i(!0),n(x,null,P(p.medicalReviewOfSystemsCols.left,(M,ee)=>(i(),n("div",{key:`mi-ros-l-${ee}`,class:"ros-item"},[e("span",gn,l(M.title)+":",1),e("span",yn,l(M.value),1)]))),128))]),e("div",hn,[(i(!0),n(x,null,P(p.medicalReviewOfSystemsCols.right,(M,ee)=>(i(),n("div",{key:`mi-ros-r-${ee}`,class:"ros-item"},[e("span",fn,l(M.title)+":",1),e("span",bn,l(M.value),1)]))),128))])]),p.medicalReviewOfSystemsItems.length===0?(i(),n("div",_n,"No records.")):C("",!0)])])):D==="Physical Examination"?(i(),n("div",kn,[e("div",Sn,[e("div",xn,[a[2]||(a[2]=e("span",{class:"mipe-label"},"General condition:",-1)),e("span",wn,l(p.medicalInpatientPhysicalExam.general||"N/A"),1)]),a[56]||(a[56]=e("div",{class:"mipe-subtitle"},"Vitals",-1)),e("div",Nn,[e("div",En,[a[3]||(a[3]=e("span",{class:"mipe-label"},"Temperature:",-1)),e("span",In,l(p.medicalInpatientPhysicalExam.temperature||"N/A"),1)]),e("div",An,[a[4]||(a[4]=e("span",{class:"mipe-label"},"Pulse Rate:",-1)),e("span",Pn,l(p.medicalInpatientPhysicalExam.pulseRate||"N/A"),1)]),e("div",$n,[a[5]||(a[5]=e("span",{class:"mipe-label"},"Systolic:",-1)),e("span",Cn,l(p.medicalInpatientPhysicalExam.systolic||"N/A"),1)]),e("div",Tn,[a[6]||(a[6]=e("span",{class:"mipe-label"},"Diastolic:",-1)),e("span",Rn,l(p.medicalInpatientPhysicalExam.diastolic||"N/A"),1)]),e("div",Ln,[a[7]||(a[7]=e("span",{class:"mipe-label"},"Respiratory Rate:",-1)),e("span",On,l(p.medicalInpatientPhysicalExam.respiratoryRate||"N/A"),1)]),e("div",Dn,[a[8]||(a[8]=e("span",{class:"mipe-label"},"Oxygen Saturation:",-1)),e("span",Mn,l(p.medicalInpatientPhysicalExam.oxygenSaturation||"N/A"),1)])]),a[57]||(a[57]=e("div",{class:"mipe-divider"},null,-1)),a[58]||(a[58]=e("div",{class:"mipe-subtitle"},"Head and Neck",-1)),e("div",Hn,[e("div",Fn,[a[9]||(a[9]=e("span",{class:"mipe-label"},"Pupils Symmetrical:",-1)),e("span",Bn,l(p.medicalInpatientPhysicalExam.pupilsSymmetrical||"N/A"),1)]),e("div",Vn,[a[10]||(a[10]=e("span",{class:"mipe-label"},"Conjunctiva:",-1)),e("span",zn,l(p.medicalInpatientPhysicalExam.conjunctiva||"N/A"),1)]),e("div",Gn,[a[11]||(a[11]=e("span",{class:"mipe-label"},"Oral KS:",-1)),e("span",jn,l(p.medicalInpatientPhysicalExam.oralKs||"N/A"),1)]),e("div",Un,[a[12]||(a[12]=e("span",{class:"mipe-label"},"Oral Candidiasis:",-1)),e("span",Wn,l(p.medicalInpatientPhysicalExam.oralThrush||"N/A"),1)]),e("div",Yn,[a[13]||(a[13]=e("span",{class:"mipe-label"},"Lymphadenopathy:",-1)),e("span",qn,l(p.medicalInpatientPhysicalExam.lymphadenopathy||"N/A"),1)]),e("div",Kn,[a[14]||(a[14]=e("span",{class:"mipe-label"},"JVP Raised:",-1)),e("span",Zn,l(p.medicalInpatientPhysicalExam.jvpRaised||"N/A"),1)])]),p.medicalInpatientPhysicalExam.headNeckOther?(i(),n("div",Xn,[a[15]||(a[15]=e("span",{class:"mipe-label"},"Other:",-1)),e("span",Jn,l(p.medicalInpatientPhysicalExam.headNeckOther),1)])):C("",!0),a[59]||(a[59]=e("div",{class:"mipe-divider"},null,-1)),a[60]||(a[60]=e("div",{class:"mipe-subtitle"},"Chest",-1)),e("div",Qn,[e("div",ea,[a[16]||(a[16]=e("span",{class:"mipe-label"},"Trachea:",-1)),e("span",ta,l(p.medicalInpatientPhysicalExam.trachea||"N/A"),1)]),e("div",sa,[a[17]||(a[17]=e("span",{class:"mipe-label"},"Symmetrical Expansion:",-1)),e("span",ia,l(p.medicalInpatientPhysicalExam.symmetricalExpansion||"N/A"),1)]),e("div",na,[a[18]||(a[18]=e("span",{class:"mipe-label"},"Symmetrical Expansion Description:",-1)),e("span",aa,l(p.medicalInpatientPhysicalExam.symmetricalExpansionDescription||"N/A"),1)])]),a[61]||(a[61]=e("div",{class:"mipe-divider"},null,-1)),a[62]||(a[62]=e("div",{class:"mipe-subtitle"},"Heart",-1)),e("div",oa,[e("div",la,[a[19]||(a[19]=e("span",{class:"mipe-label"},"Apex Beat:",-1)),e("span",ra,l(p.medicalInpatientPhysicalExam.apexBeat||"N/A"),1)]),e("div",ca,[a[20]||(a[20]=e("span",{class:"mipe-label"},"Thrill Heaves:",-1)),e("span",da,l(p.medicalInpatientPhysicalExam.thrillHeaves||"N/A"),1)]),e("div",ua,[a[21]||(a[21]=e("span",{class:"mipe-label"},"Auscultation (Heart):",-1)),e("span",ma,l(p.medicalInpatientPhysicalExam.auscultationHeart||"N/A"),1)])]),a[63]||(a[63]=e("div",{class:"mipe-divider"},null,-1)),a[64]||(a[64]=e("div",{class:"mipe-subtitle"},"Lungs",-1)),e("div",pa,[e("div",va,[a[22]||(a[22]=e("span",{class:"mipe-label"},"Lung Condition:",-1)),e("span",ga,l(p.medicalInpatientPhysicalExam.lungCondition||"N/A"),1)]),e("div",ya,[a[23]||(a[23]=e("span",{class:"mipe-label"},"Lung Position:",-1)),e("span",ha,l(p.medicalInpatientPhysicalExam.lungPosition||"N/A"),1)])]),e("div",fa,[a[24]||(a[24]=e("span",{class:"mipe-label"},"Auscultation (Lungs):",-1)),e("span",ba,l(p.medicalInpatientPhysicalExam.lungAuscultation||"N/A"),1)]),a[65]||(a[65]=e("div",{class:"mipe-divider"},null,-1)),a[66]||(a[66]=e("div",{class:"mipe-subtitle"},"Abdomen",-1)),e("div",_a,[e("div",ka,[a[25]||(a[25]=e("span",{class:"mipe-label"},"Region:",-1)),e("span",Sa,l(p.medicalInpatientPhysicalExam.abdomenRegion||"N/A"),1)]),e("div",xa,[a[26]||(a[26]=e("span",{class:"mipe-label"},"Inspection:",-1)),e("span",wa,l(p.medicalInpatientPhysicalExam.abdomenInspection||"N/A"),1)])]),e("div",Na,[e("div",Ea,[a[27]||(a[27]=e("span",{class:"mipe-label"},"Light Palpation:",-1)),e("span",Ia,l(p.medicalInpatientPhysicalExam.abdomenLightPalpation||"N/A"),1)]),e("div",Aa,[a[28]||(a[28]=e("span",{class:"mipe-label"},"Deep Palpation:",-1)),e("span",Pa,l(p.medicalInpatientPhysicalExam.abdomenDeepPalpation||"N/A"),1)])]),e("div",$a,[e("div",Ca,[a[29]||(a[29]=e("span",{class:"mipe-label"},"Auscultation:",-1)),e("span",Ta,l(p.medicalInpatientPhysicalExam.abdomenAuscultation||"N/A"),1)]),e("div",Ra,[a[30]||(a[30]=e("span",{class:"mipe-label"},"Shifting Dullness:",-1)),e("span",La,l(p.medicalInpatientPhysicalExam.abdomenShiftingDullness||"N/A"),1)]),e("div",Oa,[a[31]||(a[31]=e("span",{class:"mipe-label"},"Fluid Thrill:",-1)),e("span",Da,l(p.medicalInpatientPhysicalExam.abdomenFluidThrill||"N/A"),1)])]),p.medicalInpatientExamZones.abdomen.length?(i(),n("div",Ma,[(i(!0),n(x,null,P(p.medicalInpatientExamZones.abdomen,(M,ee)=>(i(),n("div",{class:"mipe-zone",key:`mi-abd-${ee}`},[e("div",Ha,l(M.zone),1),(i(!0),n(x,null,P(M.findings,(ce,_e)=>(i(),n("div",{class:"mipe-line",key:`mi-abd-${ee}-${_e}`},[e("span",Fa,l(ce.title)+":",1),e("span",Ba,l(ce.value),1)]))),128))]))),128))])):C("",!0),p.medicalInpatientExamZones.respiratory.length?(i(),n("div",Va,[a[32]||(a[32]=e("div",{class:"mipe-divider"},null,-1)),a[33]||(a[33]=e("div",{class:"mipe-subtitle"},"Respiratory Examination",-1)),e("div",za,[(i(!0),n(x,null,P(p.medicalInpatientExamZones.respiratory,(M,ee)=>(i(),n("div",{class:"mipe-zone",key:`mi-resp-${ee}`},[e("div",Ga,l(M.zone),1),(i(!0),n(x,null,P(M.findings,(ce,_e)=>(i(),n("div",{class:"mipe-line",key:`mi-resp-${ee}-${_e}`},[e("span",ja,l(ce.title)+":",1),e("span",Ua,l(ce.value),1)]))),128))]))),128))])])):C("",!0),a[67]||(a[67]=e("div",{class:"mipe-divider"},null,-1)),a[68]||(a[68]=e("div",{class:"mipe-subtitle"},"Extremities",-1)),e("div",Wa,[a[34]||(a[34]=e("span",{class:"mipe-label"},"Oedema:",-1)),e("span",Ya,l(p.medicalInpatientPhysicalExam.oedema||"N/A"),1)]),a[69]||(a[69]=e("div",{class:"mipe-divider"},null,-1)),a[70]||(a[70]=e("div",{class:"mipe-subtitle"},"Skin",-1)),e("div",qa,[e("div",Ka,[a[35]||(a[35]=e("span",{class:"mipe-label"},"Skin Rash:",-1)),e("span",Za,l(p.medicalInpatientPhysicalExam.skinRash||"N/A"),1)]),e("div",Xa,[a[36]||(a[36]=e("span",{class:"mipe-label"},"Herpes Zoster Scar:",-1)),e("span",Ja,l(p.medicalInpatientPhysicalExam.herpesScar||"N/A"),1)])]),a[71]||(a[71]=e("div",{class:"mipe-divider"},null,-1)),a[72]||(a[72]=e("div",{class:"mipe-subtitle"},"Neurological Examination",-1)),e("div",Qa,[a[37]||(a[37]=e("span",{class:"mipe-label"},"Neck Stiffness:",-1)),e("span",eo,l(p.medicalInpatientPhysicalExam.neckStiffness||"N/A"),1)]),a[73]||(a[73]=e("div",{class:"mipe-divider"},null,-1)),a[74]||(a[74]=e("div",{class:"mipe-subtitle"},"Glasgow Coma Scale (GCS)",-1)),e("div",to,[e("div",so,[a[38]||(a[38]=e("span",{class:"mipe-label"},"Eye Opening Response:",-1)),e("span",io,l(p.medicalInpatientPhysicalExam.eyeOpeningResponse||"N/A"),1)]),e("div",no,[a[39]||(a[39]=e("span",{class:"mipe-label"},"Verbal Response:",-1)),e("span",ao,l(p.medicalInpatientPhysicalExam.verbalResponse||"N/A"),1)]),e("div",oo,[a[40]||(a[40]=e("span",{class:"mipe-label"},"Motor Response:",-1)),e("span",lo,l(p.medicalInpatientPhysicalExam.motorResponse||"N/A"),1)])]),a[75]||(a[75]=e("div",{class:"mipe-divider"},null,-1)),a[76]||(a[76]=e("div",{class:"mipe-subtitle"},"Cranial and Peripheral Nerves",-1)),e("table",ro,[a[55]||(a[55]=e("thead",null,[e("tr",null,[e("th",null,"Cranial Nerves"),e("th",null,"Peripheral Nerves")])],-1)),e("tbody",null,[e("tr",null,[e("td",null,[a[41]||(a[41]=e("span",{class:"pe-label"},"Pupil:",-1)),e("span",co,l(p.medicalInpatientPhysicalExam.cnPupil||"N/A"),1)]),e("td",null,[a[42]||(a[42]=e("span",{class:"pe-label"},"Power:",-1)),e("span",uo,l(p.medicalInpatientPhysicalExam.pnPower||"N/A"),1)])]),e("tr",null,[e("td",null,[a[43]||(a[43]=e("span",{class:"pe-label"},"Visual Field/Acuity:",-1)),e("span",mo,l(p.medicalInpatientPhysicalExam.cnVisualField||"N/A"),1)]),e("td",null,[a[44]||(a[44]=e("span",{class:"pe-label"},"Tone:",-1)),e("span",po,l(p.medicalInpatientPhysicalExam.pnTone||"N/A"),1)])]),e("tr",null,[e("td",null,[a[45]||(a[45]=e("span",{class:"pe-label"},"Eye Movements/Nystagmus:",-1)),e("span",vo,l(p.medicalInpatientPhysicalExam.cnEyeMovements||"N/A"),1)]),e("td",null,[a[46]||(a[46]=e("span",{class:"pe-label"},"Reflexes:",-1)),e("span",go,l(p.medicalInpatientPhysicalExam.pnReflexes||"N/A"),1)])]),e("tr",null,[e("td",null,[a[47]||(a[47]=e("span",{class:"pe-label"},"Facial Movements/Sensation:",-1)),e("span",yo,l(p.medicalInpatientPhysicalExam.cnFacial||"N/A"),1)]),e("td",null,[a[48]||(a[48]=e("span",{class:"pe-label"},"Plantars:",-1)),e("span",ho,l(p.medicalInpatientPhysicalExam.pnPlantars||"N/A"),1)])]),e("tr",null,[e("td",null,[a[49]||(a[49]=e("span",{class:"pe-label"},"Hearing:",-1)),e("span",fo,l(p.medicalInpatientPhysicalExam.cnHearing||"N/A"),1)]),e("td",null,[a[50]||(a[50]=e("span",{class:"pe-label"},"Sensation:",-1)),e("span",bo,l(p.medicalInpatientPhysicalExam.pnSensation||"N/A"),1)])]),e("tr",null,[e("td",null,[a[51]||(a[51]=e("span",{class:"pe-label"},"Tongue Movement/Tastes:",-1)),e("span",_o,l(p.medicalInpatientPhysicalExam.cnTongue||"N/A"),1)]),e("td",null,[a[52]||(a[52]=e("span",{class:"pe-label"},"Coordination:",-1)),e("span",ko,l(p.medicalInpatientPhysicalExam.pnCoordination||"N/A"),1)])]),e("tr",null,[e("td",null,[a[53]||(a[53]=e("span",{class:"pe-label"},"Cough/Gag Reflex:",-1)),e("span",So,l(p.medicalInpatientPhysicalExam.cnCoughGag||"N/A"),1)]),a[54]||(a[54]=e("td",null,null,-1))])])])])])):(i(),n("div",{key:3,class:He(["clinical-notes-section-items medical-section-items",{"medical-section-items--stacked":ie(D)}])},[(i(!0),n(x,null,P(O,(M,ee)=>(i(),n("div",{key:ee,class:"medical-record"},[e("span",xo,l(V(M))+":",1),e("span",wo,l(p.getObsDisplayValue(M)),1)]))),128))],2))]))),128))]))}}),No={key:0,class:"no-observations"},Eo={key:1,class:"clinical-notes-section-items"},Io={key:0,class:"note-card-title"},Ao={class:"soapier-grid"},Po={class:"soapier-card"},$o={class:"soapier-card-body"},Co={class:"soapier-card"},To={class:"soapier-card-body"},Ro={class:"soapier-block"},Lo={class:"soapier-block-value"},Oo={class:"soapier-block",style:{"margin-top":"10px"}},Do={class:"soapier-block-value"},Mo={class:"soapier-card"},Ho={class:"soapier-card-body"},Fo={key:0,class:"soapier-block"},Bo={class:"soapier-block-value"},Vo={key:1,class:"soapier-block",style:{"margin-top":"10px"}},zo={class:"soapier-block-value"},Go={class:"soapier-card"},jo={class:"soapier-card-body"},Uo={class:"soapier-card"},Wo={class:"soapier-card-body"},Yo={class:"soapier-block"},qo={class:"soapier-block-value"},Ko={class:"soapier-block",style:{"margin-top":"10px"}},Zo={class:"soapier-block-value"},Xo={class:"soapier-card"},Jo={class:"soapier-card-body"},Qo={class:"soapier-card"},el={class:"soapier-card-body"},tl={class:"soapier-footer"},es=Dt({__name:"SoapierSummary",props:{soapierSummary:{},soapierEditRoute:{}},emits:["edit"],setup(p,{emit:V}){const ie=V;return(Z,a)=>p.soapierSummary?(i(),n("div",Eo,[p.soapierSummary.createdAt?(i(),n("div",Io,l(p.soapierSummary.createdAt),1)):C("",!0),e("div",Ao,[e("div",Po,[a[1]||(a[1]=e("div",{class:"soapier-card-title"},"Subjective",-1)),a[2]||(a[2]=e("div",{class:"soapier-card-divider"},null,-1)),e("div",$o,l(p.soapierSummary.subjective||"N/A"),1)]),e("div",Co,[a[5]||(a[5]=e("div",{class:"soapier-card-title"},"Objective",-1)),a[6]||(a[6]=e("div",{class:"soapier-card-divider"},null,-1)),e("div",To,[e("div",Ro,[a[3]||(a[3]=e("div",{class:"soapier-block-title"},"Objective",-1)),e("div",Lo,l(p.soapierSummary.objective||"N/A"),1)]),e("div",Oo,[a[4]||(a[4]=e("div",{class:"soapier-block-title"},"Vital Signs",-1)),e("div",Do,l(p.soapierSummary.vitalSigns||"N/A"),1)])])]),e("div",Mo,[a[9]||(a[9]=e("div",{class:"soapier-card-title"},"Assessment",-1)),a[10]||(a[10]=e("div",{class:"soapier-card-divider"},null,-1)),e("div",Ho,[p.soapierSummary.nursingDiagnoses?(i(),n("div",Fo,[a[7]||(a[7]=e("div",{class:"soapier-block-title"},"NANDA nursing diagnosis",-1)),e("div",Bo,l(p.soapierSummary.nursingDiagnoses),1)])):C("",!0),p.soapierSummary.nursingDiagnoses?(i(),n("div",Vo,[a[8]||(a[8]=e("div",{class:"soapier-block-title"},"Assessment",-1)),e("div",zo,l(p.soapierSummary.assessment||"N/A"),1)])):(i(),n(x,{key:2},[pe(l(p.soapierSummary.assessment||"N/A"),1)],64))])]),e("div",Go,[a[11]||(a[11]=e("div",{class:"soapier-card-title"},"Plan",-1)),a[12]||(a[12]=e("div",{class:"soapier-card-divider"},null,-1)),e("div",jo,l(p.soapierSummary.plan||"N/A"),1)]),e("div",Uo,[a[15]||(a[15]=e("div",{class:"soapier-card-title"},"Intervention / Implementation",-1)),a[16]||(a[16]=e("div",{class:"soapier-card-divider"},null,-1)),e("div",Wo,[e("div",Yo,[a[13]||(a[13]=e("div",{class:"soapier-block-title"},"Non‑Pharmacological",-1)),e("div",qo,[p.soapierSummary.nonPharmacological&&p.soapierSummary.nonPharmacological!=="N/A"?(i(!0),n(x,{key:0},P(p.soapierSummary.nonPharmacological.split(/\n|\s*\|\s*/).filter(Boolean),(O,D)=>(i(),n("div",{key:"np-all-"+D},l(O),1))),128)):(i(),n(x,{key:1},[pe("N/A")],64))])]),e("div",Ko,[a[14]||(a[14]=e("div",{class:"soapier-block-title"},"Medications",-1)),e("div",Zo,l(p.soapierSummary.medications||"N/A"),1)])])]),e("div",Xo,[a[17]||(a[17]=e("div",{class:"soapier-card-title"},"Evaluation",-1)),a[18]||(a[18]=e("div",{class:"soapier-card-divider"},null,-1)),e("div",Jo,l(p.soapierSummary.evaluation||"N/A"),1)]),e("div",Qo,[a[19]||(a[19]=e("div",{class:"soapier-card-title"},"Replan",-1)),a[20]||(a[20]=e("div",{class:"soapier-card-divider"},null,-1)),e("div",el,l(p.soapierSummary.replan||"N/A"),1)])]),e("div",tl,[p.soapierEditRoute&&p.soapierSummary.editableNoteId?(i(),Ke(dt,{key:0,name:"Edit",fill:"outline",iconSlot:"start",icon:d(Ti),"onClicked:btn":a[0]||(a[0]=O=>ie("edit",p.soapierSummary.editableNoteId))},null,8,["icon"])):C("",!0),e("span",null,l(p.soapierSummary.createdByLine),1)])])):(i(),n("div",No,"No SOAPIER notes found."))}}),Cs=(p={})=>{const V=Ds(),ie=ss(),Z=W(()=>ji(V.patient).some(s=>Ui(s,ie))),a=R("all"),O=R([]),D=R([]),M=R([]),ee=R(!1),ce=R(!1),_e=R(!1),Ne=R(!1),re=R(null),Ue=new Map,Fe=new Map,Le=R(!1),q=R(null),ke=R([]),ve=R(!1),Se=R(null),Be=R(!1),Pe=R(null),he=R(!1),fe=R(null),Ve=R(!1),Oe=R(null),We=R(!1),$e=R(null),ut=R(!1),Ye=R(null),tt=R(!1),ze=R(null),te=R(!1),Ge=R(null),Ze=R(!1),ge=R(null),xe=R(!1),De=R(null),Ee=R({}),Mt=s=>{Ee.value[s]=!Ee.value[s]},Ht=W(()=>Ne.value||Le.value||ve.value||Be.value||he.value||Ve.value||We.value||ut.value||tt.value||te.value||Ze.value||xe.value),Ft=async()=>{await hs("all")},X=W(()=>{const s=[];return re.value&&s.push({id:"triage",title:"Triage Information",icon:Ri,color:"#ef4444"}),q.value&&s.push({id:"soapier",title:"SOAPIER Notes",icon:Jt,color:"#f43f5e"}),Se.value&&s.push({id:"monitoring_chart",title:"Monitoring Charts",icon:Jt,color:"#006401"}),Pe.value&&s.push({id:"fluid_balance",title:"Fluid Balance & Stool Monitoring",icon:Jt,color:"#14b8a6"}),fe.value&&s.push({id:"primary_survey",title:"Primary Survey",icon:Li,color:"#8b5cf6"}),Oe.value&&s.push({id:"sample_history",title:"SAMPLE History",icon:ts,color:"#006401"}),$e.value&&s.push({id:"secondary_survey",title:"Secondary Survey",icon:Oi,color:"#22c55e"}),Ye.value&&s.push({id:"diagnosis",title:"Diagnosis",icon:Os,color:"#f59e0b"}),(ze.value||Z.value)&&s.push({id:"investigations",title:"Laboratory / Radiology Findings",icon:Di,color:"#006401"}),Ge.value&&s.push({id:"patient_management",title:"Patient Management Plan",icon:Mi,color:"#14b8a6"}),ge.value&&s.push({id:"continuation",title:"Continuation Notes",icon:ts,color:"#64748b"}),De.value&&s.push({id:"disposition",title:"Disposition Notes",icon:Hi,color:"#14b8a6"}),s}),mt=s=>{const t=(s||"").toLowerCase();return t.includes("presenting")?"Presenting Complaints":t.includes("surgical procedure")||t==="procedures"?"Past Surgical History":t.includes("family history")?"Family History":t.includes("allergy")||t.includes("allergen")?"Allergies":t.includes("smokes")||t.includes("smoking")||t.includes("alcohol intake")||t.includes("recreational drug")||t.includes("expected duration")?"Social History":t.includes("pregnancy")||t.includes("lnmp")||t.includes("gestational")||t.includes("parity")?"Gynecological History":t.includes("review of systems")||t.includes("severe respiratory")?"Review of Systems":t.includes("differential diagnosis")?"Working Differential Diagnosis":t.includes("notes")?"Investigations":t.includes("clerk")||t.includes("designation")||t.includes("signature")||t.includes("additional notes")?"Initial Management":t.includes("general condition")||t.includes("blood pressure")||t.includes("pulse")||t.includes("respiratory")||t.includes("temperature")||t.includes("eyes")||t.includes("mouth")||t.includes("neck")||t.includes("chest")||t.includes("endocrine examination")||t.includes("abdominal")||t.includes("motor response")||t.includes("verbal response")||t.includes("eye opening response")||t.includes("cranial")||t.includes("gross motor")||t.includes("sensation")||t.includes("pulsations")||t.includes("rectal")||t.includes("extremities")||t.includes("vaginal")?"Physical Examination":t.includes("condition")||t.includes("medication")||t.includes("treatment")||t.includes("reason for request")?"Past Medical History":"Other"},xt=s=>{const t=(s||"").toLowerCase();return t.includes("presenting complaints")||t.includes("presenting history")?"Presenting Complaints":t.includes("other medication")?"Past Medical History":t.includes("medication")||t.includes("drug")||t.includes("prescription")||t.includes("none")?"Drug History":t.includes("hiv")||t.includes("arv")||t.includes("health center")||t.includes("historical drug start date")?"Past Medical History":t.includes("surgical history")?"Past Surgical History":t.includes("allergy")||t.includes("allergen")||t.includes("allergic")||t.includes("hypersensitivity")?"Allergy":t.includes("intoxication")?"Intoxication":t.includes("social history")?"Social History":t.includes("family history")?"Family History":t.includes("review of systems")||t.includes("severe respiratory")||t.includes("skin infection")?"Review of Systems":t.includes("general")||t.includes("blood pressure")||t.includes("pulse")||t.includes("respiratory")||t.includes("temperature")||t.includes("oxygen")||t.includes("pupil")||t.includes("conjunctiva")||t.includes("oral")||t.includes("jvp")||t.includes("lymphadenopathy")||t.includes("trachea")||t.includes("expansion")||t.includes("apex")||t.includes("thrill heaves")||t.includes("auscultation")||t.includes("lung condition")||t.includes("lung position")||t.includes("palpation")||t==="condition"||t==="other"||t.includes("oedema")||t.includes("rash")||t.includes("herpes")||t.includes("neck stiffness")||t.includes("motor response")||t.includes("verbal response")||t.includes("eye opening response")||t.includes("visual field")||t.includes("eye movements")||t.includes("hearing")||t.includes("tongue")||t.includes("cough")||t.includes("power")||t.includes("tone")||t.includes("reflexes")||t.includes("plantars")||t.includes("sensation")||t.includes("coordination")||t.includes("gait")?"Physical Examination":t.includes("summary")?"Summary":t.includes("differential diagnosis")?"Differential Diagnosis":t.includes("assessment")||t.includes("additional notes")?"Investigations":t==="plan"?"Management Plan":"Other"},wt=s=>{const t=(s||"").toLowerCase();return t.includes("chief complaint")||t.includes("history of present illness")?"Complaints":t.includes("lnmp")||t.includes("edd")||t.includes("gestational")||t.includes("gravidity")||t.includes("parity")||t.includes("living children")||t.includes("menarche")||t.includes("menstrual")||t.includes("duration")||t.includes("abortion")||t.includes("ectopic")||t.includes("vaginal discharge")||t.includes("consistency")||t.includes("color")||t.includes("colour")||t.includes("odour")||t.includes("amount")||t.includes("contraceptive")||t.includes("side effects")||t.includes("cancer screening")||t.includes("history of stis")?"Obstetric And Gynaecology History":t.includes("hypertension")||t.includes("diabetes")||t.includes("tuberculosis")||t.includes("epilepsy")||t.includes("asthma")||t.includes("mental illness")||t.includes("blood transfusion")||t.includes("drug allergies")?"Medical History":t.includes("alcohol")||t.includes("smok")||t.includes("recreational drug")?"Habits":t.includes("oxygen")||t.includes("pulse")||t.includes("blood pressure")||t.includes("respiratory")||t.includes("temperature")||t.includes("blood glucose")||t.includes("weight")||t.includes("height")?"Vital Signs":t.includes("general condition")||t.includes("pallor")||t.includes("chest")||t.includes("abdomen")||t.includes("vaginal")||t.includes("extremities")?"General Examination":t.includes("impression")?"Impression":t==="plan"||t.includes("immediate intervention")?"Plan":"Other"},F=s=>s?.concept_name||s?.concept_id||"",Ce=s=>s!=null&&`${s}`.trim()!=="",le=s=>{if(!s)return"";const t=s?.value_coded_name??s?.value_coded_display??s?.valueCodedName??s?.valueCodedDisplay??s?.value_coded?.name??s?.value_coded?.label??s?.value_coded?.value;if(Ce(t))return t;const r=s?.value_text??s?.valueText;if(Ce(r))return r;const u=s?.value_numeric??s?.valueNumeric??s?.value_number??s?.valueNumber;if(Ce(u)){const A=s?.value_modifier??s?.valueModifier,h=Ce(A)?` ${A}`:"";return`${u}${h}`}const g=s?.value_datetime??s?.valueDatetime??s?.valueDateTime;if(Ce(g))return H.toStandardHisDisplayFormat(g);const m=s?.value_date??s?.valueDate;if(Ce(m))return H.toStandardHisDisplayFormat(m);const f=s?.value_boolean??s?.valueBoolean;if(Ce(f))return String(f);if(Ce(s?.value))return s.value;const N=s?.value_coded??s?.valueCoded;return Ce(N)?N:""},je=async s=>{const t=s.filter(g=>{const m=F(g).toLowerCase();return m.includes("differential diagnosis")||m.includes("attempted/ differential diagnosis")}),r=Array.from(new Set(t.map(g=>Number(g?.value_coded)).filter(g=>Number.isFinite(g)&&g>0)));if(r.length===0)return s;const u=new Map;return await Promise.all(r.map(async g=>{const m=await ft.getConceptName(g);m&&u.set(g,m)})),s.map(g=>{const m=Number(g?.value_coded);return u.has(m)&&!g?.value_text&&!g?.value_coded_name?{...g,value_text:u.get(m)}:g})},pt=s=>{const t=s.filter(m=>F(m).toLowerCase()==="presenting complaints"),r=s.filter(m=>F(m).toLowerCase()==="presenting history"),g=[...s.filter(m=>{const f=F(m).toLowerCase();return f!=="presenting complaints"&&f!=="presenting history"})];if(t.length>0){const m=t.map(f=>String(le(f)).trim()).filter(Boolean);m.length>0&&g.push({...t[0],concept_name:"Presenting Complaints",value_text:m.join(", ")})}if(r.length>0){const m=r.reduce((f,N)=>{const A=new Date(f?.obs_datetime||0).getTime();return new Date(N?.obs_datetime||0).getTime()>A?N:f});g.push(m)}return g},B=(s,t)=>{const r=(s||[]).find(f=>{const N=j(F(f));return t.some(A=>A(N))});if(!r)return"";const u=String(le(r)??"").trim(),g=j(F(r)),m=Lt(r);return u&&m&&/(?:oxygen saturation|spo2|sao2)/.test(g)?`${u}${/%\s*$/.test(u)?"":"%"} (${m==="Yes"?"on oxygen":"room air"})`:u},Bt=W(()=>{const s=w.value?.["Physical Examination"]||[];return{generalCondition:B(s,[t=>t.includes("general condition")]),temperature:B(s,[t=>t==="temperature"||t.includes("temperature")]),pulseRate:B(s,[t=>t.includes("pulse rate")||t==="pulse rate"||t==="pulse"]),bloodPressure:B(s,[t=>t.includes("blood pressure")]),respiratoryRate:B(s,[t=>t.includes("respiratory rate")||t.includes("respiratory")]),eyes:B(s,[t=>t==="eyes"||t.includes("eyes")]),mouth:B(s,[t=>t==="mouth"||t.includes("mouth")]),neck:B(s,[t=>t==="neck"||t.includes("neck")]),chestExamination:B(s,[t=>t.includes("chest examination")]),endocrineExamination:B(s,[t=>t.includes("endocrine examination")]),abdominalExamination:B(s,[t=>t.includes("abdominal examination")]),motorResponse:B(s,[t=>t.includes("motor response")]),verbalResponse:B(s,[t=>t.includes("verbal response")]),eyeOpeningResponse:B(s,[t=>t.includes("eye opening response")||t.includes("eye response")]),cranialNerves:B(s,[t=>t.includes("cranial")]),grossMotor:B(s,[t=>t.includes("gross motor")]),sensation:B(s,[t=>t==="sensation"||t.includes("sensation")]),pulsations:B(s,[t=>t.includes("pulsations")]),rectalExamination:B(s,[t=>t.includes("rectal examination")]),extremities:B(s,[t=>t==="extremities"||t.includes("extremities")])}}),Vt=W(()=>{const s=w.value?.["Initial Management"]||[];return{clerkName:B(s,[t=>t.includes("clerk name")]),designation:B(s,[t=>t.includes("designation")]),signature:B(s,[t=>t.includes("signature")])}}),zt=W(()=>{const s=w.value?.["Presenting Complaints"]||[];return{complaints:B(s,[t=>t==="presenting complaints"||t.includes("presenting complaints")]),history:B(s,[t=>t==="presenting history"||t.includes("presenting history")])}}),Gt=W(()=>{const s=w.value?.["Past Medical History"]||[];return de(s)}),Nt=s=>{const t=[],r=[];return s.forEach((u,g)=>{(g%2===0?t:r).push(u)}),{left:t,right:r}},st=W(()=>{const s=w.value?.["Review of Systems"]||[];return de(s)}),jt=W(()=>Nt(st.value)),Xe=W(()=>{const s=w.value?.["Past Surgical History"]||[];return de(s)}),ae=W(()=>{const s=w.value?.["Family History"]||[];return de(s)}),vt=W(()=>{const s=w.value?.["Social History"]||[];return de(s)}),it=W(()=>{const s=w.value?.["Gynecological History"]||[];return de(s)}),Et=W(()=>{const s=G.value?.["Presenting Complaints"]||[];return{complaints:B(s,[t=>t==="presenting complaints"||t.includes("presenting complaints")]),history:B(s,[t=>t==="presenting history"||t.includes("presenting history")])}}),It=W(()=>{const s=G.value?.["Physical Examination"]||[],t=c=>B(s,c),r=t([c=>c==="auscultation"||c.includes("auscultation")&&!c.includes("lung")]),u=t([c=>c==="region"||c.includes("region")]),g=t([c=>c==="inspection"||c.includes("inspection")]),m=t([c=>c.includes("light palpation")]),f=t([c=>c.includes("deep palpation")]),N=t([c=>c.includes("auscultation")&&c!=="auscultation"&&!c.includes("lung")]),A=t([c=>c==="auscultation lung"||c==="auscultation_lung"]),h=j(t([c=>c.includes("trachea")])),_=h?h.includes("central")?"Central":"Deviated":"",y=t([c=>c.includes("jvp")]),S=t([c=>c.includes("shifting dullness")]),T=t([c=>c.includes("fluid thrill")]);return{general:t([c=>c==="general"||c.includes("general")]),temperature:t([c=>c.includes("temperature")]),pulseRate:t([c=>c==="pulse rate"||c.includes("pulse rate")]),systolic:t([c=>c.includes("systolic")]),diastolic:t([c=>c.includes("diastolic")]),respiratoryRate:t([c=>c.includes("respiratory rate")||c==="respiratory rate"]),oxygenSaturation:t([c=>c.includes("oxygen saturation")]),pupilsSymmetrical:t([c=>c.includes("pupils symmetrical")]),conjunctiva:t([c=>c.includes("conjunctiva")]),oralKs:t([c=>c.includes("oral ks")]),oralThrush:t([c=>c.includes("oral thrush")||c.includes("candidosis")]),lymphadenopathy:t([c=>c.includes("lymphadenopathy")]),jvpRaised:y&&/^\d+(\.\d+)?$/.test(y)?`${y} cm`:y,headNeckOther:t([c=>c==="other"]),trachea:_,symmetricalExpansion:t([c=>c.includes("symmetrical expansion")]),symmetricalExpansionDescription:t([c=>c==="description"||c.includes("description")&&!c.includes("additional")]),apexBeat:t([c=>c.includes("apex beat")]),thrillHeaves:t([c=>c.includes("thrill")||c.includes("thrill heaves")]),auscultationHeart:r,lungCondition:t([c=>c.includes("lung condition")||c==="condition"]),lungPosition:t([c=>c.includes("lung position")]),lungAuscultation:A,abdomenRegion:u,abdomenInspection:g,abdomenLightPalpation:m,abdomenDeepPalpation:f,abdomenAuscultation:N,abdomenShiftingDullness:S,abdomenFluidThrill:T,oedema:t([c=>c.includes("oedema")]),skinRash:t([c=>c.includes("skin rash")||c==="rash"]),herpesScar:t([c=>c.includes("herpes zoster")]),neckStiffness:t([c=>c.includes("neck stiffness")]),eyeOpeningResponse:t([c=>c.includes("eye opening response")]),verbalResponse:t([c=>c.includes("verbal response")]),motorResponse:t([c=>c.includes("motor response")]),cnPupil:t([c=>c==="pupil"||c.includes("pupil:")]),cnVisualField:t([c=>c.includes("visual field")]),cnEyeMovements:t([c=>c.includes("eye movements")&&c.includes("nystagmus")]),cnFacial:t([c=>c.includes("facial")||c.includes("eye movements/sensation")]),cnHearing:t([c=>c.includes("hearing")]),cnTongue:t([c=>c.includes("tongue movement")||c.includes("tongue")]),cnCoughGag:t([c=>c.includes("cough")||c.includes("gag")]),pnPower:t([c=>c==="power"||c.includes("power")]),pnTone:t([c=>c==="tone"||c.includes("tone")]),pnReflexes:t([c=>c.includes("reflexes")]),pnPlantars:t([c=>c.includes("plantars")]),pnSensation:t([c=>c==="sensation"||c.includes("sensation")&&!c.includes("facial")]),pnCoordination:t([c=>c.includes("coordination")])}}),qe=s=>{const t=s?.children??s?.child??s?.groupMembers??[];return Array.isArray(t)?t:[]},nt=s=>s.flatMap(t=>qe(t).map(r=>({zone:String(le(r)??"").trim(),findings:qe(r).map(u=>({title:F(u),value:String(le(u)??"").trim()})).filter(u=>u.title&&u.value)}))).filter(t=>t.zone&&t.findings.length>0),gt=W(()=>{const s=M.value||[],t=r=>s.filter(u=>qe(u).length>0&&r(j(F(u))));return{respiratory:nt(t(r=>r.includes("lung position"))),abdomen:nt(t(r=>r==="palpation"))}}),At=W(()=>{const s=G.value?.["Review of Systems"]||[];return de(s)}),Pt=W(()=>Nt(At.value)),at=s=>{const t=new Map;return s.forEach(r=>{const u=String(F(r));if(!u)return;const g=new Date(r?.obs_datetime||0).getTime(),m=t.get(u),f=m?new Date(m?.obs_datetime||0).getTime():-1;(!m||g>=f)&&t.set(u,r)}),Array.from(t.values())},$t=s=>[...s||[]].sort((t,r)=>new Date(r?.obs_datetime||0).getTime()-new Date(t?.obs_datetime||0).getTime()),z=s=>{const t=new Set;return(s||[]).filter(r=>{if(qe(r).length>0)return!0;const u=`${F(r)}::${j(le(r))}`;return t.has(u)?!1:(t.add(u),!0)})},o=(s,t=[])=>{const r={};for(const u of t)s[u]&&(r[u]=s[u]);return Object.entries(s).forEach(([u,g])=>{r[u]||(r[u]=g)}),r},w=W(()=>{const s={},t=pt(O.value);for(const r of t){const u=mt(r?.concept_name||r?.concept_id||"");s[u]||(s[u]=[]),s[u].push(r)}return o(s,["Presenting Complaints","Past Medical History","Past Surgical History","Family History","Social History","Allergies","Gynecological History","Review of Systems","Physical Examination","Working Differential Diagnosis","Investigations","Initial Management","Other"])}),G=W(()=>{const s={},t=pt(M.value);for(const r of t){const u=xt(r?.concept_name||r?.concept_id||"");s[u]||(s[u]=[]),s[u].push(r)}return o(s,["Presenting Complaints","Drug History","Past Medical History","Past Surgical History","Social History","Family History","Allergy","Intoxication","Review of Systems","Physical Examination","Summary","Differential Diagnosis","Investigations","Management Plan"])}),v=W(()=>{const s={};for(const t of D.value){const r=wt(t?.concept_name||t?.concept_id||"");s[r]||(s[r]=[]),s[r].push(t)}return o(s,["Complaints","Obstetric And Gynaecology History","Medical History","Habits","Vital Signs","General Examination","Impression","Plan"])}),b=async()=>{ee.value=!0;try{const t=(await se(k.SURGICAL_NOTES_TEMPLATE)).flatMap(m=>m.obs||[]),r=t.map(m=>H.toStandardHisFormat(m?.obs_datetime)).filter(Boolean).sort().pop(),u=r?t.filter(m=>H.toStandardHisFormat(m?.obs_datetime)===r):[],g=await je(u);O.value=at(g)}catch(s){console.error("Failed to load surgical notes records:",s),O.value=[]}finally{ee.value=!1}},oe=async()=>{_e.value=!0;try{const t=(await se(k.MEDICAL_IN_PATIENT)).flatMap(u=>u.obs||[]),r=await je($t(t));M.value=z(r)}catch(s){console.error("Failed to load medical inpatient records:",s),M.value=[]}finally{_e.value=!1}},Re=async()=>{ce.value=!0;try{const t=(await se(k.GYNEACOLOGY_WARD)).flatMap(m=>m.obs||[]),r=t.map(m=>H.toStandardHisFormat(m?.obs_datetime)).filter(Boolean).sort().pop(),u=r?t.filter(m=>H.toStandardHisFormat(m?.obs_datetime)===r):[],g=await je(u);D.value=at(g)}catch(s){console.error("Failed to load gyneacology ward records:",s),D.value=[]}finally{ce.value=!1}},is={all:"Clinical Notes",surgical:"Surgical Notes",gyneacology:"Gyneacology Ward",medical:"Medical Inpatient"},Ut=async()=>{await Rs(),await new Promise(s=>{if(typeof window>"u"||!window.requestAnimationFrame){s();return}window.requestAnimationFrame(()=>window.requestAnimationFrame(()=>s()))})},ns=s=>s.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;"),as=()=>{const s=window.open("","_blank","width=900,height=1000");return s?(s.document.open(),s.document.write("<!doctype html><html><head><title>Preparing clinical notes...</title></head><body>Preparing clinical notes...</body></html>"),s.document.close(),s):(et("Please allow pop-ups to download clinical notes."),null)},os=s=>{s.querySelectorAll("button, .clinical-notes-actions, .navigation-arrows, .scroll-indicator, .menu-trigger, .expand-icon, .refresh-btn, .actions, .demographics-actions, .three-dot-menu, .patient-card-menu, ion-icon, ion-button").forEach(t=>t.remove()),s.querySelectorAll(".apexcharts-toolbar, .apexcharts-menu, .apexcharts-zoom-icon, .apexcharts-zoomin-icon, .apexcharts-zoomout-icon, .apexcharts-pan-icon, .apexcharts-reset-icon, .apexcharts-menu-icon").forEach(t=>t.remove()),s.querySelectorAll(".apexcharts-legend").forEach(t=>t.remove())},Hs=()=>{const s=document.querySelector(".clinical-notes-section"),t=s?.querySelector(".clinical-notes-demographics")?.cloneNode(!0),r=s?.querySelector(".clinical-notes-list")?.cloneNode(!0);if(t&&os(t),r&&os(r),!r)return"";const u=is[a.value],g=!!r.querySelector(".clinical-notes-list-header");return`
            <main class="clinical-notes-print-document">
                ${t?`<section class="clinical-notes-print-demographics">${t.innerHTML}</section>`:""}
                ${g?"":`<h1 class="notes-print-title">${ns(u)}</h1>`}
                ${r.outerHTML}
            </main>
        `},Fs=(s,t)=>`
<!doctype html>
<html>
<head>
<meta charset="utf-8" />
<title>${ns(t)}</title>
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
`,ls=async s=>{await Ut();const t=Hs();if(!t.trim()){s.close(),et("No clinical notes content available to download.");return}const r=is[a.value];s.document.open(),s.document.write(Fs(t,r)),s.document.close()},Wt=async()=>{const s=as();s&&await ls(s)},Bs=async()=>{if(!X.value.length){et("No clinical notes records available to download.");return}const s=as();if(!s)return;const t={...Ee.value};Ee.value=X.value.reduce((r,u)=>(r[u.id]=!0,r),{...Ee.value});try{await Ut(),typeof window<"u"&&window.dispatchEvent(new Event("resize")),await Ut(),await ls(s)}finally{Ee.value=t}},Vs=async()=>{if(a.value==="all"){await Bs();return}if(a.value==="surgical"){if(!O.value.length){et("No surgical notes records available to download.");return}await Wt();return}if(a.value==="medical"){if(!M.value.length){et("No medical inpatient records available to download.");return}await Wt();return}if(a.value==="gyneacology"){if(!D.value.length){et("No gyneacology ward records available to download.");return}await Wt();return}et("Please select Surgical Notes, Gyneacology, Medical Inpatient, or All to download.")},j=s=>String(s??"").trim().toLowerCase(),se=async s=>{const t=await Ot.getObsByEncounterId(s),r=p.programFilter?t.map(g=>({...g,obs:(g?.obs||[]).filter(m=>p.programFilter(Number(m?.program_id)))})).filter(g=>g.obs.length>0):t,u=ss();return u.hasSelection?r.map(g=>({...g,obs:(g?.obs||[]).filter(m=>u.matchesObs(m))})).filter(g=>(g?.obs||[]).length>0):r},ne=s=>{if(!Array.isArray(s)||s.length===0)return null;const t=r=>{const u=r?.encounter_datetime;if(u){const m=new Date(u).getTime();if(Number.isFinite(m))return m}const g=(r?.obs||[]).map(m=>new Date(m?.obs_datetime||0).getTime()).filter(m=>Number.isFinite(m)&&m>0);return g.length?Math.max(...g):-1};return s.reduce((r,u)=>t(u)>t(r)?u:r,s[0])},Ie=s=>{const t=new Date(s);if(!Number.isFinite(t.getTime()))return"";const r=t.toLocaleDateString("en-US",{month:"long",day:"numeric",year:"numeric"}),u=t.toLocaleTimeString("en-US",{hour:"numeric",minute:"2-digit",second:"2-digit",hour12:!0});return`${r} at ${u}`},Ae=async s=>{const t=Number(s);if(!Number.isFinite(t)||t<=0)return"Unknown";if(Ue.has(t))return Ue.get(t);try{const r=await Wi.getUserByID(t),u=r?.name||r?.username||`User #${t}`;return Ue.set(t,u),u}catch{const u=`User #${t}`;return Ue.set(t,u),u}},Y=(s,t)=>{const r=(s||[]).find(u=>t(j(F(u))));return r?String(le(r)??"").trim():""},zs=s=>s?.value_coded??s?.valueCoded??s?.answer_concept_id??s?.value?.concept_id??s?.value?.conceptId??s?.value?.concept?.concept_id??s?.value?.concept?.id,yt=s=>s?Ot.flattenObservationTree(Array.isArray(s?.obs)?s.obs:[]):[],rs=s=>{const t=s?.encounter_datetime||s?.obs?.[0]?.obs_datetime;if(!t)return"";try{return H.toStandardHisFormat(t)}catch{return""}},Yt=(s,t)=>{const r=Array.isArray(s)?s.filter(Boolean):[],u=t?r.filter(g=>rs(g)===t):[];return ne(u.length?u:r)},qt=s=>{const t=s?.obs||s?.children||s?.child||s?.groupMembers||[];return Array.isArray(t)?t:[]},cs=s=>s.includes("workstation")||s==="location"||s.includes("patient care area")||s.includes("triage result")||s.includes("triage category"),Gs=s=>/\b(hour|hours|day|days|week|weeks|month|months|year|years|minute|minutes)\b/i.test(s),Ct=s=>/^\d+(\.\d+)?$/.test(s.trim()),ds=async s=>{const t=String(s??"").trim(),r=Number(t);if(!t||!Number.isFinite(r)||r<=0)return"";if(Fe.has(r))return Fe.get(r)||"";try{const u=String(await ft.getConceptName(r)||"").trim();return Fe.set(r,u),u}catch{return Fe.set(r,""),""}},us=async s=>{const t=String(s??"").trim();return!t||!Ct(t)?t:await ds(t)||t},js=(s,t)=>{const r=String(s??"").trim(),u=String(t??"").trim();return r?u&&r.toLowerCase().includes(u.toLowerCase())?r:u?`${r} ${u}`:r:""},ms=s=>!s||Ct(s)||cs(s)||s==="presenting complaints"||s==="presenting complaint"||s.includes("duration")||s.includes("workstation"),Us=async s=>{const t=Array.isArray(s?.obs)?s.obs:[],r=[],u=async m=>{const f=String(await us(F(m))).trim(),N=j(f),h=String(le(m)??"").trim().split(" - ")[0].trim(),_=zs(m),y=h&&Ct(h)&&await ds(_??h)||h;return!y||Gs(y)||Ct(y)?ms(N)?"":f:y},g=m=>{const f=String(m??"").trim();f&&!r.includes(f)&&r.push(f)};for(const m of t){const f=j(await us(F(m)));if(!f||cs(f))continue;const N=r.length;(await Promise.all(qt(m).map(u))).filter(Boolean).forEach(g),r.length===N&&g(await u(m))}return r.length||(await Promise.all(yt(s).map(u))).filter(Boolean).forEach(g),r.length?r.map((m,f)=>`(${f+1}). ${m}`).join(", "):"N/A"},Ws=(s,t)=>{const r=Y(s,E=>E.includes("temperature")),u=Y(s,E=>E==="pulse"||E.includes("pulse rate")),g=Y(s,E=>E.includes("heart rate")),m=Y(s,E=>E.includes("systolic")),f=Y(s,E=>E.includes("diastolic")),N=Y(s,E=>E.includes("respiratory")),A=(s||[]).find(E=>/(?:oxygen saturation|spo2|sao2)/.test(j(F(E)))),h=A?String(le(A)??"").trim():"",_=Lt(A),y=Y(s,E=>E.includes("glucose")&&!E.includes("unit")),S=Y(s,E=>E.includes("glucose")&&E.includes("unit"))||(y?"mmol/l":""),T=Y(s,E=>E==="avpu"||E.includes("avpu"))||Y(t,E=>E==="avpu"||E.includes("avpu")||E.includes("level of consciousness")),c=[];return r&&c.push(`Temperature: ${r} °C`),u&&c.push(`Pulse: ${u} bpm`),g&&c.push(`Heart: ${g} bpm`),(m||f)&&c.push(`BP: ${m||"-"}${f?`/${f}`:""} mmHg`),N&&c.push(`Respiratory: ${N} breaths/min`),h&&c.push(`Oxygen: ${h}${/%\s*$/.test(h)?"":"%"}${_?` (${_==="Yes"?"on oxygen":"room air"})`:""}`),y&&c.push(`Glucose: ${js(y,S)}`),T&&c.push(`AVPU: ${T}`),c.length?c.join(" "):"N/A"},ps=(s,t)=>s?.obs_datetime||s?.obsDatetime||s?.date_created||t,Ys=s=>{const t=H.toStandardHisDisplayFormat(s),r=H.toStandardHisTimeFormat(s);return[t,r].filter(Boolean).join(" ")},qs=s=>{const t=String(le(s)??"").trim(),r=Number.parseFloat(t);return Number.isFinite(r)?r:null},Ks=async s=>{const t={systolic:[],diastolic:[],temperature:[],heartRate:[],respiratoryRate:[],oxygenSaturation:[],glucose:[],peakExpiratoryFlowRate:[],urineDipstickKetones:[]};for(const u of s||[]){const m=(Array.isArray(u?.obs)?u.obs:[]).filter(f=>j(F(f))==="triage result"&&qt(f).length>0);for(const f of m){const N=Ot.flattenObservationTree(qt(f)),A=ps(f,u?.encounter_datetime);for(const h of N){const _=j(F(h)),y=qs(h);if(y===null)continue;const S=ps(h,A),T=S?Ys(S):"";T&&(_.includes("systolic")?t.systolic.push({x:T,y}):_.includes("diastolic")?t.diastolic.push({x:T,y}):_.includes("temperature")?t.temperature.push({x:T,y}):_.includes("heart rate")?t.heartRate.push({x:T,y}):_.includes("respiratory")?t.respiratoryRate.push({x:T,y}):_.includes("oxygen")||_.includes("spo2")||_.includes("sao2")?t.oxygenSaturation.push({x:T,y}):_.includes("glucose")?t.glucose.push({x:T,y}):_.includes("peak expiratory")?t.peakExpiratoryFlowRate.push({x:T,y}):_.includes("urine")&&_.includes("ketone")&&t.urineDipstickKetones.push({x:T,y}))}}}return Object.values(t).some(u=>u.length>0)?{charts:[{key:"bloodPressure",title:"Blood Pressure (BP)",series:[{name:"Systolic",data:t.systolic},{name:"Diastolic",data:t.diastolic}],colors:["#2563eb","#e11d48"]},{key:"temperature",title:"Temperature (°C)",series:[{name:"Temperature",data:t.temperature}],colors:["#8b5cf6"]},{key:"heartRate",title:"Heart Rate (bpm)",series:[{name:"Heart Rate",data:t.heartRate}],colors:["#14b8a6"]},{key:"respiratoryRate",title:"Respiratory Rate (breaths/min)",series:[{name:"Respiratory Rate",data:t.respiratoryRate}],colors:["#db2777"]},{key:"oxygenSaturation",title:"Oxygen Saturation (O₂ Sat)",series:[{name:"Oxygen Saturation",data:t.oxygenSaturation}],colors:["#f59e0b"]},{key:"glucose",title:"Glucose (mmol/L)",series:[{name:"Glucose",data:t.glucose}],colors:["#0891b2"]},{key:"peakExpiratoryFlowRate",title:"Peak Expiratory Flow Rate (L/min)",series:[{name:"PEFR",data:t.peakExpiratoryFlowRate}],colors:["#16a34a"]},{key:"urineDipstickKetones",title:"Urine Dipstick Ketones",series:[{name:"Ketones",data:t.urineDipstickKetones}],colors:["#7c3aed"]}]}:null},Zs=async()=>{ve.value=!0,Se.value=null;try{const s=await se(k.VITALS);Se.value=await Ks(s||[])}catch(s){console.error("Failed to load monitoring chart records:",s),Se.value=null}finally{ve.value=!1}},Xs=[me.phala,me.water,me.oralFluids,me.ivFluids],Js=[me.urineVolume,me.urineAppearance,me.vomitVolume,me.vomitColour],Qs=[me.bristolType,me.stoolColour,me.sampleSent,me.labPanel],Kt=(s,t)=>t.map(r=>{const u=(s||[]).filter(m=>j(F(m))===j(r)),g=ht(u.map(m=>le(m)));return g.length===0?null:{title:r,value:g.join(", ")}}).filter(Boolean),vs=s=>s.reduce((t,r)=>{const u=Number.parseFloat(String(r.value));return Number.isFinite(u)?t+u:t},0),ei=async s=>{const t=(s||[]).filter(Boolean).map(r=>{const u=yt(r),g=Y(u,c=>c===j(me.entryDate)),m=Y(u,c=>c===j(me.entryTime)),f=Kt(u,Xs),N=Kt(u,Js),A=Kt(u,Qs),h=Y(u,c=>c===j(me.comments)),_=vs(f),y=vs(N.filter(c=>[me.urineVolume,me.vomitVolume].includes(c.title))),S=_-y,T=new Date(r?.encounter_datetime||r?.obs?.[0]?.obs_datetime||0).getTime();return{id:r?.encounter_id||r?.encounterId||`${g}-${m}-${T}`,entryDate:g||H.toStandardHisDisplayFormat(r?.encounter_datetime||r?.obs?.[0]?.obs_datetime),entryTime:m||H.toStandardHisTimeFormat(r?.encounter_datetime||r?.obs?.[0]?.obs_datetime),intake:f,output:N,stool:A,comments:h,totalIntake:_,totalOutput:y,balance:S,balanceLabel:`${S>0?"+":""}${S} mL`,createdAt:T}}).filter(r=>r.intake.length||r.output.length||r.stool.length||r.comments).sort((r,u)=>u.createdAt-r.createdAt);return t.length?{entries:t}:null},ti=async()=>{Be.value=!0,Pe.value=null;try{const s=await se(k.FLUID_BALANCE_AND_STOOL_MONITORING);Pe.value=await ei(s||[])}catch(s){console.error("Failed to load fluid balance and stool monitoring records:",s),Pe.value=null}finally{Be.value=!1}},si=async()=>{Ne.value=!0,re.value=null;try{const[s,t,r,u,g]=await Promise.all([se(k.TRIAGE_RESULT),se(k.TRIAGE_PRESENTING_COMPLAINTS),se(k.PRESENTING_COMPLAINTS),se(k.VITALS),se(k.CONSCIOUSNESS)]),m=[...t||[],...r||[]],f=ne(s||[]),N=ne([ne(m),ne(u||[]),ne(g||[])].filter(Boolean)),A=f||N;if(!A)return;const h=rs(A),_=Yt(m,h),y=Yt(u||[],h),S=Yt(g||[],h),T=yt(f),c=yt(y),E=yt(S),K=await Us(_),ue=Ws(c,E),J=Y(T,be=>be.includes("triage")&&(be.includes("category")||be.includes("result")||be.includes("cat")))||"N/A",Q=Y(T,be=>be.includes("patient care area"))||Y(T,be=>be==="location")||"N/A",we=f?.provider_id||f?.provider?.id||f?.creator||A?.provider_id||A?.provider?.id||A?.creator,L=await Ae(we),$=Ie(f?.encounter_datetime||A?.encounter_datetime||A?.obs?.[0]?.obs_datetime),Te=$?`created by ${L} on ${$}.`:`created by ${L}.`;re.value={presentingComplaints:K,vitalSigns:ue,triageCategory:J,patientCareArea:Q,createdByLine:Te}}catch(s){console.error("Failed to load triage information:",s),re.value=null}finally{Ne.value=!1}},ht=s=>{const t=(s||[]).map(r=>String(r??"").trim()).filter(Boolean);return Array.from(new Set(t))},de=(s,t)=>{const r=t?.flattenChildren?Ot.flattenObservationTree(s||[]):s||[];return at(r).map(g=>{const m=String(F(g)||"").trim()||"Observation";let f=String(le(g)??"").trim();if(!f)return null;const N=Lt(g);return N&&/(?:oxygen saturation|spo2|sao2)/.test(j(m))&&(f=`${f}${/%\s*$/.test(f)?"":"%"} (${N==="Yes"?"on oxygen":"room air"})`),{title:m,value:f}}).filter(Boolean)},ii=async()=>{he.value=!0,fe.value=null;try{const s=[k.AIRWAY_ASSESSMENT,k.BREATHING_ASSESSMENT,k.CIRCULATION_ASSESSMENT,k.DISABILITY_ASSESSMENT,k.EXPOSURE_ASSESSMENT],t=await Promise.all(s.map(y=>se(y))),r=new Map(s.map((y,S)=>[y,t[S]||[]])),u=t.flat(),g=ne(u);if(!g)return;const m=H.toStandardHisFormat(g?.encounter_datetime)||"",f=[{id:k.AIRWAY_ASSESSMENT,title:"Airway"},{id:k.BREATHING_ASSESSMENT,title:"Breathing"},{id:k.CIRCULATION_ASSESSMENT,title:"Circulation"},{id:k.DISABILITY_ASSESSMENT,title:"Disability"},{id:k.EXPOSURE_ASSESSMENT,title:"Exposure"}],N={};for(const y of f){const S=r.get(y.id)||[],c=(m?S.filter(K=>H.toStandardHisFormat(K?.encounter_datetime)===m):S).flatMap(K=>K?.obs||[]),E=de(c);E.length&&(N[y.title]=E)}const A=await Ae(g?.provider_id),h=Ie(g?.encounter_datetime),_=h?`created by ${A} on ${h}.`:`created by ${A}.`;fe.value={sections:N,createdByLine:_}}catch(s){console.error("Failed to load primary survey:",s),fe.value=null}finally{he.value=!1}},ni=async()=>{Ve.value=!0,Oe.value=null;try{const s=[k.ALLERGIES,k.REVIEW_OF_SYSTEMS,k.MEDICAL_HISTORY,k.OBSTETRIC_HISTORY,k.SUMMARY_ASSESSMENT,k.PRESCRIPTION,k.PRESENTING_COMPLAINTS,k.TRIAGE_PRESENTING_COMPLAINTS],t=await Promise.all(s.map(J=>se(J))),r=new Map(s.map((J,Q)=>[J,t[Q]||[]])),u=t.flat(),g=ne(u);if(!g)return;const m=H.toStandardHisFormat(g?.encounter_datetime)||"",f=(J,Q)=>{if(!Q.length)return J;const we=Q.map(L=>L.toLowerCase());return J.filter(L=>{const $=(L.title||"").toLowerCase();return we.some(Te=>$.includes(Te))})},N=async(J,Q)=>{const we=m?J.filter(Me=>H.toStandardHisFormat(Me?.encounter_datetime)===m):J,L=ne(we),$=we.flatMap(Me=>Me?.obs||[]);let Te=de($,{flattenChildren:Q?.flattenChildren});Q?.filterTitleIncludes?.length&&(Te=f(Te,Q.filterTitleIncludes));const be=await Ae(L?.provider_id),ot=Ie(L?.encounter_datetime),Je=ot?`${be} ${ot}`:be;return{items:Te,createdByLine:Je?` ${Je}`:""}},A=await N([...r.get(k.PRESENTING_COMPLAINTS)||[],...r.get(k.TRIAGE_PRESENTING_COMPLAINTS)||[]],{flattenChildren:!0}),h=await N(r.get(k.ALLERGIES)||[]),_=await N(r.get(k.PRESCRIPTION)||[],{filterTitleIncludes:["medication history"]}),y=r.get(k.MEDICAL_HISTORY)||[],S=r.get(k.OBSTETRIC_HISTORY)||[],T=[...y,...S],c=await N(T),E=await N(r.get(k.REVIEW_OF_SYSTEMS)||[]),K=r.get(k.SUMMARY_ASSESSMENT)||[],ue=await N(K,{filterTitleIncludes:["last meal","meal"]});Oe.value={cards:{symptoms:A,events:E,allergies:h,medications:_,priorConditions:c,lastMeal:ue}}}catch(s){console.error("Failed to load SAMPLE history:",s),Oe.value=null}finally{Ve.value=!1}},ai=async()=>{We.value=!0,$e.value=null;try{const s=[k.GENERAL_INFORMATION,k.HEAD_AND_NECK_ASSESSMENT,k.CHEST_ASSESSMENT,k.ABDOMEN_AND_PELVIS_ASSESSMENT,k.EXTREMITIES_ASSESSMENT,k.NEUROLOGICAL_EXAMINATION],t=await Promise.all(s.map(y=>se(y))),r=new Map(s.map((y,S)=>[y,t[S]||[]])),u=t.flat(),g=ne(u);if(!g)return;const m=H.toStandardHisFormat(g?.encounter_datetime)||"",f=[{id:k.GENERAL_INFORMATION,title:"General Information"},{id:k.HEAD_AND_NECK_ASSESSMENT,title:"Head and Neck"},{id:k.CHEST_ASSESSMENT,title:"Chest"},{id:k.ABDOMEN_AND_PELVIS_ASSESSMENT,title:"Abdomen and Pelvis"},{id:k.EXTREMITIES_ASSESSMENT,title:"Extremities"},{id:k.NEUROLOGICAL_EXAMINATION,title:"Neurological"}],N={};for(const y of f){const S=r.get(y.id)||[],c=(m?S.filter(K=>H.toStandardHisFormat(K?.encounter_datetime)===m):S).flatMap(K=>K?.obs||[]),E=de(c);E.length&&(N[y.title]=E)}const A=await Ae(g?.provider_id),h=Ie(g?.encounter_datetime),_=h?`created by ${A} on ${h}.`:`created by ${A}.`;$e.value={sections:N,createdByLine:_}}catch(s){console.error("Failed to load secondary survey:",s),$e.value=null}finally{We.value=!1}},oi=async()=>{ut.value=!0,Ye.value=null;try{const s=await se(k.OUTPATIENT_DIAGNOSIS),t=ne(s);if(!t)return;const r=H.toStandardHisFormat(t?.encounter_datetime)||"",g=(r?s.filter(y=>H.toStandardHisFormat(y?.encounter_datetime)===r):s).flatMap(y=>y?.obs||[]),m=await je(g),f={},N=de(m);N.length&&(f["Outpatient Diagnosis"]=N);const A=await Ae(t?.provider_id),h=Ie(t?.encounter_datetime),_=h?`created by ${A} on ${h}.`:`created by ${A}.`;Ye.value={sections:f,createdByLine:_}}catch(s){console.error("Failed to load diagnosis:",s),Ye.value=null}finally{ut.value=!1}},li=async()=>{tt.value=!0,ze.value=null;try{const s=[k.BEDSIDE_INVESTIGATION_PLAN,k.LAB_ORDERS_PLAN],t=await Promise.all(s.map(h=>se(h))),r=new Map(s.map((h,_)=>[h,t[_]||[]])),u=t.flat(),g=ne(u);if(!g)return;const m=H.toStandardHisFormat(g?.encounter_datetime)||"",f=async h=>{const _=m?h.filter(ue=>H.toStandardHisFormat(ue?.encounter_datetime)===m):h,y=ne(_),S=_.flatMap(ue=>ue?.obs||[]),T=de(S),c=await Ae(y?.provider_id),E=Ie(y?.encounter_datetime),K=E?`${c} ${E}`:c;return{items:T,createdByLine:K?` ${K}`:""}},N=await f(r.get(k.LAB_ORDERS_PLAN)||[]),A=await f(r.get(k.BEDSIDE_INVESTIGATION_PLAN)||[]);ze.value={cards:{labOrdersPlan:N,bedsidePlan:A}}}catch(s){console.error("Failed to load laboratory / radiology findings:",s),ze.value=null}finally{tt.value=!1}},ri=async()=>{te.value=!0,Ge.value=null;try{const s=[k.NON_PHARMACOLOGICAL,k.PATIENT_CARE_AREA,k.PRESCRIPTION],t=await Promise.all(s.map(_=>se(_))),r=new Map(s.map((_,y)=>[_,t[y]||[]])),u=t.flat(),g=ne(u);if(!g)return;const m=H.toStandardHisFormat(g?.encounter_datetime)||"",f=async(_,y)=>{const S=m?_.filter(Q=>H.toStandardHisFormat(Q?.encounter_datetime)===m):_,T=ne(S),c=S.flatMap(Q=>Q?.obs||[]);let E=de(c);if(y?.excludeTitleIncludes?.length){const Q=y.excludeTitleIncludes.map(we=>we.toLowerCase());E=E.filter(we=>{const L=(we.title||"").toLowerCase();return!Q.some($=>L.includes($))})}const K=await Ae(T?.provider_id),ue=Ie(T?.encounter_datetime),J=ue?`${K} ${ue}`:K;return{items:E,createdByLine:J?` ${J}`:""}},N=await f(r.get(k.NON_PHARMACOLOGICAL)||[]),A=await f(r.get(k.PATIENT_CARE_AREA)||[]),h=await f(r.get(k.PRESCRIPTION)||[],{excludeTitleIncludes:["medication history"]});Ge.value={cards:{nonPharmacological:N,patientCareArea:A,medications:h}}}catch(s){console.error("Failed to load patient management plan:",s),Ge.value=null}finally{te.value=!1}},ci=async s=>{const t=_=>_.flatMap(y=>y?.obs||[]).filter(y=>!y?.voided&&H.toStandardHisFormat(y?.obs_datetime)===s),[r,u]=(await Promise.all([se(k.PRESENTING_COMPLAINTS),se(k.ASSESSMENT)])).map(t),g=[],m=[];for(const _ of r.filter(y=>j(F(y))==="presenting complaint")){const y=(_?.children||_?.child||[])[0],S=y?F(y):await ft.getConceptName(Number(_?.value_coded))||String(_?.value_text||""),T=String(y?.value_text??"").trim();S&&m.push(T?`${S} (${T})`:S)}m.length&&g.push({title:"Presenting complaints",value:m.join(", ")});const f=Y(r,_=>_==="history of presenting complaints");f&&g.push({title:"History of presenting complaints",value:f});const N=[{label:"Eye",concept:"eye opening response",weights:Xi,letter:"E"},{label:"Verbal",concept:"best verbal response",weights:Ji,letter:"V"},{label:"Motor",concept:"best motor response",weights:Qi,letter:"M"}],h=(await Promise.all(N.map(async _=>{const y=u.find(c=>j(F(c))===_.concept);if(!y)return null;const S=String(y?.value_text||await ft.getConceptName(Number(y?.value_coded))||"").trim(),T=Object.keys(_.weights).find(c=>j(c)===j(S));return{..._,answer:S,score:T?_.weights[T]:null}}))).filter(Boolean);if(h.length){const _=h.map(c=>`${c.label}: ${c.answer}`).join(", "),y=h.length===3&&h.every(c=>c.score!=null),S=y?h.reduce((c,E)=>c+E.score,0):null,T=y?` (${h.map(c=>`${c.letter}${c.score}`).join(" ")})`:"";g.push({title:"Glasgow Coma Scale",value:S!=null?`${S}/15${T} - ${_}`:_})}return g},di=async s=>{const t=h=>j(F(h))==="notes",r=s.flatMap(h=>h?.obs||[]).filter(h=>!h?.voided),u=h=>new Date(h?.obs_datetime||0).getTime()||0,g=r.filter(h=>t(h)&&String(h?.value_text??"").trim()).sort((h,_)=>u(_)-u(h)).map(h=>({text:String(h.value_text).trim(),dateTime:Ie(h.obs_datetime),author:String(h?.provider_name??"").trim()})),m=r.filter(h=>!t(h));if(!m.length)return{sections:{},createdByLine:"",notes:g,rounds:[]};const f=async h=>{const _=m.filter(J=>H.toStandardHisFormat(J.obs_datetime)===h),y=_.reduce((J,Q)=>u(Q)>u(J)?Q:J),S={},T=h?await ci(h):[];T.length&&(S["Ward Round"]=T);const c=de(await je(_));c.length&&(S["Continuation Sheet"]=c);const E=y.provider_name||await Ae(y.provider_id),K=Ie(y.obs_datetime),ue=K?`created by ${E} on ${K}.`:`created by ${E}.`;return{dateTime:K,sections:S,createdByLine:ue,time:u(y)}},N=[...new Set(m.map(h=>H.toStandardHisFormat(h.obs_datetime)||""))],A=(await Promise.all(N.map(f))).sort((h,_)=>_.time-h.time);return{sections:A[0].sections,createdByLine:A[0].createdByLine,notes:g,rounds:A}},gs=async(s={})=>{Ze.value=!0,ge.value=null;try{const t=await se(k.CONTINUATION_SHEET);if(s.withWardRoundEntries){ge.value=await di(t);return}const r=ne(t);if(!r)return;const u=H.toStandardHisFormat(r?.encounter_datetime)||"",g=u?t.filter(S=>H.toStandardHisFormat(S?.encounter_datetime)===u):t,m=await je(g.flatMap(S=>S?.obs||[])),f={},N=de(m);N.length&&(f["Continuation Sheet"]=N);const A=r?.obs?.[0],h=A?.provider_name||await Ae(r?.provider_id??A?.provider_id),_=Ie(r?.encounter_datetime||A?.encounter_datetime||A?.obs_datetime),y=_?`created by ${h} on ${_}.`:`created by ${h}.`;ge.value={sections:f,createdByLine:y}}catch(t){console.error("Failed to load continuation notes:",t),ge.value=null}finally{Ze.value=!1}},ui=async()=>{xe.value=!0,De.value=null;try{const s=[k.DISPOSITION,k.AWAITING_SPECIALTY],t=await Promise.all(s.map(L=>se(L))),r=new Map(s.map((L,$)=>[L,t[$]||[]])),u=t.flat(),g=ne(u);if(!g)return;const m=H.toStandardHisFormat(g?.encounter_datetime)||"",f=async L=>{const $=m?L.filter(rt=>H.toStandardHisFormat(rt?.encounter_datetime)===m):L,Te=ne($),be=$.flatMap(rt=>rt?.obs||[]),ot=de(be),Je=await Ae(Te?.provider_id),Me=Ie(Te?.encounter_datetime),lt=Me?`${Je} ${Me}`:Je;return{items:ot,createdByLine:lt?` ${lt}`:""}},N=L=>{const $=(L||"").toLowerCase().trim();return $?$.includes("admission")||$.includes("ward")||$.includes("bed number")||$.includes("reason for admission")||$.includes("speciality department")?"admission":$.includes("death")||$.includes("cause of death")||$.includes("mortuary")||$.includes("family informed")||$.includes("relationship to deceased")||$.includes("last office")||$.includes("nr10")?"death":$.includes("transfer out")||$.includes("referred out")||$.includes("referral type")||$.includes("facility name")||$.includes("reason for transfer")?"transfer_out":$.includes("discharge home")||$.includes("discharge plan")||$.includes("followup plan")||$.includes("home care")||$.includes("followup details")||$.includes("discharge notes")||$.includes("specialist clinic")?"discharge_home":$.includes("absconded")||$.includes("last seen location")||$.includes("time of absconding")||$.includes("date of absconding")?"absconded":$.includes("refused hospital treatment")||$.includes("reason for refusal")||$.includes("plans to return")||$.includes("date of refusal")||$.includes("witness name")?"refused_treatment":"other":"other"},A=[{key:"admission",title:"Admission"},{key:"death",title:"Death"},{key:"transfer_out",title:"Transfer Out"},{key:"discharge_home",title:"Discharge Home"},{key:"absconded",title:"Absconded"},{key:"refused_treatment",title:"Refused Treatment"},{key:"other",title:"Other Disposition"}],h=await f(r.get(k.AWAITING_SPECIALTY)||[]),_=r.get(k.DISPOSITION)||[],y=m?_.filter(L=>H.toStandardHisFormat(L?.encounter_datetime)===m):_,S=ne(y),T=y.flatMap(L=>L?.obs||[]),c=de(T),E={};for(const L of c){const $=N(L.title);E[$]||(E[$]=[]),E[$].push(L)}const K=await Ae(S?.provider_id),ue=Ie(S?.encounter_datetime),J=ue?`${K} ${ue}`:K,Q=J?` ${J}`:"",we=A.map(L=>({key:L.key,title:L.title,items:E[L.key]||[],createdByLine:(E[L.key]||[]).length?Q:""})).filter(L=>L.items.length>0);De.value={cards:{awaitingSpecialty:h},otherCards:we}}catch(s){console.error("Failed to load disposition notes:",s),De.value=null}finally{xe.value=!1}},ys=async()=>{Le.value=!0,q.value=null,ke.value=[];try{const[s,t,r]=await Promise.all([se(k.NURSING_CARE_NOTES),se(k.SOAPIER_PRESCRIPTION),se(k.SOAPIER_DISPENSING)]),u=ne(s);if(!u)return;const g=s.flatMap(y=>y?.obs||[]).filter(y=>j(F(y))===j(Yi)&&!y?.voided),m=g.filter(y=>!(Number(y?.obs_id)>0)).reverse(),f=g.filter(y=>Number(y?.obs_id)>0).sort((y,S)=>Number(S.obs_id)-Number(y.obs_id)),N=async y=>{const S=y?qi(y):u?.obs||[],T=y?.obs_datetime||u?.encounter_datetime,c=H.toStandardHisFormat(T)||"",E=I=>{if(!Array.isArray(I)||I.length===0)return null;if(c){const ct=I.filter(hi=>H.toStandardHisFormat(hi?.encounter_datetime)===c);if(ct.length>0)return ne(ct)}return ne(I)},K=E(t),ue=E(r),J=K?.obs||[],Q=ue?.obs||[],we=Y(S,I=>I==="subjective"||I.includes("subjective"))||"",L=Y(S,I=>I==="objective"||I.includes("objective"))||"",$=Y(S,I=>I==="assessment"||I.includes("assessment"))||"",Te=ht(await Promise.all(S.filter(I=>j(F(I))==="nursing diagnosis").map(async I=>{const ct=le(I);return I?.value_coded==null||ct!==I.value_coded?ct:await ft.getConceptName(Number(I.value_coded))||ct}))).join(", "),be=Y(S,I=>I==="plan"||I.includes("plan"))||"",ot=Y(S,I=>I==="evaluation"||I.includes("evaluation"))||"",Je=Y(S,I=>I==="replan"||I.includes("replan"))||"",Me=(S||[]).find(I=>/(?:oxygen saturation|spo2|sao2)/.test(j(F(I)))),lt=Me?String(le(Me)??"").trim():"",rt=Lt(Me),fs=Y(S,I=>I.includes("systolic")),Zt=Y(S,I=>I.includes("diastolic")),bs=Y(S,I=>I.includes("respiratory rate")||I==="respiratory rate"||I.includes("respiratory")),_s=Y(S,I=>I==="pulse"||I.includes("pulse rate")),ks=Y(S,I=>I.includes("temperature")),Qe=[];if(lt&&Qe.push(`SPO2: ${lt}${/%\s*$/.test(lt)?"":"%"}${rt?` (${rt==="Yes"?"on oxygen":"room air"})`:""}`),fs||Zt){const I=`${fs||"-"}${Zt?`/${Zt}`:""}`;Qe.push(`BP: ${I} mmHg`)}bs&&Qe.push(`Respiratory: ${bs} breaths/min`),_s&&Qe.push(`Pulse: ${_s} bpm`),ks&&Qe.push(`Temperature: ${ks} °C`);const mi=Qe.length?Qe.join(" "):"N/A",Ss=ht(Q.filter(I=>j(F(I))==="procedures").map(I=>le(I))),xs=ht(Q.filter(I=>j(F(I))==="supportive care").map(I=>le(I))),Tt=[];Ss.length&&Tt.push(`Procedures: ${Ss.join(", ")}`),xs.length&&Tt.push(`Supportive care: ${xs.join(", ")}`);const pi=Tt.length?Tt.join(`
`):"N/A",ws=ht(J.filter(I=>j(F(I))==="drug given").map(I=>le(I))),vi=ws.length?ws.join(", "):"N/A",Ns=y?Ki(y):"",Es=y?Ns===String(bt.getUserID()??"")&&bt.getUserFullName()?bt.getUserFullName():await Ae(Ns):await Ae(u?.provider_id),Xt=Ie(T),gi=Xt?`created by ${Es} on ${Xt}.`:`created by ${Es}.`,yi=y&&Zi(y,bt.getUserID(),bt.getSessionDate())?Number(y.obs_id):null;return{subjective:we,objective:L,vitalSigns:mi,nursingDiagnoses:Te,assessment:$,plan:be,evaluation:ot,replan:Je,nonPharmacological:pi,medications:vi,createdAt:Xt,createdByLine:gi,editableNoteId:yi}},A=[...m,...f],h=["subjective","objective","assessment","plan","evaluation","replan"];if(!A.length&&!(u?.obs||[]).some(y=>h.includes(j(F(y)))))return;const _=A.length?await Promise.all(A.map(N)):[await N(null)];ke.value=_,q.value=_[0]}catch(s){console.error("Failed to load SOAPIER notes:",s),q.value=null,ke.value=[]}finally{Le.value=!1}},hs=async s=>{a.value=s,s==="surgical"&&await b(),s==="medical"&&await oe(),s==="gyneacology"&&await Re(),s==="all"&&(await si(),await ys(),await Zs(),await ti(),await ii(),await ni(),await ai(),await oi(),await li(),await ri(),await gs(),await ui())};return{clinicalNotesView:a,loadSoapierNotes:ys,loadContinuationNotes:gs,surgicalNotesRecords:O,gyneacologyRecords:D,medicalInpatientRecords:M,clinicalNotesLoading:ee,gyneacologyLoading:ce,medicalInpatientLoading:_e,expandedClinicalTiles:Ee,toggleClinicalTile:Mt,clinicalNotesAllLoading:Ht,refreshAllClinicalNotes:Ft,aetcClinicalTiles:X,triageSummary:re,soapierSummary:q,soapierSummaries:ke,monitoringChartSummary:Se,fluidBalanceSummary:Pe,primarySurveySummary:fe,sampleHistorySummary:Oe,secondarySurveySummary:$e,diagnosisSummary:Ye,investigationPlanSummary:ze,patientManagementSummary:Ge,continuationSummary:ge,dispositionSummary:De,surgicalNotesBySection:w,gyneacologyBySection:v,medicalInpatientBySection:G,surgicalPhysicalExam:Bt,surgicalInitialManagement:Vt,surgicalPresenting:zt,surgicalPastMedicalHistoryItems:Gt,surgicalReviewOfSystemsItems:st,surgicalReviewOfSystemsCols:jt,surgicalPastSurgicalHistoryItems:Xe,surgicalFamilyHistoryItems:ae,surgicalSocialHistoryItems:vt,surgicalGynecologicalHistoryItems:it,medicalInpatientPresenting:Et,medicalInpatientPhysicalExam:It,medicalInpatientExamZones:gt,medicalReviewOfSystemsItems:At,medicalReviewOfSystemsCols:Pt,getObsDisplayValue:le,downloadClinicalNotesPdf:Vs,setClinicalNotesView:hs,loadMedicalInpatient:oe}},sl={class:"clinical-notes-section print-area"},il={class:"clinical-notes-actions"},nl={key:1,class:"clinical-notes-list"},al={key:0,class:"clinical-notes-placeholder"},ol={key:1,class:"clinical-notes-placeholder"},ll={key:2,class:"clinical-notes-records surgical-notes-records"},rl={class:"clinical-notes-section-title"},cl={key:0,class:"clinical-notes-section-items"},dl={class:"pe-card"},ul={class:"pe-line"},ml={class:"pe-value"},pl={class:"pe-row4"},vl={class:"pe-line"},gl={class:"pe-value"},yl={class:"pe-line"},hl={class:"pe-value"},fl={class:"pe-line"},bl={class:"pe-value"},_l={class:"pe-line"},kl={class:"pe-value"},Sl={class:"pe-row3",style:{"margin-top":"10px"}},xl={class:"pe-line"},wl={class:"pe-value"},Nl={class:"pe-line"},El={class:"pe-value"},Il={class:"pe-line"},Al={class:"pe-value"},Pl={class:"pe-line",style:{"margin-top":"10px"}},$l={class:"pe-value"},Cl={class:"pe-line"},Tl={class:"pe-value"},Rl={class:"pe-line"},Ll={class:"pe-value"},Ol={class:"pe-line"},Dl={class:"pe-value"},Ml={class:"pe-line"},Hl={class:"pe-value"},Fl={class:"pe-line"},Bl={class:"pe-value"},Vl={class:"pe-table"},zl={class:"pe-value"},Gl={class:"pe-value"},jl={class:"pe-value"},Ul={class:"pe-value"},Wl={class:"pe-value"},Yl={class:"pe-value"},ql={key:1,class:"clinical-notes-section-items"},Kl={class:"im-card"},Zl={class:"im-row3"},Xl={class:"im-line"},Jl={class:"im-value"},Ql={class:"im-line"},er={class:"im-value"},tr={class:"im-line"},sr={class:"im-value"},ir={key:2,class:"clinical-notes-section-items"},nr={class:"pm-card"},ar={class:"pc-block"},or={class:"pc-line"},lr={class:"pc-value"},rr={class:"pc-line",style:{"margin-top":"10px"}},cr={class:"pc-value"},dr={key:3,class:"clinical-notes-section-items"},ur={class:"pm-card"},mr={class:"pm-list"},pr={class:"pm-label"},vr={class:"pm-value"},gr={key:0,class:"pm-empty"},yr={key:4,class:"clinical-notes-section-items"},hr={class:"pm-card"},fr={class:"ros-grid"},br={class:"ros-col"},_r={class:"ros-label"},kr={class:"ros-value"},Sr={class:"ros-col"},xr={class:"ros-label"},wr={class:"ros-value"},Nr={key:0,class:"pm-empty"},Er={key:5,class:"clinical-notes-section-items"},Ir={class:"pm-card"},Ar={class:"pm-list"},Pr={class:"pm-label"},$r={class:"pm-value"},Cr={key:0,class:"pm-empty"},Tr={key:6,class:"clinical-notes-section-items"},Rr={class:"pm-card"},Lr={class:"pm-list"},Or={class:"pm-label"},Dr={class:"pm-value"},Mr={key:0,class:"pm-empty"},Hr={key:7,class:"clinical-notes-section-items"},Fr={class:"pm-card"},Br={class:"pm-list"},Vr={class:"pm-label"},zr={class:"pm-value"},Gr={key:0,class:"pm-empty"},jr={key:8,class:"clinical-notes-section-items"},Ur={class:"pm-card"},Wr={class:"pm-list"},Yr={class:"pm-label"},qr={class:"pm-value"},Kr={key:0,class:"pm-empty"},Zr={class:"surgical-record-label"},Xr={class:"surgical-record-value"},Jr={key:2,class:"clinical-notes-list"},Qr={key:0,class:"clinical-notes-placeholder"},ec={key:1,class:"clinical-notes-placeholder"},tc={key:2,class:"clinical-notes-records gyne-notes-records"},sc={class:"clinical-notes-section-title"},ic={class:"gyne-record-label"},nc={class:"gyne-record-value"},ac={key:0,class:"clinical-notes-list"},oc={class:"clinical-notes-tab"},lc={class:"notes-header"},rc={key:0,class:"title"},cc={class:"subtitle"},dc={class:"actions"},uc={key:0,class:"skeleton-wrapper"},mc={key:1,class:"empty-state"},pc={class:"empty-icon-wrapper"},vc={key:2,class:"tiles-grid"},gc=["onClick"],yc={class:"tile-title-wrapper"},hc={class:"tile-title"},fc={key:0,class:"observation-list"},bc={class:"obs-concept"},_c={key:0,class:"obs-value"},kc={key:1},Sc={key:0,class:"no-observations"},xc={key:1,class:"triage-summary-list"},wc={class:"triage-summary-row"},Nc={class:"triage-summary-content"},Ec={class:"triage-summary-row"},Ic={class:"triage-summary-content"},Ac={class:"triage-summary-row"},Pc={class:"triage-summary-content"},$c={class:"triage-summary-row"},Cc={class:"triage-summary-content"},Tc={class:"triage-summary-created"},Rc={key:2},Lc={key:3},Oc={key:0,class:"no-observations"},Dc={key:1,class:"monitoring-chart-grid"},Mc={class:"monitoring-chart-title"},Hc={key:0,class:"monitoring-chart-body"},Fc={key:1,class:"monitoring-chart-legend"},Bc={key:2,class:"monitoring-chart-empty"},Vc={key:4},zc={key:0,class:"no-observations"},Gc={key:1,class:"fluid-balance-entry-grid"},jc={class:"fluid-balance-card-header"},Uc={class:"fluid-balance-card-title"},Wc={class:"fluid-balance-card-subtitle"},Yc={class:"fluid-balance-sections"},qc={class:"fluid-balance-section"},Kc={class:"fluid-balance-list"},Zc={key:0,class:"fluid-balance-empty"},Xc={class:"fluid-balance-section"},Jc={class:"fluid-balance-list"},Qc={key:0,class:"fluid-balance-empty"},ed={class:"fluid-balance-section"},td={class:"fluid-balance-list"},sd={key:0,class:"fluid-balance-empty"},id={class:"fluid-balance-section"},nd={class:"fluid-balance-list"},ad={key:0},od={key:5},ld={key:0,class:"no-observations"},rd={key:1},cd={class:"survey-print-grid survey-print-grid--primary"},dd={class:"clinical-notes-section-title",style:{"font-size":"var(--mahis-text-md)"}},ud={class:"observation-list"},md={class:"obs-concept"},pd={class:"obs-value"},vd={class:"tile-footer"},gd={key:6},yd={key:0,class:"no-observations"},hd={key:1,class:"sample-grid"},fd={class:"sample-card"},bd={class:"sample-list"},_d={class:"sample-label"},kd={class:"sample-value"},Sd={key:0,class:"sample-empty"},xd={class:"sample-footer"},wd={class:"sample-card"},Nd={class:"sample-list"},Ed={class:"sample-label"},Id={class:"sample-value"},Ad={key:0,class:"sample-empty"},Pd={class:"sample-footer"},$d={class:"sample-card"},Cd={class:"sample-list"},Td={class:"sample-label"},Rd={class:"sample-value"},Ld={key:0,class:"sample-empty"},Od={class:"sample-footer"},Dd={class:"sample-card"},Md={class:"sample-list"},Hd={class:"sample-label"},Fd={class:"sample-value"},Bd={key:0,class:"sample-empty"},Vd={class:"sample-footer"},zd={class:"sample-card"},Gd={class:"sample-list"},jd={class:"sample-label"},Ud={class:"sample-value"},Wd={key:0,class:"sample-empty"},Yd={class:"sample-footer"},qd={class:"sample-card"},Kd={class:"sample-list"},Zd={class:"sample-label"},Xd={class:"sample-value"},Jd={key:0,class:"sample-empty"},Qd={class:"sample-footer"},eu={key:7},tu={key:0,class:"no-observations"},su={key:1},iu={class:"survey-print-grid survey-print-grid--secondary"},nu={class:"clinical-notes-section-title",style:{"font-size":"var(--mahis-text-md)"}},au={class:"observation-list"},ou={class:"obs-concept"},lu={class:"obs-value"},ru={class:"tile-footer"},cu={key:8},du={key:0,class:"no-observations"},uu={key:1},mu={class:"clinical-notes-section-title",style:{"font-size":"var(--mahis-text-md)"}},pu={class:"observation-list"},vu={class:"obs-concept"},gu={class:"obs-value"},yu={class:"tile-footer"},hu={key:9},fu={key:0,class:"no-observations"},bu={key:1,class:"pm-grid"},_u={key:0,class:"pm-card"},ku={class:"pm-list"},Su={class:"pm-label"},xu={class:"pm-value"},wu={class:"pm-footer"},Nu={key:1,class:"pm-card"},Eu={class:"pm-list"},Iu={class:"pm-label"},Au={class:"pm-value"},Pu={class:"pm-footer"},$u={key:2,class:"no-observations"},Cu={key:10},Tu={key:0,class:"no-observations"},Ru={key:1,class:"pm-grid"},Lu={class:"pm-card"},Ou={class:"pm-list"},Du={class:"pm-label"},Mu={class:"pm-value"},Hu={key:0,class:"pm-empty"},Fu={class:"pm-footer"},Bu={class:"pm-card"},Vu={class:"pm-list"},zu={class:"pm-label"},Gu={class:"pm-value"},ju={key:0,class:"pm-empty"},Uu={class:"pm-footer"},Wu={class:"pm-card"},Yu={class:"pm-list"},qu={class:"pm-label"},Ku={class:"pm-value"},Zu={key:0,class:"pm-empty"},Xu={class:"pm-footer"},Ju={key:11,class:"clinical-notes-list stacked-tile-section"},Qu={key:12},em={key:0,class:"no-observations"},tm={key:1},sm={class:"clinical-notes-section-title",style:{"font-size":"var(--mahis-text-md)"}},im={class:"observation-list"},nm={class:"obs-concept"},am={class:"obs-value"},om={class:"tile-footer"},lm={key:13},rm={key:0,class:"no-observations"},cm={key:1,class:"pm-grid"},dm={class:"pm-card"},um={class:"pm-list"},mm={class:"pm-label"},pm={class:"pm-value"},vm={key:0,class:"pm-empty"},gm={class:"pm-footer"},ym={class:"pm-card-title"},hm={class:"pm-list"},fm={class:"pm-label"},bm={class:"pm-value"},_m={key:0,class:"pm-empty"},km={class:"pm-footer"},Sm={key:1,class:"clinical-notes-list"},xm={key:0,class:"clinical-notes-tab stacked-card"},wm={class:"clinical-notes-list"},Nm={key:1,class:"clinical-notes-tab stacked-card"},Em={class:"notes-accordion",open:""},Im={class:"notes-accordion-header"},Am={class:"notes-accordion-count"},Pm={class:"notes-accordion-body"},$m={key:0,class:"clinical-notes-placeholder"},Cm={class:"note-card-title"},Tm={class:"note-card-grid"},Rm={class:"note-card-title"},Lm={class:"note-card-body"},Om={class:"tile-footer"},Dm={class:"notes-accordion",open:""},Mm={class:"notes-accordion-header"},Hm={class:"notes-accordion-count"},Fm={class:"notes-accordion-body"},Bm={key:0,class:"clinical-notes-placeholder"},Vm={key:1,class:"note-card-grid"},zm={class:"note-card-title"},Gm={class:"note-card-body"},jm={key:0,class:"note-card-author"},Um={key:2,class:"clinical-notes-tab stacked-card"},Wm={class:"notes-accordion",open:""},Ym={class:"notes-accordion-header"},qm={class:"notes-accordion-count"},Km={class:"notes-accordion-body"},Zm={class:"notes-accordion",open:""},Xm={class:"notes-accordion-body"},Jm={key:4,class:"clinical-notes-placeholder"},wp=Dt({__name:"PatientClinicalNotes",props:{soapierEditRoute:{},stacked:{type:Boolean},extraTiles:{},ownProgramId:{},healthCardTitle:{},healthCardSubtitle:{}},setup(p){const V=p,ie=z=>H.toStandardHisDisplayFormat(z)||z,Z=R("health"),a=fi(),{patient:O}=bi(Ds()),D=z=>z?.concept_name||z?.concept_id||"Observation",M=z=>["Complaints","Impression","Plan","Other"].includes(z),ee=z=>["Investigations","Working Differential Diagnosis","Other"].includes(z),ce=z=>(z?.series||[]).some(o=>Array.isArray(o?.data)&&o.data.length>0),_e=z=>(z?.series||[]).filter(o=>Array.isArray(o?.data)&&o.data.length>0).length>1,Ne=z=>({chart:{toolbar:{show:!0},zoom:{enabled:!0},animations:{enabled:!1},parentHeightOffset:0},colors:z?.colors||["#0ea5e9"],dataLabels:{enabled:!0},stroke:{curve:"smooth",width:3},markers:{size:4},grid:{borderColor:"#e5e7eb",strokeDashArray:0,padding:{left:8,right:12,top:0,bottom:0}},xaxis:{type:"category",labels:{show:!1,style:{fontSize:"10px",colors:"#64748b"}},tooltip:{enabled:!0}},yaxis:{labels:{style:{fontSize:"10px",colors:"#64748b"}}},legend:{show:!1},tooltip:{x:{show:!0}}}),{clinicalNotesView:re,loadSoapierNotes:Ue,loadContinuationNotes:Fe,loadMedicalInpatient:Le,surgicalNotesRecords:q,gyneacologyRecords:ke,medicalInpatientRecords:ve,clinicalNotesLoading:Se,gyneacologyLoading:Be,medicalInpatientLoading:Pe,expandedClinicalTiles:he,toggleClinicalTile:fe,clinicalNotesAllLoading:Ve,refreshAllClinicalNotes:Oe,aetcClinicalTiles:We,triageSummary:$e,soapierSummary:ut,monitoringChartSummary:Ye,fluidBalanceSummary:tt,primarySurveySummary:ze,sampleHistorySummary:te,secondarySurveySummary:Ge,diagnosisSummary:Ze,investigationPlanSummary:ge,patientManagementSummary:xe,continuationSummary:De,dispositionSummary:Ee,surgicalNotesBySection:Mt,gyneacologyBySection:Ht,medicalInpatientBySection:Ft,surgicalPhysicalExam:X,surgicalInitialManagement:mt,surgicalPresenting:xt,surgicalPastMedicalHistoryItems:wt,surgicalReviewOfSystemsItems:F,surgicalReviewOfSystemsCols:Ce,surgicalPastSurgicalHistoryItems:le,surgicalFamilyHistoryItems:je,surgicalSocialHistoryItems:pt,surgicalGynecologicalHistoryItems:B,medicalInpatientPresenting:Bt,medicalInpatientPhysicalExam:Vt,medicalInpatientExamZones:zt,medicalReviewOfSystemsItems:Gt,medicalReviewOfSystemsCols:Nt,getObsDisplayValue:st,downloadClinicalNotesPdf:jt,setClinicalNotesView:Xe}=Cs({programFilter:V.ownProgramId?z=>z!==V.ownProgramId:void 0}),ae=V.ownProgramId?Cs({programFilter:z=>z===V.ownProgramId}):null,vt=W(()=>ae?.soapierSummaries.value??[]),it=W(()=>ae?ae.continuationSummary.value:De.value),Et=W(()=>Object.keys(it.value?.sections||{}).length>0),It=W(()=>it.value?.rounds??(Et.value?[it.value]:[])),qe=W(()=>it.value?.notes||[]),nt=()=>{ae&&(ae.loadSoapierNotes(),ae.loadContinuationNotes({withWardRoundEntries:!0}),ae.loadMedicalInpatient())},gt=W(()=>({medicalInpatientLoading:Pe.value,medicalInpatientRecords:ve.value,medicalInpatientBySection:Ft.value,medicalInpatientPresenting:Bt.value,medicalInpatientPhysicalExam:Vt.value,medicalInpatientExamZones:zt.value,medicalReviewOfSystemsItems:Gt.value,medicalReviewOfSystemsCols:Nt.value,getObsDisplayValue:st})),At=W(()=>ae?{medicalInpatientLoading:ae.medicalInpatientLoading.value,medicalInpatientRecords:ae.medicalInpatientRecords.value,medicalInpatientBySection:ae.medicalInpatientBySection.value,medicalInpatientPresenting:ae.medicalInpatientPresenting.value,medicalInpatientPhysicalExam:ae.medicalInpatientPhysicalExam.value,medicalInpatientExamZones:ae.medicalInpatientExamZones.value,medicalReviewOfSystemsItems:ae.medicalReviewOfSystemsItems.value,medicalReviewOfSystemsCols:ae.medicalReviewOfSystemsCols.value,getObsDisplayValue:ae.getObsDisplayValue}:gt.value),Pt=W(()=>[...V.extraTiles||[],...V.stacked&&!ae?We.value.filter(z=>z.id!=="continuation"):We.value,...ae&&ve.value.length?[{id:"medical_inpatient",title:"Medical Inpatient",icon:Os,color:"#006401"}]:[]]);Ls(()=>{Xe(re.value),V.stacked&&Le(),nt()});const at=z=>{a.push({path:V.soapierEditRoute,query:{editNote:String(z)}})};Is(()=>O.value?.observations,()=>{re.value==="all"&&Ue(),V.stacked&&(Fe(),Le()),nt()});const $t=ss();return Is(()=>[$t.visitId,$t.startDate],()=>{re.value==="all"&&Oe(),V.stacked&&(Fe(),Le()),nt()}),(z,o)=>(i(),n("div",sl,[U(d(Ni),{class:"clinical-notes-card"},{default:ye(()=>[U(d(_i),null,{default:ye(()=>[e("div",il,[U(dt,{name:"Download PDF",fill:"solid",class:"clinical-notes-btn",onClick:d(jt)},null,8,["onClick"]),p.stacked?C("",!0):(i(),n(x,{key:0},[U(dt,{name:"Surgical Notes",fill:"clear",class:"clinical-notes-btn",onClick:o[0]||(o[0]=w=>d(Xe)("surgical"))}),U(dt,{name:"Gyneacology",fill:"clear",class:"clinical-notes-btn",onClick:o[1]||(o[1]=w=>d(Xe)("gyneacology"))}),U(dt,{name:"Medical Inpatient",fill:"clear",class:"clinical-notes-btn",onClick:o[2]||(o[2]=w=>d(Xe)("medical"))}),U(dt,{name:"All",fill:"clear",class:"clinical-notes-btn",onClick:o[3]||(o[3]=w=>d(Xe)("all"))})],64))]),U(zi,{class:"clinical-notes-demographics"}),p.stacked?(i(),Ke(d(ki),{key:0,value:Z.value,scrollable:"",class:"stacked-tabs",onIonChange:o[4]||(o[4]=w=>Z.value=String(w.detail.value))},{default:ye(()=>[U(d(Rt),{value:"health"},{default:ye(()=>[U(d(_t),null,{default:ye(()=>[pe(l(p.healthCardTitle||"Clinical Health Card"),1)]),_:1})]),_:1}),U(d(Rt),{value:"admission"},{default:ye(()=>[U(d(_t),null,{default:ye(()=>[...o[6]||(o[6]=[pe("Medical Admission",-1)])]),_:1})]),_:1}),U(d(Rt),{value:"ward-rounds"},{default:ye(()=>[U(d(_t),null,{default:ye(()=>[...o[7]||(o[7]=[pe("Clinical Notes (IPD Ward Rounds)",-1)])]),_:1})]),_:1}),z.$slots.default?(i(),Ke(d(Rt),{key:0,value:"nursing"},{default:ye(()=>[U(d(_t),null,{default:ye(()=>[...o[8]||(o[8]=[pe("Nursing Notes",-1)])]),_:1})]),_:1})):C("",!0)]),_:1},8,["value"])):C("",!0),d(re)==="surgical"?(i(),n("div",nl,[o[56]||(o[56]=e("div",{class:"clinical-notes-list-header"},"Surgical Notes",-1)),d(Se)?(i(),n("div",al,"Loading surgical notes...")):d(q).length===0?(i(),n("div",ol," No surgical notes found. ")):(i(),n("div",ll,[(i(!0),n(x,null,P(d(Mt),(w,G)=>(i(),n("div",{key:G,class:"clinical-notes-section-block surgical-section-block"},[e("div",rl,l(G),1),G==="Physical Examination"?(i(),n("div",cl,[e("div",dl,[o[30]||(o[30]=e("div",{class:"pe-title"},"Physical Examination",-1)),e("div",ul,[o[9]||(o[9]=e("span",{class:"pe-label"},"General Condition:",-1)),e("span",ml,l(d(X).generalCondition||"N/A"),1)]),o[31]||(o[31]=e("div",{class:"pe-subtitle"},"Vitals",-1)),e("div",pl,[e("div",vl,[o[10]||(o[10]=e("span",{class:"pe-label"},"Temperature:",-1)),e("span",gl,l(d(X).temperature||"N/A"),1)]),e("div",yl,[o[11]||(o[11]=e("span",{class:"pe-label"},"Pulse Rate:",-1)),e("span",hl,l(d(X).pulseRate||"N/A"),1)]),e("div",fl,[o[12]||(o[12]=e("span",{class:"pe-label"},"Blood Pressure:",-1)),e("span",bl,l(d(X).bloodPressure||"N/A"),1)]),e("div",_l,[o[13]||(o[13]=e("span",{class:"pe-label"},"Respiratory Rate:",-1)),e("span",kl,l(d(X).respiratoryRate||"N/A"),1)])]),e("div",Sl,[e("div",xl,[o[14]||(o[14]=e("span",{class:"pe-label"},"Eyes:",-1)),e("span",wl,l(d(X).eyes||"N/A"),1)]),e("div",Nl,[o[15]||(o[15]=e("span",{class:"pe-label"},"Mouth:",-1)),e("span",El,l(d(X).mouth||"N/A"),1)]),e("div",Il,[o[16]||(o[16]=e("span",{class:"pe-label"},"Neck:",-1)),e("span",Al,l(d(X).neck||"N/A"),1)])]),e("div",Pl,[o[17]||(o[17]=e("span",{class:"pe-label"},"Chest Examination:",-1)),e("span",$l,l(d(X).chestExamination||"N/A"),1)]),e("div",Cl,[o[18]||(o[18]=e("span",{class:"pe-label"},"Endocrine Examination:",-1)),e("span",Tl,l(d(X).endocrineExamination||"N/A"),1)]),e("div",Rl,[o[19]||(o[19]=e("span",{class:"pe-label"},"Abdominal Examination:",-1)),e("span",Ll,l(d(X).abdominalExamination||"N/A"),1)]),o[32]||(o[32]=e("div",{class:"pe-divider"},null,-1)),o[33]||(o[33]=e("div",{class:"pe-subtitle"},"Glasgow Coma Scale (GCS)",-1)),e("div",Ol,[o[20]||(o[20]=e("span",{class:"pe-label"},"Motor Response:",-1)),e("span",Dl,l(d(X).motorResponse||"N/A"),1)]),e("div",Ml,[o[21]||(o[21]=e("span",{class:"pe-label"},"Verbal Response:",-1)),e("span",Hl,l(d(X).verbalResponse||"N/A"),1)]),e("div",Fl,[o[22]||(o[22]=e("span",{class:"pe-label"},"Eye Response:",-1)),e("span",Bl,l(d(X).eyeOpeningResponse||"N/A"),1)]),o[34]||(o[34]=e("div",{class:"pe-divider"},null,-1)),o[35]||(o[35]=e("div",{class:"pe-subtitle"},"Additional Examinations & Extremities",-1)),e("table",Vl,[o[29]||(o[29]=e("thead",null,[e("tr",null,[e("th",null,"Additional Examinations"),e("th",null,"Extremities")])],-1)),e("tbody",null,[e("tr",null,[e("td",null,[o[23]||(o[23]=e("span",{class:"pe-label"},"Cranial Nerves:",-1)),e("span",zl,l(d(X).cranialNerves||"N/A"),1)]),e("td",null,[o[24]||(o[24]=e("span",{class:"pe-label"},"Pulsations:",-1)),e("span",Gl,l(d(X).pulsations||"N/A"),1)])]),e("tr",null,[e("td",null,[o[25]||(o[25]=e("span",{class:"pe-label"},"Gross Motor:",-1)),e("span",jl,l(d(X).grossMotor||"N/A"),1)]),e("td",null,[o[26]||(o[26]=e("span",{class:"pe-label"},"Rectal Examination:",-1)),e("span",Ul,l(d(X).rectalExamination||"N/A"),1)])]),e("tr",null,[e("td",null,[o[27]||(o[27]=e("span",{class:"pe-label"},"Sensation:",-1)),e("span",Wl,l(d(X).sensation||"N/A"),1)]),e("td",null,[o[28]||(o[28]=e("span",{class:"pe-label"},"Extremities:",-1)),e("span",Yl,l(d(X).extremities||"N/A"),1)])])])])])])):G==="Initial Management"?(i(),n("div",ql,[e("div",Kl,[o[39]||(o[39]=e("div",{class:"im-title"},"Initial Management",-1)),e("div",Zl,[e("div",Xl,[o[36]||(o[36]=e("span",{class:"im-label"},"Clerk Name:",-1)),e("span",Jl,l(d(mt).clerkName||"N/A"),1)]),e("div",Ql,[o[37]||(o[37]=e("span",{class:"im-label"},"Designation:",-1)),e("span",er,l(d(mt).designation||"N/A"),1)]),e("div",tr,[o[38]||(o[38]=e("span",{class:"im-label"},"Signature:",-1)),e("span",sr,l(d(mt).signature||"N/A"),1)])])])])):G==="Presenting Complaints"?(i(),n("div",ir,[e("div",nr,[o[42]||(o[42]=e("div",{class:"pm-card-title"},"Presenting Complaints",-1)),o[43]||(o[43]=e("div",{class:"pm-card-divider"},null,-1)),e("div",ar,[e("div",or,[o[40]||(o[40]=e("span",{class:"pc-label"},"Presenting Complaints:",-1)),e("span",lr,l(d(xt).complaints||"N/A"),1)]),e("div",rr,[o[41]||(o[41]=e("span",{class:"pc-label"},"Presenting History:",-1)),e("span",cr,l(d(xt).history||"N/A"),1)])])])])):G==="Past Medical History"?(i(),n("div",dr,[e("div",ur,[o[44]||(o[44]=e("div",{class:"pm-card-title"},"Past Medical History",-1)),o[45]||(o[45]=e("div",{class:"pm-card-divider"},null,-1)),e("ul",mr,[(i(!0),n(x,null,P(d(wt),(v,b)=>(i(),n("li",{key:b},[e("span",pr,l(v.title)+":",1),e("span",vr,l(v.value),1)]))),128)),d(wt).length===0?(i(),n("li",gr,"No records.")):C("",!0)])])])):G==="Review of Systems"?(i(),n("div",yr,[e("div",hr,[o[46]||(o[46]=e("div",{class:"pm-card-title"},"Review of Systems",-1)),o[47]||(o[47]=e("div",{class:"pm-card-divider"},null,-1)),e("div",fr,[e("div",br,[(i(!0),n(x,null,P(d(Ce).left,(v,b)=>(i(),n("div",{key:`ros-l-${b}`,class:"ros-item"},[e("span",_r,l(v.title)+":",1),e("span",kr,l(v.value),1)]))),128))]),e("div",Sr,[(i(!0),n(x,null,P(d(Ce).right,(v,b)=>(i(),n("div",{key:`ros-r-${b}`,class:"ros-item"},[e("span",xr,l(v.title)+":",1),e("span",wr,l(v.value),1)]))),128))])]),d(F).length===0?(i(),n("div",Nr,"No records.")):C("",!0)])])):G==="Past Surgical History"?(i(),n("div",Er,[e("div",Ir,[o[48]||(o[48]=e("div",{class:"pm-card-title"},"Past Surgical History",-1)),o[49]||(o[49]=e("div",{class:"pm-card-divider"},null,-1)),e("ul",Ar,[(i(!0),n(x,null,P(d(le),(v,b)=>(i(),n("li",{key:b},[e("span",Pr,l(v.title)+":",1),e("span",$r,l(v.value),1)]))),128)),d(le).length===0?(i(),n("li",Cr,"No records.")):C("",!0)])])])):G==="Family History"?(i(),n("div",Tr,[e("div",Rr,[o[50]||(o[50]=e("div",{class:"pm-card-title"},"Family History",-1)),o[51]||(o[51]=e("div",{class:"pm-card-divider"},null,-1)),e("ul",Lr,[(i(!0),n(x,null,P(d(je),(v,b)=>(i(),n("li",{key:b},[e("span",Or,l(v.title)+":",1),e("span",Dr,l(v.value),1)]))),128)),d(je).length===0?(i(),n("li",Mr,"No records.")):C("",!0)])])])):G==="Social History"?(i(),n("div",Hr,[e("div",Fr,[o[52]||(o[52]=e("div",{class:"pm-card-title"},"Social History",-1)),o[53]||(o[53]=e("div",{class:"pm-card-divider"},null,-1)),e("ul",Br,[(i(!0),n(x,null,P(d(pt),(v,b)=>(i(),n("li",{key:b},[e("span",Vr,l(v.title)+":",1),e("span",zr,l(v.value),1)]))),128)),d(pt).length===0?(i(),n("li",Gr,"No records.")):C("",!0)])])])):G==="Gynecological History"?(i(),n("div",jr,[e("div",Ur,[o[54]||(o[54]=e("div",{class:"pm-card-title"},"Gynecological History",-1)),o[55]||(o[55]=e("div",{class:"pm-card-divider"},null,-1)),e("ul",Wr,[(i(!0),n(x,null,P(d(B),(v,b)=>(i(),n("li",{key:b},[e("span",Yr,l(v.title)+":",1),e("span",qr,l(v.value),1)]))),128)),d(B).length===0?(i(),n("li",Kr," No records. ")):C("",!0)])])])):(i(),n("div",{key:9,class:He(["clinical-notes-section-items surgical-section-items",{"surgical-section-items--stacked":ee(G)}])},[(i(!0),n(x,null,P(w,(v,b)=>(i(),n("div",{key:b,class:"surgical-record"},[e("span",Zr,l(D(v))+":",1),e("span",Xr,l(d(st)(v)),1)]))),128))],2))]))),128))]))])):d(re)==="gyneacology"?(i(),n("div",Jr,[o[57]||(o[57]=e("div",{class:"clinical-notes-list-header"},"Gyneacology Ward",-1)),d(Be)?(i(),n("div",Qr," Loading gyneacology ward records... ")):d(ke).length===0?(i(),n("div",ec," No gyneacology ward records found. ")):(i(),n("div",tc,[(i(!0),n(x,null,P(d(Ht),(w,G)=>(i(),n("div",{key:G,class:"clinical-notes-section-block gyne-section-block"},[e("div",sc,l(G),1),e("div",{class:He(["clinical-notes-section-items gyne-section-items",{"gyne-section-items--wide":G==="General Examination","gyne-section-items--stacked":M(G)}])},[(i(!0),n(x,null,P(w,(v,b)=>(i(),n("div",{key:b,class:"gyne-record"},[e("span",ic,l(D(v))+":",1),e("span",nc,l(d(st)(v)),1)]))),128))],2)]))),128))]))])):d(re)==="all"||d(re)==="medical"?(i(),n(x,{key:3},[d(re)==="all"&&(!p.stacked||Z.value==="health")?(i(),n("div",ac,[e("div",oc,[e("header",lc,[e("div",null,[p.stacked?C("",!0):(i(),n("h2",rc,"Clinical Health Card")),e("p",cc,l(p.healthCardSubtitle||"Complete timeline of patient's clinical review and outcomes."),1)]),e("div",dc,[U(d(Si),{fill:"clear",size:"small",class:"refresh-btn",disabled:d(Ve),onClick:d(Oe),title:"Refresh Health Card"},{default:ye(()=>[U(d(kt),{icon:d(Fi),slot:"icon-only",class:He({"spin-anim":d(Ve)})},null,8,["icon","class"])]),_:1},8,["disabled","onClick"])])]),d(Ve)?(i(),n("div",uc,[(i(),n(x,null,P(3,w=>e("div",{class:"skeleton-card",key:"skel-"+w},[...o[58]||(o[58]=[e("div",{class:"skeleton-header"},[e("div",{class:"skeleton-icon shimmer"}),e("div",{class:"skeleton-text-wrapper"},[e("div",{class:"skeleton-title shimmer"}),e("div",{class:"skeleton-subtitle shimmer"})])],-1)])])),64))])):Pt.value.length?(i(),n("div",vc,[(i(!0),n(x,null,P(Pt.value,(w,G)=>(i(),n("div",{key:w.id,class:He(["encounter-tile",{"is-expanded":d(he)[w.id]}]),onClick:v=>d(fe)(w.id),style:St({animationDelay:G*.05+"s"})},[e("div",{class:He(["tile-header",{"header-expanded":d(he)[w.id]}])},[e("div",{class:"tile-icon-wrapper",style:St({backgroundColor:d(he)[w.id]?w.color:w.color+"15",color:d(he)[w.id]?"#fff":w.color})},[U(d(kt),{icon:w.icon,class:"tile-icon"},null,8,["icon"])],4),e("div",yc,[e("h4",hc,l(w.title),1)]),U(d(kt),{icon:d(Bi),class:He(["expand-icon",{expanded:d(he)[w.id]}])},null,8,["icon","class"])],2),e("div",{class:He(["tile-body",{"body-expanded":d(he)[w.id]}])},[e("div",{class:"tile-body-inner",onClick:o[5]||(o[5]=xi(()=>{},["stop"]))},[w.entries?(i(),n("ul",fc,[(i(!0),n(x,null,P(w.entries,(v,b)=>(i(),n("li",{key:b,class:"observation-row"},[e("span",bc,l(v.value),1),v.date?(i(),n("span",_c,l(ie(v.date)),1)):C("",!0)]))),128))])):w.id==="triage"?(i(),n("div",kc,[d($e)?(i(),n("div",xc,[e("div",wc,[o[62]||(o[62]=e("span",{class:"triage-summary-letter"},"A.",-1)),e("p",Nc,[o[61]||(o[61]=e("strong",null,"Presenting Complaints:",-1)),e("span",null,l(d($e).presentingComplaints),1)])]),e("div",Ec,[o[64]||(o[64]=e("span",{class:"triage-summary-letter"},"B.",-1)),e("p",Ic,[o[63]||(o[63]=e("strong",null,"Vital Signs:",-1)),e("span",null,l(d($e).vitalSigns),1)])]),e("div",Ac,[o[66]||(o[66]=e("span",{class:"triage-summary-letter"},"C.",-1)),e("p",Pc,[o[65]||(o[65]=e("strong",null,"Triage Category:",-1)),e("span",null,l(d($e).triageCategory),1)])]),e("div",$c,[o[68]||(o[68]=e("span",{class:"triage-summary-letter"},"D.",-1)),e("p",Cc,[o[67]||(o[67]=e("strong",null,"Patient Care Area:",-1)),e("span",null,l(d($e).patientCareArea),1)])]),e("p",Tc,l(d($e).createdByLine),1)])):(i(),n("div",Sc,"No triage information found."))])):w.id==="soapier"?(i(),n("div",Rc,[U(es,{"soapier-summary":d(ut),"soapier-edit-route":p.ownProgramId?void 0:p.soapierEditRoute,onEdit:at},null,8,["soapier-summary","soapier-edit-route"])])):w.id==="monitoring_chart"?(i(),n("div",Lc,[d(Ye)?(i(),n("div",Dc,[(i(!0),n(x,null,P(d(Ye).charts,v=>(i(),n("div",{key:v.key,class:"monitoring-chart-card"},[e("div",Mc,l(v.title),1),o[69]||(o[69]=e("div",{class:"monitoring-chart-divider"},null,-1)),ce(v)?(i(),n("div",Hc,[d(he)[w.id]?(i(),Ke(d(Ci),{key:`${w.id}-${v.key}`,width:"100%",height:"160",type:"line",options:Ne(v),series:v.series},null,8,["options","series"])):C("",!0)])):C("",!0),_e(v)?(i(),n("div",Fc,[(i(!0),n(x,null,P(v.series,(b,oe)=>(i(),n("span",{key:`${v.key}-${b.name}`,class:"monitoring-chart-legend-item"},[e("span",{class:"monitoring-chart-legend-marker",style:St({color:v.colors?.[oe]||"#0ea5e9"}),"aria-hidden":"true"}," ● ",4),e("span",null,l(b.name),1)]))),128))])):C("",!0),ce(v)?C("",!0):(i(),n("div",Bc," No chartable records. "))]))),128))])):(i(),n("div",Oc," No monitoring chart records found. "))])):w.id==="fluid_balance"?(i(),n("div",Vc,[d(tt)?(i(),n("div",Gc,[(i(!0),n(x,null,P(d(tt).entries,v=>(i(),n("div",{key:v.id,class:"fluid-balance-card"},[e("div",jc,[e("div",null,[e("div",Uc,l(v.entryDate||"Date not recorded"),1),e("div",Wc,l(v.entryTime||"Time not recorded"),1)]),e("div",{class:He(["fluid-balance-badge",{"fluid-balance-badge--alert":Math.abs(v.balance)>1e3}])},l(v.balanceLabel),3)]),e("div",Yc,[e("div",qc,[o[70]||(o[70]=e("div",{class:"fluid-balance-section-title"},"Intake",-1)),e("ul",Kc,[(i(!0),n(x,null,P(v.intake,b=>(i(),n("li",{key:`intake-${b.title}`},[e("span",null,l(b.title)+":",1),pe(" "+l(b.value),1)]))),128)),v.intake.length===0?(i(),n("li",Zc,"No intake recorded.")):C("",!0)])]),e("div",Xc,[o[71]||(o[71]=e("div",{class:"fluid-balance-section-title"},"Output",-1)),e("ul",Jc,[(i(!0),n(x,null,P(v.output,b=>(i(),n("li",{key:`output-${b.title}`},[e("span",null,l(b.title)+":",1),pe(" "+l(b.value),1)]))),128)),v.output.length===0?(i(),n("li",Qc,"No output recorded.")):C("",!0)])]),e("div",ed,[o[72]||(o[72]=e("div",{class:"fluid-balance-section-title"},"Stool / Lab",-1)),e("ul",td,[(i(!0),n(x,null,P(v.stool,b=>(i(),n("li",{key:`stool-${b.title}`},[e("span",null,l(b.title)+":",1),pe(" "+l(b.value),1)]))),128)),v.stool.length===0?(i(),n("li",sd,"No stool details recorded.")):C("",!0)])]),e("div",id,[o[77]||(o[77]=e("div",{class:"fluid-balance-section-title"},"Summary",-1)),e("ul",nd,[e("li",null,[o[73]||(o[73]=e("span",null,"Total Intake:",-1)),pe(" "+l(v.totalIntake)+" mL",1)]),e("li",null,[o[74]||(o[74]=e("span",null,"Total Output:",-1)),pe(" "+l(v.totalOutput)+" mL",1)]),e("li",null,[o[75]||(o[75]=e("span",null,"24-hour Balance:",-1)),pe(" "+l(v.balanceLabel),1)]),v.comments?(i(),n("li",ad,[o[76]||(o[76]=e("span",null,"Notes:",-1)),pe(" "+l(v.comments),1)])):C("",!0)])])])]))),128))])):(i(),n("div",zc," No fluid balance and stool monitoring records found. "))])):w.id==="primary_survey"?(i(),n("div",od,[d(ze)?(i(),n("div",rd,[e("div",cd,[(i(!0),n(x,null,P(d(ze).sections,(v,b)=>(i(),n("div",{key:b,class:"clinical-notes-section-block"},[e("div",dd,l(b),1),e("ul",ud,[(i(!0),n(x,null,P(v,(oe,Re)=>(i(),n("li",{key:Re,class:"observation-row"},[e("span",md,l(oe.title),1),e("span",pd,l(oe.value),1)]))),128))])]))),128))]),e("div",vd,l(d(ze).createdByLine),1)])):(i(),n("div",ld," No primary survey records found. "))])):w.id==="sample_history"?(i(),n("div",gd,[d(te)?(i(),n("div",hd,[e("div",fd,[o[78]||(o[78]=e("div",{class:"sample-card-title"},"Symptoms - Presenting Complaints",-1)),o[79]||(o[79]=e("div",{class:"sample-card-divider"},null,-1)),e("ul",bd,[(i(!0),n(x,null,P(d(te).cards.symptoms.items,(v,b)=>(i(),n("li",{key:b},[e("span",_d,l(v.title)+":",1),e("span",kd,l(v.value),1)]))),128)),d(te).cards.symptoms.items.length===0?(i(),n("li",Sd," No records. ")):C("",!0)]),e("div",xd,l(d(te).cards.symptoms.createdByLine),1)]),e("div",wd,[o[80]||(o[80]=e("div",{class:"sample-card-title"},"Events",-1)),o[81]||(o[81]=e("div",{class:"sample-card-divider"},null,-1)),e("ul",Nd,[(i(!0),n(x,null,P(d(te).cards.events.items,(v,b)=>(i(),n("li",{key:b},[e("span",Ed,l(v.title)+":",1),e("span",Id,l(v.value),1)]))),128)),d(te).cards.events.items.length===0?(i(),n("li",Ad," No records. ")):C("",!0)]),e("div",Pd,l(d(te).cards.events.createdByLine),1)]),e("div",$d,[o[82]||(o[82]=e("div",{class:"sample-card-title"},"Allergies",-1)),o[83]||(o[83]=e("div",{class:"sample-card-divider"},null,-1)),e("ul",Cd,[(i(!0),n(x,null,P(d(te).cards.allergies.items,(v,b)=>(i(),n("li",{key:b},[e("span",Td,l(v.title)+":",1),e("span",Rd,l(v.value),1)]))),128)),d(te).cards.allergies.items.length===0?(i(),n("li",Ld," No records. ")):C("",!0)]),e("div",Od,l(d(te).cards.allergies.createdByLine),1)]),e("div",Dd,[o[84]||(o[84]=e("div",{class:"sample-card-title"},"Medications",-1)),o[85]||(o[85]=e("div",{class:"sample-card-divider"},null,-1)),e("ul",Md,[(i(!0),n(x,null,P(d(te).cards.medications.items,(v,b)=>(i(),n("li",{key:b},[e("span",Hd,l(v.title)+":",1),e("span",Fd,l(v.value),1)]))),128)),d(te).cards.medications.items.length===0?(i(),n("li",Bd," No records. ")):C("",!0)]),e("div",Vd,l(d(te).cards.medications.createdByLine),1)]),e("div",zd,[o[86]||(o[86]=e("div",{class:"sample-card-title"},"Prior/Existing Conditions",-1)),o[87]||(o[87]=e("div",{class:"sample-card-divider"},null,-1)),e("ul",Gd,[(i(!0),n(x,null,P(d(te).cards.priorConditions.items,(v,b)=>(i(),n("li",{key:b},[e("span",jd,l(v.title)+":",1),e("span",Ud,l(v.value),1)]))),128)),d(te).cards.priorConditions.items.length===0?(i(),n("li",Wd," No records. ")):C("",!0)]),e("div",Yd,l(d(te).cards.priorConditions.createdByLine),1)]),e("div",qd,[o[88]||(o[88]=e("div",{class:"sample-card-title"},"Last Meal",-1)),o[89]||(o[89]=e("div",{class:"sample-card-divider"},null,-1)),e("ul",Kd,[(i(!0),n(x,null,P(d(te).cards.lastMeal.items,(v,b)=>(i(),n("li",{key:b},[e("span",Zd,l(v.title)+":",1),e("span",Xd,l(v.value),1)]))),128)),d(te).cards.lastMeal.items.length===0?(i(),n("li",Jd," No records. ")):C("",!0)]),e("div",Qd,l(d(te).cards.lastMeal.createdByLine),1)])])):(i(),n("div",yd," No SAMPLE history records found. "))])):w.id==="secondary_survey"?(i(),n("div",eu,[d(Ge)?(i(),n("div",su,[e("div",iu,[(i(!0),n(x,null,P(d(Ge).sections,(v,b)=>(i(),n("div",{key:b,class:"clinical-notes-section-block"},[e("div",nu,l(b),1),e("ul",au,[(i(!0),n(x,null,P(v,(oe,Re)=>(i(),n("li",{key:Re,class:"observation-row"},[e("span",ou,l(oe.title),1),e("span",lu,l(oe.value),1)]))),128))])]))),128))]),e("div",ru,l(d(Ge).createdByLine),1)])):(i(),n("div",tu," No secondary survey records found. "))])):w.id==="diagnosis"?(i(),n("div",cu,[d(Ze)?(i(),n("div",uu,[(i(!0),n(x,null,P(d(Ze).sections,(v,b)=>(i(),n("div",{key:b,class:"clinical-notes-section-block"},[e("div",mu,l(b),1),e("ul",pu,[(i(!0),n(x,null,P(v,(oe,Re)=>(i(),n("li",{key:Re,class:"observation-row"},[e("span",vu,l(oe.title),1),e("span",gu,l(oe.value),1)]))),128))])]))),128)),e("div",yu,l(d(Ze).createdByLine),1)])):(i(),n("div",du," No diagnosis records found. "))])):w.id==="investigations"?(i(),n("div",hu,[U(Gi,{record:d(O),"selected-visit-only":""},null,8,["record"]),d(ge)?(i(),n("div",bu,[d(ge).cards.labOrdersPlan.items.length?(i(),n("div",_u,[o[90]||(o[90]=e("div",{class:"pm-card-title"},"Lab Orders Plan",-1)),o[91]||(o[91]=e("div",{class:"pm-card-divider"},null,-1)),e("ul",ku,[(i(!0),n(x,null,P(d(ge).cards.labOrdersPlan.items,(v,b)=>(i(),n("li",{key:b},[e("span",Su,l(v.title)+":",1),e("span",xu,l(v.value),1)]))),128))]),e("div",wu,l(d(ge).cards.labOrdersPlan.createdByLine),1)])):C("",!0),d(ge).cards.bedsidePlan.items.length?(i(),n("div",Nu,[o[92]||(o[92]=e("div",{class:"pm-card-title"},"Bedside Investigation Plan",-1)),o[93]||(o[93]=e("div",{class:"pm-card-divider"},null,-1)),e("ul",Eu,[(i(!0),n(x,null,P(d(ge).cards.bedsidePlan.items,(v,b)=>(i(),n("li",{key:b},[e("span",Iu,l(v.title)+":",1),e("span",Au,l(v.value),1)]))),128))]),e("div",Pu,l(d(ge).cards.bedsidePlan.createdByLine),1)])):C("",!0),!d(ge).cards.labOrdersPlan.items.length&&!d(ge).cards.bedsidePlan.items.length?(i(),n("div",$u," No findings recorded. ")):C("",!0)])):(i(),n("div",fu," No laboratory or bedside investigation plans recorded. "))])):w.id==="patient_management"?(i(),n("div",Cu,[d(xe)?(i(),n("div",Ru,[e("div",Lu,[o[94]||(o[94]=e("div",{class:"pm-card-title"},"Non‑Pharmacological",-1)),o[95]||(o[95]=e("div",{class:"pm-card-divider"},null,-1)),e("ul",Ou,[(i(!0),n(x,null,P(d(xe).cards.nonPharmacological.items,(v,b)=>(i(),n("li",{key:b},[e("span",Du,l(v.title)+":",1),e("span",Mu,l(v.value),1)]))),128)),d(xe).cards.nonPharmacological.items.length===0?(i(),n("li",Hu," No records. ")):C("",!0)]),e("div",Fu,l(d(xe).cards.nonPharmacological.createdByLine),1)]),e("div",Bu,[o[96]||(o[96]=e("div",{class:"pm-card-title"},"Patient Care Area",-1)),o[97]||(o[97]=e("div",{class:"pm-card-divider"},null,-1)),e("ul",Vu,[(i(!0),n(x,null,P(d(xe).cards.patientCareArea.items,(v,b)=>(i(),n("li",{key:b},[e("span",zu,l(v.title)+":",1),e("span",Gu,l(v.value),1)]))),128)),d(xe).cards.patientCareArea.items.length===0?(i(),n("li",ju," No records. ")):C("",!0)]),e("div",Uu,l(d(xe).cards.patientCareArea.createdByLine),1)]),e("div",Wu,[o[98]||(o[98]=e("div",{class:"pm-card-title"},"Medications",-1)),o[99]||(o[99]=e("div",{class:"pm-card-divider"},null,-1)),e("ul",Yu,[(i(!0),n(x,null,P(d(xe).cards.medications.items,(v,b)=>(i(),n("li",{key:b},[e("span",qu,l(v.title)+":",1),e("span",Ku,l(v.value),1)]))),128)),d(xe).cards.medications.items.length===0?(i(),n("li",Zu," No records. ")):C("",!0)]),e("div",Xu,l(d(xe).cards.medications.createdByLine),1)])])):(i(),n("div",Tu," No patient management plan records found. "))])):w.id==="medical_inpatient"?(i(),n("div",Ju,[U(Qt,wi({ref_for:!0},gt.value),null,16)])):w.id==="continuation"?(i(),n("div",Qu,[d(De)?(i(),n("div",tm,[(i(!0),n(x,null,P(d(De).sections,(v,b)=>(i(),n("div",{key:b,class:"clinical-notes-section-block"},[e("div",sm,l(b),1),e("ul",im,[(i(!0),n(x,null,P(v,(oe,Re)=>(i(),n("li",{key:Re,class:"observation-row"},[e("span",nm,l(oe.title),1),e("span",am,l(oe.value),1)]))),128))])]))),128)),e("div",om,l(d(De).createdByLine),1)])):(i(),n("div",em," No continuation notes found. "))])):w.id==="disposition"?(i(),n("div",lm,[d(Ee)?(i(),n("div",cm,[e("div",dm,[o[100]||(o[100]=e("div",{class:"pm-card-title"},"Awaiting Specialty",-1)),o[101]||(o[101]=e("div",{class:"pm-card-divider"},null,-1)),e("ul",um,[(i(!0),n(x,null,P(d(Ee).cards.awaitingSpecialty.items,(v,b)=>(i(),n("li",{key:b},[e("span",mm,l(v.title)+":",1),e("span",pm,l(v.value),1)]))),128)),d(Ee).cards.awaitingSpecialty.items.length===0?(i(),n("li",vm," No records. ")):C("",!0)]),e("div",gm,l(d(Ee).cards.awaitingSpecialty.createdByLine),1)]),(i(!0),n(x,null,P(d(Ee).otherCards,v=>(i(),n("div",{key:v.key,class:"pm-card"},[e("div",ym,l(v.title),1),o[102]||(o[102]=e("div",{class:"pm-card-divider"},null,-1)),e("ul",hm,[(i(!0),n(x,null,P(v.items,(b,oe)=>(i(),n("li",{key:oe},[e("span",fm,l(b.title)+":",1),e("span",bm,l(b.value),1)]))),128)),v.items.length===0?(i(),n("li",_m,"No records.")):C("",!0)]),e("div",km,l(v.createdByLine),1)]))),128))])):(i(),n("div",rm," No disposition notes found. "))])):C("",!0)])],2)],14,gc))),128))])):(i(),n("div",mc,[e("div",pc,[U(d(kt),{icon:d(ts),class:"empty-icon"},null,8,["icon"])]),o[59]||(o[59]=e("h3",null,"No Clinical Records Found",-1)),o[60]||(o[60]=e("p",null,"The clinical review workflow has not been started or saved yet.",-1))]))])])):C("",!0),d(re)==="medical"&&!p.stacked?(i(),n("div",Sm,[o[103]||(o[103]=e("div",{class:"clinical-notes-list-header"},"Medical Inpatient",-1)),U(Qt,As(Ps(gt.value)),null,16)])):C("",!0),p.stacked?(i(),n(x,{key:2},[Z.value==="admission"?(i(),n("section",xm,[e("div",wm,[U(Qt,As(Ps(At.value)),null,16)])])):C("",!0),Z.value==="ward-rounds"?(i(),n("section",Nm,[e("details",Em,[e("summary",Im,[o[104]||(o[104]=pe(" Ward round ",-1)),e("span",Am,l(It.value.length),1)]),e("div",Pm,[Et.value?(i(!0),n(x,{key:1},P(It.value,(w,G)=>(i(),n("div",{key:G,class:"notes-accordion-entry"},[e("div",Cm,l(w.dateTime),1),e("div",Tm,[(i(!0),n(x,null,P(w.sections,(v,b)=>(i(),n(x,{key:b},[(i(!0),n(x,null,P(v,(oe,Re)=>(i(),n("div",{key:`${b}-${Re}`,class:"note-card"},[e("div",Rm,l(oe.title),1),e("div",Lm,l(oe.value),1)]))),128))],64))),128))]),e("div",Om,l(w.createdByLine),1)]))),128)):(i(),n("div",$m,"No ward round notes found."))])]),e("details",Dm,[e("summary",Mm,[o[105]||(o[105]=pe(" Continuation notes ",-1)),e("span",Hm,l(qe.value.length),1)]),e("div",Fm,[qe.value.length?(i(),n("div",Vm,[(i(!0),n(x,null,P(qe.value,(w,G)=>(i(),n("div",{key:G,class:"note-card"},[e("div",zm,l(w.dateTime),1),e("div",Gm,l(w.text),1),w.author?(i(),n("div",jm,l(w.author),1)):C("",!0)]))),128))])):(i(),n("div",Bm,"No continuation notes found."))])])])):C("",!0),z.$slots.default&&Z.value==="nursing"?(i(),n("section",Um,[p.ownProgramId?(i(),n(x,{key:0},[e("details",Wm,[e("summary",Ym,[o[106]||(o[106]=pe(" SOAPIER ",-1)),e("span",qm,l(vt.value.length),1)]),e("div",Km,[vt.value.length?C("",!0):(i(),Ke(es,{key:0,"soapier-summary":null})),(i(!0),n(x,null,P(vt.value,(w,G)=>(i(),n("div",{key:G,class:"notes-accordion-entry"},[U(es,{"soapier-summary":w,"soapier-edit-route":p.soapierEditRoute,onEdit:at},null,8,["soapier-summary","soapier-edit-route"])]))),128))])]),e("details",Zm,[o[107]||(o[107]=e("summary",{class:"notes-accordion-header"},"Nursing progress notes",-1)),e("div",Xm,[$s(z.$slots,"default")])])],64)):$s(z.$slots,"default",{},void 0,void 0,1)])):C("",!0)],64)):C("",!0)],64)):(i(),n("div",Jm,"Clinical notes records will appear here."))]),_:3})]),_:3})]))}}),Ts={Weight:["Weight (kg)","Weight"],"Height (cm)":["Height (cm)","Height"],Temperature:["Temperature (c)","Temperature"],Pulse:["Pulse","Pulse Rate","Pulse rate"],Systolic:["Systolic blood pressure","Systolic"],Diastolic:["Diastolic blood pressure","Diastolic"],"Respiratory rate":["Respiratory rate","Respiratory Rate"]},Ms=p=>{const V=`${p??""}`.trim();return Date.parse(V)||Date.parse(V.replace(" ","T").replace(/ ?([+-]\d\d)(\d\d)$/,"$1:$2"))||0},Qm=p=>{const V=p?.value_numeric??p?.value_text;if(V==null||`${V}`.trim()==="")return;const ie=Number(V);return Number.isFinite(ie)?ie:void 0},Np=(p,V=()=>!0)=>{let ie;const Z=a=>{if(a){if(`${a.concept_name??""}`.trim().toLowerCase()==="blood glucose"&&!Number(a.voided)){const D=`${a.value_text??a.value_numeric??""}`.trim().match(/^([\d.]+)\s*(.*)$/);if(D){const M=Ms(a.obs_datetime);(!ie||M>ie.at)&&(ie={at:M,value:D[1],unit:D[2]||"mmol/l"})}}(a.children||a.child||a.groupMembers||[]).forEach(Z)}};return(p?.observations||[]).forEach(a=>(a?.obs||[]).filter(V).forEach(Z)),ie?{value:ie.value,unit:ie.unit}:void 0},Ep=(p,V=()=>!0)=>{const ie=new Map;Object.entries(Ts).forEach(([O,D])=>D.forEach(M=>ie.set(M.toLowerCase(),O)));const Z={},a=O=>{if(!O)return;const D=ie.get(`${O.concept_name??""}`.trim().toLowerCase()),M=D&&!Number(O.voided)?Qm(O):void 0;if(D&&M!==void 0){const ee=Ms(O.obs_datetime);(!Z[D]||ee>Z[D].at)&&(Z[D]={at:ee,value:M})}(O.children||O.child||O.groupMembers||[]).forEach(a)};return(p?.observations||[]).forEach(O=>(O?.obs||[]).filter(V).forEach(a)),Object.keys(Ts).reduce((O,D)=>(O[D]=Z[D]?.value,O),{})},ep={key:0,class:"menu-note"},tp={class:"item-title"},sp=Dt({__name:"StartVisitMenu",props:{items:{},note:{}},emits:["select"],setup(p,{expose:V,emit:ie}){const Z=ie,a=R(!1),O=R(null),D=R(null),M=R({top:"0px",left:"0px"}),ee=R({overflowY:"auto"});let ce=null,_e=null;const Ne=()=>{a.value=!1,ce=null,_e!==null&&cancelAnimationFrame(_e),_e=null},re=()=>{if(!a.value||!ce||!O.value)return;const q=ce.getBoundingClientRect();if(!q.width||!q.height){Ne();return}const ke=O.value.offsetWidth,ve=D.value?.scrollHeight||O.value.offsetHeight,Se=8,Be=Math.max(8,Math.min(q.right-ke,window.innerWidth-ke-8)),Pe=Math.max(0,window.innerHeight-q.bottom-Se-12),he=Math.max(0,q.top-Se-12),fe=ve>Pe&&he>Pe,Ve=Math.min(ve,fe?he:Pe),Oe=fe?q.top-Se-Ve:q.bottom+Se,We=Math.max(8,Math.min(ke-20,Be+ke-(q.left+q.width/2)-6));ee.value={maxHeight:`${fe?he:Pe}px`,overflowY:"auto",boxSizing:"border-box"},M.value={top:`${Oe}px`,left:`${Be}px`,"--arrow-right":`${We}px`,"--arrow-top":fe?"auto":"-6px","--arrow-bottom":fe?"-6px":"auto","--arrow-transform":fe?"rotate(225deg)":"rotate(45deg)","--arrow-shadow":fe?"2px 2px 3px rgba(0, 0, 0, 0.05)":"-2px -2px 3px rgba(0, 0, 0, 0.05)"},_e=requestAnimationFrame(re)},Ue=async q=>{if(q.stopPropagation(),a.value){Ne();return}ce=q.currentTarget,a.value=!0,await Rs(),re()},Fe=q=>{q.disabled||(Ne(),Z("select",q))},Le=q=>{q.key==="Escape"&&a.value&&Ne()};return Ls(()=>window.addEventListener("keydown",Le)),Ei(()=>{Ne(),window.removeEventListener("keydown",Le)}),V({open:Ue,close:Ne}),(q,ke)=>(i(),Ke(Ii,{to:"body"},[a.value?(i(),n("div",{key:0,class:"custom-menu-backdrop",onClick:Ne})):C("",!0),a.value?(i(),n("div",{key:1,ref_key:"menuElement",ref:O,class:"custom-premium-menu profile-program-menu",style:St(M.value)},[ke[0]||(ke[0]=e("div",{class:"menu-arrow"},null,-1)),e("div",{ref_key:"menuContentElement",ref:D,class:"modern-popover-container",style:St(ee.value)},[p.note?(i(),n("div",ep,l(p.note),1)):C("",!0),U(d($i),{lines:"none"},{default:ye(()=>[(i(!0),n(x,null,P(p.items,(ve,Se)=>(i(),n(x,{key:Se},[ve.isHeader?(i(),Ke(d(Ai),{key:0,class:"program-section-label"},{default:ye(()=>[U(d(_t),null,{default:ye(()=>[pe(l(ve.label),1)]),_:2},1024)]),_:2},1024)):(i(),Ke(d(Pi),{key:1,button:!0,detail:!1,class:He(["modern-popover-item",{"child-item":ve.isChild}]),disabled:ve.disabled,onClick:Be=>Fe(ve)},{default:ye(()=>[U(d(kt),{slot:"start",icon:d(Vi),class:"add-icon"},null,8,["icon"]),e("span",tp,l(ve.label),1)]),_:2},1032,["class","disabled","onClick"]))],64))),128))]),_:1})],4)],4)):C("",!0)]))}}),Ip=en(sp,[["__scopeId","data-v-d854a4c6"]]);export{Ip as S,wp as _,Ep as a,Np as g};
