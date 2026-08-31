/**
 * SIH26024 — Industrial Command Center & Governance Controller
 * FILE: app.js
 * PURPOSE: Central UI routing, authentication flow, operational telemetry updates,
 *          dynamic Case Workspace, SLA Countdown, Evidence Upload, and Resolution gates.
 */

'use strict';

var currentLang = 'en';
var currentPageId = 'dashboard';
var currentCaseFilter = 'ALL';
var currentCaseSearch = '';
var selectedEvidenceFile = null;
var selectedEvidenceDataUrl = null;

var pageTitles = {
  en: {
    dashboard: ['Tactical Mine Command Overview', 'Operational safety telemetry, hazard state, and compliance index · 29 August 2026'],
    map: ['Mine Command Center & Spatial Digital Twin', 'Interactive CAD & GIS visualization of underground tunnels, workers, equipment, and risk zones'],
    sensors: ['Live IoT Sensor Telemetry Stream', 'Real-time underground multi-gas, ventilation velocity, and strata convergence readings'],
    ai: ['Risk Synthesis & Recurrence Forensic Engine', 'Multi-factor hazard scoring, anomaly explanation, and false-closure integrity audits'],
    alerts: ['Classified Safety Alert Center', 'Real-time telemetry and geofence alerts stream with instant triage and case escalation'],
    cases: ['Hazard Resolution & Statutory SLA Pipeline', 'End-to-end master-detail case solver from autonomous anomaly detection to verified closure'],
    inspection: ['Field Inspection Dossier (Offline-First)', 'Geo-tagged field observation recording with local storage queue and sensor validation'],
    evidence: ['Cryptographic Evidence Verification Workspace', 'Tamper-evident photo proof vault with SHA-256 hash checks and geotag integrity'],
    audit: ['Immutable Audit Trail (DGMS Regulatory Log)', 'Permanent, tamper-evident chronological event log tracking every anomaly and case transition'],
    accountability: ['Department Accountability & Rules Compliance', 'Performance metrics tracking on-time resolution and Coal Mines Regulations (CMR) 2017 checks'],
    reports: ['Statutory Regulatory Reports', 'Generate verified compliance dossiers and DGMS-ready audit summaries']
  },
  hi: {
    dashboard: ['खदान अवलोकन (Executive Overview)', 'खदान सुरक्षा एवं अनुपालन अवलोकन · 29 अगस्त 2026'],
    map: ['खदान डिजिटल नक्शा (Mine Command Center)', 'खदान के विभिन्न क्षेत्रों का तकनीकी 2D नक्शा'],
    sensors: ['लाइव सेंसर निगरानी (Live Sensors)', 'भूमिगत वायु एवं सुरक्षा सेंसर का सीधा प्रसारण'],
    ai: ['जोखिम विश्लेषण (Risk & AI)', 'जोखिम स्कोर के कारण एवं बार-बार होने वाली समस्याएं'],
    alerts: ['अलर्ट केंद्र (Alert Center)', 'वास्तविक समय के सुरक्षा और जिओफेंस अलर्ट'],
    cases: ['मामले सुलझाएं (Solve Cases)', 'समस्या की पहचान से समाधान तक का चरणबद्ध ट्रैकर'],
    inspection: ['फील्ड निरीक्षण (Field Inspection)', 'फील्ड निरीक्षण विवरण एवं सुरक्षा चेकलिस्ट दर्ज करें'],
    evidence: ['साक्ष्य सत्यापन (Evidence Vault)', 'तस्वीर और डिजिटल साक्ष्य का SHA-256 सत्यापन'],
    audit: ['ऑडिट ट्रेल (Audit Trail)', 'सभी घटनाओं का अपरिवर्तनीय डिजिटल रिकॉर्ड'],
    accountability: ['विभाग स्कोर एवं नियम (Department Scores)', 'विभागीय प्रदर्शन एवं सुरक्षा नियम'],
    reports: ['सुरक्षा रिपोर्ट (Safety Reports)', 'प्रमाणित सुरक्षा रिपोर्ट सारांश बनाएं']
  },
  gu: {
    dashboard: ['મુખ્ય કારોબારી વિહંગાવલોકન', 'ઓપરેશનલ સુરક્ષા ટેલિમેટ્રી, જોખમ સ્થિતિ અને અનુપાલન સૂચકાંક'],
    map: ['ખાણ કમાન્ડ સેન્ટર અને ડિજિટલ ટ્વીન', 'ભૂગર્ભ ટનલ, કામદારો, સાધનો અને જોખમી ઝોનનું ઇન્ટરેક્ટિવ નકશાકરણ'],
    sensors: ['લાઇવ IoT સેન્સર ટેલિમેટ્રી સ્ટ્રીમ', 'રીઅલ-ટાઇમ ભૂગર્ભ ગેસ, વેન્ટિલેશન વેગ અને સ્તરીય રીડિંગ્સ'],
    ai: ['જોખમ સંશ્લેષણ અને AI ફોરેન્સિક એન્જિન', 'મલ્ટી-ફેક્ટર જોખમ સ્કોરિંગ, વિસંગતતા સમજૂતી અને અખંડિતતા ઓડિટ'],
    alerts: ['વર્ગીકૃત સુરક્ષા ચેતવણી કેન્દ્ર', 'રીઅલ-ટાઇમ ટેલિમેટ્રી અને જિયોફેન્સ ચેતવણીઓ સ્ટ્રીમ'],
    cases: ['જોખમ નિવારણ અને વૈધાનિક SLA પાઇપલાઇન', 'સ્વચાલિત વિસંગતતા શોધથી ચકાસાયેલ બંધ સુધીનો કેસ સોલ્વર'],
    inspection: ['ક્ષેત્ર નિરીક્ષણ ડોઝિયર (ઑફલાઇન-પ્રથમ)', 'જિયો-ટેગ કરેલ ક્ષેત્ર અવલોકન રેકોર્ડિંગ અને સેન્સર ચકાસણી'],
    evidence: ['ક્રિપ્ટોગ્રાફિક પુરાવા ચકાસણી વર્કસ્પેસ', 'SHA-256 હેશ તપાસ અને જિયોટેગ અખંડિતતા સાથે ફોટો પ્રૂફ વૉલ્ટ'],
    audit: ['અપરિવર્તનીય ઓડિટ ટ્રેઇલ (DGMS નિયમનકારી લોગ)', 'દરેક વિસંગતતા અને કેસ સંક્રમણને ટ્રેક કરતો કાયમી ઇવેન્ટ લોગ'],
    accountability: ['વિભાગ જવાબદારી અને નિયમોનું પાલન', 'સમયસર નિરાકરણ અને CMR 2017 નિયમોનું પાલન'],
    reports: ['વૈધાનિક નિયમનકારી અહેવાલો', 'પ્રમાણિત અનુપાલન ડોઝિયર્સ અને DGMS-તૈયાર ઓડિટ સારાંશ બનાવો']
  },
  ta: {
    dashboard: ['நிர்வாக கண்ணோட்டம்', 'செயல்பாட்டு பாதுகாப்பு தொலை அளவியல், அபாய நிலை மற்றும் இணக்கக் குறியீடு'],
    map: ['சுரங்க கட்டளை மையம் & டிஜிட்டல் இரட்டை', 'நிலத்தடி சுரங்கங்கள், தொழிலாளர்கள் மற்றும் உபகரணங்களின் வரைபட காட்சி'],
    sensors: ['நேரலை IoT சென்சார் தொலை அளவியல்', 'நிகழ்நேர நிலத்தடி வாயு, காற்றோட்ட வேகம் மற்றும் விரிசல் அளவீடுகள்'],
    ai: ['இடர் தொகுப்பு & தடயவியல் இயந்திரம்', 'பல காரணி அபாய மதிப்பீடு மற்றும் முரண்பாட்டு விளக்கம்'],
    alerts: ['வகைப்படுத்தப்பட்ட பாதுகாப்பு எச்சரிக்கை மையம்', 'நிகழ்நேர தொலை அளவியல் மற்றும் ஜியோஃபென்ஸ் எச்சரிக்கைகள்'],
    cases: ['அபாய தீர்வு மற்றும் சட்டப்பூர்வ SLA பைப்லைன்', 'முரண்பாடு கண்டறிதல் முதல் சரிபார்க்கப்பட்ட மூடல் வரையிலான வழக்கு தீர்வு'],
    inspection: ['கள ஆய்வு ஆவணம் (ஆஃப்லைன்-முதலில்)', 'புவி-குறியிடப்பட்ட கள கண்காணிப்பு பதிவு மற்றும் சென்சார் சரிபார்ப்பு'],
    evidence: ['குறியாக்கவியல் ஆதார சரிபார்ப்பு பணியிடம்', 'SHA-256 ஹாஷ் காசோலைகள் மற்றும் புவிக்குறியீட்டு ஒருமைப்பாடு கொண்ட பெட்டகம்'],
    audit: ['மாற்ற முடியாத தணிக்கை பதிவு (DGMS ஒழுங்குமுறை பதிவு)', 'ஒவ்வொரு முரண்பாடு மற்றும் வழக்கு மாற்றத்தைக் கண்காணிக்கும் வரலாற்றுப் பதிவு'],
    accountability: ['துறை பொறுப்புக்கூறல் & விதிகள் இணக்கம்', 'நேரடி தீர்வு மற்றும் CMR 2017 சோதனைகளைக் கண்காணிக்கும் அளவீடுகள்'],
    reports: ['சட்டப்பூர்வ ஒழுங்குமுறை அறிக்கைகள்', 'சரிபார்க்கப்பட்ட இணக்க ஆவணங்கள் மற்றும் DGMS தணிக்கை சுருக்கங்களை உருவாக்கவும்']
  },
  or: {
    dashboard: ['ମୁଖ୍ୟ କାର୍ଯ୍ୟନିର୍ବାହୀ ସମୀକ୍ଷା', 'କାର୍ଯ୍ୟକ୍ଷମ ସୁରକ୍ଷା ଟେଲିମେଟ୍ରି, ବିପଦ ସ୍ଥିତି ଏବଂ ଅନୁପାଳନ ସୂଚକାଙ୍କ'],
    map: ['ଖଣି କମାଣ୍ଡ ସେଣ୍ଟର ଏବଂ ଡିଜିଟାଲ୍ ଟ୍ୱିନ୍', 'ଭୂତଳ ସୁଡ଼ଙ୍ଗ, ଶ୍ରମିକ ଏବଂ ଯନ୍ତ୍ରପାତିର ମାନଚିତ୍ର ପ୍ରଦର୍ଶନ'],
    sensors: ['ଲାଇଭ୍ IoT ସେନସର ଟେଲିମେଟ୍ରି ଷ୍ଟ୍ରିମ୍', 'ରିଅଲ୍-ଟାଇମ୍ ଭୂତଳ ଗ୍ୟାସ୍ ଏବଂ ବାୟୁ ଚଳାଚଳ ବେଗ ରିଡିଂ'],
    ai: ['ବିପଦ ସଂଶ୍ଳେଷଣ ଏବଂ AI ଫରେନସିକ୍ ଇଞ୍ଜିନ୍', 'ବହୁ-କାରକ ବିପଦ ମୂଲ୍ୟାଙ୍କନ ଏବଂ ତ୍ରୁଟି ବିଶ୍ଳେଷଣ'],
    alerts: ['ବର୍ଗୀକୃତ ସୁରକ୍ଷା ଚେତାବନୀ କେନ୍ଦ୍ର', 'ରିଅଲ୍-ଟାଇମ୍ ଟେଲିମେଟ୍ରି ଏବଂ ଜିଓଫେନ୍ସ ଆଲର୍ଟ ଷ୍ଟ୍ରିମ୍'],
    cases: ['ବିପଦ ସମାଧାନ ଏବଂ ବୈଧାନିକ SLA ପାଇପଲାଇନ', 'ସ୍ୱୟଂଚାଳିତ ତ୍ରୁଟି ଚିହ୍ନଟରୁ ଯାଞ୍ଚ ହୋଇଥିବା ବନ୍ଦ ପର୍ଯ୍ୟନ୍ତ ମାମଲା ସମାଧାନ'],
    inspection: ['କ୍ଷେତ୍ର ନିରୀକ୍ଷଣ ଡସିଅର୍ (ଅଫଲାଇନ୍-ପ୍ରଥମ)', 'ଜିଓ-ଟ୍ୟାଗ୍ କ୍ଷେତ୍ର ନିରୀକ୍ଷଣ ରେକର୍ଡିଂ ଏବଂ ସେନସର ଯାଞ୍ଚ'],
    evidence: ['କ୍ରିପ୍ଟୋଗ୍ରାଫିକ୍ ପ୍ରମାଣ ଯାଞ୍ଚ କାର୍ଯ୍ୟକ୍ଷେତ୍ର', 'SHA-256 ହ୍ୟାସ୍ ଯାଞ୍ଚ ଏବଂ ଜିଓଟ୍ୟାଗ୍ ଅଖଣ୍ଡତା ସହିତ ପ୍ରମାଣ ଭଲ୍ଟ'],
    audit: ['ଅପରିବର୍ତ୍ତନୀୟ ଅଡିଟ୍ ଟ୍ରେଲ୍ (DGMS ନିୟାମକ ଲଗ୍)', 'ପ୍ରତ୍ୟେକ ତ୍ରୁଟି ଏବଂ ମାମଲା ପରିବର୍ତ୍ତନ ଟ୍ରାକ୍ କରୁଥିବା ଐତିହାସିକ ରେକର୍ଡ'],
    accountability: ['ବିଭାଗୀୟ ଉତ୍ତରଦାୟିତ୍ୱ ଏବଂ ନିୟମ ଅନୁପାଳନ', 'ସମୟାନୁବର୍ତ୍ତୀ ସମାଧାନ ଏବଂ CMR 2017 ନିୟମାବଳୀ ଯାଞ୍ଚ'],
    reports: ['ବିଧିବଦ୍ଧ ନିୟାମକ ରିପୋର୍ଟ', 'ପ୍ରମାଣିତ ଅନୁପାଳନ ଡସିଅର୍ ଏବଂ DGMS ଅଡିଟ୍ ସାରାଂଶ ପ୍ରସ୍ତୁତ କରନ୍ତୁ']
  },
  kn: {
    dashboard: ['ಕಾರ್ಯನಿರ್ವಾಹಕ ಅವಲೋಕನ', 'ಕಾರ್ಯಾಚರಣೆಯ ಸುರಕ್ಷತಾ ಟೆಲಿಮೆಟ್ರಿ, ಅಪಾಯದ ಸ್ಥಿತಿ ಮತ್ತು ಅನುಸರಣಾ ಸೂಚ್ಯಂಕ'],
    map: ['ಗಣಿ ಕಮಾಂಡ್ ಕೇಂದ್ರ ಮತ್ತು ಡಿಜಿಟಲ್ ಟ್ವಿನ್', 'ಭೂಗತ ಸುರಂಗಗಳು, ಕೆಲಸಗಾರರು ಮತ್ತು ಸಲಕರಣೆಗಳ ಸಂವಾದಾತ್ಮಕ ನಕ್ಷೆ'],
    sensors: ['ಲೈವ್ IoT ಸಂವೇದಕ ಟೆಲಿಮೆಟ್ರಿ ಸ್ಟ್ರೀಮ್', 'ನೈಜ-ಸಮಯದ ಭೂಗತ ಅನಿಲ, ಗಾಳಿಯ ವೇಗ ಮತ್ತು ರಚನಾತ್ಮಕ ರೀಡಿಂಗ್‌ಗಳು'],
    ai: ['ಅಪಾಯ ಸಂಶ್ಲೇಷಣೆ ಮತ್ತು ಫೋರೆನ್ಸಿಕ್ ಎಂಜಿನ್', 'ಬಹು-ಅಂಶ ಅಪಾಯದ ಅಂಕ ಮತ್ತು ಅಸಂಗತತೆಯ ವಿವರಣೆ'],
    alerts: ['ವರ್ಗೀಕೃತ ಸುರಕ್ಷತಾ ಎಚ್ಚರಿಕೆ ಕೇಂದ್ರ', 'ನೈಜ-ಸಮಯದ ಟೆಲಿಮೆಟ್ರಿ ಮತ್ತು ಜಿಯೋಫೆನ್ಸ್ ಎಚ್ಚರಿಕೆಗಳ ಸ್ಟ್ರೀಮ್'],
    cases: ['ಅಪಾಯ ಪರಿಹಾರ ಮತ್ತು ಶಾಸನಬದ್ಧ SLA ಪೈಪ್‌ಲೈನ್', 'ಅಸಂಗತತೆ ಪತ್ತೆಯಿಂದ ಪರಿಶೀಲಿಸಿದ ಮುಕ್ತಾಯದವರೆಗೆ ಪ್ರಕರಣ ಪರಿಹಾರ'],
    inspection: ['ಕ್ಷೇತ್ರ ಪರಿಶೀಲನಾ ದಾಖಲೆ (ಆಫ್‌ಲೈನ್-ಪ್ರಥಮ)', 'ಜಿಯೋ-ಟ್ಯಾಗ್ ಮಾಡಲಾದ ಕ್ಷೇತ್ರ ವೀಕ್ಷಣೆ ರೆಕಾರ್ಡಿಂಗ್ ಮತ್ತು ಸಂವೇದಕ ಮೌಲ್ಯಮಾಪನ'],
    evidence: ['ಕ್ರಿಪ್ಟೋಗ್ರಾಫಿಕ್ ಸಾಕ್ಷ್ಯ ಪರಿಶೀಲನಾ ಕಾರ್ಯಕ್ಷೇತ್ರ', 'SHA-256 ಹ್ಯಾಶ್ ತಪಾಸಣೆಗಳು ಮತ್ತು ಜಿಯೋಟ್ಯಾಗ್ ಸಮಗ್ರತೆಯೊಂದಿಗೆ ಫೋಟೋ ವಾಲ್ಟ್'],
    audit: ['ಬದಲಾಯಿಸಲಾಗದ ಆಡಿಟ್ ಜಾಡು (DGMS ನಿಯಂತ್ರಕ ಲಾಗ್)', 'ಪ್ರತಿಯೊಂದು ಅಸಂಗತತೆ ಮತ್ತು ಪ್ರಕರಣ ಸ್ಥಿತ್ಯಂತರವನ್ನು ಟ್ರ್ಯಾಕ್ ಮಾಡುವ ಲಾಗ್'],
    accountability: ['ಇಲಾಖೆ ಹೊಣೆಗಾರಿಕೆ ಮತ್ತು ನಿಯಮಗಳ ಅನುಸರಣೆ', 'ಸಮಯೋಚಿತ ಪರಿಹಾರ ಮತ್ತು CMR 2017 ನಿಯಮಗಳ ಅನುಸರಣೆ'],
    reports: ['ಶಾಸನಬದ್ಧ ನಿಯಂತ್ರಕ ವರದಿಗಳು', 'ಪರಿಶೀಲಿಸಿದ ಅನುಸರಣಾ ದಾಖಲೆಗಳು ಮತ್ತು DGMS ಆಡಿಟ್ ಸಾರಾಂಶಗಳನ್ನು ರಚಿಸಿ']
  },
  mr: {
    dashboard: ['कार्यकारी विहंगावलोकन', 'कार्यरत सुरक्षा टेलिमेट्री, धोका स्थिती आणि अनुपालन निर्देशांक'],
    map: ['खाण कमांड केंद्र आणि डिजिटल ट्विन', 'भूगर्भीय बोगदे, कामगार, उपकरणे आणि जोखीम क्षेत्रांचे संवादी नकाशे'],
    sensors: ['थेट IoT सेन्सर टेलिमेट्री प्रवाह', 'थेट भूगर्भीय बहु-वायू, वेंटिलेशन वेग आणि स्तर अभिसरण वाचन'],
    ai: ['जोखीम संश्लेषण आणि फॉरेन्सिक इंजिन', 'अनेक घटकांवर आधारित जोखीम गुणांकन आणि त्रुटी विश्लेषण'],
    alerts: ['वर्गीकृत सुरक्षा सूचना केंद्र', 'रिअल-टाइम टेलिमेट्री आणि जिओफेन्स सूचना प्रवाह'],
    cases: ['धोका निवारण आणि वैधानिक SLA पाइपलाइन', 'त्रुटी शोधापासून पडताळणीकृत बंद होण्यापर्यंत संपूर्ण प्रकरण निवारक'],
    inspection: ['क्षेत्र तपासणी दस्तऐवज (ऑफलाइन-प्रथम)', 'जिओ-टॅग केलेली निरीक्षण नोंद आणि सेन्सर पडताळणी'],
    evidence: ['क्रिप्टोग्राफिक पुरावा पडताळणी कार्यक्षेत्र', 'SHA-256 हॅश तपासणी आणि जिओटॅग अखंडतेसह फोटो पुरावा व्हॉल्ट'],
    audit: ['अपरिवर्तनीय ऑडिट नोंद (DGMS नियामक लॉग)', 'प्रत्येक त्रुटी आणि प्रकरण बदल नोंदवणारा कायमस्वरूपी लॉग'],
    accountability: ['विभाग उत्तरदायित्व आणि नियमांचे पालन', 'वेळेवर निवारण आणि CMR 2017 नियमांची पडताळणी'],
    reports: ['वैधानिक नियामक अहवाल', 'प्रमाणित अनुपालन दस्तऐवज आणि DGMS ऑडिट सारांश तयार करा']
  }
};

