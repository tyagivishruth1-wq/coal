/**
 * SIH26024 — Internationalization (i18n) Translation System
 * FILE: src/i18n/translations.js
 * 
 * PURPOSE: Centralized multilingual translation architecture supporting:
 *   - en: English
 *   - hi: हिन्दी (Hindi)
 *   - gu: ગુજરાતી (Gujarati)
 *   - ta: தமிழ் (Tamil)
 *   - or: ଓଡ଼ିଆ (Odia)
 *   - kn: ಕನ್ನಡ (Kannada)
 * 
 * USAGE: 
 *   I18n.t('common.save')        → 'Save' / 'સંગ્રહો' / 'சேமி' / etc.
 *   I18n.setLang('gu')           → switches to Gujarati + persists
 *   I18n.applyToDOM()            → updates all [data-i18n] elements
 */

'use strict';

var I18n = (function() {

  var STORAGE_KEY = 'coalgov_language';
  var currentLang = 'en';
  var fallbackLang = 'en';

  var languageNames = {
    en: 'English',
    hi: 'हिन्दी',
    gu: 'ગુજરાતી',
    mr: 'मराठी',
    ta: 'தமிழ்',
    or: 'ଓଡ଼ିଆ',
    kn: 'ಕನ್ನಡ'
  };

  // ═══════════════════════════════════════════════════════════════
  //  TRANSLATION DICTIONARIES
  // ═══════════════════════════════════════════════════════════════

  var translations = {
    // ─────────────────────────────────────────────────────────
    //  1. ENGLISH (en) — Default
    // ─────────────────────────────────────────────────────────
    en: {
      // Navigation
      'nav.telemetry_group': 'Tactical Telemetry',
      'nav.governance_group': 'Governance & Actions',
      'nav.dashboard': 'Executive Overview',
      'nav.map': 'Mine Command Center',
      'nav.sensors': 'Live IoT Sensors',
      'nav.risk': 'Risk Intelligence',
      'nav.alerts': 'Alert Center',
      'nav.cases': 'Case Workspace & SLA',
      'nav.inspection': 'Field Inspection',
      'nav.evidence': 'Evidence Verification',
      'nav.audit': 'Audit Trail',
      'nav.accountability': 'Department Scores',
      'nav.reports': 'Statutory Reports',

      // Common buttons
      'common.save': 'Save',
      'common.submit': 'Submit',
      'common.cancel': 'Cancel',
      'common.close': 'Close',
      'common.back': 'Back',
      'common.upload_photo': 'Upload Photo',
      'common.add_photo': 'Add Photo',
      'common.add_evidence': 'Add Evidence',
      'common.verify': 'Verify',
      'common.reject': 'Reject',
      'common.flag': 'Flag',
      'common.resolve': 'Resolve',
      'common.remove': 'Remove',
      'common.replace': 'Replace File',
      'common.next_step': 'Next Step',
      'common.prev_step': 'Previous Step',
      'common.view_case': 'View Case',
      'common.open_case': 'Open Case',
      'common.sign_out': 'Sign Out',
      'common.sync': 'Sync Offline',
      'common.search': 'Search',
      'common.filter': 'Filter',
      'common.all': 'All',
      'common.download': 'Download',
      'common.delete': 'Delete',

      // Status labels
      'status.normal': 'Normal',
      'status.warning': 'Warning',
      'status.high': 'High',
      'status.critical': 'Critical',
      'status.pending': 'Pending',
      'status.verified': 'Verified',
      'status.rejected': 'Rejected',
      'status.flagged': 'Flagged',
      'status.overdue': 'Overdue',
      'status.escalated': 'Escalated',
      'status.open': 'Open',
      'status.assigned': 'Assigned',
      'status.in_progress': 'In Progress',
      'status.resolved': 'Resolved',
      'status.closed': 'Closed',
      'status.queued': 'Queued',
      'status.synced': 'Synced',
      'status.uploading': 'Uploading',
      'status.uploaded': 'Uploaded',
      'status.failed': 'Failed',
      'status.local': 'Local',
      'status.unique': 'Unique',
      'status.duplicate': 'Duplicate Detected',

      // Dashboard
      'dashboard.title': 'Tactical Mine Command Overview',
      'dashboard.subtitle': 'Operational safety telemetry, hazard state, and compliance index',
      'dashboard.compliance_index': 'Compliance Index',
      'dashboard.active_workers': 'Active Workers',
      'dashboard.active_alerts': 'Active Alerts',
      'dashboard.open_cases': 'Open Cases',
      'dashboard.risk_score': 'Risk Score',
      'dashboard.quick_actions': 'Quick Action Tiles',

      // Inspection
      'inspection.title': 'Field Inspection Dossier (Offline-First)',
      'inspection.subtitle': 'Geo-tagged field observation recording with local storage queue and sensor validation',
      'inspection.offline_banner': 'OFFLINE-READY UNDERGROUND MODE:',
      'inspection.offline_desc': 'Inspections are securely queued in local browser vault and auto-synchronized upon surface Wi-Fi reconnection.',
      'inspection.sync_vault': 'Sync Local Vault',
      'inspection.step1_title': 'Step 1: Inspection Location & Geo-Tagging',
      'inspection.step1_desc': 'Select underground mine sector and verify spatial coordinates',
      'inspection.step2_title': 'Step 2: Statutory Safety Checklist (CMR 2017)',
      'inspection.step2_desc': 'Check all compliant safety items observed in the field',
      'inspection.step3_title': 'Step 3: Field Findings & Hazard Severity',
      'inspection.step3_desc': 'Describe defects, mechanical deviations, or compliance breaches',
      'inspection.step4_title': 'Step 4: Evidence Capture & Photo Upload',
      'inspection.step4_desc': 'Upload field photos as digital evidence with SHA-256 hash',
      'inspection.step5_title': 'Step 5: Review Inspection Dossier',
      'inspection.step5_desc': 'Verify all recorded data before committing to local vault',
      'inspection.step6_title': 'Ready for Local Storage Vault Commit',
      'inspection.step6_desc': 'The inspection will be immediately recorded in your offline local queue and linked to the statutory audit trail.',
      'inspection.submit_btn': 'Submit Field Inspection Dossier',
      'inspection.location_label': 'Mine Zone / Working Face',
      'inspection.geotag_label': 'Simulated Geotag Coordinates',
      'inspection.severity_label': 'Hazard Severity Classification',
      'inspection.notes_label': 'Detailed Observation Notes',
      'inspection.notes_placeholder': 'Enter physical inspection notes, observed anomalies, and recommended remediation...',
      'inspection.step_location': '1. Location',
      'inspection.step_checklist': '2. Checklist',
      'inspection.step_findings': '3. Findings',
      'inspection.step_evidence': '4. Evidence',
      'inspection.step_review': '5. Review',
      'inspection.step_submit': '6. Submit',

      // Evidence & Photos
      'evidence.title': 'Cryptographic Evidence Verification Workspace',
      'evidence.subtitle': 'Tamper-evident photo proof vault with SHA-256 hash checks, geotag integrity, and duplicate detection',
      'evidence.verify_all': 'Verify All Hashes (SHA-256)',
      'evidence.upload_title': 'Upload Digital Photo Proof & Evidence',
      'evidence.dropzone_title': 'Click to Browse or Drag Image Here',
      'evidence.dropzone_hint': 'Supported formats: JPG, JPEG, PNG, WEBP (Max 5 MB)',
      'evidence.inspector_label': 'Inspector / Operator Name',
      'evidence.upload_submit': 'Upload & Attach to Case',
      'evidence.no_evidence': 'No evidence files uploaded yet.',
      'evidence.case_label': 'Case',
      'evidence.inspection_label': 'Inspection',
      'evidence.uploader_label': 'Uploaded By',
      'evidence.timestamp_label': 'Uploaded At',
      'evidence.location_label': 'Location',
      'evidence.filetype_label': 'File Type',
      'evidence.filesize_label': 'File Size',
      'evidence.hash_algorithm': 'Hash Algorithm',
      'evidence.hash_label': 'SHA-256 Hash',
      'evidence.verification_status': 'Verification Status',
      'evidence.hash_match': 'Hash Match',
      'evidence.hash_mismatch': 'Hash Mismatch',
      'evidence.hash_unavailable': 'Hash could not be revalidated because the original file is unavailable.',
      'evidence.case_match': 'Case Match',
      'evidence.timestamp_available': 'Timestamp Available',
      'evidence.location_available': 'Location Available',
      'evidence.duplicate_detected': 'Duplicate evidence detected.',
      'evidence.duplicate_check': 'Duplicate Check',
      'evidence.open_linked_case': 'Open Linked Case',
      'evidence.verify_hash': 'Verify Hash',
      'evidence.recalculate': 'Recalculate Hash',
      'evidence.detail_title': 'Evidence Detail',
      'evidence.photo_preview': 'Photo Preview',
      'evidence.no_photo': 'No photo available',
      'evidence.add_photo': '+ Add Photo',
      'evidence.photos_attached': 'photos attached',
      'evidence.no_photos': 'No photos attached yet. Click "Add Photo" to attach evidence.',

      // Photo upload inline
      'photo.add_photo': 'Add Photo',
      'photo.upload_evidence': 'Upload Evidence',
      'photo.click_browse': 'Click to browse or drag photos here',
      'photo.supported_formats': 'Supported: JPG, JPEG, PNG, WEBP (Max 5 MB each)',
      'photo.computing_hash': 'Computing SHA-256 hash...',

      // Validation messages
      'validation.unsupported_format': 'Unsupported image format. Supported: JPG, JPEG, PNG, WEBP.',
      'validation.file_too_large': 'Image is too large. Maximum allowed size is 5 MB.',
      'validation.empty_file': 'The selected file is empty (0 bytes).',
      'validation.select_file': 'Please select an image file to upload.',
      'validation.hash_computing': 'Please wait — computing file integrity hash...',

      // Alerts
      'alerts.title': 'Classified Safety Alert Center',
      'alerts.subtitle': 'Real-time telemetry and geofence alerts stream with instant triage and case escalation',
      'alerts.acknowledge': 'Acknowledge',
      'alerts.resolve_btn': 'Resolve',
      'alerts.map_btn': 'Map',
      'alerts.no_alerts': 'No alerts found',

      // Cases
      'cases.title': 'Hazard Resolution & Statutory SLA Pipeline',
      'cases.subtitle': 'End-to-end master-detail case solver from autonomous anomaly detection to verified closure',
      'cases.record_inspection': '+ Record Field Inspection',
      'cases.upload_evidence': '+ Upload Evidence',
      'cases.corrective_action': 'Create Corrective Action',
      'cases.re_inspection': 'Conduct Re-Inspection',

      // Audit
      'audit.title': 'Immutable Audit Trail (DGMS Regulatory Log)',
      'audit.subtitle': 'Permanent, tamper-evident chronological event log tracking every anomaly, case transition, and inspection',
      'audit.search_placeholder': 'Search by Case ID, Actor, or Event Type...',
      'audit.all_events': 'All Events',
      'audit.case_events': 'Case Events',
      'audit.geofence_events': 'Geofence Events',
      'audit.inspection_events': 'Inspection Events',

      // Loading & Empty states
      'loading.please_wait': 'Loading, please wait...',
      'empty.no_data': 'No data available.',

      // Tooltips
      'tooltip.sync': 'Synchronize offline inspection data',
      'tooltip.language': 'Switch language',
      'tooltip.danger_mode': 'Simulate anomaly scenario'
    },

    // ─────────────────────────────────────────────────────────
    //  2. HINDI (hi) — हिन्दी
    // ─────────────────────────────────────────────────────────
    hi: {
      // Navigation
      'nav.telemetry_group': 'टेलीमेट्री एवं अवलोकन',
      'nav.governance_group': 'कार्य एवं नियम',
      'nav.dashboard': 'डैशबोर्ड अवलोकन',
      'nav.map': 'खदान डिजिटल नक्शा',
      'nav.sensors': 'लाइव सेंसर निगरानी',
      'nav.risk': 'जोखिम विश्लेषण',
      'nav.alerts': 'अलर्ट केंद्र',
      'nav.cases': 'मामले सुलझाएं',
      'nav.inspection': 'नया फील्ड निरीक्षण',
      'nav.evidence': 'साक्ष्य सत्यापन',
      'nav.audit': 'ऑडिट ट्रेल',
      'nav.accountability': 'विभाग स्कोर',
      'nav.reports': 'सुरक्षा रिपोर्ट',

      // Common buttons
      'common.save': 'सहेजें',
      'common.submit': 'जमा करें',
      'common.cancel': 'रद्द करें',
      'common.close': 'बंद करें',
      'common.back': 'वापस',
      'common.upload_photo': 'फ़ोटो अपलोड करें',
      'common.add_photo': 'फ़ोटो जोड़ें',
      'common.add_evidence': 'साक्ष्य जोड़ें',
      'common.verify': 'सत्यापित करें',
      'common.reject': 'अस्वीकार करें',
      'common.flag': 'चिह्नित करें',
      'common.resolve': 'समाधान करें',
      'common.remove': 'हटाएं',
      'common.replace': 'फ़ाइल बदलें',
      'common.next_step': 'अगला चरण',
      'common.prev_step': 'पिछला चरण',
      'common.view_case': 'मामला देखें',
      'common.open_case': 'मामला खोलें',
      'common.sign_out': 'साइन आउट',
      'common.sync': 'ऑफ़लाइन सिंक',
      'common.search': 'खोजें',
      'common.filter': 'फ़िल्टर',
      'common.all': 'सभी',
      'common.download': 'डाउनलोड',
      'common.delete': 'मिटाएं',

      // Status labels
      'status.normal': 'सामान्य',
      'status.warning': 'चेतावनी',
      'status.high': 'उच्च',
      'status.critical': 'गंभीर',
      'status.pending': 'लंबित',
      'status.verified': 'सत्यापित',
      'status.rejected': 'अस्वीकृत',
      'status.flagged': 'चिह्नित',
      'status.overdue': 'विलंबित',
      'status.escalated': 'बढ़ाया गया',
      'status.open': 'खुला',
      'status.assigned': 'सौंपा गया',
      'status.in_progress': 'प्रगति में',
      'status.resolved': 'हल किया गया',
      'status.closed': 'बंद',
      'status.queued': 'कतार में',
      'status.synced': 'सिंक किया गया',
      'status.uploading': 'अपलोड हो रहा है',
      'status.uploaded': 'अपलोड किया गया',
      'status.failed': 'विफल',
      'status.local': 'स्थानीय',
      'status.unique': 'अद्वितीय',
      'status.duplicate': 'डुप्लिकेट पाया गया',

      // Dashboard
      'dashboard.title': 'खदान अवलोकन',
      'dashboard.subtitle': 'खदान सुरक्षा एवं अनुपालन अवलोकन',
      'dashboard.compliance_index': 'अनुपालन सूचकांक',
      'dashboard.active_workers': 'सक्रिय कर्मचारी',
      'dashboard.active_alerts': 'सक्रिय अलर्ट',
      'dashboard.open_cases': 'खुले मामले',
      'dashboard.risk_score': 'जोखिम स्कोर',
      'dashboard.quick_actions': 'त्वरित कार्य',

      // Inspection
      'inspection.title': 'क्षेत्र निरीक्षण (ऑफ़लाइन-सक्षम)',
      'inspection.subtitle': 'फील्ड निरीक्षण विवरण एवं सुरक्षा चेकलिस्ट दर्ज करें',
      'inspection.offline_banner': 'ऑफ़लाइन भूमिगत मोड:',
      'inspection.offline_desc': 'निरीक्षण स्थानीय ब्राउज़र में सुरक्षित रूप से संग्रहित होते हैं और सतह Wi-Fi पुनः कनेक्शन पर स्वचालित रूप से सिंक होते हैं।',
      'inspection.sync_vault': 'स्थानीय वॉल्ट सिंक करें',
      'inspection.step1_title': 'चरण 1: निरीक्षण स्थान एवं जियो-टैगिंग',
      'inspection.step1_desc': 'भूमिगत खदान क्षेत्र का चयन करें और स्थानिक निर्देशांक सत्यापित करें',
      'inspection.step2_title': 'चरण 2: वैधानिक सुरक्षा चेकलिस्ट (CMR 2017)',
      'inspection.step2_desc': 'फील्ड में देखी गई सभी अनुपालन सुरक्षा मदों की जाँच करें',
      'inspection.step3_title': 'चरण 3: फील्ड निष्कर्ष एवं खतरे की गंभीरता',
      'inspection.step3_desc': 'दोष, यांत्रिक विचलन, या अनुपालन उल्लंघन का वर्णन करें',
      'inspection.step4_title': 'चरण 4: साक्ष्य कैप्चर एवं फ़ोटो अपलोड',
      'inspection.step4_desc': 'SHA-256 हैश के साथ डिजिटल साक्ष्य के रूप में फील्ड फ़ोटो अपलोड करें',
      'inspection.step5_title': 'चरण 5: निरीक्षण दस्तावेज़ की समीक्षा',
      'inspection.step5_desc': 'स्थानीय वॉल्ट में सहेजने से पहले सभी दर्ज किए गए डेटा की जाँच करें',
      'inspection.step6_title': 'स्थानीय संग्रहण में सहेजने के लिए तैयार',
      'inspection.step6_desc': 'निरीक्षण आपकी ऑफ़लाइन स्थानीय कतार में तुरंत दर्ज किया जाएगा और वैधानिक ऑडिट ट्रेल से जुड़ जाएगा।',
      'inspection.submit_btn': 'क्षेत्र निरीक्षण जमा करें',
      'inspection.location_label': 'खदान क्षेत्र / कार्य स्थल',
      'inspection.geotag_label': 'सिम्युलेटेड जियोटैग निर्देशांक',
      'inspection.severity_label': 'खतरे की गंभीरता वर्गीकरण',
      'inspection.notes_label': 'विस्तृत अवलोकन टिप्पणियाँ',
      'inspection.notes_placeholder': 'भौतिक निरीक्षण टिप्पणियाँ, देखी गई विसंगतियाँ, और अनुशंसित उपचार दर्ज करें...',
      'inspection.step_location': '1. स्थान',
      'inspection.step_checklist': '2. चेकलिस्ट',
      'inspection.step_findings': '3. निष्कर्ष',
      'inspection.step_evidence': '4. साक्ष्य',
      'inspection.step_review': '5. समीक्षा',
      'inspection.step_submit': '6. जमा करें',

      // Evidence & Photos
      'evidence.title': 'क्रिप्टोग्राफ़िक साक्ष्य सत्यापन कार्यक्षेत्र',
      'evidence.subtitle': 'SHA-256 हैश जाँच, जियोटैग अखंडता, और डुप्लिकेट पहचान के साथ छेड़छाड़-रोधी फ़ोटो प्रमाण वॉल्ट',
      'evidence.verify_all': 'सभी हैश सत्यापित करें (SHA-256)',
      'evidence.upload_title': 'डिजिटल फ़ोटो प्रमाण और साक्ष्य अपलोड करें',
      'evidence.dropzone_title': 'फ़ाइल चुनने के लिए क्लिक करें या यहाँ खींचें',
      'evidence.dropzone_hint': 'समर्थित प्रारूप: JPG, JPEG, PNG, WEBP (अधिकतम 5 MB)',
      'evidence.inspector_label': 'निरीक्षक / संचालक का नाम',
      'evidence.upload_submit': 'अपलोड करें और मामले से जोड़ें',
      'evidence.no_evidence': 'अभी तक कोई साक्ष्य फ़ाइल अपलोड नहीं की गई।',
      'evidence.case_label': 'मामला',
      'evidence.inspection_label': 'निरीक्षण',
      'evidence.uploader_label': 'अपलोड किया',
      'evidence.timestamp_label': 'अपलोड समय',
      'evidence.location_label': 'स्थान',
      'evidence.filetype_label': 'फ़ाइल प्रकार',
      'evidence.filesize_label': 'फ़ाइल आकार',
      'evidence.hash_algorithm': 'हैश एल्गोरिदम',
      'evidence.hash_label': 'SHA-256 हैश',
      'evidence.verification_status': 'सत्यापन स्थिति',
      'evidence.hash_match': 'हैश मेल',
      'evidence.hash_mismatch': 'हैश बेमेल',
      'evidence.hash_unavailable': 'मूल फ़ाइल उपलब्ध न होने के कारण हैश की पुनः पुष्टि नहीं की जा सकी।',
      'evidence.case_match': 'मामला मेल',
      'evidence.timestamp_available': 'समय उपलब्ध',
      'evidence.location_available': 'स्थान उपलब्ध',
      'evidence.duplicate_detected': 'डुप्लिकेट साक्ष्य पाया गया।',
      'evidence.duplicate_check': 'डुप्लिकेट जाँच',
      'evidence.open_linked_case': 'संबंधित मामला खोलें',
      'evidence.verify_hash': 'हैश सत्यापित करें',
      'evidence.recalculate': 'हैश पुनर्गणना करें',
      'evidence.detail_title': 'साक्ष्य विवरण',
      'evidence.photo_preview': 'फ़ोटो पूर्वावलोकन',
      'evidence.no_photo': 'कोई फ़ोटो उपलब्ध नहीं',
      'evidence.add_photo': '+ फ़ोटो जोड़ें',
      'evidence.photos_attached': 'फ़ोटो संलग्न',
      'evidence.no_photos': 'अभी तक कोई फ़ोटो संलग्न नहीं। साक्ष्य जोड़ने के लिए "फ़ोटो जोड़ें" पर क्लिक करें।',

      // Photo upload inline
      'photo.add_photo': 'फ़ोटो जोड़ें',
      'photo.upload_evidence': 'साक्ष्य अपलोड करें',
      'photo.click_browse': 'फ़ोटो चुनने के लिए क्लिक करें या यहाँ खींचें',
      'photo.supported_formats': 'समर्थित: JPG, JPEG, PNG, WEBP (प्रत्येक अधिकतम 5 MB)',
      'photo.computing_hash': 'SHA-256 हैश की गणना हो रही है...',

      // Validation messages
      'validation.unsupported_format': 'असमर्थित छवि प्रारूप। समर्थित: JPG, JPEG, PNG, WEBP।',
      'validation.file_too_large': 'छवि बहुत बड़ी है। अधिकतम अनुमत आकार 5 MB है।',
      'validation.empty_file': 'चयनित फ़ाइल खाली है (0 बाइट्स)।',
      'validation.select_file': 'कृपया अपलोड करने के लिए एक छवि फ़ाइल चुनें।',
      'validation.hash_computing': 'कृपया प्रतीक्षा करें — फ़ाइल अखंडता हैश की गणना हो रही है...',

      // Alerts
      'alerts.title': 'वर्गीकृत सुरक्षा अलर्ट केंद्र',
      'alerts.subtitle': 'तत्काल ट्राइएज और मामला वृद्धि के साथ रीयल-टाइम टेलीमेट्री और जियोफेंस अलर्ट',
      'alerts.acknowledge': 'स्वीकार करें',
      'alerts.resolve_btn': 'समाधान',
      'alerts.map_btn': 'नक्शा',
      'alerts.no_alerts': 'कोई अलर्ट नहीं',

      // Cases
      'cases.title': 'खतरा समाधान एवं वैधानिक SLA पाइपलाइन',
      'cases.subtitle': 'स्वचालित विसंगति पहचान से सत्यापित समापन तक संपूर्ण मामला हल करने की प्रक्रिया',
      'cases.record_inspection': '+ फील्ड निरीक्षण दर्ज करें',
      'cases.upload_evidence': '+ साक्ष्य अपलोड करें',
      'cases.corrective_action': 'सुधारात्मक कार्रवाई बनाएं',
      'cases.re_inspection': 'पुनः निरीक्षण करें',

      // Audit
      'audit.title': 'अपरिवर्तनीय ऑडिट ट्रेल (DGMS नियामक लॉग)',
      'audit.subtitle': 'प्रत्येक विसंगति, मामला परिवर्तन, और निरीक्षण का स्थायी, छेड़छाड़-रोधी कालानुक्रमिक घटना रिकॉर्ड',
      'audit.search_placeholder': 'मामला ID, कर्ता, या घटना प्रकार से खोजें...',
      'audit.all_events': 'सभी घटनाएं',
      'audit.case_events': 'मामला घटनाएं',
      'audit.geofence_events': 'जियोफेंस घटनाएं',
      'audit.inspection_events': 'निरीक्षण घटनाएं',

      // Loading & Empty states
      'loading.please_wait': 'लोड हो रहा है, कृपया प्रतीक्षा करें...',
      'empty.no_data': 'कोई डेटा उपलब्ध नहीं।',

      // Tooltips
      'tooltip.sync': 'ऑफ़लाइन निरीक्षण डेटा सिंक करें',
      'tooltip.language': 'भाषा बदलें',
      'tooltip.danger_mode': 'विसंगति परिदृश्य का अनुकरण करें'
    },

    // ─────────────────────────────────────────────────────────
    //  3. GUJARATI (gu) — ગુજરાતી
    // ─────────────────────────────────────────────────────────
    gu: {
      // Navigation
      'nav.telemetry_group': 'ટેક્ટિકલ ટેલિમેટ્રી',
      'nav.governance_group': 'શાસન અને ક્રિયાઓ',
      'nav.dashboard': 'મુખ્ય કારોબારી વિહંગાવલોકન',
      'nav.map': 'ખાણ કમાન્ડ સેન્ટર',
      'nav.sensors': 'લાઇવ IoT સેન્સર્સ',
      'nav.risk': 'જોખમ ઇન્ટેલિજન્સ',
      'nav.alerts': 'ચેતવણી કેન્દ્ર',
      'nav.cases': 'કેસ વર્કસ્પેસ અને SLA',
      'nav.inspection': 'ક્ષેત્ર નિરીક્ષણ',
      'nav.evidence': 'પુરાવા ચકાસણી',
      'nav.audit': 'ઓડિટ ટ્રેઇલ',
      'nav.accountability': 'વિભાગ સ્કોર્સ',
      'nav.reports': 'વૈધાનિક અહેવાલો',

      // Common buttons
      'common.save': 'સાચવો',
      'common.submit': 'સબમિટ કરો',
      'common.cancel': 'રદ કરો',
      'common.close': 'બંધ કરો',
      'common.back': 'પાછળ',
      'common.upload_photo': 'ફોટો અપલોડ કરો',
      'common.add_photo': 'ફોટો ઉમેરો',
      'common.add_evidence': 'પુરાવા ઉમેરો',
      'common.verify': 'ચકાસો',
      'common.reject': 'નકારો',
      'common.flag': 'ફ્લેગ કરો',
      'common.resolve': 'ઉકેલો',
      'common.remove': 'દૂર કરો',
      'common.replace': 'ફાઇલ બદલો',
      'common.next_step': 'આગલું પગલું',
      'common.prev_step': 'પાછલું પગલું',
      'common.view_case': 'કેસ જુઓ',
      'common.open_case': 'કેસ ખોલો',
      'common.sign_out': 'સાઇન આઉટ',
      'common.sync': 'ઑફલાઇન સિંક',
      'common.search': 'શોધો',
      'common.filter': 'ફિલ્ટર',
      'common.all': 'બધા',
      'common.download': 'ડાઉનલોડ',
      'common.delete': 'કાઢી નાખો',

      // Status labels
      'status.normal': 'સામાન્ય',
      'status.warning': 'ચેતવણી',
      'status.high': 'ઉચ્ચ',
      'status.critical': 'ગંભીર',
      'status.pending': 'બાકી',
      'status.verified': 'ચકાસાયેલ',
      'status.rejected': 'નકારાયેલ',
      'status.flagged': 'ફ્લેગ કરેલ',
      'status.overdue': 'મુદતવીતી',
      'status.escalated': 'એસ્કેલેટ કરેલ',
      'status.open': 'ખુલ્લું',
      'status.assigned': 'સોંપાયેલ',
      'status.in_progress': 'ચાલુ છે',
      'status.resolved': 'ઉકેલાયેલ',
      'status.closed': 'બંધ',
      'status.queued': 'કતારમાં',
      'status.synced': 'સિંક કરેલ',
      'status.uploading': 'અપલોડ થઈ રહ્યું છે',
      'status.uploaded': 'અપલોડ કરેલ',
      'status.failed': 'નિષ્ફળ',
      'status.local': 'સ્થાનિક',
      'status.unique': 'અનન્ય',
      'status.duplicate': 'નકલ મળી આવી',

      // Dashboard
      'dashboard.title': 'ખાણ કમાન્ડ વિહંગાવલોકન',
      'dashboard.subtitle': 'ઓપરેશનલ સુરક્ષા ટેલિમેટ્રી, જોખમ સ્થિતિ અને અનુપાલન સૂચકાંક',
      'dashboard.compliance_index': 'અનુપાલન સૂચકાંક',
      'dashboard.active_workers': 'સક્રિય કામદારો',
      'dashboard.active_alerts': 'સક્રિય ચેતવણીઓ',
      'dashboard.open_cases': 'ખુલ્લા કેસો',
      'dashboard.risk_score': 'જોખમ સ્કોર',
      'dashboard.quick_actions': 'ઝડપી ક્રિયાઓ',

      // Inspection
      'inspection.title': 'ક્ષેત્ર નિરીક્ષણ ડોઝિયર (ઑફલાઇન-પ્રથમ)',
      'inspection.subtitle': 'જિયો-ટેગ કરેલ ક્ષેત્ર અવલોકન રેકોર્ડિંગ અને સેન્સર ચકાસણી',
      'inspection.offline_banner': 'ઑફલાઇન ભૂગર્ભ મોડ:',
      'inspection.offline_desc': 'નિરીક્ષણો સ્થાનિક બ્રાઉઝર વૉલ્ટમાં સુરક્ષિત રીતે સંગ્રહિત થાય છે અને સપાટી Wi-Fi પુનઃજોડાણ પર આપમેળે સિંક થાય છે.',
      'inspection.sync_vault': 'સ્થાનિક વૉલ્ટ સિંક કરો',
      'inspection.step1_title': 'પગલું 1: નિરીક્ષણ સ્થળ અને જિયો-ટેગિંગ',
      'inspection.step1_desc': 'ભૂગર્ભ ખાણ ક્ષેત્ર પસંદ કરો અને અવકાશી કોઓર્ડિનેટ્સ ચકાસો',
      'inspection.step2_title': 'પગલું 2: વૈધાનિક સુરક્ષા ચેકલિસ્ટ (CMR 2017)',
      'inspection.step2_desc': 'ક્ષેત્રમાં જોયેલી તમામ અનુપાલન સુરક્ષા વસ્તુઓની તપાસ કરો',
      'inspection.step3_title': 'પગલું 3: ક્ષેત્રના તારણો અને જોખમની ગંભીરતા',
      'inspection.step3_desc': 'ખામીઓ, યાંત્રિક વિચલનો અથવા નિયમભંગનું વર્ણન કરો',
      'inspection.step4_title': 'પગલું 4: પુરાવા કેપ્ચર અને ફોટો અપલોડ',
      'inspection.step4_desc': 'SHA-256 હેશ સાથે ડિજિટલ પુરાવા તરીકે ક્ષેત્રના ફોટા અપલોડ કરો',
      'inspection.step5_title': 'પગલું 5: નિરીક્ષણ ડોઝિયરની સમીક્ષા',
      'inspection.step5_desc': 'સ્થાનિક વૉલ્ટમાં સંગ્રહિત કરતા પહેલા તમામ રેકોર્ડ કરેલા ડેટાની ચકાસણી કરો',
      'inspection.step6_title': 'સ્થાનિક સંગ્રહ વૉલ્ટ માટે તૈયાર',
      'inspection.step6_desc': 'નિરીક્ષણ તમારી ઑફલાઇન સ્થાનિક કતારમાં તાત્કાલિક નોંધવામાં આવશે અને વૈધાનિક ઓડિટ ટ્રેઇલ સાથે જોડાશે.',
      'inspection.submit_btn': 'ક્ષેત્ર નિરીક્ષણ સબમિટ કરો',
      'inspection.location_label': 'ખાણ ઝોન / કાર્યકારી સ્થળ',
      'inspection.geotag_label': 'સિમ્યુલેટેડ જિયોટેગ કોઓર્ડિનેટ્સ',
      'inspection.severity_label': 'જોખમ ગંભીરતા વર્ગીકરણ',
      'inspection.notes_label': 'વિગતવાર અવલોકન નોંધો',
      'inspection.notes_placeholder': 'ભૌતિક નિરીક્ષણ નોંધો, જોયેલી વિસંગતતાઓ અને ભલામણ કરેલ ઉપચાર દાખલ કરો...',
      'inspection.step_location': '1. સ્થાન',
      'inspection.step_checklist': '2. ચેકલિસ્ટ',
      'inspection.step_findings': '3. તારણો',
      'inspection.step_evidence': '4. પુરાવા',
      'inspection.step_review': '5. સમીક્ષા',
      'inspection.step_submit': '6. સબમિટ',

      // Evidence & Photos
      'evidence.title': 'ક્રિપ્ટોગ્રાફિક પુરાવા ચકાસણી વર્કસ્પેસ',
      'evidence.subtitle': 'SHA-256 હેશ તપાસ, જિયોટેગ અખંડિતતા અને ડુપ્લિકેટ શોધ સાથે છેડછાડ-મુક્ત ફોટો પુરાવા વૉલ્ટ',
      'evidence.verify_all': 'બધા હેશ ચકાસો (SHA-256)',
      'evidence.upload_title': 'ડિજિટલ ફોટો પ્રૂફ અને પુરાવા અપલોડ કરો',
      'evidence.dropzone_title': 'બ્રાઉઝ કરવા માટે ક્લિક કરો અથવા અહીં ફાઇલ ખેંચો',
      'evidence.dropzone_hint': 'સમર્થિત ફોર્મેટ્સ: JPG, JPEG, PNG, WEBP (મહત્તમ 5 MB)',
      'evidence.inspector_label': 'નિરીક્ષક / ઓપરેટરનું નામ',
      'evidence.upload_submit': 'અપલોડ કરો અને કેસ સાથે જોડો',
      'evidence.no_evidence': 'હજી સુધી કોઈ પુરાવા ફાઇલો અપલોડ કરવામાં આવી નથી.',
      'evidence.case_label': 'કેસ',
      'evidence.inspection_label': 'નિરીક્ષણ',
      'evidence.uploader_label': 'અપલોડ કરનાર',
      'evidence.timestamp_label': 'અપલોડ સમય',
      'evidence.location_label': 'સ્થાન',
      'evidence.filetype_label': 'ફાઇલ પ્રકાર',
      'evidence.filesize_label': 'ફાઇલ કદ',
      'evidence.hash_algorithm': 'હેશ અલ્ગોરિધમ',
      'evidence.hash_label': 'SHA-256 હેશ',
      'evidence.verification_status': 'ચકાસણી સ્થિતિ',
      'evidence.hash_match': 'હેશ મેળ ખાય છે',
      'evidence.hash_mismatch': 'હેશ મેળ ખાતો નથી',
      'evidence.hash_unavailable': 'મૂળ ફાઇલ ઉપલબ્ધ ન હોવાને કારણે હેશ ફરીથી ચકાસી શકાતો નથી.',
      'evidence.case_match': 'કેસ મેળ ખાય છે',
      'evidence.timestamp_available': 'સમય ઉપલબ્ધ છે',
      'evidence.location_available': 'સ્થાન ઉપલબ્ધ છે',
      'evidence.duplicate_detected': 'ડુપ્લિકેટ પુરાવો મળી આવ્યો.',
      'evidence.duplicate_check': 'ડુપ્લિકેટ તપાસ',
      'evidence.open_linked_case': 'સંબંધિત કેસ ખોલો',
      'evidence.verify_hash': 'હેશ ચકાસો',
      'evidence.recalculate': 'હેશ પુનઃગણતરી કરો',
      'evidence.detail_title': 'પુરાવા વિગત',
      'evidence.photo_preview': 'ફોટો પૂર્વાવલોકન',
      'evidence.no_photo': 'કોઈ ફોટો ઉપલબ્ધ નથી',
      'evidence.add_photo': '+ ફોટો ઉમેરો',
      'evidence.photos_attached': 'ફોટા જોડાયેલા છે',
      'evidence.no_photos': 'હજી કોઈ ફોટા જોડાયેલા નથી. પુરાવા જોડવા માટે "ફોટો ઉમેરો" પર ક્લિક કરો.',

      // Photo upload inline
      'photo.add_photo': 'ફોટો ઉમેરો',
      'photo.upload_evidence': 'પુરાવા અપલોડ કરો',
      'photo.click_browse': 'ફોટા પસંદ કરવા માટે ક્લિક કરો અથવા અહીં ખેંચો',
      'photo.supported_formats': 'સમર્થિત: JPG, JPEG, PNG, WEBP (દરેક મહત્તમ 5 MB)',
      'photo.computing_hash': 'SHA-256 હેશની ગણતરી થઈ રહી છે...',

      // Validation messages
      'validation.unsupported_format': 'અસમર્થિત ઇમેજ ફોર્મેટ. સમર્થિત: JPG, JPEG, PNG, WEBP.',
      'validation.file_too_large': 'ઇમેજ ખૂબ મોટી છે. મહત્તમ મંજૂર કદ 5 MB છે.',
      'validation.empty_file': 'પસંદ કરેલ ફાઇલ ખાલી છે (0 બાઇટ્સ).',
      'validation.select_file': 'કૃપા કરીને અપલોડ કરવા માટે એક ઇમેજ ફાઇલ પસંદ કરો.',
      'validation.hash_computing': 'કૃપા કરીને રાહ જુઓ — ફાઇલ અખંડિતતા હેશની ગણતરી થઈ રહી છે...',

      // Alerts
      'alerts.title': 'વર્ગીકૃત સુરક્ષા ચેતવણી કેન્દ્ર',
      'alerts.subtitle': 'તાત્કાલિક ટ્રાયેજ અને કેસ એસ્કેલેશન સાથે રીઅલ-ટાઇમ ટેલિમેટ્રી અને જિયોફેન્સ ચેતવણીઓ',
      'alerts.acknowledge': 'સ્વીકારો',
      'alerts.resolve_btn': 'ઉકેલો',
      'alerts.map_btn': 'નકશો',
      'alerts.no_alerts': 'કોઈ ચેતવણીઓ મળી નથી',

      // Cases
      'cases.title': 'જોખમ નિવારણ અને વૈધાનિક SLA પાઇપલાઇન',
      'cases.subtitle': 'સ્વચાલિત વિસંગતતા શોધથી ચકાસાયેલ બંધ સુધી એન્ડ-ટુ-એન્ડ માસ્ટર-ડિટેલ કેસ સોલ્વર',
      'cases.record_inspection': '+ ક્ષેત્ર નિરીક્ષણ નોંધો',
      'cases.upload_evidence': '+ પુરાવા અપલોડ કરો',
      'cases.corrective_action': 'સુધારાત્મક ક્રિયા બનાવો',
      'cases.re_inspection': 'ફરીથી નિરીક્ષણ કરો',

      // Audit
      'audit.title': 'અપરિવર્તનીય ઓડિટ ટ્રેઇલ (DGMS નિયમનકારી લોગ)',
      'audit.subtitle': 'દરેક વિસંગતતા, કેસ સંક્રમણ અને નિરીક્ષણને ટ્રેક કરતો કાયમી, છેડછાડ-મુક્ત કાલક્રમિક ઘટના લોગ',
      'audit.search_placeholder': 'કેસ ID, કર્તા અથવા ઇવેન્ટ પ્રકાર દ્વારા શોધો...',
      'audit.all_events': 'તમામ ઇવેન્ટ્સ',
      'audit.case_events': 'કેસ ઇવેન્ટ્સ',
      'audit.geofence_events': 'જિયોફેન્સ ઇવેન્ટ્સ',
      'audit.inspection_events': 'નિરીક્ષણ ઇવેન્ટ્સ',

      // Loading & Empty states
      'loading.please_wait': 'લોડ થઈ રહ્યું છે, કૃપા કરીને રાહ જુઓ...',
      'empty.no_data': 'કોઈ ડેટા ઉપલબ્ધ નથી.',

      // Tooltips
      'tooltip.sync': 'ઑફલાઇન નિરીક્ષણ ડેટા સિંક કરો',
      'tooltip.language': 'ભાષા બદલો',
      'tooltip.danger_mode': 'વિસંગતતા દૃશ્યનું અનુકરણ કરો'
    },

    // ─────────────────────────────────────────────────────────
    //  4. TAMIL (ta) — தமிழ்
    // ─────────────────────────────────────────────────────────
    ta: {
      // Navigation
      'nav.telemetry_group': 'தந்திரோபாய தொலை அளவியல்',
      'nav.governance_group': 'ஆளுகை மற்றும் நடவடிக்கைகள்',
      'nav.dashboard': 'நிர்வாக கண்ணோட்டம்',
      'nav.map': 'சுரங்க கட்டளை மையம்',
      'nav.sensors': 'நேரலை IoT சென்சார்கள்',
      'nav.risk': 'இடர் நுண்ணறிவு',
      'nav.alerts': 'எச்சரிக்கை மையம்',
      'nav.cases': 'வழக்கு பணியிடம் மற்றும் SLA',
      'nav.inspection': 'கள ஆய்வு',
      'nav.evidence': 'ஆதார சரிபார்ப்பு',
      'nav.audit': 'தணிக்கை பதிவு',
      'nav.accountability': 'துறை மதிப்பெண்கள்',
      'nav.reports': 'சட்டப்பூர்வ அறிக்கைகள்',

      // Common buttons
      'common.save': 'சேமி',
      'common.submit': 'சமர்ப்பி',
      'common.cancel': 'ரத்துசெய்',
      'common.close': 'மூடு',
      'common.back': 'பின்செல்',
      'common.upload_photo': 'புகைப்படம் பதிவேற்று',
      'common.add_photo': 'புகைப்படம் சேர்',
      'common.add_evidence': 'ஆதாரம் சேர்',
      'common.verify': 'சரிபார்',
      'common.reject': 'நிராகரி',
      'common.flag': 'குறியிடு',
      'common.resolve': 'தீர்க்கவும்',
      'common.remove': 'நீக்கு',
      'common.replace': 'கோப்பை மாற்று',
      'common.next_step': 'அடுத்த படி',
      'common.prev_step': 'முந்தைய படி',
      'common.view_case': 'வழக்கைப் பார்',
      'common.open_case': 'வழக்கைத் திற',
      'common.sign_out': 'வெளியேறு',
      'common.sync': 'ஆஃப்லைன் ஒத்திசைவு',
      'common.search': 'தேடு',
      'common.filter': 'வடிகட்டு',
      'common.all': 'அனைத்தும்',
      'common.download': 'பதிவிறக்கு',
      'common.delete': 'அழி',

      // Status labels
      'status.normal': 'வழக்கமான',
      'status.warning': 'எச்சரிக்கை',
      'status.high': 'உயர்',
      'status.critical': 'முக்கியமானது',
      'status.pending': 'நிலுவையில்',
      'status.verified': 'சரிபார்க்கப்பட்டது',
      'status.rejected': 'நிராகரிக்கப்பட்டது',
      'status.flagged': 'குறியிடப்பட்டது',
      'status.overdue': 'காலாவதியானது',
      'status.escalated': 'தீவிரப்படுத்தப்பட்டது',
      'status.open': 'திறந்த',
      'status.assigned': 'ஒதுக்கப்பட்டது',
      'status.in_progress': 'செயலில் உள்ளது',
      'status.resolved': 'தீர்க்கப்பட்டது',
      'status.closed': 'மூடப்பட்டது',
      'status.queued': 'வரிசையில்',
      'status.synced': 'ஒத்திசைக்கப்பட்டது',
      'status.uploading': 'பதிவேற்றுகிறது',
      'status.uploaded': 'பதிவேற்றப்பட்டது',
      'status.failed': 'தோல்வியடைந்தது',
      'status.local': 'உள்ளூர்',
      'status.unique': 'தனித்துவமானது',
      'status.duplicate': 'நகல் கண்டறியப்பட்டது',

      // Dashboard
      'dashboard.title': 'தந்திரோபாய சுரங்க கட்டளை கண்ணோட்டம்',
      'dashboard.subtitle': 'செயல்பாட்டு பாதுகாப்பு தொலை அளவியல், அபாய நிலை மற்றும் இணக்கக் குறியீடு',
      'dashboard.compliance_index': 'இணக்கக் குறியீடு',
      'dashboard.active_workers': 'செயலில் உள்ள தொழிலாளர்கள்',
      'dashboard.active_alerts': 'செயலில் உள்ள எச்சரிக்கைகள்',
      'dashboard.open_cases': 'திறந்த வழக்குகள்',
      'dashboard.risk_score': 'இடர் மதிப்பெண்',
      'dashboard.quick_actions': 'விரைவு செயல்பாடுகள்',

      // Inspection
      'inspection.title': 'கள ஆய்வு ஆவணம் (ஆஃப்லைன்-முதலில்)',
      'inspection.subtitle': 'புவி-குறியிடப்பட்ட கள கண்காணிப்பு பதிவு மற்றும் சென்சார் சரிபார்ப்பு',
      'inspection.offline_banner': 'ஆஃப்லைன் நிலத்தடி முறை:',
      'inspection.offline_desc': 'ஆய்வுகள் உள்ளூர் உலாவி பெட்டகத்தில் பாதுகாப்பாக வரிசைப்படுத்தப்பட்டு, மேற்பரப்பு Wi-Fi இணைப்பில் தானாக ஒத்திசைக்கப்படும்.',
      'inspection.sync_vault': 'உள்ளூர் பெட்டகத்தை ஒத்திசை',
      'inspection.step1_title': 'படி 1: ஆய்வு இடம் & புவி-குறியிடுதல்',
      'inspection.step1_desc': 'நிலத்தடி சுரங்கப் பகுதியைத் தேர்ந்தெடுத்து ஆயங்களைச் சரிபார்க்கவும்',
      'inspection.step2_title': 'படி 2: சட்டப்பூர்வ பாதுகாப்பு சரிபார்ப்புப் பட்டியல் (CMR 2017)',
      'inspection.step2_desc': 'களத்தில் காணப்பட்ட அனைத்து இணக்கமான பாதுகாப்பு பொருட்களையும் சரிபார்க்கவும்',
      'inspection.step3_title': 'படி 3: களக் கண்டுபிடிப்புகள் & அபாய தீவிரம்',
      'inspection.step3_desc': 'குறைபாடுகள், இயந்திர விலகல்கள் அல்லது விதிமீறல்களை விவரிக்கவும்',
      'inspection.step4_title': 'படி 4: ஆதார பிடிப்பு & புகைப்பட பதிவேற்றம்',
      'inspection.step4_desc': 'SHA-256 ஹாஷ் உடன் டிஜிட்டல் ஆதாரமாக கள புகைப்படங்களை பதிவேற்றவும்',
      'inspection.step5_title': 'படி 5: ஆய்வு ஆவணத்தை மதிப்பாய்வு செய்யவும்',
      'inspection.step5_desc': 'உள்ளூர் பெட்டகத்தில் சேமிப்பதற்கு முன் பதிவுசெய்யப்பட்ட அனைத்து தரவையும் சரிபார்க்கவும்',
      'inspection.step6_title': 'உள்ளூர் சேமிப்பக பெட்டகத்திற்கு தயார்',
      'inspection.step6_desc': 'ஆய்வு உடனடியாக உங்கள் ஆஃப்லைன் உள்ளூர் வரிசையில் பதிவு செய்யப்பட்டு சட்டப்பூர்வ தணிக்கை பாதையுடன் இணைக்கப்படும்.',
      'inspection.submit_btn': 'கள ஆய்வு ஆவணத்தை சமர்ப்பிக்கவும்',
      'inspection.location_label': 'சுரங்க மண்டலம் / வேலை செய்யும் பகுதி',
      'inspection.geotag_label': 'உருவகப்படுத்தப்பட்ட புவிக்குறியீட்டு ஆயங்கள்',
      'inspection.severity_label': 'அபாய தீவிர வகைப்பாடு',
      'inspection.notes_label': 'விரிவான கண்காணிப்புக் குறிப்புகள்',
      'inspection.notes_placeholder': 'உடல் ஆய்வு குறிப்புகள், காணப்பட்ட முரண்பாடுகள் மற்றும் பரிந்துரைக்கப்பட்ட தீர்வை உள்ளிடவும்...',
      'inspection.step_location': '1. இடம்',
      'inspection.step_checklist': '2. சரிபார்ப்பு பட்டியல்',
      'inspection.step_findings': '3. கண்டுபிடிப்புகள்',
      'inspection.step_evidence': '4. ஆதாரம்',
      'inspection.step_review': '5. மதிப்பாய்வு',
      'inspection.step_submit': '6. சமர்ப்பி',

      // Evidence & Photos
      'evidence.title': 'குறியாக்கவியல் ஆதார சரிபார்ப்பு பணியிடம்',
      'evidence.subtitle': 'SHA-256 ஹாஷ் காசோலைகள், புவிக்குறியீட்டு ஒருமைப்பாடு மற்றும் நகல் கண்டறிதலுடன் கூடிய புகைப்பட பெட்டகம்',
      'evidence.verify_all': 'அனைத்து ஹாஷ்களையும் சரிபார் (SHA-256)',
      'evidence.upload_title': 'டிஜிட்டல் புகைப்பட சான்று மற்றும் ஆதாரங்களை பதிவேற்றவும்',
      'evidence.dropzone_title': 'உலாவ கிளிக் செய்யவும் அல்லது கோப்பை இங்கே இழுக்கவும்',
      'evidence.dropzone_hint': 'ஆதரிக்கப்படும் வடிவங்கள்: JPG, JPEG, PNG, WEBP (அதிகபட்சம் 5 MB)',
      'evidence.inspector_label': 'ஆய்வாளர் / ஆபரேட்டர் பெயர்',
      'evidence.upload_submit': 'பதிவேற்றி வழக்குடன் இணைக்கவும்',
      'evidence.no_evidence': 'இதுவரை ஆதாரக் கோப்புகள் எதுவும் பதிவேற்றப்படவில்லை.',
      'evidence.case_label': 'வழக்கு',
      'evidence.inspection_label': 'ஆய்வு',
      'evidence.uploader_label': 'பதிவேற்றியவர்',
      'evidence.timestamp_label': 'பதிவேற்றிய நேரம்',
      'evidence.location_label': 'இடம்',
      'evidence.filetype_label': 'கோப்பு வகை',
      'evidence.filesize_label': 'கோப்பு அளவு',
      'evidence.hash_algorithm': 'ஹாஷ் அல்காரிதம்',
      'evidence.hash_label': 'SHA-256 ஹாஷ்',
      'evidence.verification_status': 'சரிபார்ப்பு நிலை',
      'evidence.hash_match': 'ஹாஷ் பொருந்துகிறது',
      'evidence.hash_mismatch': 'ஹாஷ் பொருந்தவில்லை',
      'evidence.hash_unavailable': 'அசல் கோப்பு கிடைக்காததால் ஹாஷை மீண்டும் சரிபார்க்க முடியவில்லை.',
      'evidence.case_match': 'வழக்கு பொருந்துகிறது',
      'evidence.timestamp_available': 'நேரமுத்திரை உள்ளது',
      'evidence.location_available': 'இடம் உள்ளது',
      'evidence.duplicate_detected': 'நகல் ஆதாரம் கண்டறியப்பட்டது.',
      'evidence.duplicate_check': 'நகல் சரிபார்ப்பு',
      'evidence.open_linked_case': 'இணைக்கப்பட்ட வழக்கைத் திற',
      'evidence.verify_hash': 'ஹாஷை சரிபார்',
      'evidence.recalculate': 'ஹாஷை மீண்டும் கணக்கிடு',
      'evidence.detail_title': 'ஆதார விவரம்',
      'evidence.photo_preview': 'புகைப்பட முன்னோட்டம்',
      'evidence.no_photo': 'புகைப்படம் எதுவும் இல்லை',
      'evidence.add_photo': '+ புகைப்படம் சேர்',
      'evidence.photos_attached': 'புகைப்படங்கள் இணைக்கப்பட்டுள்ளன',
      'evidence.no_photos': 'புகைப்படங்கள் எதுவும் இணைக்கப்படவில்லை. ஆதாரங்களை இணைக்க "புகைப்படம் சேர்" என்பதைக் கிளிக் செய்யவும்.',

      // Photo upload inline
      'photo.add_photo': 'புகைப்படம் சேர்',
      'photo.upload_evidence': 'ஆதாரம் பதிவேற்று',
      'photo.click_browse': 'புகைப்படங்களைத் தேர்ந்தெடுக்க கிளிக் செய்யவும் அல்லது இங்கே இழுக்கவும்',
      'photo.supported_formats': 'ஆதரிக்கப்படுபவை: JPG, JPEG, PNG, WEBP (ஒவ்வொன்றும் அதிகபட்சம் 5 MB)',
      'photo.computing_hash': 'SHA-256 ஹாஷ் கணக்கிடப்படுகிறது...',

      // Validation messages
      'validation.unsupported_format': 'ஆதரிக்கப்படாத பட வடிவம். ஆதரிக்கப்படுபவை: JPG, JPEG, PNG, WEBP.',
      'validation.file_too_large': 'படம் மிகவும் பெரியது. அனுமதிக்கப்பட்ட அதிகபட்ச அளவு 5 MB ஆகும்.',
      'validation.empty_file': 'தேர்ந்தெடுக்கப்பட்ட கோப்பு காலியாக உள்ளது (0 பைட்டுகள்).',
      'validation.select_file': 'பதிவேற்ற ஒரு படக் கோப்பைத் தேர்ந்தெடுக்கவும்.',
      'validation.hash_computing': 'தயவுசெய்து காத்திருக்கவும் — கோப்பு ஒருமைப்பாடு ஹாஷ் கணக்கிடப்படுகிறது...',

      // Alerts
      'alerts.title': 'வகைப்படுத்தப்பட்ட பாதுகாப்பு எச்சரிக்கை மையம்',
      'alerts.subtitle': 'உடனடி ட்ரியேஜ் மற்றும் வழக்கு தீவிரப்படுத்தலுடன் கூடிய நிகழ்நேர தொலை அளவியல் எச்சரிக்கைகள்',
      'alerts.acknowledge': 'ஏற்றுக்கொள்',
      'alerts.resolve_btn': 'தீர்க்கவும்',
      'alerts.map_btn': 'வரைபடம்',
      'alerts.no_alerts': 'எச்சரிக்கைகள் எதுவும் இல்லை',

      // Cases
      'cases.title': 'அபாய தீர்வு மற்றும் சட்டப்பூர்வ SLA பைப்லைன்',
      'cases.subtitle': 'தானியங்கி முரண்பாடு கண்டறிதல் முதல் சரிபார்க்கப்பட்ட மூடல் வரையிலான வழக்கு தீர்வு',
      'cases.record_inspection': '+ கள ஆய்வை பதிவுசெய்',
      'cases.upload_evidence': '+ ஆதாரங்களை பதிவேற்று',
      'cases.corrective_action': 'திருத்தும் நடவடிக்கையை உருவாக்கு',
      'cases.re_inspection': 'மறு ஆய்வு நடத்து',

      // Audit
      'audit.title': 'மாற்ற முடியாத தணிக்கை பதிவு (DGMS ஒழுங்குமுறை பதிவு)',
      'audit.subtitle': 'ஒவ்வொரு முரண்பாடு, வழக்கு மாற்றம் மற்றும் ஆய்வைக் கண்காணிக்கும் நிரந்தர வரலாற்றுப் பதிவு',
      'audit.search_placeholder': 'வழக்கு ID, பயனர் அல்லது நிகழ்வு வகை மூலம் தேடுங்கள்...',
      'audit.all_events': 'அனைத்து நிகழ்வுகளும்',
      'audit.case_events': 'வழக்கு நிகழ்வுகள்',
      'audit.geofence_events': 'ஜியோஃபென்ஸ் நிகழ்வுகள்',
      'audit.inspection_events': 'ஆய்வு நிகழ்வுகள்',

      // Loading & Empty states
      'loading.please_wait': 'ஏற்றுகிறது, தயவுசெய்து காத்திருக்கவும்...',
      'empty.no_data': 'தரவு எதுவும் கிடைக்கவில்லை.',

      // Tooltips
      'tooltip.sync': 'ஆஃப்லைன் ஆய்வுத் தரவை ஒத்திசைக்கவும்',
      'tooltip.language': 'மொழியை மாற்றவும்',
      'tooltip.danger_mode': 'முரண்பாட்டு சூழ்நிலையை உருவகப்படுத்தவும்'
    },

    // ─────────────────────────────────────────────────────────
    //  5. ODIA (or) — ଓଡ଼ିଆ
    // ─────────────────────────────────────────────────────────
    or: {
      // Navigation
      'nav.telemetry_group': 'କାର୍ଯ୍ୟକ୍ଷମ ଟେଲିମେଟ୍ରି',
      'nav.governance_group': 'ଶାସନ ଏବଂ କାର୍ଯ୍ୟାନୁଷ୍ଠାନ',
      'nav.dashboard': 'ମୁଖ୍ୟ କାର୍ଯ୍ୟନିର୍ବାହୀ ସମୀକ୍ଷା',
      'nav.map': 'ଖଣି କମାଣ୍ଡ ସେଣ୍ଟର',
      'nav.sensors': 'ଲାଇଭ୍ IoT ସେନସର',
      'nav.risk': 'ବିପଦ ଗୁଇନ୍ଦା ବିଶ୍ଳେଷଣ',
      'nav.alerts': 'ଚେତାବନୀ କେନ୍ଦ୍ର',
      'nav.cases': 'ମାମଲା କାର୍ଯ୍ୟକ୍ଷେତ୍ର ଏବଂ SLA',
      'nav.inspection': 'କ୍ଷେତ୍ର ନିରୀକ୍ଷଣ',
      'nav.evidence': 'ପ୍ରମାଣ ଯାଞ୍ଚ',
      'nav.audit': 'ଅଡିଟ୍ ଟ୍ରେଲ୍',
      'nav.accountability': 'ବିଭାଗୀୟ ସ୍କୋର',
      'nav.reports': 'ବିଧିବଦ୍ଧ ରିପୋର୍ଟ',

      // Common buttons
      'common.save': 'ସାଇତନ୍ତୁ',
      'common.submit': 'ଦାଖଲ କରନ୍ତୁ',
      'common.cancel': 'ବାତିଲ କରନ୍ତୁ',
      'common.close': 'ବନ୍ଦ କରନ୍ତୁ',
      'common.back': 'ପଛକୁ',
      'common.upload_photo': 'ଫଟୋ ଅପଲୋଡ୍ କରନ୍ତୁ',
      'common.add_photo': 'ଫଟୋ ଯୋଡ଼ନ୍ତୁ',
      'common.add_evidence': 'ପ୍ରମାଣ ଯୋଡ଼ନ୍ତୁ',
      'common.verify': 'ଯାଞ୍ଚ କରନ୍ତୁ',
      'common.reject': 'ପ୍ରତ୍ୟାଖ୍ୟାନ କରନ୍ତୁ',
      'common.flag': 'ଚିହ୍ନିତ କରନ୍ତୁ',
      'common.resolve': 'ସମାଧାନ କରନ୍ତୁ',
      'common.remove': 'ହଟାନ୍ତୁ',
      'common.replace': 'ଫାଇଲ୍ ବଦଳାନ୍ତୁ',
      'common.next_step': 'ପରବର୍ତ୍ତୀ ପଦକ୍ଷେପ',
      'common.prev_step': 'ପୂର୍ବ ପଦକ୍ଷେପ',
      'common.view_case': 'ମାମଲା ଦେଖନ୍ତୁ',
      'common.open_case': 'ମାମଲା ଖୋଲନ୍ତୁ',
      'common.sign_out': 'ସାଇନ୍ ଆଉଟ୍',
      'common.sync': 'ଅଫଲାଇନ୍ ସିଙ୍କ୍',
      'common.search': 'ଖୋଜନ୍ତୁ',
      'common.filter': 'ଫିଲ୍ଟର୍',
      'common.all': 'ସମସ୍ତ',
      'common.download': 'ଡାଉନଲୋଡ୍',
      'common.delete': 'ଡିଲିଟ୍ କରନ୍ତୁ',

      // Status labels
      'status.normal': 'ସ୍ୱାଭାବିକ',
      'status.warning': 'ଚେତାବନୀ',
      'status.high': 'ଉଚ୍ଚ',
      'status.critical': 'ଜରୁରୀ',
      'status.pending': 'ବକେୟା',
      'status.verified': 'ପ୍ରମାଣିତ',
      'status.rejected': 'ପ୍ରତ୍ୟାଖ୍ୟାତ',
      'status.flagged': 'ଚିହ୍ନିତ',
      'status.overdue': 'ମିଆଦ ବିତିଯାଇଛି',
      'status.escalated': 'ତ୍ୱରାନ୍ୱିତ',
      'status.open': 'ଖୋଲା',
      'status.assigned': 'ନ୍ୟସ୍ତ',
      'status.in_progress': 'ଚାଲୁଅଛି',
      'status.resolved': 'ସମାହିତ',
      'status.closed': 'ବନ୍ଦ',
      'status.queued': 'ଧାଡ଼ିରେ ଅଛି',
      'status.synced': 'ସିଙ୍କ୍ ହୋଇଛି',
      'status.uploading': 'ଅପଲୋଡ୍ ହେଉଛି',
      'status.uploaded': 'ଅପଲୋଡ୍ ହୋଇଛି',
      'status.failed': 'ବିଫଳ',
      'status.local': 'ସ୍ଥାନୀୟ',
      'status.unique': 'ଅନନ୍ୟ',
      'status.duplicate': 'ନକଲି ଚିହ୍ନଟ',

      // Dashboard
      'dashboard.title': 'ଖଣି କମାଣ୍ଡ ସମୀକ୍ଷା',
      'dashboard.subtitle': 'କାର୍ଯ୍ୟକ୍ଷମ ସୁରକ୍ଷା ଟେଲିମେଟ୍ରି, ବିପଦ ସ୍ଥିତି ଏବଂ ଅନୁପାଳନ ସୂଚକାଙ୍କ',
      'dashboard.compliance_index': 'ଅନୁପାଳନ ସୂଚକାଙ୍କ',
      'dashboard.active_workers': 'ସକ୍ରିୟ ଶ୍ରମିକ',
      'dashboard.active_alerts': 'ସକ୍ରିୟ ଚେତାବନୀ',
      'dashboard.open_cases': 'ଖୋଲା ମାମଲା',
      'dashboard.risk_score': 'ବିପଦ ସ୍କୋର',
      'dashboard.quick_actions': 'ତ୍ୱରିତ କାର୍ଯ୍ୟ',

      // Inspection
      'inspection.title': 'କ୍ଷେତ୍ର ନିରୀକ୍ଷଣ ଡସିଅର୍ (ଅଫଲାଇନ୍-ପ୍ରଥମ)',
      'inspection.subtitle': 'ଜିଓ-ଟ୍ୟାଗ୍ କ୍ଷେତ୍ର ନିରୀକ୍ଷଣ ରେକର୍ଡିଂ ଏବଂ ସେନସର ଯାଞ୍ଚ',
      'inspection.offline_banner': 'ଅଫଲାଇନ୍ ଭୂତଳ ମୋଡ୍:',
      'inspection.offline_desc': 'ନିରୀକ୍ଷଣଗୁଡିକ ସ୍ଥାନୀୟ ବ୍ରାଉଜରରେ ସୁରକ୍ଷିତ ଭାବରେ ସଂରକ୍ଷିତ ହୁଏ ଏବଂ ଭୂପୃଷ୍ଠ Wi-Fi ସଂଯୋଗ ହେବା ପରେ ସ୍ୱୟଂଚାଳିତ ଭାବରେ ସିଙ୍କ୍ ହୁଏ।',
      'inspection.sync_vault': 'ସ୍ଥାନୀୟ ଭଲ୍ଟ ସିଙ୍କ୍ କରନ୍ତୁ',
      'inspection.step1_title': 'ପଦକ୍ଷେପ ୧: ନିରୀକ୍ଷଣ ସ୍ଥାନ ଏବଂ ଜିଓ-ଟ୍ୟାଗିଂ',
      'inspection.step1_desc': 'ଭୂତଳ ଖଣି ସେକ୍ଟର ଚୟନ କରନ୍ତୁ ଏବଂ କୋଅର୍ଡିନେଟ୍ ଯାଞ୍ଚ କରନ୍ତୁ',
      'inspection.step2_title': 'ପଦକ୍ଷେପ ୨: ବିଧିବଦ୍ଧ ସୁରକ୍ଷା ଯାଞ୍ଚ ତାଲିକା (CMR 2017)',
      'inspection.step2_desc': 'କ୍ଷେତ୍ରରେ ଦେଖାଯାଇଥିବା ସମସ୍ତ ସୁରକ୍ଷା ନିୟମାବଳୀ ଯାଞ୍ଚ କରନ୍ତୁ',
      'inspection.step3_title': 'ପଦକ୍ଷେପ ୩: କ୍ଷେତ୍ର ନିଷ୍କର୍ଷ ଏବଂ ବିପଦର ଗୁରୁତ୍ୱ',
      'inspection.step3_desc': 'ତ୍ରୁଟି, ଯାନ୍ତ୍ରିକ ବିଚ୍ୟୁତି କିମ୍ବା ନିୟମ ଉଲ୍ଲଂଘନ ବର୍ଣ୍ଣନା କରନ୍ତୁ',
      'inspection.step4_title': 'ପଦକ୍ଷେପ ୪: ପ୍ରମାଣ ସଂଗ୍ରହ ଏବଂ ଫଟୋ ଅପଲୋଡ୍',
      'inspection.step4_desc': 'SHA-256 ହ୍ୟାସ୍ ସହିତ ଡିଜିଟାଲ୍ ପ୍ରମାଣ ଭାବରେ କ୍ଷେତ୍ର ଫଟୋ ଅପଲୋଡ୍ କରନ୍ତୁ',
      'inspection.step5_title': 'ପଦକ୍ଷେପ ୫: ନିରୀକ୍ଷଣ ଡସିଅର୍ ସମୀକ୍ଷା',
      'inspection.step5_desc': 'ସ୍ଥାନୀୟ ଭଲ୍ଟରେ ସଂରକ୍ଷଣ କରିବା ପୂର୍ବରୁ ସମସ୍ତ ତଥ୍ୟ ଯାଞ୍ଚ କରନ୍ତୁ',
      'inspection.step6_title': 'ସ୍ଥାନୀୟ ସଂରକ୍ଷଣ ଭଲ୍ଟ ପାଇଁ ପ୍ରସ୍ତୁତ',
      'inspection.step6_desc': 'ନିରୀକ୍ଷଣ ତୁରନ୍ତ ଆପଣଙ୍କ ଅଫଲାଇନ୍ ଧାଡ଼ିରେ ରେକର୍ଡ ହେବ ଏବଂ ଅଡିଟ୍ ଟ୍ରେଲ୍ ସହିତ ଯୋଡ଼ି ହୋଇଯିବ।',
      'inspection.submit_btn': 'କ୍ଷେତ୍ର ନିରୀକ୍ଷଣ ଦାଖଲ କରନ୍ତୁ',
      'inspection.location_label': 'ଖଣି ଜୋନ୍ / କାର୍ଯ୍ୟକ୍ଷେତ୍ର',
      'inspection.geotag_label': 'ସିମ୍ୟୁଲେଟେଡ୍ ଜିଓଟ୍ୟାଗ୍ ସ୍ଥାନାଙ୍କ',
      'inspection.severity_label': 'ବିପଦ ଗୁରୁତ୍ୱ ବର୍ଗୀକରଣ',
      'inspection.notes_label': 'ବିସ୍ତୃତ ପର୍ଯ୍ୟବେକ୍ଷଣ ଟିପ୍ପଣୀ',
      'inspection.notes_placeholder': 'ଭୌତିକ ନିରୀକ୍ଷଣ ଟିପ୍ପଣୀ, ଦେଖାଯାଇଥିବା ତ୍ରୁଟି ଏବଂ ପ୍ରତିକାର ଲେଖନ୍ତୁ...',
      'inspection.step_location': '୧. ସ୍ଥାନ',
      'inspection.step_checklist': '୨. ଯାଞ୍ଚ ତାଲିକା',
      'inspection.step_findings': '୩. ନିଷ୍କର୍ଷ',
      'inspection.step_evidence': '୪. ପ୍ରମାଣ',
      'inspection.step_review': '୫. ସମୀକ୍ଷା',
      'inspection.step_submit': '୬. ଦାଖଲ',

      // Evidence & Photos
      'evidence.title': 'କ୍ରିପ୍ଟୋଗ୍ରାଫିକ୍ ପ୍ରମାଣ ଯାଞ୍ଚ କାର୍ଯ୍ୟକ୍ଷେତ୍ର',
      'evidence.subtitle': 'SHA-256 ହ୍ୟାସ୍ ଯାଞ୍ଚ, ଜିଓଟ୍ୟାଗ୍ ଅଖଣ୍ଡତା ଏବଂ ନକଲ ଚିହ୍ନଟ ସହିତ ଫଟୋ ପ୍ରମାଣ ଭଲ୍ଟ',
      'evidence.verify_all': 'ସମସ୍ତ ହ୍ୟାସ୍ ଯାଞ୍ଚ କରନ୍ତୁ (SHA-256)',
      'evidence.upload_title': 'ଡିଜିଟାଲ୍ ଫଟୋ ପ୍ରମାଣ ଅପଲୋଡ୍ କରନ୍ତୁ',
      'evidence.dropzone_title': 'ବ୍ରାଉଜ୍ କରିବାକୁ କ୍ଲିକ୍ କରନ୍ତୁ କିମ୍ବା ଫାଇଲ୍ ଏଠାରେ ଟାଣନ୍ତୁ',
      'evidence.dropzone_hint': 'ସମର୍ଥିତ ଫର୍ମାଟ୍: JPG, JPEG, PNG, WEBP (ସର୍ବାଧିକ 5 MB)',
      'evidence.inspector_label': 'ନିରୀକ୍ଷକ / ଅପରେଟରଙ୍କ ନାମ',
      'evidence.upload_submit': 'ଅପଲୋଡ୍ କରନ୍ତୁ ଏବଂ ମାମଲା ସହିତ ଯୋଡ଼ନ୍ତୁ',
      'evidence.no_evidence': 'ଏପର୍ଯ୍ୟନ୍ତ କୌଣସି ପ୍ରମାଣ ଫାଇଲ୍ ଅପଲୋଡ୍ ହୋଇନାହିଁ।',
      'evidence.case_label': 'ମାମଲା',
      'evidence.inspection_label': 'ନିରୀକ୍ଷଣ',
      'evidence.uploader_label': 'ଅପଲୋଡ୍ କର୍ତ୍ତା',
      'evidence.timestamp_label': 'ଅପଲୋଡ୍ ସମୟ',
      'evidence.location_label': 'ସ୍ଥାନ',
      'evidence.filetype_label': 'ଫାଇଲ୍ ପ୍ରକାର',
      'evidence.filesize_label': 'ଫାଇଲ୍ ଆକାର',
      'evidence.hash_algorithm': 'ହ୍ୟାସ୍ ଆଲଗୋରିଦମ',
      'evidence.hash_label': 'SHA-256 ହ୍ୟାସ୍',
      'evidence.verification_status': 'ଯାଞ୍ଚ ସ୍ଥିତି',
      'evidence.hash_match': 'ହ୍ୟାସ୍ ମେଳ ଖାଉଛି',
      'evidence.hash_mismatch': 'ହ୍ୟାସ୍ ମେଳ ଖାଉନାହିଁ',
      'evidence.hash_unavailable': 'ମୂଳ ଫାଇଲ୍ ଉପଲବ୍ଧ ନଥିବାରୁ ହ୍ୟାସ୍ ପୁନଃ ଯାଞ୍ଚ କରାଯାଇ ପାରିଲା ନାହିଁ।',
      'evidence.case_match': 'ମାମଲା ମେଳ ଖାଉଛି',
      'evidence.timestamp_available': 'ସମୟ ଉପଲବ୍ଧ ଅଛି',
      'evidence.location_available': 'ସ୍ଥାନ ଉପଲବ୍ଧ ଅଛି',
      'evidence.duplicate_detected': 'ନକଲି ପ୍ରମାଣ ଚିହ୍ନଟ ହୋଇଛି।',
      'evidence.duplicate_check': 'ନକଲି ଯାଞ୍ଚ',
      'evidence.open_linked_case': 'ସଂପୃକ୍ତ ମାମଲା ଖୋଲନ୍ତୁ',
      'evidence.verify_hash': 'ହ୍ୟାସ୍ ଯାଞ୍ଚ କରନ୍ତୁ',
      'evidence.recalculate': 'ହ୍ୟାସ୍ ପୁନଃ ଗଣନା କରନ୍ତୁ',
      'evidence.detail_title': 'ପ୍ରମାଣ ବିବରଣୀ',
      'evidence.photo_preview': 'ଫଟୋ ପୂର୍ବାବଲୋକନ',
      'evidence.no_photo': 'କୌଣସି ଫଟୋ ଉପଲବ୍ଧ ନାହିଁ',
      'evidence.add_photo': '+ ଫଟୋ ଯୋଡ଼ନ୍ତୁ',
      'evidence.photos_attached': 'ଫଟୋ ସଂଲଗ୍ନ ହୋଇଛି',
      'evidence.no_photos': 'ଏପର୍ଯ୍ୟନ୍ତ କୌଣସି ଫଟୋ ସଂଲଗ୍ନ ହୋଇନାହିଁ। ପ୍ରମାଣ ଯୋଡ଼ିବାକୁ "ଫଟୋ ଯୋଡ଼ନ୍ତୁ" ଉପରେ କ୍ଲିକ୍ କରନ୍ତୁ।',

      // Photo upload inline
      'photo.add_photo': 'ଫଟୋ ଯୋଡ଼ନ୍ତୁ',
      'photo.upload_evidence': 'ପ୍ରମାଣ ଅପଲୋଡ୍ କରନ୍ତୁ',
      'photo.click_browse': 'ଫଟୋ ବାଛିବାକୁ କ୍ଲିକ୍ କରନ୍ତୁ କିମ୍ବା ଏଠାରେ ଟାଣନ୍ତୁ',
      'photo.supported_formats': 'ସମର୍ଥିତ: JPG, JPEG, PNG, WEBP (ପ୍ରତ୍ୟେକ ସର୍ବାଧିକ 5 MB)',
      'photo.computing_hash': 'SHA-256 ହ୍ୟାସ୍ ଗଣନା କରାଯାଉଛି...',

      // Validation messages
      'validation.unsupported_format': 'ଅସମର୍ଥିତ ଇମେଜ୍ ଫର୍ମାଟ୍। ସମର୍ଥିତ: JPG, JPEG, PNG, WEBP।',
      'validation.file_too_large': 'ଇମେଜ୍ ବହୁତ ବଡ଼ ଅଟେ। ସର୍ବାଧିକ ଅନୁମୋଦିତ ଆକାର 5 MB ଅଟେ।',
      'validation.empty_file': 'ଚୟନିତ ଫାଇଲ୍ ଖାଲି ଅଛି (0 ବାଇଟ୍)।',
      'validation.select_file': 'ଦୟାକରି ଅପଲୋଡ୍ କରିବାକୁ ଏକ ଇମେଜ୍ ଫାଇଲ୍ ବାଛନ୍ତୁ।',
      'validation.hash_computing': 'ଦୟାକରି ଅପେକ୍ଷା କରନ୍ତୁ — ଫାଇଲ୍ ଅଖଣ୍ଡତା ହ୍ୟାସ୍ ଗଣନା ହେଉଛି...',

      // Alerts
      'alerts.title': 'ବର୍ଗୀକୃତ ସୁରକ୍ଷା ଚେତାବନୀ କେନ୍ଦ୍ର',
      'alerts.subtitle': 'ତୁରନ୍ତ ପ୍ରତିକାର ଏବଂ ମାମଲା ବୃଦ୍ଧି ସହିତ ରିଅଲ୍-ଟାଇମ୍ ଟେଲିମେଟ୍ରି ଏବଂ ଜିଓଫେନ୍ସ ଆଲର୍ଟ',
      'alerts.acknowledge': 'ସ୍ୱୀକାର କରନ୍ତୁ',
      'alerts.resolve_btn': 'ସମାଧାନ',
      'alerts.map_btn': 'ମାନଚିତ୍ର',
      'alerts.no_alerts': 'କୌଣସି ଚେତାବନୀ ମିଳିଲା ନାହିଁ',

      // Cases
      'cases.title': 'ବିପଦ ସମାଧାନ ଏବଂ ବୈଧାନିକ SLA ପାଇପଲାଇନ',
      'cases.subtitle': 'ସ୍ୱୟଂଚାଳିତ ତ୍ରୁଟି ଚିହ୍ନଟରୁ ଯାଞ୍ଚ ହୋଇଥିବା ବନ୍ଦ ପର୍ଯ୍ୟନ୍ତ ସମ୍ପୂର୍ଣ୍ଣ ମାମଲା ସମାଧାନ',
      'cases.record_inspection': '+ କ୍ଷେତ୍ର ନିରୀକ୍ଷଣ ରେକର୍ଡ କରନ୍ତୁ',
      'cases.upload_evidence': '+ ପ୍ରମାଣ ଅପଲୋଡ୍ କରନ୍ତୁ',
      'cases.corrective_action': 'ସଂଶୋଧନମୂଳକ ପଦକ୍ଷେପ ନିଅନ୍ତୁ',
      'cases.re_inspection': 'ପୁନଃ ନିରୀକ୍ଷଣ କରନ୍ତୁ',

      // Audit
      'audit.title': 'ଅପରିବର୍ତ୍ତନୀୟ ଅଡିଟ୍ ଟ୍ରେଲ୍ (DGMS ନିୟାମକ ଲଗ୍)',
      'audit.subtitle': 'ପ୍ରତ୍ୟେକ ତ୍ରୁଟି, ମାମଲା ପରିବର୍ତ୍ତନ ଏବଂ ନିରୀକ୍ଷଣ ଟ୍ରାକ୍ କରୁଥିବା ସ୍ଥାୟୀ ଐତିହାସିକ ରେକର୍ଡ',
      'audit.search_placeholder': 'ମାମଲା ID, ଅଭିନେତା କିମ୍ବା ଇଭେଣ୍ଟ ପ୍ରକାର ଦ୍ୱାରା ଖୋଜନ୍ତୁ...',
      'audit.all_events': 'ସମସ୍ତ ଘଟଣା',
      'audit.case_events': 'ମାମଲା ଘଟଣା',
      'audit.geofence_events': 'ଜିଓଫେନ୍ସ ଘଟଣା',
      'audit.inspection_events': 'ନିରୀକ୍ଷଣ ଘଟଣା',

      // Loading & Empty states
      'loading.please_wait': 'ଲୋଡ୍ ହେଉଛି, ଦୟାକରି ଅପେକ୍ଷା କରନ୍ତୁ...',
      'empty.no_data': 'କୌଣସି ତଥ୍ୟ ଉପଲବ୍ଧ ନାହିଁ।',

      // Tooltips
      'tooltip.sync': 'ଅଫଲାଇନ୍ ନିରୀକ୍ଷଣ ତଥ୍ୟ ସିଙ୍କ୍ କରନ୍ତୁ',
      'tooltip.language': 'ଭାଷା ପରିବର୍ତ୍ତନ କରନ୍ତୁ',
      'tooltip.danger_mode': 'ବିସଙ୍ଗତି ସ୍ଥିତି ଅନୁକରଣ କରନ୍ତୁ'
    },

    // ─────────────────────────────────────────────────────────
    //  6. KANNADA (kn) — ಕನ್ನಡ
    // ─────────────────────────────────────────────────────────
    kn: {
      // Navigation
      'nav.telemetry_group': 'ಕಾರ್ಯಾಚರಣೆಯ ಟೆಲಿಮೆಟ್ರಿ',
      'nav.governance_group': 'ಆಡಳಿತ ಮತ್ತು ಕ್ರಮಗಳು',
      'nav.dashboard': 'ಕಾರ್ಯನಿರ್ವಾಹಕ ಅವಲೋಕನ',
      'nav.map': 'ಗಣಿ ಕಮಾಂಡ್ ಕೇಂದ್ರ',
      'nav.sensors': 'ಲೈವ್ IoT ಸಂವೇದಕಗಳು',
      'nav.risk': 'ಅಪಾಯ ಗುಪ್ತಚರ',
      'nav.alerts': 'ಎಚ್ಚರಿಕೆ ಕೇಂದ್ರ',
      'nav.cases': 'ಪ್ರಕರಣ ಕಾರ್ಯಕ್ಷೇತ್ರ ಮತ್ತು SLA',
      'nav.inspection': 'ಕ್ಷೇತ್ರ ಪರಿಶೀಲನೆ',
      'nav.evidence': 'ಸಾಕ್ಷ್ಯ ಪರಿಶೀಲನೆ',
      'nav.audit': 'ಆಡಿಟ್ ಜಾಡು',
      'nav.accountability': 'ಇಲಾಖೆಯ ಅಂಕಗಳು',
      'nav.reports': 'ಶಾಸನಬದ್ಧ ವರದಿಗಳು',

      // Common buttons
      'common.save': 'ಉಳಿಸಿ',
      'common.submit': 'ಸಲ್ಲಿಸಿ',
      'common.cancel': 'ರದ್ದುಮಾಡಿ',
      'common.close': 'ಮುಚ್ಚಿ',
      'common.back': 'ಹಿಂದೆ',
      'common.upload_photo': 'ಫೋಟೋ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ',
      'common.add_photo': 'ಫೋಟೋ ಸೇರಿಸಿ',
      'common.add_evidence': 'ಸಾಕ್ಷ್ಯ ಸೇರಿಸಿ',
      'common.verify': 'ಪರಿಶೀಲಿಸಿ',
      'common.reject': 'ತಿರಸ್ಕರಿಸಿ',
      'common.flag': 'ಗುರುತಿಸಿ',
      'common.resolve': 'ಪರಿಹರಿಸಿ',
      'common.remove': 'ತೆಗೆದುಹಾಕಿ',
      'common.replace': 'ಫೈಲ್ ಬದಲಾಯಿಸಿ',
      'common.next_step': 'ಮುಂದಿನ ಹಂತ',
      'common.prev_step': 'ಹಿಂದಿನ ಹಂತ',
      'common.view_case': 'ಪ್ರಕರಣ ವೀಕ್ಷಿಸಿ',
      'common.open_case': 'ಪ್ರಕರಣ ತೆರೆಯಿರಿ',
      'common.sign_out': 'ಸೈನ್ ಔಟ್',
      'common.sync': 'ಆಫ್‌ಲೈನ್ ಸಿಂಕ್',
      'common.search': 'ಹುಡುಕಿ',
      'common.filter': 'ಫಿಲ್ಟರ್',
      'common.all': 'ಎಲ್ಲಾ',
      'common.download': 'ಡೌನ್‌ಲೋಡ್',
      'common.delete': 'ಅಳಿಸಿ',

      // Status labels
      'status.normal': 'ಸಾಮಾನ್ಯ',
      'status.warning': 'ಎಚ್ಚರಿಕೆ',
      'status.high': 'ಹೆಚ್ಚು',
      'status.critical': 'ನಿರ್ಣಾಯಕ',
      'status.pending': 'ಬಾಕಿ ಉಳಿದಿದೆ',
      'status.verified': 'ಪರಿಶೀಲಿಸಲಾಗಿದೆ',
      'status.rejected': 'ತಿರಸ್ಕರಿಸಲಾಗಿದೆ',
      'status.flagged': 'ಫ್ಲ್ಯಾಗ್ ಮಾಡಲಾಗಿದೆ',
      'status.overdue': 'ಅವಧಿ ಮೀರಿದೆ',
      'status.escalated': 'ಹೆಚ್ಚಿಸಲಾಗಿದೆ',
      'status.open': 'ತೆರೆದಿದೆ',
      'status.assigned': 'ನಿಯೋಜಿಸಲಾಗಿದೆ',
      'status.in_progress': 'ಪ್ರಗತಿಯಲ್ಲಿದೆ',
      'status.resolved': 'ಪರಿಹರಿಸಲಾಗಿದೆ',
      'status.closed': 'ಮುಚ್ಚಲಾಗಿದೆ',
      'status.queued': 'ಸರದಿಯಲ್ಲಿದೆ',
      'status.synced': 'ಸಿಂಕ್ ಮಾಡಲಾಗಿದೆ',
      'status.uploading': 'ಅಪ್‌ಲೋಡ್ ಆಗುತ್ತಿದೆ',
      'status.uploaded': 'ಅಪ್‌ಲೋಡ್ ಮಾಡಲಾಗಿದೆ',
      'status.failed': 'ವಿಫಲವಾಗಿದೆ',
      'status.local': 'ಸ್ಥಳೀಯ',
      'status.unique': 'ಅನನ್ಯ',
      'status.duplicate': 'ನಕಲಿ ಪತ್ತೆಯಾಗಿದೆ',

      // Dashboard
      'dashboard.title': 'ಗಣಿ ಕಮಾಂಡ್ ಅವಲೋಕನ',
      'dashboard.subtitle': 'ಕಾರ್ಯಾಚರಣೆಯ ಸುರಕ್ಷತಾ ಟೆಲಿಮೆಟ್ರಿ, ಅಪಾಯದ ಸ್ಥಿತಿ ಮತ್ತು ಅನುಸರಣಾ ಸೂಚ್ಯಂಕ',
      'dashboard.compliance_index': 'ಅನುಸರಣಾ ಸೂಚ್ಯಂಕ',
      'dashboard.active_workers': 'ಸಕ್ರಿಯ ಕೆಲಸಗಾರರು',
      'dashboard.active_alerts': 'ಸಕ್ರಿಯ ಎಚ್ಚರಿಕೆಗಳು',
      'dashboard.open_cases': 'ತೆರೆದ ಪ್ರಕರಣಗಳು',
      'dashboard.risk_score': 'ಅಪಾಯದ ಅಂಕ',
      'dashboard.quick_actions': 'ತ್ವರಿತ ಕ್ರಿಯೆಗಳು',

      // Inspection
      'inspection.title': 'ಕ್ಷೇತ್ರ ಪರಿಶೀಲನಾ ದಾಖಲೆ (ಆಫ್‌ಲೈನ್-ಪ್ರಥಮ)',
      'inspection.subtitle': 'ಜಿಯೋ-ಟ್ಯಾಗ್ ಮಾಡಲಾದ ಕ್ಷೇತ್ರ ವೀಕ್ಷಣೆ ರೆಕಾರ್ಡಿಂಗ್ ಮತ್ತು ಸಂವೇದಕ ಮೌಲ್ಯಮಾಪನ',
      'inspection.offline_banner': 'ಆಫ್‌ಲೈನ್ ಭೂಗತ ಮೋಡ್:',
      'inspection.offline_desc': 'ಪರಿಶೀಲನೆಗಳನ್ನು ಸ್ಥಳೀಯ ಬ್ರೌಸರ್ ವಾಲ್ಟ್‌ನಲ್ಲಿ ಸುರಕ್ಷಿತವಾಗಿ ಸಂಗ್ರಹಿಸಲಾಗುತ್ತದೆ ಮತ್ತು ಮೇಲ್ಮೈ Wi-Fi ಸಂಪರ್ಕದ ನಂತರ ಸ್ವಯಂಚಾಲಿತವಾಗಿ ಸಿಂಕ್ ಮಾಡಲಾಗುತ್ತದೆ.',
      'inspection.sync_vault': 'ಸ್ಥಳೀಯ ವಾಲ್ಟ್ ಸಿಂಕ್ ಮಾಡಿ',
      'inspection.step1_title': 'ಹಂತ 1: ಪರಿಶೀಲನಾ ಸ್ಥಳ ಮತ್ತು ಜಿಯೋ-ಟ್ಯಾಗಿಂಗ್',
      'inspection.step1_desc': 'ಭೂಗತ ಗಣಿ ವಲಯವನ್ನು ಆಯ್ಕೆಮಾಡಿ ಮತ್ತು ನಿರ್ದೇಶಾಂಕಗಳನ್ನು ಪರಿಶೀಲಿಸಿ',
      'inspection.step2_title': 'ಹಂತ 2: ಶಾಸನಬದ್ಧ ಸುರಕ್ಷತಾ ಪರಿಶೀಲನಾಪಟ್ಟಿ (CMR 2017)',
      'inspection.step2_desc': 'ಕ್ಷೇತ್ರದಲ್ಲಿ ಗಮನಿಸಲಾದ ಎಲ್ಲಾ ಅನುಸರಣಾ ಸುರಕ್ಷತಾ ಅಂಶಗಳನ್ನು ಪರಿಶೀಲಿಸಿ',
      'inspection.step3_title': 'ಹಂತ 3: ಕ್ಷೇತ್ರದ ಸಂಶೋಧನೆಗಳು ಮತ್ತು ಅಪಾಯದ ತೀವ್ರತೆ',
      'inspection.step3_desc': 'ದೋಷಗಳು, ಯಾಂತ್ರಿಕ ವಿಚಲನಗಳು ಅಥವಾ ನಿಯಮ ಉಲ್ಲಂಘನೆಗಳನ್ನು ವಿವರಿಸಿ',
      'inspection.step4_title': 'ಹಂತ 4: ಸಾಕ್ಷ್ಯ ಸೆರೆಹಿಡಿಯುವಿಕೆ ಮತ್ತು ಫೋಟೋ ಅಪ್‌ಲೋಡ್',
      'inspection.step4_desc': 'SHA-256 ಹ್ಯಾಶ್‌ನೊಂದಿಗೆ ಡಿಜಿಟಲ್ ಪುರಾವೆಯಾಗಿ ಕ್ಷೇತ್ರ ಫೋಟೋಗಳನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಿ',
      'inspection.step5_title': 'ಹಂತ 5: ಪರಿಶೀಲನಾ ದಾಖಲೆಯ ವಿಮರ್ಶೆ',
      'inspection.step5_desc': 'ಸ್ಥಳೀಯ ವಾಲ್ಟ್‌ಗೆ ಉಳಿಸುವ ಮೊದಲು ಎಲ್ಲಾ ದಾಖಲಾದ ಡೇಟಾವನ್ನು ಪರಿಶೀಲಿಸಿ',
      'inspection.step6_title': 'ಸ್ಥಳೀಯ ಶೇಖರಣಾ ವಾಲ್ಟ್‌ಗೆ ಸಿದ್ಧವಾಗಿದೆ',
      'inspection.step6_desc': 'ಪರಿಶೀಲನೆಯನ್ನು ತಕ್ಷಣವೇ ನಿಮ್ಮ ಆಫ್‌ಲೈನ್ ಸ್ಥಳೀಯ ಸರದಿಯಲ್ಲಿ ದಾಖಲಿಸಲಾಗುತ್ತದೆ ಮತ್ತು ಶಾಸನಬದ್ಧ ಆಡಿಟ್ ಜಾಡಿಗೆ ಲಿಂಕ್ ಮಾಡಲಾಗುತ್ತದೆ.',
      'inspection.submit_btn': 'ಕ್ಷೇತ್ರ ಪರಿಶೀಲನೆಯನ್ನು ಸಲ್ಲಿಸಿ',
      'inspection.location_label': 'ಗಣಿ ವಲಯ / ಕೆಲಸದ ಮುಂಭಾಗ',
      'inspection.geotag_label': 'ಅನುಕರಿಸಿದ ಜಿಯೋಟ್ಯಾಗ್ ನಿರ್ದೇಶಾಂಕಗಳು',
      'inspection.severity_label': 'ಅಪಾಯದ ತೀವ್ರತೆಯ ವರ್ಗೀಕರಣ',
      'inspection.notes_label': 'ವಿವರವಾದ ವೀಕ್ಷಣಾ ಟಿಪ್ಪಣಿಗಳು',
      'inspection.notes_placeholder': 'ಭೌತಿಕ ಪರಿಶೀಲನಾ ಟಿಪ್ಪಣಿಗಳು, ಗಮನಿಸಿದ ದೋಷಗಳು ಮತ್ತು ಶಿಫಾರಸು ಮಾಡಿದ ಪರಿಹಾರವನ್ನು ನಮೂದಿಸಿ...',
      'inspection.step_location': '1. ಸ್ಥಳ',
      'inspection.step_checklist': '2. ಪರಿಶೀಲನಾಪಟ್ಟಿ',
      'inspection.step_findings': '3. ಸಂಶೋಧನೆಗಳು',
      'inspection.step_evidence': '4. ಸಾಕ್ಷ್ಯ',
      'inspection.step_review': '5. ವಿಮರ್ಶೆ',
      'inspection.step_submit': '6. ಸಲ್ಲಿಸಿ',

      // Evidence & Photos
      'evidence.title': 'ಕ್ರಿಪ್ಟೋಗ್ರಾಫಿಕ್ ಸಾಕ್ಷ್ಯ ಪರಿಶೀಲನಾ ಕಾರ್ಯಕ್ಷೇತ್ರ',
      'evidence.subtitle': 'SHA-256 ಹ್ಯಾಶ್ ಪರಿಶೀಲನೆಗಳು, ಜಿಯೋಟ್ಯಾಗ್ ಸಮಗ್ರತೆ ಮತ್ತು ನಕಲಿ ಪತ್ತೆಯೊಂದಿಗೆ ಫೋಟೋ ಪುರಾವೆ ವಾಲ್ಟ್',
      'evidence.verify_all': 'ಎಲ್ಲಾ ಹ್ಯಾಶ್‌ಗಳನ್ನು ಪರಿಶೀಲಿಸಿ (SHA-256)',
      'evidence.upload_title': 'ಡಿಜಿಟಲ್ ಫೋಟೋ ಪುರಾವೆ ಮತ್ತು ಸಾಕ್ಷ್ಯಗಳನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಿ',
      'evidence.dropzone_title': 'ಬ್ರೌಸ್ ಮಾಡಲು ಕ್ಲಿಕ್ ಮಾಡಿ ಅಥವಾ ಫೈಲ್ ಅನ್ನು ಇಲ್ಲಿ ಎಳೆಯಿರಿ',
      'evidence.dropzone_hint': 'ಬೆಂಬಲಿತ ಸ್ವರೂಪಗಳು: JPG, JPEG, PNG, WEBP (ಗರಿಷ್ಠ 5 MB)',
      'evidence.inspector_label': 'ಪರಿವೀಕ್ಷಕ / ಆಪರೇಟರ್ ಹೆಸರು',
      'evidence.upload_submit': 'ಅಪ್‌ಲೋಡ್ ಮಾಡಿ ಮತ್ತು ಪ್ರಕರಣಕ್ಕೆ ಲಗತ್ತಿಸಿ',
      'evidence.no_evidence': 'ಇನ್ನೂ ಯಾವುದೇ ಸಾಕ್ಷ್ಯ ಫೈಲ್‌ಗಳನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಲಾಗಿಲ್ಲ.',
      'evidence.case_label': 'ಪ್ರಕರಣ',
      'evidence.inspection_label': 'ಪರಿಶೀಲನೆ',
      'evidence.uploader_label': 'ಅಪ್‌ಲೋಡ್ ಮಾಡಿದವರು',
      'evidence.timestamp_label': 'ಅಪ್‌ಲೋಡ್ ಸಮಯ',
      'evidence.location_label': 'ಸ್ಥಳ',
      'evidence.filetype_label': 'ಫೈಲ್ ಪ್ರಕಾರ',
      'evidence.filesize_label': 'ಫೈಲ್ ಗಾತ್ರ',
      'evidence.hash_algorithm': 'ಹ್ಯಾಶ್ ಅಲ್ಗಾರಿದಮ್',
      'evidence.hash_label': 'SHA-256 ಹ್ಯಾಶ್',
      'evidence.verification_status': 'ಪರಿಶೀಲನಾ ಸ್ಥಿತಿ',
      'evidence.hash_match': 'ಹ್ಯಾಶ್ ಹೊಂದಾಣಿಕೆಯಾಗಿದೆ',
      'evidence.hash_mismatch': 'ಹ್ಯಾಶ್ ಹೊಂದಿಕೆಯಾಗುತ್ತಿಲ್ಲ',
      'evidence.hash_unavailable': 'ಮೂಲ ಫೈಲ್ ಲಭ್ಯವಿಲ್ಲದ ಕಾರಣ ಹ್ಯಾಶ್ ಅನ್ನು ಮರುಪರಿಶೀಲಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ.',
      'evidence.case_match': 'ಪ್ರಕರಣ ಹೊಂದಾಣಿಕೆಯಾಗಿದೆ',
      'evidence.timestamp_available': 'ಸಮಯಮುದ್ರೆ ಲಭ್ಯವಿದೆ',
      'evidence.location_available': 'ಸ್ಥಳ ಲಭ್ಯವಿದೆ',
      'evidence.duplicate_detected': 'ನಕಲಿ ಸಾಕ್ಷ್ಯ ಪತ್ತೆಯಾಗಿದೆ.',
      'evidence.duplicate_check': 'ನಕಲಿ ಪರಿಶೀಲನೆ',
      'evidence.open_linked_case': 'ಲಿಂಕ್ ಮಾಡಲಾದ ಪ್ರಕರಣ ತೆರೆಯಿರಿ',
      'evidence.verify_hash': 'ಹ್ಯಾಶ್ ಪರಿಶೀಲಿಸಿ',
      'evidence.recalculate': 'ಹ್ಯಾಶ್ ಮರು-ಲೆಕ್ಕಾಚಾರ ಮಾಡಿ',
      'evidence.detail_title': 'ಸಾಕ್ಷ್ಯದ ವಿವರ',
      'evidence.photo_preview': 'ಫೋಟೋ ಮುನ್ನೋಟ',
      'evidence.no_photo': 'ಯಾವುದೇ ಫೋಟೋ ಲಭ್ಯವಿಲ್ಲ',
      'evidence.add_photo': '+ ಫೋಟೋ ಸೇರಿಸಿ',
      'evidence.photos_attached': 'ಫೋಟೋಗಳನ್ನು ಲಗತ್ತಿಸಲಾಗಿದೆ',
      'evidence.no_photos': 'ಇನ್ನೂ ಯಾವುದೇ ಫೋಟೋಗಳನ್ನು ಲಗತ್ತಿಸಲಾಗಿಲ್ಲ. ಸಾಕ್ಷ್ಯವನ್ನು ಲಗತ್ತಿಸಲು "ಫೋಟೋ ಸೇರಿಸಿ" ಕ್ಲಿಕ್ ಮಾಡಿ.',

      // Photo upload inline
      'photo.add_photo': 'ಫೋಟೋ ಸೇರಿಸಿ',
      'photo.upload_evidence': 'ಸಾಕ್ಷ್ಯ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ',
      'photo.click_browse': 'ಫೋಟೋಗಳನ್ನು ಆಯ್ಕೆ ಮಾಡಲು ಕ್ಲಿಕ್ ಮಾಡಿ ಅಥವಾ ಇಲ್ಲಿ ಎಳೆಯಿರಿ',
      'photo.supported_formats': 'ಬೆಂಬಲಿತ: JPG, JPEG, PNG, WEBP (ಪ್ರತಿಯೊಂದೂ ಗರಿಷ್ಠ 5 MB)',
      'photo.computing_hash': 'SHA-256 ಹ್ಯಾಶ್ ಲೆಕ್ಕಹಾಕಲಾಗುತ್ತಿದೆ...',

      // Validation messages
      'validation.unsupported_format': 'ಬೆಂಬಲಿಸದ ಚಿತ್ರ ಸ್ವರೂಪ. ಬೆಂಬಲಿತ: JPG, JPEG, PNG, WEBP.',
      'validation.file_too_large': 'ಚಿತ್ರವು ತುಂಬಾ ದೊಡ್ಡದಾಗಿದೆ. ಗರಿಷ್ಠ ಅನುಮತಿಸಲಾದ ಗಾತ್ರ 5 MB.',
      'validation.empty_file': 'ಆಯ್ಕೆಮಾಡಿದ ಫೈಲ್ ಖಾಲಿಯಾಗಿದೆ (0 ಬೈಟ್‌ಗಳು).',
      'validation.select_file': 'ದಯವಿಟ್ಟು ಅಪ್‌ಲೋಡ್ ಮಾಡಲು ಚಿತ್ರ ಫೈಲ್ ಆಯ್ಕೆಮಾಡಿ.',
      'validation.hash_computing': 'ದಯವಿಟ್ಟು ನಿರೀಕ್ಷಿಸಿ — ಫೈಲ್ ಸಮಗ್ರತೆ ಹ್ಯಾಶ್ ಲೆಕ್ಕಹಾಕಲಾಗುತ್ತಿದೆ...',

      // Alerts
      'alerts.title': 'ವರ್ಗೀಕೃತ ಸುರಕ್ಷತಾ ಎಚ್ಚರಿಕೆ ಕೇಂದ್ರ',
      'alerts.subtitle': 'ತ್ವರಿತ ಪರಿಹಾರ ಮತ್ತು ಪ್ರಕರಣ ಹೆಚ್ಚಳದೊಂದಿಗೆ ನೈಜ-ಸಮಯದ ಟೆಲಿಮೆಟ್ರಿ ಮತ್ತು ಜಿಯೋಫೆನ್ಸ್ ಎಚ್ಚರಿಕೆಗಳು',
      'alerts.acknowledge': 'ಅಂಗೀಕರಿಸಿ',
      'alerts.resolve_btn': 'ಪರಿಹರಿಸಿ',
      'alerts.map_btn': 'ನಕ್ಷೆ',
      'alerts.no_alerts': 'ಯಾವುದೇ ಎಚ್ಚರಿಕೆಗಳು ಕಂಡುಬಂದಿಲ್ಲ',

      // Cases
      'cases.title': 'ಅಪಾಯ ಪರಿಹಾರ ಮತ್ತು ಶಾಸನಬದ್ಧ SLA ಪೈಪ್‌ಲೈನ್',
      'cases.subtitle': 'ಸ್ವಯಂಚಾಲಿತ ಅಸಂಗತತೆ ಪತ್ತೆಯಿಂದ ಪರಿಶೀಲಿಸಿದ ಮುಕ್ತಾಯದವರೆಗೆ ಸಂಪೂರ್ಣ ಪ್ರಕರಣ ಪರಿಹಾರ',
      'cases.record_inspection': '+ ಕ್ಷೇತ್ರ ಪರಿಶೀಲನೆ ದಾಖಲಿಸಿ',
      'cases.upload_evidence': '+ ಸಾಕ್ಷ್ಯ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ',
      'cases.corrective_action': 'ತಿದ್ದುಪಡಿ ಕ್ರಮವನ್ನು ರಚಿಸಿ',
      'cases.re_inspection': 'ಮರು ಪರಿಶೀಲನೆ ನಡೆಸಿ',

      // Audit
      'audit.title': 'ಬದಲಾಯಿಸಲಾಗದ ಆಡಿಟ್ ಜಾಡು (DGMS ನಿಯಂತ್ರಕ ಲಾಗ್)',
      'audit.subtitle': 'ಪ್ರತಿಯೊಂದು ಅಸಂಗತತೆ, ಪ್ರಕರಣ ಸ್ಥಿತ್ಯಂತರ ಮತ್ತು ಪರಿಶೀಲನೆಯನ್ನು ಪತ್ತೆಹಚ್ಚುವ ಶಾಶ್ವತ ಐತಿಹಾಸಿಕ ದಾಖಲೆ',
      'audit.search_placeholder': 'ಪ್ರಕರಣ ID, ಬಳಕೆದಾರ ಅಥವಾ ಈವೆಂಟ್ ಪ್ರಕಾರದ ಮೂಲಕ ಹುಡುಕಿ...',
      'audit.all_events': 'ಎಲ್ಲಾ ಘಟನೆಗಳು',
      'audit.case_events': 'ಪ್ರಕರಣ ಘಟನೆಗಳು',
      'audit.geofence_events': 'ಜಿಯೋಫೆನ್ಸ್ ಘಟನೆಗಳು',
      'audit.inspection_events': 'ಪರಿಶೀಲನಾ ಘಟನೆಗಳು',

      // Loading & Empty states
      'loading.please_wait': 'ಲೋಡ್ ಆಗುತ್ತಿದೆ, ದಯವಿಟ್ಟು ನಿರೀಕ್ಷಿಸಿ...',
      'empty.no_data': 'ಯಾವುದೇ ಡೇಟಾ ಲಭ್ಯವಿಲ್ಲ.',

      // Tooltips
      'tooltip.sync': 'ಆಫ್‌ಲೈನ್ ಪರಿಶೀಲನಾ ಡೇಟಾವನ್ನು ಸಿಂಕ್ ಮಾಡಿ',
      'tooltip.language': 'ಭಾಷೆಯನ್ನು ಬದಲಾಯಿಸಿ',
      'tooltip.danger_mode': 'ಅಸಂಗತತೆಯ ಸನ್ನಿವೇಶವನ್ನು ಅನುಕರಿಸಿ'
    },

    // ─────────────────────────────────────────────────────────
    //  7. MARATHI (mr) — मराठी
    // ─────────────────────────────────────────────────────────
    mr: {
      // Navigation
      'nav.telemetry_group': 'सामरिक टेलिमेट्री',
      'nav.governance_group': 'प्रशासन आणि कृती',
      'nav.dashboard': 'कार्यकारी विहंगावलोकन',
      'nav.map': 'खाण कमांड केंद्र',
      'nav.sensors': 'थेट IoT सेन्सर्स',
      'nav.risk': 'जोखीम विश्लेषण',
      'nav.alerts': 'सूचना केंद्र',
      'nav.cases': 'प्रकरण कार्यक्षेत्र आणि SLA',
      'nav.inspection': 'क्षेत्र तपासणी',
      'nav.evidence': 'पुरावा पडताळणी',
      'nav.audit': 'ऑडिट नोंद',
      'nav.accountability': 'विभाग गुण',
      'nav.reports': 'वैधानिक अहवाल',

      // Common buttons
      'common.save': 'जतन करा',
      'common.submit': 'प्रस्तुत करा',
      'common.cancel': 'रद्द करा',
      'common.close': 'बंद करा',
      'common.back': 'मागे',
      'common.upload_photo': 'फोटो अपलोड करा',
      'common.add_photo': 'फोटो जोडा',
      'common.add_evidence': 'पुरावा जोडा',
      'common.verify': 'पडताळणी करा',
      'common.reject': 'नाकारा',
      'common.flag': 'चिन्हांकित करा',
      'common.resolve': 'निवारण करा',
      'common.remove': 'काढून टाका',
      'common.replace': 'फाइल बदला',
      'common.next_step': 'पुढील टप्पा',
      'common.prev_step': 'मागील टप्पा',
      'common.view_case': 'प्रकरण पहा',
      'common.open_case': 'प्रकरण उघडा',
      'common.sign_out': 'साइन आउट',
      'common.sync': 'ऑफलाइन सिंक',
      'common.search': 'शोधा',
      'common.filter': 'फिल्टर',
      'common.all': 'सर्व',
      'common.download': 'डाउनलोड',
      'common.delete': 'हटवा',

      // Status labels
      'status.normal': 'सामान्य',
      'status.warning': 'चेतावणी',
      'status.high': 'उच्च',
      'status.critical': 'गंभीर',
      'status.pending': 'प्रलंबित',
      'status.verified': 'पडताळलेले',
      'status.rejected': 'नाकारलेले',
      'status.flagged': 'चिन्हांकित',
      'status.overdue': 'मुदत संपलेली',
      'status.escalated': 'वाढवलेले',
      'status.open': 'उघडे',
      'status.assigned': 'नियुक्त',
      'status.in_progress': 'प्रगतीपथावर',
      'status.resolved': 'निवारण झालेले',
      'status.closed': 'बंद',
      'status.queued': 'रांगेत',
      'status.synced': 'सिंक केलेले',
      'status.uploading': 'अपलोड होत आहे',
      'status.uploaded': 'अपलोड झाले',
      'status.failed': 'अयशस्वी',
      'status.local': 'स्थानिक',
      'status.unique': 'अद्वितीय',
      'status.duplicate': 'डुप्लिकेट आढळले',

      // Dashboard
      'dashboard.title': 'खाण कमांड विहंगावलोकन',
      'dashboard.subtitle': 'कार्यरत सुरक्षा टेलिमेट्री, धोका स्थिती आणि अनुपालन निर्देशांक',
      'dashboard.compliance_index': 'अनुपालन निर्देशांक',
      'dashboard.active_workers': 'सक्रिय कामगार',
      'dashboard.active_alerts': 'सक्रिय सूचना',
      'dashboard.open_cases': 'उघडी प्रकरणे',
      'dashboard.risk_score': 'जोखीम गुणांक',
      'dashboard.quick_actions': 'त्वरित कृती',

      // Inspection
      'inspection.title': 'क्षेत्र तपासणी दस्तऐवज (ऑफलाइन-प्रथम)',
      'inspection.subtitle': 'स्थानिक स्टोरेज रांग आणि सेन्सर पडताळणीसह भौगोलिक-टॅग केलेली निरीक्षण नोंद',
      'inspection.offline_banner': 'ऑफलाइन भूगर्भीय मोड:',
      'inspection.offline_desc': 'तपासणी स्थानिक ब्राउझर व्हॉल्टमध्ये सुरक्षितपणे रांगेत ठेवली जाते आणि पृष्ठभागावरील Wi-Fi पुन्हा कनेक्ट झाल्यावर आपोआप सिंक होते.',
      'inspection.sync_vault': 'स्थानिक व्हॉल्ट सिंक करा',
      'inspection.step1_title': 'टप्पा १: तपासणी स्थान आणि जिओ-टॅगिंग',
      'inspection.step1_desc': 'भूगर्भीय खाण क्षेत्र निवडा आणि स्थानिक निर्देशांक तपासा',
      'inspection.step2_title': 'टप्पा २: वैधानिक सुरक्षा पडताळणी यादी (CMR 2017)',
      'inspection.step2_desc': 'प्रत्यक्ष पाहणीतील सर्व अनुपालन सुरक्षा बाबी तपासा',
      'inspection.step3_title': 'टप्पा ३: प्रत्यक्ष निष्कर्ष आणि धोक्याची तीव्रता',
      'inspection.step3_desc': 'दोष, यांत्रिक विचलन किंवा नियमांचे उल्लंघन यांचे वर्णन करा',
      'inspection.step4_title': 'टप्पा ४: पुरावा संकलन आणि फोटो अपलोड',
      'inspection.step4_desc': 'SHA-256 हॅशसह डिजिटल पुरावा म्हणून प्रत्यक्ष फोटो अपलोड करा',
      'inspection.step5_title': 'टप्पा ५: तपासणी दस्तऐवजाचे पुनरावलोकन',
      'inspection.step5_desc': 'स्थानिक व्हॉल्टमध्ये जतन करण्यापूर्वी सर्व नोंदी तपासा',
      'inspection.step6_title': 'स्थानिक संचयन व्हॉल्टसाठी तयार',
      'inspection.step6_desc': 'तपासणी आपल्या ऑफलाइन स्थानिक रांगेत त्वरित नोंदवली जाईल आणि वैधानिक ऑडिट नोंदीशी जोडली जाईल.',
      'inspection.submit_btn': 'क्षेत्र तपासणी सादर करा',
      'inspection.location_label': 'खाण झोन / कार्यक्षेत्र',
      'inspection.geotag_label': 'सिम्युलेटेड जिओटॅग निर्देशांक',
      'inspection.severity_label': 'धोका तीव्रता वर्गीकरण',
      'inspection.notes_label': 'तपशीलवार निरीक्षण नोंदी',
      'inspection.notes_placeholder': 'भौतिक तपासणी नोंदी, आढळलेल्या त्रुटी आणि शिफारस केलेले उपाय प्रविष्ट करा...',
      'inspection.step_location': '१. स्थान',
      'inspection.step_checklist': '२. तपासणी यादी',
      'inspection.step_findings': '३. निष्कर्ष',
      'inspection.step_evidence': '४. पुरावा',
      'inspection.step_review': '५. पुनरावलोकन',
      'inspection.step_submit': '६. सादर करा',

      // Evidence & Photos
      'evidence.title': 'क्रिप्टोग्राफिक पुरावा पडताळणी कार्यक्षेत्र',
      'evidence.subtitle': 'SHA-256 हॅश पडताळणी, जिओटॅग अखंडता आणि डुप्लिकेट शोध यासह फोटो पुरावा व्हॉल्ट',
      'evidence.verify_all': 'सर्व हॅश पडताळा (SHA-256)',
      'evidence.upload_title': 'डिजिटल फोटो पुरावा आणि साक्ष्य अपलोड करा',
      'evidence.dropzone_title': 'निवडण्यासाठी क्लिक करा किंवा फाइल येथे ओढा',
      'evidence.dropzone_hint': 'समर्थित फॉरमॅट: JPG, JPEG, PNG, WEBP (कमाल ५ MB)',
      'evidence.inspector_label': 'निरीक्षक / ऑपरेटरचे नाव',
      'evidence.upload_submit': 'अपलोड करा आणि प्रकरणाशी जोडा',
      'evidence.no_evidence': 'अद्याप कोणत्याही पुरावा फाइल्स अपलोड केलेल्या नाहीत.',
      'evidence.case_label': 'प्रकरण',
      'evidence.inspection_label': 'तपासणी',
      'evidence.uploader_label': 'अपलोडकर्ता',
      'evidence.timestamp_label': 'अपलोड वेळ',
      'evidence.location_label': 'स्थान',
      'evidence.filetype_label': 'फाइल प्रकार',
      'evidence.filesize_label': 'फाइल आकार',
      'evidence.hash_algorithm': 'हॅश अल्गोरिदम',
      'evidence.hash_label': 'SHA-256 हॅश',
      'evidence.verification_status': 'पडताळणी स्थिती',
      'evidence.hash_match': 'हॅश जुळत आहे',
      'evidence.hash_mismatch': 'हॅश जुळत नाही',
      'evidence.hash_unavailable': 'मूळ फाइल उपलब्ध नसल्यामुळे हॅश पुन्हा पडताळता आला नाही.',
      'evidence.case_match': 'प्रकरण जुळत आहे',
      'evidence.timestamp_available': 'वेळ उपलब्ध आहे',
      'evidence.location_available': 'स्थान उपलब्ध आहे',
      'evidence.duplicate_detected': 'डुप्लिकेट पुरावा आढळला.',
      'evidence.duplicate_check': 'डुप्लिकेट तपासणी',
      'evidence.open_linked_case': 'संबंधित प्रकरण उघडा',
      'evidence.verify_hash': 'हॅश पडताळा',
      'evidence.recalculate': 'हॅश पुन्हा गणना करा',
      'evidence.detail_title': 'पुरावा तपशील',
      'evidence.photo_preview': 'फोटो पूर्वावलोकन',
      'evidence.no_photo': 'कोणताही फोटो उपलब्ध नाही',
      'evidence.add_photo': '+ फोटो जोडा',
      'evidence.photos_attached': 'फोटो जोडलेले आहेत',
      'evidence.no_photos': 'अद्याप कोणतेही फोटो जोडलेले नाहीत. पुरावा जोडण्यासाठी "फोटो जोडा" वर क्लिक करा.',

      // Photo upload inline
      'photo.add_photo': 'फोटो जोडा',
      'photo.upload_evidence': 'पुरावा अपलोड करा',
      'photo.click_browse': 'फोटो निवडण्यासाठी क्लिक करा किंवा येथे ओढा',
      'photo.supported_formats': 'समर्थित: JPG, JPEG, PNG, WEBP (प्रत्येकी कमाल ५ MB)',
      'photo.computing_hash': 'SHA-256 हॅश मोजत आहे...',

      // Validation messages
      'validation.unsupported_format': 'असमर्थित प्रतिमा फॉरमॅट. समर्थित: JPG, JPEG, PNG, WEBP.',
      'validation.file_too_large': 'प्रतिमा खूप मोठी आहे. कमाल अनुमत आकार ५ MB आहे.',
      'validation.empty_file': 'निवडलेली फाइल रिकामी आहे (० बाइट्स).',
      'validation.select_file': 'कृपया अपलोड करण्यासाठी एक प्रतिमा फाइल निवडा.',
      'validation.hash_computing': 'कृपया प्रतीक्षा करा — फाइल अखंडता हॅश मोजत आहे...',

      // Alerts
      'alerts.title': 'वर्गीकृत सुरक्षा सूचना केंद्र',
      'alerts.subtitle': 'त्वरित वर्गीकरण आणि प्रकरण वाढीसह रीअल-टाइम टेलिमेट्री आणि जिओफेन्स सूचना',
      'alerts.acknowledge': 'स्वीकार करा',
      'alerts.resolve_btn': 'निवारण',
      'alerts.map_btn': 'नकाशा',
      'alerts.no_alerts': 'कोणत्याही सूचना आढळल्या नाहीत',

      // Cases
      'cases.title': 'धोका निवारण आणि वैधानिक SLA पाइपलाइन',
      'cases.subtitle': 'स्वयंचलित त्रुटी शोधापासून ते पडताळणीकृत बंद होण्यापर्यंत संपूर्ण प्रकरण निवारक',
      'cases.record_inspection': '+ क्षेत्र तपासणी नोंदवा',
      'cases.upload_evidence': '+ पुरावा अपलोड करा',
      'cases.corrective_action': 'सुधारात्मक कृती तयार करा',
      'cases.re_inspection': 'पुन्हा तपासणी करा',

      // Audit
      'audit.title': 'अपरिवर्तनीय ऑडिट नोंद (DGMS नियामक लॉग)',
      'audit.subtitle': 'प्रत्येक त्रुटी, प्रकरण बदल आणि तपासणीचा मागोवा ठेवणारी कायमस्वरूपी, छेडछाड-मुक्त घटना नोंद',
      'audit.search_placeholder': 'प्रकरण ID, कर्ता किंवा घटना प्रकारानुसार शोधा...',
      'audit.all_events': 'सर्व घटना',
      'audit.case_events': 'प्रकरण घटना',
      'audit.geofence_events': 'जिओफेन्स घटना',
      'audit.inspection_events': 'तपासणी घटना',

      // Loading & Empty states
      'loading.please_wait': 'लोड होत आहे, कृपया प्रतीक्षा करा...',
      'empty.no_data': 'कोणताही डेटा उपलब्ध नाही.',

      // Tooltips
      'tooltip.sync': 'ऑफलाइन तपासणी डेटा सिंक करा',
      'tooltip.language': 'भाषा बदला',
      'tooltip.danger_mode': 'त्रुटी परिस्थितीचे अनुकरण करा'
    }
  };

  // ═══════════════════════════════════════════════════════════════
  //  PUBLIC API
  // ═══════════════════════════════════════════════════════════════

  return {
    /**
     * Get current active language code.
     */
    getLang: function() {
      return currentLang;
    },

    /**
     * Translate a key. Returns the translated string, or the fallback translation, or key itself.
     * @param {string} key - dot-separated translation key (e.g. 'common.save')
     * @returns {string}
     */
    t: function(key) {
      var langDict = translations[currentLang] || translations[fallbackLang];
      if (langDict && langDict[key] !== undefined) {
        return langDict[key];
      }
      // Fallback to English
      if (currentLang !== fallbackLang && translations[fallbackLang] && translations[fallbackLang][key] !== undefined) {
        return translations[fallbackLang][key];
      }
      // Return key name as last resort
      return key;
    },

    /**
     * Set the active language and persist to localStorage.
     * @param {string} lang - language code ('en', 'hi', 'gu', 'mr', 'ta', 'or', 'kn')
     */
    setLang: function(lang) {
      if (!translations[lang]) {
        console.warn('I18n: Language "' + lang + '" not available. Falling back to "en".');
        lang = 'en';
      }
      currentLang = lang;
      try {
        localStorage.setItem(STORAGE_KEY, lang);
      } catch(e) {
        // localStorage may be unavailable
      }
    },

    /**
     * Restore the language from localStorage. Call on page load.
     */
    restoreLang: function() {
      try {
        var stored = localStorage.getItem(STORAGE_KEY);
        if (stored && translations[stored]) {
          currentLang = stored;
        }
      } catch(e) {
        // localStorage may be unavailable
      }
      return currentLang;
    },

    /**
     * Apply translations to all DOM elements with [data-i18n] attribute.
     * Also updates elements with [data-en] / [data-hi] for backward compatibility.
     */
    applyToDOM: function() {
      var self = this;

      // New system: data-i18n
      var i18nElements = document.querySelectorAll('[data-i18n]');
      for (var i = 0; i < i18nElements.length; i++) {
        var el = i18nElements[i];
        var key = el.getAttribute('data-i18n');
        var translated = self.t(key);
        if (translated !== key) {
          var attr = el.getAttribute('data-i18n-attr');
          if (attr === 'placeholder') {
            el.placeholder = translated;
          } else if (attr === 'title') {
            el.title = translated;
          } else {
            el.textContent = translated;
          }
        }
      }

      // Backward compatibility: data-en / data-hi only on elements WITHOUT data-i18n
      var legacyElements = document.querySelectorAll('[data-en]:not([data-i18n])');
      for (var j = 0; j < legacyElements.length; j++) {
        var legEl = legacyElements[j];
        var customAttr = 'data-' + currentLang;
        if (legEl.hasAttribute(customAttr)) {
          legEl.textContent = legEl.getAttribute(customAttr);
        } else if (currentLang === 'hi' && legEl.getAttribute('data-hi')) {
          legEl.textContent = legEl.getAttribute('data-hi');
        } else if (legEl.getAttribute('data-en')) {
          legEl.textContent = legEl.getAttribute('data-en');
        }
      }
    },

    /**
     * Check if a translation key exists for the current language.
     */
    hasKey: function(key) {
      var langDict = translations[currentLang] || translations[fallbackLang];
      return langDict && langDict[key] !== undefined;
    },

    /**
     * Get all translation keys for a language (for testing).
     */
    getKeys: function(lang) {
      lang = lang || currentLang;
      return translations[lang] ? Object.keys(translations[lang]) : [];
    },

    /**
     * Find missing keys between two languages (for testing).
     */
    findMissingKeys: function(sourceLang, targetLang) {
      sourceLang = sourceLang || 'en';
      targetLang = targetLang || 'hi';
      var sourceKeys = this.getKeys(sourceLang);
      var targetDict = translations[targetLang] || {};
      var missing = [];
      for (var i = 0; i < sourceKeys.length; i++) {
        if (targetDict[sourceKeys[i]] === undefined) {
          missing.push(sourceKeys[i]);
        }
      }
      return missing;
    },

    /**
     * Get available language codes.
     */
    getAvailableLanguages: function() {
      return Object.keys(translations);
    },

    /**
     * Get human-readable language names in their native scripts.
     */
    getLanguageNames: function() {
      return languageNames;
    }
  };

})();
