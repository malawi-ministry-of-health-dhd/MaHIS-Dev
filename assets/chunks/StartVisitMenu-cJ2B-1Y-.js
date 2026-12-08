import{H as Mt,o as i,c as n,F as x,d as $,b as e,t as l,i as C,q as He,e as pe,f as qe,I as d,C as U,x as R,V as Ts,Q as hi,D as bi,S as Rs,E as Es,k as j,l as ye,aq as fi,aO as _i,aP as Rt,aQ as kt,a2 as ki,J as St,L as xt,p as Si,m as xi,n as Is,g as As,a as $s,ap as wi,au as Ni,M as Ei,c6 as Ii,aT as Ai,aW as $i}from"../index-D_1wd0i3.js";import{m as Pi}from"./vue3-apexcharts-x33IrezC.js";import{aw as Ci,a as Ti,U as Jt,at as Ri,f as ts,bD as Li,W as Ls,a8 as Oi,aV as Mi,bC as Di,bE as Hi,ai as Fi,K as Bi}from"./index-BpXsqBcc.js";import Vi from"./DemographicBar-CDb54alB.js";import{D as dt}from"./Alerts-DdEMMICd.js";import{R as zi}from"./RadiologyHistory-Bvq_N6Ya.js";import{useDemographicsStore as Os}from"./DemographicStore-CN7QLw8x.js";import{u as ss}from"./SelectedVisitStore-CiuJP_kM.js";import{o as Lt,O as Ot,r as Gi,C as ji}from"./observation_service-DtNxqwg9.js";import{E as k}from"./encounter_type-C_xCipEV.js";import{ConceptService as ft}from"./concept_service-BHKUuKlT.js";import{UserService as Ui}from"./user_service-4g1Mt2ra.js";import{H,S as _t}from"./service-Bx1CSUzP.js";/* empty css                                                                      *//* empty css                                                                            */import{toastWarning as et}from"./toasts-ByA3n3R3.js";import"./lodash-DyrGR4_s.js";import{F as me}from"./fluidBalanceChart-CceTgQEr.js";import{S as Wi,a as Yi,c as qi,d as Ki}from"./soapier_notes-ZDtFPY8M.js";import{g as Zi,M as Xi}from"./medicalInpatientSections-BJZ9A68r.js";import{b as Ji,f as Qi,d as en}from"./useLevelOfConsciousnessForm-BJy3tSVI.js";import{_ as tn}from"./_plugin-vue_export-helper-DlAUqK2U.js";const sn={key:0,class:"clinical-notes-placeholder"},nn={key:1,class:"clinical-notes-placeholder"},an={key:2,class:"clinical-notes-records medical-notes-records"},on={class:"clinical-notes-section-title"},ln={key:0,class:"clinical-notes-section-items medical-section-items medical-section-items--stacked"},rn={class:"medical-record"},cn={class:"medical-record-value"},dn={class:"medical-record"},un={class:"medical-record-value"},mn={key:1,class:"clinical-notes-section-items medical-section-items medical-section-items--stacked"},pn={class:"pm-card medical-review-card"},vn={class:"ros-grid"},gn={class:"ros-col"},yn={class:"ros-label"},hn={class:"ros-value"},bn={class:"ros-col"},fn={class:"ros-label"},_n={class:"ros-value"},kn={key:0,class:"pm-empty"},Sn={key:2,class:"clinical-notes-section-items medical-section-items medical-section-items--stacked"},xn={class:"mipe-card"},wn={class:"mipe-line"},Nn={class:"mipe-value"},En={class:"mipe-row6"},In={class:"mipe-line"},An={class:"mipe-value"},$n={class:"mipe-line"},Pn={class:"mipe-value"},Cn={class:"mipe-line"},Tn={class:"mipe-value"},Rn={class:"mipe-line"},Ln={class:"mipe-value"},On={class:"mipe-line"},Mn={class:"mipe-value"},Dn={class:"mipe-line"},Hn={class:"mipe-value"},Fn={class:"mipe-row5"},Bn={class:"mipe-line"},Vn={class:"mipe-value"},zn={class:"mipe-line"},Gn={class:"mipe-value"},jn={class:"mipe-line"},Un={class:"mipe-value"},Wn={class:"mipe-line"},Yn={class:"mipe-value"},qn={class:"mipe-line"},Kn={class:"mipe-value"},Zn={class:"mipe-line"},Xn={class:"mipe-value"},Jn={key:0,class:"mipe-line",style:{"margin-top":"8px"}},Qn={class:"mipe-value"},ea={class:"mipe-row3"},ta={class:"mipe-line"},sa={class:"mipe-value"},ia={class:"mipe-line"},na={class:"mipe-value"},aa={class:"mipe-line"},oa={class:"mipe-value"},la={class:"mipe-row3"},ra={class:"mipe-line"},ca={class:"mipe-value"},da={class:"mipe-line"},ua={class:"mipe-value"},ma={class:"mipe-line"},pa={class:"mipe-value"},va={class:"mipe-row2"},ga={class:"mipe-line"},ya={class:"mipe-value"},ha={class:"mipe-line"},ba={class:"mipe-value"},fa={class:"mipe-line",style:{"margin-top":"8px"}},_a={class:"mipe-value"},ka={class:"mipe-row2"},Sa={class:"mipe-line"},xa={class:"mipe-value"},wa={class:"mipe-line"},Na={class:"mipe-value"},Ea={class:"mipe-row2",style:{"margin-top":"8px"}},Ia={class:"mipe-line"},Aa={class:"mipe-value"},$a={class:"mipe-line"},Pa={class:"mipe-value"},Ca={class:"mipe-row3",style:{"margin-top":"8px"}},Ta={class:"mipe-line"},Ra={class:"mipe-value"},La={class:"mipe-line"},Oa={class:"mipe-value"},Ma={class:"mipe-line"},Da={class:"mipe-value"},Ha={key:1,class:"mipe-zones"},Fa={class:"mipe-zone-title"},Ba={class:"mipe-label"},Va={class:"mipe-value"},za={key:2},Ga={class:"mipe-zones"},ja={class:"mipe-zone-title"},Ua={class:"mipe-label"},Wa={class:"mipe-value"},Ya={class:"mipe-line"},qa={class:"mipe-value"},Ka={class:"mipe-row2"},Za={class:"mipe-line"},Xa={class:"mipe-value"},Ja={class:"mipe-line"},Qa={class:"mipe-value"},eo={class:"mipe-line"},to={class:"mipe-value"},so={class:"mipe-row3"},io={class:"mipe-line"},no={class:"mipe-value"},ao={class:"mipe-line"},oo={class:"mipe-value"},lo={class:"mipe-line"},ro={class:"mipe-value"},co={class:"pe-table"},uo={class:"pe-value"},mo={class:"pe-value"},po={class:"pe-value"},vo={class:"pe-value"},go={class:"pe-value"},yo={class:"pe-value"},ho={class:"pe-value"},bo={class:"pe-value"},fo={class:"pe-value"},_o={class:"pe-value"},ko={class:"pe-value"},So={class:"pe-value"},xo={class:"pe-value"},wo={class:"medical-record-label"},No={class:"medical-record-value"},Qt=Mt({__name:"MedicalAdmissionNotes",props:{medicalInpatientLoading:{type:Boolean},medicalInpatientRecords:{},medicalInpatientBySection:{},medicalInpatientPresenting:{},medicalInpatientPhysicalExam:{},medicalInpatientExamZones:{},medicalReviewOfSystemsItems:{},medicalReviewOfSystemsCols:{},getObsDisplayValue:{type:Function}},setup(p){const z=Z=>Z?.concept_name||Z?.concept_id||"Observation",ie=Z=>["Past Surgical History","Social History","Family History","Summary","Management Plan","Other"].includes(Z);return(Z,o)=>p.medicalInpatientLoading?(i(),n("div",sn," Loading medical inpatient records... ")):p.medicalInpatientRecords.length===0?(i(),n("div",nn," No medical inpatient records found. ")):(i(),n("div",an,[(i(!0),n(x,null,$(p.medicalInpatientBySection,(O,M)=>(i(),n("div",{key:M,class:"clinical-notes-section-block medical-section-block"},[e("div",on,l(M),1),M==="Presenting Complaints"?(i(),n("div",ln,[e("div",rn,[o[0]||(o[0]=e("span",{class:"medical-record-label"},"Presenting Complaints:",-1)),e("span",cn,l(p.medicalInpatientPresenting.complaints||"N/A"),1)]),e("div",dn,[o[1]||(o[1]=e("span",{class:"medical-record-label"},"Presenting History:",-1)),e("span",un,l(p.medicalInpatientPresenting.history||"N/A"),1)])])):M==="Review of Systems"?(i(),n("div",mn,[e("div",pn,[e("div",vn,[e("div",gn,[(i(!0),n(x,null,$(p.medicalReviewOfSystemsCols.left,(D,ee)=>(i(),n("div",{key:`mi-ros-l-${ee}`,class:"ros-item"},[e("span",yn,l(D.title)+":",1),e("span",hn,l(D.value),1)]))),128))]),e("div",bn,[(i(!0),n(x,null,$(p.medicalReviewOfSystemsCols.right,(D,ee)=>(i(),n("div",{key:`mi-ros-r-${ee}`,class:"ros-item"},[e("span",fn,l(D.title)+":",1),e("span",_n,l(D.value),1)]))),128))])]),p.medicalReviewOfSystemsItems.length===0?(i(),n("div",kn,"No records.")):C("",!0)])])):M==="Physical Examination"?(i(),n("div",Sn,[e("div",xn,[e("div",wn,[o[2]||(o[2]=e("span",{class:"mipe-label"},"General condition:",-1)),e("span",Nn,l(p.medicalInpatientPhysicalExam.general||"N/A"),1)]),o[56]||(o[56]=e("div",{class:"mipe-subtitle"},"Vitals",-1)),e("div",En,[e("div",In,[o[3]||(o[3]=e("span",{class:"mipe-label"},"Temperature:",-1)),e("span",An,l(p.medicalInpatientPhysicalExam.temperature||"N/A"),1)]),e("div",$n,[o[4]||(o[4]=e("span",{class:"mipe-label"},"Pulse Rate:",-1)),e("span",Pn,l(p.medicalInpatientPhysicalExam.pulseRate||"N/A"),1)]),e("div",Cn,[o[5]||(o[5]=e("span",{class:"mipe-label"},"Systolic:",-1)),e("span",Tn,l(p.medicalInpatientPhysicalExam.systolic||"N/A"),1)]),e("div",Rn,[o[6]||(o[6]=e("span",{class:"mipe-label"},"Diastolic:",-1)),e("span",Ln,l(p.medicalInpatientPhysicalExam.diastolic||"N/A"),1)]),e("div",On,[o[7]||(o[7]=e("span",{class:"mipe-label"},"Respiratory Rate:",-1)),e("span",Mn,l(p.medicalInpatientPhysicalExam.respiratoryRate||"N/A"),1)]),e("div",Dn,[o[8]||(o[8]=e("span",{class:"mipe-label"},"Oxygen Saturation:",-1)),e("span",Hn,l(p.medicalInpatientPhysicalExam.oxygenSaturation||"N/A"),1)])]),o[57]||(o[57]=e("div",{class:"mipe-divider"},null,-1)),o[58]||(o[58]=e("div",{class:"mipe-subtitle"},"Head and Neck",-1)),e("div",Fn,[e("div",Bn,[o[9]||(o[9]=e("span",{class:"mipe-label"},"Pupils Symmetrical:",-1)),e("span",Vn,l(p.medicalInpatientPhysicalExam.pupilsSymmetrical||"N/A"),1)]),e("div",zn,[o[10]||(o[10]=e("span",{class:"mipe-label"},"Conjunctiva:",-1)),e("span",Gn,l(p.medicalInpatientPhysicalExam.conjunctiva||"N/A"),1)]),e("div",jn,[o[11]||(o[11]=e("span",{class:"mipe-label"},"Oral KS:",-1)),e("span",Un,l(p.medicalInpatientPhysicalExam.oralKs||"N/A"),1)]),e("div",Wn,[o[12]||(o[12]=e("span",{class:"mipe-label"},"Oral Candidiasis:",-1)),e("span",Yn,l(p.medicalInpatientPhysicalExam.oralThrush||"N/A"),1)]),e("div",qn,[o[13]||(o[13]=e("span",{class:"mipe-label"},"Lymphadenopathy:",-1)),e("span",Kn,l(p.medicalInpatientPhysicalExam.lymphadenopathy||"N/A"),1)]),e("div",Zn,[o[14]||(o[14]=e("span",{class:"mipe-label"},"JVP Raised:",-1)),e("span",Xn,l(p.medicalInpatientPhysicalExam.jvpRaised||"N/A"),1)])]),p.medicalInpatientPhysicalExam.headNeckOther?(i(),n("div",Jn,[o[15]||(o[15]=e("span",{class:"mipe-label"},"Other:",-1)),e("span",Qn,l(p.medicalInpatientPhysicalExam.headNeckOther),1)])):C("",!0),o[59]||(o[59]=e("div",{class:"mipe-divider"},null,-1)),o[60]||(o[60]=e("div",{class:"mipe-subtitle"},"Chest",-1)),e("div",ea,[e("div",ta,[o[16]||(o[16]=e("span",{class:"mipe-label"},"Trachea:",-1)),e("span",sa,l(p.medicalInpatientPhysicalExam.trachea||"N/A"),1)]),e("div",ia,[o[17]||(o[17]=e("span",{class:"mipe-label"},"Symmetrical Expansion:",-1)),e("span",na,l(p.medicalInpatientPhysicalExam.symmetricalExpansion||"N/A"),1)]),e("div",aa,[o[18]||(o[18]=e("span",{class:"mipe-label"},"Symmetrical Expansion Description:",-1)),e("span",oa,l(p.medicalInpatientPhysicalExam.symmetricalExpansionDescription||"N/A"),1)])]),o[61]||(o[61]=e("div",{class:"mipe-divider"},null,-1)),o[62]||(o[62]=e("div",{class:"mipe-subtitle"},"Heart",-1)),e("div",la,[e("div",ra,[o[19]||(o[19]=e("span",{class:"mipe-label"},"Apex Beat:",-1)),e("span",ca,l(p.medicalInpatientPhysicalExam.apexBeat||"N/A"),1)]),e("div",da,[o[20]||(o[20]=e("span",{class:"mipe-label"},"Thrill Heaves:",-1)),e("span",ua,l(p.medicalInpatientPhysicalExam.thrillHeaves||"N/A"),1)]),e("div",ma,[o[21]||(o[21]=e("span",{class:"mipe-label"},"Auscultation (Heart):",-1)),e("span",pa,l(p.medicalInpatientPhysicalExam.auscultationHeart||"N/A"),1)])]),o[63]||(o[63]=e("div",{class:"mipe-divider"},null,-1)),o[64]||(o[64]=e("div",{class:"mipe-subtitle"},"Lungs",-1)),e("div",va,[e("div",ga,[o[22]||(o[22]=e("span",{class:"mipe-label"},"Lung Condition:",-1)),e("span",ya,l(p.medicalInpatientPhysicalExam.lungCondition||"N/A"),1)]),e("div",ha,[o[23]||(o[23]=e("span",{class:"mipe-label"},"Lung Position:",-1)),e("span",ba,l(p.medicalInpatientPhysicalExam.lungPosition||"N/A"),1)])]),e("div",fa,[o[24]||(o[24]=e("span",{class:"mipe-label"},"Auscultation (Lungs):",-1)),e("span",_a,l(p.medicalInpatientPhysicalExam.lungAuscultation||"N/A"),1)]),o[65]||(o[65]=e("div",{class:"mipe-divider"},null,-1)),o[66]||(o[66]=e("div",{class:"mipe-subtitle"},"Abdomen",-1)),e("div",ka,[e("div",Sa,[o[25]||(o[25]=e("span",{class:"mipe-label"},"Region:",-1)),e("span",xa,l(p.medicalInpatientPhysicalExam.abdomenRegion||"N/A"),1)]),e("div",wa,[o[26]||(o[26]=e("span",{class:"mipe-label"},"Inspection:",-1)),e("span",Na,l(p.medicalInpatientPhysicalExam.abdomenInspection||"N/A"),1)])]),e("div",Ea,[e("div",Ia,[o[27]||(o[27]=e("span",{class:"mipe-label"},"Light Palpation:",-1)),e("span",Aa,l(p.medicalInpatientPhysicalExam.abdomenLightPalpation||"N/A"),1)]),e("div",$a,[o[28]||(o[28]=e("span",{class:"mipe-label"},"Deep Palpation:",-1)),e("span",Pa,l(p.medicalInpatientPhysicalExam.abdomenDeepPalpation||"N/A"),1)])]),e("div",Ca,[e("div",Ta,[o[29]||(o[29]=e("span",{class:"mipe-label"},"Auscultation:",-1)),e("span",Ra,l(p.medicalInpatientPhysicalExam.abdomenAuscultation||"N/A"),1)]),e("div",La,[o[30]||(o[30]=e("span",{class:"mipe-label"},"Shifting Dullness:",-1)),e("span",Oa,l(p.medicalInpatientPhysicalExam.abdomenShiftingDullness||"N/A"),1)]),e("div",Ma,[o[31]||(o[31]=e("span",{class:"mipe-label"},"Fluid Thrill:",-1)),e("span",Da,l(p.medicalInpatientPhysicalExam.abdomenFluidThrill||"N/A"),1)])]),p.medicalInpatientExamZones.abdomen.length?(i(),n("div",Ha,[(i(!0),n(x,null,$(p.medicalInpatientExamZones.abdomen,(D,ee)=>(i(),n("div",{class:"mipe-zone",key:`mi-abd-${ee}`},[e("div",Fa,l(D.zone),1),(i(!0),n(x,null,$(D.findings,(ce,_e)=>(i(),n("div",{class:"mipe-line",key:`mi-abd-${ee}-${_e}`},[e("span",Ba,l(ce.title)+":",1),e("span",Va,l(ce.value),1)]))),128))]))),128))])):C("",!0),p.medicalInpatientExamZones.respiratory.length?(i(),n("div",za,[o[32]||(o[32]=e("div",{class:"mipe-divider"},null,-1)),o[33]||(o[33]=e("div",{class:"mipe-subtitle"},"Respiratory Examination",-1)),e("div",Ga,[(i(!0),n(x,null,$(p.medicalInpatientExamZones.respiratory,(D,ee)=>(i(),n("div",{class:"mipe-zone",key:`mi-resp-${ee}`},[e("div",ja,l(D.zone),1),(i(!0),n(x,null,$(D.findings,(ce,_e)=>(i(),n("div",{class:"mipe-line",key:`mi-resp-${ee}-${_e}`},[e("span",Ua,l(ce.title)+":",1),e("span",Wa,l(ce.value),1)]))),128))]))),128))])])):C("",!0),o[67]||(o[67]=e("div",{class:"mipe-divider"},null,-1)),o[68]||(o[68]=e("div",{class:"mipe-subtitle"},"Extremities",-1)),e("div",Ya,[o[34]||(o[34]=e("span",{class:"mipe-label"},"Oedema:",-1)),e("span",qa,l(p.medicalInpatientPhysicalExam.oedema||"N/A"),1)]),o[69]||(o[69]=e("div",{class:"mipe-divider"},null,-1)),o[70]||(o[70]=e("div",{class:"mipe-subtitle"},"Skin",-1)),e("div",Ka,[e("div",Za,[o[35]||(o[35]=e("span",{class:"mipe-label"},"Skin Rash:",-1)),e("span",Xa,l(p.medicalInpatientPhysicalExam.skinRash||"N/A"),1)]),e("div",Ja,[o[36]||(o[36]=e("span",{class:"mipe-label"},"Herpes Zoster Scar:",-1)),e("span",Qa,l(p.medicalInpatientPhysicalExam.herpesScar||"N/A"),1)])]),o[71]||(o[71]=e("div",{class:"mipe-divider"},null,-1)),o[72]||(o[72]=e("div",{class:"mipe-subtitle"},"Neurological Examination",-1)),e("div",eo,[o[37]||(o[37]=e("span",{class:"mipe-label"},"Neck Stiffness:",-1)),e("span",to,l(p.medicalInpatientPhysicalExam.neckStiffness||"N/A"),1)]),o[73]||(o[73]=e("div",{class:"mipe-divider"},null,-1)),o[74]||(o[74]=e("div",{class:"mipe-subtitle"},"Glasgow Coma Scale (GCS)",-1)),e("div",so,[e("div",io,[o[38]||(o[38]=e("span",{class:"mipe-label"},"Eye Opening Response:",-1)),e("span",no,l(p.medicalInpatientPhysicalExam.eyeOpeningResponse||"N/A"),1)]),e("div",ao,[o[39]||(o[39]=e("span",{class:"mipe-label"},"Verbal Response:",-1)),e("span",oo,l(p.medicalInpatientPhysicalExam.verbalResponse||"N/A"),1)]),e("div",lo,[o[40]||(o[40]=e("span",{class:"mipe-label"},"Motor Response:",-1)),e("span",ro,l(p.medicalInpatientPhysicalExam.motorResponse||"N/A"),1)])]),o[75]||(o[75]=e("div",{class:"mipe-divider"},null,-1)),o[76]||(o[76]=e("div",{class:"mipe-subtitle"},"Cranial and Peripheral Nerves",-1)),e("table",co,[o[55]||(o[55]=e("thead",null,[e("tr",null,[e("th",null,"Cranial Nerves"),e("th",null,"Peripheral Nerves")])],-1)),e("tbody",null,[e("tr",null,[e("td",null,[o[41]||(o[41]=e("span",{class:"pe-label"},"Pupil:",-1)),e("span",uo,l(p.medicalInpatientPhysicalExam.cnPupil||"N/A"),1)]),e("td",null,[o[42]||(o[42]=e("span",{class:"pe-label"},"Power:",-1)),e("span",mo,l(p.medicalInpatientPhysicalExam.pnPower||"N/A"),1)])]),e("tr",null,[e("td",null,[o[43]||(o[43]=e("span",{class:"pe-label"},"Visual Field/Acuity:",-1)),e("span",po,l(p.medicalInpatientPhysicalExam.cnVisualField||"N/A"),1)]),e("td",null,[o[44]||(o[44]=e("span",{class:"pe-label"},"Tone:",-1)),e("span",vo,l(p.medicalInpatientPhysicalExam.pnTone||"N/A"),1)])]),e("tr",null,[e("td",null,[o[45]||(o[45]=e("span",{class:"pe-label"},"Eye Movements/Nystagmus:",-1)),e("span",go,l(p.medicalInpatientPhysicalExam.cnEyeMovements||"N/A"),1)]),e("td",null,[o[46]||(o[46]=e("span",{class:"pe-label"},"Reflexes:",-1)),e("span",yo,l(p.medicalInpatientPhysicalExam.pnReflexes||"N/A"),1)])]),e("tr",null,[e("td",null,[o[47]||(o[47]=e("span",{class:"pe-label"},"Facial Movements/Sensation:",-1)),e("span",ho,l(p.medicalInpatientPhysicalExam.cnFacial||"N/A"),1)]),e("td",null,[o[48]||(o[48]=e("span",{class:"pe-label"},"Plantars:",-1)),e("span",bo,l(p.medicalInpatientPhysicalExam.pnPlantars||"N/A"),1)])]),e("tr",null,[e("td",null,[o[49]||(o[49]=e("span",{class:"pe-label"},"Hearing:",-1)),e("span",fo,l(p.medicalInpatientPhysicalExam.cnHearing||"N/A"),1)]),e("td",null,[o[50]||(o[50]=e("span",{class:"pe-label"},"Sensation:",-1)),e("span",_o,l(p.medicalInpatientPhysicalExam.pnSensation||"N/A"),1)])]),e("tr",null,[e("td",null,[o[51]||(o[51]=e("span",{class:"pe-label"},"Tongue Movement/Tastes:",-1)),e("span",ko,l(p.medicalInpatientPhysicalExam.cnTongue||"N/A"),1)]),e("td",null,[o[52]||(o[52]=e("span",{class:"pe-label"},"Coordination:",-1)),e("span",So,l(p.medicalInpatientPhysicalExam.pnCoordination||"N/A"),1)])]),e("tr",null,[e("td",null,[o[53]||(o[53]=e("span",{class:"pe-label"},"Cough/Gag Reflex:",-1)),e("span",xo,l(p.medicalInpatientPhysicalExam.cnCoughGag||"N/A"),1)]),o[54]||(o[54]=e("td",null,null,-1))])])])])])):(i(),n("div",{key:3,class:He(["clinical-notes-section-items medical-section-items",{"medical-section-items--stacked":ie(M)}])},[(i(!0),n(x,null,$(O,(D,ee)=>(i(),n("div",{key:ee,class:"medical-record"},[e("span",wo,l(z(D))+":",1),e("span",No,l(p.getObsDisplayValue(D)),1)]))),128))],2))]))),128))]))}}),Eo={key:0,class:"no-observations"},Io={key:1,class:"clinical-notes-section-items"},Ao={key:0,class:"note-card-title"},$o={class:"soapier-grid"},Po={class:"soapier-card"},Co={class:"soapier-card-body"},To={class:"soapier-card"},Ro={class:"soapier-card-body"},Lo={class:"soapier-block"},Oo={class:"soapier-block-value"},Mo={class:"soapier-block",style:{"margin-top":"10px"}},Do={class:"soapier-block-value"},Ho={class:"soapier-card"},Fo={class:"soapier-card-body"},Bo={key:0,class:"soapier-block"},Vo={class:"soapier-block-value"},zo={key:1,class:"soapier-block",style:{"margin-top":"10px"}},Go={class:"soapier-block-value"},jo={class:"soapier-card"},Uo={class:"soapier-card-body"},Wo={class:"soapier-card"},Yo={class:"soapier-card-body"},qo={class:"soapier-block"},Ko={class:"soapier-block-value"},Zo={class:"soapier-block",style:{"margin-top":"10px"}},Xo={class:"soapier-block-value"},Jo={class:"soapier-card"},Qo={class:"soapier-card-body"},el={class:"soapier-card"},tl={class:"soapier-card-body"},sl={class:"soapier-footer"},es=Mt({__name:"SoapierSummary",props:{soapierSummary:{},soapierEditRoute:{}},emits:["edit"],setup(p,{emit:z}){const ie=z;return(Z,o)=>p.soapierSummary?(i(),n("div",Io,[p.soapierSummary.createdAt?(i(),n("div",Ao,l(p.soapierSummary.createdAt),1)):C("",!0),e("div",$o,[e("div",Po,[o[1]||(o[1]=e("div",{class:"soapier-card-title"},"Subjective",-1)),o[2]||(o[2]=e("div",{class:"soapier-card-divider"},null,-1)),e("div",Co,l(p.soapierSummary.subjective||"N/A"),1)]),e("div",To,[o[5]||(o[5]=e("div",{class:"soapier-card-title"},"Objective",-1)),o[6]||(o[6]=e("div",{class:"soapier-card-divider"},null,-1)),e("div",Ro,[e("div",Lo,[o[3]||(o[3]=e("div",{class:"soapier-block-title"},"Objective",-1)),e("div",Oo,l(p.soapierSummary.objective||"N/A"),1)]),e("div",Mo,[o[4]||(o[4]=e("div",{class:"soapier-block-title"},"Vital Signs",-1)),e("div",Do,l(p.soapierSummary.vitalSigns||"N/A"),1)])])]),e("div",Ho,[o[9]||(o[9]=e("div",{class:"soapier-card-title"},"Assessment",-1)),o[10]||(o[10]=e("div",{class:"soapier-card-divider"},null,-1)),e("div",Fo,[p.soapierSummary.nursingDiagnoses?(i(),n("div",Bo,[o[7]||(o[7]=e("div",{class:"soapier-block-title"},"NANDA nursing diagnosis",-1)),e("div",Vo,l(p.soapierSummary.nursingDiagnoses),1)])):C("",!0),p.soapierSummary.nursingDiagnoses?(i(),n("div",zo,[o[8]||(o[8]=e("div",{class:"soapier-block-title"},"Assessment",-1)),e("div",Go,l(p.soapierSummary.assessment||"N/A"),1)])):(i(),n(x,{key:2},[pe(l(p.soapierSummary.assessment||"N/A"),1)],64))])]),e("div",jo,[o[11]||(o[11]=e("div",{class:"soapier-card-title"},"Plan",-1)),o[12]||(o[12]=e("div",{class:"soapier-card-divider"},null,-1)),e("div",Uo,l(p.soapierSummary.plan||"N/A"),1)]),e("div",Wo,[o[15]||(o[15]=e("div",{class:"soapier-card-title"},"Intervention / Implementation",-1)),o[16]||(o[16]=e("div",{class:"soapier-card-divider"},null,-1)),e("div",Yo,[e("div",qo,[o[13]||(o[13]=e("div",{class:"soapier-block-title"},"Non‑Pharmacological",-1)),e("div",Ko,[p.soapierSummary.nonPharmacological&&p.soapierSummary.nonPharmacological!=="N/A"?(i(!0),n(x,{key:0},$(p.soapierSummary.nonPharmacological.split(/\n|\s*\|\s*/).filter(Boolean),(O,M)=>(i(),n("div",{key:"np-all-"+M},l(O),1))),128)):(i(),n(x,{key:1},[pe("N/A")],64))])]),e("div",Zo,[o[14]||(o[14]=e("div",{class:"soapier-block-title"},"Medications",-1)),e("div",Xo,l(p.soapierSummary.medications||"N/A"),1)])])]),e("div",Jo,[o[17]||(o[17]=e("div",{class:"soapier-card-title"},"Evaluation",-1)),o[18]||(o[18]=e("div",{class:"soapier-card-divider"},null,-1)),e("div",Qo,l(p.soapierSummary.evaluation||"N/A"),1)]),e("div",el,[o[19]||(o[19]=e("div",{class:"soapier-card-title"},"Replan",-1)),o[20]||(o[20]=e("div",{class:"soapier-card-divider"},null,-1)),e("div",tl,l(p.soapierSummary.replan||"N/A"),1)])]),e("div",sl,[p.soapierEditRoute&&p.soapierSummary.editableNoteId?(i(),qe(dt,{key:0,name:"Edit",fill:"outline",iconSlot:"start",icon:d(Ci),"onClicked:btn":o[0]||(o[0]=O=>ie("edit",p.soapierSummary.editableNoteId))},null,8,["icon"])):C("",!0),e("span",null,l(p.soapierSummary.createdByLine),1)])])):(i(),n("div",Eo,"No SOAPIER notes found."))}}),Ps=(p={})=>{const z=Os(),ie=ss(),Z=U(()=>Gi(z.patient).some(s=>ji(s,ie))),o=R("all"),O=R([]),M=R([]),D=R([]),ee=R(!1),ce=R(!1),_e=R(!1),Ne=R(!1),re=R(null),Ue=new Map,Fe=new Map,Le=R(!1),q=R(null),ke=R([]),ve=R(!1),Se=R(null),Be=R(!1),$e=R(null),he=R(!1),be=R(null),Ve=R(!1),Oe=R(null),We=R(!1),Pe=R(null),ut=R(!1),Ye=R(null),tt=R(!1),ze=R(null),te=R(!1),Ge=R(null),Ke=R(!1),ge=R(null),xe=R(!1),Me=R(null),Ee=R({}),Dt=s=>{Ee.value[s]=!Ee.value[s]},Ht=U(()=>Ne.value||Le.value||ve.value||Be.value||he.value||Ve.value||We.value||ut.value||tt.value||te.value||Ke.value||xe.value),Ft=async()=>{await ys("all")},X=U(()=>{const s=[];return re.value&&s.push({id:"triage",title:"Triage Information",icon:Ti,color:"#ef4444"}),q.value&&s.push({id:"soapier",title:"SOAPIER Notes",icon:Jt,color:"#f43f5e"}),Se.value&&s.push({id:"monitoring_chart",title:"Monitoring Charts",icon:Jt,color:"#006401"}),$e.value&&s.push({id:"fluid_balance",title:"Fluid Balance & Stool Monitoring",icon:Jt,color:"#14b8a6"}),be.value&&s.push({id:"primary_survey",title:"Primary Survey",icon:Ri,color:"#8b5cf6"}),Oe.value&&s.push({id:"sample_history",title:"SAMPLE History",icon:ts,color:"#006401"}),Pe.value&&s.push({id:"secondary_survey",title:"Secondary Survey",icon:Li,color:"#22c55e"}),Ye.value&&s.push({id:"diagnosis",title:"Diagnosis",icon:Ls,color:"#f59e0b"}),(ze.value||Z.value)&&s.push({id:"investigations",title:"Laboratory / Radiology Findings",icon:Oi,color:"#006401"}),Ge.value&&s.push({id:"patient_management",title:"Patient Management Plan",icon:Mi,color:"#14b8a6"}),ge.value&&s.push({id:"continuation",title:"Continuation Notes",icon:ts,color:"#64748b"}),Me.value&&s.push({id:"disposition",title:"Disposition Notes",icon:Di,color:"#14b8a6"}),s}),mt=s=>{const t=(s||"").toLowerCase();return t.includes("presenting")?"Presenting Complaints":t.includes("surgical procedure")||t==="procedures"?"Past Surgical History":t.includes("family history")?"Family History":t.includes("allergy")||t.includes("allergen")?"Allergies":t.includes("smokes")||t.includes("smoking")||t.includes("alcohol intake")||t.includes("recreational drug")||t.includes("expected duration")?"Social History":t.includes("pregnancy")||t.includes("lnmp")||t.includes("gestational")||t.includes("parity")?"Gynecological History":t.includes("review of systems")||t.includes("severe respiratory")?"Review of Systems":t.includes("differential diagnosis")?"Working Differential Diagnosis":t.includes("notes")?"Investigations":t.includes("clerk")||t.includes("designation")||t.includes("signature")||t.includes("additional notes")?"Initial Management":t.includes("general condition")||t.includes("blood pressure")||t.includes("pulse")||t.includes("respiratory")||t.includes("temperature")||t.includes("eyes")||t.includes("mouth")||t.includes("neck")||t.includes("chest")||t.includes("endocrine examination")||t.includes("abdominal")||t.includes("motor response")||t.includes("verbal response")||t.includes("eye opening response")||t.includes("cranial")||t.includes("gross motor")||t.includes("sensation")||t.includes("pulsations")||t.includes("rectal")||t.includes("extremities")||t.includes("vaginal")?"Physical Examination":t.includes("condition")||t.includes("medication")||t.includes("treatment")||t.includes("reason for request")?"Past Medical History":"Other"},wt=s=>{const t=(s||"").toLowerCase();return t.includes("chief complaint")||t.includes("history of present illness")?"Complaints":t.includes("lnmp")||t.includes("edd")||t.includes("gestational")||t.includes("gravidity")||t.includes("parity")||t.includes("living children")||t.includes("menarche")||t.includes("menstrual")||t.includes("duration")||t.includes("abortion")||t.includes("ectopic")||t.includes("vaginal discharge")||t.includes("consistency")||t.includes("color")||t.includes("colour")||t.includes("odour")||t.includes("amount")||t.includes("contraceptive")||t.includes("side effects")||t.includes("cancer screening")||t.includes("history of stis")?"Obstetric And Gynaecology History":t.includes("hypertension")||t.includes("diabetes")||t.includes("tuberculosis")||t.includes("epilepsy")||t.includes("asthma")||t.includes("mental illness")||t.includes("blood transfusion")||t.includes("drug allergies")?"Medical History":t.includes("alcohol")||t.includes("smok")||t.includes("recreational drug")?"Habits":t.includes("oxygen")||t.includes("pulse")||t.includes("blood pressure")||t.includes("respiratory")||t.includes("temperature")||t.includes("blood glucose")||t.includes("weight")||t.includes("height")?"Vital Signs":t.includes("general condition")||t.includes("pallor")||t.includes("chest")||t.includes("abdomen")||t.includes("vaginal")||t.includes("extremities")?"General Examination":t.includes("impression")?"Impression":t==="plan"||t.includes("immediate intervention")?"Plan":"Other"},F=s=>s?.concept_name||s?.concept_id||"",Re=s=>s!=null&&`${s}`.trim()!=="",oe=s=>{if(!s)return"";const t=s?.value_coded_name??s?.value_coded_display??s?.valueCodedName??s?.valueCodedDisplay??s?.value_coded?.name??s?.value_coded?.label??s?.value_coded?.value;if(Re(t))return t;const r=s?.value_text??s?.valueText;if(Re(r))return r;const u=s?.value_numeric??s?.valueNumeric??s?.value_number??s?.valueNumber;if(Re(u)){const A=s?.value_modifier??s?.valueModifier,h=Re(A)?` ${A}`:"";return`${u}${h}`}const g=s?.value_datetime??s?.valueDatetime??s?.valueDateTime;if(Re(g))return H.toStandardHisDisplayFormat(g);const m=s?.value_date??s?.valueDate;if(Re(m))return H.toStandardHisDisplayFormat(m);const b=s?.value_boolean??s?.valueBoolean;if(Re(b))return String(b);if(Re(s?.value))return s.value;const w=s?.value_coded??s?.valueCoded;return Re(w)?w:""},je=async s=>{const t=s.filter(g=>{const m=F(g).toLowerCase();return m.includes("differential diagnosis")||m.includes("attempted/ differential diagnosis")}),r=Array.from(new Set(t.map(g=>Number(g?.value_coded)).filter(g=>Number.isFinite(g)&&g>0)));if(r.length===0)return s;const u=new Map;return await Promise.all(r.map(async g=>{const m=await ft.getConceptName(g);m&&u.set(g,m)})),s.map(g=>{const m=Number(g?.value_coded);return u.has(m)&&!g?.value_text&&!g?.value_coded_name?{...g,value_text:u.get(m)}:g})},pt=s=>{const t=s.filter(m=>F(m).toLowerCase()==="presenting complaints"),r=s.filter(m=>F(m).toLowerCase()==="presenting history"),g=[...s.filter(m=>{const b=F(m).toLowerCase();return b!=="presenting complaints"&&b!=="presenting history"})];if(t.length>0){const m=t.map(b=>String(oe(b)).trim()).filter(Boolean);m.length>0&&g.push({...t[0],concept_name:"Presenting Complaints",value_text:m.join(", ")})}if(r.length>0){const m=r.reduce((b,w)=>{const A=new Date(b?.obs_datetime||0).getTime();return new Date(w?.obs_datetime||0).getTime()>A?w:b});g.push(m)}return g},V=(s,t)=>{const r=(s||[]).find(b=>{const w=G(F(b));return t.some(A=>A(w))});if(!r)return"";const u=String(oe(r)??"").trim(),g=G(F(r)),m=Lt(r);return u&&m&&/(?:oxygen saturation|spo2|sao2)/.test(g)?`${u}${/%\s*$/.test(u)?"":"%"} (${m==="Yes"?"on oxygen":"room air"})`:u},Nt=U(()=>{const s=a.value?.["Physical Examination"]||[];return{generalCondition:V(s,[t=>t.includes("general condition")]),temperature:V(s,[t=>t==="temperature"||t.includes("temperature")]),pulseRate:V(s,[t=>t.includes("pulse rate")||t==="pulse rate"||t==="pulse"]),bloodPressure:V(s,[t=>t.includes("blood pressure")]),respiratoryRate:V(s,[t=>t.includes("respiratory rate")||t.includes("respiratory")]),eyes:V(s,[t=>t==="eyes"||t.includes("eyes")]),mouth:V(s,[t=>t==="mouth"||t.includes("mouth")]),neck:V(s,[t=>t==="neck"||t.includes("neck")]),chestExamination:V(s,[t=>t.includes("chest examination")]),endocrineExamination:V(s,[t=>t.includes("endocrine examination")]),abdominalExamination:V(s,[t=>t.includes("abdominal examination")]),motorResponse:V(s,[t=>t.includes("motor response")]),verbalResponse:V(s,[t=>t.includes("verbal response")]),eyeOpeningResponse:V(s,[t=>t.includes("eye opening response")||t.includes("eye response")]),cranialNerves:V(s,[t=>t.includes("cranial")]),grossMotor:V(s,[t=>t.includes("gross motor")]),sensation:V(s,[t=>t==="sensation"||t.includes("sensation")]),pulsations:V(s,[t=>t.includes("pulsations")]),rectalExamination:V(s,[t=>t.includes("rectal examination")]),extremities:V(s,[t=>t==="extremities"||t.includes("extremities")])}}),Bt=U(()=>{const s=a.value?.["Initial Management"]||[];return{clerkName:V(s,[t=>t.includes("clerk name")]),designation:V(s,[t=>t.includes("designation")]),signature:V(s,[t=>t.includes("signature")])}}),Vt=U(()=>{const s=a.value?.["Presenting Complaints"]||[];return{complaints:V(s,[t=>t==="presenting complaints"||t.includes("presenting complaints")]),history:V(s,[t=>t==="presenting history"||t.includes("presenting history")])}}),zt=U(()=>{const s=a.value?.["Past Medical History"]||[];return de(s)}),Et=s=>{const t=[],r=[];return s.forEach((u,g)=>{(g%2===0?t:r).push(u)}),{left:t,right:r}},It=U(()=>{const s=a.value?.["Review of Systems"]||[];return de(s)}),vt=U(()=>Et(It.value)),Gt=U(()=>{const s=a.value?.["Past Surgical History"]||[];return de(s)}),Ze=U(()=>{const s=a.value?.["Family History"]||[];return de(s)}),ae=U(()=>{const s=a.value?.["Social History"]||[];return de(s)}),gt=U(()=>{const s=a.value?.["Gynecological History"]||[];return de(s)}),st=U(()=>{const s=N.value?.["Presenting Complaints"]||[];return{complaints:V(s,[t=>t==="presenting complaints"||t.includes("presenting complaints")]),history:V(s,[t=>t==="presenting history"||t.includes("presenting history")])}}),At=U(()=>{const s=N.value?.["Physical Examination"]||[],t=c=>V(s,c),r=t([c=>c==="auscultation"||c.includes("auscultation")&&!c.includes("lung")]),u=t([c=>c==="region"||c.includes("region")]),g=t([c=>c==="inspection"||c.includes("inspection")]),m=t([c=>c.includes("light palpation")]),b=t([c=>c.includes("deep palpation")]),w=t([c=>c.includes("auscultation")&&c!=="auscultation"&&!c.includes("lung")]),A=t([c=>c==="auscultation lung"||c==="auscultation_lung"]),h=G(t([c=>c.includes("trachea")])),_=h?h.includes("central")?"Central":"Deviated":"",y=t([c=>c.includes("jvp")]),S=t([c=>c.includes("shifting dullness")]),T=t([c=>c.includes("fluid thrill")]);return{general:t([c=>c==="general"||c.includes("general")]),temperature:t([c=>c.includes("temperature")]),pulseRate:t([c=>c==="pulse rate"||c.includes("pulse rate")]),systolic:t([c=>c.includes("systolic")]),diastolic:t([c=>c.includes("diastolic")]),respiratoryRate:t([c=>c.includes("respiratory rate")||c==="respiratory rate"]),oxygenSaturation:t([c=>c.includes("oxygen saturation")]),pupilsSymmetrical:t([c=>c.includes("pupils symmetrical")]),conjunctiva:t([c=>c.includes("conjunctiva")]),oralKs:t([c=>c.includes("oral ks")]),oralThrush:t([c=>c.includes("oral thrush")||c.includes("candidosis")]),lymphadenopathy:t([c=>c.includes("lymphadenopathy")]),jvpRaised:y&&/^\d+(\.\d+)?$/.test(y)?`${y} cm`:y,headNeckOther:t([c=>c==="other"]),trachea:_,symmetricalExpansion:t([c=>c.includes("symmetrical expansion")]),symmetricalExpansionDescription:t([c=>c==="description"||c.includes("description")&&!c.includes("additional")]),apexBeat:t([c=>c.includes("apex beat")]),thrillHeaves:t([c=>c.includes("thrill")||c.includes("thrill heaves")]),auscultationHeart:r,lungCondition:t([c=>c.includes("lung condition")||c==="condition"]),lungPosition:t([c=>c.includes("lung position")]),lungAuscultation:A,abdomenRegion:u,abdomenInspection:g,abdomenLightPalpation:m,abdomenDeepPalpation:b,abdomenAuscultation:w,abdomenShiftingDullness:S,abdomenFluidThrill:T,oedema:t([c=>c.includes("oedema")]),skinRash:t([c=>c.includes("skin rash")||c==="rash"]),herpesScar:t([c=>c.includes("herpes zoster")]),neckStiffness:t([c=>c.includes("neck stiffness")]),eyeOpeningResponse:t([c=>c.includes("eye opening response")]),verbalResponse:t([c=>c.includes("verbal response")]),motorResponse:t([c=>c.includes("motor response")]),cnPupil:t([c=>c==="pupil"||c.includes("pupil:")]),cnVisualField:t([c=>c.includes("visual field")]),cnEyeMovements:t([c=>c.includes("eye movements")&&c.includes("nystagmus")]),cnFacial:t([c=>c.includes("facial")||c.includes("eye movements/sensation")]),cnHearing:t([c=>c.includes("hearing")]),cnTongue:t([c=>c.includes("tongue movement")||c.includes("tongue")]),cnCoughGag:t([c=>c.includes("cough")||c.includes("gag")]),pnPower:t([c=>c==="power"||c.includes("power")]),pnTone:t([c=>c==="tone"||c.includes("tone")]),pnReflexes:t([c=>c.includes("reflexes")]),pnPlantars:t([c=>c.includes("plantars")]),pnSensation:t([c=>c==="sensation"||c.includes("sensation")&&!c.includes("facial")]),pnCoordination:t([c=>c.includes("coordination")])}}),Xe=s=>{const t=s?.children??s?.child??s?.groupMembers??[];return Array.isArray(t)?t:[]},it=s=>s.flatMap(t=>Xe(t).map(r=>({zone:String(oe(r)??"").trim(),findings:Xe(r).map(u=>({title:F(u),value:String(oe(u)??"").trim()})).filter(u=>u.title&&u.value)}))).filter(t=>t.zone&&t.findings.length>0),yt=U(()=>{const s=D.value||[],t=r=>s.filter(u=>Xe(u).length>0&&r(G(F(u))));return{respiratory:it(t(r=>r.includes("lung position"))),abdomen:it(t(r=>r==="palpation"))}}),nt=U(()=>{const s=N.value?.["Review of Systems"]||[];return de(s)}),jt=U(()=>Et(nt.value)),at=s=>{const t=new Map;return s.forEach(r=>{const u=String(F(r));if(!u)return;const g=new Date(r?.obs_datetime||0).getTime(),m=t.get(u),b=m?new Date(m?.obs_datetime||0).getTime():-1;(!m||g>=b)&&t.set(u,r)}),Array.from(t.values())},$t=s=>[...s||[]].sort((t,r)=>new Date(r?.obs_datetime||0).getTime()-new Date(t?.obs_datetime||0).getTime()),Pt=s=>{const t=new Set;return(s||[]).filter(r=>{if(Xe(r).length>0)return!0;const u=`${F(r)}::${G(oe(r))}`;return t.has(u)?!1:(t.add(u),!0)})},B=(s,t=[])=>{const r={};for(const u of t)s[u]&&(r[u]=s[u]);return Object.entries(s).forEach(([u,g])=>{r[u]||(r[u]=g)}),r},a=U(()=>{const s={},t=pt(O.value);for(const r of t){const u=mt(r?.concept_name||r?.concept_id||"");s[u]||(s[u]=[]),s[u].push(r)}return B(s,["Presenting Complaints","Past Medical History","Past Surgical History","Family History","Social History","Allergies","Gynecological History","Review of Systems","Physical Examination","Working Differential Diagnosis","Investigations","Initial Management","Other"])}),N=U(()=>{const s={},t=pt(D.value);for(const r of t){const u=Zi(r?.concept_name||r?.concept_id||"");s[u]||(s[u]=[]),s[u].push(r)}return B(s,Xi)}),Y=U(()=>{const s={};for(const t of M.value){const r=wt(t?.concept_name||t?.concept_id||"");s[r]||(s[r]=[]),s[r].push(t)}return B(s,["Complaints","Obstetric And Gynaecology History","Medical History","Habits","Vital Signs","General Examination","Impression","Plan"])}),v=async()=>{ee.value=!0;try{const t=(await se(k.SURGICAL_NOTES_TEMPLATE)).flatMap(m=>m.obs||[]),r=t.map(m=>H.toStandardHisFormat(m?.obs_datetime)).filter(Boolean).sort().pop(),u=r?t.filter(m=>H.toStandardHisFormat(m?.obs_datetime)===r):[],g=await je(u);O.value=at(g)}catch(s){console.error("Failed to load surgical notes records:",s),O.value=[]}finally{ee.value=!1}},f=async()=>{_e.value=!0;try{const t=(await se(k.MEDICAL_IN_PATIENT)).flatMap(u=>u.obs||[]),r=await je($t(t));D.value=Pt(r)}catch(s){console.error("Failed to load medical inpatient records:",s),D.value=[]}finally{_e.value=!1}},le=async()=>{ce.value=!0;try{const t=(await se(k.GYNEACOLOGY_WARD)).flatMap(m=>m.obs||[]),r=t.map(m=>H.toStandardHisFormat(m?.obs_datetime)).filter(Boolean).sort().pop(),u=r?t.filter(m=>H.toStandardHisFormat(m?.obs_datetime)===r):[],g=await je(u);M.value=at(g)}catch(s){console.error("Failed to load gyneacology ward records:",s),M.value=[]}finally{ce.value=!1}},Ce={all:"Clinical Notes",surgical:"Surgical Notes",gyneacology:"Gyneacology Ward",medical:"Medical Inpatient"},Ut=async()=>{await Ts(),await new Promise(s=>{if(typeof window>"u"||!window.requestAnimationFrame){s();return}window.requestAnimationFrame(()=>window.requestAnimationFrame(()=>s()))})},is=s=>s.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;"),ns=()=>{const s=window.open("","_blank","width=900,height=1000");return s?(s.document.open(),s.document.write("<!doctype html><html><head><title>Preparing clinical notes...</title></head><body>Preparing clinical notes...</body></html>"),s.document.close(),s):(et("Please allow pop-ups to download clinical notes."),null)},as=s=>{s.querySelectorAll("button, .clinical-notes-actions, .navigation-arrows, .scroll-indicator, .menu-trigger, .expand-icon, .refresh-btn, .actions, .demographics-actions, .three-dot-menu, .patient-card-menu, ion-icon, ion-button").forEach(t=>t.remove()),s.querySelectorAll(".apexcharts-toolbar, .apexcharts-menu, .apexcharts-zoom-icon, .apexcharts-zoomin-icon, .apexcharts-zoomout-icon, .apexcharts-pan-icon, .apexcharts-reset-icon, .apexcharts-menu-icon").forEach(t=>t.remove()),s.querySelectorAll(".apexcharts-legend").forEach(t=>t.remove())},Ds=()=>{const s=document.querySelector(".clinical-notes-section"),t=s?.querySelector(".clinical-notes-demographics")?.cloneNode(!0),r=s?.querySelector(".clinical-notes-list")?.cloneNode(!0);if(t&&as(t),r&&as(r),!r)return"";const u=Ce[o.value],g=!!r.querySelector(".clinical-notes-list-header");return`
            <main class="clinical-notes-print-document">
                ${t?`<section class="clinical-notes-print-demographics">${t.innerHTML}</section>`:""}
                ${g?"":`<h1 class="notes-print-title">${is(u)}</h1>`}
                ${r.outerHTML}
            </main>
        `},Hs=(s,t)=>`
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
`,os=async s=>{await Ut();const t=Ds();if(!t.trim()){s.close(),et("No clinical notes content available to download.");return}const r=Ce[o.value];s.document.open(),s.document.write(Hs(t,r)),s.document.close()},Wt=async()=>{const s=ns();s&&await os(s)},Fs=async()=>{if(!X.value.length){et("No clinical notes records available to download.");return}const s=ns();if(!s)return;const t={...Ee.value};Ee.value=X.value.reduce((r,u)=>(r[u.id]=!0,r),{...Ee.value});try{await Ut(),typeof window<"u"&&window.dispatchEvent(new Event("resize")),await Ut(),await os(s)}finally{Ee.value=t}},Bs=async()=>{if(o.value==="all"){await Fs();return}if(o.value==="surgical"){if(!O.value.length){et("No surgical notes records available to download.");return}await Wt();return}if(o.value==="medical"){if(!D.value.length){et("No medical inpatient records available to download.");return}await Wt();return}if(o.value==="gyneacology"){if(!M.value.length){et("No gyneacology ward records available to download.");return}await Wt();return}et("Please select Surgical Notes, Gyneacology, Medical Inpatient, or All to download.")},G=s=>String(s??"").trim().toLowerCase(),se=async s=>{const t=await Ot.getObsByEncounterId(s),r=p.programFilter?t.map(g=>({...g,obs:(g?.obs||[]).filter(m=>p.programFilter(Number(m?.program_id)))})).filter(g=>g.obs.length>0):t,u=ss();return u.hasSelection?r.map(g=>({...g,obs:(g?.obs||[]).filter(m=>u.matchesObs(m))})).filter(g=>(g?.obs||[]).length>0):r},ne=s=>{if(!Array.isArray(s)||s.length===0)return null;const t=r=>{const u=r?.encounter_datetime;if(u){const m=new Date(u).getTime();if(Number.isFinite(m))return m}const g=(r?.obs||[]).map(m=>new Date(m?.obs_datetime||0).getTime()).filter(m=>Number.isFinite(m)&&m>0);return g.length?Math.max(...g):-1};return s.reduce((r,u)=>t(u)>t(r)?u:r,s[0])},Ie=s=>{const t=new Date(s);if(!Number.isFinite(t.getTime()))return"";const r=t.toLocaleDateString("en-US",{month:"long",day:"numeric",year:"numeric"}),u=t.toLocaleTimeString("en-US",{hour:"numeric",minute:"2-digit",second:"2-digit",hour12:!0});return`${r} at ${u}`},Ae=async s=>{const t=Number(s);if(!Number.isFinite(t)||t<=0)return"Unknown";if(Ue.has(t))return Ue.get(t);try{const r=await Ui.getUserByID(t),u=r?.name||r?.username||`User #${t}`;return Ue.set(t,u),u}catch{const u=`User #${t}`;return Ue.set(t,u),u}},W=(s,t)=>{const r=(s||[]).find(u=>t(G(F(u))));return r?String(oe(r)??"").trim():""},Vs=s=>s?.value_coded??s?.valueCoded??s?.answer_concept_id??s?.value?.concept_id??s?.value?.conceptId??s?.value?.concept?.concept_id??s?.value?.concept?.id,ht=s=>s?Ot.flattenObservationTree(Array.isArray(s?.obs)?s.obs:[]):[],ls=s=>{const t=s?.encounter_datetime||s?.obs?.[0]?.obs_datetime;if(!t)return"";try{return H.toStandardHisFormat(t)}catch{return""}},Yt=(s,t)=>{const r=Array.isArray(s)?s.filter(Boolean):[],u=t?r.filter(g=>ls(g)===t):[];return ne(u.length?u:r)},qt=s=>{const t=s?.obs||s?.children||s?.child||s?.groupMembers||[];return Array.isArray(t)?t:[]},rs=s=>s.includes("workstation")||s==="location"||s.includes("patient care area")||s.includes("triage result")||s.includes("triage category"),zs=s=>/\b(hour|hours|day|days|week|weeks|month|months|year|years|minute|minutes)\b/i.test(s),Ct=s=>/^\d+(\.\d+)?$/.test(s.trim()),cs=async s=>{const t=String(s??"").trim(),r=Number(t);if(!t||!Number.isFinite(r)||r<=0)return"";if(Fe.has(r))return Fe.get(r)||"";try{const u=String(await ft.getConceptName(r)||"").trim();return Fe.set(r,u),u}catch{return Fe.set(r,""),""}},ds=async s=>{const t=String(s??"").trim();return!t||!Ct(t)?t:await cs(t)||t},Gs=(s,t)=>{const r=String(s??"").trim(),u=String(t??"").trim();return r?u&&r.toLowerCase().includes(u.toLowerCase())?r:u?`${r} ${u}`:r:""},us=s=>!s||Ct(s)||rs(s)||s==="presenting complaints"||s==="presenting complaint"||s.includes("duration")||s.includes("workstation"),js=async s=>{const t=Array.isArray(s?.obs)?s.obs:[],r=[],u=async m=>{const b=String(await ds(F(m))).trim(),w=G(b),h=String(oe(m)??"").trim().split(" - ")[0].trim(),_=Vs(m),y=h&&Ct(h)&&await cs(_??h)||h;return!y||zs(y)||Ct(y)?us(w)?"":b:y},g=m=>{const b=String(m??"").trim();b&&!r.includes(b)&&r.push(b)};for(const m of t){const b=G(await ds(F(m)));if(!b||rs(b))continue;const w=r.length;(await Promise.all(qt(m).map(u))).filter(Boolean).forEach(g),r.length===w&&g(await u(m))}return r.length||(await Promise.all(ht(s).map(u))).filter(Boolean).forEach(g),r.length?r.map((m,b)=>`(${b+1}). ${m}`).join(", "):"N/A"},Us=(s,t)=>{const r=W(s,E=>E.includes("temperature")),u=W(s,E=>E==="pulse"||E.includes("pulse rate")),g=W(s,E=>E.includes("heart rate")),m=W(s,E=>E.includes("systolic")),b=W(s,E=>E.includes("diastolic")),w=W(s,E=>E.includes("respiratory")),A=(s||[]).find(E=>/(?:oxygen saturation|spo2|sao2)/.test(G(F(E)))),h=A?String(oe(A)??"").trim():"",_=Lt(A),y=W(s,E=>E.includes("glucose")&&!E.includes("unit")),S=W(s,E=>E.includes("glucose")&&E.includes("unit"))||(y?"mmol/l":""),T=W(s,E=>E==="avpu"||E.includes("avpu"))||W(t,E=>E==="avpu"||E.includes("avpu")||E.includes("level of consciousness")),c=[];return r&&c.push(`Temperature: ${r} °C`),u&&c.push(`Pulse: ${u} bpm`),g&&c.push(`Heart: ${g} bpm`),(m||b)&&c.push(`BP: ${m||"-"}${b?`/${b}`:""} mmHg`),w&&c.push(`Respiratory: ${w} breaths/min`),h&&c.push(`Oxygen: ${h}${/%\s*$/.test(h)?"":"%"}${_?` (${_==="Yes"?"on oxygen":"room air"})`:""}`),y&&c.push(`Glucose: ${Gs(y,S)}`),T&&c.push(`AVPU: ${T}`),c.length?c.join(" "):"N/A"},ms=(s,t)=>s?.obs_datetime||s?.obsDatetime||s?.date_created||t,Ws=s=>{const t=H.toStandardHisDisplayFormat(s),r=H.toStandardHisTimeFormat(s);return[t,r].filter(Boolean).join(" ")},Ys=s=>{const t=String(oe(s)??"").trim(),r=Number.parseFloat(t);return Number.isFinite(r)?r:null},qs=async s=>{const t={systolic:[],diastolic:[],temperature:[],heartRate:[],respiratoryRate:[],oxygenSaturation:[],glucose:[],peakExpiratoryFlowRate:[],urineDipstickKetones:[]};for(const u of s||[]){const m=(Array.isArray(u?.obs)?u.obs:[]).filter(b=>G(F(b))==="triage result"&&qt(b).length>0);for(const b of m){const w=Ot.flattenObservationTree(qt(b)),A=ms(b,u?.encounter_datetime);for(const h of w){const _=G(F(h)),y=Ys(h);if(y===null)continue;const S=ms(h,A),T=S?Ws(S):"";T&&(_.includes("systolic")?t.systolic.push({x:T,y}):_.includes("diastolic")?t.diastolic.push({x:T,y}):_.includes("temperature")?t.temperature.push({x:T,y}):_.includes("heart rate")?t.heartRate.push({x:T,y}):_.includes("respiratory")?t.respiratoryRate.push({x:T,y}):_.includes("oxygen")||_.includes("spo2")||_.includes("sao2")?t.oxygenSaturation.push({x:T,y}):_.includes("glucose")?t.glucose.push({x:T,y}):_.includes("peak expiratory")?t.peakExpiratoryFlowRate.push({x:T,y}):_.includes("urine")&&_.includes("ketone")&&t.urineDipstickKetones.push({x:T,y}))}}}return Object.values(t).some(u=>u.length>0)?{charts:[{key:"bloodPressure",title:"Blood Pressure (BP)",series:[{name:"Systolic",data:t.systolic},{name:"Diastolic",data:t.diastolic}],colors:["#2563eb","#e11d48"]},{key:"temperature",title:"Temperature (°C)",series:[{name:"Temperature",data:t.temperature}],colors:["#8b5cf6"]},{key:"heartRate",title:"Heart Rate (bpm)",series:[{name:"Heart Rate",data:t.heartRate}],colors:["#14b8a6"]},{key:"respiratoryRate",title:"Respiratory Rate (breaths/min)",series:[{name:"Respiratory Rate",data:t.respiratoryRate}],colors:["#db2777"]},{key:"oxygenSaturation",title:"Oxygen Saturation (O₂ Sat)",series:[{name:"Oxygen Saturation",data:t.oxygenSaturation}],colors:["#f59e0b"]},{key:"glucose",title:"Glucose (mmol/L)",series:[{name:"Glucose",data:t.glucose}],colors:["#0891b2"]},{key:"peakExpiratoryFlowRate",title:"Peak Expiratory Flow Rate (L/min)",series:[{name:"PEFR",data:t.peakExpiratoryFlowRate}],colors:["#16a34a"]},{key:"urineDipstickKetones",title:"Urine Dipstick Ketones",series:[{name:"Ketones",data:t.urineDipstickKetones}],colors:["#7c3aed"]}]}:null},Ks=async()=>{ve.value=!0,Se.value=null;try{const s=await se(k.VITALS);Se.value=await qs(s||[])}catch(s){console.error("Failed to load monitoring chart records:",s),Se.value=null}finally{ve.value=!1}},Zs=[me.phala,me.water,me.oralFluids,me.ivFluids],Xs=[me.urineVolume,me.urineAppearance,me.vomitVolume,me.vomitColour],Js=[me.bristolType,me.stoolColour,me.sampleSent,me.labPanel],Kt=(s,t)=>t.map(r=>{const u=(s||[]).filter(m=>G(F(m))===G(r)),g=bt(u.map(m=>oe(m)));return g.length===0?null:{title:r,value:g.join(", ")}}).filter(Boolean),ps=s=>s.reduce((t,r)=>{const u=Number.parseFloat(String(r.value));return Number.isFinite(u)?t+u:t},0),Qs=async s=>{const t=(s||[]).filter(Boolean).map(r=>{const u=ht(r),g=W(u,c=>c===G(me.entryDate)),m=W(u,c=>c===G(me.entryTime)),b=Kt(u,Zs),w=Kt(u,Xs),A=Kt(u,Js),h=W(u,c=>c===G(me.comments)),_=ps(b),y=ps(w.filter(c=>[me.urineVolume,me.vomitVolume].includes(c.title))),S=_-y,T=new Date(r?.encounter_datetime||r?.obs?.[0]?.obs_datetime||0).getTime();return{id:r?.encounter_id||r?.encounterId||`${g}-${m}-${T}`,entryDate:g||H.toStandardHisDisplayFormat(r?.encounter_datetime||r?.obs?.[0]?.obs_datetime),entryTime:m||H.toStandardHisTimeFormat(r?.encounter_datetime||r?.obs?.[0]?.obs_datetime),intake:b,output:w,stool:A,comments:h,totalIntake:_,totalOutput:y,balance:S,balanceLabel:`${S>0?"+":""}${S} mL`,createdAt:T}}).filter(r=>r.intake.length||r.output.length||r.stool.length||r.comments).sort((r,u)=>u.createdAt-r.createdAt);return t.length?{entries:t}:null},ei=async()=>{Be.value=!0,$e.value=null;try{const s=await se(k.FLUID_BALANCE_AND_STOOL_MONITORING);$e.value=await Qs(s||[])}catch(s){console.error("Failed to load fluid balance and stool monitoring records:",s),$e.value=null}finally{Be.value=!1}},ti=async()=>{Ne.value=!0,re.value=null;try{const[s,t,r,u,g]=await Promise.all([se(k.TRIAGE_RESULT),se(k.TRIAGE_PRESENTING_COMPLAINTS),se(k.PRESENTING_COMPLAINTS),se(k.VITALS),se(k.CONSCIOUSNESS)]),m=[...t||[],...r||[]],b=ne(s||[]),w=ne([ne(m),ne(u||[]),ne(g||[])].filter(Boolean)),A=b||w;if(!A)return;const h=ls(A),_=Yt(m,h),y=Yt(u||[],h),S=Yt(g||[],h),T=ht(b),c=ht(y),E=ht(S),K=await js(_),ue=Us(c,E),J=W(T,fe=>fe.includes("triage")&&(fe.includes("category")||fe.includes("result")||fe.includes("cat")))||"N/A",Q=W(T,fe=>fe.includes("patient care area"))||W(T,fe=>fe==="location")||"N/A",we=b?.provider_id||b?.provider?.id||b?.creator||A?.provider_id||A?.provider?.id||A?.creator,L=await Ae(we),P=Ie(b?.encounter_datetime||A?.encounter_datetime||A?.obs?.[0]?.obs_datetime),Te=P?`created by ${L} on ${P}.`:`created by ${L}.`;re.value={presentingComplaints:K,vitalSigns:ue,triageCategory:J,patientCareArea:Q,createdByLine:Te}}catch(s){console.error("Failed to load triage information:",s),re.value=null}finally{Ne.value=!1}},bt=s=>{const t=(s||[]).map(r=>String(r??"").trim()).filter(Boolean);return Array.from(new Set(t))},de=(s,t)=>{const r=t?.flattenChildren?Ot.flattenObservationTree(s||[]):s||[];return at(r).map(g=>{const m=String(F(g)||"").trim()||"Observation";let b=String(oe(g)??"").trim();if(!b)return null;const w=Lt(g);return w&&/(?:oxygen saturation|spo2|sao2)/.test(G(m))&&(b=`${b}${/%\s*$/.test(b)?"":"%"} (${w==="Yes"?"on oxygen":"room air"})`),{title:m,value:b}}).filter(Boolean)},si=async()=>{he.value=!0,be.value=null;try{const s=[k.AIRWAY_ASSESSMENT,k.BREATHING_ASSESSMENT,k.CIRCULATION_ASSESSMENT,k.DISABILITY_ASSESSMENT,k.EXPOSURE_ASSESSMENT],t=await Promise.all(s.map(y=>se(y))),r=new Map(s.map((y,S)=>[y,t[S]||[]])),u=t.flat(),g=ne(u);if(!g)return;const m=H.toStandardHisFormat(g?.encounter_datetime)||"",b=[{id:k.AIRWAY_ASSESSMENT,title:"Airway"},{id:k.BREATHING_ASSESSMENT,title:"Breathing"},{id:k.CIRCULATION_ASSESSMENT,title:"Circulation"},{id:k.DISABILITY_ASSESSMENT,title:"Disability"},{id:k.EXPOSURE_ASSESSMENT,title:"Exposure"}],w={};for(const y of b){const S=r.get(y.id)||[],c=(m?S.filter(K=>H.toStandardHisFormat(K?.encounter_datetime)===m):S).flatMap(K=>K?.obs||[]),E=de(c);E.length&&(w[y.title]=E)}const A=await Ae(g?.provider_id),h=Ie(g?.encounter_datetime),_=h?`created by ${A} on ${h}.`:`created by ${A}.`;be.value={sections:w,createdByLine:_}}catch(s){console.error("Failed to load primary survey:",s),be.value=null}finally{he.value=!1}},ii=async()=>{Ve.value=!0,Oe.value=null;try{const s=[k.ALLERGIES,k.REVIEW_OF_SYSTEMS,k.MEDICAL_HISTORY,k.OBSTETRIC_HISTORY,k.SUMMARY_ASSESSMENT,k.PRESCRIPTION,k.PRESENTING_COMPLAINTS,k.TRIAGE_PRESENTING_COMPLAINTS],t=await Promise.all(s.map(J=>se(J))),r=new Map(s.map((J,Q)=>[J,t[Q]||[]])),u=t.flat(),g=ne(u);if(!g)return;const m=H.toStandardHisFormat(g?.encounter_datetime)||"",b=(J,Q)=>{if(!Q.length)return J;const we=Q.map(L=>L.toLowerCase());return J.filter(L=>{const P=(L.title||"").toLowerCase();return we.some(Te=>P.includes(Te))})},w=async(J,Q)=>{const we=m?J.filter(De=>H.toStandardHisFormat(De?.encounter_datetime)===m):J,L=ne(we),P=we.flatMap(De=>De?.obs||[]);let Te=de(P,{flattenChildren:Q?.flattenChildren});Q?.filterTitleIncludes?.length&&(Te=b(Te,Q.filterTitleIncludes));const fe=await Ae(L?.provider_id),ot=Ie(L?.encounter_datetime),Je=ot?`${fe} ${ot}`:fe;return{items:Te,createdByLine:Je?` ${Je}`:""}},A=await w([...r.get(k.PRESENTING_COMPLAINTS)||[],...r.get(k.TRIAGE_PRESENTING_COMPLAINTS)||[]],{flattenChildren:!0}),h=await w(r.get(k.ALLERGIES)||[]),_=await w(r.get(k.PRESCRIPTION)||[],{filterTitleIncludes:["medication history"]}),y=r.get(k.MEDICAL_HISTORY)||[],S=r.get(k.OBSTETRIC_HISTORY)||[],T=[...y,...S],c=await w(T),E=await w(r.get(k.REVIEW_OF_SYSTEMS)||[]),K=r.get(k.SUMMARY_ASSESSMENT)||[],ue=await w(K,{filterTitleIncludes:["last meal","meal"]});Oe.value={cards:{symptoms:A,events:E,allergies:h,medications:_,priorConditions:c,lastMeal:ue}}}catch(s){console.error("Failed to load SAMPLE history:",s),Oe.value=null}finally{Ve.value=!1}},ni=async()=>{We.value=!0,Pe.value=null;try{const s=[k.GENERAL_INFORMATION,k.HEAD_AND_NECK_ASSESSMENT,k.CHEST_ASSESSMENT,k.ABDOMEN_AND_PELVIS_ASSESSMENT,k.EXTREMITIES_ASSESSMENT,k.NEUROLOGICAL_EXAMINATION],t=await Promise.all(s.map(y=>se(y))),r=new Map(s.map((y,S)=>[y,t[S]||[]])),u=t.flat(),g=ne(u);if(!g)return;const m=H.toStandardHisFormat(g?.encounter_datetime)||"",b=[{id:k.GENERAL_INFORMATION,title:"General Information"},{id:k.HEAD_AND_NECK_ASSESSMENT,title:"Head and Neck"},{id:k.CHEST_ASSESSMENT,title:"Chest"},{id:k.ABDOMEN_AND_PELVIS_ASSESSMENT,title:"Abdomen and Pelvis"},{id:k.EXTREMITIES_ASSESSMENT,title:"Extremities"},{id:k.NEUROLOGICAL_EXAMINATION,title:"Neurological"}],w={};for(const y of b){const S=r.get(y.id)||[],c=(m?S.filter(K=>H.toStandardHisFormat(K?.encounter_datetime)===m):S).flatMap(K=>K?.obs||[]),E=de(c);E.length&&(w[y.title]=E)}const A=await Ae(g?.provider_id),h=Ie(g?.encounter_datetime),_=h?`created by ${A} on ${h}.`:`created by ${A}.`;Pe.value={sections:w,createdByLine:_}}catch(s){console.error("Failed to load secondary survey:",s),Pe.value=null}finally{We.value=!1}},ai=async()=>{ut.value=!0,Ye.value=null;try{const s=await se(k.OUTPATIENT_DIAGNOSIS),t=ne(s);if(!t)return;const r=H.toStandardHisFormat(t?.encounter_datetime)||"",g=(r?s.filter(y=>H.toStandardHisFormat(y?.encounter_datetime)===r):s).flatMap(y=>y?.obs||[]),m=await je(g),b={},w=de(m);w.length&&(b["Outpatient Diagnosis"]=w);const A=await Ae(t?.provider_id),h=Ie(t?.encounter_datetime),_=h?`created by ${A} on ${h}.`:`created by ${A}.`;Ye.value={sections:b,createdByLine:_}}catch(s){console.error("Failed to load diagnosis:",s),Ye.value=null}finally{ut.value=!1}},oi=async()=>{tt.value=!0,ze.value=null;try{const s=[k.BEDSIDE_INVESTIGATION_PLAN,k.LAB_ORDERS_PLAN],t=await Promise.all(s.map(h=>se(h))),r=new Map(s.map((h,_)=>[h,t[_]||[]])),u=t.flat(),g=ne(u);if(!g)return;const m=H.toStandardHisFormat(g?.encounter_datetime)||"",b=async h=>{const _=m?h.filter(ue=>H.toStandardHisFormat(ue?.encounter_datetime)===m):h,y=ne(_),S=_.flatMap(ue=>ue?.obs||[]),T=de(S),c=await Ae(y?.provider_id),E=Ie(y?.encounter_datetime),K=E?`${c} ${E}`:c;return{items:T,createdByLine:K?` ${K}`:""}},w=await b(r.get(k.LAB_ORDERS_PLAN)||[]),A=await b(r.get(k.BEDSIDE_INVESTIGATION_PLAN)||[]);ze.value={cards:{labOrdersPlan:w,bedsidePlan:A}}}catch(s){console.error("Failed to load laboratory / radiology findings:",s),ze.value=null}finally{tt.value=!1}},li=async()=>{te.value=!0,Ge.value=null;try{const s=[k.NON_PHARMACOLOGICAL,k.PATIENT_CARE_AREA,k.PRESCRIPTION],t=await Promise.all(s.map(_=>se(_))),r=new Map(s.map((_,y)=>[_,t[y]||[]])),u=t.flat(),g=ne(u);if(!g)return;const m=H.toStandardHisFormat(g?.encounter_datetime)||"",b=async(_,y)=>{const S=m?_.filter(Q=>H.toStandardHisFormat(Q?.encounter_datetime)===m):_,T=ne(S),c=S.flatMap(Q=>Q?.obs||[]);let E=de(c);if(y?.excludeTitleIncludes?.length){const Q=y.excludeTitleIncludes.map(we=>we.toLowerCase());E=E.filter(we=>{const L=(we.title||"").toLowerCase();return!Q.some(P=>L.includes(P))})}const K=await Ae(T?.provider_id),ue=Ie(T?.encounter_datetime),J=ue?`${K} ${ue}`:K;return{items:E,createdByLine:J?` ${J}`:""}},w=await b(r.get(k.NON_PHARMACOLOGICAL)||[]),A=await b(r.get(k.PATIENT_CARE_AREA)||[]),h=await b(r.get(k.PRESCRIPTION)||[],{excludeTitleIncludes:["medication history"]});Ge.value={cards:{nonPharmacological:w,patientCareArea:A,medications:h}}}catch(s){console.error("Failed to load patient management plan:",s),Ge.value=null}finally{te.value=!1}},ri=async s=>{const t=_=>_.flatMap(y=>y?.obs||[]).filter(y=>!y?.voided&&H.toStandardHisFormat(y?.obs_datetime)===s),[r,u]=(await Promise.all([se(k.PRESENTING_COMPLAINTS),se(k.ASSESSMENT)])).map(t),g=[],m=[];for(const _ of r.filter(y=>G(F(y))==="presenting complaint")){const y=(_?.children||_?.child||[])[0],S=y?F(y):await ft.getConceptName(Number(_?.value_coded))||String(_?.value_text||""),T=String(y?.value_text??"").trim();S&&m.push(T?`${S} (${T})`:S)}m.length&&g.push({title:"Presenting complaints",value:m.join(", ")});const b=W(r,_=>_==="history of presenting complaints");b&&g.push({title:"History of presenting complaints",value:b});const w=[{label:"Eye",concept:"eye opening response",weights:Ji,letter:"E"},{label:"Verbal",concept:"best verbal response",weights:Qi,letter:"V"},{label:"Motor",concept:"best motor response",weights:en,letter:"M"}],h=(await Promise.all(w.map(async _=>{const y=u.find(c=>G(F(c))===_.concept);if(!y)return null;const S=String(y?.value_text||await ft.getConceptName(Number(y?.value_coded))||"").trim(),T=Object.keys(_.weights).find(c=>G(c)===G(S));return{..._,answer:S,score:T?_.weights[T]:null}}))).filter(Boolean);if(h.length){const _=h.map(c=>`${c.label}: ${c.answer}`).join(", "),y=h.length===3&&h.every(c=>c.score!=null),S=y?h.reduce((c,E)=>c+E.score,0):null,T=y?` (${h.map(c=>`${c.letter}${c.score}`).join(" ")})`:"";g.push({title:"Glasgow Coma Scale",value:S!=null?`${S}/15${T} - ${_}`:_})}return g},ci=async s=>{const t=h=>G(F(h))==="notes",r=s.flatMap(h=>h?.obs||[]).filter(h=>!h?.voided),u=h=>new Date(h?.obs_datetime||0).getTime()||0,g=r.filter(h=>t(h)&&String(h?.value_text??"").trim()).sort((h,_)=>u(_)-u(h)).map(h=>({text:String(h.value_text).trim(),dateTime:Ie(h.obs_datetime),author:String(h?.provider_name??"").trim()})),m=r.filter(h=>!t(h));if(!m.length)return{sections:{},createdByLine:"",notes:g,rounds:[]};const b=async h=>{const _=m.filter(J=>H.toStandardHisFormat(J.obs_datetime)===h),y=_.reduce((J,Q)=>u(Q)>u(J)?Q:J),S={},T=h?await ri(h):[];T.length&&(S["Ward Round"]=T);const c=de(await je(_));c.length&&(S["Continuation Sheet"]=c);const E=y.provider_name||await Ae(y.provider_id),K=Ie(y.obs_datetime),ue=K?`created by ${E} on ${K}.`:`created by ${E}.`;return{dateTime:K,sections:S,createdByLine:ue,time:u(y)}},w=[...new Set(m.map(h=>H.toStandardHisFormat(h.obs_datetime)||""))],A=(await Promise.all(w.map(b))).sort((h,_)=>_.time-h.time);return{sections:A[0].sections,createdByLine:A[0].createdByLine,notes:g,rounds:A}},vs=async(s={})=>{Ke.value=!0,ge.value=null;try{const t=await se(k.CONTINUATION_SHEET);if(s.withWardRoundEntries){ge.value=await ci(t);return}const r=ne(t);if(!r)return;const u=H.toStandardHisFormat(r?.encounter_datetime)||"",g=u?t.filter(S=>H.toStandardHisFormat(S?.encounter_datetime)===u):t,m=await je(g.flatMap(S=>S?.obs||[])),b={},w=de(m);w.length&&(b["Continuation Sheet"]=w);const A=r?.obs?.[0],h=A?.provider_name||await Ae(r?.provider_id??A?.provider_id),_=Ie(r?.encounter_datetime||A?.encounter_datetime||A?.obs_datetime),y=_?`created by ${h} on ${_}.`:`created by ${h}.`;ge.value={sections:b,createdByLine:y}}catch(t){console.error("Failed to load continuation notes:",t),ge.value=null}finally{Ke.value=!1}},di=async()=>{xe.value=!0,Me.value=null;try{const s=[k.DISPOSITION,k.AWAITING_SPECIALTY],t=await Promise.all(s.map(L=>se(L))),r=new Map(s.map((L,P)=>[L,t[P]||[]])),u=t.flat(),g=ne(u);if(!g)return;const m=H.toStandardHisFormat(g?.encounter_datetime)||"",b=async L=>{const P=m?L.filter(rt=>H.toStandardHisFormat(rt?.encounter_datetime)===m):L,Te=ne(P),fe=P.flatMap(rt=>rt?.obs||[]),ot=de(fe),Je=await Ae(Te?.provider_id),De=Ie(Te?.encounter_datetime),lt=De?`${Je} ${De}`:Je;return{items:ot,createdByLine:lt?` ${lt}`:""}},w=L=>{const P=(L||"").toLowerCase().trim();return P?P.includes("admission")||P.includes("ward")||P.includes("bed number")||P.includes("reason for admission")||P.includes("speciality department")?"admission":P.includes("death")||P.includes("cause of death")||P.includes("mortuary")||P.includes("family informed")||P.includes("relationship to deceased")||P.includes("last office")||P.includes("nr10")?"death":P.includes("transfer out")||P.includes("referred out")||P.includes("referral type")||P.includes("facility name")||P.includes("reason for transfer")?"transfer_out":P.includes("discharge home")||P.includes("discharge plan")||P.includes("followup plan")||P.includes("home care")||P.includes("followup details")||P.includes("discharge notes")||P.includes("specialist clinic")?"discharge_home":P.includes("absconded")||P.includes("last seen location")||P.includes("time of absconding")||P.includes("date of absconding")?"absconded":P.includes("refused hospital treatment")||P.includes("reason for refusal")||P.includes("plans to return")||P.includes("date of refusal")||P.includes("witness name")?"refused_treatment":"other":"other"},A=[{key:"admission",title:"Admission"},{key:"death",title:"Death"},{key:"transfer_out",title:"Transfer Out"},{key:"discharge_home",title:"Discharge Home"},{key:"absconded",title:"Absconded"},{key:"refused_treatment",title:"Refused Treatment"},{key:"other",title:"Other Disposition"}],h=await b(r.get(k.AWAITING_SPECIALTY)||[]),_=r.get(k.DISPOSITION)||[],y=m?_.filter(L=>H.toStandardHisFormat(L?.encounter_datetime)===m):_,S=ne(y),T=y.flatMap(L=>L?.obs||[]),c=de(T),E={};for(const L of c){const P=w(L.title);E[P]||(E[P]=[]),E[P].push(L)}const K=await Ae(S?.provider_id),ue=Ie(S?.encounter_datetime),J=ue?`${K} ${ue}`:K,Q=J?` ${J}`:"",we=A.map(L=>({key:L.key,title:L.title,items:E[L.key]||[],createdByLine:(E[L.key]||[]).length?Q:""})).filter(L=>L.items.length>0);Me.value={cards:{awaitingSpecialty:h},otherCards:we}}catch(s){console.error("Failed to load disposition notes:",s),Me.value=null}finally{xe.value=!1}},gs=async()=>{Le.value=!0,q.value=null,ke.value=[];try{const[s,t,r]=await Promise.all([se(k.NURSING_CARE_NOTES),se(k.SOAPIER_PRESCRIPTION),se(k.SOAPIER_DISPENSING)]),u=ne(s);if(!u)return;const g=s.flatMap(y=>y?.obs||[]).filter(y=>G(F(y))===G(Wi)&&!y?.voided),m=g.filter(y=>!(Number(y?.obs_id)>0)).reverse(),b=g.filter(y=>Number(y?.obs_id)>0).sort((y,S)=>Number(S.obs_id)-Number(y.obs_id)),w=async y=>{const S=y?Yi(y):u?.obs||[],T=y?.obs_datetime||u?.encounter_datetime,c=H.toStandardHisFormat(T)||"",E=I=>{if(!Array.isArray(I)||I.length===0)return null;if(c){const ct=I.filter(yi=>H.toStandardHisFormat(yi?.encounter_datetime)===c);if(ct.length>0)return ne(ct)}return ne(I)},K=E(t),ue=E(r),J=K?.obs||[],Q=ue?.obs||[],we=W(S,I=>I==="subjective"||I.includes("subjective"))||"",L=W(S,I=>I==="objective"||I.includes("objective"))||"",P=W(S,I=>I==="assessment"||I.includes("assessment"))||"",Te=bt(await Promise.all(S.filter(I=>G(F(I))==="nursing diagnosis").map(async I=>{const ct=oe(I);return I?.value_coded==null||ct!==I.value_coded?ct:await ft.getConceptName(Number(I.value_coded))||ct}))).join(", "),fe=W(S,I=>I==="plan"||I.includes("plan"))||"",ot=W(S,I=>I==="evaluation"||I.includes("evaluation"))||"",Je=W(S,I=>I==="replan"||I.includes("replan"))||"",De=(S||[]).find(I=>/(?:oxygen saturation|spo2|sao2)/.test(G(F(I)))),lt=De?String(oe(De)??"").trim():"",rt=Lt(De),hs=W(S,I=>I.includes("systolic")),Zt=W(S,I=>I.includes("diastolic")),bs=W(S,I=>I.includes("respiratory rate")||I==="respiratory rate"||I.includes("respiratory")),fs=W(S,I=>I==="pulse"||I.includes("pulse rate")),_s=W(S,I=>I.includes("temperature")),Qe=[];if(lt&&Qe.push(`SPO2: ${lt}${/%\s*$/.test(lt)?"":"%"}${rt?` (${rt==="Yes"?"on oxygen":"room air"})`:""}`),hs||Zt){const I=`${hs||"-"}${Zt?`/${Zt}`:""}`;Qe.push(`BP: ${I} mmHg`)}bs&&Qe.push(`Respiratory: ${bs} breaths/min`),fs&&Qe.push(`Pulse: ${fs} bpm`),_s&&Qe.push(`Temperature: ${_s} °C`);const ui=Qe.length?Qe.join(" "):"N/A",ks=bt(Q.filter(I=>G(F(I))==="procedures").map(I=>oe(I))),Ss=bt(Q.filter(I=>G(F(I))==="supportive care").map(I=>oe(I))),Tt=[];ks.length&&Tt.push(`Procedures: ${ks.join(", ")}`),Ss.length&&Tt.push(`Supportive care: ${Ss.join(", ")}`);const mi=Tt.length?Tt.join(`
`):"N/A",xs=bt(J.filter(I=>G(F(I))==="drug given").map(I=>oe(I))),pi=xs.length?xs.join(", "):"N/A",ws=y?qi(y):"",Ns=y?ws===String(_t.getUserID()??"")&&_t.getUserFullName()?_t.getUserFullName():await Ae(ws):await Ae(u?.provider_id),Xt=Ie(T),vi=Xt?`created by ${Ns} on ${Xt}.`:`created by ${Ns}.`,gi=y&&Ki(y,_t.getUserID(),_t.getSessionDate())?Number(y.obs_id):null;return{subjective:we,objective:L,vitalSigns:ui,nursingDiagnoses:Te,assessment:P,plan:fe,evaluation:ot,replan:Je,nonPharmacological:mi,medications:pi,createdAt:Xt,createdByLine:vi,editableNoteId:gi}},A=[...m,...b],h=["subjective","objective","assessment","plan","evaluation","replan"];if(!A.length&&!(u?.obs||[]).some(y=>h.includes(G(F(y)))))return;const _=A.length?await Promise.all(A.map(w)):[await w(null)];ke.value=_,q.value=_[0]}catch(s){console.error("Failed to load SOAPIER notes:",s),q.value=null,ke.value=[]}finally{Le.value=!1}},ys=async s=>{o.value=s,s==="surgical"&&await v(),s==="medical"&&await f(),s==="gyneacology"&&await le(),s==="all"&&(await ti(),await gs(),await Ks(),await ei(),await si(),await ii(),await ni(),await ai(),await oi(),await li(),await vs(),await di())};return{clinicalNotesView:o,loadSoapierNotes:gs,loadContinuationNotes:vs,surgicalNotesRecords:O,gyneacologyRecords:M,medicalInpatientRecords:D,clinicalNotesLoading:ee,gyneacologyLoading:ce,medicalInpatientLoading:_e,expandedClinicalTiles:Ee,toggleClinicalTile:Dt,clinicalNotesAllLoading:Ht,refreshAllClinicalNotes:Ft,aetcClinicalTiles:X,triageSummary:re,soapierSummary:q,soapierSummaries:ke,monitoringChartSummary:Se,fluidBalanceSummary:$e,primarySurveySummary:be,sampleHistorySummary:Oe,secondarySurveySummary:Pe,diagnosisSummary:Ye,investigationPlanSummary:ze,patientManagementSummary:Ge,continuationSummary:ge,dispositionSummary:Me,surgicalNotesBySection:a,gyneacologyBySection:Y,medicalInpatientBySection:N,surgicalPhysicalExam:Nt,surgicalInitialManagement:Bt,surgicalPresenting:Vt,surgicalPastMedicalHistoryItems:zt,surgicalReviewOfSystemsItems:It,surgicalReviewOfSystemsCols:vt,surgicalPastSurgicalHistoryItems:Gt,surgicalFamilyHistoryItems:Ze,surgicalSocialHistoryItems:ae,surgicalGynecologicalHistoryItems:gt,medicalInpatientPresenting:st,medicalInpatientPhysicalExam:At,medicalInpatientExamZones:yt,medicalReviewOfSystemsItems:nt,medicalReviewOfSystemsCols:jt,getObsDisplayValue:oe,downloadClinicalNotesPdf:Bs,setClinicalNotesView:ys,loadMedicalInpatient:f}},il={class:"clinical-notes-section print-area"},nl={class:"clinical-notes-actions"},al={key:1,class:"clinical-notes-list"},ol={key:0,class:"clinical-notes-placeholder"},ll={key:1,class:"clinical-notes-placeholder"},rl={key:2,class:"clinical-notes-records surgical-notes-records"},cl={class:"clinical-notes-section-title"},dl={key:0,class:"clinical-notes-section-items"},ul={class:"pe-card"},ml={class:"pe-line"},pl={class:"pe-value"},vl={class:"pe-row4"},gl={class:"pe-line"},yl={class:"pe-value"},hl={class:"pe-line"},bl={class:"pe-value"},fl={class:"pe-line"},_l={class:"pe-value"},kl={class:"pe-line"},Sl={class:"pe-value"},xl={class:"pe-row3",style:{"margin-top":"10px"}},wl={class:"pe-line"},Nl={class:"pe-value"},El={class:"pe-line"},Il={class:"pe-value"},Al={class:"pe-line"},$l={class:"pe-value"},Pl={class:"pe-line",style:{"margin-top":"10px"}},Cl={class:"pe-value"},Tl={class:"pe-line"},Rl={class:"pe-value"},Ll={class:"pe-line"},Ol={class:"pe-value"},Ml={class:"pe-line"},Dl={class:"pe-value"},Hl={class:"pe-line"},Fl={class:"pe-value"},Bl={class:"pe-line"},Vl={class:"pe-value"},zl={class:"pe-table"},Gl={class:"pe-value"},jl={class:"pe-value"},Ul={class:"pe-value"},Wl={class:"pe-value"},Yl={class:"pe-value"},ql={class:"pe-value"},Kl={key:1,class:"clinical-notes-section-items"},Zl={class:"im-card"},Xl={class:"im-row3"},Jl={class:"im-line"},Ql={class:"im-value"},er={class:"im-line"},tr={class:"im-value"},sr={class:"im-line"},ir={class:"im-value"},nr={key:2,class:"clinical-notes-section-items"},ar={class:"pm-card"},or={class:"pc-block"},lr={class:"pc-line"},rr={class:"pc-value"},cr={class:"pc-line",style:{"margin-top":"10px"}},dr={class:"pc-value"},ur={key:3,class:"clinical-notes-section-items"},mr={class:"pm-card"},pr={class:"pm-list"},vr={class:"pm-label"},gr={class:"pm-value"},yr={key:0,class:"pm-empty"},hr={key:4,class:"clinical-notes-section-items"},br={class:"pm-card"},fr={class:"ros-grid"},_r={class:"ros-col"},kr={class:"ros-label"},Sr={class:"ros-value"},xr={class:"ros-col"},wr={class:"ros-label"},Nr={class:"ros-value"},Er={key:0,class:"pm-empty"},Ir={key:5,class:"clinical-notes-section-items"},Ar={class:"pm-card"},$r={class:"pm-list"},Pr={class:"pm-label"},Cr={class:"pm-value"},Tr={key:0,class:"pm-empty"},Rr={key:6,class:"clinical-notes-section-items"},Lr={class:"pm-card"},Or={class:"pm-list"},Mr={class:"pm-label"},Dr={class:"pm-value"},Hr={key:0,class:"pm-empty"},Fr={key:7,class:"clinical-notes-section-items"},Br={class:"pm-card"},Vr={class:"pm-list"},zr={class:"pm-label"},Gr={class:"pm-value"},jr={key:0,class:"pm-empty"},Ur={key:8,class:"clinical-notes-section-items"},Wr={class:"pm-card"},Yr={class:"pm-list"},qr={class:"pm-label"},Kr={class:"pm-value"},Zr={key:0,class:"pm-empty"},Xr={class:"surgical-record-label"},Jr={class:"surgical-record-value"},Qr={key:2,class:"clinical-notes-list"},ec={key:0,class:"clinical-notes-placeholder"},tc={key:1,class:"clinical-notes-placeholder"},sc={key:2,class:"clinical-notes-records gyne-notes-records"},ic={class:"clinical-notes-section-title"},nc={class:"gyne-record-label"},ac={class:"gyne-record-value"},oc={key:0,class:"clinical-notes-list"},lc={class:"clinical-notes-tab"},rc={class:"notes-header"},cc={key:0,class:"title"},dc={class:"subtitle"},uc={class:"actions"},mc={key:0,class:"skeleton-wrapper"},pc={key:1,class:"empty-state"},vc={class:"empty-icon-wrapper"},gc={key:2,class:"tiles-grid"},yc=["onClick"],hc={class:"tile-title-wrapper"},bc={class:"tile-title"},fc={key:0,class:"observation-list"},_c={class:"obs-concept"},kc={key:0,class:"obs-value"},Sc={key:1},xc={key:0,class:"no-observations"},wc={key:1,class:"triage-summary-list"},Nc={class:"triage-summary-row"},Ec={class:"triage-summary-content"},Ic={class:"triage-summary-row"},Ac={class:"triage-summary-content"},$c={class:"triage-summary-row"},Pc={class:"triage-summary-content"},Cc={class:"triage-summary-row"},Tc={class:"triage-summary-content"},Rc={class:"triage-summary-created"},Lc={key:2},Oc={key:3},Mc={key:0,class:"no-observations"},Dc={key:1,class:"monitoring-chart-grid"},Hc={class:"monitoring-chart-title"},Fc={key:0,class:"monitoring-chart-body"},Bc={key:1,class:"monitoring-chart-legend"},Vc={key:2,class:"monitoring-chart-empty"},zc={key:4},Gc={key:0,class:"no-observations"},jc={key:1,class:"fluid-balance-entry-grid"},Uc={class:"fluid-balance-card-header"},Wc={class:"fluid-balance-card-title"},Yc={class:"fluid-balance-card-subtitle"},qc={class:"fluid-balance-sections"},Kc={class:"fluid-balance-section"},Zc={class:"fluid-balance-list"},Xc={key:0,class:"fluid-balance-empty"},Jc={class:"fluid-balance-section"},Qc={class:"fluid-balance-list"},ed={key:0,class:"fluid-balance-empty"},td={class:"fluid-balance-section"},sd={class:"fluid-balance-list"},id={key:0,class:"fluid-balance-empty"},nd={class:"fluid-balance-section"},ad={class:"fluid-balance-list"},od={key:0},ld={key:5},rd={key:0,class:"no-observations"},cd={key:1},dd={class:"survey-print-grid survey-print-grid--primary"},ud={class:"clinical-notes-section-title",style:{"font-size":"var(--mahis-text-md)"}},md={class:"observation-list"},pd={class:"obs-concept"},vd={class:"obs-value"},gd={class:"tile-footer"},yd={key:6},hd={key:0,class:"no-observations"},bd={key:1,class:"sample-grid"},fd={class:"sample-card"},_d={class:"sample-list"},kd={class:"sample-label"},Sd={class:"sample-value"},xd={key:0,class:"sample-empty"},wd={class:"sample-footer"},Nd={class:"sample-card"},Ed={class:"sample-list"},Id={class:"sample-label"},Ad={class:"sample-value"},$d={key:0,class:"sample-empty"},Pd={class:"sample-footer"},Cd={class:"sample-card"},Td={class:"sample-list"},Rd={class:"sample-label"},Ld={class:"sample-value"},Od={key:0,class:"sample-empty"},Md={class:"sample-footer"},Dd={class:"sample-card"},Hd={class:"sample-list"},Fd={class:"sample-label"},Bd={class:"sample-value"},Vd={key:0,class:"sample-empty"},zd={class:"sample-footer"},Gd={class:"sample-card"},jd={class:"sample-list"},Ud={class:"sample-label"},Wd={class:"sample-value"},Yd={key:0,class:"sample-empty"},qd={class:"sample-footer"},Kd={class:"sample-card"},Zd={class:"sample-list"},Xd={class:"sample-label"},Jd={class:"sample-value"},Qd={key:0,class:"sample-empty"},eu={class:"sample-footer"},tu={key:7},su={key:0,class:"no-observations"},iu={key:1},nu={class:"survey-print-grid survey-print-grid--secondary"},au={class:"clinical-notes-section-title",style:{"font-size":"var(--mahis-text-md)"}},ou={class:"observation-list"},lu={class:"obs-concept"},ru={class:"obs-value"},cu={class:"tile-footer"},du={key:8},uu={key:0,class:"no-observations"},mu={key:1},pu={class:"clinical-notes-section-title",style:{"font-size":"var(--mahis-text-md)"}},vu={class:"observation-list"},gu={class:"obs-concept"},yu={class:"obs-value"},hu={class:"tile-footer"},bu={key:9},fu={key:0,class:"no-observations"},_u={key:1,class:"pm-grid"},ku={key:0,class:"pm-card"},Su={class:"pm-list"},xu={class:"pm-label"},wu={class:"pm-value"},Nu={class:"pm-footer"},Eu={key:1,class:"pm-card"},Iu={class:"pm-list"},Au={class:"pm-label"},$u={class:"pm-value"},Pu={class:"pm-footer"},Cu={key:2,class:"no-observations"},Tu={key:10},Ru={key:0,class:"no-observations"},Lu={key:1,class:"pm-grid"},Ou={class:"pm-card"},Mu={class:"pm-list"},Du={class:"pm-label"},Hu={class:"pm-value"},Fu={key:0,class:"pm-empty"},Bu={class:"pm-footer"},Vu={class:"pm-card"},zu={class:"pm-list"},Gu={class:"pm-label"},ju={class:"pm-value"},Uu={key:0,class:"pm-empty"},Wu={class:"pm-footer"},Yu={class:"pm-card"},qu={class:"pm-list"},Ku={class:"pm-label"},Zu={class:"pm-value"},Xu={key:0,class:"pm-empty"},Ju={class:"pm-footer"},Qu={key:11,class:"clinical-notes-list stacked-tile-section"},em={key:12},tm={key:0,class:"no-observations"},sm={key:1},im={class:"clinical-notes-section-title",style:{"font-size":"var(--mahis-text-md)"}},nm={class:"observation-list"},am={class:"obs-concept"},om={class:"obs-value"},lm={class:"tile-footer"},rm={key:13},cm={key:0,class:"no-observations"},dm={key:1,class:"pm-grid"},um={class:"pm-card"},mm={class:"pm-list"},pm={class:"pm-label"},vm={class:"pm-value"},gm={key:0,class:"pm-empty"},ym={class:"pm-footer"},hm={class:"pm-card-title"},bm={class:"pm-list"},fm={class:"pm-label"},_m={class:"pm-value"},km={key:0,class:"pm-empty"},Sm={class:"pm-footer"},xm={key:1,class:"clinical-notes-list"},wm={key:0,class:"clinical-notes-tab stacked-card"},Nm={class:"clinical-notes-list"},Em={key:1,class:"clinical-notes-tab stacked-card"},Im={class:"notes-accordion",open:""},Am={class:"notes-accordion-header"},$m={class:"notes-accordion-count"},Pm={class:"notes-accordion-body"},Cm={key:0,class:"clinical-notes-placeholder"},Tm={class:"note-card-title"},Rm={class:"note-card-grid"},Lm={class:"note-card-title"},Om={class:"note-card-body"},Mm={class:"tile-footer"},Dm={class:"notes-accordion",open:""},Hm={class:"notes-accordion-header"},Fm={class:"notes-accordion-count"},Bm={class:"notes-accordion-body"},Vm={key:0,class:"clinical-notes-placeholder"},zm={key:1,class:"note-card-grid"},Gm={class:"note-card-title"},jm={class:"note-card-body"},Um={key:0,class:"note-card-author"},Wm={key:2,class:"clinical-notes-tab stacked-card"},Ym={class:"notes-accordion",open:""},qm={class:"notes-accordion-header"},Km={class:"notes-accordion-count"},Zm={class:"notes-accordion-body"},Xm={class:"notes-accordion",open:""},Jm={class:"notes-accordion-body"},Qm={key:4,class:"clinical-notes-placeholder"},Ep=Mt({__name:"PatientClinicalNotes",props:{soapierEditRoute:{},stacked:{type:Boolean},extraTiles:{},ownProgramId:{},healthCardTitle:{},healthCardSubtitle:{}},setup(p){const z=p,ie=B=>H.toStandardHisDisplayFormat(B)||B,Z=R("health"),o=hi(),{patient:O}=bi(Os()),M=B=>B?.concept_name||B?.concept_id||"Observation",D=B=>["Complaints","Impression","Plan","Other"].includes(B),ee=B=>["Investigations","Working Differential Diagnosis","Other"].includes(B),ce=B=>(B?.series||[]).some(a=>Array.isArray(a?.data)&&a.data.length>0),_e=B=>(B?.series||[]).filter(a=>Array.isArray(a?.data)&&a.data.length>0).length>1,Ne=B=>({chart:{toolbar:{show:!0},zoom:{enabled:!0},animations:{enabled:!1},parentHeightOffset:0},colors:B?.colors||["#0ea5e9"],dataLabels:{enabled:!0},stroke:{curve:"smooth",width:3},markers:{size:4},grid:{borderColor:"#e5e7eb",strokeDashArray:0,padding:{left:8,right:12,top:0,bottom:0}},xaxis:{type:"category",labels:{show:!1,style:{fontSize:"10px",colors:"#64748b"}},tooltip:{enabled:!0}},yaxis:{labels:{style:{fontSize:"10px",colors:"#64748b"}}},legend:{show:!1},tooltip:{x:{show:!0}}}),{clinicalNotesView:re,loadSoapierNotes:Ue,loadContinuationNotes:Fe,loadMedicalInpatient:Le,surgicalNotesRecords:q,gyneacologyRecords:ke,medicalInpatientRecords:ve,clinicalNotesLoading:Se,gyneacologyLoading:Be,medicalInpatientLoading:$e,expandedClinicalTiles:he,toggleClinicalTile:be,clinicalNotesAllLoading:Ve,refreshAllClinicalNotes:Oe,aetcClinicalTiles:We,triageSummary:Pe,soapierSummary:ut,monitoringChartSummary:Ye,fluidBalanceSummary:tt,primarySurveySummary:ze,sampleHistorySummary:te,secondarySurveySummary:Ge,diagnosisSummary:Ke,investigationPlanSummary:ge,patientManagementSummary:xe,continuationSummary:Me,dispositionSummary:Ee,surgicalNotesBySection:Dt,gyneacologyBySection:Ht,medicalInpatientBySection:Ft,surgicalPhysicalExam:X,surgicalInitialManagement:mt,surgicalPresenting:wt,surgicalPastMedicalHistoryItems:F,surgicalReviewOfSystemsItems:Re,surgicalReviewOfSystemsCols:oe,surgicalPastSurgicalHistoryItems:je,surgicalFamilyHistoryItems:pt,surgicalSocialHistoryItems:V,surgicalGynecologicalHistoryItems:Nt,medicalInpatientPresenting:Bt,medicalInpatientPhysicalExam:Vt,medicalInpatientExamZones:zt,medicalReviewOfSystemsItems:Et,medicalReviewOfSystemsCols:It,getObsDisplayValue:vt,downloadClinicalNotesPdf:Gt,setClinicalNotesView:Ze}=Ps({programFilter:z.ownProgramId?B=>B!==z.ownProgramId:void 0}),ae=z.ownProgramId?Ps({programFilter:B=>B===z.ownProgramId}):null,gt=U(()=>ae?.soapierSummaries.value??[]),st=U(()=>ae?ae.continuationSummary.value:Me.value),At=U(()=>Object.keys(st.value?.sections||{}).length>0),Xe=U(()=>st.value?.rounds??(At.value?[st.value]:[])),it=U(()=>st.value?.notes||[]),yt=()=>{ae&&(ae.loadSoapierNotes(),ae.loadContinuationNotes({withWardRoundEntries:!0}),ae.loadMedicalInpatient())},nt=U(()=>({medicalInpatientLoading:$e.value,medicalInpatientRecords:ve.value,medicalInpatientBySection:Ft.value,medicalInpatientPresenting:Bt.value,medicalInpatientPhysicalExam:Vt.value,medicalInpatientExamZones:zt.value,medicalReviewOfSystemsItems:Et.value,medicalReviewOfSystemsCols:It.value,getObsDisplayValue:vt})),jt=U(()=>ae?{medicalInpatientLoading:ae.medicalInpatientLoading.value,medicalInpatientRecords:ae.medicalInpatientRecords.value,medicalInpatientBySection:ae.medicalInpatientBySection.value,medicalInpatientPresenting:ae.medicalInpatientPresenting.value,medicalInpatientPhysicalExam:ae.medicalInpatientPhysicalExam.value,medicalInpatientExamZones:ae.medicalInpatientExamZones.value,medicalReviewOfSystemsItems:ae.medicalReviewOfSystemsItems.value,medicalReviewOfSystemsCols:ae.medicalReviewOfSystemsCols.value,getObsDisplayValue:ae.getObsDisplayValue}:nt.value),at=U(()=>[...z.extraTiles||[],...z.stacked&&!ae?We.value.filter(B=>B.id!=="continuation"):We.value,...ae&&ve.value.length?[{id:"medical_inpatient",title:"Medical Inpatient",icon:Ls,color:"#006401"}]:[]]);Rs(()=>{Ze(re.value),z.stacked&&Le(),yt()});const $t=B=>{o.push({path:z.soapierEditRoute,query:{editNote:String(B)}})};Es(()=>O.value?.observations,()=>{re.value==="all"&&Ue(),z.stacked&&(Fe(),Le()),yt()});const Pt=ss();return Es(()=>[Pt.visitId,Pt.startDate],()=>{re.value==="all"&&Oe(),z.stacked&&(Fe(),Le()),yt()}),(B,a)=>(i(),n("div",il,[j(d(wi),{class:"clinical-notes-card"},{default:ye(()=>[j(d(fi),null,{default:ye(()=>[e("div",nl,[j(dt,{name:"Download PDF",fill:"solid",class:"clinical-notes-btn",onClick:d(Gt)},null,8,["onClick"]),p.stacked?C("",!0):(i(),n(x,{key:0},[j(dt,{name:"Surgical Notes",fill:"clear",class:"clinical-notes-btn",onClick:a[0]||(a[0]=N=>d(Ze)("surgical"))}),j(dt,{name:"Gyneacology",fill:"clear",class:"clinical-notes-btn",onClick:a[1]||(a[1]=N=>d(Ze)("gyneacology"))}),j(dt,{name:"Medical Inpatient",fill:"clear",class:"clinical-notes-btn",onClick:a[2]||(a[2]=N=>d(Ze)("medical"))}),j(dt,{name:"All",fill:"clear",class:"clinical-notes-btn",onClick:a[3]||(a[3]=N=>d(Ze)("all"))})],64))]),j(Vi,{class:"clinical-notes-demographics"}),p.stacked?(i(),qe(d(_i),{key:0,value:Z.value,scrollable:"",class:"stacked-tabs",onIonChange:a[4]||(a[4]=N=>Z.value=String(N.detail.value))},{default:ye(()=>[j(d(Rt),{value:"health"},{default:ye(()=>[j(d(kt),null,{default:ye(()=>[pe(l(p.healthCardTitle||"Clinical Health Card"),1)]),_:1})]),_:1}),j(d(Rt),{value:"admission"},{default:ye(()=>[j(d(kt),null,{default:ye(()=>[...a[6]||(a[6]=[pe("Medical Admission",-1)])]),_:1})]),_:1}),j(d(Rt),{value:"ward-rounds"},{default:ye(()=>[j(d(kt),null,{default:ye(()=>[...a[7]||(a[7]=[pe("Clinical Notes (IPD Ward Rounds)",-1)])]),_:1})]),_:1}),B.$slots.default?(i(),qe(d(Rt),{key:0,value:"nursing"},{default:ye(()=>[j(d(kt),null,{default:ye(()=>[...a[8]||(a[8]=[pe("Nursing Notes",-1)])]),_:1})]),_:1})):C("",!0)]),_:1},8,["value"])):C("",!0),d(re)==="surgical"?(i(),n("div",al,[a[56]||(a[56]=e("div",{class:"clinical-notes-list-header"},"Surgical Notes",-1)),d(Se)?(i(),n("div",ol,"Loading surgical notes...")):d(q).length===0?(i(),n("div",ll," No surgical notes found. ")):(i(),n("div",rl,[(i(!0),n(x,null,$(d(Dt),(N,Y)=>(i(),n("div",{key:Y,class:"clinical-notes-section-block surgical-section-block"},[e("div",cl,l(Y),1),Y==="Physical Examination"?(i(),n("div",dl,[e("div",ul,[a[30]||(a[30]=e("div",{class:"pe-title"},"Physical Examination",-1)),e("div",ml,[a[9]||(a[9]=e("span",{class:"pe-label"},"General Condition:",-1)),e("span",pl,l(d(X).generalCondition||"N/A"),1)]),a[31]||(a[31]=e("div",{class:"pe-subtitle"},"Vitals",-1)),e("div",vl,[e("div",gl,[a[10]||(a[10]=e("span",{class:"pe-label"},"Temperature:",-1)),e("span",yl,l(d(X).temperature||"N/A"),1)]),e("div",hl,[a[11]||(a[11]=e("span",{class:"pe-label"},"Pulse Rate:",-1)),e("span",bl,l(d(X).pulseRate||"N/A"),1)]),e("div",fl,[a[12]||(a[12]=e("span",{class:"pe-label"},"Blood Pressure:",-1)),e("span",_l,l(d(X).bloodPressure||"N/A"),1)]),e("div",kl,[a[13]||(a[13]=e("span",{class:"pe-label"},"Respiratory Rate:",-1)),e("span",Sl,l(d(X).respiratoryRate||"N/A"),1)])]),e("div",xl,[e("div",wl,[a[14]||(a[14]=e("span",{class:"pe-label"},"Eyes:",-1)),e("span",Nl,l(d(X).eyes||"N/A"),1)]),e("div",El,[a[15]||(a[15]=e("span",{class:"pe-label"},"Mouth:",-1)),e("span",Il,l(d(X).mouth||"N/A"),1)]),e("div",Al,[a[16]||(a[16]=e("span",{class:"pe-label"},"Neck:",-1)),e("span",$l,l(d(X).neck||"N/A"),1)])]),e("div",Pl,[a[17]||(a[17]=e("span",{class:"pe-label"},"Chest Examination:",-1)),e("span",Cl,l(d(X).chestExamination||"N/A"),1)]),e("div",Tl,[a[18]||(a[18]=e("span",{class:"pe-label"},"Endocrine Examination:",-1)),e("span",Rl,l(d(X).endocrineExamination||"N/A"),1)]),e("div",Ll,[a[19]||(a[19]=e("span",{class:"pe-label"},"Abdominal Examination:",-1)),e("span",Ol,l(d(X).abdominalExamination||"N/A"),1)]),a[32]||(a[32]=e("div",{class:"pe-divider"},null,-1)),a[33]||(a[33]=e("div",{class:"pe-subtitle"},"Glasgow Coma Scale (GCS)",-1)),e("div",Ml,[a[20]||(a[20]=e("span",{class:"pe-label"},"Motor Response:",-1)),e("span",Dl,l(d(X).motorResponse||"N/A"),1)]),e("div",Hl,[a[21]||(a[21]=e("span",{class:"pe-label"},"Verbal Response:",-1)),e("span",Fl,l(d(X).verbalResponse||"N/A"),1)]),e("div",Bl,[a[22]||(a[22]=e("span",{class:"pe-label"},"Eye Response:",-1)),e("span",Vl,l(d(X).eyeOpeningResponse||"N/A"),1)]),a[34]||(a[34]=e("div",{class:"pe-divider"},null,-1)),a[35]||(a[35]=e("div",{class:"pe-subtitle"},"Additional Examinations & Extremities",-1)),e("table",zl,[a[29]||(a[29]=e("thead",null,[e("tr",null,[e("th",null,"Additional Examinations"),e("th",null,"Extremities")])],-1)),e("tbody",null,[e("tr",null,[e("td",null,[a[23]||(a[23]=e("span",{class:"pe-label"},"Cranial Nerves:",-1)),e("span",Gl,l(d(X).cranialNerves||"N/A"),1)]),e("td",null,[a[24]||(a[24]=e("span",{class:"pe-label"},"Pulsations:",-1)),e("span",jl,l(d(X).pulsations||"N/A"),1)])]),e("tr",null,[e("td",null,[a[25]||(a[25]=e("span",{class:"pe-label"},"Gross Motor:",-1)),e("span",Ul,l(d(X).grossMotor||"N/A"),1)]),e("td",null,[a[26]||(a[26]=e("span",{class:"pe-label"},"Rectal Examination:",-1)),e("span",Wl,l(d(X).rectalExamination||"N/A"),1)])]),e("tr",null,[e("td",null,[a[27]||(a[27]=e("span",{class:"pe-label"},"Sensation:",-1)),e("span",Yl,l(d(X).sensation||"N/A"),1)]),e("td",null,[a[28]||(a[28]=e("span",{class:"pe-label"},"Extremities:",-1)),e("span",ql,l(d(X).extremities||"N/A"),1)])])])])])])):Y==="Initial Management"?(i(),n("div",Kl,[e("div",Zl,[a[39]||(a[39]=e("div",{class:"im-title"},"Initial Management",-1)),e("div",Xl,[e("div",Jl,[a[36]||(a[36]=e("span",{class:"im-label"},"Clerk Name:",-1)),e("span",Ql,l(d(mt).clerkName||"N/A"),1)]),e("div",er,[a[37]||(a[37]=e("span",{class:"im-label"},"Designation:",-1)),e("span",tr,l(d(mt).designation||"N/A"),1)]),e("div",sr,[a[38]||(a[38]=e("span",{class:"im-label"},"Signature:",-1)),e("span",ir,l(d(mt).signature||"N/A"),1)])])])])):Y==="Presenting Complaints"?(i(),n("div",nr,[e("div",ar,[a[42]||(a[42]=e("div",{class:"pm-card-title"},"Presenting Complaints",-1)),a[43]||(a[43]=e("div",{class:"pm-card-divider"},null,-1)),e("div",or,[e("div",lr,[a[40]||(a[40]=e("span",{class:"pc-label"},"Presenting Complaints:",-1)),e("span",rr,l(d(wt).complaints||"N/A"),1)]),e("div",cr,[a[41]||(a[41]=e("span",{class:"pc-label"},"Presenting History:",-1)),e("span",dr,l(d(wt).history||"N/A"),1)])])])])):Y==="Past Medical History"?(i(),n("div",ur,[e("div",mr,[a[44]||(a[44]=e("div",{class:"pm-card-title"},"Past Medical History",-1)),a[45]||(a[45]=e("div",{class:"pm-card-divider"},null,-1)),e("ul",pr,[(i(!0),n(x,null,$(d(F),(v,f)=>(i(),n("li",{key:f},[e("span",vr,l(v.title)+":",1),e("span",gr,l(v.value),1)]))),128)),d(F).length===0?(i(),n("li",yr,"No records.")):C("",!0)])])])):Y==="Review of Systems"?(i(),n("div",hr,[e("div",br,[a[46]||(a[46]=e("div",{class:"pm-card-title"},"Review of Systems",-1)),a[47]||(a[47]=e("div",{class:"pm-card-divider"},null,-1)),e("div",fr,[e("div",_r,[(i(!0),n(x,null,$(d(oe).left,(v,f)=>(i(),n("div",{key:`ros-l-${f}`,class:"ros-item"},[e("span",kr,l(v.title)+":",1),e("span",Sr,l(v.value),1)]))),128))]),e("div",xr,[(i(!0),n(x,null,$(d(oe).right,(v,f)=>(i(),n("div",{key:`ros-r-${f}`,class:"ros-item"},[e("span",wr,l(v.title)+":",1),e("span",Nr,l(v.value),1)]))),128))])]),d(Re).length===0?(i(),n("div",Er,"No records.")):C("",!0)])])):Y==="Past Surgical History"?(i(),n("div",Ir,[e("div",Ar,[a[48]||(a[48]=e("div",{class:"pm-card-title"},"Past Surgical History",-1)),a[49]||(a[49]=e("div",{class:"pm-card-divider"},null,-1)),e("ul",$r,[(i(!0),n(x,null,$(d(je),(v,f)=>(i(),n("li",{key:f},[e("span",Pr,l(v.title)+":",1),e("span",Cr,l(v.value),1)]))),128)),d(je).length===0?(i(),n("li",Tr,"No records.")):C("",!0)])])])):Y==="Family History"?(i(),n("div",Rr,[e("div",Lr,[a[50]||(a[50]=e("div",{class:"pm-card-title"},"Family History",-1)),a[51]||(a[51]=e("div",{class:"pm-card-divider"},null,-1)),e("ul",Or,[(i(!0),n(x,null,$(d(pt),(v,f)=>(i(),n("li",{key:f},[e("span",Mr,l(v.title)+":",1),e("span",Dr,l(v.value),1)]))),128)),d(pt).length===0?(i(),n("li",Hr,"No records.")):C("",!0)])])])):Y==="Social History"?(i(),n("div",Fr,[e("div",Br,[a[52]||(a[52]=e("div",{class:"pm-card-title"},"Social History",-1)),a[53]||(a[53]=e("div",{class:"pm-card-divider"},null,-1)),e("ul",Vr,[(i(!0),n(x,null,$(d(V),(v,f)=>(i(),n("li",{key:f},[e("span",zr,l(v.title)+":",1),e("span",Gr,l(v.value),1)]))),128)),d(V).length===0?(i(),n("li",jr,"No records.")):C("",!0)])])])):Y==="Gynecological History"?(i(),n("div",Ur,[e("div",Wr,[a[54]||(a[54]=e("div",{class:"pm-card-title"},"Gynecological History",-1)),a[55]||(a[55]=e("div",{class:"pm-card-divider"},null,-1)),e("ul",Yr,[(i(!0),n(x,null,$(d(Nt),(v,f)=>(i(),n("li",{key:f},[e("span",qr,l(v.title)+":",1),e("span",Kr,l(v.value),1)]))),128)),d(Nt).length===0?(i(),n("li",Zr," No records. ")):C("",!0)])])])):(i(),n("div",{key:9,class:He(["clinical-notes-section-items surgical-section-items",{"surgical-section-items--stacked":ee(Y)}])},[(i(!0),n(x,null,$(N,(v,f)=>(i(),n("div",{key:f,class:"surgical-record"},[e("span",Xr,l(M(v))+":",1),e("span",Jr,l(d(vt)(v)),1)]))),128))],2))]))),128))]))])):d(re)==="gyneacology"?(i(),n("div",Qr,[a[57]||(a[57]=e("div",{class:"clinical-notes-list-header"},"Gyneacology Ward",-1)),d(Be)?(i(),n("div",ec," Loading gyneacology ward records... ")):d(ke).length===0?(i(),n("div",tc," No gyneacology ward records found. ")):(i(),n("div",sc,[(i(!0),n(x,null,$(d(Ht),(N,Y)=>(i(),n("div",{key:Y,class:"clinical-notes-section-block gyne-section-block"},[e("div",ic,l(Y),1),e("div",{class:He(["clinical-notes-section-items gyne-section-items",{"gyne-section-items--wide":Y==="General Examination","gyne-section-items--stacked":D(Y)}])},[(i(!0),n(x,null,$(N,(v,f)=>(i(),n("div",{key:f,class:"gyne-record"},[e("span",nc,l(M(v))+":",1),e("span",ac,l(d(vt)(v)),1)]))),128))],2)]))),128))]))])):d(re)==="all"||d(re)==="medical"?(i(),n(x,{key:3},[d(re)==="all"&&(!p.stacked||Z.value==="health")?(i(),n("div",oc,[e("div",lc,[e("header",rc,[e("div",null,[p.stacked?C("",!0):(i(),n("h2",cc,"Clinical Health Card")),e("p",dc,l(p.healthCardSubtitle||"Complete timeline of patient's clinical review and outcomes."),1)]),e("div",uc,[j(d(ki),{fill:"clear",size:"small",class:"refresh-btn",disabled:d(Ve),onClick:d(Oe),title:"Refresh Health Card"},{default:ye(()=>[j(d(St),{icon:d(Hi),slot:"icon-only",class:He({"spin-anim":d(Ve)})},null,8,["icon","class"])]),_:1},8,["disabled","onClick"])])]),d(Ve)?(i(),n("div",mc,[(i(),n(x,null,$(3,N=>e("div",{class:"skeleton-card",key:"skel-"+N},[...a[58]||(a[58]=[e("div",{class:"skeleton-header"},[e("div",{class:"skeleton-icon shimmer"}),e("div",{class:"skeleton-text-wrapper"},[e("div",{class:"skeleton-title shimmer"}),e("div",{class:"skeleton-subtitle shimmer"})])],-1)])])),64))])):at.value.length?(i(),n("div",gc,[(i(!0),n(x,null,$(at.value,(N,Y)=>(i(),n("div",{key:N.id,class:He(["encounter-tile",{"is-expanded":d(he)[N.id]}]),onClick:v=>d(be)(N.id),style:xt({animationDelay:Y*.05+"s"})},[e("div",{class:He(["tile-header",{"header-expanded":d(he)[N.id]}])},[e("div",{class:"tile-icon-wrapper",style:xt({backgroundColor:d(he)[N.id]?N.color:N.color+"15",color:d(he)[N.id]?"#fff":N.color})},[j(d(St),{icon:N.icon,class:"tile-icon"},null,8,["icon"])],4),e("div",hc,[e("h4",bc,l(N.title),1)]),j(d(St),{icon:d(Fi),class:He(["expand-icon",{expanded:d(he)[N.id]}])},null,8,["icon","class"])],2),e("div",{class:He(["tile-body",{"body-expanded":d(he)[N.id]}])},[e("div",{class:"tile-body-inner",onClick:a[5]||(a[5]=Si(()=>{},["stop"]))},[N.entries?(i(),n("ul",fc,[(i(!0),n(x,null,$(N.entries,(v,f)=>(i(),n("li",{key:f,class:"observation-row"},[e("span",_c,l(v.value),1),v.date?(i(),n("span",kc,l(ie(v.date)),1)):C("",!0)]))),128))])):N.id==="triage"?(i(),n("div",Sc,[d(Pe)?(i(),n("div",wc,[e("div",Nc,[a[62]||(a[62]=e("span",{class:"triage-summary-letter"},"A.",-1)),e("p",Ec,[a[61]||(a[61]=e("strong",null,"Presenting Complaints:",-1)),e("span",null,l(d(Pe).presentingComplaints),1)])]),e("div",Ic,[a[64]||(a[64]=e("span",{class:"triage-summary-letter"},"B.",-1)),e("p",Ac,[a[63]||(a[63]=e("strong",null,"Vital Signs:",-1)),e("span",null,l(d(Pe).vitalSigns),1)])]),e("div",$c,[a[66]||(a[66]=e("span",{class:"triage-summary-letter"},"C.",-1)),e("p",Pc,[a[65]||(a[65]=e("strong",null,"Triage Category:",-1)),e("span",null,l(d(Pe).triageCategory),1)])]),e("div",Cc,[a[68]||(a[68]=e("span",{class:"triage-summary-letter"},"D.",-1)),e("p",Tc,[a[67]||(a[67]=e("strong",null,"Patient Care Area:",-1)),e("span",null,l(d(Pe).patientCareArea),1)])]),e("p",Rc,l(d(Pe).createdByLine),1)])):(i(),n("div",xc,"No triage information found."))])):N.id==="soapier"?(i(),n("div",Lc,[j(es,{"soapier-summary":d(ut),"soapier-edit-route":p.ownProgramId?void 0:p.soapierEditRoute,onEdit:$t},null,8,["soapier-summary","soapier-edit-route"])])):N.id==="monitoring_chart"?(i(),n("div",Oc,[d(Ye)?(i(),n("div",Dc,[(i(!0),n(x,null,$(d(Ye).charts,v=>(i(),n("div",{key:v.key,class:"monitoring-chart-card"},[e("div",Hc,l(v.title),1),a[69]||(a[69]=e("div",{class:"monitoring-chart-divider"},null,-1)),ce(v)?(i(),n("div",Fc,[d(he)[N.id]?(i(),qe(d(Pi),{key:`${N.id}-${v.key}`,width:"100%",height:"160",type:"line",options:Ne(v),series:v.series},null,8,["options","series"])):C("",!0)])):C("",!0),_e(v)?(i(),n("div",Bc,[(i(!0),n(x,null,$(v.series,(f,le)=>(i(),n("span",{key:`${v.key}-${f.name}`,class:"monitoring-chart-legend-item"},[e("span",{class:"monitoring-chart-legend-marker",style:xt({color:v.colors?.[le]||"#0ea5e9"}),"aria-hidden":"true"}," ● ",4),e("span",null,l(f.name),1)]))),128))])):C("",!0),ce(v)?C("",!0):(i(),n("div",Vc," No chartable records. "))]))),128))])):(i(),n("div",Mc," No monitoring chart records found. "))])):N.id==="fluid_balance"?(i(),n("div",zc,[d(tt)?(i(),n("div",jc,[(i(!0),n(x,null,$(d(tt).entries,v=>(i(),n("div",{key:v.id,class:"fluid-balance-card"},[e("div",Uc,[e("div",null,[e("div",Wc,l(v.entryDate||"Date not recorded"),1),e("div",Yc,l(v.entryTime||"Time not recorded"),1)]),e("div",{class:He(["fluid-balance-badge",{"fluid-balance-badge--alert":Math.abs(v.balance)>1e3}])},l(v.balanceLabel),3)]),e("div",qc,[e("div",Kc,[a[70]||(a[70]=e("div",{class:"fluid-balance-section-title"},"Intake",-1)),e("ul",Zc,[(i(!0),n(x,null,$(v.intake,f=>(i(),n("li",{key:`intake-${f.title}`},[e("span",null,l(f.title)+":",1),pe(" "+l(f.value),1)]))),128)),v.intake.length===0?(i(),n("li",Xc,"No intake recorded.")):C("",!0)])]),e("div",Jc,[a[71]||(a[71]=e("div",{class:"fluid-balance-section-title"},"Output",-1)),e("ul",Qc,[(i(!0),n(x,null,$(v.output,f=>(i(),n("li",{key:`output-${f.title}`},[e("span",null,l(f.title)+":",1),pe(" "+l(f.value),1)]))),128)),v.output.length===0?(i(),n("li",ed,"No output recorded.")):C("",!0)])]),e("div",td,[a[72]||(a[72]=e("div",{class:"fluid-balance-section-title"},"Stool / Lab",-1)),e("ul",sd,[(i(!0),n(x,null,$(v.stool,f=>(i(),n("li",{key:`stool-${f.title}`},[e("span",null,l(f.title)+":",1),pe(" "+l(f.value),1)]))),128)),v.stool.length===0?(i(),n("li",id,"No stool details recorded.")):C("",!0)])]),e("div",nd,[a[77]||(a[77]=e("div",{class:"fluid-balance-section-title"},"Summary",-1)),e("ul",ad,[e("li",null,[a[73]||(a[73]=e("span",null,"Total Intake:",-1)),pe(" "+l(v.totalIntake)+" mL",1)]),e("li",null,[a[74]||(a[74]=e("span",null,"Total Output:",-1)),pe(" "+l(v.totalOutput)+" mL",1)]),e("li",null,[a[75]||(a[75]=e("span",null,"24-hour Balance:",-1)),pe(" "+l(v.balanceLabel),1)]),v.comments?(i(),n("li",od,[a[76]||(a[76]=e("span",null,"Notes:",-1)),pe(" "+l(v.comments),1)])):C("",!0)])])])]))),128))])):(i(),n("div",Gc," No fluid balance and stool monitoring records found. "))])):N.id==="primary_survey"?(i(),n("div",ld,[d(ze)?(i(),n("div",cd,[e("div",dd,[(i(!0),n(x,null,$(d(ze).sections,(v,f)=>(i(),n("div",{key:f,class:"clinical-notes-section-block"},[e("div",ud,l(f),1),e("ul",md,[(i(!0),n(x,null,$(v,(le,Ce)=>(i(),n("li",{key:Ce,class:"observation-row"},[e("span",pd,l(le.title),1),e("span",vd,l(le.value),1)]))),128))])]))),128))]),e("div",gd,l(d(ze).createdByLine),1)])):(i(),n("div",rd," No primary survey records found. "))])):N.id==="sample_history"?(i(),n("div",yd,[d(te)?(i(),n("div",bd,[e("div",fd,[a[78]||(a[78]=e("div",{class:"sample-card-title"},"Symptoms - Presenting Complaints",-1)),a[79]||(a[79]=e("div",{class:"sample-card-divider"},null,-1)),e("ul",_d,[(i(!0),n(x,null,$(d(te).cards.symptoms.items,(v,f)=>(i(),n("li",{key:f},[e("span",kd,l(v.title)+":",1),e("span",Sd,l(v.value),1)]))),128)),d(te).cards.symptoms.items.length===0?(i(),n("li",xd," No records. ")):C("",!0)]),e("div",wd,l(d(te).cards.symptoms.createdByLine),1)]),e("div",Nd,[a[80]||(a[80]=e("div",{class:"sample-card-title"},"Events",-1)),a[81]||(a[81]=e("div",{class:"sample-card-divider"},null,-1)),e("ul",Ed,[(i(!0),n(x,null,$(d(te).cards.events.items,(v,f)=>(i(),n("li",{key:f},[e("span",Id,l(v.title)+":",1),e("span",Ad,l(v.value),1)]))),128)),d(te).cards.events.items.length===0?(i(),n("li",$d," No records. ")):C("",!0)]),e("div",Pd,l(d(te).cards.events.createdByLine),1)]),e("div",Cd,[a[82]||(a[82]=e("div",{class:"sample-card-title"},"Allergies",-1)),a[83]||(a[83]=e("div",{class:"sample-card-divider"},null,-1)),e("ul",Td,[(i(!0),n(x,null,$(d(te).cards.allergies.items,(v,f)=>(i(),n("li",{key:f},[e("span",Rd,l(v.title)+":",1),e("span",Ld,l(v.value),1)]))),128)),d(te).cards.allergies.items.length===0?(i(),n("li",Od," No records. ")):C("",!0)]),e("div",Md,l(d(te).cards.allergies.createdByLine),1)]),e("div",Dd,[a[84]||(a[84]=e("div",{class:"sample-card-title"},"Medications",-1)),a[85]||(a[85]=e("div",{class:"sample-card-divider"},null,-1)),e("ul",Hd,[(i(!0),n(x,null,$(d(te).cards.medications.items,(v,f)=>(i(),n("li",{key:f},[e("span",Fd,l(v.title)+":",1),e("span",Bd,l(v.value),1)]))),128)),d(te).cards.medications.items.length===0?(i(),n("li",Vd," No records. ")):C("",!0)]),e("div",zd,l(d(te).cards.medications.createdByLine),1)]),e("div",Gd,[a[86]||(a[86]=e("div",{class:"sample-card-title"},"Prior/Existing Conditions",-1)),a[87]||(a[87]=e("div",{class:"sample-card-divider"},null,-1)),e("ul",jd,[(i(!0),n(x,null,$(d(te).cards.priorConditions.items,(v,f)=>(i(),n("li",{key:f},[e("span",Ud,l(v.title)+":",1),e("span",Wd,l(v.value),1)]))),128)),d(te).cards.priorConditions.items.length===0?(i(),n("li",Yd," No records. ")):C("",!0)]),e("div",qd,l(d(te).cards.priorConditions.createdByLine),1)]),e("div",Kd,[a[88]||(a[88]=e("div",{class:"sample-card-title"},"Last Meal",-1)),a[89]||(a[89]=e("div",{class:"sample-card-divider"},null,-1)),e("ul",Zd,[(i(!0),n(x,null,$(d(te).cards.lastMeal.items,(v,f)=>(i(),n("li",{key:f},[e("span",Xd,l(v.title)+":",1),e("span",Jd,l(v.value),1)]))),128)),d(te).cards.lastMeal.items.length===0?(i(),n("li",Qd," No records. ")):C("",!0)]),e("div",eu,l(d(te).cards.lastMeal.createdByLine),1)])])):(i(),n("div",hd," No SAMPLE history records found. "))])):N.id==="secondary_survey"?(i(),n("div",tu,[d(Ge)?(i(),n("div",iu,[e("div",nu,[(i(!0),n(x,null,$(d(Ge).sections,(v,f)=>(i(),n("div",{key:f,class:"clinical-notes-section-block"},[e("div",au,l(f),1),e("ul",ou,[(i(!0),n(x,null,$(v,(le,Ce)=>(i(),n("li",{key:Ce,class:"observation-row"},[e("span",lu,l(le.title),1),e("span",ru,l(le.value),1)]))),128))])]))),128))]),e("div",cu,l(d(Ge).createdByLine),1)])):(i(),n("div",su," No secondary survey records found. "))])):N.id==="diagnosis"?(i(),n("div",du,[d(Ke)?(i(),n("div",mu,[(i(!0),n(x,null,$(d(Ke).sections,(v,f)=>(i(),n("div",{key:f,class:"clinical-notes-section-block"},[e("div",pu,l(f),1),e("ul",vu,[(i(!0),n(x,null,$(v,(le,Ce)=>(i(),n("li",{key:Ce,class:"observation-row"},[e("span",gu,l(le.title),1),e("span",yu,l(le.value),1)]))),128))])]))),128)),e("div",hu,l(d(Ke).createdByLine),1)])):(i(),n("div",uu," No diagnosis records found. "))])):N.id==="investigations"?(i(),n("div",bu,[j(zi,{record:d(O),"selected-visit-only":""},null,8,["record"]),d(ge)?(i(),n("div",_u,[d(ge).cards.labOrdersPlan.items.length?(i(),n("div",ku,[a[90]||(a[90]=e("div",{class:"pm-card-title"},"Lab Orders Plan",-1)),a[91]||(a[91]=e("div",{class:"pm-card-divider"},null,-1)),e("ul",Su,[(i(!0),n(x,null,$(d(ge).cards.labOrdersPlan.items,(v,f)=>(i(),n("li",{key:f},[e("span",xu,l(v.title)+":",1),e("span",wu,l(v.value),1)]))),128))]),e("div",Nu,l(d(ge).cards.labOrdersPlan.createdByLine),1)])):C("",!0),d(ge).cards.bedsidePlan.items.length?(i(),n("div",Eu,[a[92]||(a[92]=e("div",{class:"pm-card-title"},"Bedside Investigation Plan",-1)),a[93]||(a[93]=e("div",{class:"pm-card-divider"},null,-1)),e("ul",Iu,[(i(!0),n(x,null,$(d(ge).cards.bedsidePlan.items,(v,f)=>(i(),n("li",{key:f},[e("span",Au,l(v.title)+":",1),e("span",$u,l(v.value),1)]))),128))]),e("div",Pu,l(d(ge).cards.bedsidePlan.createdByLine),1)])):C("",!0),!d(ge).cards.labOrdersPlan.items.length&&!d(ge).cards.bedsidePlan.items.length?(i(),n("div",Cu," No findings recorded. ")):C("",!0)])):(i(),n("div",fu," No laboratory or bedside investigation plans recorded. "))])):N.id==="patient_management"?(i(),n("div",Tu,[d(xe)?(i(),n("div",Lu,[e("div",Ou,[a[94]||(a[94]=e("div",{class:"pm-card-title"},"Non‑Pharmacological",-1)),a[95]||(a[95]=e("div",{class:"pm-card-divider"},null,-1)),e("ul",Mu,[(i(!0),n(x,null,$(d(xe).cards.nonPharmacological.items,(v,f)=>(i(),n("li",{key:f},[e("span",Du,l(v.title)+":",1),e("span",Hu,l(v.value),1)]))),128)),d(xe).cards.nonPharmacological.items.length===0?(i(),n("li",Fu," No records. ")):C("",!0)]),e("div",Bu,l(d(xe).cards.nonPharmacological.createdByLine),1)]),e("div",Vu,[a[96]||(a[96]=e("div",{class:"pm-card-title"},"Patient Care Area",-1)),a[97]||(a[97]=e("div",{class:"pm-card-divider"},null,-1)),e("ul",zu,[(i(!0),n(x,null,$(d(xe).cards.patientCareArea.items,(v,f)=>(i(),n("li",{key:f},[e("span",Gu,l(v.title)+":",1),e("span",ju,l(v.value),1)]))),128)),d(xe).cards.patientCareArea.items.length===0?(i(),n("li",Uu," No records. ")):C("",!0)]),e("div",Wu,l(d(xe).cards.patientCareArea.createdByLine),1)]),e("div",Yu,[a[98]||(a[98]=e("div",{class:"pm-card-title"},"Medications",-1)),a[99]||(a[99]=e("div",{class:"pm-card-divider"},null,-1)),e("ul",qu,[(i(!0),n(x,null,$(d(xe).cards.medications.items,(v,f)=>(i(),n("li",{key:f},[e("span",Ku,l(v.title)+":",1),e("span",Zu,l(v.value),1)]))),128)),d(xe).cards.medications.items.length===0?(i(),n("li",Xu," No records. ")):C("",!0)]),e("div",Ju,l(d(xe).cards.medications.createdByLine),1)])])):(i(),n("div",Ru," No patient management plan records found. "))])):N.id==="medical_inpatient"?(i(),n("div",Qu,[j(Qt,xi({ref_for:!0},nt.value),null,16)])):N.id==="continuation"?(i(),n("div",em,[d(Me)?(i(),n("div",sm,[(i(!0),n(x,null,$(d(Me).sections,(v,f)=>(i(),n("div",{key:f,class:"clinical-notes-section-block"},[e("div",im,l(f),1),e("ul",nm,[(i(!0),n(x,null,$(v,(le,Ce)=>(i(),n("li",{key:Ce,class:"observation-row"},[e("span",am,l(le.title),1),e("span",om,l(le.value),1)]))),128))])]))),128)),e("div",lm,l(d(Me).createdByLine),1)])):(i(),n("div",tm," No continuation notes found. "))])):N.id==="disposition"?(i(),n("div",rm,[d(Ee)?(i(),n("div",dm,[e("div",um,[a[100]||(a[100]=e("div",{class:"pm-card-title"},"Awaiting Specialty",-1)),a[101]||(a[101]=e("div",{class:"pm-card-divider"},null,-1)),e("ul",mm,[(i(!0),n(x,null,$(d(Ee).cards.awaitingSpecialty.items,(v,f)=>(i(),n("li",{key:f},[e("span",pm,l(v.title)+":",1),e("span",vm,l(v.value),1)]))),128)),d(Ee).cards.awaitingSpecialty.items.length===0?(i(),n("li",gm," No records. ")):C("",!0)]),e("div",ym,l(d(Ee).cards.awaitingSpecialty.createdByLine),1)]),(i(!0),n(x,null,$(d(Ee).otherCards,v=>(i(),n("div",{key:v.key,class:"pm-card"},[e("div",hm,l(v.title),1),a[102]||(a[102]=e("div",{class:"pm-card-divider"},null,-1)),e("ul",bm,[(i(!0),n(x,null,$(v.items,(f,le)=>(i(),n("li",{key:le},[e("span",fm,l(f.title)+":",1),e("span",_m,l(f.value),1)]))),128)),v.items.length===0?(i(),n("li",km,"No records.")):C("",!0)]),e("div",Sm,l(v.createdByLine),1)]))),128))])):(i(),n("div",cm," No disposition notes found. "))])):C("",!0)])],2)],14,yc))),128))])):(i(),n("div",pc,[e("div",vc,[j(d(St),{icon:d(ts),class:"empty-icon"},null,8,["icon"])]),a[59]||(a[59]=e("h3",null,"No Clinical Records Found",-1)),a[60]||(a[60]=e("p",null,"The clinical review workflow has not been started or saved yet.",-1))]))])])):C("",!0),d(re)==="medical"&&!p.stacked?(i(),n("div",xm,[a[103]||(a[103]=e("div",{class:"clinical-notes-list-header"},"Medical Inpatient",-1)),j(Qt,Is(As(nt.value)),null,16)])):C("",!0),p.stacked?(i(),n(x,{key:2},[Z.value==="admission"?(i(),n("section",wm,[e("div",Nm,[j(Qt,Is(As(jt.value)),null,16)])])):C("",!0),Z.value==="ward-rounds"?(i(),n("section",Em,[e("details",Im,[e("summary",Am,[a[104]||(a[104]=pe(" Ward round ",-1)),e("span",$m,l(Xe.value.length),1)]),e("div",Pm,[At.value?(i(!0),n(x,{key:1},$(Xe.value,(N,Y)=>(i(),n("div",{key:Y,class:"notes-accordion-entry"},[e("div",Tm,l(N.dateTime),1),e("div",Rm,[(i(!0),n(x,null,$(N.sections,(v,f)=>(i(),n(x,{key:f},[(i(!0),n(x,null,$(v,(le,Ce)=>(i(),n("div",{key:`${f}-${Ce}`,class:"note-card"},[e("div",Lm,l(le.title),1),e("div",Om,l(le.value),1)]))),128))],64))),128))]),e("div",Mm,l(N.createdByLine),1)]))),128)):(i(),n("div",Cm,"No ward round notes found."))])]),e("details",Dm,[e("summary",Hm,[a[105]||(a[105]=pe(" Continuation notes ",-1)),e("span",Fm,l(it.value.length),1)]),e("div",Bm,[it.value.length?(i(),n("div",zm,[(i(!0),n(x,null,$(it.value,(N,Y)=>(i(),n("div",{key:Y,class:"note-card"},[e("div",Gm,l(N.dateTime),1),e("div",jm,l(N.text),1),N.author?(i(),n("div",Um,l(N.author),1)):C("",!0)]))),128))])):(i(),n("div",Vm,"No continuation notes found."))])])])):C("",!0),B.$slots.default&&Z.value==="nursing"?(i(),n("section",Wm,[p.ownProgramId?(i(),n(x,{key:0},[e("details",Ym,[e("summary",qm,[a[106]||(a[106]=pe(" SOAPIER ",-1)),e("span",Km,l(gt.value.length),1)]),e("div",Zm,[gt.value.length?C("",!0):(i(),qe(es,{key:0,"soapier-summary":null})),(i(!0),n(x,null,$(gt.value,(N,Y)=>(i(),n("div",{key:Y,class:"notes-accordion-entry"},[j(es,{"soapier-summary":N,"soapier-edit-route":p.soapierEditRoute,onEdit:$t},null,8,["soapier-summary","soapier-edit-route"])]))),128))])]),e("details",Xm,[a[107]||(a[107]=e("summary",{class:"notes-accordion-header"},"Nursing progress notes",-1)),e("div",Jm,[$s(B.$slots,"default")])])],64)):$s(B.$slots,"default",{},void 0,void 0,1)])):C("",!0)],64)):C("",!0)],64)):(i(),n("div",Qm,"Clinical notes records will appear here."))]),_:3})]),_:3})]))}}),Cs={Weight:["Weight (kg)","Weight"],"Height (cm)":["Height (cm)","Height"],Temperature:["Temperature (c)","Temperature"],Pulse:["Pulse","Pulse Rate","Pulse rate"],Systolic:["Systolic blood pressure","Systolic"],Diastolic:["Diastolic blood pressure","Diastolic"],"Respiratory rate":["Respiratory rate","Respiratory Rate"]},Ms=p=>{const z=`${p??""}`.trim();return Date.parse(z)||Date.parse(z.replace(" ","T").replace(/ ?([+-]\d\d)(\d\d)$/,"$1:$2"))||0},ep=p=>{const z=p?.value_numeric??p?.value_text;if(z==null||`${z}`.trim()==="")return;const ie=Number(z);return Number.isFinite(ie)?ie:void 0},Ip=(p,z=()=>!0)=>{let ie;const Z=o=>{if(o){if(`${o.concept_name??""}`.trim().toLowerCase()==="blood glucose"&&!Number(o.voided)){const M=`${o.value_text??o.value_numeric??""}`.trim().match(/^([\d.]+)\s*(.*)$/);if(M){const D=Ms(o.obs_datetime);(!ie||D>ie.at)&&(ie={at:D,value:M[1],unit:M[2]||"mmol/l"})}}(o.children||o.child||o.groupMembers||[]).forEach(Z)}};return(p?.observations||[]).forEach(o=>(o?.obs||[]).filter(z).forEach(Z)),ie?{value:ie.value,unit:ie.unit}:void 0},Ap=(p,z=()=>!0)=>{const ie=new Map;Object.entries(Cs).forEach(([O,M])=>M.forEach(D=>ie.set(D.toLowerCase(),O)));const Z={},o=O=>{if(!O)return;const M=ie.get(`${O.concept_name??""}`.trim().toLowerCase()),D=M&&!Number(O.voided)?ep(O):void 0;if(M&&D!==void 0){const ee=Ms(O.obs_datetime);(!Z[M]||ee>Z[M].at)&&(Z[M]={at:ee,value:D})}(O.children||O.child||O.groupMembers||[]).forEach(o)};return(p?.observations||[]).forEach(O=>(O?.obs||[]).filter(z).forEach(o)),Object.keys(Cs).reduce((O,M)=>(O[M]=Z[M]?.value,O),{})},tp={key:0,class:"menu-note"},sp={class:"item-title"},ip=Mt({__name:"StartVisitMenu",props:{items:{},note:{}},emits:["select"],setup(p,{expose:z,emit:ie}){const Z=ie,o=R(!1),O=R(null),M=R(null),D=R({top:"0px",left:"0px"}),ee=R({overflowY:"auto"});let ce=null,_e=null;const Ne=()=>{o.value=!1,ce=null,_e!==null&&cancelAnimationFrame(_e),_e=null},re=()=>{if(!o.value||!ce||!O.value)return;const q=ce.getBoundingClientRect();if(!q.width||!q.height){Ne();return}const ke=O.value.offsetWidth,ve=M.value?.scrollHeight||O.value.offsetHeight,Se=8,Be=Math.max(8,Math.min(q.right-ke,window.innerWidth-ke-8)),$e=Math.max(0,window.innerHeight-q.bottom-Se-12),he=Math.max(0,q.top-Se-12),be=ve>$e&&he>$e,Ve=Math.min(ve,be?he:$e),Oe=be?q.top-Se-Ve:q.bottom+Se,We=Math.max(8,Math.min(ke-20,Be+ke-(q.left+q.width/2)-6));ee.value={maxHeight:`${be?he:$e}px`,overflowY:"auto",boxSizing:"border-box"},D.value={top:`${Oe}px`,left:`${Be}px`,"--arrow-right":`${We}px`,"--arrow-top":be?"auto":"-6px","--arrow-bottom":be?"-6px":"auto","--arrow-transform":be?"rotate(225deg)":"rotate(45deg)","--arrow-shadow":be?"2px 2px 3px rgba(0, 0, 0, 0.05)":"-2px -2px 3px rgba(0, 0, 0, 0.05)"},_e=requestAnimationFrame(re)},Ue=async q=>{if(q.stopPropagation(),o.value){Ne();return}ce=q.currentTarget,o.value=!0,await Ts(),re()},Fe=q=>{q.disabled||(Ne(),Z("select",q))},Le=q=>{q.key==="Escape"&&o.value&&Ne()};return Rs(()=>window.addEventListener("keydown",Le)),Ni(()=>{Ne(),window.removeEventListener("keydown",Le)}),z({open:Ue,close:Ne}),(q,ke)=>(i(),qe(Ei,{to:"body"},[o.value?(i(),n("div",{key:0,class:"custom-menu-backdrop",onClick:Ne})):C("",!0),o.value?(i(),n("div",{key:1,ref_key:"menuElement",ref:O,class:"custom-premium-menu profile-program-menu",style:xt(D.value)},[ke[0]||(ke[0]=e("div",{class:"menu-arrow"},null,-1)),e("div",{ref_key:"menuContentElement",ref:M,class:"modern-popover-container",style:xt(ee.value)},[p.note?(i(),n("div",tp,l(p.note),1)):C("",!0),j(d($i),{lines:"none"},{default:ye(()=>[(i(!0),n(x,null,$(p.items,(ve,Se)=>(i(),n(x,{key:Se},[ve.isHeader?(i(),qe(d(Ii),{key:0,class:"program-section-label"},{default:ye(()=>[j(d(kt),null,{default:ye(()=>[pe(l(ve.label),1)]),_:2},1024)]),_:2},1024)):(i(),qe(d(Ai),{key:1,button:!0,detail:!1,class:He(["modern-popover-item",{"child-item":ve.isChild}]),disabled:ve.disabled,onClick:Be=>Fe(ve)},{default:ye(()=>[j(d(St),{slot:"start",icon:d(Bi),class:"add-icon"},null,8,["icon"]),e("span",sp,l(ve.label),1)]),_:2},1032,["class","disabled","onClick"]))],64))),128))]),_:1})],4)],4)):C("",!0)]))}}),$p=tn(ip,[["__scopeId","data-v-d854a4c6"]]);export{$p as S,Ep as _,Ap as a,Ip as g};