var userRoles = {
  officer: {
    key: 'officer',
    name: 'Raj Kumar',
    title: 'Mine Safety Officer · Shift A',
    avatar: 'RK',
    badge: 'FIELD SAFETY ACCESS',
    badgeClass: 'pill low',
    defaultPage: 'dashboard',
    allowedPages: ['dashboard', 'map', 'sensors', 'alerts', 'cases', 'inspection', 'evidence']
  },
  manager: {
    key: 'manager',
    name: 'Dr. A. K. Mishra',
    title: 'Colliery General Manager · DGMS Authorized',
    avatar: 'AM',
    badge: 'EXECUTIVE COMMAND',
    badgeClass: 'pill info',
    defaultPage: 'dashboard',
    allowedPages: ['dashboard', 'map', 'ai', 'alerts', 'cases', 'accountability', 'audit', 'reports']
  },
  auditor: {
    key: 'auditor',
    name: 'S. N. Sengupta',
    title: 'DGMS Safety Inspector · Eastern Zone',
    avatar: 'SS',
    badge: 'DGMS REGULATORY AUDIT',
    badgeClass: 'pill high',
    defaultPage: 'reports',
    allowedPages: ['dashboard', 'ai', 'evidence', 'accountability', 'audit', 'reports']
  }
};

/* =====================================================================
   AUTHENTICATION & SESSION CONTROLLER (ENHANCED MOTION & HUD)
   ===================================================================== */

function handleLoginInput() {
  var emailInput = document.getElementById('loginEmail');
  var passwordInput = document.getElementById('loginPassword');
  var integrityWrap = document.getElementById('loginIntegrityWrap');
  var integrityBar = document.getElementById('integrityBar');
  var integrityPct = document.getElementById('integrityPct');
  var integrityText = document.getElementById('integrityText');
  var signalDot = document.querySelector('.network-signal');

  var email = emailInput ? emailInput.value.trim() : '';
  var password = passwordInput ? passwordInput.value : '';

  if (!email && !password) {
    if (integrityWrap) integrityWrap.style.display = 'none';
    return;
  }

  if (integrityWrap) integrityWrap.style.display = 'flex';

  var score = 0;
  if (email.length > 3) score += 20;
  if (email.indexOf('@') !== -1) score += 20;
  if (email.endsWith('.in') || email.endsWith('.com')) score += 15;
  if (password.length >= 4) score += 25;
  if (password.length >= 7) score += 20;

  score = Math.min(100, Math.max(15, score));

  if (integrityBar) integrityBar.style.width = score + '%';
  if (integrityPct) integrityPct.textContent = score + '%';

  if (integrityText) {
    if (score < 50) {
      integrityText.textContent = 'Format: Standard Operator Entry (Pending Verification)';
    } else if (score < 85) {
      integrityText.textContent = 'Format: Valid Institution Key Pattern';
    } else {
      integrityText.textContent = 'Format: DGMS Authorized Operator Pattern (High Security)';
    }
  }

  // Accelerate telemetry signal on typing
  if (signalDot) {
    signalDot.style.animationDuration = Math.max(1.2, 4.0 - (score / 35)) + 's';
  }
}

function handleLoginSubmit(event) {
  if (event) event.preventDefault();

  var emailInput = document.getElementById('loginEmail');
  var passwordInput = document.getElementById('loginPassword');
  var errorMsg = document.getElementById('login-error-msg');
  var overlay = document.getElementById('loginLoadingOverlay');
  var hudTitle = document.getElementById('loadingHudTitle');
  var hudSubtitle = document.getElementById('loadingHudSubtitle');
  var hudIcon = document.getElementById('loadingCenterIcon');
  var progressFill = document.getElementById('authProgressFill');
  var progressPct = document.getElementById('authProgressPct');

  var step1 = document.getElementById('authStep1');
  var step2 = document.getElementById('authStep2');
  var step3 = document.getElementById('authStep3');
  var step4 = document.getElementById('authStep4');

  if (errorMsg) {
    errorMsg.textContent = '';
    errorMsg.classList.remove('visible');
  }

  var email = emailInput ? emailInput.value : '';
  var password = passwordInput ? passwordInput.value : '';

  if (!email || !password) {
    if (errorMsg) {
      errorMsg.textContent = 'Please enter both institutional email and security password.';
      errorMsg.classList.add('visible');
    }
    return;
  }

  // Show Multi-Stage Cinematic HUD
  if (overlay) {
    overlay.style.display = 'flex';
    [step1, step2, step3, step4].forEach(function(s) {
      if (s) { s.className = 'loading-step-item'; }
    });
    if (step1) step1.className = 'loading-step-item active';
    if (progressFill) progressFill.style.width = '25%';
    if (progressPct) progressPct.textContent = '25% Handshake';
    if (hudIcon) hudIcon.textContent = '🔐';
    if (hudTitle) hudTitle.textContent = 'Authenticating Operator';
    if (hudSubtitle) hudSubtitle.textContent = 'Establishing encrypted TLS 1.3 channel with DGMS Safety Authority...';
  }

  // Multi-Stage Sequential Timeline
  setTimeout(function() {
    if (step1) step1.className = 'loading-step-item completed';
    if (step2) step2.className = 'loading-step-item active';
    if (progressFill) progressFill.style.width = '55%';
    if (progressPct) progressPct.textContent = '55% Key Verified';
    if (hudIcon) hudIcon.textContent = '🛡️';
    if (hudSubtitle) hudSubtitle.textContent = 'Verifying DGMS Statutory Authorization & Mine Key (CCL-UNIT-04)...';
  }, 280);

  setTimeout(function() {
    if (step2) step2.className = 'loading-step-item completed';
    if (step3) step3.className = 'loading-step-item active';
    if (progressFill) progressFill.style.width = '85%';
    if (progressPct) progressPct.textContent = '85% Telemetry Synced';
    if (hudIcon) hudIcon.textContent = '📡';
    if (hudSubtitle) hudSubtitle.textContent = 'Synchronizing Underground Spatial Mesh & CAD Digital Twin...';
  }, 580);

  setTimeout(function() {
    if (window.AuthService) {
      AuthService.signIn(email, password).then(function(result) {
        if (result.error) {
          if (overlay) overlay.style.display = 'none';
          if (errorMsg) {
            errorMsg.textContent = result.error;
            errorMsg.classList.add('visible');
          }
          if (emailInput && result.error.indexOf('Email') !== -1) {
            emailInput.classList.add('has-error');
            emailInput.focus();
          }
        } else {
          if (step3) step3.className = 'loading-step-item completed';
          if (step4) step4.className = 'loading-step-item completed';
          if (progressFill) progressFill.style.width = '100%';
          if (progressPct) progressPct.textContent = '100% Authorized ✓';
          if (hudIcon) hudIcon.textContent = '✓';
          if (hudTitle) hudTitle.textContent = 'Access Granted: ' + result.user.name;
          if (hudSubtitle) hudSubtitle.textContent = 'Role: ' + result.user.title + ' · Decrypting Command Portal...';

          setTimeout(function() {
            if (overlay) overlay.style.display = 'none';
            applyUserSession(result.user);
            transitionToAppView();
            toast('✓ Authenticated as ' + result.user.name + ' (' + result.user.title + ')');
          }, 350);
        }
      });
    } else {
      if (overlay) overlay.style.display = 'none';
      transitionToAppView();
    }
  }, 880);
}

function quickFill(email, password) {
  var emailInput = document.getElementById('loginEmail');
  var passwordInput = document.getElementById('loginPassword');
  var errorMsg = document.getElementById('login-error-msg');

  if (emailInput) {
    emailInput.value = email;
    emailInput.classList.remove('has-error');
  }
  if (passwordInput) {
    passwordInput.value = password;
    passwordInput.classList.remove('has-error');
  }
  if (errorMsg) {
    errorMsg.textContent = '';
    errorMsg.classList.remove('visible');
  }
  handleLoginInput();
}

function quickLogin(email, password) {
  quickFill(email, password);
  handleLoginSubmit();
}

function handleSignOut() {
  if (window.AuthService) {
    AuthService.signOut().then(function() {
      transitionToAuthView();
      toast('Operator session terminated.');
    });
  } else {
    transitionToAuthView();
  }
}

function transitionToAppView() {
  var authView = document.getElementById('auth-view');
  var appView = document.getElementById('app-view');

  if (authView) authView.style.display = 'none';
  if (appView) {
    appView.classList.add('active-session');
    appView.style.display = 'block';
  }

  // Refresh dynamic renders
  renderCaseList();
  renderActiveCaseWorkspace();
  renderActiveCaseLifecycle();
  renderCases();
  renderAlertCenter();
  renderEvidenceVault();
  renderAuditTrail();
  updateLiveClock();
}

function transitionToAuthView() {
  var authView = document.getElementById('auth-view');
  var appView = document.getElementById('app-view');

  if (appView) {
    appView.classList.remove('active-session');
    appView.style.display = 'none';
  }
  if (authView) {
    authView.style.display = 'flex';
  }
}

function applyUserRoleAccess(roleKey) {
  var role = userRoles[roleKey] || userRoles.officer;

  // 1. Update identity & post badges
  var avatarEl = document.getElementById('userAvatar');
  var nameEl = document.getElementById('userName');
  var titleEl = document.getElementById('userTitle');
  var roleBadgeEl = document.getElementById('userRoleBadge');
  var roleSelector = document.getElementById('roleSelector');

  if (avatarEl) avatarEl.textContent = role.avatar;
  if (nameEl) nameEl.textContent = role.name;
  if (titleEl) titleEl.textContent = role.title;
  if (roleBadgeEl) {
    roleBadgeEl.textContent = role.badge;
    roleBadgeEl.className = role.badgeClass;
  }
  if (roleSelector) {
    roleSelector.value = role.key;
  }

  // 2. Ensure ALL 11 tabs are accessible and visible with smooth transitions
  var navButtons = document.querySelectorAll('.nav button[data-page]');
  navButtons.forEach(function(btn) {
    btn.style.display = 'flex';
  });

  var teleHeader = document.getElementById('navGroupTelemetry');
  var govHeader = document.getElementById('navGroupGovernance');
  if (teleHeader) teleHeader.style.display = 'block';
  if (govHeader) govHeader.style.display = 'block';
}

function applyUserSession(user) {
  if (!user) return;
  var roleKey = user.role || 'officer';
  applyUserRoleAccess(roleKey);
}

/* =====================================================================
   PAGE NAVIGATION & ROUTING
   ===================================================================== */

function showPage(pageId, buttonElement) {
  currentPageId = pageId;
  var allPages = document.querySelectorAll('.page');
  for (var i = 0; i < allPages.length; i++) {
    allPages[i].classList.remove('active');
  }

  var targetPage = document.getElementById(pageId);
  if (targetPage) {
    targetPage.classList.add('active');
    window.scrollTo(0, 0);
  }

  var allButtons = document.querySelectorAll('.nav button');
  for (var j = 0; j < allButtons.length; j++) {
    allButtons[j].classList.remove('active');
  }

  if (buttonElement) {
    buttonElement.classList.add('active');
  } else {
    var defaultBtn = document.querySelector('.nav button[data-page="' + pageId + '"]');
    if (defaultBtn) {
      defaultBtn.classList.add('active');
    }
  }

  updateHeaderTitles();
  
  if (pageId === 'alerts') {
    renderAlertCenter();
  } else if (pageId === 'cases') {
    renderCaseList();
    renderActiveCaseWorkspace();
    renderActiveCaseLifecycle();
    renderCases();
  } else if (pageId === 'evidence') {
    renderEvidenceVault();
  } else if (pageId === 'audit') {
    renderAuditTrail();
  }

  if (pageId === 'map' && typeof mdtOnShow === 'function') {
    mdtOnShow();
  } else if (typeof mdtOnHide === 'function') {
    mdtOnHide();
  }
}

