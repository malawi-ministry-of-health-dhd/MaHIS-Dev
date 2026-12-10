import{H as Ht,o as i,c as n,F as x,d as E,b as e,t as l,i as C,q as De,e as me,f as Ke,I as m,C as Z,x as H,V as Os,Q as ki,D as xi,S as Ls,E as wi,k as K,l as ve,aq as Ni,aN as Ei,aO as Rt,aP as kt,a2 as Ii,J as xt,L as wt,p as Ai,m as $i,n as As,g as $s,a as Ps,ap as Pi,au as Ci,M as Ti,cb as Ri,aS as Oi,aV as Li}from"../index-BM7A_Uqb.js";import{m as Di}from"./vue3-apexcharts-CKLuLn8i.js";import{aw as Mi,a as Hi,U as Qt,at as Bi,f as ss,bA as Fi,W as Ds,a8 as Vi,aV as Gi,bz as zi,bB as ji,ai as Ui,K as Wi}from"./index-Bq5YuwXJ.js";import Yi from"./DemographicBar-SISUQJA-.js";import{D as gt}from"./Alerts-uJ8h6KHf.js";import{R as qi}from"./RadiologyHistory-Bc31NTiO.js";import{useDemographicsStore as Ms}from"./DemographicStore-DFT7W70g.js";import{u as Dt}from"./SelectedVisitStore-Dx-2QPJr.js";import{o as Ot,O as Lt,r as Ki,C as Zi}from"./observation_service-HmJvoWdo.js";import{E as S}from"./encounter_type-Bfq2W8Df.js";import{ConceptService as vt}from"./concept_service-DCu4yw3-.js";import{UserService as Xi}from"./user_service-CaLkrNIB.js";import{H as U,S as St}from"./service-CwrQuKfK.js";/* empty css                                                                      *//* empty css                                                                            */import{toastWarning as st}from"./toasts-MVThhcwr.js";import"./lodash-DyrGR4_s.js";import{F as ue}from"./fluidBalanceChart-CceTgQEr.js";import{S as Ji,a as Qi,c as ea,d as ta}from"./soapier_notes-gXzfN10H.js";import{p as sa}from"./drug_orders_reader-D7lV64jB.js";import{g as ia,M as aa}from"./medicalInpatientSections-Bb99w2hz.js";import{b as na,f as oa,d as la}from"./useLevelOfConsciousnessForm-DUMZXoxY.js";import{_ as ra}from"./_plugin-vue_export-helper-DlAUqK2U.js";const ca={key:0,class:"clinical-notes-placeholder"},da={key:1,class:"clinical-notes-placeholder"},ua={key:2,class:"clinical-notes-records medical-notes-records"},ma={class:"clinical-notes-section-title"},pa={key:0,class:"clinical-notes-section-items medical-section-items medical-section-items--stacked"},va={class:"medical-record"},ga={class:"medical-record-value"},ya={class:"medical-record"},ha={class:"medical-record-value"},ba={key:1,class:"clinical-notes-section-items medical-section-items medical-section-items--stacked"},fa={class:"pm-card medical-review-card"},_a={class:"ros-grid"},Sa={class:"ros-col"},ka={class:"ros-label"},xa={class:"ros-value"},wa={class:"ros-col"},Na={class:"ros-label"},Ea={class:"ros-value"},Ia={key:0,class:"pm-empty"},Aa={key:2,class:"clinical-notes-section-items medical-section-items medical-section-items--stacked"},$a={class:"mipe-card"},Pa={class:"mipe-line"},Ca={class:"mipe-value"},Ta={class:"mipe-row6"},Ra={class:"mipe-line"},Oa={class:"mipe-value"},La={class:"mipe-line"},Da={class:"mipe-value"},Ma={class:"mipe-line"},Ha={class:"mipe-value"},Ba={class:"mipe-line"},Fa={class:"mipe-value"},Va={class:"mipe-line"},Ga={class:"mipe-value"},za={class:"mipe-line"},ja={class:"mipe-value"},Ua={key:0,class:"mipe-line"},Wa={class:"mipe-value"},Ya={class:"mipe-row5"},qa={class:"mipe-line"},Ka={class:"mipe-value"},Za={class:"mipe-line"},Xa={class:"mipe-value"},Ja={class:"mipe-line"},Qa={class:"mipe-value"},en={class:"mipe-line"},tn={class:"mipe-value"},sn={class:"mipe-line"},an={class:"mipe-value"},nn={class:"mipe-line"},on={class:"mipe-value"},ln={key:1,class:"mipe-line",style:{"margin-top":"8px"}},rn={class:"mipe-value"},cn={class:"mipe-row3"},dn={class:"mipe-line"},un={class:"mipe-value"},mn={class:"mipe-line"},pn={class:"mipe-value"},vn={class:"mipe-line"},gn={class:"mipe-value"},yn={class:"mipe-row3"},hn={class:"mipe-line"},bn={class:"mipe-value"},fn={class:"mipe-line"},_n={class:"mipe-value"},Sn={class:"mipe-line"},kn={class:"mipe-value"},xn={key:2,class:"mipe-line"},wn={class:"mipe-value"},Nn={key:3,class:"mipe-line"},En={class:"mipe-value"},In={class:"mipe-row2"},An={class:"mipe-line"},$n={class:"mipe-value"},Pn={class:"mipe-line"},Cn={class:"mipe-value"},Tn={class:"mipe-line",style:{"margin-top":"8px"}},Rn={class:"mipe-value"},On={class:"mipe-row2"},Ln={class:"mipe-line"},Dn={class:"mipe-value"},Mn={class:"mipe-line"},Hn={class:"mipe-value"},Bn={class:"mipe-row2",style:{"margin-top":"8px"}},Fn={class:"mipe-line"},Vn={class:"mipe-value"},Gn={class:"mipe-line"},zn={class:"mipe-value"},jn={class:"mipe-row3",style:{"margin-top":"8px"}},Un={class:"mipe-line"},Wn={class:"mipe-value"},Yn={class:"mipe-line"},qn={class:"mipe-value"},Kn={class:"mipe-line"},Zn={class:"mipe-value"},Xn={key:4,class:"mipe-zones"},Jn={class:"mipe-zone-title"},Qn={class:"mipe-label"},eo={class:"mipe-value"},to={key:5},so={class:"mipe-zones"},io={class:"mipe-zone-title"},ao={class:"mipe-label"},no={class:"mipe-value"},oo={class:"mipe-line"},lo={class:"mipe-value"},ro={class:"mipe-row2"},co={class:"mipe-line"},uo={class:"mipe-value"},mo={class:"mipe-line"},po={class:"mipe-value"},vo={class:"mipe-line"},go={class:"mipe-value"},yo={class:"mipe-row3"},ho={class:"mipe-line"},bo={class:"mipe-value"},fo={class:"mipe-line"},_o={class:"mipe-value"},So={class:"mipe-line"},ko={class:"mipe-value"},xo={key:6,class:"mipe-line"},wo={class:"mipe-value"},No={class:"pe-table"},Eo={class:"pe-value"},Io={class:"pe-value"},Ao={class:"pe-value"},$o={class:"pe-value"},Po={class:"pe-value"},Co={class:"pe-value"},To={class:"pe-value"},Ro={class:"pe-value"},Oo={class:"pe-value"},Lo={class:"pe-value"},Do={class:"pe-value"},Mo={class:"pe-value"},Ho={class:"pe-value"},Bo={class:"pe-value"},Fo={class:"medical-record-label"},Vo={class:"medical-record-value"},es=Ht({__name:"MedicalAdmissionNotes",props:{medicalInpatientLoading:{type:Boolean},medicalInpatientRecords:{},medicalInpatientBySection:{},medicalInpatientPresenting:{},medicalInpatientPhysicalExam:{},medicalInpatientExamZones:{},medicalReviewOfSystemsItems:{},medicalReviewOfSystemsCols:{},getObsDisplayValue:{type:Function}},setup(d){const I=M=>M?.concept_name||M?.concept_id||"Observation",O=M=>["Past Surgical History","Social History","Family History","Summary","Management Plan","Other"].includes(M);return(M,a)=>d.medicalInpatientLoading?(i(),n("div",ca," Loading medical inpatient records... ")):d.medicalInpatientRecords.length===0?(i(),n("div",da," No medical inpatient records found. ")):(i(),n("div",ua,[(i(!0),n(x,null,E(d.medicalInpatientBySection,(L,D)=>(i(),n("div",{key:D,class:"clinical-notes-section-block medical-section-block"},[e("div",ma,l(D),1),D==="Presenting Complaints"?(i(),n("div",pa,[e("div",va,[a[0]||(a[0]=e("span",{class:"medical-record-label"},"Presenting Complaints:",-1)),e("span",ga,l(d.medicalInpatientPresenting.complaints||"N/A"),1)]),e("div",ya,[a[1]||(a[1]=e("span",{class:"medical-record-label"},"Presenting History:",-1)),e("span",ha,l(d.medicalInpatientPresenting.history||"N/A"),1)])])):D==="Review of Systems"?(i(),n("div",ba,[e("div",fa,[e("div",_a,[e("div",Sa,[(i(!0),n(x,null,E(d.medicalReviewOfSystemsCols.left,(B,Q)=>(i(),n("div",{key:`mi-ros-l-${Q}`,class:"ros-item"},[e("span",ka,l(B.title)+":",1),e("span",xa,l(B.value),1)]))),128))]),e("div",wa,[(i(!0),n(x,null,E(d.medicalReviewOfSystemsCols.right,(B,Q)=>(i(),n("div",{key:`mi-ros-r-${Q}`,class:"ros-item"},[e("span",Na,l(B.title)+":",1),e("span",Ea,l(B.value),1)]))),128))])]),d.medicalReviewOfSystemsItems.length===0?(i(),n("div",Ia,"No records.")):C("",!0)])])):D==="Physical Examination"?(i(),n("div",Aa,[e("div",$a,[e("div",Pa,[a[2]||(a[2]=e("span",{class:"mipe-label"},"General condition:",-1)),e("span",Ca,l(d.medicalInpatientPhysicalExam.general||"N/A"),1)]),a[60]||(a[60]=e("div",{class:"mipe-subtitle"},"Vitals",-1)),e("div",Ta,[e("div",Ra,[a[3]||(a[3]=e("span",{class:"mipe-label"},"Temperature:",-1)),e("span",Oa,l(d.medicalInpatientPhysicalExam.temperature||"N/A"),1)]),e("div",La,[a[4]||(a[4]=e("span",{class:"mipe-label"},"Pulse Rate:",-1)),e("span",Da,l(d.medicalInpatientPhysicalExam.pulseRate||"N/A"),1)]),e("div",Ma,[a[5]||(a[5]=e("span",{class:"mipe-label"},"Systolic:",-1)),e("span",Ha,l(d.medicalInpatientPhysicalExam.systolic||"N/A"),1)]),e("div",Ba,[a[6]||(a[6]=e("span",{class:"mipe-label"},"Diastolic:",-1)),e("span",Fa,l(d.medicalInpatientPhysicalExam.diastolic||"N/A"),1)]),e("div",Va,[a[7]||(a[7]=e("span",{class:"mipe-label"},"Respiratory Rate:",-1)),e("span",Ga,l(d.medicalInpatientPhysicalExam.respiratoryRate||"N/A"),1)]),e("div",za,[a[8]||(a[8]=e("span",{class:"mipe-label"},"Oxygen Saturation:",-1)),e("span",ja,l(d.medicalInpatientPhysicalExam.oxygenSaturation||"N/A"),1)])]),d.medicalInpatientPhysicalExam.bloodPressureReason?(i(),n("div",Ua,[a[9]||(a[9]=e("span",{class:"mipe-label"},"Blood Pressure Not Done:",-1)),e("span",Wa,l(d.medicalInpatientPhysicalExam.bloodPressureReason),1)])):C("",!0),a[61]||(a[61]=e("div",{class:"mipe-divider"},null,-1)),a[62]||(a[62]=e("div",{class:"mipe-subtitle"},"Head and Neck",-1)),e("div",Ya,[e("div",qa,[a[10]||(a[10]=e("span",{class:"mipe-label"},"Pupils Symmetrical:",-1)),e("span",Ka,l(d.medicalInpatientPhysicalExam.pupilsSymmetrical||"N/A"),1)]),e("div",Za,[a[11]||(a[11]=e("span",{class:"mipe-label"},"Conjunctiva:",-1)),e("span",Xa,l(d.medicalInpatientPhysicalExam.conjunctiva||"N/A"),1)]),e("div",Ja,[a[12]||(a[12]=e("span",{class:"mipe-label"},"Oral KS:",-1)),e("span",Qa,l(d.medicalInpatientPhysicalExam.oralKs||"N/A"),1)]),e("div",en,[a[13]||(a[13]=e("span",{class:"mipe-label"},"Oral Candidiasis:",-1)),e("span",tn,l(d.medicalInpatientPhysicalExam.oralThrush||"N/A"),1)]),e("div",sn,[a[14]||(a[14]=e("span",{class:"mipe-label"},"Lymphadenopathy:",-1)),e("span",an,l(d.medicalInpatientPhysicalExam.lymphadenopathy||"N/A"),1)]),e("div",nn,[a[15]||(a[15]=e("span",{class:"mipe-label"},"JVP Raised:",-1)),e("span",on,l(d.medicalInpatientPhysicalExam.jvpRaised||"N/A"),1)])]),d.medicalInpatientPhysicalExam.headNeckOther?(i(),n("div",ln,[a[16]||(a[16]=e("span",{class:"mipe-label"},"Other:",-1)),e("span",rn,l(d.medicalInpatientPhysicalExam.headNeckOther),1)])):C("",!0),a[63]||(a[63]=e("div",{class:"mipe-divider"},null,-1)),a[64]||(a[64]=e("div",{class:"mipe-subtitle"},"Chest",-1)),e("div",cn,[e("div",dn,[a[17]||(a[17]=e("span",{class:"mipe-label"},"Trachea:",-1)),e("span",un,l(d.medicalInpatientPhysicalExam.trachea||"N/A"),1)]),e("div",mn,[a[18]||(a[18]=e("span",{class:"mipe-label"},"Symmetrical Expansion:",-1)),e("span",pn,l(d.medicalInpatientPhysicalExam.symmetricalExpansion||"N/A"),1)]),e("div",vn,[a[19]||(a[19]=e("span",{class:"mipe-label"},"Symmetrical Expansion Description:",-1)),e("span",gn,l(d.medicalInpatientPhysicalExam.symmetricalExpansionDescription||"N/A"),1)])]),a[65]||(a[65]=e("div",{class:"mipe-divider"},null,-1)),a[66]||(a[66]=e("div",{class:"mipe-subtitle"},"Heart",-1)),e("div",yn,[e("div",hn,[a[20]||(a[20]=e("span",{class:"mipe-label"},"Apex Beat:",-1)),e("span",bn,l(d.medicalInpatientPhysicalExam.apexBeat||"N/A"),1)]),e("div",fn,[a[21]||(a[21]=e("span",{class:"mipe-label"},"Thrill Heaves:",-1)),e("span",_n,l(d.medicalInpatientPhysicalExam.thrillHeaves||"N/A"),1)]),e("div",Sn,[a[22]||(a[22]=e("span",{class:"mipe-label"},"Auscultation (Heart):",-1)),e("span",kn,l(d.medicalInpatientPhysicalExam.auscultationHeart||"N/A"),1)])]),d.medicalInpatientPhysicalExam.apexPosition?(i(),n("div",xn,[a[23]||(a[23]=e("span",{class:"mipe-label"},"Apex Beat Position:",-1)),e("span",wn,l(d.medicalInpatientPhysicalExam.apexPosition),1)])):C("",!0),d.medicalInpatientPhysicalExam.thrillHeavesDetails?(i(),n("div",Nn,[a[24]||(a[24]=e("span",{class:"mipe-label"},"Thrill Heaves Details:",-1)),e("span",En,l(d.medicalInpatientPhysicalExam.thrillHeavesDetails),1)])):C("",!0),a[67]||(a[67]=e("div",{class:"mipe-divider"},null,-1)),a[68]||(a[68]=e("div",{class:"mipe-subtitle"},"Lungs",-1)),e("div",In,[e("div",An,[a[25]||(a[25]=e("span",{class:"mipe-label"},"Lung Condition:",-1)),e("span",$n,l(d.medicalInpatientPhysicalExam.lungCondition||"N/A"),1)]),e("div",Pn,[a[26]||(a[26]=e("span",{class:"mipe-label"},"Lung Position:",-1)),e("span",Cn,l(d.medicalInpatientPhysicalExam.lungPosition||"N/A"),1)])]),e("div",Tn,[a[27]||(a[27]=e("span",{class:"mipe-label"},"Auscultation (Lungs):",-1)),e("span",Rn,l(d.medicalInpatientPhysicalExam.lungAuscultation||"N/A"),1)]),a[69]||(a[69]=e("div",{class:"mipe-divider"},null,-1)),a[70]||(a[70]=e("div",{class:"mipe-subtitle"},"Abdomen",-1)),e("div",On,[e("div",Ln,[a[28]||(a[28]=e("span",{class:"mipe-label"},"Region:",-1)),e("span",Dn,l(d.medicalInpatientPhysicalExam.abdomenRegion||"N/A"),1)]),e("div",Mn,[a[29]||(a[29]=e("span",{class:"mipe-label"},"Inspection:",-1)),e("span",Hn,l(d.medicalInpatientPhysicalExam.abdomenInspection||"N/A"),1)])]),e("div",Bn,[e("div",Fn,[a[30]||(a[30]=e("span",{class:"mipe-label"},"Light Palpation:",-1)),e("span",Vn,l(d.medicalInpatientPhysicalExam.abdomenLightPalpation||"N/A"),1)]),e("div",Gn,[a[31]||(a[31]=e("span",{class:"mipe-label"},"Deep Palpation:",-1)),e("span",zn,l(d.medicalInpatientPhysicalExam.abdomenDeepPalpation||"N/A"),1)])]),e("div",jn,[e("div",Un,[a[32]||(a[32]=e("span",{class:"mipe-label"},"Auscultation:",-1)),e("span",Wn,l(d.medicalInpatientPhysicalExam.abdomenAuscultation||"N/A"),1)]),e("div",Yn,[a[33]||(a[33]=e("span",{class:"mipe-label"},"Shifting Dullness:",-1)),e("span",qn,l(d.medicalInpatientPhysicalExam.abdomenShiftingDullness||"N/A"),1)]),e("div",Kn,[a[34]||(a[34]=e("span",{class:"mipe-label"},"Fluid Thrill:",-1)),e("span",Zn,l(d.medicalInpatientPhysicalExam.abdomenFluidThrill||"N/A"),1)])]),d.medicalInpatientExamZones.abdomen.length?(i(),n("div",Xn,[(i(!0),n(x,null,E(d.medicalInpatientExamZones.abdomen,(B,Q)=>(i(),n("div",{class:"mipe-zone",key:`mi-abd-${Q}`},[e("div",Jn,l(B.zone),1),(i(!0),n(x,null,E(B.findings,(ce,Se)=>(i(),n("div",{class:"mipe-line",key:`mi-abd-${Q}-${Se}`},[e("span",Qn,l(ce.title)+":",1),e("span",eo,l(ce.value),1)]))),128))]))),128))])):C("",!0),d.medicalInpatientExamZones.respiratory.length?(i(),n("div",to,[a[35]||(a[35]=e("div",{class:"mipe-divider"},null,-1)),a[36]||(a[36]=e("div",{class:"mipe-subtitle"},"Respiratory Examination",-1)),e("div",so,[(i(!0),n(x,null,E(d.medicalInpatientExamZones.respiratory,(B,Q)=>(i(),n("div",{class:"mipe-zone",key:`mi-resp-${Q}`},[e("div",io,l(B.zone),1),(i(!0),n(x,null,E(B.findings,(ce,Se)=>(i(),n("div",{class:"mipe-line",key:`mi-resp-${Q}-${Se}`},[e("span",ao,l(ce.title)+":",1),e("span",no,l(ce.value),1)]))),128))]))),128))])])):C("",!0),a[71]||(a[71]=e("div",{class:"mipe-divider"},null,-1)),a[72]||(a[72]=e("div",{class:"mipe-subtitle"},"Extremities",-1)),e("div",oo,[a[37]||(a[37]=e("span",{class:"mipe-label"},"Oedema:",-1)),e("span",lo,l(d.medicalInpatientPhysicalExam.oedema||"N/A"),1)]),a[73]||(a[73]=e("div",{class:"mipe-divider"},null,-1)),a[74]||(a[74]=e("div",{class:"mipe-subtitle"},"Skin",-1)),e("div",ro,[e("div",co,[a[38]||(a[38]=e("span",{class:"mipe-label"},"Skin Rash:",-1)),e("span",uo,l(d.medicalInpatientPhysicalExam.skinRash||"N/A"),1)]),e("div",mo,[a[39]||(a[39]=e("span",{class:"mipe-label"},"Herpes Zoster Scar:",-1)),e("span",po,l(d.medicalInpatientPhysicalExam.herpesScar||"N/A"),1)])]),a[75]||(a[75]=e("div",{class:"mipe-divider"},null,-1)),a[76]||(a[76]=e("div",{class:"mipe-subtitle"},"Neurological Examination",-1)),e("div",vo,[a[40]||(a[40]=e("span",{class:"mipe-label"},"Neck Stiffness:",-1)),e("span",go,l(d.medicalInpatientPhysicalExam.neckStiffness||"N/A"),1)]),a[77]||(a[77]=e("div",{class:"mipe-divider"},null,-1)),a[78]||(a[78]=e("div",{class:"mipe-subtitle"},"Glasgow Coma Scale (GCS)",-1)),e("div",yo,[e("div",ho,[a[41]||(a[41]=e("span",{class:"mipe-label"},"Eye Opening Response:",-1)),e("span",bo,l(d.medicalInpatientPhysicalExam.eyeOpeningResponse||"N/A"),1)]),e("div",fo,[a[42]||(a[42]=e("span",{class:"mipe-label"},"Verbal Response:",-1)),e("span",_o,l(d.medicalInpatientPhysicalExam.verbalResponse||"N/A"),1)]),e("div",So,[a[43]||(a[43]=e("span",{class:"mipe-label"},"Motor Response:",-1)),e("span",ko,l(d.medicalInpatientPhysicalExam.motorResponse||"N/A"),1)])]),d.medicalInpatientPhysicalExam.gcsScore?(i(),n("div",xo,[a[44]||(a[44]=e("span",{class:"mipe-label"},"GCS Score:",-1)),e("span",wo,l(d.medicalInpatientPhysicalExam.gcsScore),1)])):C("",!0),a[79]||(a[79]=e("div",{class:"mipe-divider"},null,-1)),a[80]||(a[80]=e("div",{class:"mipe-subtitle"},"Cranial and Peripheral Nerves",-1)),e("table",No,[a[59]||(a[59]=e("thead",null,[e("tr",null,[e("th",null,"Cranial Nerves"),e("th",null,"Peripheral Nerves")])],-1)),e("tbody",null,[e("tr",null,[e("td",null,[a[45]||(a[45]=e("span",{class:"pe-label"},"Pupil:",-1)),e("span",Eo,l(d.medicalInpatientPhysicalExam.cnPupil||"N/A"),1)]),e("td",null,[a[46]||(a[46]=e("span",{class:"pe-label"},"Power:",-1)),e("span",Io,l(d.medicalInpatientPhysicalExam.pnPower||"N/A"),1)])]),e("tr",null,[e("td",null,[a[47]||(a[47]=e("span",{class:"pe-label"},"Visual Field/Acuity:",-1)),e("span",Ao,l(d.medicalInpatientPhysicalExam.cnVisualField||"N/A"),1)]),e("td",null,[a[48]||(a[48]=e("span",{class:"pe-label"},"Tone:",-1)),e("span",$o,l(d.medicalInpatientPhysicalExam.pnTone||"N/A"),1)])]),e("tr",null,[e("td",null,[a[49]||(a[49]=e("span",{class:"pe-label"},"Eye Movements/Nystagmus:",-1)),e("span",Po,l(d.medicalInpatientPhysicalExam.cnEyeMovements||"N/A"),1)]),e("td",null,[a[50]||(a[50]=e("span",{class:"pe-label"},"Reflexes:",-1)),e("span",Co,l(d.medicalInpatientPhysicalExam.pnReflexes||"N/A"),1)])]),e("tr",null,[e("td",null,[a[51]||(a[51]=e("span",{class:"pe-label"},"Facial Movements/Sensation:",-1)),e("span",To,l(d.medicalInpatientPhysicalExam.cnFacial||"N/A"),1)]),e("td",null,[a[52]||(a[52]=e("span",{class:"pe-label"},"Plantars:",-1)),e("span",Ro,l(d.medicalInpatientPhysicalExam.pnPlantars||"N/A"),1)])]),e("tr",null,[e("td",null,[a[53]||(a[53]=e("span",{class:"pe-label"},"Hearing:",-1)),e("span",Oo,l(d.medicalInpatientPhysicalExam.cnHearing||"N/A"),1)]),e("td",null,[a[54]||(a[54]=e("span",{class:"pe-label"},"Sensation:",-1)),e("span",Lo,l(d.medicalInpatientPhysicalExam.pnSensation||"N/A"),1)])]),e("tr",null,[e("td",null,[a[55]||(a[55]=e("span",{class:"pe-label"},"Tongue Movement/Tastes:",-1)),e("span",Do,l(d.medicalInpatientPhysicalExam.cnTongue||"N/A"),1)]),e("td",null,[a[56]||(a[56]=e("span",{class:"pe-label"},"Coordination:",-1)),e("span",Mo,l(d.medicalInpatientPhysicalExam.pnCoordination||"N/A"),1)])]),e("tr",null,[e("td",null,[a[57]||(a[57]=e("span",{class:"pe-label"},"Cough/Gag Reflex:",-1)),e("span",Ho,l(d.medicalInpatientPhysicalExam.cnCoughGag||"N/A"),1)]),e("td",null,[a[58]||(a[58]=e("span",{class:"pe-label"},"Gait:",-1)),e("span",Bo,l(d.medicalInpatientPhysicalExam.pnGait||"N/A"),1)])])])])])])):(i(),n("div",{key:3,class:De(["clinical-notes-section-items medical-section-items",{"medical-section-items--stacked":O(D)}])},[(i(!0),n(x,null,E(L,(B,Q)=>(i(),n("div",{key:Q,class:"medical-record"},[e("span",Fo,l(I(B))+":",1),e("span",Vo,l(d.getObsDisplayValue(B)),1)]))),128))],2))]))),128))]))}}),Go={key:0,class:"no-observations"},zo={key:1,class:"clinical-notes-section-items"},jo={key:0,class:"note-card-title"},Uo={class:"soapier-grid"},Wo={class:"soapier-card"},Yo={class:"soapier-card-body"},qo={class:"soapier-card"},Ko={class:"soapier-card-body"},Zo={class:"soapier-block"},Xo={class:"soapier-block-value"},Jo={class:"soapier-block",style:{"margin-top":"10px"}},Qo={class:"soapier-block-value"},el={class:"soapier-card"},tl={class:"soapier-card-body"},sl={key:0,class:"soapier-block"},il={class:"soapier-block-value"},al={key:1,class:"soapier-block",style:{"margin-top":"10px"}},nl={class:"soapier-block-value"},ol={class:"soapier-card"},ll={class:"soapier-card-body"},rl={class:"soapier-card"},cl={class:"soapier-card-body"},dl={class:"soapier-block"},ul={class:"soapier-block-value"},ml={class:"soapier-block",style:{"margin-top":"10px"}},pl={class:"soapier-block-value"},vl={class:"soapier-card"},gl={class:"soapier-card-body"},yl={class:"soapier-card"},hl={class:"soapier-card-body"},bl={class:"soapier-footer"},ts=Ht({__name:"SoapierSummary",props:{soapierSummary:{},soapierEditRoute:{}},emits:["edit"],setup(d,{emit:I}){const O=I;return(M,a)=>d.soapierSummary?(i(),n("div",zo,[d.soapierSummary.createdAt?(i(),n("div",jo,l(d.soapierSummary.createdAt),1)):C("",!0),e("div",Uo,[e("div",Wo,[a[1]||(a[1]=e("div",{class:"soapier-card-title"},"Subjective",-1)),a[2]||(a[2]=e("div",{class:"soapier-card-divider"},null,-1)),e("div",Yo,l(d.soapierSummary.subjective||"N/A"),1)]),e("div",qo,[a[5]||(a[5]=e("div",{class:"soapier-card-title"},"Objective",-1)),a[6]||(a[6]=e("div",{class:"soapier-card-divider"},null,-1)),e("div",Ko,[e("div",Zo,[a[3]||(a[3]=e("div",{class:"soapier-block-title"},"Objective",-1)),e("div",Xo,l(d.soapierSummary.objective||"N/A"),1)]),e("div",Jo,[a[4]||(a[4]=e("div",{class:"soapier-block-title"},"Vital Signs",-1)),e("div",Qo,l(d.soapierSummary.vitalSigns||"N/A"),1)])])]),e("div",el,[a[9]||(a[9]=e("div",{class:"soapier-card-title"},"Assessment",-1)),a[10]||(a[10]=e("div",{class:"soapier-card-divider"},null,-1)),e("div",tl,[d.soapierSummary.nursingDiagnoses?(i(),n("div",sl,[a[7]||(a[7]=e("div",{class:"soapier-block-title"},"NANDA nursing diagnosis",-1)),e("div",il,l(d.soapierSummary.nursingDiagnoses),1)])):C("",!0),d.soapierSummary.nursingDiagnoses?(i(),n("div",al,[a[8]||(a[8]=e("div",{class:"soapier-block-title"},"Assessment",-1)),e("div",nl,l(d.soapierSummary.assessment||"N/A"),1)])):(i(),n(x,{key:2},[me(l(d.soapierSummary.assessment||"N/A"),1)],64))])]),e("div",ol,[a[11]||(a[11]=e("div",{class:"soapier-card-title"},"Plan",-1)),a[12]||(a[12]=e("div",{class:"soapier-card-divider"},null,-1)),e("div",ll,l(d.soapierSummary.plan||"N/A"),1)]),e("div",rl,[a[15]||(a[15]=e("div",{class:"soapier-card-title"},"Intervention / Implementation",-1)),a[16]||(a[16]=e("div",{class:"soapier-card-divider"},null,-1)),e("div",cl,[e("div",dl,[a[13]||(a[13]=e("div",{class:"soapier-block-title"},"Non‑Pharmacological",-1)),e("div",ul,[d.soapierSummary.nonPharmacological&&d.soapierSummary.nonPharmacological!=="N/A"?(i(!0),n(x,{key:0},E(d.soapierSummary.nonPharmacological.split(/\n|\s*\|\s*/).filter(Boolean),(L,D)=>(i(),n("div",{key:"np-all-"+D},l(L),1))),128)):(i(),n(x,{key:1},[me("N/A")],64))])]),e("div",ml,[a[14]||(a[14]=e("div",{class:"soapier-block-title"},"Medications",-1)),e("div",pl,l(d.soapierSummary.medications||"N/A"),1)])])]),e("div",vl,[a[17]||(a[17]=e("div",{class:"soapier-card-title"},"Evaluation",-1)),a[18]||(a[18]=e("div",{class:"soapier-card-divider"},null,-1)),e("div",gl,l(d.soapierSummary.evaluation||"N/A"),1)]),e("div",yl,[a[19]||(a[19]=e("div",{class:"soapier-card-title"},"Replan",-1)),a[20]||(a[20]=e("div",{class:"soapier-card-divider"},null,-1)),e("div",hl,l(d.soapierSummary.replan||"N/A"),1)])]),e("div",bl,[d.soapierEditRoute&&d.soapierSummary.editableNoteId?(i(),Ke(gt,{key:0,name:"Edit",fill:"outline",iconSlot:"start",icon:m(Mi),"onClicked:btn":a[0]||(a[0]=L=>O("edit",d.soapierSummary.editableNoteId))},null,8,["icon"])):C("",!0),e("span",null,l(d.soapierSummary.createdByLine),1)])])):(i(),n("div",Go,"No SOAPIER notes found."))}}),fl=[S.OUTPATIENT_DIAGNOSIS,S.DIAGNOSIS,S.ACTUAL_DIAGNOSIS],V=d=>String(d?.concept_name||d?.concept?.display||d?.concept?.name?.name||d?.concept?.name||d?.concept_id||"").trim(),_l=d=>/\bdiagnos(?:is|es)\b/i.test(d),Hs=d=>{if(typeof d!="number"&&(typeof d!="string"||!/^\d+$/.test(d.trim())))return;const I=Number(d);if(Number.isSafeInteger(I)&&I>0)return I},Bs=d=>d?.value_coded??d?.valueCoded??d?.value,Fs=d=>{const I=Bs(d);return Hs(I?.concept_id??I?.conceptId??I?.concept?.concept_id??I?.concept?.id??I?.id??d?.answer_concept_id??d?.value_coded??d?.valueCoded)},Mt=d=>d.find(I=>typeof I=="string"&&I.trim()!==""&&!/^\d+$/.test(I.trim()))?.trim()??"",Vs=(d,I=!0)=>{const O=Bs(d),M=[d?.value_coded_name,d?.value_coded_display,d?.valueCodedName,d?.valueCodedDisplay,d?.coded_name,O?.display,O?.name?.name,O?.name,O?.label,O?.value,O?.concept?.display,O?.concept?.name?.name,O?.concept?.name];return(I?M.find(L=>typeof L=="string"&&L.trim())?.trim():Mt(M))||Mt([d?.value_coded,d?.valueCoded])},Sl=async(d,I)=>{const O=Mt([d?.value_text,d?.valueText,d?.value]);if(O)return O;const M=Vs(d,!1);if(M)return M;const a=Fs(d)??Hs(d?.value_text??d?.valueText??d?.value);return a?Mt([await I(a).catch(()=>{})])||"Diagnosis name unavailable":""},kl=(d,I)=>Number(d?.program_id??I?.program_id??I?.visit?.program_id),Cs=d=>{const I=new Date(d).getTime();return Number.isFinite(I)?I:0},xl=d=>{const I=new Map;for(const O of d){const M=`${O.value??""}`.trim(),a=`${O.title??""}`.trim();if(!M||!a)continue;const L=`${O.providerId??""}|${O.at}`;let D=I.get(L);D||(D={providerId:O.providerId,providerName:O.providerName,at:O.at,items:[],values:new Map},I.set(L,D)),!D.providerName&&O.providerName&&(D.providerName=O.providerName);const B=D.values.get(a)??[];B.includes(M)||B.push(M),D.values.set(a,B)}return[...I.values()].map(({values:O,...M})=>({...M,items:[...O.entries()].map(([a,L])=>({title:a,value:L.join(", ")}))})).sort((O,M)=>Cs(M.at)-Cs(O.at))},Ts=(d={})=>{const I=Ms(),O=Dt(),M=Z(()=>Ki(I.patient).some(s=>Zi(s,O))),a=H("all"),L=H([]),D=H([]),B=H([]),Q=H(!1),ce=H(!1),Se=H(!1),Ne=H(!1),le=H(null),Me=new Map,ze=new Map,je=H(!1),J=H(null),ke=H([]),ge=H(!1),xe=H(null),ye=H(!1),Ae=H(null),Ce=H(!1),he=H(null),Ue=H(!1),we=H(null),Ze=H(!1),We=H(null),it=H(!1),He=H(null),ee=H(!1),Be=H(null),Xe=H(!1),be=H(null),Te=H(!1),Re=H(null),Fe=H(!1),Je=H(null),Ve=H({}),Bt=s=>{Ve.value[s]=!Ve.value[s]},se=Z(()=>Ne.value||je.value||ge.value||ye.value||Ce.value||Ue.value||Ze.value||it.value||ee.value||Xe.value||Te.value||Fe.value),yt=async()=>{await bs("all")},at=Z(()=>{const s=[];return le.value&&s.push({id:"triage",title:"Triage Information",icon:Hi,color:"#ef4444"}),J.value&&s.push({id:"soapier",title:"SOAPIER Notes",icon:Qt,color:"#f43f5e"}),xe.value&&s.push({id:"monitoring_chart",title:"Monitoring Charts",icon:Qt,color:"#006401"}),Ae.value&&s.push({id:"fluid_balance",title:"Fluid Balance & Stool Monitoring",icon:Qt,color:"#14b8a6"}),he.value&&s.push({id:"primary_survey",title:"Primary Survey",icon:Bi,color:"#8b5cf6"}),we.value&&s.push({id:"sample_history",title:"SAMPLE History",icon:ss,color:"#006401"}),We.value&&s.push({id:"secondary_survey",title:"Secondary Survey",icon:Fi,color:"#22c55e"}),He.value&&s.push({id:"diagnosis",title:"Diagnosis",icon:Ds,color:"#f59e0b"}),(Be.value||M.value)&&s.push({id:"investigations",title:"Laboratory / Radiology Findings",icon:Vi,color:"#006401"}),be.value&&s.push({id:"patient_management",title:"Patient Management Plan",icon:Gi,color:"#14b8a6"}),Re.value&&s.push({id:"continuation",title:"Continuation Notes",icon:ss,color:"#64748b"}),Je.value&&s.push({id:"disposition",title:"Disposition Notes",icon:zi,color:"#14b8a6"}),s}),Nt=s=>{const t=(s||"").toLowerCase();return t.includes("presenting")?"Presenting Complaints":t.includes("surgical procedure")||t==="procedures"?"Past Surgical History":t.includes("family history")?"Family History":t.includes("allergy")||t.includes("allergen")?"Allergies":t.includes("smokes")||t.includes("smoking")||t.includes("alcohol intake")||t.includes("recreational drug")||t.includes("expected duration")?"Social History":t.includes("pregnancy")||t.includes("lnmp")||t.includes("gestational")||t.includes("parity")?"Gynecological History":t.includes("review of systems")||t.includes("severe respiratory")?"Review of Systems":t.includes("differential diagnosis")?"Working Differential Diagnosis":t.includes("notes")?"Investigations":t.includes("clerk")||t.includes("designation")||t.includes("signature")||t.includes("additional notes")?"Initial Management":t.includes("general condition")||t.includes("blood pressure")||t.includes("pulse")||t.includes("respiratory")||t.includes("temperature")||t.includes("eyes")||t.includes("mouth")||t.includes("neck")||t.includes("chest")||t.includes("endocrine examination")||t.includes("abdominal")||t.includes("motor response")||t.includes("verbal response")||t.includes("eye opening response")||t.includes("cranial")||t.includes("gross motor")||t.includes("sensation")||t.includes("pulsations")||t.includes("rectal")||t.includes("extremities")||t.includes("vaginal")?"Physical Examination":t.includes("condition")||t.includes("medication")||t.includes("treatment")||t.includes("reason for request")?"Past Medical History":"Other"},Ft=s=>{const t=(s||"").toLowerCase();return t.includes("chief complaint")||t.includes("history of present illness")?"Complaints":t.includes("lnmp")||t.includes("edd")||t.includes("gestational")||t.includes("gravidity")||t.includes("parity")||t.includes("living children")||t.includes("menarche")||t.includes("menstrual")||t.includes("duration")||t.includes("abortion")||t.includes("ectopic")||t.includes("vaginal discharge")||t.includes("consistency")||t.includes("color")||t.includes("colour")||t.includes("odour")||t.includes("amount")||t.includes("contraceptive")||t.includes("side effects")||t.includes("cancer screening")||t.includes("history of stis")?"Obstetric And Gynaecology History":t.includes("hypertension")||t.includes("diabetes")||t.includes("tuberculosis")||t.includes("epilepsy")||t.includes("asthma")||t.includes("mental illness")||t.includes("blood transfusion")||t.includes("drug allergies")?"Medical History":t.includes("alcohol")||t.includes("smok")||t.includes("recreational drug")?"Habits":t.includes("oxygen")||t.includes("pulse")||t.includes("blood pressure")||t.includes("respiratory")||t.includes("temperature")||t.includes("blood glucose")||t.includes("weight")||t.includes("height")?"Vital Signs":t.includes("general condition")||t.includes("pallor")||t.includes("chest")||t.includes("abdomen")||t.includes("vaginal")||t.includes("extremities")?"General Examination":t.includes("impression")?"Impression":t==="plan"||t.includes("immediate intervention")?"Plan":"Other"},$e=s=>s!=null&&`${s}`.trim()!=="",ie=s=>{if(!s)return"";if(s.diagnosisDisplay)return s.diagnosisDisplay;const t=Vs(s);if($e(t))return t;const r=s?.value_text??s?.valueText;if($e(r))return r;const u=s?.value_numeric??s?.valueNumeric??s?.value_number??s?.valueNumber;if($e(u)){const P=s?.value_modifier??s?.valueModifier,b=$e(P)?` ${P}`:"";return`${u}${b}`}const y=s?.value_datetime??s?.valueDatetime??s?.valueDateTime;if($e(y))return U.toStandardHisDisplayFormat(y);const g=s?.value_date??s?.valueDate;if($e(g))return U.toStandardHisDisplayFormat(g);const h=s?.value_boolean??s?.valueBoolean;if($e(h))return String(h);if($e(s?.value))return s.value;const k=s?.value_coded??s?.valueCoded;return $e(k)?k:""},Ge=(s,t=!1)=>Promise.all(s.map(async r=>{const u=V(r),y=/^\d+$/.test(u)&&await vt.getConceptName(Number(u))||u,g=t&&(!y||/^\d+$/.test(y));return!_l(y)&&!g?y===u?r:{...r,concept_name:y}:{...r,concept_name:g?"Diagnosis":y,diagnosisDisplay:await Sl(r,h=>vt.getConceptName(h))}})),ht=(s,t=!1)=>{const r=s.filter(h=>V(h).toLowerCase()==="presenting complaints"),u=s.filter(h=>V(h).toLowerCase()==="presenting history"),g=[...s.filter(h=>{const k=V(h).toLowerCase();return k!=="presenting complaints"&&k!=="presenting history"})];if(r.length>0){const h=r.map(k=>String(ie(k)).trim()).filter(Boolean);h.length>0&&g.push({...r[0],concept_name:"Presenting Complaints",value_text:h.join(", ")})}if(t)g.push(...u);else if(u.length>0){const h=u.reduce((k,P)=>{const b=new Date(k?.obs_datetime||0).getTime();return new Date(P?.obs_datetime||0).getTime()>b?P:k});g.push(h)}return g},W=(s,t)=>{const r=(s||[]).find(h=>{const k=j(V(h));return t.some(P=>P(k))});if(!r)return"";const u=String(ie(r)??"").trim(),y=j(V(r)),g=Ot(r);return u&&g&&/(?:oxygen saturation|spo2|sao2)/.test(y)?`${u}${/%\s*$/.test(u)?"":"%"} (${g==="Yes"?"on oxygen":"room air"})`:u},Vt=Z(()=>{const s=N.value?.["Physical Examination"]||[];return{generalCondition:W(s,[t=>t.includes("general condition")]),temperature:W(s,[t=>t==="temperature"||t.includes("temperature")]),pulseRate:W(s,[t=>t.includes("pulse rate")||t==="pulse rate"||t==="pulse"]),bloodPressure:W(s,[t=>t.includes("blood pressure")]),respiratoryRate:W(s,[t=>t.includes("respiratory rate")||t.includes("respiratory")]),eyes:W(s,[t=>t==="eyes"||t.includes("eyes")]),mouth:W(s,[t=>t==="mouth"||t.includes("mouth")]),neck:W(s,[t=>t==="neck"||t.includes("neck")]),chestExamination:W(s,[t=>t.includes("chest examination")]),endocrineExamination:W(s,[t=>t.includes("endocrine examination")]),abdominalExamination:W(s,[t=>t.includes("abdominal examination")]),motorResponse:W(s,[t=>t.includes("motor response")]),verbalResponse:W(s,[t=>t.includes("verbal response")]),eyeOpeningResponse:W(s,[t=>t.includes("eye opening response")||t.includes("eye response")]),cranialNerves:W(s,[t=>t.includes("cranial")]),grossMotor:W(s,[t=>t.includes("gross motor")]),sensation:W(s,[t=>t==="sensation"||t.includes("sensation")]),pulsations:W(s,[t=>t.includes("pulsations")]),rectalExamination:W(s,[t=>t.includes("rectal examination")]),extremities:W(s,[t=>t==="extremities"||t.includes("extremities")])}}),Gt=Z(()=>{const s=N.value?.["Initial Management"]||[];return{clerkName:W(s,[t=>t.includes("clerk name")]),designation:W(s,[t=>t.includes("designation")]),signature:W(s,[t=>t.includes("signature")])}}),zt=Z(()=>{const s=N.value?.["Presenting Complaints"]||[];return{complaints:W(s,[t=>t==="presenting complaints"||t.includes("presenting complaints")]),history:W(s,[t=>t==="presenting history"||t.includes("presenting history")])}}),jt=Z(()=>{const s=N.value?.["Past Medical History"]||[];return pe(s)}),Et=s=>{const t=[],r=[];return s.forEach((u,y)=>{(y%2===0?t:r).push(u)}),{left:t,right:r}},nt=Z(()=>{const s=N.value?.["Review of Systems"]||[];return pe(s)}),Ut=Z(()=>Et(nt.value)),Ye=Z(()=>{const s=N.value?.["Past Surgical History"]||[];return pe(s)}),ae=Z(()=>{const s=N.value?.["Family History"]||[];return pe(s)}),bt=Z(()=>{const s=N.value?.["Social History"]||[];return pe(s)}),ot=Z(()=>{const s=N.value?.["Gynecological History"]||[];return pe(s)}),It=Z(()=>{const s=Y.value?.["Presenting Complaints"]||[];return{complaints:W(s,[t=>t==="presenting complaints"||t.includes("presenting complaints")]),history:ct(s.filter(t=>j(V(t)).includes("presenting history")).map(ie)).join(`
`)}}),At=Z(()=>{const s=Y.value?.["Physical Examination"]||[],t=c=>W(s,c),r=t([c=>c==="auscultation"||c.includes("auscultation")&&!c.includes("lung")]),u=t([c=>c==="region"||c.includes("region")]),y=t([c=>c==="inspection"||c.includes("inspection")]),g=t([c=>c.includes("light palpation")]),h=t([c=>c.includes("deep palpation")]),k=t([c=>c.includes("auscultation")&&c!=="auscultation"&&!c.includes("lung")]),P=t([c=>c==="auscultation lung"||c==="auscultation_lung"]),b=j(t([c=>c.includes("trachea")])),_=b?b.includes("central")?"Central":"Deviated":"",p=t([c=>c.includes("jvp")]),w=t([c=>c.includes("shifting dullness")]),R=t([c=>c.includes("fluid thrill")]);return{general:t([c=>c==="general"||c.includes("general")]),temperature:t([c=>c.includes("temperature")]),pulseRate:t([c=>c==="pulse rate"||c.includes("pulse rate")]),bloodPressureReason:t([c=>c==="blood pressure"]),systolic:t([c=>c.includes("systolic")]),diastolic:t([c=>c.includes("diastolic")]),respiratoryRate:t([c=>c.includes("respiratory rate")||c==="respiratory rate"]),oxygenSaturation:t([c=>c.includes("oxygen saturation")]),pupilsSymmetrical:t([c=>c.includes("pupils symmetrical")]),conjunctiva:t([c=>c.includes("conjunctiva")]),oralKs:t([c=>c.includes("oral ks")]),oralThrush:t([c=>c.includes("oral thrush")||c.includes("candidosis")]),lymphadenopathy:t([c=>c.includes("lymphadenopathy")]),jvpRaised:p&&/^\d+(\.\d+)?$/.test(p)?`${p} cm`:p,headNeckOther:t([c=>c==="other"]),trachea:_,symmetricalExpansion:t([c=>c.includes("symmetrical expansion")]),symmetricalExpansionDescription:t([c=>c==="description"||c.includes("description")&&!c.includes("additional")]),apexBeat:t([c=>c.includes("apex beat")]),apexPosition:t([c=>c==="positioning"]),thrillHeaves:t([c=>c.includes("thrill heaves")]),thrillHeavesDetails:t([c=>c==="specify"]),auscultationHeart:r,lungCondition:t([c=>c.includes("lung condition")||c==="condition"]),lungPosition:t([c=>c.includes("lung position")]),lungAuscultation:P,abdomenRegion:u,abdomenInspection:y,abdomenLightPalpation:g,abdomenDeepPalpation:h,abdomenAuscultation:k,abdomenShiftingDullness:w,abdomenFluidThrill:R,oedema:t([c=>c.includes("oedema")]),skinRash:t([c=>c.includes("skin rash")||c==="rash"]),herpesScar:t([c=>c.includes("herpes zoster")]),neckStiffness:t([c=>c.includes("neck stiffness")]),eyeOpeningResponse:t([c=>c.includes("eye opening response")]),verbalResponse:t([c=>c.includes("verbal response")]),motorResponse:t([c=>c.includes("motor response")]),gcsScore:t([c=>["gcsscore","gcs score","glasgow coma scale"].includes(c)]),cnPupil:t([c=>c==="pupil"||c.includes("pupil:")]),cnVisualField:t([c=>c.includes("visual field")]),cnEyeMovements:t([c=>c.includes("eye movements")&&c.includes("nystagmus")]),cnFacial:t([c=>c.includes("facial")||c.includes("eye movements/sensation")]),cnHearing:t([c=>c.includes("hearing")]),cnTongue:t([c=>c.includes("tongue movement")||c.includes("tongue")]),cnCoughGag:t([c=>c.includes("cough")||c.includes("gag")]),pnPower:t([c=>c==="power"||c.includes("power")]),pnTone:t([c=>c==="tone"||c.includes("tone")]),pnReflexes:t([c=>c.includes("reflexes")]),pnPlantars:t([c=>c.includes("plantars")]),pnSensation:t([c=>c==="sensation"||c.includes("sensation")&&!c.includes("facial")]),pnCoordination:t([c=>c.includes("coordination")]),pnGait:t([c=>c==="gait"])}}),qe=s=>{const t=s?.children??s?.child??s?.groupMembers??[];return Array.isArray(t)?t:[]},ft=s=>s.flatMap(t=>qe(t).map(r=>({zone:String(ie(r)??"").trim(),findings:qe(r).map(u=>({title:V(u),value:String(ie(u)??"").trim()})).filter(u=>u.title&&u.value)}))).filter(t=>t.zone&&t.findings.length>0),_t=Z(()=>{const s=B.value||[],t=r=>s.filter(u=>qe(u).length>0&&r(j(V(u))));return{respiratory:ft(t(r=>r.includes("lung position"))),abdomen:ft(t(r=>r==="palpation"))}}),$t=Z(()=>{const s=Y.value?.["Review of Systems"]||[];return pe(s,{flattenChildren:!0,preserveValues:!0})}),Pt=Z(()=>Et($t.value)),lt=s=>{const t=new Map;return s.forEach(r=>{const u=String(V(r));if(!u)return;const y=new Date(r?.obs_datetime||0).getTime(),g=t.get(u),h=g?new Date(g?.obs_datetime||0).getTime():-1;(!g||y>=h)&&t.set(u,r)}),Array.from(t.values())},Qe=s=>[...s||[]].sort((t,r)=>new Date(r?.obs_datetime||0).getTime()-new Date(t?.obs_datetime||0).getTime()),z=s=>{const t=new Set;return(s||[]).filter(r=>{if(qe(r).length>0)return!0;const u=j(ie(r)),y=u==="diagnosis name unavailable"?Fs(r)??r?.value_text??r?.value:"",g=JSON.stringify([V(r),u,y]);return t.has(g)?!1:(t.add(g),!0)})},o=(s,t=[])=>{const r={};for(const u of t)s[u]&&(r[u]=s[u]);return Object.entries(s).forEach(([u,y])=>{r[u]||(r[u]=y)}),r},N=Z(()=>{const s={},t=ht(L.value);for(const r of t){const u=Nt(V(r));s[u]||(s[u]=[]),s[u].push(r)}return o(s,["Presenting Complaints","Past Medical History","Past Surgical History","Family History","Social History","Allergies","Gynecological History","Review of Systems","Physical Examination","Working Differential Diagnosis","Investigations","Initial Management","Other"])}),Y=Z(()=>{const s={},t=ht(B.value,!0);for(const r of t){const u=ia(V(r));s[u]||(s[u]=[]),s[u].push(r)}return o(s,aa)}),v=Z(()=>{const s={};for(const t of D.value){const r=Ft(V(t));s[r]||(s[r]=[]),s[r].push(t)}return o(s,["Complaints","Obstetric And Gynaecology History","Medical History","Habits","Vital Signs","General Examination","Impression","Plan"])}),f=async()=>{Q.value=!0;try{const t=(await te(S.SURGICAL_NOTES_TEMPLATE)).flatMap(g=>g.obs||[]),r=t.map(g=>U.toStandardHisFormat(g?.obs_datetime)).filter(Boolean).sort().pop(),u=r?t.filter(g=>U.toStandardHisFormat(g?.obs_datetime)===r):[],y=await Ge(u);L.value=lt(y)}catch(s){console.error("Failed to load surgical notes records:",s),L.value=[]}finally{Q.value=!1}},q=async()=>{Se.value=!0;try{const t=(await te(S.MEDICAL_IN_PATIENT)).flatMap(u=>u.obs||[]),r=await Ge(Qe(t));B.value=z(r)}catch(s){console.error("Failed to load medical inpatient records:",s),B.value=[]}finally{Se.value=!1}},de=async()=>{ce.value=!0;try{const t=(await te(S.GYNEACOLOGY_WARD)).flatMap(g=>g.obs||[]),r=t.map(g=>U.toStandardHisFormat(g?.obs_datetime)).filter(Boolean).sort().pop(),u=r?t.filter(g=>U.toStandardHisFormat(g?.obs_datetime)===r):[],y=await Ge(u);D.value=lt(y)}catch(s){console.error("Failed to load gyneacology ward records:",s),D.value=[]}finally{ce.value=!1}},is={all:"Clinical Notes",surgical:"Surgical Notes",gyneacology:"Gyneacology Ward",medical:"Medical Inpatient"},Wt=async()=>{await Os(),await new Promise(s=>{if(typeof window>"u"||!window.requestAnimationFrame){s();return}window.requestAnimationFrame(()=>window.requestAnimationFrame(()=>s()))})},as=s=>s.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;"),ns=()=>{const s=window.open("","_blank","width=900,height=1000");return s?(s.document.open(),s.document.write("<!doctype html><html><head><title>Preparing clinical notes...</title></head><body>Preparing clinical notes...</body></html>"),s.document.close(),s):(st("Please allow pop-ups to download clinical notes."),null)},os=s=>{s.querySelectorAll("button, .clinical-notes-actions, .navigation-arrows, .scroll-indicator, .menu-trigger, .expand-icon, .refresh-btn, .actions, .demographics-actions, .three-dot-menu, .patient-card-menu, ion-icon, ion-button").forEach(t=>t.remove()),s.querySelectorAll(".apexcharts-toolbar, .apexcharts-menu, .apexcharts-zoom-icon, .apexcharts-zoomin-icon, .apexcharts-zoomout-icon, .apexcharts-pan-icon, .apexcharts-reset-icon, .apexcharts-menu-icon").forEach(t=>t.remove()),s.querySelectorAll(".apexcharts-legend").forEach(t=>t.remove())},zs=()=>{const s=document.querySelector(".clinical-notes-section"),t=s?.querySelector(".clinical-notes-demographics")?.cloneNode(!0),r=s?.querySelector(".clinical-notes-list")?.cloneNode(!0);if(t&&os(t),r&&os(r),!r)return"";const u=is[a.value],y=!!r.querySelector(".clinical-notes-list-header");return`
            <main class="clinical-notes-print-document">
                ${t?`<section class="clinical-notes-print-demographics">${t.innerHTML}</section>`:""}
                ${y?"":`<h1 class="notes-print-title">${as(u)}</h1>`}
                ${r.outerHTML}
            </main>
        `},js=(s,t)=>`
<!doctype html>
<html>
<head>
<meta charset="utf-8" />
<title>${as(t)}</title>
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
`,ls=async s=>{await Wt();const t=zs();if(!t.trim()){s.close(),st("No clinical notes content available to download.");return}const r=is[a.value];s.document.open(),s.document.write(js(t,r)),s.document.close()},Yt=async()=>{const s=ns();s&&await ls(s)},Us=async()=>{if(!at.value.length){st("No clinical notes records available to download.");return}const s=ns();if(!s)return;const t={...Ve.value};Ve.value=at.value.reduce((r,u)=>(r[u.id]=!0,r),{...Ve.value});try{await Wt(),typeof window<"u"&&window.dispatchEvent(new Event("resize")),await Wt(),await ls(s)}finally{Ve.value=t}},Ws=async()=>{if(a.value==="all"){await Us();return}if(a.value==="surgical"){if(!L.value.length){st("No surgical notes records available to download.");return}await Yt();return}if(a.value==="medical"){if(!B.value.length){st("No medical inpatient records available to download.");return}await Yt();return}if(a.value==="gyneacology"){if(!D.value.length){st("No gyneacology ward records available to download.");return}await Yt();return}st("Please select Surgical Notes, Gyneacology, Medical Inpatient, or All to download.")},j=s=>String(s??"").trim().toLowerCase(),te=async s=>{const t=await Lt.getObsByEncounterId(s),r=Dt();return t.filter(u=>!u?.voided).map(u=>({...u,obs:(u?.obs||[]).filter(y=>!y||y.voided||d.programFilter&&!d.programFilter(kl(y,u))?!1:r.hasSelection?u.status==="unsaved"&&!y.obs_datetime&&!y.encounter_datetime?r.matchesObs({...y,encounter_datetime:u.encounter_datetime}):r.matchesObs(y):!0)})).filter(u=>u.obs.length>0)},oe=s=>{if(!Array.isArray(s)||s.length===0)return null;const t=r=>{const u=r?.encounter_datetime;if(u){const g=new Date(u).getTime();if(Number.isFinite(g))return g}const y=(r?.obs||[]).map(g=>new Date(g?.obs_datetime||0).getTime()).filter(g=>Number.isFinite(g)&&g>0);return y.length?Math.max(...y):-1};return s.reduce((r,u)=>t(u)>t(r)?u:r,s[0])},Ee=s=>{const t=new Date(s);if(!Number.isFinite(t.getTime()))return"";const r=t.toLocaleDateString("en-US",{month:"long",day:"numeric",year:"numeric"}),u=t.toLocaleTimeString("en-US",{hour:"numeric",minute:"2-digit",second:"2-digit",hour12:!0});return`${r} at ${u}`},Ie=async s=>{const t=Number(s);if(!Number.isFinite(t)||t<=0)return"Unknown";if(Me.has(t))return Me.get(t);try{const r=await Xi.getUserByID(t),u=r?.name||r?.username||`User #${t}`;return Me.set(t,u),u}catch{const u=`User #${t}`;return Me.set(t,u),u}},X=(s,t)=>{const r=(s||[]).find(u=>t(j(V(u))));return r?String(ie(r)??"").trim():""},Ys=s=>s?.value_coded??s?.valueCoded??s?.answer_concept_id??s?.value?.concept_id??s?.value?.conceptId??s?.value?.concept?.concept_id??s?.value?.concept?.id,rt=s=>s?Lt.flattenObservationTree(Array.isArray(s?.obs)?s.obs:[]):[],rs=s=>{const t=s?.encounter_datetime||s?.obs?.[0]?.obs_datetime;if(!t)return"";try{return U.toStandardHisFormat(t)}catch{return""}},qt=(s,t)=>{const r=Array.isArray(s)?s.filter(Boolean):[],u=t?r.filter(y=>rs(y)===t):[];return oe(u.length?u:r)},Kt=s=>{const t=s?.obs||s?.children||s?.child||s?.groupMembers||[];return Array.isArray(t)?t:[]},cs=s=>s.includes("workstation")||s==="location"||s.includes("patient care area")||s.includes("triage result")||s.includes("triage category"),qs=s=>/\b(hour|hours|day|days|week|weeks|month|months|year|years|minute|minutes)\b/i.test(s),Ct=s=>/^\d+(\.\d+)?$/.test(s.trim()),ds=async s=>{const t=String(s??"").trim(),r=Number(t);if(!t||!Number.isFinite(r)||r<=0)return"";if(ze.has(r))return ze.get(r)||"";try{const u=String(await vt.getConceptName(r)||"").trim();return ze.set(r,u),u}catch{return ze.set(r,""),""}},us=async s=>{const t=String(s??"").trim();return!t||!Ct(t)?t:await ds(t)||t},Ks=(s,t)=>{const r=String(s??"").trim(),u=String(t??"").trim();return r?u&&r.toLowerCase().includes(u.toLowerCase())?r:u?`${r} ${u}`:r:""},ms=s=>!s||Ct(s)||cs(s)||s==="presenting complaints"||s==="presenting complaint"||s.includes("duration")||s.includes("workstation"),Zs=async s=>{const t=Array.isArray(s?.obs)?s.obs:[],r=[],u=async g=>{const h=String(await us(V(g))).trim(),k=j(h),b=String(ie(g)??"").trim().split(" - ")[0].trim(),_=Ys(g),p=b&&Ct(b)&&await ds(_??b)||b;return!p||qs(p)||Ct(p)?ms(k)?"":h:p},y=g=>{const h=String(g??"").trim();h&&!r.includes(h)&&r.push(h)};for(const g of t){const h=j(await us(V(g)));if(!h||cs(h))continue;const k=r.length;(await Promise.all(Kt(g).map(u))).filter(Boolean).forEach(y),r.length===k&&y(await u(g))}return r.length||(await Promise.all(rt(s).map(u))).filter(Boolean).forEach(y),r.length?r.map((g,h)=>`(${h+1}). ${g}`).join(", "):"N/A"},Xs=(s,t)=>{const r=X(s,$=>$.includes("temperature")),u=X(s,$=>$==="pulse"||$.includes("pulse rate")),y=X(s,$=>$.includes("heart rate")),g=X(s,$=>$.includes("systolic")),h=X(s,$=>$.includes("diastolic")),k=X(s,$=>$.includes("respiratory")),P=(s||[]).find($=>/(?:oxygen saturation|spo2|sao2)/.test(j(V($)))),b=P?String(ie(P)??"").trim():"",_=Ot(P),p=X(s,$=>$.includes("glucose")&&!$.includes("unit")),w=X(s,$=>$.includes("glucose")&&$.includes("unit"))||(p?"mmol/l":""),R=X(s,$=>$==="avpu"||$.includes("avpu"))||X(t,$=>$==="avpu"||$.includes("avpu")||$.includes("level of consciousness")),c=[];return r&&c.push(`Temperature: ${r} °C`),u&&c.push(`Pulse: ${u} bpm`),y&&c.push(`Heart: ${y} bpm`),(g||h)&&c.push(`BP: ${g||"-"}${h?`/${h}`:""} mmHg`),k&&c.push(`Respiratory: ${k} breaths/min`),b&&c.push(`Oxygen: ${b}${/%\s*$/.test(b)?"":"%"}${_?` (${_==="Yes"?"on oxygen":"room air"})`:""}`),p&&c.push(`Glucose: ${Ks(p,w)}`),R&&c.push(`AVPU: ${R}`),c.length?c.join(" "):"N/A"},ps=(s,t)=>s?.obs_datetime||s?.obsDatetime||s?.date_created||t,Js=s=>{const t=U.toStandardHisDisplayFormat(s),r=U.toStandardHisTimeFormat(s);return[t,r].filter(Boolean).join(" ")},Qs=s=>{const t=String(ie(s)??"").trim(),r=Number.parseFloat(t);return Number.isFinite(r)?r:null},ei=async s=>{const t={systolic:[],diastolic:[],temperature:[],heartRate:[],respiratoryRate:[],oxygenSaturation:[],glucose:[],peakExpiratoryFlowRate:[],urineDipstickKetones:[]};for(const u of s||[]){const g=(Array.isArray(u?.obs)?u.obs:[]).filter(h=>j(V(h))==="triage result"&&Kt(h).length>0);for(const h of g){const k=Lt.flattenObservationTree(Kt(h)),P=ps(h,u?.encounter_datetime);for(const b of k){const _=j(V(b)),p=Qs(b);if(p===null)continue;const w=ps(b,P),R=w?Js(w):"";R&&(_.includes("systolic")?t.systolic.push({x:R,y:p}):_.includes("diastolic")?t.diastolic.push({x:R,y:p}):_.includes("temperature")?t.temperature.push({x:R,y:p}):_.includes("heart rate")?t.heartRate.push({x:R,y:p}):_.includes("respiratory")?t.respiratoryRate.push({x:R,y:p}):_.includes("oxygen")||_.includes("spo2")||_.includes("sao2")?t.oxygenSaturation.push({x:R,y:p}):_.includes("glucose")?t.glucose.push({x:R,y:p}):_.includes("peak expiratory")?t.peakExpiratoryFlowRate.push({x:R,y:p}):_.includes("urine")&&_.includes("ketone")&&t.urineDipstickKetones.push({x:R,y:p}))}}}return Object.values(t).some(u=>u.length>0)?{charts:[{key:"bloodPressure",title:"Blood Pressure (BP)",series:[{name:"Systolic",data:t.systolic},{name:"Diastolic",data:t.diastolic}],colors:["#2563eb","#e11d48"]},{key:"temperature",title:"Temperature (°C)",series:[{name:"Temperature",data:t.temperature}],colors:["#8b5cf6"]},{key:"heartRate",title:"Heart Rate (bpm)",series:[{name:"Heart Rate",data:t.heartRate}],colors:["#14b8a6"]},{key:"respiratoryRate",title:"Respiratory Rate (breaths/min)",series:[{name:"Respiratory Rate",data:t.respiratoryRate}],colors:["#db2777"]},{key:"oxygenSaturation",title:"Oxygen Saturation (O₂ Sat)",series:[{name:"Oxygen Saturation",data:t.oxygenSaturation}],colors:["#f59e0b"]},{key:"glucose",title:"Glucose (mmol/L)",series:[{name:"Glucose",data:t.glucose}],colors:["#0891b2"]},{key:"peakExpiratoryFlowRate",title:"Peak Expiratory Flow Rate (L/min)",series:[{name:"PEFR",data:t.peakExpiratoryFlowRate}],colors:["#16a34a"]},{key:"urineDipstickKetones",title:"Urine Dipstick Ketones",series:[{name:"Ketones",data:t.urineDipstickKetones}],colors:["#7c3aed"]}]}:null},ti=async()=>{ge.value=!0,xe.value=null;try{const s=await te(S.VITALS);xe.value=await ei(s||[])}catch(s){console.error("Failed to load monitoring chart records:",s),xe.value=null}finally{ge.value=!1}},si=[ue.phala,ue.water,ue.oralFluids,ue.ivFluids],ii=[ue.urineVolume,ue.urineAppearance,ue.vomitVolume,ue.vomitColour],ai=[ue.bristolType,ue.stoolColour,ue.sampleSent,ue.labPanel],Zt=(s,t)=>t.map(r=>{const u=(s||[]).filter(g=>j(V(g))===j(r)),y=ct(u.map(g=>ie(g)));return y.length===0?null:{title:r,value:y.join(", ")}}).filter(Boolean),vs=s=>s.reduce((t,r)=>{const u=Number.parseFloat(String(r.value));return Number.isFinite(u)?t+u:t},0),ni=async s=>{const t=(s||[]).filter(Boolean).map(r=>{const u=rt(r),y=X(u,c=>c===j(ue.entryDate)),g=X(u,c=>c===j(ue.entryTime)),h=Zt(u,si),k=Zt(u,ii),P=Zt(u,ai),b=X(u,c=>c===j(ue.comments)),_=vs(h),p=vs(k.filter(c=>[ue.urineVolume,ue.vomitVolume].includes(c.title))),w=_-p,R=new Date(r?.encounter_datetime||r?.obs?.[0]?.obs_datetime||0).getTime();return{id:r?.encounter_id||r?.encounterId||`${y}-${g}-${R}`,entryDate:y||U.toStandardHisDisplayFormat(r?.encounter_datetime||r?.obs?.[0]?.obs_datetime),entryTime:g||U.toStandardHisTimeFormat(r?.encounter_datetime||r?.obs?.[0]?.obs_datetime),intake:h,output:k,stool:P,comments:b,totalIntake:_,totalOutput:p,balance:w,balanceLabel:`${w>0?"+":""}${w} mL`,createdAt:R}}).filter(r=>r.intake.length||r.output.length||r.stool.length||r.comments).sort((r,u)=>u.createdAt-r.createdAt);return t.length?{entries:t}:null},oi=async()=>{ye.value=!0,Ae.value=null;try{const s=await te(S.FLUID_BALANCE_AND_STOOL_MONITORING);Ae.value=await ni(s||[])}catch(s){console.error("Failed to load fluid balance and stool monitoring records:",s),Ae.value=null}finally{ye.value=!1}},li=async()=>{Ne.value=!0,le.value=null;try{const[s,t,r,u,y]=await Promise.all([te(S.TRIAGE_RESULT),te(S.TRIAGE_PRESENTING_COMPLAINTS),te(S.PRESENTING_COMPLAINTS),te(S.VITALS),te(S.CONSCIOUSNESS)]),g=[...t||[],...r||[]],h=oe(s||[]),k=oe([oe(g),oe(u||[]),oe(y||[])].filter(Boolean)),P=h||k;if(!P)return;const b=rs(P),_=qt(g,b),p=qt(u||[],b),w=qt(y||[],b),R=rt(h),c=rt(p),$=rt(w),G=await Zs(_),fe=Xs(c,$),ne=X(R,_e=>_e.includes("triage")&&(_e.includes("category")||_e.includes("result")||_e.includes("cat")))||"N/A",re=X(R,_e=>_e.includes("patient care area"))||X(R,_e=>_e==="location")||"N/A",Oe=h?.provider_id||h?.provider?.id||h?.creator||P?.provider_id||P?.provider?.id||P?.creator,F=await Ie(Oe),T=Ee(h?.encounter_datetime||P?.encounter_datetime||P?.obs?.[0]?.obs_datetime),Pe=T?`created by ${F} on ${T}.`:`created by ${F}.`;le.value={presentingComplaints:G,vitalSigns:fe,triageCategory:ne,patientCareArea:re,createdByLine:Pe}}catch(s){console.error("Failed to load triage information:",s),le.value=null}finally{Ne.value=!1}},ct=s=>{const t=(s||[]).map(r=>String(r??"").trim()).filter(Boolean);return Array.from(new Set(t))},pe=(s,t)=>{const r=t?.flattenChildren?Lt.flattenObservationTree(s||[]):s||[];return(t?.preserveValues?z(r):lt(r)).map(y=>{const g=String(V(y)||"").trim()||"Observation";let h=String(ie(y)??"").trim();if(!h)return null;const k=Ot(y);return k&&/(?:oxygen saturation|spo2|sao2)/.test(j(g))&&(h=`${h}${/%\s*$/.test(h)?"":"%"} (${k==="Yes"?"on oxygen":"room air"})`),{title:g,value:h}}).filter(Boolean)},ri=async()=>{Ce.value=!0,he.value=null;try{const s=[S.AIRWAY_ASSESSMENT,S.BREATHING_ASSESSMENT,S.CIRCULATION_ASSESSMENT,S.DISABILITY_ASSESSMENT,S.EXPOSURE_ASSESSMENT],t=await Promise.all(s.map(p=>te(p))),r=new Map(s.map((p,w)=>[p,t[w]||[]])),u=t.flat(),y=oe(u);if(!y)return;const g=U.toStandardHisFormat(y?.encounter_datetime)||"",h=[{id:S.AIRWAY_ASSESSMENT,title:"Airway"},{id:S.BREATHING_ASSESSMENT,title:"Breathing"},{id:S.CIRCULATION_ASSESSMENT,title:"Circulation"},{id:S.DISABILITY_ASSESSMENT,title:"Disability"},{id:S.EXPOSURE_ASSESSMENT,title:"Exposure"}],k={};for(const p of h){const w=r.get(p.id)||[],c=(g?w.filter(G=>U.toStandardHisFormat(G?.encounter_datetime)===g):w).flatMap(G=>G?.obs||[]),$=pe(c);$.length&&(k[p.title]=$)}const P=await Ie(y?.provider_id),b=Ee(y?.encounter_datetime),_=b?`created by ${P} on ${b}.`:`created by ${P}.`;he.value={sections:k,createdByLine:_}}catch(s){console.error("Failed to load primary survey:",s),he.value=null}finally{Ce.value=!1}},ci=async()=>{Ue.value=!0,we.value=null;try{const s=[S.ALLERGIES,S.REVIEW_OF_SYSTEMS,S.MEDICAL_HISTORY,S.OBSTETRIC_HISTORY,S.SUMMARY_ASSESSMENT,S.PRESCRIPTION,S.PRESENTING_COMPLAINTS,S.TRIAGE_PRESENTING_COMPLAINTS],t=await Promise.all(s.map(ne=>te(ne))),r=new Map(s.map((ne,re)=>[ne,t[re]||[]])),u=t.flat(),y=oe(u);if(!y)return;const g=U.toStandardHisFormat(y?.encounter_datetime)||"",h=(ne,re)=>{if(!re.length)return ne;const Oe=re.map(F=>F.toLowerCase());return ne.filter(F=>{const T=(F.title||"").toLowerCase();return Oe.some(Pe=>T.includes(Pe))})},k=async(ne,re)=>{const Oe=g?ne.filter(Le=>U.toStandardHisFormat(Le?.encounter_datetime)===g):ne,F=oe(Oe),T=Oe.flatMap(Le=>Le?.obs||[]);let Pe=pe(T,{flattenChildren:re?.flattenChildren});re?.filterTitleIncludes?.length&&(Pe=h(Pe,re.filterTitleIncludes));const _e=await Ie(F?.provider_id),dt=Ee(F?.encounter_datetime),et=dt?`${_e} ${dt}`:_e;return{items:Pe,createdByLine:et?` ${et}`:""}},P=await k([...r.get(S.PRESENTING_COMPLAINTS)||[],...r.get(S.TRIAGE_PRESENTING_COMPLAINTS)||[]],{flattenChildren:!0}),b=await k(r.get(S.ALLERGIES)||[]),_=await k(r.get(S.PRESCRIPTION)||[],{filterTitleIncludes:["medication history"]}),p=r.get(S.MEDICAL_HISTORY)||[],w=r.get(S.OBSTETRIC_HISTORY)||[],R=[...p,...w],c=await k(R),$=await k(r.get(S.REVIEW_OF_SYSTEMS)||[]),G=r.get(S.SUMMARY_ASSESSMENT)||[],fe=await k(G,{filterTitleIncludes:["last meal","meal"]});we.value={cards:{symptoms:P,events:$,allergies:b,medications:_,priorConditions:c,lastMeal:fe}}}catch(s){console.error("Failed to load SAMPLE history:",s),we.value=null}finally{Ue.value=!1}},di=async()=>{Ze.value=!0,We.value=null;try{const s=[S.GENERAL_INFORMATION,S.HEAD_AND_NECK_ASSESSMENT,S.CHEST_ASSESSMENT,S.ABDOMEN_AND_PELVIS_ASSESSMENT,S.EXTREMITIES_ASSESSMENT,S.NEUROLOGICAL_EXAMINATION],t=await Promise.all(s.map(p=>te(p))),r=new Map(s.map((p,w)=>[p,t[w]||[]])),u=t.flat(),y=oe(u);if(!y)return;const g=U.toStandardHisFormat(y?.encounter_datetime)||"",h=[{id:S.GENERAL_INFORMATION,title:"General Information"},{id:S.HEAD_AND_NECK_ASSESSMENT,title:"Head and Neck"},{id:S.CHEST_ASSESSMENT,title:"Chest"},{id:S.ABDOMEN_AND_PELVIS_ASSESSMENT,title:"Abdomen and Pelvis"},{id:S.EXTREMITIES_ASSESSMENT,title:"Extremities"},{id:S.NEUROLOGICAL_EXAMINATION,title:"Neurological"}],k={};for(const p of h){const w=r.get(p.id)||[],c=(g?w.filter(G=>U.toStandardHisFormat(G?.encounter_datetime)===g):w).flatMap(G=>G?.obs||[]),$=pe(c);$.length&&(k[p.title]=$)}const P=await Ie(y?.provider_id),b=Ee(y?.encounter_datetime),_=b?`created by ${P} on ${b}.`:`created by ${P}.`;We.value={sections:k,createdByLine:_}}catch(s){console.error("Failed to load secondary survey:",s),We.value=null}finally{Ze.value=!1}},ui=async()=>{it.value=!0,He.value=null;try{const t=(await Promise.all(fl.map(p=>te(p)))).flat(),r=oe(t);if(!r)return;const u=Qe(t.flatMap(rt).filter(p=>!p?.voided)),y=await Ge(u,!0),g={},h=pe(y,{preserveValues:!0});if(!h.length)return;g.Diagnoses=h;const k=u[0],P=k?.provider_name||await Ie(k?.provider_id??r?.provider_id),b=Ee(k?.obs_datetime||r?.encounter_datetime),_=b?`Latest entry by ${P} on ${b}.`:`Latest entry by ${P}.`;He.value={sections:g,createdByLine:_}}catch(s){console.error("Failed to load diagnosis:",s),He.value=null}finally{it.value=!1}},mi=async()=>{ee.value=!0,Be.value=null;try{const s=[S.BEDSIDE_INVESTIGATION_PLAN,S.LAB_ORDERS_PLAN],t=await Promise.all(s.map(b=>te(b))),r=new Map(s.map((b,_)=>[b,t[_]||[]])),u=t.flat(),y=oe(u);if(!y)return;const g=U.toStandardHisFormat(y?.encounter_datetime)||"",h=async b=>{const _=g?b.filter(fe=>U.toStandardHisFormat(fe?.encounter_datetime)===g):b,p=oe(_),w=_.flatMap(fe=>fe?.obs||[]),R=pe(w),c=await Ie(p?.provider_id),$=Ee(p?.encounter_datetime),G=$?`${c} ${$}`:c;return{items:R,createdByLine:G?` ${G}`:""}},k=await h(r.get(S.LAB_ORDERS_PLAN)||[]),P=await h(r.get(S.BEDSIDE_INVESTIGATION_PLAN)||[]);Be.value={cards:{labOrdersPlan:k,bedsidePlan:P}}}catch(s){console.error("Failed to load laboratory / radiology findings:",s),Be.value=null}finally{ee.value=!1}},gs=async()=>{Xe.value=!0,be.value=null;try{const s=[S.NON_PHARMACOLOGICAL,S.PATIENT_CARE_AREA,S.PRESCRIPTION],t=await Promise.all(s.map(p=>te(p))),r=new Map(s.map((p,w)=>[p,t[w]||[]])),u=Dt(),y=sa(I.patient,p=>u.matchesObs({visit_id:p?.visit_id,obs_datetime:p?.start_date||p?.encounter_date}));if(!t.some(p=>p.length)&&!y.length)return;const g=(p,w=[])=>p.flatMap(R=>(R?.obs||[]).filter(c=>!c?.voided).map(c=>({providerId:Number(c?.provider_id??R?.provider_id)||null,providerName:`${c?.provider_name??""}`.trim(),at:`${c?.obs_datetime||c?.encounter_datetime||R?.encounter_datetime||""}`,title:String(V(c)||"").trim(),value:String(ie(c)??"").trim()})).filter(c=>!w.some($=>c.title.toLowerCase().includes($)))),h=p=>/\d{1,2}:\d{2}/.test(p)?Ee(p):U.toStandardHisDisplayFormat(p),k=async(p,w=!1)=>{const R=p.map(G=>U.toStandardHisFormat(G.at)).filter(Boolean).sort().pop()||"",c=w||u.hasSelection?p:p.filter(G=>U.toStandardHisFormat(G.at)===R);return{submissions:await Promise.all(xl(c).map(async G=>({byLine:[G.providerName||await Ie(G.providerId),h(G.at)].filter(Boolean).join(" · "),items:G.items})))}},P=await k(g(r.get(S.NON_PHARMACOLOGICAL)||[])),b=await k(g(r.get(S.PATIENT_CARE_AREA)||[])),_=await k([...g(r.get(S.PRESCRIPTION)||[],["medication history"]),...y.map(p=>({providerId:null,providerName:p.prescriber,at:p.prescribedAt,title:p.title,value:p.value}))],!0);be.value={cards:{nonPharmacological:P,patientCareArea:b,medications:_}}}catch(s){console.error("Failed to load patient management plan:",s),be.value=null}finally{Xe.value=!1}},pi=async s=>{const t=_=>_.flatMap(p=>p?.obs||[]).filter(p=>!p?.voided&&U.toStandardHisFormat(p?.obs_datetime)===s),[r,u]=(await Promise.all([te(S.PRESENTING_COMPLAINTS),te(S.ASSESSMENT)])).map(t),y=[],g=[];for(const _ of r.filter(p=>j(V(p))==="presenting complaint")){const p=(_?.children||_?.child||[])[0],w=p?V(p):await vt.getConceptName(Number(_?.value_coded))||String(_?.value_text||""),R=String(p?.value_text??"").trim();w&&g.push(R?`${w} (${R})`:w)}g.length&&y.push({title:"Presenting complaints",value:g.join(", ")});const h=X(r,_=>_==="history of presenting complaints");h&&y.push({title:"History of presenting complaints",value:h});const k=[{label:"Eye",concept:"eye opening response",weights:na,letter:"E"},{label:"Verbal",concept:"best verbal response",weights:oa,letter:"V"},{label:"Motor",concept:"best motor response",weights:la,letter:"M"}],b=(await Promise.all(k.map(async _=>{const p=u.find(c=>j(V(c))===_.concept);if(!p)return null;const w=String(p?.value_text||await vt.getConceptName(Number(p?.value_coded))||"").trim(),R=Object.keys(_.weights).find(c=>j(c)===j(w));return{..._,answer:w,score:R?_.weights[R]:null}}))).filter(Boolean);if(b.length){const _=b.map(c=>`${c.label}: ${c.answer}`).join(", "),p=b.length===3&&b.every(c=>c.score!=null),w=p?b.reduce((c,$)=>c+$.score,0):null,R=p?` (${b.map(c=>`${c.letter}${c.score}`).join(" ")})`:"";y.push({title:"Glasgow Coma Scale",value:w!=null?`${w}/15${R} - ${_}`:_})}return y},vi=async s=>{const t=b=>j(V(b))==="notes",r=s.flatMap(b=>b?.obs||[]).filter(b=>!b?.voided),u=b=>new Date(b?.obs_datetime||0).getTime()||0,y=r.filter(b=>t(b)&&String(b?.value_text??"").trim()).sort((b,_)=>u(_)-u(b)).map(b=>({text:String(b.value_text).trim(),dateTime:Ee(b.obs_datetime),author:String(b?.provider_name??"").trim()})),g=r.filter(b=>!t(b));if(!g.length)return{sections:{},createdByLine:"",notes:y,rounds:[]};const h=async b=>{const _=g.filter(ne=>U.toStandardHisFormat(ne.obs_datetime)===b),p=_.reduce((ne,re)=>u(re)>u(ne)?re:ne),w={},R=b?await pi(b):[];R.length&&(w["Ward Round"]=R);const c=pe(await Ge(_),{preserveValues:!0});c.length&&(w["Continuation Sheet"]=c);const $=p.provider_name||await Ie(p.provider_id),G=Ee(p.obs_datetime),fe=G?`created by ${$} on ${G}.`:`created by ${$}.`;return{dateTime:G,sections:w,createdByLine:fe,time:u(p)}},k=[...new Set(g.map(b=>U.toStandardHisFormat(b.obs_datetime)||""))],P=(await Promise.all(k.map(h))).sort((b,_)=>_.time-b.time);return{sections:P[0].sections,createdByLine:P[0].createdByLine,notes:y,rounds:P}},ys=async(s={})=>{Te.value=!0,Re.value=null;try{const t=await te(S.CONTINUATION_SHEET);if(s.withWardRoundEntries){Re.value=await vi(t);return}const r=oe(t);if(!r)return;const u=await Ge(Qe(t.flatMap(_=>_?.obs||[]))),y={},g=pe(u,{preserveValues:!0});g.length&&(y["Continuation Sheet"]=g);const h=u[0],k=h?.provider_name||await Ie(h?.provider_id??r?.provider_id),P=Ee(h?.obs_datetime||h?.encounter_datetime||r?.encounter_datetime),b=P?`Latest entry by ${k} on ${P}.`:`Latest entry by ${k}.`;Re.value={sections:y,createdByLine:b}}catch(t){console.error("Failed to load continuation notes:",t),Re.value=null}finally{Te.value=!1}},gi=async()=>{Fe.value=!0,Je.value=null;try{const s=[S.DISPOSITION,S.AWAITING_SPECIALTY],t=await Promise.all(s.map(F=>te(F))),r=new Map(s.map((F,T)=>[F,t[T]||[]])),u=t.flat(),y=oe(u);if(!y)return;const g=U.toStandardHisFormat(y?.encounter_datetime)||"",h=async F=>{const T=g?F.filter(mt=>U.toStandardHisFormat(mt?.encounter_datetime)===g):F,Pe=oe(T),_e=T.flatMap(mt=>mt?.obs||[]),dt=pe(_e),et=await Ie(Pe?.provider_id),Le=Ee(Pe?.encounter_datetime),ut=Le?`${et} ${Le}`:et;return{items:dt,createdByLine:ut?` ${ut}`:""}},k=F=>{const T=(F||"").toLowerCase().trim();return T?T.includes("admission")||T.includes("ward")||T.includes("bed number")||T.includes("reason for admission")||T.includes("speciality department")?"admission":T.includes("death")||T.includes("cause of death")||T.includes("mortuary")||T.includes("family informed")||T.includes("relationship to deceased")||T.includes("last office")||T.includes("nr10")?"death":T.includes("transfer out")||T.includes("referred out")||T.includes("referral type")||T.includes("facility name")||T.includes("reason for transfer")?"transfer_out":T.includes("discharge home")||T.includes("discharge plan")||T.includes("followup plan")||T.includes("home care")||T.includes("followup details")||T.includes("discharge notes")||T.includes("specialist clinic")?"discharge_home":T.includes("absconded")||T.includes("last seen location")||T.includes("time of absconding")||T.includes("date of absconding")?"absconded":T.includes("refused hospital treatment")||T.includes("reason for refusal")||T.includes("plans to return")||T.includes("date of refusal")||T.includes("witness name")?"refused_treatment":"other":"other"},P=[{key:"admission",title:"Admission"},{key:"death",title:"Death"},{key:"transfer_out",title:"Transfer Out"},{key:"discharge_home",title:"Discharge Home"},{key:"absconded",title:"Absconded"},{key:"refused_treatment",title:"Refused Treatment"},{key:"other",title:"Other Disposition"}],b=await h(r.get(S.AWAITING_SPECIALTY)||[]),_=r.get(S.DISPOSITION)||[],p=g?_.filter(F=>U.toStandardHisFormat(F?.encounter_datetime)===g):_,w=oe(p),R=p.flatMap(F=>F?.obs||[]),c=pe(R),$={};for(const F of c){const T=k(F.title);$[T]||($[T]=[]),$[T].push(F)}const G=await Ie(w?.provider_id),fe=Ee(w?.encounter_datetime),ne=fe?`${G} ${fe}`:G,re=ne?` ${ne}`:"",Oe=P.map(F=>({key:F.key,title:F.title,items:$[F.key]||[],createdByLine:($[F.key]||[]).length?re:""})).filter(F=>F.items.length>0);Je.value={cards:{awaitingSpecialty:b},otherCards:Oe}}catch(s){console.error("Failed to load disposition notes:",s),Je.value=null}finally{Fe.value=!1}},hs=async()=>{je.value=!0,J.value=null,ke.value=[];try{const[s,t,r]=await Promise.all([te(S.NURSING_CARE_NOTES),te(S.SOAPIER_PRESCRIPTION),te(S.SOAPIER_DISPENSING)]),u=oe(s);if(!u)return;const y=s.flatMap(p=>p?.obs||[]).filter(p=>j(V(p))===j(Ji)&&!p?.voided),g=y.filter(p=>!(Number(p?.obs_id)>0)).reverse(),h=y.filter(p=>Number(p?.obs_id)>0).sort((p,w)=>Number(w.obs_id)-Number(p.obs_id)),k=async p=>{const w=p?Qi(p):u?.obs||[],R=p?.obs_datetime||u?.encounter_datetime,c=U.toStandardHisFormat(R)||"",$=A=>{if(!Array.isArray(A)||A.length===0)return null;if(c){const pt=A.filter(Si=>U.toStandardHisFormat(Si?.encounter_datetime)===c);if(pt.length>0)return oe(pt)}return oe(A)},G=$(t),fe=$(r),ne=G?.obs||[],re=fe?.obs||[],Oe=X(w,A=>A==="subjective"||A.includes("subjective"))||"",F=X(w,A=>A==="objective"||A.includes("objective"))||"",T=X(w,A=>A==="assessment"||A.includes("assessment"))||"",Pe=ct(await Promise.all(w.filter(A=>j(V(A))==="nursing diagnosis").map(async A=>{const pt=ie(A);return A?.value_coded==null||pt!==A.value_coded?pt:await vt.getConceptName(Number(A.value_coded))||pt}))).join(", "),_e=X(w,A=>A==="plan"||A.includes("plan"))||"",dt=X(w,A=>A==="evaluation"||A.includes("evaluation"))||"",et=X(w,A=>A==="replan"||A.includes("replan"))||"",Le=(w||[]).find(A=>/(?:oxygen saturation|spo2|sao2)/.test(j(V(A)))),ut=Le?String(ie(Le)??"").trim():"",mt=Ot(Le),fs=X(w,A=>A.includes("systolic")),Xt=X(w,A=>A.includes("diastolic")),_s=X(w,A=>A.includes("respiratory rate")||A==="respiratory rate"||A.includes("respiratory")),Ss=X(w,A=>A==="pulse"||A.includes("pulse rate")),ks=X(w,A=>A.includes("temperature")),tt=[];if(ut&&tt.push(`SPO2: ${ut}${/%\s*$/.test(ut)?"":"%"}${mt?` (${mt==="Yes"?"on oxygen":"room air"})`:""}`),fs||Xt){const A=`${fs||"-"}${Xt?`/${Xt}`:""}`;tt.push(`BP: ${A} mmHg`)}_s&&tt.push(`Respiratory: ${_s} breaths/min`),Ss&&tt.push(`Pulse: ${Ss} bpm`),ks&&tt.push(`Temperature: ${ks} °C`);const yi=tt.length?tt.join(" "):"N/A",xs=ct(re.filter(A=>j(V(A))==="procedures").map(A=>ie(A))),ws=ct(re.filter(A=>j(V(A))==="supportive care").map(A=>ie(A))),Tt=[];xs.length&&Tt.push(`Procedures: ${xs.join(", ")}`),ws.length&&Tt.push(`Supportive care: ${ws.join(", ")}`);const hi=Tt.length?Tt.join(`
`):"N/A",Ns=ct(ne.filter(A=>j(V(A))==="drug given").map(A=>ie(A))),bi=Ns.length?Ns.join(", "):"N/A",Es=p?ea(p):"",Is=p?Es===String(St.getUserID()??"")&&St.getUserFullName()?St.getUserFullName():await Ie(Es):await Ie(u?.provider_id),Jt=Ee(R),fi=Jt?`created by ${Is} on ${Jt}.`:`created by ${Is}.`,_i=p&&ta(p,St.getUserID(),St.getSessionDate())?Number(p.obs_id):null;return{subjective:Oe,objective:F,vitalSigns:yi,nursingDiagnoses:Pe,assessment:T,plan:_e,evaluation:dt,replan:et,nonPharmacological:hi,medications:bi,createdAt:Jt,createdByLine:fi,editableNoteId:_i}},P=[...g,...h],b=["subjective","objective","assessment","plan","evaluation","replan"];if(!P.length&&!(u?.obs||[]).some(p=>b.includes(j(V(p)))))return;const _=P.length?await Promise.all(P.map(k)):[await k(null)];ke.value=_,J.value=_[0]}catch(s){console.error("Failed to load SOAPIER notes:",s),J.value=null,ke.value=[]}finally{je.value=!1}},bs=async s=>{a.value=s,s==="surgical"&&await f(),s==="medical"&&await q(),s==="gyneacology"&&await de(),s==="all"&&(await li(),await hs(),await ti(),await oi(),await ri(),await ci(),await di(),await ui(),await mi(),await gs(),await ys(),await gi())};return{clinicalNotesView:a,loadSoapierNotes:hs,loadContinuationNotes:ys,surgicalNotesRecords:L,gyneacologyRecords:D,medicalInpatientRecords:B,clinicalNotesLoading:Q,gyneacologyLoading:ce,medicalInpatientLoading:Se,expandedClinicalTiles:Ve,toggleClinicalTile:Bt,clinicalNotesAllLoading:se,refreshAllClinicalNotes:yt,aetcClinicalTiles:at,triageSummary:le,soapierSummary:J,soapierSummaries:ke,monitoringChartSummary:xe,fluidBalanceSummary:Ae,primarySurveySummary:he,sampleHistorySummary:we,secondarySurveySummary:We,diagnosisSummary:He,investigationPlanSummary:Be,patientManagementSummary:be,continuationSummary:Re,dispositionSummary:Je,surgicalNotesBySection:N,gyneacologyBySection:v,medicalInpatientBySection:Y,surgicalPhysicalExam:Vt,surgicalInitialManagement:Gt,surgicalPresenting:zt,surgicalPastMedicalHistoryItems:jt,surgicalReviewOfSystemsItems:nt,surgicalReviewOfSystemsCols:Ut,surgicalPastSurgicalHistoryItems:Ye,surgicalFamilyHistoryItems:ae,surgicalSocialHistoryItems:bt,surgicalGynecologicalHistoryItems:ot,medicalInpatientPresenting:It,medicalInpatientPhysicalExam:At,medicalInpatientExamZones:_t,medicalReviewOfSystemsItems:$t,medicalReviewOfSystemsCols:Pt,getObsDisplayValue:ie,downloadClinicalNotesPdf:Ws,setClinicalNotesView:bs,loadMedicalInpatient:q,loadPatientManagementPlan:gs}},wl={class:"clinical-notes-section print-area"},Nl={class:"clinical-notes-actions"},El={key:1,class:"clinical-notes-list"},Il={key:0,class:"clinical-notes-placeholder"},Al={key:1,class:"clinical-notes-placeholder"},$l={key:2,class:"clinical-notes-records surgical-notes-records"},Pl={class:"clinical-notes-section-title"},Cl={key:0,class:"clinical-notes-section-items"},Tl={class:"pe-card"},Rl={class:"pe-line"},Ol={class:"pe-value"},Ll={class:"pe-row4"},Dl={class:"pe-line"},Ml={class:"pe-value"},Hl={class:"pe-line"},Bl={class:"pe-value"},Fl={class:"pe-line"},Vl={class:"pe-value"},Gl={class:"pe-line"},zl={class:"pe-value"},jl={class:"pe-row3",style:{"margin-top":"10px"}},Ul={class:"pe-line"},Wl={class:"pe-value"},Yl={class:"pe-line"},ql={class:"pe-value"},Kl={class:"pe-line"},Zl={class:"pe-value"},Xl={class:"pe-line",style:{"margin-top":"10px"}},Jl={class:"pe-value"},Ql={class:"pe-line"},er={class:"pe-value"},tr={class:"pe-line"},sr={class:"pe-value"},ir={class:"pe-line"},ar={class:"pe-value"},nr={class:"pe-line"},or={class:"pe-value"},lr={class:"pe-line"},rr={class:"pe-value"},cr={class:"pe-table"},dr={class:"pe-value"},ur={class:"pe-value"},mr={class:"pe-value"},pr={class:"pe-value"},vr={class:"pe-value"},gr={class:"pe-value"},yr={key:1,class:"clinical-notes-section-items"},hr={class:"im-card"},br={class:"im-row3"},fr={class:"im-line"},_r={class:"im-value"},Sr={class:"im-line"},kr={class:"im-value"},xr={class:"im-line"},wr={class:"im-value"},Nr={key:2,class:"clinical-notes-section-items"},Er={class:"pm-card"},Ir={class:"pc-block"},Ar={class:"pc-line"},$r={class:"pc-value"},Pr={class:"pc-line",style:{"margin-top":"10px"}},Cr={class:"pc-value"},Tr={key:3,class:"clinical-notes-section-items"},Rr={class:"pm-card"},Or={class:"pm-list"},Lr={class:"pm-label"},Dr={class:"pm-value"},Mr={key:0,class:"pm-empty"},Hr={key:4,class:"clinical-notes-section-items"},Br={class:"pm-card"},Fr={class:"ros-grid"},Vr={class:"ros-col"},Gr={class:"ros-label"},zr={class:"ros-value"},jr={class:"ros-col"},Ur={class:"ros-label"},Wr={class:"ros-value"},Yr={key:0,class:"pm-empty"},qr={key:5,class:"clinical-notes-section-items"},Kr={class:"pm-card"},Zr={class:"pm-list"},Xr={class:"pm-label"},Jr={class:"pm-value"},Qr={key:0,class:"pm-empty"},ec={key:6,class:"clinical-notes-section-items"},tc={class:"pm-card"},sc={class:"pm-list"},ic={class:"pm-label"},ac={class:"pm-value"},nc={key:0,class:"pm-empty"},oc={key:7,class:"clinical-notes-section-items"},lc={class:"pm-card"},rc={class:"pm-list"},cc={class:"pm-label"},dc={class:"pm-value"},uc={key:0,class:"pm-empty"},mc={key:8,class:"clinical-notes-section-items"},pc={class:"pm-card"},vc={class:"pm-list"},gc={class:"pm-label"},yc={class:"pm-value"},hc={key:0,class:"pm-empty"},bc={class:"surgical-record-label"},fc={class:"surgical-record-value"},_c={key:2,class:"clinical-notes-list"},Sc={key:0,class:"clinical-notes-placeholder"},kc={key:1,class:"clinical-notes-placeholder"},xc={key:2,class:"clinical-notes-records gyne-notes-records"},wc={class:"clinical-notes-section-title"},Nc={class:"gyne-record-label"},Ec={class:"gyne-record-value"},Ic={key:0,class:"clinical-notes-list"},Ac={class:"clinical-notes-tab"},$c={class:"notes-header"},Pc={key:0,class:"title"},Cc={class:"subtitle"},Tc={class:"actions"},Rc={key:0,class:"skeleton-wrapper"},Oc={key:1,class:"empty-state"},Lc={class:"empty-icon-wrapper"},Dc={key:2,class:"tiles-grid"},Mc=["onClick"],Hc={class:"tile-title-wrapper"},Bc={class:"tile-title"},Fc={key:0,class:"observation-list"},Vc={class:"obs-concept"},Gc={key:0,class:"obs-value"},zc={key:1},jc={key:0,class:"no-observations"},Uc={key:1,class:"triage-summary-list"},Wc={class:"triage-summary-row"},Yc={class:"triage-summary-content"},qc={class:"triage-summary-row"},Kc={class:"triage-summary-content"},Zc={class:"triage-summary-row"},Xc={class:"triage-summary-content"},Jc={class:"triage-summary-row"},Qc={class:"triage-summary-content"},ed={class:"triage-summary-created"},td={key:2},sd={key:3},id={key:0,class:"no-observations"},ad={key:1,class:"monitoring-chart-grid"},nd={class:"monitoring-chart-title"},od={key:0,class:"monitoring-chart-body"},ld={key:1,class:"monitoring-chart-legend"},rd={key:2,class:"monitoring-chart-empty"},cd={key:4},dd={key:0,class:"no-observations"},ud={key:1,class:"fluid-balance-entry-grid"},md={class:"fluid-balance-card-header"},pd={class:"fluid-balance-card-title"},vd={class:"fluid-balance-card-subtitle"},gd={class:"fluid-balance-sections"},yd={class:"fluid-balance-section"},hd={class:"fluid-balance-list"},bd={key:0,class:"fluid-balance-empty"},fd={class:"fluid-balance-section"},_d={class:"fluid-balance-list"},Sd={key:0,class:"fluid-balance-empty"},kd={class:"fluid-balance-section"},xd={class:"fluid-balance-list"},wd={key:0,class:"fluid-balance-empty"},Nd={class:"fluid-balance-section"},Ed={class:"fluid-balance-list"},Id={key:0},Ad={key:5},$d={key:0,class:"no-observations"},Pd={key:1},Cd={class:"survey-print-grid survey-print-grid--primary"},Td={class:"clinical-notes-section-title",style:{"font-size":"var(--mahis-text-md)"}},Rd={class:"observation-list"},Od={class:"obs-concept"},Ld={class:"obs-value"},Dd={class:"tile-footer"},Md={key:6},Hd={key:0,class:"no-observations"},Bd={key:1,class:"sample-grid"},Fd={class:"sample-card"},Vd={class:"sample-list"},Gd={class:"sample-label"},zd={class:"sample-value"},jd={key:0,class:"sample-empty"},Ud={class:"sample-footer"},Wd={class:"sample-card"},Yd={class:"sample-list"},qd={class:"sample-label"},Kd={class:"sample-value"},Zd={key:0,class:"sample-empty"},Xd={class:"sample-footer"},Jd={class:"sample-card"},Qd={class:"sample-list"},eu={class:"sample-label"},tu={class:"sample-value"},su={key:0,class:"sample-empty"},iu={class:"sample-footer"},au={class:"sample-card"},nu={class:"sample-list"},ou={class:"sample-label"},lu={class:"sample-value"},ru={key:0,class:"sample-empty"},cu={class:"sample-footer"},du={class:"sample-card"},uu={class:"sample-list"},mu={class:"sample-label"},pu={class:"sample-value"},vu={key:0,class:"sample-empty"},gu={class:"sample-footer"},yu={class:"sample-card"},hu={class:"sample-list"},bu={class:"sample-label"},fu={class:"sample-value"},_u={key:0,class:"sample-empty"},Su={class:"sample-footer"},ku={key:7},xu={key:0,class:"no-observations"},wu={key:1},Nu={class:"survey-print-grid survey-print-grid--secondary"},Eu={class:"clinical-notes-section-title",style:{"font-size":"var(--mahis-text-md)"}},Iu={class:"observation-list"},Au={class:"obs-concept"},$u={class:"obs-value"},Pu={class:"tile-footer"},Cu={key:8},Tu={key:0,class:"no-observations"},Ru={key:1},Ou={class:"clinical-notes-section-title",style:{"font-size":"var(--mahis-text-md)"}},Lu={class:"observation-list"},Du={class:"obs-concept"},Mu={class:"obs-value"},Hu={class:"tile-footer"},Bu={key:9},Fu={key:0,class:"no-observations"},Vu={key:1,class:"pm-grid"},Gu={key:0,class:"pm-card"},zu={class:"pm-list"},ju={class:"pm-label"},Uu={class:"pm-value"},Wu={class:"pm-footer"},Yu={key:1,class:"pm-card"},qu={class:"pm-list"},Ku={class:"pm-label"},Zu={class:"pm-value"},Xu={class:"pm-footer"},Ju={key:2,class:"no-observations"},Qu={key:10},em={key:0,class:"no-observations"},tm={key:1,class:"pm-grid"},sm={class:"pm-card"},im={class:"pm-submission-by"},am={class:"pm-list"},nm={class:"pm-label"},om={class:"pm-value"},lm={key:0,class:"pm-list"},rm={class:"pm-card"},cm={class:"pm-submission-by"},dm={class:"pm-list"},um={class:"pm-label"},mm={class:"pm-value"},pm={key:0,class:"pm-list"},vm={class:"pm-card"},gm={class:"pm-submission-by"},ym={class:"pm-list"},hm={class:"pm-label"},bm={class:"pm-value"},fm={key:0,class:"pm-list"},_m={key:11,class:"clinical-notes-list stacked-tile-section"},Sm={key:12},km={key:0,class:"no-observations"},xm={key:1},wm={class:"clinical-notes-section-title",style:{"font-size":"var(--mahis-text-md)"}},Nm={class:"observation-list"},Em={class:"obs-concept"},Im={class:"obs-value"},Am={class:"tile-footer"},$m={key:13},Pm={key:0,class:"no-observations"},Cm={key:1,class:"pm-grid"},Tm={class:"pm-card"},Rm={class:"pm-list"},Om={class:"pm-label"},Lm={class:"pm-value"},Dm={key:0,class:"pm-empty"},Mm={class:"pm-footer"},Hm={class:"pm-card-title"},Bm={class:"pm-list"},Fm={class:"pm-label"},Vm={class:"pm-value"},Gm={key:0,class:"pm-empty"},zm={class:"pm-footer"},jm={key:1,class:"clinical-notes-list"},Um={key:0,class:"clinical-notes-tab stacked-card"},Wm={class:"clinical-notes-list"},Ym={key:1,class:"clinical-notes-tab stacked-card"},qm={class:"notes-accordion",open:""},Km={class:"notes-accordion-header"},Zm={class:"notes-accordion-count"},Xm={class:"notes-accordion-body"},Jm={key:0,class:"clinical-notes-placeholder"},Qm={class:"note-card-title"},ep={class:"note-card-grid"},tp={class:"note-card-title"},sp={class:"note-card-body"},ip={class:"tile-footer"},ap={class:"notes-accordion",open:""},np={class:"notes-accordion-header"},op={class:"notes-accordion-count"},lp={class:"notes-accordion-body"},rp={key:0,class:"clinical-notes-placeholder"},cp={key:1,class:"note-card-grid"},dp={class:"note-card-title"},up={class:"note-card-body"},mp={key:0,class:"note-card-author"},pp={key:2,class:"clinical-notes-tab stacked-card"},vp={class:"notes-accordion",open:""},gp={class:"notes-accordion-header"},yp={class:"notes-accordion-count"},hp={class:"notes-accordion-body"},bp={class:"notes-accordion",open:""},fp={class:"notes-accordion-body"},_p={key:4,class:"clinical-notes-placeholder"},qp=Ht({__name:"PatientClinicalNotes",props:{soapierEditRoute:{},stacked:{type:Boolean},extraTiles:{},ownProgramId:{},healthCardTitle:{},healthCardSubtitle:{}},setup(d){const I=d,O=z=>U.toStandardHisDisplayFormat(z)||z,M=H("health"),a=ki(),{patient:L}=xi(Ms()),D=z=>z?.concept_name||z?.concept_id||"Observation",B=z=>["Complaints","Impression","Plan","Other"].includes(z),Q=z=>["Investigations","Working Differential Diagnosis","Other"].includes(z),ce=z=>(z?.series||[]).some(o=>Array.isArray(o?.data)&&o.data.length>0),Se=z=>(z?.series||[]).filter(o=>Array.isArray(o?.data)&&o.data.length>0).length>1,Ne=z=>({chart:{toolbar:{show:!0},zoom:{enabled:!0},animations:{enabled:!1},parentHeightOffset:0},colors:z?.colors||["#0ea5e9"],dataLabels:{enabled:!0},stroke:{curve:"smooth",width:3},markers:{size:4},grid:{borderColor:"#e5e7eb",strokeDashArray:0,padding:{left:8,right:12,top:0,bottom:0}},xaxis:{type:"category",labels:{show:!1,style:{fontSize:"10px",colors:"#64748b"}},tooltip:{enabled:!0}},yaxis:{labels:{style:{fontSize:"10px",colors:"#64748b"}}},legend:{show:!1},tooltip:{x:{show:!0}}}),{clinicalNotesView:le,loadMedicalInpatient:Me,surgicalNotesRecords:ze,gyneacologyRecords:je,medicalInpatientRecords:J,clinicalNotesLoading:ke,gyneacologyLoading:ge,medicalInpatientLoading:xe,expandedClinicalTiles:ye,toggleClinicalTile:Ae,clinicalNotesAllLoading:Ce,refreshAllClinicalNotes:he,aetcClinicalTiles:Ue,triageSummary:we,soapierSummary:Ze,monitoringChartSummary:We,fluidBalanceSummary:it,primarySurveySummary:He,sampleHistorySummary:ee,secondarySurveySummary:Be,diagnosisSummary:Xe,investigationPlanSummary:be,patientManagementSummary:Te,continuationSummary:Re,dispositionSummary:Fe,surgicalNotesBySection:Je,gyneacologyBySection:Ve,medicalInpatientBySection:Bt,surgicalPhysicalExam:se,surgicalInitialManagement:yt,surgicalPresenting:at,surgicalPastMedicalHistoryItems:Nt,surgicalReviewOfSystemsItems:Ft,surgicalReviewOfSystemsCols:$e,surgicalPastSurgicalHistoryItems:ie,surgicalFamilyHistoryItems:Ge,surgicalSocialHistoryItems:ht,surgicalGynecologicalHistoryItems:W,medicalInpatientPresenting:Vt,medicalInpatientPhysicalExam:Gt,medicalInpatientExamZones:zt,medicalReviewOfSystemsItems:jt,medicalReviewOfSystemsCols:Et,getObsDisplayValue:nt,downloadClinicalNotesPdf:Ut,setClinicalNotesView:Ye}=Ts({programFilter:I.ownProgramId?z=>z!==I.ownProgramId:void 0}),ae=I.ownProgramId?Ts({programFilter:z=>z===I.ownProgramId}):null,bt=Z(()=>ae?.soapierSummaries.value??[]),ot=Z(()=>ae?ae.continuationSummary.value:Re.value),It=Z(()=>Object.keys(ot.value?.sections||{}).length>0),At=Z(()=>ot.value?.rounds??(It.value?[ot.value]:[])),qe=Z(()=>ot.value?.notes||[]),ft=()=>{ae&&(ae.loadSoapierNotes(),ae.loadContinuationNotes({withWardRoundEntries:!0}),ae.loadMedicalInpatient())},_t=Z(()=>({medicalInpatientLoading:xe.value,medicalInpatientRecords:J.value,medicalInpatientBySection:Bt.value,medicalInpatientPresenting:Vt.value,medicalInpatientPhysicalExam:Gt.value,medicalInpatientExamZones:zt.value,medicalReviewOfSystemsItems:jt.value,medicalReviewOfSystemsCols:Et.value,getObsDisplayValue:nt})),$t=Z(()=>ae?{medicalInpatientLoading:ae.medicalInpatientLoading.value,medicalInpatientRecords:ae.medicalInpatientRecords.value,medicalInpatientBySection:ae.medicalInpatientBySection.value,medicalInpatientPresenting:ae.medicalInpatientPresenting.value,medicalInpatientPhysicalExam:ae.medicalInpatientPhysicalExam.value,medicalInpatientExamZones:ae.medicalInpatientExamZones.value,medicalReviewOfSystemsItems:ae.medicalReviewOfSystemsItems.value,medicalReviewOfSystemsCols:ae.medicalReviewOfSystemsCols.value,getObsDisplayValue:ae.getObsDisplayValue}:_t.value),Pt=Z(()=>[...I.extraTiles||[],...I.stacked&&!ae?Ue.value.filter(z=>z.id!=="continuation"):Ue.value,...ae&&J.value.length?[{id:"medical_inpatient",title:"Medical Inpatient",icon:Ds,color:"#006401"}]:[]]);Ls(()=>{Ye(le.value),I.stacked&&Me(),ft()});const lt=z=>{a.push({path:I.soapierEditRoute,query:{editNote:String(z)}})},Qe=Dt();return wi([()=>L.value?.observations,()=>Qe.visitId,()=>Qe.startDate,()=>Qe.endDate],()=>{Ye(le.value),I.stacked&&le.value!=="medical"&&Me(),ft()}),(z,o)=>(i(),n("div",wl,[K(m(Pi),{class:"clinical-notes-card"},{default:ve(()=>[K(m(Ni),null,{default:ve(()=>[e("div",Nl,[K(gt,{name:"Download PDF",fill:"solid",class:"clinical-notes-btn",onClick:m(Ut)},null,8,["onClick"]),d.stacked?C("",!0):(i(),n(x,{key:0},[K(gt,{name:"Surgical Notes",fill:"clear",class:"clinical-notes-btn",onClick:o[0]||(o[0]=N=>m(Ye)("surgical"))}),K(gt,{name:"Gyneacology",fill:"clear",class:"clinical-notes-btn",onClick:o[1]||(o[1]=N=>m(Ye)("gyneacology"))}),K(gt,{name:"Medical Inpatient",fill:"clear",class:"clinical-notes-btn",onClick:o[2]||(o[2]=N=>m(Ye)("medical"))}),K(gt,{name:"All",fill:"clear",class:"clinical-notes-btn",onClick:o[3]||(o[3]=N=>m(Ye)("all"))})],64))]),K(Yi,{class:"clinical-notes-demographics"}),d.stacked?(i(),Ke(m(Ei),{key:0,value:M.value,scrollable:"",class:"stacked-tabs",onIonChange:o[4]||(o[4]=N=>M.value=String(N.detail.value))},{default:ve(()=>[K(m(Rt),{value:"health"},{default:ve(()=>[K(m(kt),null,{default:ve(()=>[me(l(d.healthCardTitle||"Clinical Health Card"),1)]),_:1})]),_:1}),K(m(Rt),{value:"admission"},{default:ve(()=>[K(m(kt),null,{default:ve(()=>[...o[6]||(o[6]=[me("Medical Admission",-1)])]),_:1})]),_:1}),K(m(Rt),{value:"ward-rounds"},{default:ve(()=>[K(m(kt),null,{default:ve(()=>[...o[7]||(o[7]=[me("Clinical Notes (IPD Ward Rounds)",-1)])]),_:1})]),_:1}),z.$slots.default?(i(),Ke(m(Rt),{key:0,value:"nursing"},{default:ve(()=>[K(m(kt),null,{default:ve(()=>[...o[8]||(o[8]=[me("Nursing Notes",-1)])]),_:1})]),_:1})):C("",!0)]),_:1},8,["value"])):C("",!0),m(le)==="surgical"?(i(),n("div",El,[o[56]||(o[56]=e("div",{class:"clinical-notes-list-header"},"Surgical Notes",-1)),m(ke)?(i(),n("div",Il,"Loading surgical notes...")):m(ze).length===0?(i(),n("div",Al," No surgical notes found. ")):(i(),n("div",$l,[(i(!0),n(x,null,E(m(Je),(N,Y)=>(i(),n("div",{key:Y,class:"clinical-notes-section-block surgical-section-block"},[e("div",Pl,l(Y),1),Y==="Physical Examination"?(i(),n("div",Cl,[e("div",Tl,[o[30]||(o[30]=e("div",{class:"pe-title"},"Physical Examination",-1)),e("div",Rl,[o[9]||(o[9]=e("span",{class:"pe-label"},"General Condition:",-1)),e("span",Ol,l(m(se).generalCondition||"N/A"),1)]),o[31]||(o[31]=e("div",{class:"pe-subtitle"},"Vitals",-1)),e("div",Ll,[e("div",Dl,[o[10]||(o[10]=e("span",{class:"pe-label"},"Temperature:",-1)),e("span",Ml,l(m(se).temperature||"N/A"),1)]),e("div",Hl,[o[11]||(o[11]=e("span",{class:"pe-label"},"Pulse Rate:",-1)),e("span",Bl,l(m(se).pulseRate||"N/A"),1)]),e("div",Fl,[o[12]||(o[12]=e("span",{class:"pe-label"},"Blood Pressure:",-1)),e("span",Vl,l(m(se).bloodPressure||"N/A"),1)]),e("div",Gl,[o[13]||(o[13]=e("span",{class:"pe-label"},"Respiratory Rate:",-1)),e("span",zl,l(m(se).respiratoryRate||"N/A"),1)])]),e("div",jl,[e("div",Ul,[o[14]||(o[14]=e("span",{class:"pe-label"},"Eyes:",-1)),e("span",Wl,l(m(se).eyes||"N/A"),1)]),e("div",Yl,[o[15]||(o[15]=e("span",{class:"pe-label"},"Mouth:",-1)),e("span",ql,l(m(se).mouth||"N/A"),1)]),e("div",Kl,[o[16]||(o[16]=e("span",{class:"pe-label"},"Neck:",-1)),e("span",Zl,l(m(se).neck||"N/A"),1)])]),e("div",Xl,[o[17]||(o[17]=e("span",{class:"pe-label"},"Chest Examination:",-1)),e("span",Jl,l(m(se).chestExamination||"N/A"),1)]),e("div",Ql,[o[18]||(o[18]=e("span",{class:"pe-label"},"Endocrine Examination:",-1)),e("span",er,l(m(se).endocrineExamination||"N/A"),1)]),e("div",tr,[o[19]||(o[19]=e("span",{class:"pe-label"},"Abdominal Examination:",-1)),e("span",sr,l(m(se).abdominalExamination||"N/A"),1)]),o[32]||(o[32]=e("div",{class:"pe-divider"},null,-1)),o[33]||(o[33]=e("div",{class:"pe-subtitle"},"Glasgow Coma Scale (GCS)",-1)),e("div",ir,[o[20]||(o[20]=e("span",{class:"pe-label"},"Motor Response:",-1)),e("span",ar,l(m(se).motorResponse||"N/A"),1)]),e("div",nr,[o[21]||(o[21]=e("span",{class:"pe-label"},"Verbal Response:",-1)),e("span",or,l(m(se).verbalResponse||"N/A"),1)]),e("div",lr,[o[22]||(o[22]=e("span",{class:"pe-label"},"Eye Response:",-1)),e("span",rr,l(m(se).eyeOpeningResponse||"N/A"),1)]),o[34]||(o[34]=e("div",{class:"pe-divider"},null,-1)),o[35]||(o[35]=e("div",{class:"pe-subtitle"},"Additional Examinations & Extremities",-1)),e("table",cr,[o[29]||(o[29]=e("thead",null,[e("tr",null,[e("th",null,"Additional Examinations"),e("th",null,"Extremities")])],-1)),e("tbody",null,[e("tr",null,[e("td",null,[o[23]||(o[23]=e("span",{class:"pe-label"},"Cranial Nerves:",-1)),e("span",dr,l(m(se).cranialNerves||"N/A"),1)]),e("td",null,[o[24]||(o[24]=e("span",{class:"pe-label"},"Pulsations:",-1)),e("span",ur,l(m(se).pulsations||"N/A"),1)])]),e("tr",null,[e("td",null,[o[25]||(o[25]=e("span",{class:"pe-label"},"Gross Motor:",-1)),e("span",mr,l(m(se).grossMotor||"N/A"),1)]),e("td",null,[o[26]||(o[26]=e("span",{class:"pe-label"},"Rectal Examination:",-1)),e("span",pr,l(m(se).rectalExamination||"N/A"),1)])]),e("tr",null,[e("td",null,[o[27]||(o[27]=e("span",{class:"pe-label"},"Sensation:",-1)),e("span",vr,l(m(se).sensation||"N/A"),1)]),e("td",null,[o[28]||(o[28]=e("span",{class:"pe-label"},"Extremities:",-1)),e("span",gr,l(m(se).extremities||"N/A"),1)])])])])])])):Y==="Initial Management"?(i(),n("div",yr,[e("div",hr,[o[39]||(o[39]=e("div",{class:"im-title"},"Initial Management",-1)),e("div",br,[e("div",fr,[o[36]||(o[36]=e("span",{class:"im-label"},"Clerk Name:",-1)),e("span",_r,l(m(yt).clerkName||"N/A"),1)]),e("div",Sr,[o[37]||(o[37]=e("span",{class:"im-label"},"Designation:",-1)),e("span",kr,l(m(yt).designation||"N/A"),1)]),e("div",xr,[o[38]||(o[38]=e("span",{class:"im-label"},"Signature:",-1)),e("span",wr,l(m(yt).signature||"N/A"),1)])])])])):Y==="Presenting Complaints"?(i(),n("div",Nr,[e("div",Er,[o[42]||(o[42]=e("div",{class:"pm-card-title"},"Presenting Complaints",-1)),o[43]||(o[43]=e("div",{class:"pm-card-divider"},null,-1)),e("div",Ir,[e("div",Ar,[o[40]||(o[40]=e("span",{class:"pc-label"},"Presenting Complaints:",-1)),e("span",$r,l(m(at).complaints||"N/A"),1)]),e("div",Pr,[o[41]||(o[41]=e("span",{class:"pc-label"},"Presenting History:",-1)),e("span",Cr,l(m(at).history||"N/A"),1)])])])])):Y==="Past Medical History"?(i(),n("div",Tr,[e("div",Rr,[o[44]||(o[44]=e("div",{class:"pm-card-title"},"Past Medical History",-1)),o[45]||(o[45]=e("div",{class:"pm-card-divider"},null,-1)),e("ul",Or,[(i(!0),n(x,null,E(m(Nt),(v,f)=>(i(),n("li",{key:f},[e("span",Lr,l(v.title)+":",1),e("span",Dr,l(v.value),1)]))),128)),m(Nt).length===0?(i(),n("li",Mr,"No records.")):C("",!0)])])])):Y==="Review of Systems"?(i(),n("div",Hr,[e("div",Br,[o[46]||(o[46]=e("div",{class:"pm-card-title"},"Review of Systems",-1)),o[47]||(o[47]=e("div",{class:"pm-card-divider"},null,-1)),e("div",Fr,[e("div",Vr,[(i(!0),n(x,null,E(m($e).left,(v,f)=>(i(),n("div",{key:`ros-l-${f}`,class:"ros-item"},[e("span",Gr,l(v.title)+":",1),e("span",zr,l(v.value),1)]))),128))]),e("div",jr,[(i(!0),n(x,null,E(m($e).right,(v,f)=>(i(),n("div",{key:`ros-r-${f}`,class:"ros-item"},[e("span",Ur,l(v.title)+":",1),e("span",Wr,l(v.value),1)]))),128))])]),m(Ft).length===0?(i(),n("div",Yr,"No records.")):C("",!0)])])):Y==="Past Surgical History"?(i(),n("div",qr,[e("div",Kr,[o[48]||(o[48]=e("div",{class:"pm-card-title"},"Past Surgical History",-1)),o[49]||(o[49]=e("div",{class:"pm-card-divider"},null,-1)),e("ul",Zr,[(i(!0),n(x,null,E(m(ie),(v,f)=>(i(),n("li",{key:f},[e("span",Xr,l(v.title)+":",1),e("span",Jr,l(v.value),1)]))),128)),m(ie).length===0?(i(),n("li",Qr,"No records.")):C("",!0)])])])):Y==="Family History"?(i(),n("div",ec,[e("div",tc,[o[50]||(o[50]=e("div",{class:"pm-card-title"},"Family History",-1)),o[51]||(o[51]=e("div",{class:"pm-card-divider"},null,-1)),e("ul",sc,[(i(!0),n(x,null,E(m(Ge),(v,f)=>(i(),n("li",{key:f},[e("span",ic,l(v.title)+":",1),e("span",ac,l(v.value),1)]))),128)),m(Ge).length===0?(i(),n("li",nc,"No records.")):C("",!0)])])])):Y==="Social History"?(i(),n("div",oc,[e("div",lc,[o[52]||(o[52]=e("div",{class:"pm-card-title"},"Social History",-1)),o[53]||(o[53]=e("div",{class:"pm-card-divider"},null,-1)),e("ul",rc,[(i(!0),n(x,null,E(m(ht),(v,f)=>(i(),n("li",{key:f},[e("span",cc,l(v.title)+":",1),e("span",dc,l(v.value),1)]))),128)),m(ht).length===0?(i(),n("li",uc,"No records.")):C("",!0)])])])):Y==="Gynecological History"?(i(),n("div",mc,[e("div",pc,[o[54]||(o[54]=e("div",{class:"pm-card-title"},"Gynecological History",-1)),o[55]||(o[55]=e("div",{class:"pm-card-divider"},null,-1)),e("ul",vc,[(i(!0),n(x,null,E(m(W),(v,f)=>(i(),n("li",{key:f},[e("span",gc,l(v.title)+":",1),e("span",yc,l(v.value),1)]))),128)),m(W).length===0?(i(),n("li",hc," No records. ")):C("",!0)])])])):(i(),n("div",{key:9,class:De(["clinical-notes-section-items surgical-section-items",{"surgical-section-items--stacked":Q(Y)}])},[(i(!0),n(x,null,E(N,(v,f)=>(i(),n("div",{key:f,class:"surgical-record"},[e("span",bc,l(D(v))+":",1),e("span",fc,l(m(nt)(v)),1)]))),128))],2))]))),128))]))])):m(le)==="gyneacology"?(i(),n("div",_c,[o[57]||(o[57]=e("div",{class:"clinical-notes-list-header"},"Gyneacology Ward",-1)),m(ge)?(i(),n("div",Sc," Loading gyneacology ward records... ")):m(je).length===0?(i(),n("div",kc," No gyneacology ward records found. ")):(i(),n("div",xc,[(i(!0),n(x,null,E(m(Ve),(N,Y)=>(i(),n("div",{key:Y,class:"clinical-notes-section-block gyne-section-block"},[e("div",wc,l(Y),1),e("div",{class:De(["clinical-notes-section-items gyne-section-items",{"gyne-section-items--wide":Y==="General Examination","gyne-section-items--stacked":B(Y)}])},[(i(!0),n(x,null,E(N,(v,f)=>(i(),n("div",{key:f,class:"gyne-record"},[e("span",Nc,l(D(v))+":",1),e("span",Ec,l(m(nt)(v)),1)]))),128))],2)]))),128))]))])):m(le)==="all"||m(le)==="medical"?(i(),n(x,{key:3},[m(le)==="all"&&(!d.stacked||M.value==="health")?(i(),n("div",Ic,[e("div",Ac,[e("header",$c,[e("div",null,[d.stacked?C("",!0):(i(),n("h2",Pc,"Clinical Health Card")),e("p",Cc,l(d.healthCardSubtitle||"Complete timeline of patient's clinical review and outcomes."),1)]),e("div",Tc,[K(m(Ii),{fill:"clear",size:"small",class:"refresh-btn",disabled:m(Ce),onClick:m(he),title:"Refresh Health Card"},{default:ve(()=>[K(m(xt),{icon:m(ji),slot:"icon-only",class:De({"spin-anim":m(Ce)})},null,8,["icon","class"])]),_:1},8,["disabled","onClick"])])]),m(Ce)?(i(),n("div",Rc,[(i(),n(x,null,E(3,N=>e("div",{class:"skeleton-card",key:"skel-"+N},[...o[58]||(o[58]=[e("div",{class:"skeleton-header"},[e("div",{class:"skeleton-icon shimmer"}),e("div",{class:"skeleton-text-wrapper"},[e("div",{class:"skeleton-title shimmer"}),e("div",{class:"skeleton-subtitle shimmer"})])],-1)])])),64))])):Pt.value.length?(i(),n("div",Dc,[(i(!0),n(x,null,E(Pt.value,(N,Y)=>(i(),n("div",{key:N.id,class:De(["encounter-tile",{"is-expanded":m(ye)[N.id]}]),onClick:v=>m(Ae)(N.id),style:wt({animationDelay:Y*.05+"s"})},[e("div",{class:De(["tile-header",{"header-expanded":m(ye)[N.id]}])},[e("div",{class:"tile-icon-wrapper",style:wt({backgroundColor:m(ye)[N.id]?N.color:N.color+"15",color:m(ye)[N.id]?"#fff":N.color})},[K(m(xt),{icon:N.icon,class:"tile-icon"},null,8,["icon"])],4),e("div",Hc,[e("h4",Bc,l(N.title),1)]),K(m(xt),{icon:m(Ui),class:De(["expand-icon",{expanded:m(ye)[N.id]}])},null,8,["icon","class"])],2),e("div",{class:De(["tile-body",{"body-expanded":m(ye)[N.id]}])},[e("div",{class:"tile-body-inner",onClick:o[5]||(o[5]=Ai(()=>{},["stop"]))},[N.entries?(i(),n("ul",Fc,[(i(!0),n(x,null,E(N.entries,(v,f)=>(i(),n("li",{key:f,class:"observation-row"},[e("span",Vc,l(v.value),1),v.date?(i(),n("span",Gc,l(O(v.date)),1)):C("",!0)]))),128))])):N.id==="triage"?(i(),n("div",zc,[m(we)?(i(),n("div",Uc,[e("div",Wc,[o[62]||(o[62]=e("span",{class:"triage-summary-letter"},"A.",-1)),e("p",Yc,[o[61]||(o[61]=e("strong",null,"Presenting Complaints:",-1)),e("span",null,l(m(we).presentingComplaints),1)])]),e("div",qc,[o[64]||(o[64]=e("span",{class:"triage-summary-letter"},"B.",-1)),e("p",Kc,[o[63]||(o[63]=e("strong",null,"Vital Signs:",-1)),e("span",null,l(m(we).vitalSigns),1)])]),e("div",Zc,[o[66]||(o[66]=e("span",{class:"triage-summary-letter"},"C.",-1)),e("p",Xc,[o[65]||(o[65]=e("strong",null,"Triage Category:",-1)),e("span",null,l(m(we).triageCategory),1)])]),e("div",Jc,[o[68]||(o[68]=e("span",{class:"triage-summary-letter"},"D.",-1)),e("p",Qc,[o[67]||(o[67]=e("strong",null,"Patient Care Area:",-1)),e("span",null,l(m(we).patientCareArea),1)])]),e("p",ed,l(m(we).createdByLine),1)])):(i(),n("div",jc,"No triage information found."))])):N.id==="soapier"?(i(),n("div",td,[K(ts,{"soapier-summary":m(Ze),"soapier-edit-route":d.ownProgramId?void 0:d.soapierEditRoute,onEdit:lt},null,8,["soapier-summary","soapier-edit-route"])])):N.id==="monitoring_chart"?(i(),n("div",sd,[m(We)?(i(),n("div",ad,[(i(!0),n(x,null,E(m(We).charts,v=>(i(),n("div",{key:v.key,class:"monitoring-chart-card"},[e("div",nd,l(v.title),1),o[69]||(o[69]=e("div",{class:"monitoring-chart-divider"},null,-1)),ce(v)?(i(),n("div",od,[m(ye)[N.id]?(i(),Ke(m(Di),{key:`${N.id}-${v.key}`,width:"100%",height:"160",type:"line",options:Ne(v),series:v.series},null,8,["options","series"])):C("",!0)])):C("",!0),Se(v)?(i(),n("div",ld,[(i(!0),n(x,null,E(v.series,(f,q)=>(i(),n("span",{key:`${v.key}-${f.name}`,class:"monitoring-chart-legend-item"},[e("span",{class:"monitoring-chart-legend-marker",style:wt({color:v.colors?.[q]||"#0ea5e9"}),"aria-hidden":"true"}," ● ",4),e("span",null,l(f.name),1)]))),128))])):C("",!0),ce(v)?C("",!0):(i(),n("div",rd," No chartable records. "))]))),128))])):(i(),n("div",id," No monitoring chart records found. "))])):N.id==="fluid_balance"?(i(),n("div",cd,[m(it)?(i(),n("div",ud,[(i(!0),n(x,null,E(m(it).entries,v=>(i(),n("div",{key:v.id,class:"fluid-balance-card"},[e("div",md,[e("div",null,[e("div",pd,l(v.entryDate||"Date not recorded"),1),e("div",vd,l(v.entryTime||"Time not recorded"),1)]),e("div",{class:De(["fluid-balance-badge",{"fluid-balance-badge--alert":Math.abs(v.balance)>1e3}])},l(v.balanceLabel),3)]),e("div",gd,[e("div",yd,[o[70]||(o[70]=e("div",{class:"fluid-balance-section-title"},"Intake",-1)),e("ul",hd,[(i(!0),n(x,null,E(v.intake,f=>(i(),n("li",{key:`intake-${f.title}`},[e("span",null,l(f.title)+":",1),me(" "+l(f.value),1)]))),128)),v.intake.length===0?(i(),n("li",bd,"No intake recorded.")):C("",!0)])]),e("div",fd,[o[71]||(o[71]=e("div",{class:"fluid-balance-section-title"},"Output",-1)),e("ul",_d,[(i(!0),n(x,null,E(v.output,f=>(i(),n("li",{key:`output-${f.title}`},[e("span",null,l(f.title)+":",1),me(" "+l(f.value),1)]))),128)),v.output.length===0?(i(),n("li",Sd,"No output recorded.")):C("",!0)])]),e("div",kd,[o[72]||(o[72]=e("div",{class:"fluid-balance-section-title"},"Stool / Lab",-1)),e("ul",xd,[(i(!0),n(x,null,E(v.stool,f=>(i(),n("li",{key:`stool-${f.title}`},[e("span",null,l(f.title)+":",1),me(" "+l(f.value),1)]))),128)),v.stool.length===0?(i(),n("li",wd,"No stool details recorded.")):C("",!0)])]),e("div",Nd,[o[77]||(o[77]=e("div",{class:"fluid-balance-section-title"},"Summary",-1)),e("ul",Ed,[e("li",null,[o[73]||(o[73]=e("span",null,"Total Intake:",-1)),me(" "+l(v.totalIntake)+" mL",1)]),e("li",null,[o[74]||(o[74]=e("span",null,"Total Output:",-1)),me(" "+l(v.totalOutput)+" mL",1)]),e("li",null,[o[75]||(o[75]=e("span",null,"24-hour Balance:",-1)),me(" "+l(v.balanceLabel),1)]),v.comments?(i(),n("li",Id,[o[76]||(o[76]=e("span",null,"Notes:",-1)),me(" "+l(v.comments),1)])):C("",!0)])])])]))),128))])):(i(),n("div",dd," No fluid balance and stool monitoring records found. "))])):N.id==="primary_survey"?(i(),n("div",Ad,[m(He)?(i(),n("div",Pd,[e("div",Cd,[(i(!0),n(x,null,E(m(He).sections,(v,f)=>(i(),n("div",{key:f,class:"clinical-notes-section-block"},[e("div",Td,l(f),1),e("ul",Rd,[(i(!0),n(x,null,E(v,(q,de)=>(i(),n("li",{key:de,class:"observation-row"},[e("span",Od,l(q.title),1),e("span",Ld,l(q.value),1)]))),128))])]))),128))]),e("div",Dd,l(m(He).createdByLine),1)])):(i(),n("div",$d," No primary survey records found. "))])):N.id==="sample_history"?(i(),n("div",Md,[m(ee)?(i(),n("div",Bd,[e("div",Fd,[o[78]||(o[78]=e("div",{class:"sample-card-title"},"Symptoms - Presenting Complaints",-1)),o[79]||(o[79]=e("div",{class:"sample-card-divider"},null,-1)),e("ul",Vd,[(i(!0),n(x,null,E(m(ee).cards.symptoms.items,(v,f)=>(i(),n("li",{key:f},[e("span",Gd,l(v.title)+":",1),e("span",zd,l(v.value),1)]))),128)),m(ee).cards.symptoms.items.length===0?(i(),n("li",jd," No records. ")):C("",!0)]),e("div",Ud,l(m(ee).cards.symptoms.createdByLine),1)]),e("div",Wd,[o[80]||(o[80]=e("div",{class:"sample-card-title"},"Events",-1)),o[81]||(o[81]=e("div",{class:"sample-card-divider"},null,-1)),e("ul",Yd,[(i(!0),n(x,null,E(m(ee).cards.events.items,(v,f)=>(i(),n("li",{key:f},[e("span",qd,l(v.title)+":",1),e("span",Kd,l(v.value),1)]))),128)),m(ee).cards.events.items.length===0?(i(),n("li",Zd," No records. ")):C("",!0)]),e("div",Xd,l(m(ee).cards.events.createdByLine),1)]),e("div",Jd,[o[82]||(o[82]=e("div",{class:"sample-card-title"},"Allergies",-1)),o[83]||(o[83]=e("div",{class:"sample-card-divider"},null,-1)),e("ul",Qd,[(i(!0),n(x,null,E(m(ee).cards.allergies.items,(v,f)=>(i(),n("li",{key:f},[e("span",eu,l(v.title)+":",1),e("span",tu,l(v.value),1)]))),128)),m(ee).cards.allergies.items.length===0?(i(),n("li",su," No records. ")):C("",!0)]),e("div",iu,l(m(ee).cards.allergies.createdByLine),1)]),e("div",au,[o[84]||(o[84]=e("div",{class:"sample-card-title"},"Medications",-1)),o[85]||(o[85]=e("div",{class:"sample-card-divider"},null,-1)),e("ul",nu,[(i(!0),n(x,null,E(m(ee).cards.medications.items,(v,f)=>(i(),n("li",{key:f},[e("span",ou,l(v.title)+":",1),e("span",lu,l(v.value),1)]))),128)),m(ee).cards.medications.items.length===0?(i(),n("li",ru," No records. ")):C("",!0)]),e("div",cu,l(m(ee).cards.medications.createdByLine),1)]),e("div",du,[o[86]||(o[86]=e("div",{class:"sample-card-title"},"Prior/Existing Conditions",-1)),o[87]||(o[87]=e("div",{class:"sample-card-divider"},null,-1)),e("ul",uu,[(i(!0),n(x,null,E(m(ee).cards.priorConditions.items,(v,f)=>(i(),n("li",{key:f},[e("span",mu,l(v.title)+":",1),e("span",pu,l(v.value),1)]))),128)),m(ee).cards.priorConditions.items.length===0?(i(),n("li",vu," No records. ")):C("",!0)]),e("div",gu,l(m(ee).cards.priorConditions.createdByLine),1)]),e("div",yu,[o[88]||(o[88]=e("div",{class:"sample-card-title"},"Last Meal",-1)),o[89]||(o[89]=e("div",{class:"sample-card-divider"},null,-1)),e("ul",hu,[(i(!0),n(x,null,E(m(ee).cards.lastMeal.items,(v,f)=>(i(),n("li",{key:f},[e("span",bu,l(v.title)+":",1),e("span",fu,l(v.value),1)]))),128)),m(ee).cards.lastMeal.items.length===0?(i(),n("li",_u," No records. ")):C("",!0)]),e("div",Su,l(m(ee).cards.lastMeal.createdByLine),1)])])):(i(),n("div",Hd," No SAMPLE history records found. "))])):N.id==="secondary_survey"?(i(),n("div",ku,[m(Be)?(i(),n("div",wu,[e("div",Nu,[(i(!0),n(x,null,E(m(Be).sections,(v,f)=>(i(),n("div",{key:f,class:"clinical-notes-section-block"},[e("div",Eu,l(f),1),e("ul",Iu,[(i(!0),n(x,null,E(v,(q,de)=>(i(),n("li",{key:de,class:"observation-row"},[e("span",Au,l(q.title),1),e("span",$u,l(q.value),1)]))),128))])]))),128))]),e("div",Pu,l(m(Be).createdByLine),1)])):(i(),n("div",xu," No secondary survey records found. "))])):N.id==="diagnosis"?(i(),n("div",Cu,[m(Xe)?(i(),n("div",Ru,[(i(!0),n(x,null,E(m(Xe).sections,(v,f)=>(i(),n("div",{key:f,class:"clinical-notes-section-block"},[e("div",Ou,l(f),1),e("ul",Lu,[(i(!0),n(x,null,E(v,(q,de)=>(i(),n("li",{key:de,class:"observation-row"},[e("span",Du,l(q.title),1),e("span",Mu,l(q.value),1)]))),128))])]))),128)),e("div",Hu,l(m(Xe).createdByLine),1)])):(i(),n("div",Tu," No diagnosis records found. "))])):N.id==="investigations"?(i(),n("div",Bu,[K(qi,{record:m(L),"selected-visit-only":""},null,8,["record"]),m(be)?(i(),n("div",Vu,[m(be).cards.labOrdersPlan.items.length?(i(),n("div",Gu,[o[90]||(o[90]=e("div",{class:"pm-card-title"},"Lab Orders Plan",-1)),o[91]||(o[91]=e("div",{class:"pm-card-divider"},null,-1)),e("ul",zu,[(i(!0),n(x,null,E(m(be).cards.labOrdersPlan.items,(v,f)=>(i(),n("li",{key:f},[e("span",ju,l(v.title)+":",1),e("span",Uu,l(v.value),1)]))),128))]),e("div",Wu,l(m(be).cards.labOrdersPlan.createdByLine),1)])):C("",!0),m(be).cards.bedsidePlan.items.length?(i(),n("div",Yu,[o[92]||(o[92]=e("div",{class:"pm-card-title"},"Bedside Investigation Plan",-1)),o[93]||(o[93]=e("div",{class:"pm-card-divider"},null,-1)),e("ul",qu,[(i(!0),n(x,null,E(m(be).cards.bedsidePlan.items,(v,f)=>(i(),n("li",{key:f},[e("span",Ku,l(v.title)+":",1),e("span",Zu,l(v.value),1)]))),128))]),e("div",Xu,l(m(be).cards.bedsidePlan.createdByLine),1)])):C("",!0),!m(be).cards.labOrdersPlan.items.length&&!m(be).cards.bedsidePlan.items.length?(i(),n("div",Ju," No findings recorded. ")):C("",!0)])):(i(),n("div",Fu," No laboratory or bedside investigation plans recorded. "))])):N.id==="patient_management"?(i(),n("div",Qu,[m(Te)?(i(),n("div",tm,[e("div",sm,[o[95]||(o[95]=e("div",{class:"pm-card-title"},"Non‑Pharmacological",-1)),o[96]||(o[96]=e("div",{class:"pm-card-divider"},null,-1)),(i(!0),n(x,null,E(m(Te).cards.nonPharmacological.submissions,(v,f)=>(i(),n("div",{key:f,class:"pm-submission"},[e("div",im,l(v.byLine),1),e("ul",am,[(i(!0),n(x,null,E(v.items,(q,de)=>(i(),n("li",{key:de},[e("span",nm,l(q.title)+":",1),e("span",om,l(q.value),1)]))),128))])]))),128)),m(Te).cards.nonPharmacological.submissions.length?C("",!0):(i(),n("ul",lm,[...o[94]||(o[94]=[e("li",{class:"pm-empty"},"No records.",-1)])]))]),e("div",rm,[o[98]||(o[98]=e("div",{class:"pm-card-title"},"Patient Care Area",-1)),o[99]||(o[99]=e("div",{class:"pm-card-divider"},null,-1)),(i(!0),n(x,null,E(m(Te).cards.patientCareArea.submissions,(v,f)=>(i(),n("div",{key:f,class:"pm-submission"},[e("div",cm,l(v.byLine),1),e("ul",dm,[(i(!0),n(x,null,E(v.items,(q,de)=>(i(),n("li",{key:de},[e("span",um,l(q.title)+":",1),e("span",mm,l(q.value),1)]))),128))])]))),128)),m(Te).cards.patientCareArea.submissions.length?C("",!0):(i(),n("ul",pm,[...o[97]||(o[97]=[e("li",{class:"pm-empty"},"No records.",-1)])]))]),e("div",vm,[o[101]||(o[101]=e("div",{class:"pm-card-title"},"Medications",-1)),o[102]||(o[102]=e("div",{class:"pm-card-divider"},null,-1)),(i(!0),n(x,null,E(m(Te).cards.medications.submissions,(v,f)=>(i(),n("div",{key:f,class:"pm-submission"},[e("div",gm,l(v.byLine),1),e("ul",ym,[(i(!0),n(x,null,E(v.items,(q,de)=>(i(),n("li",{key:de},[e("span",hm,l(q.title)+":",1),e("span",bm,l(q.value),1)]))),128))])]))),128)),m(Te).cards.medications.submissions.length?C("",!0):(i(),n("ul",fm,[...o[100]||(o[100]=[e("li",{class:"pm-empty"},"No records.",-1)])]))])])):(i(),n("div",em," No patient management plan records found. "))])):N.id==="medical_inpatient"?(i(),n("div",_m,[K(es,$i({ref_for:!0},_t.value),null,16)])):N.id==="continuation"?(i(),n("div",Sm,[m(Re)?(i(),n("div",xm,[(i(!0),n(x,null,E(m(Re).sections,(v,f)=>(i(),n("div",{key:f,class:"clinical-notes-section-block"},[e("div",wm,l(f),1),e("ul",Nm,[(i(!0),n(x,null,E(v,(q,de)=>(i(),n("li",{key:de,class:"observation-row"},[e("span",Em,l(q.title),1),e("span",Im,l(q.value),1)]))),128))])]))),128)),e("div",Am,l(m(Re).createdByLine),1)])):(i(),n("div",km," No continuation notes found. "))])):N.id==="disposition"?(i(),n("div",$m,[m(Fe)?(i(),n("div",Cm,[e("div",Tm,[o[103]||(o[103]=e("div",{class:"pm-card-title"},"Awaiting Specialty",-1)),o[104]||(o[104]=e("div",{class:"pm-card-divider"},null,-1)),e("ul",Rm,[(i(!0),n(x,null,E(m(Fe).cards.awaitingSpecialty.items,(v,f)=>(i(),n("li",{key:f},[e("span",Om,l(v.title)+":",1),e("span",Lm,l(v.value),1)]))),128)),m(Fe).cards.awaitingSpecialty.items.length===0?(i(),n("li",Dm," No records. ")):C("",!0)]),e("div",Mm,l(m(Fe).cards.awaitingSpecialty.createdByLine),1)]),(i(!0),n(x,null,E(m(Fe).otherCards,v=>(i(),n("div",{key:v.key,class:"pm-card"},[e("div",Hm,l(v.title),1),o[105]||(o[105]=e("div",{class:"pm-card-divider"},null,-1)),e("ul",Bm,[(i(!0),n(x,null,E(v.items,(f,q)=>(i(),n("li",{key:q},[e("span",Fm,l(f.title)+":",1),e("span",Vm,l(f.value),1)]))),128)),v.items.length===0?(i(),n("li",Gm,"No records.")):C("",!0)]),e("div",zm,l(v.createdByLine),1)]))),128))])):(i(),n("div",Pm," No disposition notes found. "))])):C("",!0)])],2)],14,Mc))),128))])):(i(),n("div",Oc,[e("div",Lc,[K(m(xt),{icon:m(ss),class:"empty-icon"},null,8,["icon"])]),o[59]||(o[59]=e("h3",null,"No Clinical Records Found",-1)),o[60]||(o[60]=e("p",null,"The clinical review workflow has not been started or saved yet.",-1))]))])])):C("",!0),m(le)==="medical"&&!d.stacked?(i(),n("div",jm,[o[106]||(o[106]=e("div",{class:"clinical-notes-list-header"},"Medical Inpatient",-1)),K(es,As($s(_t.value)),null,16)])):C("",!0),d.stacked?(i(),n(x,{key:2},[M.value==="admission"?(i(),n("section",Um,[e("div",Wm,[K(es,As($s($t.value)),null,16)])])):C("",!0),M.value==="ward-rounds"?(i(),n("section",Ym,[e("details",qm,[e("summary",Km,[o[107]||(o[107]=me(" Ward round ",-1)),e("span",Zm,l(At.value.length),1)]),e("div",Xm,[It.value?(i(!0),n(x,{key:1},E(At.value,(N,Y)=>(i(),n("div",{key:Y,class:"notes-accordion-entry"},[e("div",Qm,l(N.dateTime),1),e("div",ep,[(i(!0),n(x,null,E(N.sections,(v,f)=>(i(),n(x,{key:f},[(i(!0),n(x,null,E(v,(q,de)=>(i(),n("div",{key:`${f}-${de}`,class:"note-card"},[e("div",tp,l(q.title),1),e("div",sp,l(q.value),1)]))),128))],64))),128))]),e("div",ip,l(N.createdByLine),1)]))),128)):(i(),n("div",Jm,"No ward round notes found."))])]),e("details",ap,[e("summary",np,[o[108]||(o[108]=me(" Continuation notes ",-1)),e("span",op,l(qe.value.length),1)]),e("div",lp,[qe.value.length?(i(),n("div",cp,[(i(!0),n(x,null,E(qe.value,(N,Y)=>(i(),n("div",{key:Y,class:"note-card"},[e("div",dp,l(N.dateTime),1),e("div",up,l(N.text),1),N.author?(i(),n("div",mp,l(N.author),1)):C("",!0)]))),128))])):(i(),n("div",rp,"No continuation notes found."))])])])):C("",!0),z.$slots.default&&M.value==="nursing"?(i(),n("section",pp,[d.ownProgramId?(i(),n(x,{key:0},[e("details",vp,[e("summary",gp,[o[109]||(o[109]=me(" SOAPIER ",-1)),e("span",yp,l(bt.value.length),1)]),e("div",hp,[bt.value.length?C("",!0):(i(),Ke(ts,{key:0,"soapier-summary":null})),(i(!0),n(x,null,E(bt.value,(N,Y)=>(i(),n("div",{key:Y,class:"notes-accordion-entry"},[K(ts,{"soapier-summary":N,"soapier-edit-route":d.soapierEditRoute,onEdit:lt},null,8,["soapier-summary","soapier-edit-route"])]))),128))])]),e("details",bp,[o[110]||(o[110]=e("summary",{class:"notes-accordion-header"},"Nursing progress notes",-1)),e("div",fp,[Ps(z.$slots,"default")])])],64)):Ps(z.$slots,"default",{},void 0,void 0,1)])):C("",!0)],64)):C("",!0)],64)):(i(),n("div",_p,"Clinical notes records will appear here."))]),_:3})]),_:3})]))}}),Rs={Weight:["Weight (kg)","Weight"],"Height (cm)":["Height (cm)","Height"],Temperature:["Temperature (c)","Temperature"],Pulse:["Pulse","Pulse Rate","Pulse rate"],Systolic:["Systolic blood pressure","Systolic"],Diastolic:["Diastolic blood pressure","Diastolic"],"Respiratory rate":["Respiratory rate","Respiratory Rate"]},Gs=d=>{const I=`${d??""}`.trim();return Date.parse(I)||Date.parse(I.replace(" ","T").replace(/ ?([+-]\d\d)(\d\d)$/,"$1:$2"))||0},Sp=d=>{const I=d?.value_numeric??d?.value_text;if(I==null||`${I}`.trim()==="")return;const O=Number(I);return Number.isFinite(O)?O:void 0},Kp=(d,I=()=>!0)=>{let O;const M=a=>{if(a){if(`${a.concept_name??""}`.trim().toLowerCase()==="blood glucose"&&!Number(a.voided)){const D=`${a.value_text??a.value_numeric??""}`.trim().match(/^([\d.]+)\s*(.*)$/);if(D){const B=Gs(a.obs_datetime);(!O||B>O.at)&&(O={at:B,value:D[1],unit:D[2]||"mmol/l"})}}(a.children||a.child||a.groupMembers||[]).forEach(M)}};return(d?.observations||[]).forEach(a=>(a?.obs||[]).filter(I).forEach(M)),O?{value:O.value,unit:O.unit}:void 0},Zp=(d,I=()=>!0)=>{const O=new Map;Object.entries(Rs).forEach(([L,D])=>D.forEach(B=>O.set(B.toLowerCase(),L)));const M={},a=L=>{if(!L)return;const D=O.get(`${L.concept_name??""}`.trim().toLowerCase()),B=D&&!Number(L.voided)?Sp(L):void 0;if(D&&B!==void 0){const Q=Gs(L.obs_datetime);(!M[D]||Q>M[D].at)&&(M[D]={at:Q,value:B})}(L.children||L.child||L.groupMembers||[]).forEach(a)};return(d?.observations||[]).forEach(L=>(L?.obs||[]).filter(I).forEach(a)),Object.keys(Rs).reduce((L,D)=>(L[D]=M[D]?.value,L),{})},kp={key:0,class:"menu-note"},xp={class:"item-title"},wp=Ht({__name:"StartVisitMenu",props:{items:{},note:{}},emits:["select"],setup(d,{expose:I,emit:O}){const M=O,a=H(!1),L=H(null),D=H(null),B=H({top:"0px",left:"0px"}),Q=H({overflowY:"auto"});let ce=null,Se=null;const Ne=()=>{a.value=!1,ce=null,Se!==null&&cancelAnimationFrame(Se),Se=null},le=()=>{if(!a.value||!ce||!L.value)return;const J=ce.getBoundingClientRect();if(!J.width||!J.height){Ne();return}const ke=L.value.offsetWidth,ge=D.value?.scrollHeight||L.value.offsetHeight,xe=8,ye=Math.max(8,Math.min(J.right-ke,window.innerWidth-ke-8)),Ae=Math.max(0,window.innerHeight-J.bottom-xe-12),Ce=Math.max(0,J.top-xe-12),he=ge>Ae&&Ce>Ae,Ue=Math.min(ge,he?Ce:Ae),we=he?J.top-xe-Ue:J.bottom+xe,Ze=Math.max(8,Math.min(ke-20,ye+ke-(J.left+J.width/2)-6));Q.value={maxHeight:`${he?Ce:Ae}px`,overflowY:"auto",boxSizing:"border-box"},B.value={top:`${we}px`,left:`${ye}px`,"--arrow-right":`${Ze}px`,"--arrow-top":he?"auto":"-6px","--arrow-bottom":he?"-6px":"auto","--arrow-transform":he?"rotate(225deg)":"rotate(45deg)","--arrow-shadow":he?"2px 2px 3px rgba(0, 0, 0, 0.05)":"-2px -2px 3px rgba(0, 0, 0, 0.05)"},Se=requestAnimationFrame(le)},Me=async J=>{if(J.stopPropagation(),a.value){Ne();return}ce=J.currentTarget,a.value=!0,await Os(),le()},ze=J=>{J.disabled||(Ne(),M("select",J))},je=J=>{J.key==="Escape"&&a.value&&Ne()};return Ls(()=>window.addEventListener("keydown",je)),Ci(()=>{Ne(),window.removeEventListener("keydown",je)}),I({open:Me,close:Ne}),(J,ke)=>(i(),Ke(Ti,{to:"body"},[a.value?(i(),n("div",{key:0,class:"custom-menu-backdrop",onClick:Ne})):C("",!0),a.value?(i(),n("div",{key:1,ref_key:"menuElement",ref:L,class:"custom-premium-menu profile-program-menu",style:wt(B.value)},[ke[0]||(ke[0]=e("div",{class:"menu-arrow"},null,-1)),e("div",{ref_key:"menuContentElement",ref:D,class:"modern-popover-container",style:wt(Q.value)},[d.note?(i(),n("div",kp,l(d.note),1)):C("",!0),K(m(Li),{lines:"none"},{default:ve(()=>[(i(!0),n(x,null,E(d.items,(ge,xe)=>(i(),n(x,{key:xe},[ge.isHeader?(i(),Ke(m(Ri),{key:0,class:"program-section-label"},{default:ve(()=>[K(m(kt),null,{default:ve(()=>[me(l(ge.label),1)]),_:2},1024)]),_:2},1024)):(i(),Ke(m(Oi),{key:1,button:!0,detail:!1,class:De(["modern-popover-item",{"child-item":ge.isChild}]),disabled:ge.disabled,onClick:ye=>ze(ge)},{default:ve(()=>[K(m(xt),{slot:"start",icon:m(Wi),class:"add-icon"},null,8,["icon"]),e("span",xp,l(ge.label),1)]),_:2},1032,["class","disabled","onClick"]))],64))),128))]),_:1})],4)],4)):C("",!0)]))}}),Xp=ra(wp,[["__scopeId","data-v-d854a4c6"]]);export{fl as D,Xp as S,qp as _,Zp as a,Fs as b,kl as c,Sl as d,Vs as e,Kp as g,_l as i,V as o};