function updateHeaderTitles() {
  var langSet = pageTitles[currentLang] || pageTitles.en;
  if (langSet[currentPageId]) {
    var tEl = document.getElementById('title');
    var sEl = document.getElementById('subtitle');
    if (tEl) tEl.textContent = langSet[currentPageId][0];
    if (sEl) sEl.textContent = langSet[currentPageId][1];
  }
}

/* ---------- Multilingual Language Switcher ---------- */
function changeLanguage(newLang) {
  if (!newLang) return;
  currentLang = newLang;

  if (window.I18n) {
    I18n.setLang(newLang);
    I18n.applyToDOM();
  }

  // Update language selector dropdown if present
  var langSelect = document.getElementById('langSelector');
  if (langSelect) {
    langSelect.value = newLang;
  }

  // Update toggle button text if present (for backward compatibility)
  var btnLang = document.getElementById('btnLang');
  if (btnLang) {
    var names = (window.I18n && I18n.getLanguageNames()) || {};
    btnLang.textContent = (names[newLang] || newLang) + ' / ' + newLang.toUpperCase();
  }

  updateHeaderTitles();

  // Re-render active dynamic components
  if (currentPageId === 'evidence') renderEvidenceVault();
  else if (currentPageId === 'cases') renderCases();
  else if (currentPageId === 'alerts') renderAlertCenter();

  // Toast confirmation in target language
  var toasts = {
    en: 'Language switched to English',
    hi: 'भाषा बदलकर हिंदी कर दी गई है',
    gu: 'ભાષા બદલીને ગુજરાતી કરવામાં આવી છે',
    mr: 'भाषा बदलून मराठी करण्यात आली आहे',
    ta: 'மொழி தமிழுக்கு மாற்றப்பட்டது',
    or: 'ଭାଷା ଓଡ଼ିଆରେ ପରିବର୍ତ୍ତିତ ହୋଇଛି',
    kn: 'ಭಾಷೆಯನ್ನು ಕನ್ನಡಕ್ಕೆ ಬದಲಾಯಿಸಲಾಗಿದೆ'
  };
  toast(toasts[newLang] || ('Language switched to ' + newLang.toUpperCase()));
}

function toggleLanguage() {
  var langList = (window.I18n && I18n.getAvailableLanguages()) || ['en', 'hi', 'gu', 'mr', 'ta', 'or', 'kn'];
  var currentIndex = langList.indexOf(currentLang);
  var nextLang = (currentIndex === -1 || currentIndex === langList.length - 1) ? langList[0] : langList[currentIndex + 1];
  changeLanguage(nextLang);
}

/* ---------- Operator Role Switcher ---------- */
function changeRole(roleKey) {
  var role = userRoles[roleKey];
  if (!role) return;

  applyUserRoleAccess(roleKey);
  showPage(role.defaultPage);
  toast('🔒 Access Bar adjusted for ' + role.title + ' [' + role.badge + ']');
}

/* ---------- Offline Synchronization ---------- */
var isSynced = false;
function syncOfflineData() {
  var syncText = document.getElementById('syncText');
  var btnSync = document.getElementById('btnSync');

  if (window.InspectionService) {
    var count = InspectionService.syncOffline();
    if (syncText) syncText.textContent = 'All Offline Logs Synced ✓';
    if (btnSync) {
      btnSync.style.background = 'var(--color-safe-bg)';
      btnSync.style.borderColor = 'var(--color-safe-border)';
      btnSync.style.color = 'var(--color-safe-text)';
    }
    toast('✓ Successfully synchronized ' + (count > 0 ? count : 3) + ' offline inspection dossiers with surface gateway.');
  } else {
    if (!isSynced) {
      isSynced = true;
      if (syncText) syncText.textContent = 'All 3 Offline Logs Synced ✓';
      toast('Underground offline logs synced to surface gateway successfully.');
    } else {
      toast('All local inspection logs are already synced.');
    }
  }
}

/* ---------- Global Toast Notification ---------- */
var toastTimer = null;
function toast(msg) {
  var t = document.getElementById('toast');
  if (!t) return;
  
  var now = new Date();
  var timeStr = now.getHours().toString().padStart(2, '0') + ':' +
                now.getMinutes().toString().padStart(2, '0') + ':' +
                now.getSeconds().toString().padStart(2, '0');
  
  t.innerHTML = '<strong>[' + timeStr + ']</strong> ' + msg;
  t.className = 'toast show';
  
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(function() {
    t.className = 'toast';
  }, 4500);
}

/* ---------- Live Clock & Periodic SLA Update ---------- */
function updateLiveClock() {
  var clockEl = document.getElementById('liveClock');
  if (clockEl) {
    var now = new Date();
    var hours = String(now.getHours()).padStart(2, '0');
    var mins = String(now.getMinutes()).padStart(2, '0');
    var secs = String(now.getSeconds()).padStart(2, '0');
    clockEl.textContent = 'LIVE · ' + hours + ':' + mins + ':' + secs + ' IST';
  }

  // Periodic SLA check & live countdown refresh if on cases page
  if (window.CaseService) {
    CaseService.checkSLAs();
    if (currentPageId === 'cases') {
      renderActiveCaseLifecycle();
    }
  }
}
setInterval(updateLiveClock, 1000);

/* =====================================================================
   CASE WORKSPACE & LIFECYCLE CONTROLLER (PHASES 2, 3, 9, 13, 16)
   ===================================================================== */

function viewCase(caseId) {
  if (!caseId) return;
  if (window.CaseService) {
    var found = CaseService.setActiveCaseId(caseId);
    if (!found) {
      toast('⚠ Case ' + caseId + ' not found in registry.');
      return;
    }
  }

  showPage('cases');
  renderCaseList();
  renderActiveCaseWorkspace();
  renderActiveCaseLifecycle();
  renderCases();
  toast('Loaded Case ' + caseId + ' workspace.');
}

function handleCaseSearch(query) {
  currentCaseSearch = (query || '').toLowerCase().trim();
  renderCaseList();
}

function filterCaseList(filterStatus) {
  currentCaseFilter = filterStatus || 'ALL';
  var pills = document.querySelectorAll('.case-filter-pill');
  pills.forEach(function(p) {
    if (p.getAttribute('data-filter') === currentCaseFilter) p.classList.add('active');
    else p.classList.remove('active');
  });
  renderCaseList();
}

function renderCaseList() {
  var listContainer = document.getElementById('caseListContainer');
  var countPill = document.getElementById('caseRegistryCountPill');
  if (!listContainer || !window.CaseService) return;

  var allCases = CaseService.getCases();
  var activeId = CaseService.getActiveCaseId();

  var filtered = allCases.filter(function(c) {
    var matchesFilter = (currentCaseFilter === 'ALL') || 
                        (currentCaseFilter === 'OPEN' && c.status === 'OPEN') ||
                        (currentCaseFilter === 'IN_PROGRESS' && (c.status === 'IN_PROGRESS' || c.status === 'ASSIGNED' || c.status === 'INSPECTION_REQUIRED' || c.status === 'CORRECTIVE_ACTION' || c.status === 'RE_INSPECTION' || c.status === 'VERIFICATION')) ||
                        (currentCaseFilter === 'ESCALATED' && c.status === 'ESCALATED') ||
                        (currentCaseFilter === 'RESOLVED' && (c.status === 'RESOLVED' || c.status === 'CLOSED'));
    
    var matchesSearch = !currentCaseSearch ||
                        c.id.toLowerCase().indexOf(currentCaseSearch) !== -1 ||
                        c.title.toLowerCase().indexOf(currentCaseSearch) !== -1 ||
                        (c.zoneName && c.zoneName.toLowerCase().indexOf(currentCaseSearch) !== -1) ||
                        (c.assignedTo && c.assignedTo.toLowerCase().indexOf(currentCaseSearch) !== -1);

    return matchesFilter && matchesSearch;
  });

  if (countPill) countPill.textContent = filtered.length + ' Cases';

  if (filtered.length === 0) {
    listContainer.innerHTML = '<div style="padding:20px; text-align:center; color:var(--text-muted); font-size:11.5px; font-family:var(--font-mono);">No matching cases found.</div>';
    return;
  }

  listContainer.innerHTML = '';
  filtered.forEach(function(c) {
    var sla = CaseService.calculateSla(c);
    var item = document.createElement('div');
    item.className = 'case-nav-item' + (c.id === activeId ? ' active' : '');
    item.onclick = function() { viewCase(c.id); };

    var sevClass = c.severity === 'CRITICAL' ? 'pill high' : c.severity === 'HIGH' ? 'pill high' : c.severity === 'MEDIUM' ? 'pill medium' : 'pill low';
    var slaPill = sla.isOverdue ? '<span class="pill high">OVERDUE</span>' : (sla.status === 'DUE_SOON' ? '<span class="pill medium">DUE SOON</span>' : '<span class="pill low">' + sla.formattedRemaining + '</span>');

    item.innerHTML = '<div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:4px;">' +
                     '<b style="color:var(--text-primary); font-family:var(--font-mono); font-size:12.5px;">' + c.id + '</b>' +
                     slaPill +
                     '</div>' +
                     '<div style="font-weight:600; color:var(--text-primary); font-size:12px; line-height:1.3; margin-bottom:4px;">' + c.title + '</div>' +
                     '<div style="display:flex; justify-content:space-between; align-items:center; font-size:10.5px; color:var(--text-muted); font-family:var(--font-mono);">' +
                     '<span>' + (c.zoneName || c.zoneId) + '</span>' +
                     '<span class="' + sevClass + '">' + c.status.replace(/_/g, ' ') + '</span>' +
                     '</div>';
    listContainer.appendChild(item);
  });
}

var currentCaseDetailTab = 'overview';

function setCaseDetailTab(tabKey) {
  currentCaseDetailTab = tabKey;
  var btns = document.querySelectorAll('.case-inner-tab-btn');
  btns.forEach(function(b) {
    if (b.getAttribute('data-tab') === tabKey) b.classList.add('active');
    else b.classList.remove('active');
  });

  var panes = document.querySelectorAll('.case-tab-pane');
  panes.forEach(function(p) {
    if (p.getAttribute('data-pane') === tabKey) p.classList.add('active');
    else p.classList.remove('active');
  });
}

function toggleSidebar() {
  var sidebar = document.getElementById('appSidebar');
  if (sidebar) {
    sidebar.classList.toggle('collapsed');
    var isCollapsed = sidebar.classList.contains('collapsed');
    var toggleBtn = document.getElementById('btnToggleSidebar');
    if (toggleBtn) {
      toggleBtn.innerHTML = isCollapsed ? '»' : '«';
      toggleBtn.title = isCollapsed ? 'Expand Sidebar' : 'Collapse Sidebar';
    }
  }
}

function renderActiveCaseWorkspace() {
  var container = document.getElementById('caseDetailContainer');
  if (!container || !window.CaseService) return;

  var c = CaseService.getActiveCase();
  if (!c) {
    container.innerHTML = '<div style="padding:40px; text-align:center; color:var(--text-muted);">No active case selected.</div>';
    return;
  }

  var evidenceList = window.EvidenceService ? EvidenceService.getEvidenceForCase(c.id) : [];
  var validation = CaseService.validateResolution(c.id);

  var statusClass = (c.status === 'CLOSED' || c.status === 'RESOLVED') ? 'pill done' : (c.status === 'ESCALATED' ? 'pill high' : 'pill medium');
  var sevClass = c.severity === 'CRITICAL' || c.severity === 'HIGH' ? 'pill high' : (c.severity === 'MEDIUM' ? 'pill medium' : 'pill low');

  var evidenceHtml = '';
  if (evidenceList.length === 0) {
    evidenceHtml = '<div style="padding:24px; background:var(--bg-secondary); border:1px dashed var(--border-medium); border-radius:8px; font-size:12px; color:var(--text-muted); text-align:center; font-family:var(--font-mono);">' +
                   'No digital photo proof attached yet for Case ' + c.id + '.' +
                   '<div style="margin-top:10px;"><button class="btn btn-sm primary" onclick="openEvidenceUploadModal(\'' + c.id + '\')">+ Upload Photo Proof</button></div>' +
                   '</div>';
  } else {
    evidenceHtml = '<div class="case-evidence-gallery">';
    evidenceList.forEach(function(ev) {
      var thumbSrc = ev.dataUrl || '';
      var imgTag = thumbSrc ? '<img class="case-evidence-thumb-img" src="' + thumbSrc + '" alt="Proof">' : '<div class="case-evidence-thumb-img">📷 ' + ev.fileName + '</div>';
      evidenceHtml += '<div class="case-evidence-thumb-card">' +
                      imgTag +
                      '<div class="case-evidence-thumb-info">' +
                      '<strong>' + ev.fileName + '</strong>' +
                      '<div style="color:var(--text-muted); font-size:10px;">' + ev.fileSizeFormatted + ' · ' + (ev.verificationStatus === 'VERIFIED' ? '<span style="color:var(--color-safe);">VERIFIED ✓</span>' : 'PENDING') + '</div>' +
                      '<div class="evidence-hash-tag" style="margin:4px 0 0; font-size:9.5px;">' + ev.hash + '</div>' +
                      '</div>' +
                      '</div>';
    });
    evidenceHtml += '</div>' +
                    '<div style="margin-top:8px; text-align:right;"><button class="btn btn-sm primary" onclick="openEvidenceUploadModal(\'' + c.id + '\')">+ Upload Additional Evidence</button></div>';
  }

  var actionsHtml = '';
  c.correctiveActions.forEach(function(ca, idx) {
    var caDone = ca.status === 'COMPLETED';
    actionsHtml += '<div style="background:var(--bg-secondary); border:1px solid var(--border-subtle); padding:12px 14px; border-radius:8px; margin-bottom:8px; display:flex; justify-content:space-between; align-items:center; transition: all var(--duration-fast);">' +
                   '<div>' +
                   '<b style="font-size:12px; color:var(--text-primary);">' + (idx + 1) + '. ' + ca.description + '</b>' +
                   '<div style="font-size:11px; color:var(--text-muted); font-family:var(--font-mono); margin-top:3px;">Lead: ' + ca.assignedTo + (ca.completedAt ? ' · <span style="color:var(--color-safe); font-weight:600;">Completed ✓</span>' : ' · In Progress') + '</div>' +
                   '</div>' +
                   (!caDone ? '<button class="btn btn-sm primary" onclick="completeCorrectiveAction(\'' + ca.id + '\')">Mark Completed</button>' : '<span class="pill low">DONE</span>') +
                   '</div>';
  });

  var reInspectHtml = '';
  if (c.reInspection) {
    reInspectHtml = '<div class="reinspect-comparison-box">' +
                    '<div class="reinspect-col before">' +
                    '<strong style="font-size:11px; color:var(--color-critical);">BEFORE REMEDIATION</strong>' +
                    '<div style="font-size:11px; font-family:var(--font-mono); margin-top:6px; line-height:1.6;">CH4: <b>' + c.reInspection.before.ch4 + '</b><br>Air: <b>' + c.reInspection.before.airflow + '</b><br>Risk: <b style="color:var(--color-critical);">' + c.reInspection.before.risk + ' / 100</b></div>' +
                    '</div>' +
                    '<div class="reinspect-col after">' +
                    '<strong style="font-size:11px; color:var(--color-safe);">AFTER (RE-INSPECTION PASSED ✓)</strong>' +
                    '<div style="font-size:11px; font-family:var(--font-mono); margin-top:6px; line-height:1.6;">CH4: <b>' + c.reInspection.after.ch4 + '</b><br>Air: <b>' + c.reInspection.after.airflow + '</b><br>Risk: <b style="color:var(--color-safe);">' + c.reInspection.after.risk + ' / 100</b></div>' +
                    '</div>' +
                    '</div>';
  } else {
    reInspectHtml = '<div style="padding:20px; text-align:center; background:var(--bg-secondary); border-radius:8px; color:var(--text-muted); font-size:11.5px; font-family:var(--font-mono);">' +
                    'Post-repair re-inspection telemetry not yet recorded for this case.' +
                    '<div style="margin-top:10px;"><button class="btn btn-sm warning" onclick="openReInspectionModal(\'' + c.id + '\')">Conduct Re-Inspection</button></div>' +
                    '</div>';
  }

  // Dynamic Case Actions Bar
  var caseToolbarHtml = '<div style="display:flex; gap:8px; flex-wrap:wrap; margin-top:14px; padding-top:14px; border-top:1px solid var(--border-subtle);">';
  if (c.status === 'OPEN') {
    caseToolbarHtml += '<button class="btn primary btn-sm" onclick="promptAssignCase(\'' + c.id + '\')">Assign Officer</button>';
  }
  if (c.status === 'ASSIGNED') {
    caseToolbarHtml += '<button class="btn primary btn-sm" onclick="CaseService.startWork(\'' + c.id + '\'); renderActiveCaseWorkspace(); renderActiveCaseLifecycle(); renderCaseList();">Start Work</button>';
  }
  if (c.status === 'IN_PROGRESS' || c.status === 'ASSIGNED') {
    caseToolbarHtml += '<button class="btn btn-sm" onclick="promptSubmitInspection(\'' + c.id + '\')">+ Record Field Inspection</button>';
  }

  caseToolbarHtml += '<button class="btn btn-sm" onclick="openEvidenceUploadModal(\'' + c.id + '\')">📷 Upload Evidence</button>';
  caseToolbarHtml += '<button class="btn btn-sm" onclick="openCorrectiveActionModal(\'' + c.id + '\')">+ Create Action Plan</button>';

  if (c.status === 'CORRECTIVE_ACTION' || c.status === 'RE_INSPECTION' || c.status === 'IN_PROGRESS') {
    caseToolbarHtml += '<button class="btn btn-sm warning" onclick="openReInspectionModal(\'' + c.id + '\')">Conduct Re-Inspection</button>';
  }

  if (c.status !== 'RESOLVED' && c.status !== 'CLOSED') {
    caseToolbarHtml += '<button class="btn btn-sm primary" onclick="handleResolveCase(\'' + c.id + '\')">✓ Verify &amp; Resolve Case</button>';
  } else if (c.status === 'RESOLVED') {
    caseToolbarHtml += '<button class="btn btn-sm primary" onclick="handleCloseCase(\'' + c.id + '\')">🔒 Permanently Close Case</button>';
  }
  caseToolbarHtml += '<button class="btn btn-sm" style="border-color:#1e3a8a; color:#1e3a8a; background:#eff6ff;" onclick="DGMSPdfExporter.generateCertificate(\'' + c.id + '\')">📄 DGMS Form IV (PDF)</button>';
  caseToolbarHtml += '</div>';

  container.innerHTML = '<div style="display:flex; justify-content:space-between; align-items:flex-start; margin-bottom:12px;">' +
                        '<div>' +
                        '<div style="display:flex; gap:6px; align-items:center; margin-bottom:4px;">' +
                        '<b style="font-size:18px; color:var(--text-primary); font-family:var(--font-heading);">' + c.id + '</b>' +
                        '<span class="' + statusClass + '">' + c.status.replace(/_/g, ' ') + '</span>' +
                        '<span class="' + sevClass + '">' + c.severity + ' SEVERITY</span>' +
                        '</div>' +
                        '<h3 style="margin:2px 0 4px; font-size:16px; font-weight:700;">' + c.title + '</h3>' +
                        '<div style="font-size:11.5px; color:var(--text-muted); font-family:var(--font-mono);">' +
                        c.mine + ' · ' + c.zoneName + ' (Tunnel ' + c.tunnelId + ')' +
                        '</div>' +
                        '</div>' +
                        '<button class="btn btn-sm" onclick="showPage(\'map\'); mdtHighlightEntity(null, \'' + c.zoneId + '\');">⊙ Locate on Map</button>' +
                        '</div>' +

                        '<!-- Minimalist Inner Tabs with Fluid Motion -->' +
                        '<div class="case-inner-tabs">' +
                        '<button class="case-inner-tab-btn ' + (currentCaseDetailTab === 'overview' ? 'active' : '') + '" data-tab="overview" onclick="setCaseDetailTab(\'overview\')">📋 Context &amp; Readiness</button>' +
                        '<button class="case-inner-tab-btn ' + (currentCaseDetailTab === 'evidence' ? 'active' : '') + '" data-tab="evidence" onclick="setCaseDetailTab(\'evidence\')">📷 Evidence (' + evidenceList.length + ')</button>' +
                        '<button class="case-inner-tab-btn ' + (currentCaseDetailTab === 'actions' ? 'active' : '') + '" data-tab="actions" onclick="setCaseDetailTab(\'actions\')">⚡ Actions (' + c.correctiveActions.length + ')</button>' +
                        '<button class="case-inner-tab-btn ' + (currentCaseDetailTab === 'reinspection' ? 'active' : '') + '" data-tab="reinspection" onclick="setCaseDetailTab(\'reinspection\')">🔄 Re-Inspection</button>' +
                        '</div>' +

                        '<!-- Tab Pane 1: Overview -->' +
                        '<div class="case-tab-pane ' + (currentCaseDetailTab === 'overview' ? 'active' : '') + '" data-pane="overview">' +
                        '<div style="background:var(--bg-secondary); border:1px solid var(--border-subtle); padding:14px; border-radius:8px; font-size:12.5px;">' +
                        '<div><strong>Hazard Context:</strong> ' + c.description + '</div>' +
                        '<div style="margin-top:8px; display:flex; gap:20px; font-family:var(--font-mono); font-size:11.5px; color:var(--text-secondary);">' +
                        '<span>Assigned Officer: <strong>' + (c.assignedOfficerName || c.assignedTo || 'Unassigned') + '</strong></span>' +
                        '<span>Risk Score: <strong style="color:var(--color-critical);">' + c.riskScore + ' / 100</strong></span>' +
                        '</div>' +
                        '</div>' +
                        '<div class="resolution-checklist">' +
                        '<div style="font-size:11px; font-weight:700; color:var(--text-muted); text-transform:uppercase; margin-bottom:6px;">Statutory Resolution Checklist:</div>' +
                        '<div class="resolution-check-item ' + (c.assignedTo ? 'done' : 'pending') + '">' + (c.assignedTo ? '✓' : '○') + ' Shift safety officer assigned (' + (c.assignedTo || 'Pending') + ')</div>' +
                        '<div class="resolution-check-item ' + (c.inspection ? 'done' : 'pending') + '">' + (c.inspection ? '✓' : '○') + ' Statutory field inspection recorded</div>' +
                        '<div class="resolution-check-item ' + (evidenceList.length > 0 ? 'done' : 'pending') + '">' + (evidenceList.length > 0 ? '✓' : '○') + ' Verified photo evidence attached (' + evidenceList.length + ' files)</div>' +
                        '<div class="resolution-check-item ' + (c.correctiveActions.some(function(a){return a.status==='COMPLETED';}) ? 'done' : 'pending') + '">' + (c.correctiveActions.some(function(a){return a.status==='COMPLETED';}) ? 'done' : '○') + ' Corrective action completed</div>' +
                        '<div class="resolution-check-item ' + (c.reInspection ? 'done' : 'pending') + '">' + (c.reInspection ? '✓' : '○') + ' Post-repair re-inspection passed</div>' +
                        '</div>' +
                        '</div>' +

                        '<!-- Tab Pane 2: Evidence -->' +
                        '<div class="case-tab-pane ' + (currentCaseDetailTab === 'evidence' ? 'active' : '') + '" data-pane="evidence">' +
                        evidenceHtml +
                        '</div>' +

                        '<!-- Tab Pane 3: Corrective Actions -->' +
                        '<div class="case-tab-pane ' + (currentCaseDetailTab === 'actions' ? 'active' : '') + '" data-pane="actions">' +
                        '<div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">' +
                        '<b style="font-size:12.5px; font-family:var(--font-heading); text-transform:uppercase;">Remediation Action Steps</b>' +
                        '<button class="btn btn-sm" onclick="openCorrectiveActionModal(\'' + c.id + '\')">+ Add Action</button>' +
                        '</div>' +
                        (c.correctiveActions.length === 0 ? '<div style="padding:16px; font-size:12px; color:var(--text-muted); font-family:var(--font-mono); background:var(--bg-secondary); border-radius:8px; text-align:center;">No corrective actions logged yet.</div>' : actionsHtml) +
                        '</div>' +

                        '<!-- Tab Pane 4: Re-Inspection -->' +
                        '<div class="case-tab-pane ' + (currentCaseDetailTab === 'reinspection' ? 'active' : '') + '" data-pane="reinspection">' +
                        reInspectHtml +
                        '</div>' +

                        caseToolbarHtml;
}

function renderActiveCaseLifecycle() {
  var container = document.getElementById('caseLifecycleContainer');
  if (!container || !window.CaseService) return;

  var c = CaseService.getActiveCase();
  if (!c) return;

  var sla = CaseService.calculateSla(c);
  var slaBoxClass = 'sla-countdown-box' + (sla.isOverdue ? ' overdue' : (sla.status === 'DUE_SOON' ? ' due-soon' : ''));

  var stages = [
    { key: 'DETECTED', label: '1. DETECTED (IoT Anomaly)' },
    { key: 'ASSIGNED', label: '2. ASSIGNED (Officer)' },
    { key: 'IN_PROGRESS', label: '3. IN PROGRESS (Field Triage)' },
    { key: 'INSPECTION', label: '4. FIELD INSPECTION' },
    { key: 'CORRECTIVE_ACTION', label: '5. CORRECTIVE ACTION' },
    { key: 'RE_INSPECTION', label: '6. RE-INSPECTION' },
    { key: 'VERIFICATION', label: '7. VERIFICATION' },
    { key: 'RESOLVED', label: '8. RESOLVED' },
    { key: 'CLOSED', label: '9. CLOSED & ARCHIVED' }
  ];

  // Map case status to active stage index
  var activeIdx = 0;
  if (c.status === 'ASSIGNED') activeIdx = 1;
  else if (c.status === 'IN_PROGRESS') activeIdx = 2;
  else if (c.status === 'INSPECTION_REQUIRED') activeIdx = 3;
  else if (c.status === 'CORRECTIVE_ACTION') activeIdx = 4;
  else if (c.status === 'RE_INSPECTION') activeIdx = 5;
  else if (c.status === 'VERIFICATION') activeIdx = 6;
  else if (c.status === 'RESOLVED') activeIdx = 7;
  else if (c.status === 'CLOSED') activeIdx = 8;
  else if (c.status === 'ESCALATED') activeIdx = 2;

  var stepperHtml = '<div class="lifecycle-stepper">';
  stages.forEach(function(st, idx) {
    var isDone = idx < activeIdx || c.status === 'CLOSED';
    var isActive = idx === activeIdx && c.status !== 'CLOSED';
    var stepClass = 'lifecycle-step' + (isDone ? ' completed' : (isActive ? ' active' : ''));
    var circleContent = isDone ? '✓' : (idx + 1);

    stepperHtml += '<div class="' + stepClass + '">' +
                   '<div class="step-indicator-circle">' + circleContent + '</div>' +
                   '<span>' + st.label + '</span>' +
                   '</div>';
  });
  stepperHtml += '</div>';

  var dueTimeStr = new Date(c.dueAt).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true });

  container.innerHTML = '<!-- SLA Monitor -->' +
                        '<div class="' + slaBoxClass + '">' +
                        '<div style="display:flex; justify-content:space-between; align-items:center;">' +
                        '<b style="font-size:11px; font-family:var(--font-mono); text-transform:uppercase; color:var(--text-muted);">Statutory SLA Countdown</b>' +
                        '<span class="pill ' + (sla.isOverdue ? 'high' : sla.status === 'DUE_SOON' ? 'medium' : 'low') + '">' + sla.status + '</span>' +
                        '</div>' +
                        '<div class="sla-timer-digit">' + (sla.isOverdue ? ('Overdue by ' + sla.overdueByFormatted) : (sla.formattedRemaining + ' Remaining')) + '</div>' +
                        '<div style="font-size:11px; font-family:var(--font-mono); color:var(--text-secondary);">' +
                        'Deadline: <strong>' + dueTimeStr + '</strong> (' + c.slaHours + 'h Statutory Limit)' +
                        '</div>' +
                        '<button class="btn btn-sm warning" style="width:100%; margin-top:8px;" onclick="triggerCaseEscalation(\'' + c.id + '\')">🚨 Dispatch Level ' + (c.escalationLevel + 1) + ' SLA Escalation</button>' +
                        '</div>' +

                        '<!-- Lifecycle Stepper -->' +
                        '<div>' +
                        '<h4 style="font-family:var(--font-heading); font-size:13.5px; margin:0 0 8px;">DGMS Statutory Lifecycle</h4>' +
                        stepperHtml +
                        '</div>' +

                        '<!-- Case Audit Mini Timeline -->' +
                        '<div>' +
                        '<h4 style="font-family:var(--font-heading); font-size:13px; margin:0 0 6px;">Case Activity Audit Log</h4>' +
                        '<div class="history-box" id="caseAuditMiniList" style="max-height:180px; overflow-y:auto;">' +
                        renderCaseSpecificAuditLogs(c.id) +
                        '</div>' +
                        '</div>';
}

function renderCaseSpecificAuditLogs(caseId) {
  if (!window.AuditService) return '<div style="color:var(--text-muted); font-size:11px;">No audit events.</div>';
  var logs = AuditService.getLogsForEntity('CASE', caseId);
  if (logs.length === 0) return '<div style="color:var(--text-muted); font-size:11px; padding:6px 0;">No audit events logged for ' + caseId + '.</div>';

  return logs.slice().reverse().map(function(l) {
    var timeStr = l.timestamp.split('T')[1].substring(0, 8);
    return '<div class="history-item">' +
           '<span class="history-time">' + timeStr + '</span>' +
           '<span><b style="color:#ffffff;">' + l.action + '</b>: <span style="color:#cbd5e1;">' + l.details + '</span></span>' +
           '</div>';
  }).join('');
}

/* =====================================================================
   EVIDENCE / PHOTO UPLOAD & PREVIEW (PHASES 4, 5, 6, 7)
   ===================================================================== */

var activeUploadCaseId = null;

function openEvidenceUploadModal(caseId) {
  activeUploadCaseId = caseId || CaseService.getActiveCaseId();
  var modal = document.getElementById('evidenceUploadModal');
  var title = document.getElementById('evidenceModalTitle');
  var error = document.getElementById('evidenceUploadError');

  if (title) title.textContent = 'Upload Evidence for Case #' + activeUploadCaseId;
  if (error) { error.textContent = ''; error.classList.remove('visible'); }
  clearEvidenceFileSelection();

  if (modal) modal.classList.add('open');
}

function closeEvidenceUploadModal() {
  var modal = document.getElementById('evidenceUploadModal');
  if (modal) modal.classList.remove('open');
  clearEvidenceFileSelection();
}

var selectedEvidenceHash = null;

function handleEvidenceFileSelect(input) {
  var error = document.getElementById('evidenceUploadError');
  if (error) { error.textContent = ''; error.classList.remove('visible'); }

  if (!input.files || input.files.length === 0) return;
  var file = input.files[0];

  if (window.EvidenceService) {
    var validation = EvidenceService.validateFile(file);
    if (!validation.valid) {
      if (error) {
        error.textContent = validation.error;
        error.classList.add('visible');
      }
      input.value = '';
      return;
    }
  }

  selectedEvidenceFile = file;

  var reader = new FileReader();
  reader.onload = async function(e) {
    selectedEvidenceDataUrl = e.target.result;
    
    // Compute SHA-256 from actual file bytes
    try {
      if (window.EvidenceService) {
        selectedEvidenceHash = await EvidenceService.computeSHA256(file);
      }
    } catch (err) {
      console.warn('Failed to compute hash for modal upload', err);
    }

    var previewWrapper = document.getElementById('evidencePreviewWrapper');
    var previewImg = document.getElementById('evidencePreviewImg');
    var previewName = document.getElementById('evidencePreviewName');
    var previewSize = document.getElementById('evidencePreviewSize');
    var dropzone = document.getElementById('evidenceDropzone');

    if (previewImg) previewImg.src = selectedEvidenceDataUrl;
    if (previewName) previewName.textContent = file.name;
    if (previewSize) previewSize.textContent = (file.size / (1024 * 1024)).toFixed(2) + ' MB · ' + file.type + (selectedEvidenceHash ? ' · SHA-256: ' + selectedEvidenceHash.substring(0, 12) + '...' : '');

    if (previewWrapper) previewWrapper.style.display = 'flex';
    if (dropzone) dropzone.style.display = 'none';
  };
  reader.readAsDataURL(file);
}

function clearEvidenceFileSelection() {
  selectedEvidenceFile = null;
  selectedEvidenceDataUrl = null;
  selectedEvidenceHash = null;
  var fileInput = document.getElementById('evidenceFileInput');
  var previewWrapper = document.getElementById('evidencePreviewWrapper');
  var dropzone = document.getElementById('evidenceDropzone');

  if (fileInput) fileInput.value = '';
  if (previewWrapper) previewWrapper.style.display = 'none';
  if (dropzone) dropzone.style.display = 'block';
}

function submitEvidenceUpload() {
  var error = document.getElementById('evidenceUploadError');
  var uploaderInput = document.getElementById('evidenceUploaderInput');
  var uploaderName = uploaderInput ? uploaderInput.value : 'Raj Kumar (M-1024)';

  if (!selectedEvidenceFile && !selectedEvidenceDataUrl) {
    if (error) {
      error.textContent = 'Please select an image file to upload.';
      error.classList.add('visible');
    }
    return;
  }

  if (window.EvidenceService) {
    var result = EvidenceService.uploadEvidence({
      caseId: activeUploadCaseId,
      fileName: selectedEvidenceFile ? selectedEvidenceFile.name : 'field_proof.jpg',
      fileType: selectedEvidenceFile ? selectedEvidenceFile.type : 'image/jpeg',
      fileSize: selectedEvidenceFile ? selectedEvidenceFile.size : 2400000,
      dataUrl: selectedEvidenceDataUrl,
      hash: selectedEvidenceHash,
      uploadedBy: uploaderName
    });

    if (result.success) {
      closeEvidenceUploadModal();
      renderActiveCaseWorkspace();
      renderActiveCaseLifecycle();
      renderEvidenceVault();
      renderAuditTrail();
      toast('✓ Evidence ' + result.evidence.id + ' attached to Case #' + activeUploadCaseId + (result.isDuplicate ? ' ⚠ DUPLICATE DETECTED' : ' [SHA-256 Hash Generated]'));
    } else {
      if (error) {
        error.textContent = result.error || 'Upload failed. Please try again.';
        error.classList.add('visible');
      }
    }
  }
}

/* =====================================================================
   CORRECTIVE ACTION & RE-INSPECTION MODALS (PHASES 15, 17)
   ===================================================================== */

var activeCaCaseId = null;

function openCorrectiveActionModal(caseId) {
  activeCaCaseId = caseId || CaseService.getActiveCaseId();
  var modal = document.getElementById('correctiveActionModal');
  if (modal) modal.classList.add('open');
}

function closeCorrectiveActionModal() {
  var modal = document.getElementById('correctiveActionModal');
  if (modal) modal.classList.remove('open');
}

function submitNewCorrectiveAction() {
  var descEl = document.getElementById('caDescriptionInput');
  var leadEl = document.getElementById('caAssignedToInput');
  var desc = descEl ? descEl.value : 'Auxiliary duct fan re-aligned';
  var lead = leadEl ? leadEl.value : 'M-1024';

  if (window.CaseService) {
    CaseService.addCorrectiveAction(activeCaCaseId, { description: desc, assignedTo: lead });
    closeCorrectiveActionModal();
    renderActiveCaseWorkspace();
    renderActiveCaseLifecycle();
    renderCaseList();
    renderAuditTrail();
    toast('✓ Statutory corrective action plan logged and assigned.');
  }
}

function completeCorrectiveAction(actionId) {
  if (window.CaseService) {
    CaseService.completeCorrectiveAction(CaseService.getActiveCaseId(), actionId, 'Physical repair certified complete by Shift Safety Officer');
    renderActiveCaseWorkspace();
    renderActiveCaseLifecycle();
    renderCaseList();
    renderAuditTrail();
    toast('✓ Corrective action marked complete. Re-inspection required.');
  }
}

var activeReCaseId = null;

function openReInspectionModal(caseId) {
  activeReCaseId = caseId || CaseService.getActiveCaseId();
  var modal = document.getElementById('reInspectionModal');
  if (modal) modal.classList.add('open');
}

function closeReInspectionModal() {
  var modal = document.getElementById('reInspectionModal');
  if (modal) modal.classList.remove('open');
}

function submitReInspection() {
  var airInput = document.getElementById('reAirAfterInput');
  var ch4Input = document.getElementById('reCh4AfterInput');
  var notesInput = document.getElementById('reNotesInput');

  var airVal = airInput ? airInput.value : '3.6 m/s';
  var ch4Val = ch4Input ? ch4Input.value : '0.34%';
  var notes = notesInput ? notesInput.value : 'Re-inspection passed';

  if (window.CaseService) {
    CaseService.recordReInspection(activeReCaseId, {
      inspectorId: 'M-1024 (Raj Kumar)',
      after: { ch4: ch4Val, airflow: airVal, risk: 24 },
      notes: notes
    });
    closeReInspectionModal();
    renderActiveCaseWorkspace();
    renderActiveCaseLifecycle();
    renderCaseList();
    renderAuditTrail();
    toast('✓ Re-inspection passed: Normalized airflow ' + airVal + ', Methane ' + ch4Val + ' ✓');
  }
}

/* =====================================================================
   RESOLUTION & CLOSURE HANDLERS (PHASES 18, 19)
   ===================================================================== */

function handleResolveCase(caseId) {
  if (!window.CaseService) return;

  var result = CaseService.resolveCase(caseId);
  if (result.success) {
    renderActiveCaseWorkspace();
    renderActiveCaseLifecycle();
    renderCaseList();
    renderCases();
    renderAuditTrail();
    toast('✓ Case #' + caseId + ' statutory verification passed & marked RESOLVED.');
  } else {
    toast('⚠ Resolution Blocked: ' + result.reason);
  }
}

function handleCloseCase(caseId) {
  if (!window.CaseService) return;

  var result = CaseService.closeCase(caseId);
  if (result.success) {
    renderActiveCaseWorkspace();
    renderActiveCaseLifecycle();
    renderCaseList();
    renderCases();
    renderAuditTrail();
    toast('✓ Case #' + caseId + ' permanently closed and permanently archived.');
  } else {
    toast('⚠ Closure Failed: ' + result.reason);
  }
}

function triggerCaseEscalation(caseId) {
  if (window.CaseService) {
    CaseService.escalateCase(caseId, 3, 'Manual Level 3 Escalation dispatched to Colliery GM & DGMS Auditor');
    renderActiveCaseWorkspace();
    renderActiveCaseLifecycle();
    renderCaseList();
    renderCases();
    renderAuditTrail();
    toast('🚨 Case #' + caseId + ' escalated to Level 3 (DGMS Notice Dispatched)');
  }
}

function promptAssignCase(caseId) {
  if (window.CaseService) {
    CaseService.assignCase(caseId, 'M-1024', 'Raj Kumar (Safety Officer)');
    renderActiveCaseWorkspace();
    renderActiveCaseLifecycle();
    renderCaseList();
    renderCases();
    renderAuditTrail();
    toast('✓ Case #' + caseId + ' assigned to Safety Officer Raj Kumar (M-1024)');
  }
}

function promptSubmitInspection(caseId) {
  if (window.CaseService) {
    CaseService.submitInspection(caseId, {
      inspectorId: 'M-1024',
      findings: 'Physical inspection verified fan belt slack and airflow drop to 2.8 m/s.'
    });
    renderActiveCaseWorkspace();
    renderActiveCaseLifecycle();
    renderCaseList();
    renderCases();
    renderAuditTrail();
    toast('✓ Mandatory field inspection logged for Case #' + caseId);
  }
}

function promptCreateNewCase() {
  if (window.CaseService) {
    var newCase = CaseService.openCase({
      title: 'Water Sump High Level Alarm in Panel C',
      description: 'Underground drainage sump water level sensor reached 85% capacity.',
      category: 'WATER_DRAINAGE',
      severity: 'MEDIUM',
      riskScore: 52,
      zoneId: 'zone-panel-c',
      zoneName: 'Panel C Haulage Roadway',
      tunnelId: 'T-04'
    });
    viewCase(newCase.id);
    toast('✓ New Case #' + newCase.id + ' created in registry.');
  }
}

/* =====================================================================
   DANGER MODE SIMULATION & SENSOR DRIFT
   ===================================================================== */
var isDangerMode = false;

function setDangerMode(isDanger) {
  isDangerMode = isDanger;

  var ch4Card = document.getElementById('card-ch4');
  var airCard = document.getElementById('card-airflow');
  var roofCard = document.getElementById('card-roof');

  var ch4Val = document.getElementById('val-ch4');
  var airVal = document.getElementById('val-airflow');
  var roofVal = document.getElementById('val-roof');

  var ch4Pill = document.getElementById('pill-ch4');
  var airPill = document.getElementById('pill-airflow');
  var roofPill = document.getElementById('pill-roof');

  var riskScore = document.getElementById('riskScore');
  var dashRiskScore = document.getElementById('dashRiskScore');

  if (isDanger) {
    if (ch4Card) ch4Card.className = 'sensor-card danger';
    if (airCard) airCard.className = 'sensor-card danger';
    if (roofCard) roofCard.className = 'sensor-card danger';

    if (ch4Val) ch4Val.textContent = '1.15';
    if (airVal) airVal.textContent = '2.7';
    if (roofVal) roofVal.textContent = '16';

    if (ch4Pill) { ch4Pill.className = 'pill high'; ch4Pill.textContent = 'DANGER · HIGH'; }
    if (airPill) { airPill.className = 'pill high'; airPill.textContent = 'DANGER · LOW'; }
    if (roofPill) { roofPill.className = 'pill high'; roofPill.textContent = 'DANGER'; }

    if (riskScore) riskScore.innerHTML = '94 <span style="font-size: 20px; color: var(--text-muted); font-weight:500;">/ 100</span>';
    if (dashRiskScore) dashRiskScore.innerHTML = '94 <span style="font-size: 16px; color: var(--text-muted); font-weight:500;">/ 100</span>';

    toast('🚨 DANGER SURGE SIMULATED: Low air speed (2.7 m/s) and critical methane (1.15%) in Sector 4!');
  } else {
    if (ch4Card) ch4Card.className = 'sensor-card';
    if (airCard) airCard.className = 'sensor-card danger';
    if (roofCard) roofCard.className = 'sensor-card';

    if (ch4Val) ch4Val.textContent = '0.38';
    if (airVal) airVal.textContent = '2.8';
    if (roofVal) roofVal.textContent = '12';

    if (ch4Pill) { ch4Pill.className = 'pill low'; ch4Pill.textContent = 'NORMAL'; }
    if (airPill) { airPill.className = 'pill high'; airPill.textContent = 'DANGER · LOW'; }
    if (roofPill) { roofPill.className = 'pill medium'; roofPill.textContent = 'WARNING'; }

    if (riskScore) riskScore.innerHTML = '42 <span style="font-size: 20px; color: var(--text-muted); font-weight:500;">/ 100</span>';
    if (dashRiskScore) dashRiskScore.innerHTML = '42 <span style="font-size: 16px; color: var(--text-muted); font-weight:500;">/ 100</span>';

    toast('✓ Telemetry normalized: All sensors restored to safe statutory limits.');
  }
}

setInterval(function() {
  if (!isDangerMode) {
    var ch4El = document.getElementById('val-ch4');
    var coEl = document.getElementById('val-co');
    var o2El = document.getElementById('val-o2');
    var airEl = document.getElementById('val-airflow');
    var tempEl = document.getElementById('val-temp');

    if (ch4El) ch4El.textContent = (0.41 + (Math.random() - 0.5) * 0.04).toFixed(2);
    if (coEl) coEl.textContent = Math.round(17 + Math.random() * 2);
    if (o2El) o2El.textContent = (20.3 + (Math.random() - 0.5) * 0.2).toFixed(1);
    if (airEl) airEl.textContent = (2.8 + (Math.random() - 0.5) * 0.1).toFixed(1);
    if (tempEl) tempEl.textContent = Math.round(33 + Math.random() * 2);
  }
}, 2500);

/* =====================================================================
/* =====================================================================
   FIELD INSPECTION WIZARD (6 STEPS) & MULTI-PHOTO EVIDENCE UPLOAD
   ===================================================================== */
var currentWizardStep = 1;
var inspectionPhotos = [];
var replacingPhotoIndex = -1;

function setWizardStep(stepNum) {
  currentWizardStep = stepNum;
  for (var i = 1; i <= 6; i++) {
    var tab = document.getElementById('wizTab' + i);
    var content = document.getElementById('wizStep' + i);
    if (tab) {
      tab.classList.remove('active');
      if (i < stepNum) tab.classList.add('completed');
      else tab.classList.remove('completed');
    }
    if (content) {
      content.classList.remove('active');
    }
  }

  var activeTab = document.getElementById('wizTab' + stepNum);
  var activeContent = document.getElementById('wizStep' + stepNum);
  if (activeTab) activeTab.classList.add('active');
  if (activeContent) activeContent.classList.add('active');

  var prevBtn = document.getElementById('btnWizPrev');
  var nextBtn = document.getElementById('btnWizNext');
  if (prevBtn) prevBtn.style.visibility = (stepNum === 1) ? 'hidden' : 'visible';
  if (nextBtn) {
    if (stepNum === 6) {
      nextBtn.style.display = 'none';
    } else {
      nextBtn.style.display = 'inline-flex';
      var nextLabel = (window.I18n ? I18n.t('common.next_step') : 'Next Step') + ' (' + (stepNum + 1) + '/6) →';
      nextBtn.textContent = nextLabel;
    }
  }

  // If entering review step, update dynamic dossier review
  if (stepNum === 5) {
    updateInspectionReviewStep();
  }
}

function nextWizardStep() {
  if (currentWizardStep < 6) setWizardStep(currentWizardStep + 1);
}

function prevWizardStep() {
  if (currentWizardStep > 1) setWizardStep(currentWizardStep - 1);
}

function showInspectionPhotoError(msg) {
  var errBanner = document.getElementById('inspectPhotoError');
  var errText = document.getElementById('inspectPhotoErrorText');
  if (errBanner && errText) {
    errText.textContent = msg;
    errBanner.classList.add('visible');
  }
}

function clearInspectionPhotoError() {
  var errBanner = document.getElementById('inspectPhotoError');
  if (errBanner) errBanner.classList.remove('visible');
}

/**
 * Handle selection of one or multiple photos in Field Inspection Wizard
 */
async function handleInspectionPhotoSelect(input) {
  clearInspectionPhotoError();

  if (!input.files || input.files.length === 0) return;

  var files = Array.from(input.files);
  
  for (var i = 0; i < files.length; i++) {
    var file = files[i];

    // Validate file
    if (window.EvidenceService) {
      var validation = EvidenceService.validateFile(file);
      if (!validation.valid) {
        showInspectionPhotoError(validation.error);
        input.value = '';
        return;
      }
    }

    try {
      // Compute deterministic SHA-256 hash directly from file bytes
      var hash = '';
      if (window.EvidenceService) {
        hash = await EvidenceService.computeSHA256(file);
      }

      // Read as DataURL for client preview and local offline vault
      var dataUrl = await new Promise(function(resolve, reject) {
        var reader = new FileReader();
        reader.onload = function(e) { resolve(e.target.result); };
        reader.onerror = function() { reject(new Error('Failed to read image file.')); };
        reader.readAsDataURL(file);
      });

      // Check for duplicates across current queue and evidence store
      var isDuplicate = inspectionPhotos.some(function(p) { return p.hash === hash; });
      if (!isDuplicate && window.EvidenceService) {
        var existing = EvidenceService.getAllEvidence().filter(function(e) { return e.hash === hash; });
        if (existing.length > 0) isDuplicate = true;
      }

      var photoItem = {
        id: 'EV-' + Math.floor(1000 + Math.random() * 9000),
        file: file,
        fileName: file.name,
        fileType: file.type || 'image/jpeg',
        fileSize: file.size,
        dataUrl: dataUrl,
        hash: hash,
        isDuplicate: isDuplicate,
        timestamp: new Date().toISOString()
      };

      if (replacingPhotoIndex >= 0 && replacingPhotoIndex < inspectionPhotos.length) {
        // Replace existing photo
        inspectionPhotos[replacingPhotoIndex] = photoItem;
        replacingPhotoIndex = -1;
        toast('✓ Photo replaced successfully.');
      } else {
        // Add new photo
        inspectionPhotos.push(photoItem);
        if (isDuplicate) {
          showInspectionPhotoError('Duplicate evidence detected for file: ' + file.name);
        }
      }

    } catch (err) {
      console.error('Error processing photo:', err);
      showInspectionPhotoError('Failed to process image: ' + (err.message || 'Unknown error'));
    }
  }

  input.value = '';
  renderInspectionPhotoGrid();
}

/**
 * Render the multi-photo thumbnail grid in Step 4
 */
function renderInspectionPhotoGrid() {
  var grid = document.getElementById('inspectPhotoGrid');
  var dropzone = document.getElementById('inspectPhotoDropzone');
  var badge = document.getElementById('inspectPhotoCountBadge');

  if (badge) {
    badge.textContent = inspectionPhotos.length + ' ' + (window.I18n ? I18n.t('evidence.photos_attached').toUpperCase() : 'PHOTOS ATTACHED');
    badge.className = inspectionPhotos.length > 0 ? 'pill low' : 'pill';
  }

  if (!grid) return;

  if (inspectionPhotos.length === 0) {
    grid.style.display = 'none';
    if (dropzone) dropzone.style.display = 'block';
    return;
  }

  grid.style.display = 'grid';
  if (dropzone) dropzone.style.display = 'none';
  grid.innerHTML = '';

  inspectionPhotos.forEach(function(photo, idx) {
    var card = document.createElement('div');
    card.className = 'inspection-photo-card';

    var sizeFormatted = (window.EvidenceService && EvidenceService.formatBytes(photo.fileSize)) || ((photo.fileSize / (1024 * 1024)).toFixed(2) + ' MB');
    var hashShort = photo.hash ? photo.hash.substring(0, 16) + '...' + photo.hash.substring(photo.hash.length - 8) : 'SHA-256 pending';
    var duplicateTag = photo.isDuplicate ? '<div style="color:#ef4444; font-size:10px; font-weight:700; margin-top:2px;">⚠ DUPLICATE HASH</div>' : '';

    card.innerHTML = 
      '<div class="inspection-photo-thumb-wrap">' +
        '<img src="' + photo.dataUrl + '" alt="' + photo.fileName + '">' +
      '</div>' +
      '<div class="inspection-photo-meta">' +
        '<div class="inspection-photo-name" title="' + photo.fileName + '">' + photo.fileName + '</div>' +
        '<div class="inspection-photo-size">' + sizeFormatted + ' · ' + photo.fileType + '</div>' +
        '<div class="inspection-photo-hash" title="Full SHA-256: ' + photo.hash + '">SHA-256: ' + hashShort + '</div>' +
        duplicateTag +
        '<div class="inspection-photo-actions">' +
          '<button class="btn btn-sm" type="button" onclick="replaceInspectionPhoto(' + idx + ')">' + (window.I18n ? I18n.t('common.replace') : 'Replace') + '</button>' +
          '<button class="btn btn-sm danger" type="button" onclick="removeInspectionPhoto(' + idx + ')">' + (window.I18n ? I18n.t('common.remove') : 'Remove') + '</button>' +
        '</div>' +
      '</div>';

    grid.appendChild(card);
  });

  // Add "+" Card at the end of thumbnail grid
  var addCard = document.createElement('div');
  addCard.className = 'inspection-photo-add-card';
  addCard.onclick = function() {
    replacingPhotoIndex = -1;
    document.getElementById('inspectFileInput').click();
  };
  addCard.innerHTML = 
    '<div style="font-size:24px;">➕</div>' +
    '<span>' + (window.I18n ? I18n.t('common.add_photo') : 'Add Photo') + '</span>';
  grid.appendChild(addCard);
}

function removeInspectionPhoto(index) {
  if (index >= 0 && index < inspectionPhotos.length) {
    inspectionPhotos.splice(index, 1);
    clearInspectionPhotoError();
    renderInspectionPhotoGrid();
    toast('Photo removed from inspection evidence.');
  }
}

function replaceInspectionPhoto(index) {
  replacingPhotoIndex = index;
  var input = document.getElementById('inspectFileInput');
  if (input) input.click();
}

/**
 * Dynamically update the review step (Step 5) with entered form data and photo hashes
 */
function updateInspectionReviewStep() {
  var loc = document.getElementById('inspectLocation');
  var sev = document.getElementById('inspectSeverity');
  var notes = document.getElementById('inspectNotes');
  
  var rLoc = document.getElementById('reviewLocation');
  var rSev = document.getElementById('reviewSeverity');
  var rTime = document.getElementById('reviewTimestamp');
  var rPhotos = document.getElementById('reviewPhotosList');

  if (rLoc && loc) rLoc.textContent = loc.value;
  if (rSev && sev) rSev.textContent = sev.value + ' RISK';
  if (rTime) rTime.textContent = new Date().toLocaleString() + ' IST';

  if (rPhotos) {
    if (inspectionPhotos.length === 0) {
      rPhotos.innerHTML = '<span style="color:var(--text-muted);">' + (window.I18n ? I18n.t('evidence.no_photos') : 'No photos attached.') + '</span>';
    } else {
      rPhotos.innerHTML = '';
      inspectionPhotos.forEach(function(photo, i) {
        var div = document.createElement('div');
        div.style.padding = '6px 0';
        div.style.borderBottom = '1px dashed var(--border-subtle)';
        div.style.display = 'flex';
        div.style.alignItems = 'center';
        div.style.gap = '10px';
        div.innerHTML = 
          '<img src="' + photo.dataUrl + '" style="width:36px; height:36px; object-fit:cover; border-radius:4px;">' +
          '<div style="flex:1;">' +
            '<div><strong>Photo ' + (i + 1) + ':</strong> ' + photo.fileName + ' (' + (EvidenceService ? EvidenceService.formatBytes(photo.fileSize) : '') + ')</div>' +
            '<div style="font-size:10.5px; color:#38bdf8; word-break:break-all;">SHA-256: ' + photo.hash + '</div>' +
          '</div>';
        rPhotos.appendChild(div);
      });
    }
  }
}

/**
 * Submit Field Inspection, commit photos to offline vault, and attach to case
 */
function submitInspection() {
  var loc = document.getElementById('inspectLocation');
  var notes = document.getElementById('inspectNotes');
  var sev = document.getElementById('inspectSeverity');
  
  var locVal = loc ? loc.value : 'Ventilation Duct 4';
  var notesVal = notes ? notes.value : 'Physical check conducted';
  var sevVal = sev ? sev.value : 'MEDIUM';

  var activeCaseId = (window.CaseService && CaseService.getActiveCaseId()) || 'C-2048';

  if (window.InspectionService) {
    var insId = InspectionService.saveOffline({
      caseId: activeCaseId,
      inspectorId: 'M-1024',
      inspectorName: 'Raj Kumar (Safety Officer)',
      severity: sevVal,
      findings: { location: locVal, notes: notesVal },
      photos: inspectionPhotos.slice()
    });

    // Also register uploaded photos in EvidenceService
    if (window.EvidenceService && inspectionPhotos.length > 0) {
      inspectionPhotos.forEach(function(photo) {
        EvidenceService.uploadEvidence({
          id: photo.id,
          caseId: activeCaseId,
          inspectionId: insId,
          fileName: photo.fileName,
          fileType: photo.fileType,
          fileSize: photo.fileSize,
          dataUrl: photo.dataUrl,
          hash: photo.hash,
          uploadedBy: 'Raj Kumar (M-1024)',
          uploadStatus: 'LOCAL'
        });
      });
    }

    toast('✓ Field Inspection ' + insId + ' logged with ' + inspectionPhotos.length + ' photo(s) in local offline vault.');
  } else {
    toast('Inspection submitted successfully.');
  }

  // Clear wizard photo state and reset wizard
  inspectionPhotos = [];
  renderInspectionPhotoGrid();
  setWizardStep(1);
  if (notes) notes.value = '';

  setTimeout(function() {
    showPage('cases');
    viewCase(activeCaseId);
  }, 800);
}

/* =====================================================================
   DYNAMIC RENDERING: ALERTS, EVIDENCE VAULT & AUDIT TRAIL
   ===================================================================== */

var currentAlertTab = 'NEW';

function renderAlertCenter(tabName) {
  if (tabName) currentAlertTab = tabName;
  
  var tabs = document.querySelectorAll('.alerts-tabs button');
  tabs.forEach(function(t) { t.className = 'btn btn-sm'; });
  var activeTab = document.getElementById('tab-alerts-' + currentAlertTab);
  if (activeTab) activeTab.className = 'btn btn-sm primary';

  var tbody = document.getElementById('alertsTableBody');
  if (!tbody) return;

  var alerts = (window.AlertSystem && AlertSystem.getAlerts()) || [];
  var filtered = alerts;
  if (currentAlertTab !== 'ALL') {
    filtered = alerts.filter(function(a) { return a.status === currentAlertTab; });
  }

  if (filtered.length === 0) {
    tbody.innerHTML = '<tr><td colspan="7" style="text-align: center; color: var(--text-muted); padding: 24px; font-family: var(--font-mono);">' + (window.I18n ? I18n.t('alerts.no_alerts') : 'No alerts found') + ': ' + currentAlertTab + '</td></tr>';
    return;
  }

  tbody.innerHTML = '';
  filtered.forEach(function(a) {
    var tr = document.createElement('tr');
    var sevClass = a.severity === 'CRITICAL' || a.severity === 'HIGH' ? 'pill high' : (a.severity === 'MEDIUM' ? 'pill medium' : 'pill low');
    var timeStr = a.createdAt.split('T')[1].substring(0, 8);

    var actionHtml = '';
    if (a.status === 'NEW') {
      actionHtml += '<button class="btn btn-sm" onclick="AlertSystem.acknowledgeAlert(\'' + a.alertId + '\'); renderAlertCenter();">' + (window.I18n ? I18n.t('alerts.acknowledge') : 'Acknowledge') + '</button> ';
    }
    if (a.status === 'ACKNOWLEDGED') {
      actionHtml += '<button class="btn btn-sm primary" onclick="AlertSystem.resolveAlert(\'' + a.alertId + '\'); renderAlertCenter();">' + (window.I18n ? I18n.t('alerts.resolve_btn') : 'Resolve') + '</button> ';
    }
    
    actionHtml += '<button class="btn btn-sm" onclick="AlertSystem.viewOnMap(\'' + a.entityId + '\', \'' + a.zoneId + '\')">⊙ Map</button> ';

    if ((a.severity === 'HIGH' || a.severity === 'CRITICAL') && a.status !== 'RESOLVED' && !a.linkedCaseId) {
       actionHtml += '<button class="btn btn-sm primary" style="margin-top: 4px;" onclick="AlertSystem.openCaseForAlert(\'' + a.alertId + '\')">◫ ' + (window.I18n ? I18n.t('common.open_case') : 'Open Case') + '</button>';
    } else if (a.linkedCaseId) {
       actionHtml += '<button class="btn btn-sm" style="margin-top:4px;" onclick="viewCase(\'' + a.linkedCaseId + '\')">◫ ' + (window.I18n ? I18n.t('common.view_case') : 'View Case') + '</button>';
    }

    tr.innerHTML = '<td><span class="' + sevClass + '">' + a.severity + '</span></td>' +
                   '<td><strong style="color:var(--text-primary);">' + a.title + '</strong><br><span style="font-size:11.5px; color:var(--text-secondary);">' + a.message + '</span></td>' +
                   '<td style="font-family:var(--font-mono);">' + (a.entityId || 'SYS-TELEMETRY') + '</td>' +
                   '<td style="font-family:var(--font-mono);">' + (a.zoneId || 'General') + '</td>' +
                   '<td style="font-family:var(--font-mono); font-size:11.5px;">' + timeStr + '</td>' +
                   '<td><span class="pill ' + (a.status==='NEW'?'high':a.status==='ACKNOWLEDGED'?'medium':'done') + '">' + a.status + '</span></td>' +
                   '<td>' + actionHtml + '</td>';
    tbody.appendChild(tr);
  });
}

function renderCases() {
  var tbody = document.getElementById('casesTableBody');
  if (!tbody || !window.CaseService) return;

  var cases = CaseService.getCases();
  tbody.innerHTML = '';

  if (cases.length === 0) {
    tbody.innerHTML = '<tr><td colspan="7" style="text-align: center; color: var(--text-muted); padding: 20px; font-family: var(--font-mono);">No active cases in registry.</td></tr>';
    return;
  }

  cases.forEach(function(c) {
    var tr = document.createElement('tr');
    var sla = CaseService.calculateSla(c);

    var statusPill = (c.status === 'CLOSED' || c.status === 'RESOLVED') ? 'pill done' : (c.status === 'OPEN' || c.status === 'ESCALATED' ? 'pill high' : 'pill medium');
    var actionHtml = '<button class="btn btn-sm primary" onclick="viewCase(\'' + c.id + '\')">' + (window.I18n ? I18n.t('common.view_case') : 'View Case') + '</button>';

    tr.innerHTML = '<td><b style="color:var(--text-primary); font-family:var(--font-mono);">' + c.id + '</b></td>' +
                   '<td><span style="color:var(--text-primary); font-weight:600;">' + c.title + '</span><br><span style="font-size:11px; color:var(--text-muted);">' + (c.description || '') + '</span></td>' +
                   '<td style="font-family:var(--font-mono);">' + (c.zoneName || c.zoneId) + '</td>' +
                   '<td style="font-family:var(--font-mono);">' + (c.assignedOfficerName || c.assignedTo || 'Unassigned') + '</td>' +
                   '<td style="font-family:var(--font-mono);">' + (sla.isOverdue ? '<span class="pill high">' + (window.I18n ? I18n.t('status.overdue') : 'OVERDUE') + '</span>' : sla.formattedRemaining) + '</td>' +
                   '<td><span class="' + statusPill + '">' + c.status.replace(/_/g, ' ') + '</span></td>' +
                   '<td>' + actionHtml + '</td>';
    tbody.appendChild(tr);
  });
}

/**
 * Render the enhanced Evidence Verification Vault
 */
function renderEvidenceVault() {
  var vaultGrid = document.getElementById('evidenceVaultGrid');
  if (!vaultGrid || !window.EvidenceService) return;

  var allEvidence = EvidenceService.getAllEvidence();
  vaultGrid.innerHTML = '';

  if (allEvidence.length === 0) {
    vaultGrid.innerHTML = '<div style="grid-column: span 3; padding: 40px; text-align: center; color: var(--text-muted);">' + (window.I18n ? I18n.t('evidence.no_evidence') : 'No evidence files uploaded yet.') + '</div>';
    return;
  }

  allEvidence.forEach(function(ev) {
    var card = document.createElement('div');
    card.className = 'evidence-card-enhanced';

    var imgContent = ev.dataUrl 
      ? '<img src="' + ev.dataUrl + '" alt="Evidence">' 
      : '<div class="evidence-preview-box" style="height:160px;"><div style="font-size:32px;">📷</div><span style="font-size:12px; font-weight:600;">' + ev.fileName + '</span><span style="font-size:10px; color:#94a3b8;">Original file not loaded in memory</span></div>';

    var badgeClass = ev.verificationStatus === 'VERIFIED' ? 'verified' : (ev.verificationStatus === 'FLAGGED' ? 'flagged' : (ev.verificationStatus === 'REJECTED' ? 'rejected' : 'pending'));
    var badgeIcon = ev.verificationStatus === 'VERIFIED' ? '✓' : (ev.verificationStatus === 'FLAGGED' ? '⚠' : (ev.verificationStatus === 'REJECTED' ? '✕' : '○'));

    var timeFormatted = ev.timestamp ? ev.timestamp.replace('T', ' ').substring(0, 19) + ' IST' : 'N/A';
    var locFormatted = ev.location ? (ev.location.zoneName || ev.location.zoneId || 'Sector 4') : 'General';
    var hashShort = ev.hash ? ev.hash.substring(0, 20) + '...' + ev.hash.substring(ev.hash.length - 8) : 'NO_HASH';

    var duplicateBadge = ev.isDuplicate ? '<div style="color:#ef4444; font-size:10px; font-weight:700; font-family:var(--font-mono);">⚠ DUPLICATE EVIDENCE DETECTED</div>' : '';

    card.innerHTML = 
      '<div class="evidence-card-img-container" onclick="openEvidenceDetail(\'' + ev.id + '\')">' +
        imgContent +
      '</div>' +
      '<div class="evidence-card-body">' +
        '<div style="display:flex; justify-content:space-between; align-items:center;">' +
          '<b style="color:var(--text-primary); font-family:var(--font-mono); font-size:13px;">' + ev.id + '</b>' +
          '<span class="verification-badge ' + badgeClass + '">' + badgeIcon + ' ' + ev.verificationStatus + '</span>' +
        '</div>' +
        
        '<div class="evidence-meta-grid">' +
          '<div class="evidence-meta-item">' +
            '<span class="evidence-meta-label">' + (window.I18n ? I18n.t('evidence.case_label') : 'Case') + '</span>' +
            '<span class="evidence-meta-value">' + ev.caseId + '</span>' +
          '</div>' +
          '<div class="evidence-meta-item">' +
            '<span class="evidence-meta-label">' + (window.I18n ? I18n.t('evidence.inspection_label') : 'Inspection') + '</span>' +
            '<span class="evidence-meta-value">' + (ev.inspectionId || 'Direct Upload') + '</span>' +
          '</div>' +
          '<div class="evidence-meta-item">' +
            '<span class="evidence-meta-label">' + (window.I18n ? I18n.t('evidence.uploader_label') : 'Uploaded By') + '</span>' +
            '<span class="evidence-meta-value">' + ev.uploadedBy + '</span>' +
          '</div>' +
          '<div class="evidence-meta-item">' +
            '<span class="evidence-meta-label">' + (window.I18n ? I18n.t('evidence.location_label') : 'Location') + '</span>' +
            '<span class="evidence-meta-value">' + locFormatted + '</span>' +
          '</div>' +
        '</div>' +

        '<div>' +
          '<div style="font-size:9.5px; font-weight:700; color:var(--text-muted); text-transform:uppercase; margin-bottom:2px;">' + (window.I18n ? I18n.t('evidence.hash_label') : 'SHA-256 Hash') + '</div>' +
          '<div class="evidence-hash-box" title="' + (ev.hash || '') + '">' + hashShort + '</div>' +
        '</div>' +

        duplicateBadge +

        '<div style="margin-top:auto; padding-top:10px; display:flex; gap:6px;">' +
          '<button class="btn btn-sm primary" style="flex:1;" onclick="openEvidenceDetail(\'' + ev.id + '\')">' + (window.I18n ? I18n.t('evidence.verify_hash') : 'Verify Hash') + ' →</button>' +
          '<button class="btn btn-sm" onclick="viewCase(\'' + ev.caseId + '\')">' + (window.I18n ? I18n.t('evidence.open_linked_case') : 'Case') + '</button>' +
        '</div>' +
      '</div>';

    vaultGrid.appendChild(card);
  });
}

var activeEvidenceDetailId = null;

/**
 * Open Evidence Verification Detail Modal with complete metadata and recalculation
 */
function openEvidenceDetail(evidenceId) {
  activeEvidenceDetailId = evidenceId;
  var ev = window.EvidenceService ? EvidenceService.getEvidenceById(evidenceId) : null;
  if (!ev) return;

  var modal = document.getElementById('evidenceDetailModal');
  var title = document.getElementById('evDetailTitle');
  var badge = document.getElementById('evDetailBadge');
  var img = document.getElementById('evDetailImg');
  var imgWrap = document.getElementById('evDetailImgWrap');
  var caseEl = document.getElementById('evDetailCase');
  var inspEl = document.getElementById('evDetailInspection');
  var uploaderEl = document.getElementById('evDetailUploader');
  var timeEl = document.getElementById('evDetailTimestamp');
  var locEl = document.getElementById('evDetailLocation');
  var sizeEl = document.getElementById('evDetailSize');
  var hashEl = document.getElementById('evDetailHash');
  var checksList = document.getElementById('evDetailChecksList');

  if (title) title.textContent = (window.I18n ? I18n.t('evidence.detail_title') : 'Evidence Detail') + ' · ' + ev.id;
  
  if (badge) {
    var badgeClass = ev.verificationStatus === 'VERIFIED' ? 'verified' : (ev.verificationStatus === 'FLAGGED' ? 'flagged' : (ev.verificationStatus === 'REJECTED' ? 'rejected' : 'pending'));
    badge.className = 'verification-badge ' + badgeClass;
    badge.textContent = ev.verificationStatus;
  }

  if (img && imgWrap) {
    if (ev.dataUrl) {
      img.src = ev.dataUrl;
      img.style.display = 'block';
    } else {
      img.style.display = 'none';
      imgWrap.innerHTML = '<div style="color:#94a3b8; text-align:center; font-family:var(--font-mono); font-size:12px;"><div style="font-size:36px; margin-bottom:6px;">📷</div><div>' + ev.fileName + '</div><div style="font-size:10px; margin-top:4px; color:#64748b;">(Original image bytes not resident in browser memory)</div></div>';
    }
  }

  if (caseEl) caseEl.textContent = ev.caseId;
  if (inspEl) inspEl.textContent = ev.inspectionId || 'Direct Field Upload';
  if (uploaderEl) uploaderEl.textContent = ev.uploadedBy;
  if (timeEl) timeEl.textContent = ev.timestamp ? ev.timestamp.replace('T', ' ').substring(0, 19) + ' IST' : 'N/A';
  if (locEl) locEl.textContent = ev.location ? (ev.location.zoneName || ev.location.zoneId || 'Sector 4') : 'General';
  if (sizeEl) sizeEl.textContent = ev.fileSizeFormatted + ' · ' + ev.fileType;
  if (hashEl) hashEl.textContent = ev.hash || 'NO HASH GENERATED';

  // Render integrity checks
  renderDetailVerificationChecks(ev);

  if (modal) modal.classList.add('open');
}

function renderDetailVerificationChecks(ev) {
  var checksList = document.getElementById('evDetailChecksList');
  if (!checksList) return;

  checksList.innerHTML = '';
  
  var checks = ev.verificationChecks && ev.verificationChecks.length > 0 
    ? ev.verificationChecks 
    : [
        { check: 'SHA-256 Hash', status: ev.dataUrl ? 'PASS' : 'WARN', detail: ev.dataUrl ? (window.I18n ? I18n.t('evidence.hash_match') : 'Hash match confirmed') : (window.I18n ? I18n.t('evidence.hash_unavailable') : 'Hash could not be revalidated because original file is unavailable.') },
        { check: 'Case Match', status: 'PASS', detail: (window.I18n ? I18n.t('evidence.case_match') : 'Case match') + ' (' + ev.caseId + ')' },
        { check: 'Timestamp', status: 'PASS', detail: (window.I18n ? I18n.t('evidence.timestamp_available') : 'Timestamp available') },
        { check: 'Location', status: 'PASS', detail: (window.I18n ? I18n.t('evidence.location_available') : 'Location available') + ' (' + (ev.location ? ev.location.zoneName : 'Sector 4') + ')' },
        { check: 'Duplicate Status', status: ev.isDuplicate ? 'WARN' : 'PASS', detail: ev.isDuplicate ? (window.I18n ? I18n.t('evidence.duplicate_detected') : 'Duplicate evidence detected.') : (window.I18n ? I18n.t('status.unique') : 'Unique evidence (0 duplicates)') }
      ];

  checks.forEach(function(c) {
    var row = document.createElement('div');
    row.className = 'evidence-check-row ' + (c.status === 'PASS' ? 'pass' : (c.status === 'WARN' ? 'warn' : 'fail'));
    var icon = c.status === 'PASS' ? '✓' : (c.status === 'WARN' ? '⚠' : '✕');
    row.innerHTML = '<span>' + icon + '</span> <span>' + c.check + ': <strong>' + c.detail + '</strong></span>';
    checksList.appendChild(row);
  });
}

function closeEvidenceDetailModal() {
  var modal = document.getElementById('evidenceDetailModal');
  if (modal) modal.classList.remove('open');
  activeEvidenceDetailId = null;
}

/**
 * Trigger real SHA-256 hash recalculation from file bytes
 */
async function triggerEvidenceRecalculation() {
  if (!activeEvidenceDetailId || !window.EvidenceService) return;

  var ev = EvidenceService.getEvidenceById(activeEvidenceDetailId);
  if (!ev) return;

  var btn = document.getElementById('btnRecalculateHash');
  if (btn) btn.textContent = '⏳ Recalculating SHA-256...';

  try {
    var isVerified = await EvidenceService.verifyEvidence(activeEvidenceDetailId);
    
    // Refresh modal UI
    var updatedEv = EvidenceService.getEvidenceById(activeEvidenceDetailId);
    var badge = document.getElementById('evDetailBadge');
    if (badge) {
      var badgeClass = updatedEv.verificationStatus === 'VERIFIED' ? 'verified' : (updatedEv.verificationStatus === 'FLAGGED' ? 'flagged' : (updatedEv.verificationStatus === 'REJECTED' ? 'rejected' : 'pending'));
      badge.className = 'verification-badge ' + badgeClass;
      badge.textContent = updatedEv.verificationStatus;
    }

    renderDetailVerificationChecks(updatedEv);
    renderEvidenceVault();

    if (isVerified) {
      toast('✓ HASH MATCH: SHA-256 recalculation matches stored evidence record exactly!');
    } else if (!updatedEv.dataUrl) {
      toast('⚠ Hash could not be revalidated because the original file is unavailable in memory.');
    } else {
      toast('⚠ HASH MISMATCH: Recalculated hash does not match stored evidence record!');
    }

  } catch (err) {
    toast('Error during hash recalculation: ' + err.message);
  } finally {
    if (btn) btn.textContent = '⚡ ' + (window.I18n ? I18n.t('evidence.recalculate') : 'Recalculate & Verify Hash');
  }
}

function setEvidenceStatusAction(status) {
  if (!activeEvidenceDetailId || !window.EvidenceService) return;
  EvidenceService.setVerificationStatus(activeEvidenceDetailId, status);
  
  var ev = EvidenceService.getEvidenceById(activeEvidenceDetailId);
  var badge = document.getElementById('evDetailBadge');
  if (badge) {
    var badgeClass = status === 'VERIFIED' ? 'verified' : (status === 'FLAGGED' ? 'flagged' : (status === 'REJECTED' ? 'rejected' : 'pending'));
    badge.className = 'verification-badge ' + badgeClass;
    badge.textContent = status;
  }

  renderEvidenceVault();
  toast('Evidence ' + activeEvidenceDetailId + ' marked as ' + status);
}

async function verifyAllEvidenceHashes() {
  if (!window.EvidenceService) return;
  var list = EvidenceService.getAllEvidence();
  var verifiedCount = 0;
  var unavailableCount = 0;

  for (var i = 0; i < list.length; i++) {
    var res = await EvidenceService.verifyEvidence(list[i].id);
    if (res) verifiedCount++;
    else if (!list[i].dataUrl) unavailableCount++;
  }

  renderEvidenceVault();
  toast('✓ SHA-256 Verification: ' + verifiedCount + ' verified, ' + unavailableCount + ' unverified (missing original file).');
}

function openLinkedCaseFromDetail() {
  if (!activeEvidenceDetailId || !window.EvidenceService) return;
  var ev = EvidenceService.getEvidenceById(activeEvidenceDetailId);
  if (ev && ev.caseId) {
    closeEvidenceDetailModal();
    showPage('cases');
    viewCase(ev.caseId);
  }
}

function renderAuditTrail() {
  var timelineEl = document.getElementById('auditFullTimeline');
  if (!timelineEl || !window.AuditService) return;

  var logs = AuditService.getLogs();
  if (!logs || logs.length === 0) return;

  timelineEl.innerHTML = '';
  logs.slice().reverse().forEach(function(l) {
    var div = document.createElement('div');
    div.className = 'audit-entry-card';
    if (l.action.indexOf('BREACH') !== -1 || l.action.indexOf('ANOMALY') !== -1 || l.action.indexOf('ESCALAT') !== -1) {
      div.style.borderLeftColor = 'var(--color-critical)';
    } else if (l.action.indexOf('CLOSE') !== -1 || l.action.indexOf('PASS') !== -1 || l.action.indexOf('VERIF') !== -1) {
      div.style.borderLeftColor = 'var(--color-safe)';
    }

    var timeStr = l.timestamp.split('T')[1].substring(0, 8) + ' IST';
    div.innerHTML = '<div>' +
                    '<b style="color:var(--text-primary);">' + l.action + '</b>: ' + l.details +
                    '<div class="audit-meta">' +
                    '<span>Actor: <strong>' + l.actor + '</strong></span>' +
                    '<span>Entity: <strong>' + l.entityType + ' ' + l.entityId + '</strong></span>' +
                    '</div>' +
                    '</div>' +
                    '<span class="pill low">' + timeStr + '</span>';
    timelineEl.appendChild(div);
  });
}

function filterAuditTrail(query) {
  var q = (query || '').toLowerCase();
  var entries = document.querySelectorAll('#auditFullTimeline .audit-entry-card');
  entries.forEach(function(e) {
    var text = e.textContent.toLowerCase();
    e.style.display = (text.indexOf(q) !== -1) ? 'flex' : 'none';
  });
}

function filterAuditCategory(cat) {
  var entries = document.querySelectorAll('#auditFullTimeline .audit-entry-card');
  entries.forEach(function(e) {
    if (cat === 'ALL') {
      e.style.display = 'flex';
    } else {
      var text = e.textContent.toUpperCase();
      e.style.display = (text.indexOf(cat) !== -1) ? 'flex' : 'none';
    }
  });
}

function generateReport() {
  var output = document.getElementById('reportOutput');
  if (output) output.classList.add('show');
  toast('✓ Statutory safety and compliance dossier compiled and certified.');
}

/* =====================================================================
   AI FEATURE 1: 15-MINUTE METHANE HORIZON FORECASTING CONTROLLER
   ===================================================================== */
async function runMethaneForecast(trend) {
  var ch4El = document.getElementById('val-ch4');
  var airEl = document.getElementById('val-airflow');
  var currentCH4 = ch4El ? parseFloat(ch4El.textContent) || 0.42 : 0.42;
  var currentAir = airEl ? parseFloat(airEl.textContent) || 2.8 : 2.8;

  if (trend === 'RISING' || isDangerMode) {
    currentCH4 = Math.max(0.65, currentCH4);
  }

  if (window.MLService) {
    var forecast = await MLService.predictMethane(currentCH4, currentAir, trend || 'NORMAL');
    renderMethaneForecast(forecast);
    if (forecast.breachPredicted) {
      toast('🚨 PREDICTIVE ALERT: Methane statutory breach predicted in ' + (forecast.minutesToBreach || 11) + ' minutes!');
      if (window.LiveSyncService) LiveSyncService.broadcast('PREDICTIVE_HAZARD_ALERT', { zoneId: 'zone-vent', maxCH4: forecast.projectedMax });
    } else {
      toast('✓ 15-Minute Methane Horizon computed: Safe statutory margin maintained.');
    }
  }
}

function renderMethaneForecast(forecast) {
  var banner = document.getElementById('forecastBanner');
  var bannerTitle = document.getElementById('forecastBannerTitle');
  var bannerDesc = document.getElementById('forecastBannerDesc');
  var grid = document.getElementById('forecastTimelineGrid');

  if (banner && bannerTitle && bannerDesc) {
    if (forecast.breachPredicted) {
      banner.style.display = 'flex';
      bannerTitle.textContent = '⚠ STATUTORY BREACH PREDICTED IN ' + (forecast.minutesToBreach || 11) + ' MINUTES (PROJECTED ' + forecast.projectedMax + '% CH₄)';
      bannerDesc.textContent = forecast.recommendedAction;
    } else {
      banner.style.display = 'none';
    }
  }

  if (grid && forecast.predictions) {
    grid.innerHTML = '';
    forecast.predictions.forEach(function(p) {
      var isDangerous = p.predicted_ch4 >= 1.00;
      var box = document.createElement('div');
      box.className = 'forecast-step-box' + (isDangerous ? ' danger' : '');
      box.innerHTML = '<div style="display:flex; justify-content:space-between; align-items:center;">' +
                      '<span style="font-size:11px; font-weight:700; font-family:var(--font-mono); color:var(--text-muted);">' + p.time_label + '</span>' +
                      '<span class="pill ' + (isDangerous ? 'high' : (p.predicted_ch4 > 0.65 ? 'medium' : 'low')) + '" style="font-size:9px; padding:1px 5px;">' + (isDangerous ? 'BREACH ⚠' : (p.status === 'MEASURED' ? 'LIVE' : 'EST')) + '</span>' +
                      '</div>' +
                      '<div class="forecast-step-val">' + p.predicted_ch4.toFixed(2) + ' <span style="font-size:12px; font-weight:normal; color:var(--text-muted);">%</span></div>' +
                      '<div style="font-size:10px; font-family:var(--font-mono); color:var(--text-muted);">' +
                      '95% CI: ' + p.ci_lower.toFixed(2) + '% – ' + p.ci_upper.toFixed(2) + '%' +
                      '</div>';
      grid.appendChild(box);
    });
  }
}

/* =====================================================================
   AI FEATURE 2: CCTV DEEP-LEARNING VISION & PPE STUDIO CONTROLLER
   ===================================================================== */
var currentCCTVFeedId = 'feed-panel-b';
var activeCCTVDetections = [];

function loadCCTVFeed(feedId) {
  currentCCTVFeedId = feedId || 'feed-panel-b';
  var feed = window.MLService ? MLService.getFeed(currentCCTVFeedId) : null;
  var camNameEl = document.getElementById('cctvCamName');
  if (camNameEl && feed) camNameEl.textContent = feed.camera.toUpperCase() + ' · ' + feed.location.toUpperCase();
  
  // Render base frame without bounding boxes until inference is triggered
  drawCCTVFrame(feed, []);
  
  var detList = document.getElementById('cctvDetectionsList');
  if (detList) detList.innerHTML = '<div style="padding:16px; text-align:center; color:var(--text-muted); font-size:11px; font-family:var(--font-mono);">Click "Run AI Inference" to evaluate PPE compliance on this feed.</div>';

  var pill = document.getElementById('cctvCompliancePill');
  if (pill) { pill.className = 'pill low'; pill.textContent = 'FEED READY'; }

  var btnCase = document.getElementById('btnCreateCaseFromVision');
  if (btnCase) btnCase.style.display = 'none';
}

async function runPPEInference() {
  if (!window.MLService) return;

  var feedSelect = document.getElementById('cctvFeedSelect');
  var feedId = feedSelect ? feedSelect.value : currentCCTVFeedId;
  currentCCTVFeedId = feedId;

  var btnInference = document.querySelector('.cctv-studio-header button.primary');
  if (btnInference) btnInference.textContent = '⏳ Analyzing Feed...';

  var result = await MLService.detectPPE(feedId);
  activeCCTVDetections = result.detections || [];

  if (btnInference) btnInference.textContent = '▶ Run AI Inference';

  // Draw detected boxes on canvas
  var feed = MLService.getFeed(feedId);
  drawCCTVFrame(feed, activeCCTVDetections);

  // Update HUD
  var modelBadge = document.getElementById('cctvModelBadge');
  if (modelBadge) modelBadge.textContent = 'Engine: ' + result.model + ' (' + result.source + ')';

  var infTime = document.getElementById('cctvInferenceTime');
  if (infTime) infTime.textContent = 'Analyzed: ' + result.analyzedAt + ' · 96.4% Avg Conf';

  // Update List & Compliance Pill
  var pill = document.getElementById('cctvCompliancePill');
  var countEl = document.getElementById('cctvViolationsCount');
  var btnCase = document.getElementById('btnCreateCaseFromVision');
  var detList = document.getElementById('cctvDetectionsList');

  if (pill) {
    if (result.isCompliant) {
      pill.className = 'pill low';
      pill.textContent = '100% PPE COMPLIANT ✓';
    } else {
      pill.className = 'pill high';
      pill.textContent = 'CRITICAL PPE BREACH ⚠';
    }
  }

  if (countEl) countEl.textContent = result.violations.length + ' Violations Flagged';
  if (btnCase) btnCase.style.display = result.isCompliant ? 'none' : 'inline-block';

  if (detList) {
    detList.innerHTML = '';
    activeCCTVDetections.forEach(function(d) {
      var isBad = d.classId === 'no_helmet' || d.classId === 'no_vest';
      var item = document.createElement('div');
      item.className = 'cctv-det-item ' + (isBad ? 'violation' : 'compliant');
      item.innerHTML = '<div>' +
                       '<strong>' + d.label + '</strong>' +
                       '<div style="font-size:10px; color:var(--text-muted);">' + (Math.round(d.confidence * 100)) + '% Detection Confidence</div>' +
                       '</div>' +
                       '<span class="pill ' + (isBad ? 'high' : 'low') + '" style="font-size:9.5px;">' + d.status + '</span>';
      detList.appendChild(item);
    });
  }

  if (result.isCompliant) {
    toast('✓ AI Vision Inference Passed: All personnel wearing mandatory PPE.');
  } else {
    toast('🚨 PPE BREACH DETECTED: Missing Hard Hat / Safety Vest in ' + feed.location);
    if (window.LiveSyncService) LiveSyncService.broadcast('PPE_BREACH_DETECTED', { feedId: feedId, violations: result.violations });
  }
}

function drawCCTVFrame(feed, detections) {
  var canvas = document.getElementById('cctvCanvas');
  if (!canvas) return;
  var ctx = canvas.getContext('2d');
  var w = canvas.width;
  var h = canvas.height;

  // Background mine tunnel aesthetic
  ctx.fillStyle = '#0b0f19';
  ctx.fillRect(0, 0, w, h);

  // Draw simulated mine tunnel geometry
  ctx.strokeStyle = '#1e293b';
  ctx.lineWidth = 2;
  ctx.beginPath();
  // Tunnel perspective lines
  ctx.moveTo(0, 0); ctx.lineTo(180, 110);
  ctx.moveTo(w, 0); ctx.lineTo(w - 180, 110);
  ctx.moveTo(0, h); ctx.lineTo(180, h - 70);
  ctx.moveTo(w, h); ctx.lineTo(w - 180, h - 70);
  // Rear portal
  ctx.strokeRect(180, 110, w - 360, h - 180);
  ctx.stroke();

  // Draw lighting glow
  var grad = ctx.createRadialGradient(w/2, h/2, 20, w/2, h/2, 250);
  grad.addColorStop(0, 'rgba(234, 179, 8, 0.08)');
  grad.addColorStop(1, 'rgba(0, 0, 0, 0.4)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  // Draw human worker silhouettes
  if (feed && feed.id === 'feed-shaft-entrance') {
    // Worker 1 (Left)
    drawWorkerSilhouette(ctx, 120, 120, '#10b981', true, true);
    // Worker 2 (Right - Breaching)
    drawWorkerSilhouette(ctx, 400, 130, '#ef4444', false, false);
  } else {
    // Single Worker
    drawWorkerSilhouette(ctx, 240, 100, '#10b981', true, true);
  }

  // Draw Computer Vision Bounding Boxes & Confidence Labels
  (detections || []).forEach(function(d) {
    var b = d.box;
    // Scale box to canvas coordinate space (640x360)
    var sx = (b[0] / 640) * w;
    var sy = (b[1] / 560) * h;
    var sw = (b[2] / 640) * w;
    var sh = (b[3] / 560) * h;

    var isViolation = d.classId === 'no_helmet' || d.classId === 'no_vest';
    var boxColor = isViolation ? '#ef4444' : '#22c55e';

    // Box rectangle
    ctx.strokeStyle = boxColor;
    ctx.lineWidth = 2;
    ctx.strokeRect(sx, sy, sw, sh);

    // Label banner
    ctx.fillStyle = boxColor;
    ctx.fillRect(sx, sy - 18, sw, 18);

    // Text label
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 9.5px monospace';
    var labelText = d.label + ' (' + Math.round(d.confidence * 100) + '%)';
    ctx.fillText(labelText, sx + 4, sy - 5);
  });
}

function drawWorkerSilhouette(ctx, x, y, color, hasHelmet, hasVest) {
  ctx.save();
  // Head
  ctx.fillStyle = '#cbd5e1';
  ctx.beginPath();
  ctx.arc(x + 30, y + 25, 14, 0, Math.PI * 2);
  ctx.fill();

  // Hard Hat if compliant
  if (hasHelmet) {
    ctx.fillStyle = '#f59e0b';
    ctx.beginPath();
    ctx.arc(x + 30, y + 20, 16, Math.PI, Math.PI * 2);
    ctx.fill();
    ctx.fillRect(x + 12, y + 20, 36, 4);
  }

  // Body / Vest
  ctx.fillStyle = hasVest ? '#eab308' : '#475569';
  ctx.fillRect(x + 14, y + 42, 32, 60);

  // High-Vis stripes
  if (hasVest) {
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(x + 14, y + 56, 32, 6);
    ctx.fillRect(x + 14, y + 74, 32, 6);
  }

  // Legs
  ctx.fillStyle = '#1e293b';
  ctx.fillRect(x + 16, y + 102, 12, 70);
  ctx.fillRect(x + 32, y + 102, 12, 70);
  ctx.restore();
}

function createCaseFromVisionViolation() {
  if (window.CaseService) {
    var c = CaseService.openCase({
      title: 'CCTV Vision Breach: Missing Hard Hat & High-Vis Vest at Shaft Inset',
      description: 'Autonomous YOLOv8 vision system detected uncertified contractor personnel without Type-1 Hard Hat and reflective apparel at Shaft 1 Inset.',
      category: 'PPE_COMPLIANCE',
      severity: 'HIGH',
      riskScore: 78,
      mine: 'Central Coalfields — Unit 04',
      zoneId: 'zone-surface',
      zoneName: 'Shaft 1 Inset & Haulage Approach',
      tunnelId: 'T-06'
    });
    showPage('cases');
    viewCase(c.id);
    toast('✓ Case #' + c.id + ' automatically created from CCTV Vision violation!');
  }
}

/* =====================================================================
   MULTI-SCREEN REAL-TIME LIVE DEMO CONTROLLER (DUO STUDIO)
   ===================================================================== */
function openSplitScreenDemo() {
  var modal = document.getElementById('splitScreenDemoModal');
  if (modal) modal.style.display = 'flex';
  updateGMConsoleState();
}

function closeSplitScreenDemo() {
  var modal = document.getElementById('splitScreenDemoModal');
  if (modal) modal.style.display = 'none';
}

function appendGMFeed(message, color) {
  var feed = document.getElementById('gmTransmissionFeed');
  if (!feed) return;
  var timeStr = new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  var div = document.createElement('div');
  div.style.color = color || '#38bdf8';
  div.textContent = '[' + timeStr + '] ' + message;
  feed.appendChild(div);
  feed.scrollTop = feed.scrollHeight;
}

function updateGMConsoleState() {
  var c = window.CaseService ? CaseService.getCase('C-2048') : null;
  if (!c) return;

  var statusPill = document.getElementById('gmCaseStatusPill');
  var phoneStatus = document.getElementById('phoneCaseStatus');
  var countPill = document.getElementById('gmCaseCountPill');

  if (statusPill) {
    statusPill.textContent = c.status.replace(/_/g, ' ');
    statusPill.className = 'pill ' + (c.status === 'RESOLVED' || c.status === 'CLOSED' ? 'low' : (c.status === 'ESCALATED' ? 'high' : 'medium'));
  }
  if (phoneStatus) {
    phoneStatus.textContent = c.status.replace(/_/g, ' ');
    phoneStatus.className = 'pill ' + (c.status === 'RESOLVED' || c.status === 'CLOSED' ? 'low' : (c.status === 'ESCALATED' ? 'high' : 'medium'));
  }
  if (countPill) {
    countPill.textContent = (c.status === 'RESOLVED' || c.status === 'CLOSED') ? '0 ACTIVE HAZARDS' : '1 ACTIVE HAZARD';
    countPill.className = 'pill ' + (c.status === 'RESOLVED' || c.status === 'CLOSED' ? 'low' : 'high');
  }
}

function phoneSubmitInspection() {
  if (window.CaseService) {
    CaseService.submitInspection('C-2048', {
      inspectorId: 'M-1024',
      findings: 'Fan belt tension slack verified on site in Sector 4 duct.'
    });
    var logEl = document.getElementById('phoneSyncLogText');
    if (logEl) logEl.textContent = '[15:31] Field Inspection INS-8021 uploaded to GM';
    
    appendGMFeed('Safety Officer Raj Kumar submitted Inspection INS-8021 for Case #2048.', '#4ade80');
    updateGMConsoleState();
    if (window.LiveSyncService) LiveSyncService.broadcast('INSPECTION_SUBMITTED', { caseId: 'C-2048', inspectionId: 'INS-8021' });
    toast('📱 Phone Action: Inspection transmitted to GM Command Console!');
  }
}

function phoneUploadEvidence() {
  if (window.EvidenceService && window.CaseService) {
    var ev = EvidenceService.uploadEvidence({
      caseId: 'C-2048',
      fileName: 'sector4_duct_repaired.jpg',
      uploadedBy: 'Raj Kumar (M-1024)'
    });
    var logEl = document.getElementById('phoneSyncLogText');
    if (logEl) logEl.textContent = '[15:32] Photo Proof ' + (ev.evidence ? ev.evidence.hash : '0x8f19bc') + ' Synced';
    
    appendGMFeed('Photo proof uploaded by Officer (SHA-256: 0x8f19bc32... Verified ✓).', '#38bdf8');
    updateGMConsoleState();
    if (window.LiveSyncService) LiveSyncService.broadcast('EVIDENCE_UPLOADED', { caseId: 'C-2048', fileName: 'sector4_duct_repaired.jpg' });
    toast('📱 Phone Action: Cryptographic evidence synced with GM Console!');
  }
}

function phoneConductReInspection() {
  if (window.CaseService) {
    CaseService.recordReInspection('C-2048', {
      before: { ch4: '0.52%', airflow: '2.8 m/s', risk: 87 },
      after: { ch4: '0.34%', airflow: '3.6 m/s', risk: 22 }
    });

    var phoneAir = document.getElementById('phoneAir');
    var phoneCH4 = document.getElementById('phoneCH4');
    if (phoneAir) { phoneAir.textContent = '3.6 m/s'; phoneAir.style.color = '#22c55e'; }
    if (phoneCH4) { phoneCH4.textContent = '0.34%'; phoneCH4.style.color = '#22c55e'; }

    var logEl = document.getElementById('phoneSyncLogText');
    if (logEl) logEl.textContent = '[15:33] Re-Inspection Passed: Air 3.6m/s, CH4 0.34%';

    appendGMFeed('Re-Inspection PASSED: Telemetry normalized (Airflow: 3.6 m/s, CH₄: 0.34%).', '#4ade80');
    updateGMConsoleState();
    if (window.LiveSyncService) LiveSyncService.broadcast('CASE_STATUS_CHANGED', { caseId: 'C-2048', status: 'VERIFICATION' });
    toast('📱 Phone Action: Re-inspection passed! Case is ready for GM Sign-Off.');
  }
}

function phoneTriggerGasAlert() {
  var phoneCH4 = document.getElementById('phoneCH4');
  var phoneAir = document.getElementById('phoneAir');
  if (phoneCH4) { phoneCH4.textContent = '1.15%'; phoneCH4.style.color = '#ef4444'; }
  if (phoneAir) { phoneAir.textContent = '2.4 m/s'; phoneAir.style.color = '#ef4444'; }

  var logEl = document.getElementById('phoneSyncLogText');
  if (logEl) logEl.textContent = '[15:34] 🚨 METHANE SPIKE SOS BROADCAST';

  appendGMFeed('🚨 EMERGENCY HAZARD SOS: Methane spike (1.15% VOL) in Sector 4 Duct!', '#f87171');
  if (window.LiveSyncService) LiveSyncService.broadcast('ANOMALY_TRIGGERED', { zoneId: 'zone-vent' });
  toast('🚨 Phone Action: Emergency Hazard Alert dispatched to GM!');
}

function simulateDualScreenAction() {
  phoneSubmitInspection();
}

/* =====================================================================
   INITIAL BOOTSTRAP & DEMO SEEDING
   ===================================================================== */
window.addEventListener('DOMContentLoaded', function() {
  // Restore persisted language preference
  if (window.I18n) {
    currentLang = I18n.restoreLang();
    var langSelect = document.getElementById('langSelector');
    if (langSelect) {
      langSelect.value = currentLang;
    }
    var btnLang = document.getElementById('btnLang');
    if (btnLang) {
      var names = I18n.getLanguageNames() || {};
      btnLang.textContent = (names[currentLang] || currentLang) + ' / ' + currentLang.toUpperCase();
    }
    I18n.applyToDOM();
    updateHeaderTitles();
  }

  if (window.EvidenceService) EvidenceService.seedDemoEvidence();
  if (window.CaseService) CaseService.seedDemoCases();
  if (window.LiveSyncService) LiveSyncService.init();

  // Initialize AI vision & forecasting
  loadCCTVFeed('feed-panel-b');
  runMethaneForecast('NORMAL');

  if (window.AuthService && AuthService.isAuthenticated()) {
    applyUserSession(AuthService.getCurrentUser());
    transitionToAppView();
  } else {
    transitionToAuthView();
  }
});



